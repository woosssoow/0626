(function () {
  'use strict';

  const button = document.getElementById('archive-manager-button');
  const dialog = document.getElementById('archive-manager-dialog');
  const confirmDialog = document.getElementById('archive-delete-confirm-dialog');
  if (!button || !dialog || !confirmDialog) return;

  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const formatBytes = bytes => {
    const n = Number(bytes) || 0;
    if (n < 1024) return `${n} B`;
    if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
    if (n < 1024 * 1024 * 1024) return `${(n / (1024 * 1024)).toFixed(2)} MB`;
    return `${(n / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  };

  const tabPaperdoll = document.getElementById('archive-tab-paperdoll2');
  const tabPlanning = document.getElementById('archive-tab-planning');
  const rulesEl = document.getElementById('archive-rules-box');
  const summaryEl = document.getElementById('archive-summary-bar');
  const statusEl = document.getElementById('archive-status-message');
  const tbodyEl = document.getElementById('archive-table-body');
  const selectAllEl = document.getElementById('archive-select-all');
  const deleteSelectedBtn = document.getElementById('archive-delete-selected');
  const pruneBtn = document.getElementById('archive-prune-now');
  const refreshBtn = document.getElementById('archive-refresh');
  const directoryPathEl = document.getElementById('archive-directory-path');
  const openDirectoryBtn = document.getElementById('archive-open-directory');
  const chooseDirectoryBtn = document.getElementById('archive-choose-directory');

  const confirmTextEl = document.getElementById('archive-confirm-text');
  const confirmListEl = document.getElementById('archive-confirm-list');
  const confirmProceedBtn = document.getElementById('archive-confirm-proceed');
  const confirmCancelBtn = document.getElementById('archive-confirm-cancel');

  let activeTab = 'paperdoll2';
  let data = {
    paperdoll2: {items: [], totalCount: 0, totalBytes: 0, primaryFile: null, rules: {todayLimit: 10, pastDayLimit: 1, retentionDays: 30, migrationRetentionDays: 30}},
    planning: {items: [], totalCount: 0, totalBytes: 0, primaryFile: null, rules: {dailyLimit: 5, totalLimit: 30}}
  };
  const selectedIds = new Set();
  let pendingDeleteTargets = [];

  function setStatus(text, isError = false) {
    if (!statusEl) return;
    statusEl.textContent = text || '';
    statusEl.classList.toggle('error', Boolean(isError));
  }

  function currentBucket() {
    return activeTab === 'planning' ? data.planning : data.paperdoll2;
  }

  function renderRules() {
    if (activeTab === 'paperdoll2') {
      const r = data.paperdoll2.rules || {todayLimit: 10, pastDayLimit: 1, retentionDays: 30, migrationRetentionDays: 30};
      rulesEl.innerHTML = `<strong>纸娃娃系统自动备份与清理规则</strong>
        <ul>
          <li><strong>当日限制</strong>：每天最多保留 <strong>${r.todayLimit}</strong> 个最新备份，超出后最新备份自动覆盖删除当日最旧备份（支持当日最近 ${r.todayLimit} 步撤销）。</li>
          <li><strong>历史日折叠</strong>：非当天的历史自然日每天仅保留当日最新 <strong>${r.pastDayLimit}</strong> 个备份。</li>
          <li><strong>30 日自动过期</strong>：超过 <strong>${r.retentionDays}</strong> 天的常规备份与历史遗留迁移快照（如 <code>proportion-v1-*</code>、<code>depth-layer-v1-*</code> 等）统一自动删除。</li>
          <li><strong>安全保护</strong>：手动删除仅清理备份文件，不会影响当前主存档 <code>paperdoll2-library.json</code>。</li>
        </ul>`;
    } else {
      const r = data.planning.rules || {dailyLimit: 5, totalLimit: 30};
      rulesEl.innerHTML = `<strong>策划数据自动备份规则</strong>
        <ul>
          <li><strong>当日限制</strong>：每天最多保留 <strong>${r.dailyLimit}</strong> 个自动备份（<code>dat-*.json</code>），超出后自动删除当日最旧备份。</li>
          <li><strong>总量上限</strong>：最多保留最近 <strong>${r.totalLimit}</strong> 个自动备份，超出后自动删除最旧备份。</li>
          <li><strong>安全保护</strong>：手动删除仅清理备份文件，不会影响当前主存档 <code>jiuzhou-planning.json</code>。</li>
        </ul>`;
    }
  }

  function syncSelectionUi() {
    const items = currentBucket().items || [];
    const validIds = new Set(items.map(item => item.id));
    for (const id of [...selectedIds]) if (!validIds.has(id)) selectedIds.delete(id);
    const count = selectedIds.size;
    if (deleteSelectedBtn) {
      deleteSelectedBtn.disabled = count === 0;
      deleteSelectedBtn.textContent = count > 0 ? `删除所选（${count}）` : '删除所选';
    }
    if (selectAllEl) {
      selectAllEl.checked = items.length > 0 && count === items.length;
      selectAllEl.indeterminate = count > 0 && count < items.length;
      selectAllEl.disabled = items.length === 0;
    }
  }

  function render() {
    tabPaperdoll?.classList.toggle('active', activeTab === 'paperdoll2');
    tabPaperdoll?.setAttribute('aria-selected', String(activeTab === 'paperdoll2'));
    tabPlanning?.classList.toggle('active', activeTab === 'planning');
    tabPlanning?.setAttribute('aria-selected', String(activeTab === 'planning'));
    if (pruneBtn) pruneBtn.hidden = activeTab !== 'paperdoll2';

    renderRules();
    const bucket = currentBucket();
    const primary = bucket.primaryFile;
    summaryEl.innerHTML = `
      <div class="archive-manager-summary-meta">
        <span>当前主存档：<strong>${esc(primary?.fileName || '—')}</strong>（${primary?.exists ? formatBytes(primary.bytes) : '未生成'}）</span>
        <span>备份数量：<strong>${bucket.totalCount || 0}</strong> 个</span>
        <span>备份总占用：<strong>${formatBytes(bucket.totalBytes || 0)}</strong></span>
      </div>`;

    const items = bucket.items || [];
    if (!items.length) {
      tbodyEl.innerHTML = '<tr><td colspan="6" class="archive-manager-empty">当前分类下暂无备份文件</td></tr>';
      syncSelectionUi();
      return;
    }
    tbodyEl.innerHTML = items.map(item => {
      const checked = selectedIds.has(item.id) ? ' checked' : '';
      const badgeClass = item.category === 'migration' ? 'migration' : item.categoryLabel === '当日备份' ? 'today' : '';
      return `<tr data-archive-id="${esc(item.id)}">
        <td><input type="checkbox" data-archive-check="${esc(item.id)}" aria-label="选择 ${esc(item.fileName)}"${checked}></td>
        <td class="archive-file-name">${esc(item.fileName)}</td>
        <td><span class="archive-badge ${badgeClass}">${esc(item.categoryLabel || '备份')}</span></td>
        <td class="archive-date">${esc(item.dateText || '—')}</td>
        <td class="archive-size">${formatBytes(item.bytes)}</td>
        <td><button type="button" class="archive-row-delete" data-archive-delete="${esc(item.id)}">删除</button></td>
      </tr>`;
    }).join('');
    syncSelectionUi();
  }

  async function refresh(silent = false) {
    if (!window.jiuzhouNative?.listArchives) {
      setStatus('当前环境不支持读取本机存档目录', true);
      return;
    }
    try {
      if (!silent) setStatus('正在读取存档列表…');
      const res = await window.jiuzhouNative.listArchives();
      data = {
        paperdoll2: res?.paperdoll2 || data.paperdoll2,
        planning: res?.planning || data.planning,
        directory: res?.directory || '',
        isEnvOverride: Boolean(res?.isEnvOverride)
      };
      if (directoryPathEl) {
        directoryPathEl.textContent = data.directory || '—';
        directoryPathEl.title = data.directory || '';
      }
      if (chooseDirectoryBtn) {
        chooseDirectoryBtn.disabled = Boolean(data.isEnvOverride);
        chooseDirectoryBtn.title = data.isEnvOverride
          ? '当前由环境变量 MUD_PLANNING_DIR 指定'
          : '选择本地 Git 仓库中的「quest/策划编辑器存档」目录，切换后自动重新载入';
      }
      render();
      if (!silent) setStatus('');
    } catch (error) {
      setStatus('读取存档列表失败：' + (error?.message || String(error)), true);
    }
  }

  function requestDeleteConfirmation(targets) {
    if (!targets.length) return;
    pendingDeleteTargets = targets;
    const totalBytes = targets.reduce((sum, item) => sum + (Number(item.bytes) || 0), 0);
    confirmTextEl.textContent = `确认永久删除以下 ${targets.length} 个备份文件（预计释放 ${formatBytes(totalBytes)}）？删除后无法恢复，但不会影响当前主存档。`;
    const preview = targets.slice(0, 8).map(item => `<li>${esc(item.fileName)}（${esc(item.dateText || '')} · ${formatBytes(item.bytes)}）</li>`).join('');
    const rest = targets.length > 8 ? `<li>…… 其余 ${targets.length - 8} 个文件</li>` : '';
    confirmListEl.innerHTML = preview + rest;
    if (!confirmDialog.open) confirmDialog.showModal();
  }

  async function executePendingDelete() {
    const targets = pendingDeleteTargets.slice();
    pendingDeleteTargets = [];
    if (confirmDialog.open) confirmDialog.close();
    if (!targets.length || !window.jiuzhouNative?.deleteArchives) return;
    try {
      setStatus('正在删除备份…');
      const res = await window.jiuzhouNative.deleteArchives(targets.map(item => ({scope: item.scope, fileName: item.fileName})));
      for (const item of targets) selectedIds.delete(item.id);
      await refresh(true);
      setStatus(`已删除 ${res?.deleted?.length || 0} 个备份，释放 ${formatBytes(res?.freedBytes || 0)}`);
    } catch (error) {
      setStatus('删除失败：' + (error?.message || String(error)), true);
    }
  }

  button.addEventListener('click', () => {
    selectedIds.clear();
    if (!dialog.open) dialog.showModal();
    refresh();
  });

  tabPaperdoll?.addEventListener('click', () => {
    if (activeTab === 'paperdoll2') return;
    activeTab = 'paperdoll2';
    selectedIds.clear();
    setStatus('');
    render();
  });

  tabPlanning?.addEventListener('click', () => {
    if (activeTab === 'planning') return;
    activeTab = 'planning';
    selectedIds.clear();
    setStatus('');
    render();
  });

  refreshBtn?.addEventListener('click', () => refresh());

  openDirectoryBtn?.addEventListener('click', async () => {
    if (!window.jiuzhouNative?.openArchiveDirectory) return;
    try {
      await window.jiuzhouNative.openArchiveDirectory();
    } catch (error) {
      setStatus('打开目录失败：' + (error?.message || String(error)), true);
    }
  });

  chooseDirectoryBtn?.addEventListener('click', async () => {
    if (!window.jiuzhouNative?.chooseArchiveDirectory) return;
    try {
      window.__mudCombatFlushPending?.();
      window.__mudFlushItemEditor?.();
      setStatus('请选择存档目录…');
      const res = await window.jiuzhouNative.chooseArchiveDirectory();
      if (res?.canceled) {
        setStatus('');
        return;
      }
      setStatus(`已切换存档目录至：${res?.directory || ''}，正在重新载入…`);
    } catch (error) {
      setStatus('切换存档目录失败：' + (error?.message || String(error)), true);
    }
  });

  pruneBtn?.addEventListener('click', async () => {
    if (!window.jiuzhouNative?.pruneArchives) return;
    try {
      setStatus('正在按规则清理过期备份…');
      const res = await window.jiuzhouNative.pruneArchives();
      await refresh(true);
      setStatus(res?.removedCount > 0
        ? `已按规则清理 ${res.removedCount} 个备份，释放 ${formatBytes(res.freedBytes || 0)}`
        : '当前备份均符合保留规则，无需清理');
    } catch (error) {
      setStatus('清理失败：' + (error?.message || String(error)), true);
    }
  });

  selectAllEl?.addEventListener('change', () => {
    const items = currentBucket().items || [];
    if (selectAllEl.checked) items.forEach(item => selectedIds.add(item.id));
    else selectedIds.clear();
    render();
  });

  tbodyEl?.addEventListener('change', e => {
    const cb = e.target.closest('[data-archive-check]');
    if (!cb) return;
    const id = cb.dataset.archiveCheck;
    if (cb.checked) selectedIds.add(id);
    else selectedIds.delete(id);
    syncSelectionUi();
  });

  tbodyEl?.addEventListener('click', e => {
    const btn = e.target.closest('[data-archive-delete]');
    if (!btn) return;
    const item = (currentBucket().items || []).find(entry => entry.id === btn.dataset.archiveDelete);
    if (item) requestDeleteConfirmation([item]);
  });

  deleteSelectedBtn?.addEventListener('click', () => {
    const items = (currentBucket().items || []).filter(item => selectedIds.has(item.id));
    if (items.length) requestDeleteConfirmation(items);
  });

  confirmProceedBtn?.addEventListener('click', () => executePendingDelete());
  confirmCancelBtn?.addEventListener('click', () => {
    pendingDeleteTargets = [];
    if (confirmDialog.open) confirmDialog.close();
  });
})();
