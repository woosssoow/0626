(function () {
  'use strict';

  const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));
  const finite = (value, fallback) => Number.isFinite(Number(value)) ? Number(value) : fallback;
  const imageUrl = svg => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  function checked(result) {
    if (result?.error) throw new Error(result.error);
    return result;
  }

  function create({
    root,
    native,
    getScene,
    saveScene,
    toast,
    onPositionEditStart,
    onPositionsChange,
    panelContainer = null,
    hidePanel = false,
    remoteCanvas = false,
    onUiStateChange = null,
    onUiCommand = null
  }) {
    if (!root || typeof getScene !== 'function' || typeof saveScene !== 'function') return null;

    const tools = root.querySelector('.combat-client-preview-tools');
    const battlefield = root.querySelector('.combat-battlefield');
    if ((!tools && !panelContainer && !hidePanel) || !battlefield) return null;

    const isRemoteCanvas = () => (typeof remoteCanvas === 'function' ? Boolean(remoteCanvas()) : Boolean(remoteCanvas));
    const isInspectorHost = Boolean(panelContainer);

    const state = {
      assets: [],
      loaded: new Map(),
      loading: new Map(),
      missing: new Set(),
      selectedId: '',
      editing: false,
      expanded: true,
      editorExpanded: false,
      renamingId: '',
      renamingGroupId: '',
      deleteGroupArmedId: '',
      showPositions: false,
      libraryMode: 'manage',
      deleteArmedId: '',
      drag: null,
      positionDrag: null,
      positionDraft: null,
      selectedPositions: new Set(),
      selectionTimer: 0,
      applyingRemoteUi: false,
      disposed: false
    };

    const panel = document.createElement('section');
    panel.className = 'combat-scene-panel';
    panel.setAttribute('aria-label', '场景图层');
    if (isInspectorHost) panel.dataset.scenePanelHost = 'inspector';
    if (!hidePanel) {
      if (panelContainer) panelContainer.append(panel);
      else tools.prepend(panel);
    }

    const dialog = document.createElement('dialog');
    dialog.className = 'combat-scene-library-dialog';
    dialog.setAttribute('aria-label', '场景素材库');
    dialog.innerHTML = `<div class="combat-scene-library-head"><div><h3>场景素材库</h3><p>先导入 SVG 素材，再从素材库创建图层。</p></div><button type="button" data-scene-action="close-library" aria-label="关闭场景素材库">×</button></div><div class="combat-scene-library-actions"><button type="button" data-scene-action="import-asset">导入 SVG</button><input type="file" accept=".svg,image/svg+xml" data-scene-file hidden><span data-scene-status></span></div><div class="combat-scene-library-list" data-scene-library-list></div>`;
    root.append(dialog);

    const positionResetDialog = document.createElement('dialog');
    positionResetDialog.className = 'combat-scene-position-reset-dialog';
    positionResetDialog.setAttribute('aria-label', '重置全部站位');
    positionResetDialog.innerHTML = `<h3>重置全部站位？</h3><p>确认后会清除已编辑的站位，恢复默认位置。</p><div class="combat-scene-position-reset-actions"><button type="button" data-scene-action="cancel-position-reset">取消</button><button type="button" data-scene-action="confirm-position-reset">确认重置</button></div>`;
    root.append(positionResetDialog);

    function resolveGroupState() {
      const value = getScene() || {};
      const hasGroups = Array.isArray(value.groups) && value.groups.length > 0;
      const groups = hasGroups
        ? value.groups.map((group, index) => ({
          id: group.id || `scene_group_${index + 1}`,
          name: group.name || `场景 ${index + 1}`,
          layers: Array.isArray(group.layers) ? group.layers : []
        }))
        : [{
          id: 'scene_group_default',
          name: '默认场景',
          layers: Array.isArray(value.layers) ? value.layers : []
        }];
      const requested = typeof value.activeGroupId === 'string' ? value.activeGroupId : '';
      const active = groups.find(group => group.id === requested) || groups[0];
      return {hasGroups, groups, active};
    }

    function layers() {
      const value = getScene();
      if (Array.isArray(value?.groups) && value.groups.length) {
        const {active} = resolveGroupState();
        return active.layers;
      }
      return Array.isArray(value?.layers) ? value.layers : [];
    }

    function allReferencedAssetIds() {
      const ids = new Set();
      const value = getScene() || {};
      for (const layer of Array.isArray(value.layers) ? value.layers : []) {
        if (layer?.assetId) ids.add(layer.assetId);
      }
      for (const group of Array.isArray(value.groups) ? value.groups : []) {
        for (const layer of Array.isArray(group?.layers) ? group.layers : []) {
          if (layer?.assetId) ids.add(layer.assetId);
        }
      }
      return ids;
    }

    function selectedLayer() {
      return layers().find(layer => layer.id === state.selectedId) || null;
    }

    function assetName(id) {
      return state.assets.find(asset => asset.id === id)?.name || (state.missing.has(id) ? '素材已缺失' : id);
    }

    function commit(mutator, persist = true) {
      const currentScene = getScene() || {};
      const nextLayers = layers().map(layer => ({...layer}));
      mutator(nextLayers);
      const next = {...currentScene, layers: nextLayers};
      if (Array.isArray(currentScene.groups) && currentScene.groups.length) {
        const {groups, active} = resolveGroupState();
        next.groups = groups.map(group => ({
          id: group.id,
          name: group.name,
          layers: group.id === active.id
            ? nextLayers.map(layer => ({...layer}))
            : group.layers.map(layer => ({...layer}))
        }));
        next.activeGroupId = active.id;
      }
      saveScene(next, persist);
      renderPanel();
      renderScene();
    }

    function commitGroups(mutator, persist = true) {
      const currentScene = getScene() || {};
      const resolved = resolveGroupState();
      const draft = {
        groups: resolved.groups.map(group => ({
          id: group.id,
          name: group.name,
          layers: group.layers.map(layer => ({...layer}))
        })),
        activeGroupId: resolved.active.id
      };
      mutator(draft);
      if (!draft.groups.length) {
        draft.groups.push({id: 'scene_group_default', name: '默认场景', layers: []});
      }
      const active = draft.groups.find(group => group.id === draft.activeGroupId) || draft.groups[0];
      draft.activeGroupId = active.id;
      const next = {
        ...currentScene,
        layers: active.layers.map(layer => ({...layer})),
        groups: draft.groups,
        activeGroupId: draft.activeGroupId
      };
      saveScene(next, persist);
      renderPanel();
      renderScene();
      notifyUiState();
    }

    function report(error) {
      toast?.(error?.message || String(error), true);
    }

    async function loadAsset(id) {
      if (state.loaded.has(id)) return state.loaded.get(id);
      if (state.loading.has(id)) return state.loading.get(id);
      if (state.missing.has(id) || !native?.loadSceneAsset) return null;
      const task = native.loadSceneAsset(id).then(result => {
        const asset = checked(result);
        if (!asset || typeof asset.svg !== 'string' || !Array.isArray(asset.viewBox)) throw new Error('场景素材读取结果无效');
        const loaded = {...asset, url: imageUrl(asset.svg)};
        state.loaded.set(id, loaded);
        state.missing.delete(id);
        state.loading.delete(id);
        if (!state.disposed) {
          renderScene();
          if (dialog.open) renderLibrary();
        }
        return loaded;
      }).catch(error => {
        state.loading.delete(id);
        state.missing.add(id);
        if (!state.disposed) {
          renderPanel();
          renderScene();
        }
        return null;
      });
      state.loading.set(id, task);
      return task;
    }

    async function refreshAssets() {
      if (!native?.listSceneAssets) {
        state.assets = [];
        renderPanel();
        renderLibrary();
        return;
      }
      try {
        const result = checked(await native.listSceneAssets());
        if (!Array.isArray(result?.assets)) throw new Error('场景素材列表无效');
        state.assets = result.assets;
        const valid = new Set(state.assets.map(asset => asset.id));
        for (const id of state.loaded.keys()) if (!valid.has(id)) state.loaded.delete(id);
        for (const id of valid) state.missing.delete(id);
        if (!state.disposed) {
          renderPanel();
          renderLibrary();
          renderScene();
        }
      } catch (error) {
        report(error);
      }
    }

    function makeButton(label, action, title = '') {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = label;
      button.dataset.sceneAction = action;
      if (title) button.title = title;
      return button;
    }

    function getUiState() {
      return {
        selectedId: state.selectedId,
        editing: state.editing,
        showPositions: state.showPositions,
        selectedPositions: [...state.selectedPositions]
      };
    }

    function notifyUiState(options = {}) {
      if (state.applyingRemoteUi || state.disposed) return;
      onUiStateChange?.(getUiState(), options);
    }

    function renderPanel() {
      if (state.disposed || hidePanel) return;
      panel.replaceChildren();
      const head = document.createElement('div');
      head.className = 'combat-scene-panel-head';
      const title = document.createElement('strong');
      title.textContent = `场景图层 · ${layers().length}`;
      const showPositions = makeButton(state.showPositions ? '显示站位：开' : '显示站位：关', 'toggle-positions');
      showPositions.className = 'combat-scene-position-toggle';
      showPositions.setAttribute('aria-pressed', String(state.showPositions));
      head.append(title, showPositions);
      if (state.showPositions) {
        const reset = makeButton('重置', 'reset-positions', '重置全部已编辑站位');
        reset.className = 'combat-scene-position-reset';
        reset.disabled = !editablePositions();
        head.append(reset);
      }
      if (!isInspectorHost) head.append(makeButton(state.expanded ? '收起' : '展开', 'toggle-panel'));
      panel.append(head);

      if (state.showPositions && state.selectedPositions.size >= 2) {
        const toolbar = document.createElement('div');
        toolbar.className = 'combat-scene-position-toolbar';
        toolbar.setAttribute('aria-label', `已选 ${state.selectedPositions.size} 个站位的排列工具`);
        const count = document.createElement('strong');
        count.textContent = `已选 ${state.selectedPositions.size} 个点`;
        toolbar.append(count);
        for (const [label, action, title] of [
          ['顶对顶', 'align-top', '所有选中点对齐至最上方点'],
          ['水平对齐', 'align-horizontal', '所有选中点对齐至平均高度'],
          ['垂直对齐', 'align-vertical', '所有选中点对齐至平均横向位置'],
          ['居中', 'center-selection', '将整个选区移动至我方半场中央']
        ]) toolbar.append(makeButton(label, action, title));
        const distribute = document.createElement('span');
        distribute.className = 'combat-scene-position-distribute';
        distribute.textContent = '均匀分布';
        for (const [label, action] of [['横向', 'distribute-horizontal'], ['纵向', 'distribute-vertical']]) {
          const button = makeButton(label, action, `将所选点沿${label}方向均匀排列，保留两端位置`);
          button.disabled = state.selectedPositions.size < 3;
          distribute.append(button);
        }
        toolbar.append(distribute);
        panel.append(toolbar);
      }
      if (!state.expanded) return;

      const body = document.createElement('div');
      body.className = 'combat-scene-panel-body';

      // Scene group switcher bar (each group is an independent scene!)
      const {groups, active: currentGroup} = resolveGroupState();
      const groupSection = document.createElement('div');
      groupSection.className = 'combat-scene-group-section';
      groupSection.setAttribute('aria-label', '场景分组');
      const groupHead = document.createElement('div');
      groupHead.className = 'combat-scene-group-head';
      const groupTitle = document.createElement('span');
      groupTitle.className = 'combat-scene-group-title';
      groupTitle.textContent = `场景分组 · ${groups.length}`;
      const groupActions = document.createElement('div');
      groupActions.className = 'combat-scene-group-actions';
      const addGroupBtn = makeButton('新建', 'add-group', '新建一个空白场景分组');
      const renameGroupBtn = makeButton('改名', 'rename-group', '重命名当前场景分组');
      const dupGroupBtn = makeButton('复制', 'duplicate-group', '复制当前场景分组及其全部图层');
      const delArmed = state.deleteGroupArmedId === currentGroup.id;
      const delGroupBtn = makeButton(delArmed ? '确认删除' : '删除', 'delete-group', groups.length <= 1 ? '至少保留一个场景分组' : '删除当前场景分组（不会删除素材库中的 SVG）');
      delGroupBtn.className = 'combat-scene-group-delete' + (delArmed ? ' is-armed' : '');
      delGroupBtn.disabled = groups.length <= 1;
      groupActions.append(addGroupBtn, renameGroupBtn, dupGroupBtn, delGroupBtn);
      groupHead.append(groupTitle, groupActions);
      groupSection.append(groupHead);

      if (state.renamingGroupId === currentGroup.id) {
        const renameRow = document.createElement('div');
        renameRow.className = 'combat-scene-group-rename-row';
        const input = document.createElement('input');
        input.className = 'combat-scene-group-rename-input';
        input.dataset.sceneGroupRename = currentGroup.id;
        input.setAttribute('aria-label', '场景分组名称');
        input.maxLength = 60;
        input.value = currentGroup.name;
        renameRow.append(input, makeButton('保存', 'save-group-rename'), makeButton('取消', 'cancel-group-rename'));
        groupSection.append(renameRow);
      }

      const chips = document.createElement('div');
      chips.className = 'combat-scene-group-chips';
      chips.setAttribute('role', 'tablist');
      chips.setAttribute('aria-label', '切换场景分组');
      for (const group of groups) {
        const chip = makeButton(`${group.name} (${group.layers.length})`, 'select-group', `切换到场景：${group.name}（双击可改名）`);
        chip.className = 'combat-scene-group-chip' + (group.id === currentGroup.id ? ' active' : '');
        chip.dataset.sceneGroupId = group.id;
        chip.setAttribute('role', 'tab');
        chip.setAttribute('aria-selected', String(group.id === currentGroup.id));
        chips.append(chip);
      }
      groupSection.append(chips);
      body.append(groupSection);

      const actions = document.createElement('div');
      actions.className = 'combat-scene-panel-actions';
      actions.append(makeButton('场景素材库', 'open-library'), makeButton('新建图层', 'add-layer'));
      body.append(actions);

      const list = document.createElement('div');
      list.className = 'combat-scene-layer-list';
      list.setAttribute('aria-label', '场景图层列表，最上方图层显示在最前面');
      const current = layers();
      if (!current.length) {
        const empty = document.createElement('p');
        empty.className = 'combat-scene-empty';
        empty.textContent = '暂无图层。先导入场景 SVG，再新建图层。';
        list.append(empty);
      }
      current.forEach((layer, index) => {
        const row = document.createElement('div');
        row.className = 'combat-scene-layer-row';
        if (layer.id === state.selectedId) row.classList.add('selected');
        if (layer.visible === false) row.classList.add('is-hidden');
        row.dataset.sceneLayerId = layer.id;
        const eye = makeButton('👁', 'toggle-visible', layer.visible === false ? '显示图层' : '隐藏图层');
        eye.setAttribute('aria-label', `${layer.visible === false ? '显示' : '隐藏'}${layer.name || assetName(layer.assetId)}`);
        eye.setAttribute('aria-pressed', String(layer.visible !== false));
        eye.className = 'combat-scene-eye';
        if (state.renamingId === layer.id) {
          const input = document.createElement('input');
          input.className = 'combat-scene-layer-rename-input';
          input.dataset.sceneRename = layer.id;
          input.setAttribute('aria-label', '图层名称');
          input.maxLength = 80;
          input.value = layer.name || assetName(layer.assetId);
          row.append(eye, input, makeButton('保存', 'save-rename'), makeButton('取消', 'cancel-rename'));
          list.append(row);
          return;
        }
        const select = makeButton(layer.name || assetName(layer.assetId), 'select-layer');
        select.className = 'combat-scene-layer-name';
        select.title = `${layer.name || assetName(layer.assetId)} · 双击改名`;
        const up = makeButton('↑', 'move-up', '上移一层');
        up.disabled = index === 0;
        const down = makeButton('↓', 'move-down', '下移一层');
        down.disabled = index === current.length - 1;
        const edit = makeButton(state.editing && state.selectedId === layer.id ? '完成' : '变换', 'edit-layer', '在战场上移动、缩放和旋转');
        const remove = makeButton('×', 'remove-layer', '删除图层，不删除场景素材');
        remove.className = 'combat-scene-remove';
        row.append(eye, select, up, down, edit, remove);
        list.append(row);
      });
      body.append(list);

      const selected = selectedLayer();
      if (selected) {
        const editor = document.createElement('div');
        editor.className = 'combat-scene-layer-editor';
        const heading = makeButton(state.editorExpanded ? '▾ 当前图层参数' : '▸ 当前图层参数', 'toggle-editor');
        heading.className = 'combat-scene-layer-editor-toggle';
        heading.setAttribute('aria-expanded', String(state.editorExpanded));
        editor.append(heading);
        if (state.editorExpanded) {
        const fields = [
          ['name', '名称', selected.name || assetName(selected.assetId), 'text'],
          ['x', '横向位置 %', Math.round(finite(selected.x, .5) * 100), 'number'],
          ['y', '纵向位置 %', Math.round(finite(selected.y, .5) * 100), 'number'],
          ['scaleX', '横向缩放 %', Math.round(finite(selected.scaleX, 1) * 100), 'number'],
          ['scaleY', '纵向缩放 %', Math.round(finite(selected.scaleY, 1) * 100), 'number'],
          ['rotation', '旋转 °', Math.round(finite(selected.rotation, 0)), 'number']
        ];
        const grid = document.createElement('div');
        grid.className = 'combat-scene-layer-fields';
        for (const [key, label, value, type] of fields) {
          const wrapper = document.createElement('label');
          wrapper.textContent = label;
          const input = document.createElement('input');
          input.type = type;
          input.value = value;
          input.dataset.sceneField = key;
          if (type === 'number') input.step = key === 'rotation' ? '1' : '0.1';
          wrapper.append(input);
          grid.append(wrapper);
        }
        const fitLabel = document.createElement('label');
        fitLabel.textContent = '适配';
        const fit = document.createElement('select');
        fit.dataset.sceneField = 'fit';
        for (const [value, label] of [['cover', '铺满战场'], ['contain', '完整显示']]) {
          const option = document.createElement('option');
          option.value = value;
          option.textContent = label;
          fit.append(option);
        }
        fit.value = selected.fit === 'contain' ? 'contain' : 'cover';
        fitLabel.append(fit);
        grid.append(fitLabel);
        editor.append(grid);
        const options = document.createElement('div');
        options.className = 'combat-scene-layer-options';
        const lock = makeButton(selected.locked ? '已锁定' : '锁定图层', 'toggle-locked');
        lock.setAttribute('aria-pressed', String(Boolean(selected.locked)));
        options.append(lock);
        editor.append(options);
        }
        body.append(editor);
      }
      panel.append(body);
    }

    function geometry(layer, asset, width, height) {
      const box = Array.isArray(asset?.viewBox) ? asset.viewBox : [0, 0, 100, 100];
      const sourceWidth = Math.max(1, finite(box[2], 100));
      const sourceHeight = Math.max(1, finite(box[3], 100));
      const factor = layer.fit === 'contain'
        ? Math.min(width / sourceWidth, height / sourceHeight)
        : Math.max(width / sourceWidth, height / sourceHeight);
      return {
        x: finite(layer.x, .5) * width,
        y: finite(layer.y, .5) * height,
        width: Math.max(1, sourceWidth * factor),
        height: Math.max(1, sourceHeight * factor),
        scaleX: clamp(finite(layer.scaleX, 1), .05, 20),
        scaleY: clamp(finite(layer.scaleY, 1), .05, 20),
        rotation: finite(layer.rotation, 0)
      };
    }

    function positionElement(element, geom) {
      element.style.left = `${geom.x}px`;
      element.style.top = `${geom.y}px`;
      element.style.width = `${geom.width}px`;
      element.style.height = `${geom.height}px`;
      element.style.transform = `translate(-50%, -50%) rotate(${geom.rotation}deg) scale(${geom.scaleX}, ${geom.scaleY})`;
    }

    function positionSlots(team) {
      return battlefield.querySelectorAll(`.combat-battlefield-stage .combat-slot[data-team="${team}"][data-slot]`);
    }

    function positionAnchor(slot) {
      const rect = slot.getBoundingClientRect();
      return {x: rect.left + rect.width / 2, y: rect.bottom - 5};
    }

    function movePositionSlot(slot, target) {
      const current = positionAnchor(slot);
      if (Math.hypot(target.x - current.x, target.y - current.y) < .05) return false;
      let offsetX = Number(slot.dataset.sceneOffsetX || 0);
      let offsetY = Number(slot.dataset.sceneOffsetY || 0);
      slot.style.translate = `${offsetX + 1}px ${offsetY}px`;
      const horizontal = positionAnchor(slot);
      slot.style.translate = `${offsetX}px ${offsetY + 1}px`;
      const vertical = positionAnchor(slot);
      const a = horizontal.x - current.x;
      const b = vertical.x - current.x;
      const c = horizontal.y - current.y;
      const d = vertical.y - current.y;
      const determinant = a * d - b * c;
      if (Math.abs(determinant) < .001) {
        slot.style.translate = `${offsetX}px ${offsetY}px`;
        return false;
      }
      for (let pass = 0; pass < 3; pass++) {
        const actual = pass ? positionAnchor(slot) : current;
        const errorX = target.x - actual.x;
        const errorY = target.y - actual.y;
        if (Math.hypot(errorX, errorY) < .05) break;
        offsetX += (d * errorX - b * errorY) / determinant;
        offsetY += (-c * errorX + a * errorY) / determinant;
        slot.style.translate = `${offsetX}px ${offsetY}px`;
      }
      slot.dataset.sceneOffsetX = String(offsetX);
      slot.dataset.sceneOffsetY = String(offsetY);
      return true;
    }

    function applyPositionAnchors() {
      const anchors = root.classList.contains('client-preview-active')
        ? state.positionDraft || getScene()?.formationAnchors
        : null;
      const battlefieldRect = battlefield.getBoundingClientRect();
      let changed = false;
      for (const slot of battlefield.querySelectorAll('.combat-battlefield-stage .combat-slot[data-team][data-slot]')) {
        const point = anchors?.[slot.dataset.slot];
        if (!point) {
          if (slot.style.translate) {
            slot.style.removeProperty('translate');
            delete slot.dataset.sceneOffsetX;
            delete slot.dataset.sceneOffsetY;
            changed = true;
          }
          continue;
        }
        const x = slot.dataset.team === 'enemy' ? 1 - point.x : point.x;
        changed = movePositionSlot(slot, {
          x: battlefieldRect.left + x * battlefieldRect.width,
          y: battlefieldRect.top + point.y * battlefieldRect.height
        }) || changed;
      }
      if (changed) onPositionsChange?.();
    }

    function paintPositionSelection() {
      for (const marker of battlefield.querySelectorAll('.combat-scene-position-marker.is-draggable')) {
        marker.classList.toggle('is-selected', state.selectedPositions.has(marker.dataset.scenePosition.slice(5)));
      }
    }

    function paintPositionSelectionBox() {
      const overlay = battlefield.querySelector(':scope > .combat-scene-position-overlay');
      if (!overlay) return;
      overlay.querySelector('.combat-scene-selection-box')?.remove();
      const drag = state.positionDrag;
      if (drag?.kind !== 'marquee' || !drag.moved) return;
      const bounds = battlefield.getBoundingClientRect();
      const left = clamp(Math.min(drag.startX, drag.endX) - bounds.left, 0, bounds.width);
      const right = clamp(Math.max(drag.startX, drag.endX) - bounds.left, 0, bounds.width);
      const top = clamp(Math.min(drag.startY, drag.endY) - bounds.top, 0, bounds.height);
      const bottom = clamp(Math.max(drag.startY, drag.endY) - bounds.top, 0, bounds.height);
      const box = document.createElement('div');
      box.className = 'combat-scene-selection-box';
      box.style.left = `${left}px`;
      box.style.top = `${top}px`;
      box.style.width = `${right - left}px`;
      box.style.height = `${bottom - top}px`;
      overlay.append(box);
    }

    function renderPositionMarkers() {
      const overlay = battlefield.querySelector(':scope > .combat-scene-position-overlay');
      if (!overlay) return;
      applyPositionAnchors();
      overlay.replaceChildren();
      if (!state.showPositions || !root.classList.contains('client-preview-active')) {
        refreshPositionInteractivity();
        return;
      }
      const battlefieldRect = battlefield.getBoundingClientRect();
      for (const slot of battlefield.querySelectorAll('.combat-battlefield-stage .combat-slot[data-team][data-slot]')) {
        const rect = slot.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) continue;
        const ally = slot.dataset.team === 'ally';
        const marker = document.createElement(ally ? 'button' : 'span');
        marker.className = `combat-scene-position-marker depth-${slot.dataset.slot.split('_')[0]}${ally ? ' is-draggable' : ''}`;
        if (ally) {
          marker.type = 'button';
          marker.title = '拖动调整站位；双击恢复此位置；Shift + 双击恢复全部';
          marker.setAttribute('aria-label', `拖动我方${slot.dataset.slot.replace('_', ' ')}站位`);
        }
        marker.dataset.scenePosition = `${slot.dataset.team}:${slot.dataset.slot}`;
        marker.style.left = `${rect.left + rect.width / 2 - battlefieldRect.left}px`;
        marker.style.top = `${rect.bottom - 5 - battlefieldRect.top}px`;
        overlay.append(marker);
      }
      paintPositionSelection();
      paintPositionSelectionBox();
      refreshPositionInteractivity();
    }

    function editablePositions() {
      return (isRemoteCanvas() || root.classList.contains('client-preview-active'))
        && state.showPositions;
    }

    function refreshPositionInteractivity() {
      const editable = editablePositions();
      root.classList.toggle('combat-position-editing', editable && root.classList.contains('client-preview-active'));
      const reset = panel.querySelector('[data-scene-action="reset-positions"]');
      if (reset) reset.disabled = !editable;
      let selectionChanged = false;
      if (!editable && state.positionDrag) {
        const hadDraft = Boolean(state.positionDraft);
        stopPositionDrag();
        paintPositionSelectionBox();
        if (hadDraft) schedulePositionMarkers();
        selectionChanged = true;
      }
      if (!editable && state.selectedPositions.size) {
        state.selectedPositions.clear();
        paintPositionSelection();
        selectionChanged = true;
      }
      if (selectionChanged) {
        renderPanel();
        notifyUiState();
      }
      for (const marker of battlefield.querySelectorAll('.combat-scene-position-marker.is-draggable')) {
        marker.classList.toggle('can-edit', editable);
        marker.setAttribute('aria-disabled', String(!editable));
        marker.tabIndex = editable ? 0 : -1;
      }
    }

    function formationAnchorDraft() {
      const saved = getScene()?.formationAnchors;
      if (saved) return Object.fromEntries(Object.entries(saved).map(([id, point]) => [id, {...point}]));
      const bounds = battlefield.getBoundingClientRect();
      const anchors = {};
      for (const slot of positionSlots('ally')) {
        const point = positionAnchor(slot);
        anchors[slot.dataset.slot] = {
          x: clamp((point.x - bounds.left) / bounds.width, .02, .48),
          y: clamp((point.y - bounds.top) / bounds.height, .02, .98)
        };
      }
      return anchors;
    }

    function arrangeSelectedPositions(action) {
      if (!editablePositions()) return;
      const ids = [...state.selectedPositions];
      if (ids.length < 2 || (action.startsWith('distribute-') && ids.length < 3)) return;
      const anchors = formationAnchorDraft();
      const points = ids.map(id => ({id, ...anchors[id]}));
      if (points.some(point => !Number.isFinite(point.x) || !Number.isFinite(point.y))) return;
      const xs = points.map(point => point.x);
      const ys = points.map(point => point.y);
      const minimumX = Math.min(...xs), maximumX = Math.max(...xs);
      const minimumY = Math.min(...ys), maximumY = Math.max(...ys);
      if (action === 'align-top' || action === 'align-horizontal') {
        const y = action === 'align-top' ? minimumY : ys.reduce((sum, value) => sum + value, 0) / ys.length;
        for (const id of ids) anchors[id] = {...anchors[id], y};
      } else if (action === 'align-vertical') {
        const x = xs.reduce((sum, value) => sum + value, 0) / xs.length;
        for (const id of ids) anchors[id] = {...anchors[id], x};
      } else if (action === 'center-selection') {
        const dx = clamp(.25 - (minimumX + maximumX) / 2, .02 - minimumX, .48 - maximumX);
        const dy = clamp(.5 - (minimumY + maximumY) / 2, .02 - minimumY, .98 - maximumY);
        for (const id of ids) anchors[id] = {x: anchors[id].x + dx, y: anchors[id].y + dy};
      } else if (action === 'distribute-horizontal' || action === 'distribute-vertical') {
        const axis = action === 'distribute-horizontal' ? 'x' : 'y';
        const ordered = points.sort((a, b) => a[axis] - b[axis] || a.id.localeCompare(b.id));
        const first = ordered[0][axis], last = ordered.at(-1)[axis];
        for (let index = 1; index < ordered.length - 1; index++) {
          const id = ordered[index].id;
          anchors[id] = {...anchors[id], [axis]: first + (last - first) * index / (ordered.length - 1)};
        }
      } else return;
      saveScene({...getScene(), formationAnchors: anchors}, true);
      renderPositionMarkers();
    }

    function openPositionResetDialog() {
      if (!editablePositions()) return;
      if (!positionResetDialog.open) positionResetDialog.showModal();
    }

    function onPositionResetClick(event) {
      const action = event.target.closest('[data-scene-action]')?.dataset.sceneAction;
      if (action === 'cancel-position-reset') {
        positionResetDialog.close();
      } else if (action === 'confirm-position-reset') {
        const next = {...getScene()};
        delete next.formationAnchors;
        state.selectedPositions.clear();
        saveScene(next, true);
        positionResetDialog.close();
        renderPanel();
        renderPositionMarkers();
        notifyUiState();
      }
    }

    function stopPositionDrag() {
      window.removeEventListener('pointermove', onPositionPointerMove);
      window.removeEventListener('pointerup', onPositionPointerUp);
      window.removeEventListener('pointercancel', onPositionPointerUp);
      window.removeEventListener('keydown', onPositionKeyDown);
      state.positionDrag = null;
      state.positionDraft = null;
    }

    function onPositionPointerDown(event) {
      const marker = event.target.closest?.('.combat-scene-position-marker.is-draggable');
      if (event.button !== 0 || state.positionDrag || !editablePositions()) return;
      if (marker) {
        const id = marker.dataset.scenePosition.slice('ally:'.length);
        if (event.shiftKey) {
          onPositionEditStart?.();
          if (state.selectedPositions.has(id)) state.selectedPositions.delete(id);
          else state.selectedPositions.add(id);
          paintPositionSelection();
          renderPanel();
          notifyUiState();
          event.preventDefault();
          return;
        }
        if (!state.selectedPositions.has(id)) {
          state.selectedPositions = new Set([id]);
          paintPositionSelection();
          renderPanel();
          notifyUiState();
        }
        state.positionDrag = {
          kind: 'points', ids: [...state.selectedPositions], pointerId: event.pointerId,
          startX: event.clientX, startY: event.clientY, anchors: formationAnchorDraft(), moved: false
        };
      } else {
        const handle = event.target.closest?.('[data-scene-handle]');
        if ((handle && !handle.classList.contains('combat-scene-edit-frame'))
          || event.target.closest?.('.combat-unit-card, .combat-client-stats-drawer')) return;
        state.positionDrag = {
          kind: 'marquee', pointerId: event.pointerId,
          startX: event.clientX, startY: event.clientY,
          endX: event.clientX, endY: event.clientY,
          baseSelection: new Set(state.selectedPositions), additive: event.shiftKey, moved: false
        };
      }
      onPositionEditStart?.();
      window.addEventListener('pointermove', onPositionPointerMove);
      window.addEventListener('pointerup', onPositionPointerUp);
      window.addEventListener('pointercancel', onPositionPointerUp);
      window.addEventListener('keydown', onPositionKeyDown);
      event.preventDefault();
    }

    function onPositionPointerMove(event) {
      const drag = state.positionDrag;
      if (!drag || event.pointerId !== drag.pointerId) return;
      if (!editablePositions()) {
        stopPositionDrag();
        renderPositionMarkers();
        return;
      }
      if (!drag.moved && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 3) return;
      drag.moved = true;
      if (drag.kind === 'marquee') {
        drag.endX = event.clientX;
        drag.endY = event.clientY;
        const left = Math.min(drag.startX, drag.endX), right = Math.max(drag.startX, drag.endX);
        const top = Math.min(drag.startY, drag.endY), bottom = Math.max(drag.startY, drag.endY);
        const selected = drag.additive ? new Set(drag.baseSelection) : new Set();
        for (const slot of positionSlots('ally')) {
          const point = positionAnchor(slot);
          if (point.x >= left && point.x <= right && point.y >= top && point.y <= bottom) selected.add(slot.dataset.slot);
        }
        state.selectedPositions = selected;
        paintPositionSelection();
        paintPositionSelectionBox();
        event.preventDefault();
        return;
      }
      const bounds = battlefield.getBoundingClientRect();
      const selected = drag.ids.map(id => drag.anchors[id]);
      const minimumX = Math.min(...selected.map(point => point.x));
      const maximumX = Math.max(...selected.map(point => point.x));
      const minimumY = Math.min(...selected.map(point => point.y));
      const maximumY = Math.max(...selected.map(point => point.y));
      const dx = clamp((event.clientX - drag.startX) / bounds.width, .02 - minimumX, .48 - maximumX);
      const dy = clamp((event.clientY - drag.startY) / bounds.height, .02 - minimumY, .98 - maximumY);
      state.positionDraft = {
        ...drag.anchors,
      };
      for (const id of drag.ids) state.positionDraft[id] = {
        x: drag.anchors[id].x + dx, y: drag.anchors[id].y + dy
      };
      renderPositionMarkers();
      event.preventDefault();
    }

    function onPositionPointerUp(event) {
      const drag = state.positionDrag;
      if (!drag || event.pointerId !== drag.pointerId) return;
      if (drag.kind === 'marquee') {
        if (!drag.moved && !drag.additive) state.selectedPositions.clear();
        stopPositionDrag();
        paintPositionSelectionBox();
        paintPositionSelection();
        renderPanel();
        notifyUiState();
        event.preventDefault();
        return;
      }
      const hadPreview = Boolean(state.positionDraft);
      const draft = event.type === 'pointerup' && editablePositions() && drag.moved
        ? state.positionDraft : null;
      stopPositionDrag();
      if (draft) saveScene({...getScene(), formationAnchors: draft}, true);
      if (hadPreview) renderPositionMarkers();
      event.preventDefault();
    }

    function onPositionKeyDown(event) {
      if (event.key !== 'Escape' || !state.positionDrag) return;
      const drag = state.positionDrag;
      if (drag.kind === 'marquee') state.selectedPositions = new Set(drag.baseSelection);
      stopPositionDrag();
      renderPositionMarkers();
      renderPanel();
      notifyUiState();
      event.preventDefault();
    }

    function onPositionDoubleClick(event) {
      const marker = event.target.closest?.('.combat-scene-position-marker.is-draggable');
      if (!marker || !editablePositions()) return;
      const next = {...getScene()};
      if (event.shiftKey) {
        openPositionResetDialog();
        event.preventDefault();
        return;
      } else {
        const id = marker.dataset.scenePosition.slice('ally:'.length);
        const slot = [...positionSlots('ally')].find(item => item.dataset.slot === id);
        if (!slot || !next.formationAnchors) return;
        const priorTranslate = slot.style.translate;
        slot.style.removeProperty('translate');
        const point = positionAnchor(slot);
        slot.style.translate = priorTranslate;
        const bounds = battlefield.getBoundingClientRect();
        next.formationAnchors = {
          ...next.formationAnchors,
          [id]: {
            x: clamp((point.x - bounds.left) / bounds.width, .02, .48),
            y: clamp((point.y - bounds.top) / bounds.height, .02, .98)
          }
        };
      }
      saveScene(next, true);
      renderPositionMarkers();
      event.preventDefault();
    }

    function renderScene() {
      if (state.disposed) return;
      let surface = battlefield.querySelector(':scope > .combat-scene-surface');
      if (!surface) {
        surface = document.createElement('div');
        surface.className = 'combat-scene-surface';
        surface.setAttribute('aria-hidden', 'true');
        battlefield.prepend(surface);
      }
      let positions = battlefield.querySelector(':scope > .combat-scene-position-overlay');
      if (!positions) {
        positions = document.createElement('div');
        positions.className = 'combat-scene-position-overlay';
        battlefield.append(positions);
      }
      let overlay = battlefield.querySelector(':scope > .combat-scene-edit-overlay');
      if (!overlay) {
        overlay = document.createElement('div');
        overlay.className = 'combat-scene-edit-overlay';
        battlefield.append(overlay);
      }
      surface.replaceChildren();
      overlay.replaceChildren();
      observeStage();
      renderPositionMarkers();
      if (!root.classList.contains('client-preview-active')) return;
      const rect = battlefield.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      if (width < 1 || height < 1) return;
      for (const layer of [...layers()].reverse()) {
        if (layer.visible === false) continue;
        const asset = state.loaded.get(layer.assetId);
        if (!asset) {
          void loadAsset(layer.assetId);
          continue;
        }
        const item = document.createElement('div');
        item.className = 'combat-scene-item';
        item.dataset.sceneLayerId = layer.id;
        const geom = geometry(layer, asset, width, height);
        positionElement(item, geom);
        const image = document.createElement('img');
        image.src = asset.url;
        image.alt = '';
        image.draggable = false;
        item.append(image);
        surface.append(item);
      }
      const selected = selectedLayer();
      if (!state.editing || !selected || selected.locked || selected.visible === false) return;
      const asset = state.loaded.get(selected.assetId);
      if (!asset) return;
      const geom = geometry(selected, asset, width, height);
      const frame = document.createElement('div');
      frame.className = 'combat-scene-edit-frame';
      frame.dataset.sceneHandle = 'move';
      positionElement(frame, geom);
      for (const corner of ['tl', 'tr', 'bl', 'br']) {
        const handle = document.createElement('span');
        handle.className = `combat-scene-edit-handle ${corner}`;
        handle.dataset.sceneHandle = 'scale';
        handle.title = '拖动自由缩放；按住 Shift 等比缩放';
        frame.append(handle);
      }
      const rotate = document.createElement('span');
      rotate.className = 'combat-scene-edit-rotate';
      rotate.dataset.sceneHandle = 'rotate';
      rotate.title = '拖动旋转';
      frame.append(rotate);
      overlay.append(frame);
      const controls = document.createElement('div');
      controls.className = 'combat-scene-edit-controls';
      controls.style.left = `${width / 2}px`;
      controls.style.top = '24px';
      for (const [label, handle, title] of [
        ['✥', 'move', '拖动图层'],
        ['⤢', 'scale-relative', '拖动等比缩放'],
        ['⟳', 'rotate-relative', '拖动旋转']
      ]) {
        const button = makeButton(label, '', title);
        delete button.dataset.sceneAction;
        button.dataset.sceneHandle = handle;
        controls.append(button);
      }
      overlay.append(controls);
    }

    function renderLibrary() {
      const list = dialog.querySelector('[data-scene-library-list]');
      if (!list) return;
      list.replaceChildren();
      if (!state.assets.length) {
        const empty = document.createElement('p');
        empty.className = 'combat-scene-empty';
        empty.textContent = native?.listSceneAssets ? '素材库为空。点击“导入 SVG”添加场景素材。' : '当前环境无法访问场景素材库。';
        list.append(empty);
        return;
      }
      for (const asset of state.assets) {
        const row = document.createElement('div');
        row.className = 'combat-scene-asset-row';
        row.dataset.sceneAssetId = asset.id;
        const preview = document.createElement('div');
        preview.className = 'combat-scene-asset-preview';
        const image = document.createElement('img');
        image.alt = '';
        const loaded = state.loaded.get(asset.id);
        if (loaded) image.src = loaded.url;
        else void loadAsset(asset.id);
        preview.append(image);
        const info = document.createElement('div');
        info.className = 'combat-scene-asset-info';
        const input = document.createElement('input');
        input.type = 'text';
        input.value = asset.name;
        input.maxLength = 80;
        input.setAttribute('aria-label', '场景素材名称');
        input.dataset.sceneAssetName = asset.id;
        const small = document.createElement('small');
        small.textContent = `${Math.ceil((asset.bytes || 0) / 1024)} KB · SVG`;
        info.append(input, small);
        const actions = document.createElement('div');
        actions.className = 'combat-scene-asset-actions';
        if (state.libraryMode === 'create') actions.append(makeButton('创建图层', 'choose-asset'));
        actions.append(makeButton('改名', 'rename-asset'));
        const used = allReferencedAssetIds().has(asset.id);
        const remove = makeButton(state.deleteArmedId === asset.id ? '确认删除' : '删除素材', 'delete-asset');
        remove.disabled = used;
        remove.title = used ? '此素材仍被场景图层（含其他分组）引用，请先删除相关图层' : '永久删除素材库中的 SVG';
        actions.append(remove);
        row.append(preview, info, actions);
        list.append(row);
      }
    }

    async function openLibrary(mode) {
      state.libraryMode = mode;
      state.deleteArmedId = '';
      dialog.querySelector('h3').textContent = mode === 'create' ? '选择素材创建图层' : '场景素材库';
      dialog.querySelector('[data-scene-status]').textContent = mode === 'create'
        ? '新导入的素材先进入素材库，请再点“创建图层”。'
        : '删除图层不会删除素材库中的 SVG。';
      await refreshAssets();
      if (!dialog.open) dialog.showModal();
    }

    function addLayer(asset) {
      const id = `scene_layer_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
      const layer = {
        id, assetId: asset.id, name: asset.name,
        visible: true, locked: false, x: .5, y: .5, scaleX: 1, scaleY: 1, rotation: 0, fit: 'cover'
      };
      commit(items => items.unshift(layer));
      state.selectedId = id;
      state.renamingId = '';
      state.editing = true;
      renderPanel();
      renderScene();
      notifyUiState({ensurePreviewOpen: true});
      dialog.close();
      toast?.('已创建场景图层；素材仍保存在场景素材库中');
    }

    function beginRename(id) {
      if (!id) return;
      if (state.selectionTimer) window.clearTimeout(state.selectionTimer);
      state.selectionTimer = 0;
      state.selectedId = id;
      state.renamingId = id;
      renderPanel();
      const input = panel.querySelector('[data-scene-rename]');
      input?.focus();
      input?.select();
    }

    function beginGroupRename(groupId) {
      if (!groupId) return;
      state.renamingGroupId = groupId;
      state.deleteGroupArmedId = '';
      renderPanel();
      const input = panel.querySelector('[data-scene-group-rename]');
      input?.focus();
      input?.select();
    }

    function onPanelDoubleClick(event) {
      const chip = event.target.closest('[data-scene-action="select-group"]');
      if (chip && panel.contains(chip)) {
        const groupId = chip.dataset.sceneGroupId;
        if (groupId) {
          const {active} = resolveGroupState();
          if (active.id !== groupId) {
            state.selectedId = '';
            state.renamingId = '';
            state.editing = false;
            commitGroups(draft => { draft.activeGroupId = groupId; });
          }
          beginGroupRename(groupId);
        }
        return;
      }
      const button = event.target.closest('[data-scene-action="select-layer"]');
      if (button && panel.contains(button)) beginRename(button.closest('[data-scene-layer-id]')?.dataset.sceneLayerId);
    }

    function onPanelClick(event) {
      const button = event.target.closest('[data-scene-action]');
      if (!button || !panel.contains(button)) return;
      const action = button.dataset.sceneAction;
      if (action !== 'delete-group' && state.deleteGroupArmedId) state.deleteGroupArmedId = '';
      const row = button.closest('[data-scene-layer-id]');
      const id = row?.dataset.sceneLayerId;
      const index = layers().findIndex(layer => layer.id === id);
      if (action === 'select-group') {
        const groupId = button.dataset.sceneGroupId;
        if (!groupId) return;
        state.selectedId = '';
        state.renamingId = '';
        state.renamingGroupId = '';
        state.editing = false;
        commitGroups(draft => { draft.activeGroupId = groupId; });
        return;
      } else if (action === 'add-group') {
        const newId = `scene_group_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
        state.selectedId = '';
        state.renamingId = '';
        state.editing = false;
        commitGroups(draft => {
          const name = `新场景 ${draft.groups.length + 1}`;
          draft.groups.push({id: newId, name, layers: []});
          draft.activeGroupId = newId;
        });
        beginGroupRename(newId);
        toast?.('已新建空白场景分组');
        return;
      } else if (action === 'rename-group') {
        const {active} = resolveGroupState();
        beginGroupRename(active.id);
        return;
      } else if (action === 'save-group-rename') {
        const input = panel.querySelector('[data-scene-group-rename]');
        const groupId = input?.dataset.sceneGroupRename;
        const name = input?.value.trim().slice(0, 60);
        state.renamingGroupId = '';
        if (groupId && name) {
          commitGroups(draft => {
            const target = draft.groups.find(g => g.id === groupId);
            if (target) target.name = name;
          });
          toast?.(`场景分组已改名为「${name}」`);
        } else {
          renderPanel();
        }
        return;
      } else if (action === 'cancel-group-rename') {
        state.renamingGroupId = '';
        renderPanel();
        return;
      } else if (action === 'duplicate-group') {
        const newId = `scene_group_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
        state.selectedId = '';
        state.renamingId = '';
        state.renamingGroupId = '';
        state.editing = false;
        commitGroups(draft => {
          const source = draft.groups.find(g => g.id === draft.activeGroupId) || draft.groups[0];
          const clonedLayers = source.layers.map((layer, idx) => ({
            ...layer,
            id: `scene_layer_${Date.now().toString(36)}_${idx}_${Math.random().toString(36).slice(2, 6)}`
          }));
          draft.groups.push({
            id: newId,
            name: `${source.name} 副本`.slice(0, 60),
            layers: clonedLayers
          });
          draft.activeGroupId = newId;
        });
        toast?.('已复制当前场景分组');
        return;
      } else if (action === 'delete-group') {
        const {groups, active} = resolveGroupState();
        if (groups.length <= 1) return;
        if (active.layers.length > 0 && state.deleteGroupArmedId !== active.id) {
          state.deleteGroupArmedId = active.id;
          renderPanel();
          return;
        }
        state.deleteGroupArmedId = '';
        state.renamingGroupId = '';
        state.selectedId = '';
        state.renamingId = '';
        state.editing = false;
        const deletedName = active.name;
        commitGroups(draft => {
          const idx = draft.groups.findIndex(g => g.id === active.id);
          if (idx >= 0 && draft.groups.length > 1) {
            draft.groups.splice(idx, 1);
            draft.activeGroupId = draft.groups[Math.max(0, idx - 1)].id;
          }
        });
        toast?.(`已删除场景分组「${deletedName}」；素材仍保留在场景素材库中`);
        return;
      } else if (action === 'toggle-panel') {
        state.expanded = !state.expanded;
        renderPanel();
      } else if (action === 'toggle-positions') {
        state.showPositions = !state.showPositions;
        if (state.showPositions) onPositionEditStart?.();
        if (!state.showPositions) {
          state.selectedPositions.clear();
          if (state.positionDrag) stopPositionDrag();
          if (positionResetDialog.open) positionResetDialog.close();
        }
        renderPanel();
        renderPositionMarkers();
        notifyUiState({ensurePreviewOpen: state.showPositions});
      } else if (action === 'reset-positions') {
        openPositionResetDialog();
      } else if (['align-top', 'align-horizontal', 'align-vertical', 'center-selection',
        'distribute-horizontal', 'distribute-vertical'].includes(action)) {
        if (isRemoteCanvas() && typeof onUiCommand === 'function') {
          onUiCommand({...getUiState(), command: {type: 'arrange', action}});
        } else {
          arrangeSelectedPositions(action);
        }
      } else if (action === 'toggle-editor') {
        state.editorExpanded = !state.editorExpanded;
        renderPanel();
      } else if (action === 'open-library') void openLibrary('manage');
      else if (action === 'add-layer') void openLibrary('create');
      else if (action === 'save-rename' && id) {
        const name = row.querySelector('[data-scene-rename]')?.value.trim().slice(0, 80);
        state.renamingId = '';
        if (name) commit(items => {
          const item = items.find(layer => layer.id === id);
          if (item) item.name = name;
        });
        else renderPanel();
      } else if (action === 'cancel-rename') {
        state.renamingId = '';
        renderPanel();
      }
      else if (action === 'select-layer' && id) {
        state.selectedId = id;
        for (const item of panel.querySelectorAll('[data-scene-layer-id]')) {
          item.classList.toggle('selected', item.dataset.sceneLayerId === id);
        }
        renderScene();
        notifyUiState();
        if (state.selectionTimer) window.clearTimeout(state.selectionTimer);
        state.selectionTimer = window.setTimeout(() => {
          state.selectionTimer = 0;
          renderPanel();
        }, 550);
      } else if (action === 'edit-layer' && id) {
        state.editing = state.selectedId === id ? !state.editing : true;
        state.selectedId = id;
        renderPanel();
        renderScene();
        notifyUiState({ensurePreviewOpen: state.editing});
      } else if (action === 'toggle-visible' && index >= 0) {
        commit(items => { items[index].visible = items[index].visible === false; });
      } else if (action === 'toggle-locked' && state.selectedId) {
        commit(items => {
          const item = items.find(layer => layer.id === state.selectedId);
          if (item) item.locked = !item.locked;
        });
        if (selectedLayer()?.locked) state.editing = false;
        renderPanel();
        renderScene();
        notifyUiState();
      } else if (action === 'move-up' && index > 0) {
        commit(items => { const [item] = items.splice(index, 1); items.splice(index - 1, 0, item); });
      } else if (action === 'move-down' && index >= 0 && index < layers().length - 1) {
        commit(items => { const [item] = items.splice(index, 1); items.splice(index + 1, 0, item); });
      } else if (action === 'remove-layer' && index >= 0) {
        commit(items => items.splice(index, 1));
        if (state.renamingId === id) state.renamingId = '';
        if (state.selectedId === id) { state.selectedId = ''; state.editing = false; }
        renderPanel();
        renderScene();
        notifyUiState();
        toast?.('图层已删除；场景素材仍保留在素材库中');
      }
    }

    function onPanelKeydown(event) {
      if (event.key === 'F2' && event.target.matches?.('[data-scene-action="select-layer"]')) {
        event.preventDefault();
        beginRename(event.target.closest('[data-scene-layer-id]')?.dataset.sceneLayerId);
        return;
      }
      if (event.target.matches?.('[data-scene-group-rename]')) {
        if (event.key === 'Enter') {
          event.preventDefault();
          panel.querySelector('[data-scene-action="save-group-rename"]')?.click();
        } else if (event.key === 'Escape') {
          event.preventDefault();
          panel.querySelector('[data-scene-action="cancel-group-rename"]')?.click();
        }
        return;
      }
      if (!event.target.matches?.('[data-scene-rename]')) return;
      const row = event.target.closest('[data-scene-layer-id]');
      if (event.key === 'Enter') {
        event.preventDefault();
        row?.querySelector('[data-scene-action="save-rename"]')?.click();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        row?.querySelector('[data-scene-action="cancel-rename"]')?.click();
      }
    }

    function onPanelChange(event) {
      const field = event.target.dataset.sceneField;
      if (!field) return;
      const selected = selectedLayer();
      if (!selected) return;
      const raw = event.target.value;
      commit(items => {
        const item = items.find(layer => layer.id === selected.id);
        if (!item) return;
        if (field === 'name') item.name = String(raw).trim().slice(0, 80) || assetName(item.assetId);
        else if (field === 'fit') item.fit = raw === 'contain' ? 'contain' : 'cover';
        else if (field === 'x' || field === 'y') item[field] = clamp(finite(raw, 50) / 100, -1, 2);
        else if (field === 'rotation') item.rotation = clamp(finite(raw, 0), -360, 360);
        else if (field === 'scaleX' || field === 'scaleY') {
          const value = clamp(finite(raw, 100) / 100, .05, 20);
          item[field] = value;
        }
      });
    }

    async function onDialogClick(event) {
      const button = event.target.closest('[data-scene-action]');
      if (!button || !dialog.contains(button)) return;
      const action = button.dataset.sceneAction;
      const row = button.closest('[data-scene-asset-id]');
      const id = row?.dataset.sceneAssetId;
      if (action === 'close-library') { dialog.close(); return; }
      if (action === 'import-asset') { dialog.querySelector('[data-scene-file]').click(); return; }
      if (!id) return;
      const asset = state.assets.find(item => item.id === id);
      if (!asset) return;
      if (action === 'choose-asset') { addLayer(asset); return; }
      if (action === 'rename-asset') {
        const name = row.querySelector('[data-scene-asset-name]')?.value.trim();
        if (!name || name === asset.name) return;
        try {
          checked(await native.renameSceneAsset({id, name}));
          await refreshAssets();
          toast?.('场景素材已改名');
        } catch (error) { report(error); }
      } else if (action === 'delete-asset') {
        if (allReferencedAssetIds().has(id)) return;
        if (state.deleteArmedId !== id) {
          state.deleteArmedId = id;
          renderLibrary();
          return;
        }
        try {
          await window.__mudCombatStore?.flush?.();
          checked(await native.deleteSceneAsset(id));
          state.deleteArmedId = '';
          state.loaded.delete(id);
          await refreshAssets();
          toast?.('场景素材已从素材库删除');
        } catch (error) { report(error); }
      }
    }

    async function onImport(event) {
      const file = event.target.files?.[0];
      event.target.value = '';
      if (!file) return;
      if (!/\.svg$/i.test(file.name)) {
        toast?.('场景素材库只支持 SVG 文件', true);
        return;
      }
      try {
        const result = checked(await native.saveSceneAsset({name: file.name.replace(/\.svg$/i, ''), svg: await file.text()}));
        await refreshAssets();
        dialog.querySelector('[data-scene-status]').textContent = result?.reused
          ? '相同 SVG 已在素材库中，可直接选择创建图层。'
          : 'SVG 已保存到场景素材库；还未创建图层。';
        toast?.(result?.reused ? '场景素材已存在' : 'SVG 已导入场景素材库');
      } catch (error) { report(error); }
    }

    function onPointerDown(event) {
      const handle = event.target.closest('[data-scene-handle]');
      if (!handle || !battlefield.contains(handle) || event.button !== 0) return;
      if (handle.classList.contains('combat-scene-edit-frame') && editablePositions()) return;
      const layer = selectedLayer();
      if (!layer || !state.editing || layer.locked) return;
      const rect = battlefield.getBoundingClientRect();
      const cx = finite(layer.x, .5) * rect.width + rect.left;
      const cy = finite(layer.y, .5) * rect.height + rect.top;
      state.drag = {
        kind: handle.dataset.sceneHandle,
        id: layer.id,
        startX: event.clientX,
        startY: event.clientY,
        centerX: cx,
        centerY: cy,
        distance: Math.max(1, Math.hypot(event.clientX - cx, event.clientY - cy)),
        angle: Math.atan2(event.clientY - cy, event.clientX - cx),
        original: {...layer},
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height
      };
      if (state.drag.kind === 'scale') {
        const corner = ['tl', 'tr', 'bl', 'br'].find(name => handle.classList.contains(name));
        const asset = state.loaded.get(layer.assetId);
        if (!corner || !asset) { state.drag = null; return; }
        const geom = geometry(layer, asset, rect.width, rect.height);
        const signX = corner.endsWith('r') ? 1 : -1;
        const signY = corner.startsWith('b') ? 1 : -1;
        const angle = geom.rotation * Math.PI / 180;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const startWidth = geom.width * geom.scaleX;
        const startHeight = geom.height * geom.scaleY;
        const cornerX = cx + signX * startWidth / 2 * cos - signY * startHeight / 2 * sin;
        const cornerY = cy + signX * startWidth / 2 * sin + signY * startHeight / 2 * cos;
        state.drag.scale = {
          signX, signY, cos, sin,
          baseWidth: geom.width, baseHeight: geom.height,
          startWidth, startHeight,
          oppositeX: 2 * cx - cornerX,
          oppositeY: 2 * cy - cornerY,
          pointerOffsetX: event.clientX - cornerX,
          pointerOffsetY: event.clientY - cornerY
        };
      }
      event.preventDefault();
      window.addEventListener('pointermove', onPointerMove);
      window.addEventListener('pointerup', onPointerUp, {once: true});
      window.addEventListener('pointercancel', onPointerUp, {once: true});
    }

    function onPointerMove(event) {
      const drag = state.drag;
      if (!drag) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY - drag.startY;
      commit(items => {
        const layer = items.find(item => item.id === drag.id);
        if (!layer) return;
        if (drag.kind === 'move') {
          layer.x = clamp(finite(drag.original.x, .5) + dx / Math.max(1, drag.width), -1, 2);
          layer.y = clamp(finite(drag.original.y, .5) + dy / Math.max(1, drag.height), -1, 2);
        } else if (drag.kind === 'scale') {
          const scale = drag.scale;
          const vx = event.clientX - scale.pointerOffsetX - scale.oppositeX;
          const vy = event.clientY - scale.pointerOffsetY - scale.oppositeY;
          let nextWidth = clamp(scale.signX * (vx * scale.cos + vy * scale.sin), scale.baseWidth * .05, scale.baseWidth * 20);
          let nextHeight = clamp(scale.signY * (-vx * scale.sin + vy * scale.cos), scale.baseHeight * .05, scale.baseHeight * 20);
          if (event.shiftKey) {
            const widthRatio = nextWidth / scale.startWidth;
            const heightRatio = nextHeight / scale.startHeight;
            const ratio = Math.abs(widthRatio - 1) >= Math.abs(heightRatio - 1) ? widthRatio : heightRatio;
            const minimum = Math.max(scale.baseWidth * .05 / scale.startWidth, scale.baseHeight * .05 / scale.startHeight);
            const maximum = Math.min(scale.baseWidth * 20 / scale.startWidth, scale.baseHeight * 20 / scale.startHeight);
            const locked = clamp(ratio, minimum, maximum);
            nextWidth = scale.startWidth * locked;
            nextHeight = scale.startHeight * locked;
          }
          layer.scaleX = nextWidth / scale.baseWidth;
          layer.scaleY = nextHeight / scale.baseHeight;
          const localX = scale.signX * nextWidth / 2;
          const localY = scale.signY * nextHeight / 2;
          const centerX = scale.oppositeX + localX * scale.cos - localY * scale.sin;
          const centerY = scale.oppositeY + localX * scale.sin + localY * scale.cos;
          layer.x = clamp((centerX - drag.left) / drag.width, -1, 2);
          layer.y = clamp((centerY - drag.top) / drag.height, -1, 2);
        } else if (drag.kind === 'scale-relative') {
          const ratio = clamp(Math.exp((dx + dy) / 220), .05, 20);
          layer.scaleX = clamp(finite(drag.original.scaleX, 1) * ratio, .05, 20);
          layer.scaleY = clamp(finite(drag.original.scaleY, 1) * ratio, .05, 20);
        } else if (drag.kind === 'rotate') {
          const angle = Math.atan2(event.clientY - drag.centerY, event.clientX - drag.centerX);
          layer.rotation = clamp(finite(drag.original.rotation, 0) + (angle - drag.angle) * 180 / Math.PI, -360, 360);
        } else if (drag.kind === 'rotate-relative') {
          layer.rotation = clamp(finite(drag.original.rotation, 0) + dx * .6, -360, 360);
        }
      }, false);
      event.preventDefault();
    }

    function onPointerUp() {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      if (!state.drag) return;
      state.drag = null;
      commit(() => {}, true);
    }

    let markerFrame = 0;
    let observedStage = null;
    const stageObserver = new MutationObserver(schedulePositionMarkers);
    const layoutObserver = new MutationObserver(schedulePositionMarkers);
    function schedulePositionMarkers() {
      if (markerFrame || state.disposed) return;
      markerFrame = window.requestAnimationFrame(() => {
        markerFrame = 0;
        renderPositionMarkers();
      });
    }
    function observeStage() {
      const stage = battlefield.querySelector('[data-role="battlefield-stage"]');
      if (stage === observedStage) return;
      stageObserver.disconnect();
      observedStage = stage;
      if (stage) stageObserver.observe(stage, {attributes: true, attributeFilter: ['style']});
    }
    const mutationObserver = new MutationObserver(() => {
      if (!battlefield.querySelector(':scope > .combat-scene-surface')) renderScene();
    });
    mutationObserver.observe(battlefield, {childList: true});
    layoutObserver.observe(root, {attributes: true, attributeFilter: ['style', 'class']});
    const resizeObserver = new ResizeObserver(() => renderScene());
    resizeObserver.observe(battlefield);
    panel.addEventListener('click', onPanelClick);
    panel.addEventListener('dblclick', onPanelDoubleClick);
    panel.addEventListener('change', onPanelChange);
    panel.addEventListener('keydown', onPanelKeydown);
    positionResetDialog.addEventListener('click', onPositionResetClick);
    battlefield.addEventListener('pointerdown', onPositionPointerDown);
    battlefield.addEventListener('dblclick', onPositionDoubleClick);
    battlefield.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('click', onDialogClick);
    dialog.querySelector('[data-scene-file]').addEventListener('change', onImport);
    renderPanel();
    renderScene();
    void refreshAssets();

    function applyUiState(payload) {
      if (state.disposed || !payload || typeof payload !== 'object') return;
      state.applyingRemoteUi = true;
      try {
        if (typeof payload.selectedId === 'string') state.selectedId = payload.selectedId;
        if (typeof payload.editing === 'boolean') state.editing = payload.editing;
        if (typeof payload.showPositions === 'boolean') {
          const turnedOn = payload.showPositions && !state.showPositions;
          state.showPositions = payload.showPositions;
          if (turnedOn) onPositionEditStart?.();
          if (!state.showPositions) {
            state.selectedPositions.clear();
            if (state.positionDrag) stopPositionDrag();
            if (positionResetDialog.open) positionResetDialog.close();
          }
        }
        if (Array.isArray(payload.selectedPositions)) {
          state.selectedPositions = new Set(payload.selectedPositions.filter(item => typeof item === 'string'));
        }
        renderPanel();
        renderScene();
        if (payload.command?.type === 'arrange' && typeof payload.command.action === 'string') {
          arrangeSelectedPositions(payload.command.action);
        }
      } finally {
        state.applyingRemoteUi = false;
      }
    }

    return {
      refreshPositionInteractivity,
      getUiState,
      applyUiState,
      refresh() {
        if (!isRemoteCanvas() && !root.classList.contains('client-preview-active') && positionResetDialog.open) positionResetDialog.close();
        renderPanel();
        renderScene();
        void refreshAssets();
      },
      dispose() {
        state.disposed = true;
        if (positionResetDialog.open) positionResetDialog.close();
        mutationObserver.disconnect();
        layoutObserver.disconnect();
        stageObserver.disconnect();
        resizeObserver.disconnect();
        if (markerFrame) window.cancelAnimationFrame(markerFrame);
        if (state.selectionTimer) window.clearTimeout(state.selectionTimer);
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerup', onPointerUp);
        window.removeEventListener('pointercancel', onPointerUp);
        stopPositionDrag();
        panel.removeEventListener('click', onPanelClick);
        panel.removeEventListener('dblclick', onPanelDoubleClick);
        panel.removeEventListener('change', onPanelChange);
        panel.removeEventListener('keydown', onPanelKeydown);
        positionResetDialog.removeEventListener('click', onPositionResetClick);
        battlefield.removeEventListener('pointerdown', onPointerDown);
        battlefield.removeEventListener('pointerdown', onPositionPointerDown);
        battlefield.removeEventListener('dblclick', onPositionDoubleClick);
        dialog.removeEventListener('click', onDialogClick);
      }
    };
  }

  window.MudCombatSceneLayers = Object.freeze({create});
})();
