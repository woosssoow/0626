(function () {
  'use strict';
  const C=window.Paperdoll2Core,root=document.getElementById('paperdoll2-root');
  if(!C||!root)return;
  const native=window.jiuzhouNative;
  const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const socketLabels={head:'头部',neck:'颈部',hip:'腰胯',lsh:'左肩',rsh:'右肩',le:'左肘',re:'右肘',lw:'左手腕',rw:'右手腕',lh:'左髋',rh:'右髋',lk:'左膝',rk:'右膝',la:'左脚踝',ra:'右脚踝'};
  const socketLabel=id=>socketLabels[id]||id;
  const socketOptions=(C.attachmentSocketIds||[]).map(id=>`<option value="${esc(id)}">${esc(socketLabel(id))}</option>`).join('');
  const depthLayerOptions=(C.ATTACHMENT_DEPTH_LAYERS||['behind_body','between_far_and_torso','between_torso_and_near','in_front_of_body','follow_socket']).map(id=>`<option value="${esc(id)}">${esc((C.ATTACHMENT_DEPTH_LAYER_LABELS||{})[id]||id)}</option>`).join('');
  const MAX_ACTIONS=C.MAX_TIMELINE_ACTIONS||5000;
  const actionCategoryLabels={active:'主动动作',hit:'受击动作',dodge:'闪避动作',parry:'招架动作',downed:'被击倒动作',dead:'已死亡动作',controlled:'被控制动作',stance:'持续姿态',reaction:'旧受动动作·待细分'};
  const actionCategories=C.TIMELINE_ACTION_CATEGORIES||['active','hit','dodge','parry','downed','dead','controlled','stance'];
  const activeRoles=C.ACTIVE_TIMELINE_ROLES||['full','startup','strike','recovery'];
  const activeRoleLabels=C.ACTIVE_TIMELINE_ROLE_LABELS||{full:'完整动作（单段）',startup:'起手（前摇）',strike:'攻击（出招）',recovery:'收招（后摇）'};
  const activeRoleShortLabels={full:'完整',startup:'起手',strike:'攻击',recovery:'收招'};
  const activeRoleValue=action=>C.activeTimelineRole?C.activeTimelineRole(action):(action?.category==='active'&&activeRoles.includes(action.activeRole)?action.activeRole:'full');
  const validActionCategory=value=>actionCategories.includes(value);
  const actionCategoryLabel=value=>actionCategoryLabels[value]||'待分类';
  const weaponCategories=C.ACTION_WEAPON_CATEGORIES||['fist','sword','blade','spear','staff','whip','dart'];
  const weaponCategoryShortLabels=C.ACTION_WEAPON_CATEGORY_SHORT_LABELS||{fist:'拳套',sword:'剑',blade:'刀',spear:'枪',staff:'棍',whip:'鞭',dart:'暗器'};
  const actionWeaponTagsText=action=>(Array.isArray(action?.weaponCategories)?action.weaponCategories:[]).map(c=>weaponCategoryShortLabels[c]||c).join(' ');
  const reactionRegionShortLabel=category=>category==='hit'?'受击':category==='dodge'?'闪避':category==='parry'?'招架':'';
  const actionSystemLabel=action=>{
    if(action?.category==='hit')return `${C.HIT_REGION_LABELS[action.reactionRegion||C.DEFAULT_HIT_REGION]}受击`;
    if(action?.category==='dodge'||action?.category==='parry'){
      const suffix=reactionRegionShortLabel(action.category);
      const region=C.HIT_REGIONS.includes(action.reactionRegion)?C.HIT_REGION_LABELS[action.reactionRegion]:'通用';
      return `${region}${suffix}`;
    }
    if(action?.category==='active')return activeRoleShortLabels[activeRoleValue(action)]||'主动动作';
    return actionCategoryLabel(action?.category);
  };
  const actionCategoryOptions=(selected,placeholder)=>`<option value=""${validActionCategory(selected)?'':' selected'} disabled>${placeholder|| (selected==='reaction'?'旧受动动作·请选择新类别':'请选择类别')}</option>`+actionCategories.map(value=>`<option value="${value}"${selected===value?' selected':''}>${actionCategoryLabels[value]}</option>`).join('');
  const activeRoleOptions=(selected='full')=>activeRoles.map(value=>{
    const ms=C.ACTIVE_TIMELINE_DEFAULT_DURATIONS?.[value]||1500;
    const suffix=value==='full'?`默认 ${ms}ms`:`可复用 · 默认 ${ms}ms`;
    return `<option value="${value}"${selected===value?' selected':''}>${activeRoleLabels[value]}（${suffix}）</option>`;
  }).join('');
  const actionCategoryMigrationHint=action=>action?.category==='reaction'?'<p class="sf-hint sf-warning">此动作仍是旧「受动反应」类别，请明确选择新的具体类别后保存。</p>':'';
  const uid=prefix=>prefix+'_'+crypto.randomUUID().replace(/-/g,'');
  const eye=on=>on?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 3 18 18M9 5.5A12 12 0 0 1 12 5c6.5 0 10 7 10 7a19 19 0 0 1-4 4M6 6A20 20 0 0 0 2 12s3.5 7 10 7c1.3 0 2.5-.3 3.6-.7"/></svg>';
  const playIcon=playing=>playing?'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5-10-6.5Z"/></svg>';
  const rewindIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="5.5" width="2.5" height="13" rx="1"/><path d="M18 5.5v13L9 12l9-6.5Z"/></svg>';
  const undoIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5 3 10l5 5M3 10h11a6 6 0 1 1-5.2 9"/></svg>';
  const redoIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m16 5 5 5-5 5m5-5H10a6 6 0 1 0 5.2 9"/></svg>';
  const previousIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14.5 5-7 7 7 7"/></svg>';
  const nextIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5 7 7-7 7"/></svg>';
  const loopIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 4l3 3-3 3"/><path d="M20 7H7a4 4 0 0 0-4 4"/><path d="M7 20l-3-3 3-3"/><path d="M4 17h13a4 4 0 0 0 4-4"/></svg>';
  const state={lib:C.defaultLibrary(),revision:0,ready:false,blocked:false,time:0,timeDirty:false,timelineActionId:null,bone:'rl',selected:null,weaponId:null,weaponAssetId:null,effectAssetId:null,effectGradientDrawMode:false,effectGradientDrag:null,assets:{},viewMode:'timeline',poseDraftBeforePreview:null,keyframeEditSession:null,anchorDrag:null,positionDrag:null,attackPointDrag:null,timelineFrameDrag:null,timelineCursorDrag:null,timelineFrameClickSuppressed:false,framePosePreviewActive:false,framePosePreviewId:null,
    timelineEffectId:null,timelineEffectDrag:null,timelineEffectFrameDrag:null,timelineEffectBarDrag:null,timelineEffectLibraryDrag:null,timelineEffectLibrarySearch:'',expandedEffectIds:new Set(),
    actionSidebarOpen:true,actionFilter:'all',collapsedActionCategories:new Set(),actionCategoryGroupExpanded:new Map(),
    comboOpen:false,comboPlaying:false,comboLoop:false,comboTime:0,comboRaf:0,comboConfig:{stanceId:'',startupId:'',strikeIds:[''],recoveryId:'',transitionMs:100},previewPreviousKeyframe:null,
    handles:true,arrow:true,sideColors:true,alwaysShowJoints:false,lockBoneLengths:false,fkMode:false,pinLeftFoot:false,pinRightFoot:false,spacePanning:false,attachmentClipboard:null,
    selectedFrameIds:new Set(),durationMode:'scale',previewNextKeyframe:false,loopRange:{startU:null,endU:null},previewOutcome:'none',
    undo:[],redo:[],generation:0,savedGeneration:0,persisting:false,timer:0,playing:false,playbackMode:null,previewSpeed:1,raf:0,turn:null,
    // A sampler belongs to the current timeline revision.  All timeline
    // views share the sample for the current time so one RAF never evaluates
    // the pose independently in draw(), syncInputs() and the preview.
    timelineSampler:null,timelineSamplerGeneration:-1,sampleCache:null,sampledAttachmentTransforms:null,playbackMarkers:[],
    selectedProceduralEffectId:null,procLibraryFilter:'all',
    weaponEditorAssetId:null,weaponEditorDrag:null,weaponEditorSwing:false,weaponEditorSwingRaf:0,weaponEditorSwingStart:0,weaponEditorDraftPoints:null,
    effectWorkspaceFolderId:null,effectWorkspaceAssetId:null,
    drag:null,canvasPan:null,weaponDrag:null,weaponTransformMode:false,weaponTransformSnapshot:null,nodeFocus:null,wheelTimer:0,width:700,height:470,view:{x:350,y:210,scale:1},hits:[],message:'正在读取火柴人库…',error:false};
  const blankDraftJson=JSON.stringify(state.lib.draft);
  let framePoseFolderId=null,framePosePickerMode='keyframe';
  let tlEffectFolderId=null,tlEffectLibraryMode='add';
  window.__paperdoll2PlaybackMarkers=[];
  const q=id=>root.querySelector('#sf-'+id),current=()=>state.turn?.pose||state.lib.draft.pose;
  root.innerHTML=`<div class="sf-app">
    <header class="sf-toolbar"><nav class="sf-view-tabs" aria-label="纸娃娃系统编辑工作区"><button type="button" id="sf-view-timeline" class="sf-view-tab sf-active" aria-selected="true">时间轴编辑</button><button type="button" id="sf-view-skeleton" class="sf-view-tab" aria-selected="false">骨骼编辑</button><button type="button" id="sf-view-weapons" class="sf-view-tab" aria-selected="false">武器素材</button><button type="button" id="sf-view-effects" class="sf-view-tab" aria-selected="false">特效素材</button></nav>
      <span id="sf-save-state" role="status">正在读取…</span>
      <button type="button" id="sf-undo" class="sf-history-button" aria-label="撤销" title="撤销（⌘Z / Ctrl+Z）">${undoIcon}</button><button type="button" id="sf-redo" class="sf-history-button" aria-label="重做" title="重做（⇧⌘Z / Ctrl+Y）">${redoIcon}</button>
      <div id="sf-pose-actions" class="sf-toolbar-actions" hidden><button type="button" id="sf-new">新姿势</button><button type="button" id="sf-save-as">另存为</button><button type="button" id="sf-save" class="sf-primary" title="⌘S / Ctrl+S">保存姿势</button></div>
      <div id="sf-timeline-actions" class="sf-toolbar-actions"><button type="button" id="sf-new-timeline">新动作</button><button type="button" id="sf-save-timeline-as">另存为</button><button type="button" id="sf-rename-timeline">改名</button><button type="button" id="sf-save-timeline" class="sf-primary" title="⌘S / Ctrl+S">保存动作</button></div></header>
    <div id="sf-skeleton-view" class="sf-view sf-skeleton-view" hidden>
    <div class="sf-workspace">
      <aside class="sf-library sf-panel" aria-label="姿势与分组"><div class="sf-panel-title"><strong>姿势与分组</strong><button type="button" id="sf-master-eye" class="sf-icon" title="全部显示／隐藏" aria-label="姿势库总显隐"></button></div>
        <div class="sf-library-tools"><button type="button" id="sf-group">＋ 新建组</button><button type="button" id="sf-expand">展开全部</button><button type="button" id="sf-collapse">折叠全部</button></div>
        <input id="sf-search" type="search" placeholder="搜索姿势或分组（空格多关键词）" aria-label="搜索姿势或分组">
        <div id="sf-tree" class="sf-tree" role="tree" aria-label="姿势库"></div>
        <div class="sf-library-actions"><button type="button" id="sf-rename">重命名</button><button type="button" id="sf-move">移入分组</button><button type="button" id="sf-delete" class="sf-danger">删除</button></div>
        <p class="sf-hint">点击姿势继续编辑；拖到项目上、下边缘可排序，拖到分组中间可移入组。组的眼睛影响子项目，眼睛不删除数据。</p>
      </aside>
      <main class="sf-center"><div id="sf-keyframe-edit-banner" class="sf-keyframe-edit-banner sf-panel" hidden role="region" aria-label="关键帧编辑返回条"><div class="sf-kf-banner-info"><span class="sf-kf-banner-badge">关键帧编辑</span><span id="sf-kf-banner-text" class="sf-kf-banner-text"></span></div><div class="sf-kf-banner-actions"><label id="sf-kf-prev-ref-wrap" class="sf-kf-prev-ref-toggle" hidden title="临时将时间轴里的上一关键帧作为浅蓝参考残影叠加在画布上，返回时间轴后自动恢复原参考设置"><input id="sf-kf-prev-ref" type="checkbox">显示上一关键帧作参考</label><button type="button" id="sf-kf-save-return" class="sf-primary">保存并返回时间轴</button><button type="button" id="sf-kf-cancel-return">放弃并返回</button></div></div><div class="sf-pose-meta sf-panel"><label>姿势名称<input id="sf-name" maxlength="80" aria-label="姿势名称"></label><label>保存到<select id="sf-destination" aria-label="姿势保存分组"></select></label></div>
        <div class="sf-stage-wrap"><div class="sf-stage-tools"><div class="sf-stage-control-group"><label><input id="sf-arrow" type="checkbox" checked>朝向箭头</label><label title="在骨骼编辑画布用蓝／红区分左右四肢，并在手腕脚踝标注左／右；仅用于编辑辅助，不影响时间轴预览与战斗模拟"><input id="sf-side-colors" type="checkbox" checked>区分左右</label><label title="选中单根骨骼时仍保留全部关节点显示，方便连续摆姿势"><input id="sf-all-joints" type="checkbox">常显关节</label><label title="隐藏长度拉伸方点并锁定当前骨骼长度，防止摆姿势时误改身体比例"><input id="sf-lock-lengths" type="checkbox">锁定骨长</label></div><div class="sf-stage-control-group"><button type="button" id="sf-mirror-pose" class="sf-stage-toggle" title="左右镜像当前骨骼、武器层与特效层（围绕角色中心原地翻面，支持 ⌘Z 撤销）">镜像</button><button type="button" id="sf-fk-mode" class="sf-stage-toggle" aria-pressed="false" title="开启后拖动肘／膝关节做纯 FK 旋转（整条手臂/腿及绑定武器刚性一起转动）">纯 FK 旋转</button><button type="button" id="sf-pin-left-foot" class="sf-stage-toggle" aria-pressed="false" title="钉住左脚踝位置：拖动腰胯下蹲或移动重心时左腿自动 IK 保持踩地">钉左脚</button><button type="button" id="sf-pin-right-foot" class="sf-stage-toggle" aria-pressed="false" title="钉住右脚踝位置：拖动腰胯下蹲或移动重心时右腿自动 IK 保持踩地">钉右脚</button><button type="button" id="sf-ground-lock" role="switch" aria-checked="false" title="点击切换自动贴脚／锁定地面"><span class="sf-ground-switch" aria-hidden="true"></span><span id="sf-ground-mode-label">自动贴脚</span></button><div class="sf-reference-controls"><label title="浅蓝实线仅作参考，与当前人物使用同一地面和比例"><input id="sf-reference" type="checkbox">显示参考</label><label title="取消勾选后隐藏骨骼编辑锚点"><input id="sf-handles" type="checkbox" checked>显示锚点</label><select id="sf-reference-source" aria-label="参考来源" title="默认参考随当前转向；已保存姿势保留原动作和朝向。选择来源会显示参考。"><option value="default">默认参考</option><option value="pose">已保存姿势</option></select><select id="sf-reference-pose" class="sf-frame-pose-source" aria-label="选择参考姿势" aria-hidden="true" tabindex="-1" hidden></select><button type="button" id="sf-reference-pose-toggle" class="sf-reference-pose-toggle" aria-label="选择参考姿势" aria-haspopup="dialog" aria-expanded="false" aria-controls="sf-frame-pose-picker" hidden><span id="sf-reference-pose-label">暂无已保存姿势</span><span class="sf-action-picker-arrow" aria-hidden="true">▾</span></button></div><button type="button" id="sf-fit">适应画布</button></div></div>
          <div class="sf-stage-canvas"><svg id="sf-stage" role="img" aria-label="火柴人骨骼编辑画布"></svg><svg id="sf-socket-flash" aria-hidden="true"></svg></div><div id="sf-hidden" class="sf-hidden-note" hidden>当前姿势已隐藏，点击眼睛重新显示</div>
          <div id="sf-stage-footer" class="sf-stage-footer"><div class="sf-stage-legend"><span id="sf-node-mode" class="sf-node-mode">全部关节点 · 点击节点显示相关控制</span><span id="sf-side-legend" class="sf-side-legend"><i class="sf-side-chip sf-side-left"></i>左肢<i class="sf-side-chip sf-side-right"></i>右肢</span><span><i class="sf-dot"></i>圆点调姿势／角度</span><span><i class="sf-square"></i>方点调长度</span><span><i class="sf-diamond"></i>菱形调弧度</span><span id="sf-reference-hint" hidden>参考残影</span></div><div class="sf-zoom-controls" role="group" aria-label="画布视图缩放" title="在画布内滚动鼠标滚轮缩放，范围 25%～400%"><button type="button" id="sf-zoom-out" aria-label="缩小视图">−</button><output id="sf-zoom-value" aria-label="当前视图缩放">100%</output><button type="button" id="sf-zoom-in" aria-label="放大视图">＋</button><button type="button" id="sf-zoom-reset" title="回到 100% 并居中">重置</button></div></div></div>
        <div class="sf-facing sf-panel"><div class="sf-row"><strong>身体转向</strong><output id="sf-facing-value"></output><label class="sf-yaw-toggle" title="关闭时范围 -90°～+90°；开启后支持 -180°～+180° 全周 360° 转向"><input id="sf-allow-full-yaw" type="checkbox">允许 360°</label><button type="button" id="sf-turn">预览 180° 转身</button></div>
          <input id="sf-facing" type="range" min="-90" max="90" step="1" aria-label="身体转向角度"><div class="sf-scale"><button data-yaw="-180" data-full-yaw="true" hidden>背面 −180°</button><button data-yaw="-90">左侧 −90°</button><button data-yaw="0">正面 0°</button><button data-yaw="90">右侧 +90°</button><button data-yaw="180" data-full-yaw="true" hidden>背面 +180°</button></div></div>
      </main>
      <aside class="sf-inspector sf-panel" aria-label="属性与图层">
        <div class="sf-panel-title sf-inspector-heading sf-layers-title sf-weapon-title"><button type="button" id="sf-weapon-collapse" class="sf-attachment-collapse" aria-label="收起武器层" aria-expanded="true" aria-controls="sf-weapon-body"><span class="sf-layer-chevron" aria-hidden="true">▾</span><strong>武器层</strong></button><button type="button" id="sf-weapon-eye" class="sf-icon" aria-label="武器层总显隐"></button></div>
        <div id="sf-weapon-body" class="sf-attachment-body">
        <div class="sf-weapon-library"><label>已导入素材<select id="sf-weapon-library" aria-label="选择已导入武器素材"></select></label><button type="button" id="sf-weapon-add">添加到姿势</button></div>
        <div class="sf-weapon-tools"><button type="button" id="sf-weapon-gallery-open" aria-haspopup="dialog" aria-expanded="false" aria-controls="sf-weapon-gallery">素材画廊</button><button type="button" id="sf-weapon-import">导入 SVG</button><button type="button" id="sf-weapon-rename-asset">素材改名</button><button type="button" id="sf-weapon-delete-asset" class="sf-danger" title="从素材库删除当前选中的武器 SVG 文件（自动检查引用）">删素材</button><button type="button" id="sf-weapon-transform" title="Command+T / Ctrl+T">自由变换</button><input id="sf-weapon-file" type="file" accept=".svg,image/svg+xml" hidden></div>
        <div class="sf-attachment-clipboard-bar"><button type="button" id="sf-copy-attachments" title="复制当前姿势的全部武器与特效附件，以便粘贴到其他姿势">复制姿势附件</button><button type="button" id="sf-paste-attachments" disabled title="将剪贴板中的附件粘贴到当前姿势">粘贴附件</button></div>
        <div id="sf-weapons" class="sf-layers sf-weapons" role="list" aria-label="武器实例"></div>
        <div id="sf-weapon-editor" class="sf-weapon-editor" hidden>
          <div class="sf-number-row"><label>实例名称<input id="sf-weapon-name" type="text" maxlength="80"></label><label>资源<select id="sf-weapon-asset"></select></label></div>
          <div class="sf-weapon-quick-sockets" role="group" aria-label="快捷装配挂点"><button type="button" data-weapon-quick-socket="rw" title="绑定并贴紧右手腕，随右手深度排序">右手 rw</button><button type="button" data-weapon-quick-socket="lw" title="绑定并贴紧左手腕，随左手深度排序">左手 lw</button><button type="button" data-weapon-quick-socket="back" title="背负于躯干后方（深度层级：身体后方）">背后</button><button type="button" id="sf-weapon-swap-hand" title="在左手腕与右手腕间切换并自动水平镜像">左右手互换</button></div>
          <label>绑定方式<select id="sf-weapon-binding"><option value="free">自由摆放</option><option value="bone">跟随骨骼</option></select></label>
          <label id="sf-weapon-socket-field">跟随挂点<select id="sf-weapon-socket">${socketOptions}</select></label>
          <label id="sf-weapon-pin-field" class="sf-pin-socket-toggle"><input id="sf-weapon-pin-socket" type="checkbox">锚点贴紧挂点（锁定偏移为 0）</label>
          <label>遮挡层级<select id="sf-weapon-depth-layer">${depthLayerOptions}</select></label>
          <div class="sf-number-row"><label>X<input id="sf-weapon-x" type="number" step="0.1"></label><label>Y<input id="sf-weapon-y" type="number" step="0.1"></label></div>
          <div class="sf-number-row"><label>旋转 °<input id="sf-weapon-rotation" type="number" step="1"></label><label>同层排序<input id="sf-weapon-z" type="number" min="-1000" max="1000" step="1"></label></div>
          <div class="sf-number-row"><label>横向缩放<input id="sf-weapon-scale-x" type="number" step="0.01"></label><label>纵向缩放<input id="sf-weapon-scale-y" type="number" step="0.01"></label></div>
          <div class="sf-number-row"><label>锚点 X<input id="sf-weapon-pivot-x" type="number" min="0" max="1" step="0.01"></label><label>锚点 Y<input id="sf-weapon-pivot-y" type="number" min="0" max="1" step="0.01"></label></div>
          <div class="sf-pivot-actions"><button type="button" id="sf-weapon-save-pivot" title="将当前锚点写入素材库默认设置，后续添加到其他姿势时自动沿用">存为素材默认锚点</button></div>
          <div class="sf-weapon-flags"><label><input id="sf-weapon-flip-x" type="checkbox">水平镜像</label><label><input id="sf-weapon-flip-y" type="checkbox">垂直镜像</label><label><input id="sf-weapon-locked" type="checkbox">锁定变换</label></div>
          <div class="sf-weapon-actions"><button type="button" id="sf-weapon-duplicate">复制</button><button type="button" id="sf-weapon-delete" class="sf-danger">删除</button></div>
          <p class="sf-hint" id="sf-weapon-hint">自由模式的位置相对于纸娃娃根节点保存。跟随模式的位置相对于挂点保存。</p>
        </div>
        </div>
        <div class="sf-panel-title sf-inspector-heading sf-layers-title sf-effect-title"><button type="button" id="sf-effect-collapse" class="sf-attachment-collapse" aria-label="展开特效层" aria-expanded="false" aria-controls="sf-effect-body"><span class="sf-layer-chevron" aria-hidden="true">▾</span><strong>特效层</strong></button><button type="button" id="sf-effect-eye" class="sf-icon" aria-label="特效层总显隐"></button></div>
        <div id="sf-effect-body" class="sf-attachment-body" hidden>
          <div class="sf-weapon-library sf-effect-unified-bar"><select id="sf-effect-library" class="sf-frame-pose-source" aria-label="选择已导入特效素材" hidden aria-hidden="true" tabindex="-1"></select><button type="button" id="sf-effect-gallery-open" class="sf-effect-gallery-btn" aria-haspopup="dialog" aria-expanded="false" aria-controls="sf-tl-effect-library">＋ 从特效库添加</button><button type="button" id="sf-effect-transform" title="Command+T / Ctrl+T">自由变换</button><button type="button" id="sf-effect-add" hidden aria-hidden="true" tabindex="-1">添加到姿势</button><button type="button" id="sf-effect-import" hidden aria-hidden="true" tabindex="-1">导入 SVG</button><button type="button" id="sf-effect-rename-asset" hidden aria-hidden="true" tabindex="-1">素材改名</button><input id="sf-effect-file" type="file" accept=".svg,image/svg+xml" hidden></div>
          <div id="sf-effects" class="sf-layers sf-weapons" role="list" aria-label="特效实例"></div>
          <div id="sf-effect-editor" class="sf-weapon-editor" hidden>
            <div class="sf-number-row"><label>实例名称<input id="sf-effect-name" type="text" maxlength="80"></label><div class="sf-tl-effect-asset-field sf-effect-asset-field"><span>资源</span><select id="sf-effect-asset" class="sf-frame-pose-source" hidden aria-hidden="true" tabindex="-1"></select><button type="button" id="sf-effect-asset-toggle" class="sf-tl-effect-asset-toggle" aria-label="更换当前特效实例的素材" aria-haspopup="dialog" aria-expanded="false" aria-controls="sf-tl-effect-library"><span id="sf-effect-asset-label">暂无素材</span><span class="sf-action-picker-arrow" aria-hidden="true">▾</span></button></div></div>
            <label>绑定方式<select id="sf-effect-binding"><option value="free">自由摆放</option><option value="bone">跟随骨骼</option></select></label>
            <label id="sf-effect-socket-field">跟随挂点<select id="sf-effect-socket">${socketOptions}</select></label>
            <label id="sf-effect-pin-field" class="sf-pin-socket-toggle"><input id="sf-effect-pin-socket" type="checkbox">锚点贴紧挂点（锁定偏移为 0）</label>
            <label>遮挡层级<select id="sf-effect-depth-layer">${depthLayerOptions}</select></label>
            <div class="sf-number-row"><label>X<input id="sf-effect-x" type="number" step="0.1"></label><label>Y<input id="sf-effect-y" type="number" step="0.1"></label></div>
            <div class="sf-number-row"><label>旋转 °<input id="sf-effect-rotation" type="number" step="1"></label><label>同层排序<input id="sf-effect-z" type="number" min="-1000" max="1000" step="1"></label></div>
            <div class="sf-number-row"><label>横向缩放<input id="sf-effect-scale-x" type="number" step="0.01"></label><label>纵向缩放<input id="sf-effect-scale-y" type="number" step="0.01"></label></div>
            <div class="sf-number-row"><label>锚点 X<input id="sf-effect-pivot-x" type="number" min="0" max="1" step="0.01"></label><label>锚点 Y<input id="sf-effect-pivot-y" type="number" min="0" max="1" step="0.01"></label></div>
            <div class="sf-pivot-actions"><button type="button" id="sf-effect-save-pivot" title="将当前锚点写入素材库默认设置，后续添加到其他姿势时自动沿用">存为素材默认锚点</button></div>
            <div class="sf-weapon-flags"><label><input id="sf-effect-flip-x" type="checkbox">水平镜像</label><label><input id="sf-effect-flip-y" type="checkbox">垂直镜像</label><label><input id="sf-effect-locked" type="checkbox">锁定变换</label></div>
            <label class="sf-effect-opacity">整体透明度 <output id="sf-effect-opacity-value">100%</output><input id="sf-effect-opacity" type="range" min="0" max="100" step="1" aria-label="特效整体透明度"></label>
            <div class="sf-effect-gradient-controls"><label><input id="sf-effect-gradient" type="checkbox">线性渐隐</label><button type="button" id="sf-effect-gradient-draw" aria-pressed="false" title="按住鼠标拖线，起点完全显示、终点完全透明；Shift 锁定 45°，Esc 取消本次拖线">在画布拖线</button></div>
            <p class="sf-hint">在特效上拖线：起点完全显示、终点完全透明；按 Shift 锁定 45° 方向，松开鼠标应用。渐隐随特效旋转。</p>
            <div class="sf-weapon-actions"><button type="button" id="sf-effect-duplicate">复制</button><button type="button" id="sf-effect-delete" class="sf-danger">删除</button></div>
          </div>
        </div>
        <div class="sf-panel-title sf-inspector-heading"><strong>骨骼属性</strong></div>
        <label>当前骨骼<select id="sf-bone">${Object.entries(C.labels).map(([k,v])=>`<option value="${k}">${v}</option>`).join('')}</select></label>
        <div class="sf-number-row"><label>关节角度 °<input id="sf-angle" type="number" step="1" min="-180" max="180"></label><label>画面长度 px<input id="sf-length" type="number" min="12" max="190" step="1"></label></div>
        <div class="sf-bone-reset-actions"><button type="button" id="sf-reset-bone-len" title="将当前选中骨骼恢复为标准长度">恢复当前骨长</button><button type="button" id="sf-reset-all-lens" title="将全身骨骼长度恢复为标准比例（保留当前角度与弯折）">全身标准比例</button><button type="button" id="sf-reset-root" title="将人物根节点 (X, Y) 归零回画布中心">根节点归零</button></div>
        <label class="sf-bend-label">肘／膝弯折<output id="sf-bend-value"></output><input id="sf-bend" type="range" min="-179" max="179" step="1"></label>
        <div id="sf-bend-scale" class="sf-scale"><span>−179°</span><span>0° 伸直</span><span>+179°</span></div><button id="sf-flip" type="button">切换弯折方向</button>
        <label class="sf-curve-label">骨段弧度<output id="sf-curve-value"></output><input id="sf-curve" type="range" min="-30" max="30" step="0.5" aria-label="骨段弧度"></label><div class="sf-curve-actions"><button id="sf-curve-natural" type="button">轻微弧度</button><button id="sf-curve-straight" type="button">拉直骨段</button></div>
        <p class="sf-hint">拖手腕或脚踝可联动肘膝；拖菱形只改变选中骨段的弧度，两端关节保持原位。长度指画面中的可见长度。</p>
        <div class="sf-panel-title sf-layers-title"><strong>身体部件</strong><button type="button" id="sf-layer-eye" class="sf-icon" aria-label="身体部件总显隐"></button></div><div id="sf-layers" class="sf-layers"></div>
      </aside>
    </div>
    </div>
    <div id="sf-timeline-view" class="sf-view sf-timeline-view">
    <div id="sf-timeline-workspace" class="sf-timeline-workspace sf-action-sidebar-open">
      <aside id="sf-action-sidebar" class="sf-action-sidebar sf-panel" aria-label="动作库">
        <div class="sf-action-sidebar-head">
          <button type="button" id="sf-action-sidebar-collapse" class="sf-sidebar-collapse-btn" aria-label="收起动作库侧栏" aria-expanded="true" aria-controls="sf-action-picker" title="收起／展开动作库侧栏">‹</button>
          <strong>动作库</strong>
          <small id="sf-action-sidebar-count">0</small>
          <div class="sf-sidebar-head-actions">
            <button type="button" id="sf-action-refresh" class="sf-sidebar-head-btn" title="从磁盘重新读取最新动作库、姿势库与武器素材（无需重启应用）" aria-label="刷新动作库与姿势库">刷新</button>
            <button type="button" id="sf-action-toggle-all" class="sf-sidebar-head-btn" title="全部收起或展开所有大类与分组">全部收起</button>
            <button type="button" id="sf-action-new-group" class="sf-sidebar-new-group" title="新建动作分组">＋ 组</button>
          </div>
        </div>
        <div id="sf-action-picker" class="sf-action-picker sf-action-sidebar-body">
          <div class="sf-action-picker-tools">
            <input id="sf-action-search" type="search" placeholder="搜索动作、分组或类型（空格多关键词）" aria-label="搜索类别、动作或分组">
          </div>
          <div id="sf-action-role-filters" class="sf-action-role-filters" role="group" aria-label="按类型快速筛选">
            <button type="button" data-action-filter="all" class="sf-active" aria-pressed="true">全部</button>
            <button type="button" data-action-filter="startup" aria-pressed="false">起手</button>
            <button type="button" data-action-filter="strike" aria-pressed="false">攻击</button>
            <button type="button" data-action-filter="recovery" aria-pressed="false">收招</button>
            <button type="button" data-action-filter="full" aria-pressed="false">单段</button>
            <button type="button" data-action-filter="stance" aria-pressed="false">站姿</button>
            <button type="button" data-action-filter="reaction" aria-pressed="false">反应</button>
          </div>
          <div id="sf-action-tree" class="sf-action-tree" role="tree" aria-label="动作与分组"></div>
        </div>
      </aside>
      <div class="sf-timeline-main">
    <div class="sf-timeline-preview-layout"><section class="sf-timeline-preview sf-panel" aria-label="预览"><div class="sf-panel-title"><div class="sf-preview-title"><strong>预览</strong><label class="sf-check"><input id="sf-preview-previous" type="checkbox">显示上一关键帧</label><label class="sf-check" title="在预览画布用琥珀色虚影叠加下一关键帧姿势，方便双向洋葱皮对照"><input id="sf-preview-next" type="checkbox">显示下一关键帧</label><div class="sf-reference-action-controls"><label class="sf-check"><input id="sf-preview-reference-action" type="checkbox">显示参考动作</label><select id="sf-reference-action" aria-label="选择参考动作" title="选择要叠加预览的已保存动作"></select></div><label class="sf-preview-outcome-ctl" title="联调预览：选择命中／闪避／招架后，越过攻击点时敌方 B 实时播放对应部位反应动作，并按触发条件过滤特效"><span>对招预览</span><select id="sf-preview-outcome" aria-label="敌方 B 对招预览结果"><option value="none">静立·全特效</option><option value="hit">命中受击</option><option value="dodge">闪避反应</option><option value="parry">招架反应</option></select></label></div><span class="sf-preview-status">姿势跟随关键帧位置；启用根部位移后以根部位移为准，A/B 固定为左右参考点</span></div><div class="sf-preview-stage-wrap"><svg id="sf-timeline-preview" role="img" aria-label="时间轴预览"></svg><div class="sf-preview-help">上方显示当前关键帧的骨骼姿势；未启用根部位移时，拖动骨骼姿势或黄色“当前关键帧位置点”可以编辑关键帧位置。主动动作的紫色菱形为可自由拖动的攻击点；近战点显示目标对应受击部位（头部／躯干／下盘）中心对齐线，远程点不做贴身校准。蓝色“我方 A”和红色“敌方 B”是固定的左右位置标注。</div></div><div class="sf-preview-legend"><span><i class="sf-anchor-dot sf-anchor-ally"></i>我方 A：固定位置标记</span><span><i class="sf-anchor-dot sf-anchor-enemy"></i>敌方 B：固定位置标记</span><span><i class="sf-pose-preview-dot"></i>当前关键帧姿势</span><span><i class="sf-previous-pose-preview-dot"></i>上一关键帧姿势</span><span><i class="sf-next-pose-preview-dot"></i>下一关键帧姿势</span><span><i class="sf-reference-action-preview-dot"></i>参考动作</span><span><i class="sf-keyframe-dot"></i>关键帧位置点／根部位移结果</span><span><i class="sf-attack-point-dot"></i>近战／远程攻击点（可拖动）</span><span><i class="sf-target-body-dot"></i>目标参考身体</span></div></section><aside class="sf-timeline-inspector sf-panel" aria-label="位置参考设置">
        <div class="sf-reference-panel-head">
          <strong>位置参考</strong>
          <button type="button" id="sf-reference-panel-toggle" class="sf-reference-panel-toggle sf-sidebar-collapse-btn" aria-label="展开位置参考" aria-expanded="false" aria-controls="sf-reference-panel-body" title="展开位置参考">‹</button>
        </div>
        <div id="sf-reference-panel-body" class="sf-reference-panel-body" hidden>
          <p class="sf-hint">A、B 固定在画布左右两侧并锁定真实对战朝向（我方朝右、敌方朝左），用于与战斗模拟器 1:1 统一设计距离、攻击点与特效坐标。</p>
          <label>我方 A 固定横向位置<span class="sf-ref-input-unit"><input id="sf-anchor-actor-x" type="number" value="12" disabled aria-label="我方 A 固定横向位置"><span>%</span></span></label>
          <label>敌方 B 固定横向位置<span class="sf-ref-input-unit"><input id="sf-anchor-target-x" type="number" value="88" disabled aria-label="敌方 B 固定横向位置"><span>%</span></span></label>
          <div class="sf-number-row"><label>我方朝向<select id="sf-anchor-actor-facing" disabled><option value="1">向右（面朝 B）</option><option value="-1">向左</option></select></label><label>敌方朝向<select id="sf-anchor-target-facing" disabled><option value="-1">向左（面朝 A）</option><option value="1">向右</option></select></label></div>
          <div class="sf-preview-guides"><strong>参考线</strong><label class="sf-check"><input id="sf-guide-ground" type="checkbox" checked>地面线</label><label class="sf-check"><input id="sf-guide-formations" type="checkbox">显示阵位提示</label></div>
          <button type="button" id="sf-reset-anchors" disabled>位置与朝向已固定</button>
        </div>
      </aside></div>
      <section class="sf-timeline sf-panel" aria-label="动画时间轴">
        <div class="sf-timeline-toolbar sf-timeline-group sf-clip-group">
          <span class="sf-control-label">动作</span>
          <div class="sf-inline-field sf-clip-name-field" hidden><span>当前动作</span><div id="sf-action-picker-wrap" class="sf-action-picker-wrap">
            <button type="button" id="sf-action-picker-toggle" class="sf-action-picker-toggle" aria-label="切换动作库侧栏" aria-expanded="true" aria-controls="sf-action-picker" title="点击展开／收起左侧动作库"><span id="sf-action-picker-label">加载中…</span><span class="sf-action-picker-arrow" aria-hidden="true">◂</span></button>
          </div></div>
          <label class="sf-inline-field sf-action-category-field">系统类别<select id="sf-action-category" aria-label="当前动作系统类别" required>${actionCategoryOptions(null,'旧动作待分类')}</select></label>
          <label id="sf-active-role-field" class="sf-inline-field sf-action-category-field" hidden>时间轴类型<select id="sf-active-role" aria-label="主动动作时间轴类型">${activeRoleOptions('full')}</select></label>
          <label id="sf-strike-anchor-field" class="sf-inline-field sf-action-category-field" hidden>定位基准<select id="sf-strike-anchor" aria-label="攻击片段画布基准位置"><option value="melee">近战交战位（B 身前）</option><option value="ranged">原地远程位（A 点）</option></select></label>
          <label id="sf-hit-region-field" class="sf-inline-field sf-action-category-field" hidden><span id="sf-hit-region-label">对应部位</span><select id="sf-hit-region" aria-label="当前动作对应部位"><option value="head">头部受击</option><option value="torso">躯干受击</option><option value="lower">下盘受击</option></select></label>
          <div id="sf-action-weapons-field" class="sf-inline-field sf-action-weapons-field" role="group" aria-label="适用武器类别（可多选）"><span>适用武器</span><div id="sf-action-weapons" class="sf-weapon-tag-pills">${weaponCategories.map(cat=>`<button type="button" class="sf-weapon-tag-pill" data-action-weapon-tag="${cat}" aria-pressed="false">${esc(weaponCategoryShortLabels[cat]||cat)}</button>`).join('')}</div></div>
          <button type="button" id="sf-rename-current-action" class="sf-action-rename-button" title="修改当前所选动作的名称">修改动作名</button>
          <label class="sf-inline-field sf-duration-field">预览时长<input id="sf-duration" type="number" min="50" max="60000" step="10"><span class="sf-unit">ms</span><select id="sf-duration-mode" class="sf-duration-mode" aria-label="修改总时长时的关键帧处理方式" title="等比缩放：所有帧随总时长同步缩放；保留原毫秒：保持既有关键帧与特效的绝对毫秒位置，只在尾部增减留白"><option value="scale">等比缩放</option><option value="pad">保留原毫秒</option></select></label>
          <label class="sf-inline-check sf-loop-default-field" title="控制该动作在战斗与编辑器中的默认循环属性（受击动作固定不循环）"><input id="sf-loop-default" type="checkbox">默认循环</label>
        </div>
        <p id="sf-action-category-hint" class="sf-hint sf-action-category-hint">类别供战斗系统识别；动作名和自定义分组只用于查找。持续姿态新建时默认循环，播放设置仍可单独调整。</p>
        <div class="sf-timeline-group sf-keyframe-group">
          <span class="sf-control-label">主轴</span>
          <button type="button" id="sf-record" class="sf-primary">设置为关键帧</button>
          <div class="sf-inline-field sf-pose-field"><span>当前关键帧姿势</span><div id="sf-frame-pose-picker-wrap" class="sf-frame-pose-picker-wrap">
            <select id="sf-frame-pose" class="sf-frame-pose-source" hidden aria-hidden="true" tabindex="-1"></select>
            <button type="button" id="sf-frame-pose-picker-toggle" class="sf-frame-pose-picker-toggle" aria-label="选择当前关键帧姿势" aria-haspopup="dialog" aria-expanded="false" aria-controls="sf-frame-pose-picker"><span id="sf-frame-pose-picker-label">当前草稿姿势</span><span class="sf-action-picker-arrow" aria-hidden="true">▾</span></button>
          </div></div>
          <button type="button" id="sf-edit-frame-pose" class="sf-edit-frame-pose-btn" title="跳转到骨骼编辑页修改当前关键帧的姿势、武器与特效">编辑姿势</button>
          <button type="button" id="sf-apply-ref-last-pose" class="sf-align-ref-button" hidden title="将上方所选参考动作的最后一帧姿势应用到当前关键帧，方便对齐三段动作接缝">套用参考末帧</button>
          <div id="sf-attack-point-choices" class="sf-attack-point-choices" hidden><button type="button" id="sf-attack-point-melee-head" class="sf-attack-point-button" aria-pressed="false">增加近战·头部</button><button type="button" id="sf-attack-point-melee-torso" class="sf-attack-point-button" aria-pressed="false">增加近战·躯干</button><button type="button" id="sf-attack-point-melee-lower" class="sf-attack-point-button" aria-pressed="false">增加近战·下盘</button><button type="button" id="sf-attack-point-ranged" class="sf-attack-point-button" aria-pressed="false">增加远程攻击点</button></div>
          <span id="sf-attack-point-hint" class="sf-attack-point-hint" hidden>选中关键帧后可设置攻击点</span>
        </div>
        <div class="sf-nle-shell">
          <div class="sf-nle-transport" role="group" aria-label="时间轴播放控制">
            <div class="sf-nle-transport-main">
              <button type="button" id="sf-jump-start" class="sf-nle-btn" aria-label="回到起点" title="回到起点 0 ms">${rewindIcon}</button>
              <button type="button" id="sf-prev-frame" class="sf-nle-btn sf-nav-button" aria-label="上一个关键帧" title="上一个关键帧"><span aria-hidden="true">${previousIcon}</span></button>
              <button type="button" id="sf-play" class="sf-nle-btn sf-nle-btn-play sf-play-button" aria-label="播放" title="播放（空格）"><span id="sf-play-icon" aria-hidden="true"></span></button>
              <button type="button" id="sf-next-frame" class="sf-nle-btn sf-nav-button" aria-label="下一个关键帧" title="下一个关键帧"><span aria-hidden="true">${nextIcon}</span></button>
              <button type="button" id="sf-loop" class="sf-nle-btn sf-loop-button" aria-label="循环播放：关闭" title="循环播放：关闭" aria-pressed="false"><span id="sf-loop-icon" aria-hidden="true">${loopIcon}</span></button>
              <div class="sf-ab-loop-group" role="group" aria-label="A-B 区间循环"><button type="button" id="sf-loop-set-a" class="sf-ab-btn" title="将当前游标设为循环起点 A">设A</button><button type="button" id="sf-loop-set-b" class="sf-ab-btn" title="将当前游标设为循环终点 B">设B</button><button type="button" id="sf-loop-clear-ab" class="sf-ab-btn sf-ab-clear" hidden title="清除 A-B 区间循环">清AB</button></div>
              <output id="sf-time-value" class="sf-nle-timecode"></output>
            </div>
            <div class="sf-nle-transport-right">
              <div id="sf-playback-speed" class="sf-nle-speed" role="group" aria-label="预览倍速" title="仅用于编辑器演示，不写入动作存档、不影响战斗模拟"><div class="sf-speed-presets"><button type="button" data-playback-speed="0.25" aria-pressed="false">0.25x</button><button type="button" data-playback-speed="0.5" aria-pressed="false">0.5x</button><button type="button" data-playback-speed="0.75" aria-pressed="false">0.75x</button><button type="button" data-playback-speed="1" aria-pressed="false">1x</button><button type="button" data-playback-speed="1.5" aria-pressed="false">1.5x</button><button type="button" data-playback-speed="2" aria-pressed="false">2x</button></div></div>
              <button type="button" id="sf-tl-effect-library-toggle" class="sf-nle-tool-btn" aria-expanded="false" aria-controls="sf-tl-effect-library">＋ 添加特效</button>
              <button type="button" id="sf-tl-proc-library-toggle" class="sf-nle-tool-btn sf-proc-tool-btn" aria-expanded="false" aria-controls="sf-tl-proc-library">＋ 程序化特效</button>
              <button type="button" id="sf-combo-toggle" class="sf-nle-tool-btn sf-combo-toggle" aria-expanded="false" aria-controls="sf-combo-panel">组合连播</button>
            </div>
          </div>
          <section id="sf-combo-panel" class="sf-combo-panel" aria-label="三段组合连播预览" hidden>
            <div class="sf-combo-head">
              <strong>组合连播预览 · 站立 → 起手 → 攻击(×N) → 收招 → 站立</strong>
              <div class="sf-combo-actions">
                <label class="sf-combo-transition-ctl" title="各阶段之间的骨骼、武器与位置平滑衔接时长"><span>衔接过渡</span><select id="sf-combo-transition" aria-label="阶段衔接过渡时长"><option value="0">0ms (直切)</option><option value="60">60ms (紧凑)</option><option value="100" selected>100ms (默认)</option><option value="150">150ms (舒缓)</option></select></label>
                <button type="button" id="sf-combo-autofill" class="sf-nle-tool-btn" title="按当前动作所在分组自动填充站姿、起手、攻击和收招">按同组自动填充</button>
                <button type="button" id="sf-combo-play" class="sf-nle-tool-btn sf-primary">▶ 连播试看</button>
                <button type="button" id="sf-combo-loop" class="sf-nle-tool-btn" aria-pressed="false">循环</button>
              </div>
            </div>
            <div class="sf-combo-selectors">
              <div class="sf-combo-field"><span>站姿</span><select id="sf-combo-stance" class="pd-ap-native-hidden" aria-label="站姿"></select><button type="button" id="sf-combo-stance-btn" class="pd-ap-trigger" data-combo-pick="stance" aria-label="选择站姿"></button></div>
              <div class="sf-combo-field"><span>起手（前摇）</span><select id="sf-combo-startup" class="pd-ap-native-hidden" aria-label="起手（前摇）"></select><button type="button" id="sf-combo-startup-btn" class="pd-ap-trigger" data-combo-pick="startup" aria-label="选择起手（前摇）"></button></div>
              <div class="sf-combo-strikes-wrap"><span>攻击序列</span><div id="sf-combo-strikes" class="sf-combo-strikes"></div><button type="button" id="sf-combo-add-strike" class="sf-nle-mini-btn">＋ 加一段</button></div>
              <div class="sf-combo-field"><span>收招（后摇）</span><select id="sf-combo-recovery" class="pd-ap-native-hidden" aria-label="收招（后摇）"></select><button type="button" id="sf-combo-recovery-btn" class="pd-ap-trigger" data-combo-pick="recovery" aria-label="选择收招（后摇）"></button></div>
            </div>
            <div id="sf-combo-strip" class="sf-combo-strip" aria-label="组合连播阶段进度条"></div>
          </section>
          <div id="sf-timeline-visual" class="sf-timeline-visual sf-nle-board">
            <div class="sf-nle-sticky">
              <div class="sf-nle-row sf-nle-ruler-row">
                <div class="sf-nle-head sf-nle-ruler-head"><span>轨道</span><small id="sf-nle-duration-badge">1500 ms</small></div>
                <div class="sf-nle-ruler-cell">
                  <div id="sf-nle-ruler" class="sf-nle-ruler" aria-hidden="true"></div>
                  <input id="sf-time" type="range" min="0" max="1500" step="1" aria-label="时间轴播放位置">
                </div>
              </div>
              <div id="sf-timeline-track" class="sf-timeline-track sf-nle-main-tracks" aria-label="主轴关键帧轨道">
                <div class="sf-nle-row sf-nle-keyframe-row">
                  <div class="sf-nle-head sf-nle-keyframe-head"><i class="sf-nle-dot sf-nle-dot-keyframe" aria-hidden="true"></i><span>关键帧</span><small id="sf-nle-frame-count">1 帧</small></div>
                  <div id="sf-timeline-keyframe-lane" class="sf-nle-lane sf-timeline-keyframe-row"></div>
                </div>
                <div class="sf-nle-row sf-nle-transition-row">
                  <div class="sf-nle-head sf-nle-transition-head"><span>过渡</span><select id="sf-transition" aria-label="当前段过渡方式"><option value="smooth">平滑</option><option value="linear">匀速</option><option value="peak">速度峰值</option><option value="hold">保持</option></select><div class="sf-transition-curve-ctl" title="拖动调节当前段缓动强度（0%～100%）"><svg id="sf-transition-curve" class="sf-transition-curve" viewBox="0 0 56 22" aria-hidden="true"></svg><input id="sf-transition-strength" type="range" min="0" max="100" step="5" value="100" aria-label="当前段缓动强度"><output id="sf-transition-strength-val">100%</output></div></div>
                  <div id="sf-timeline-segment-lane" class="sf-nle-lane sf-timeline-segments"></div>
                </div>
                <div class="sf-nle-track-overlay sf-nle-main-overlay" aria-hidden="true">
                  <div id="sf-ab-loop-overlay" class="sf-ab-loop-overlay"></div>
                  <div id="sf-timeline-guides" class="sf-timeline-guides"></div>
                  <i class="sf-timeline-cursor"><b class="sf-timeline-cursor-head" aria-hidden="true"></b></i>
                </div>
              </div>
            </div>
            <section id="sf-tl-effect-axis" class="sf-tl-effect-axis sf-nle-effect-section" aria-label="特效轴">
              <div class="sf-nle-row sf-nle-effect-header-row">
                <div class="sf-nle-head sf-nle-effect-master-head">
                  <button type="button" id="sf-tl-effect-master-eye" class="sf-nle-eye" title="全部特效层开启／关闭显示" aria-label="全部特效层显隐">${eye(true)}</button>
                  <span class="sf-nle-effect-title-text">特效层</span>
                  <small id="sf-tl-effect-count">0 层</small>
                </div>
                <div class="sf-tl-effect-toolbar">
                  <button type="button" id="sf-tl-effect-record">设置特效帧</button>
                  <button type="button" id="sf-tl-effect-duplicate">复制为新特效</button>
                  <button type="button" id="sf-tl-effect-delete-frame">删除当前帧</button>
                </div>
                <div class="sf-nle-track-overlay sf-nle-effect-header-overlay" aria-hidden="true"><i class="sf-tl-effect-header-cursor" aria-hidden="true"></i></div>
              </div>
              <div class="sf-tl-effect-display sf-nle-effect-viewport">
                <div class="sf-nle-effect-scroll-inner">
                  <div id="sf-tl-effect-track" class="sf-tl-effect-track" aria-label="特效关键帧轨道"></div>
                  <div class="sf-nle-track-overlay sf-nle-effect-overlay" aria-hidden="true"><i class="sf-tl-effect-cursor" aria-hidden="true"></i></div>
                </div>
              </div>
            </section>
          </div>
        </div>
        <div id="sf-frames" class="sf-frames" aria-hidden="true"></div>
        <div id="sf-tl-effect-inspector" class="sf-tl-effect-inspector" hidden><div class="sf-tl-effect-inspector-head"><strong id="sf-tl-effect-selected-title">当前特效</strong><button type="button" id="sf-tl-effect-up" title="将特效实例上移">上移</button><button type="button" id="sf-tl-effect-down" title="将特效实例下移">下移</button><button type="button" id="sf-tl-effect-go-first" title="定位到此特效真正的出现关键帧">定位首帧</button><label class="sf-tl-effect-first-toggle" title="显示或隐藏所选特效的首帧位置参考"><input id="sf-tl-effect-show-first" type="checkbox" checked>首帧参考</label><button type="button" id="sf-tl-effect-remove" class="sf-danger">删除此特效</button></div><div class="sf-tl-effect-fields"><label>实例名称<input id="sf-tl-effect-name" type="text" maxlength="80"></label><div class="sf-tl-effect-asset-field"><span>SVG 素材</span><select id="sf-tl-effect-asset" class="sf-frame-pose-source" hidden aria-hidden="true" tabindex="-1"></select><button type="button" id="sf-tl-effect-asset-toggle" class="sf-tl-effect-asset-toggle" aria-label="更换当前特效的 SVG 素材" aria-haspopup="dialog" aria-expanded="false" aria-controls="sf-tl-effect-library"><span id="sf-tl-effect-asset-label">暂无 SVG 素材</span><span class="sf-action-picker-arrow" aria-hidden="true">▾</span></button></div><label>显示层级<select id="sf-tl-effect-layer"><option value="front">人物前方</option><option value="behind">人物后方</option></select></label><label>关联攻击点<select id="sf-tl-effect-marker"></select></label><label>结果条件<select id="sf-tl-effect-outcome"><option value="always">始终播放</option><option value="hit">命中</option><option value="dodge">闪避／未命中</option><option value="parry">招架</option></select></label></div><p class="sf-hint">结果条件仅在战斗方案把关联攻击点选为打击段时触发；普通预览显示所有开启眼睛的特效，关闭眼睛后编辑器与战斗均不播放。</p><div id="sf-tl-effect-frame-fields" class="sf-tl-effect-frame-fields"><strong id="sf-tl-effect-frame-title">特效关键帧</strong><div class="sf-tl-effect-fields"><label>此帧位置参照<select id="sf-tl-effect-anchor" aria-label="当前特效关键帧的位置参照"><option value="actor">跟随施展者</option><option value="actor_fixed">施展绝对位</option><option value="target_fixed">目标绝对位</option><option value="target">目标定格点</option><option value="path">沿 A→B 路径</option><option value="enemy_formation">敌阵绝对位</option></select></label><label>横向 X<input id="sf-tl-effect-x" type="number" step="0.01"></label><label>纵向 Y<input id="sf-tl-effect-y" type="number" step="0.01"></label><label id="sf-tl-effect-path-wrap">路径进度<input id="sf-tl-effect-path" type="number" min="0" max="1" step="0.01"></label><label>旋转 °<input id="sf-tl-effect-rotation" type="number" step="1"></label><label>横向缩放<input id="sf-tl-effect-scale-x" type="number" step="0.01"></label><label>纵向缩放<input id="sf-tl-effect-scale-y" type="number" step="0.01"></label><label>透明度 %<input id="sf-tl-effect-opacity" type="range" min="0" max="100" step="1"><output id="sf-tl-effect-opacity-value">100%</output></label><label>到下一帧的过渡<select id="sf-tl-effect-transition"><option value="linear">匀速</option><option value="smooth">平滑</option></select></label></div><p id="sf-tl-effect-frame-hint" class="sf-hint"></p></div></div>
        <div id="sf-tl-proc-inspector" class="sf-tl-effect-inspector sf-tl-proc-inspector" hidden>
          <div class="sf-tl-effect-inspector-head">
            <strong id="sf-tl-proc-selected-title">程序化特效</strong>
            <button type="button" id="sf-tl-proc-up" title="将程序化特效上移">上移</button>
            <button type="button" id="sf-tl-proc-down" title="将程序化特效下移">下移</button>
            <button type="button" id="sf-tl-proc-duplicate" title="复制为新的程序化特效">复制</button>
            <button type="button" id="sf-tl-proc-remove" class="sf-danger">删除此特效</button>
          </div>
          <div class="sf-tl-effect-fields sf-tl-proc-common-fields">
            <label>实例名称<input id="sf-tl-proc-name" type="text" maxlength="80"></label>
            <label>开始时间 ms<input id="sf-tl-proc-start-ms" type="number" min="0" step="10" aria-label="程序化特效开始时间"></label>
            <label>结束时间 ms<input id="sf-tl-proc-end-ms" type="number" min="1" step="10" aria-label="程序化特效结束时间"></label>
            <label>对齐起始帧<select id="sf-tl-proc-from-frame" aria-label="快速对齐起始关键帧"></select></label>
            <label>对齐结束帧<select id="sf-tl-proc-to-frame" aria-label="快速对齐结束关键帧"></select></label>
            <label>显示层级<select id="sf-tl-proc-layer"><option value="front">人物前方</option><option value="behind">人物后方</option></select></label>
            <label id="sf-tl-proc-tail-wrap">余韵消散<span class="sf-range-inline"><input id="sf-tl-proc-tail" class="sf-modern-range" type="range" min="0" max="500" step="10"><output id="sf-tl-proc-tail-val">120 ms</output></span></label>
            <label>透明度<span class="sf-range-inline"><input id="sf-tl-proc-opacity" class="sf-modern-range" type="range" min="5" max="100" step="1"><output id="sf-tl-proc-opacity-val">90%</output></span></label>
          </div>
          <div class="sf-tl-proc-color-bar">
            <span class="sf-tl-proc-color-label">武侠配色</span>
            <div id="sf-tl-proc-swatches" class="sf-tl-proc-swatches"></div>
            <label class="sf-tl-proc-color-pick">主色<input id="sf-tl-proc-color" type="color" value="#62d0ca"></label>
            <label class="sf-tl-proc-color-pick">高光<input id="sf-tl-proc-secondary" type="color" value="#f0ffff"></label>
          </div>
          <div id="sf-tl-proc-params" class="sf-tl-effect-fields sf-tl-proc-param-fields"></div>
          <p id="sf-tl-proc-hint" class="sf-hint">支持在特效层直接拖动首尾菱形或两端边缘自由拉动时长，按住条身整条平移；也可直接输入毫秒或通过下拉框一键对齐主轴关键帧。</p>
        </div>
        <p class="sf-hint sf-timeline-help">点击菱形定位关键帧；拖动时间尺或红色游标线定位时间；右键空白轨道新建关键帧。特效层支持拖条整体平移、拖两端改时长，点击眼睛单独开关显示，点击 ▸ 展开消失滑块。</p>
        <details class="sf-timeline-details sf-advanced-details">
          <summary><span>高级：根部位移与事件标记</span><small>战斗接入时使用；普通动作编辑可以保持收起</small></summary>
          <div class="sf-row sf-motion-row">
            <label>根部位移<select id="sf-motion-mode"><option value="none">无</option><option value="actor_relative">相对角色</option><option value="target_relative">相对目标</option></select></label>
            <label>路径进度<input id="sf-motion-progress" type="number" min="-10" max="10" step="0.01" value="0"></label>
            <label>横向偏移<input id="sf-motion-lateral" type="number" min="-10" max="10" step="0.01" value="0"></label>
            <label>垂直偏移<input id="sf-motion-vertical" type="number" min="-10" max="10" step="0.01" value="0"></label>
            <button type="button" id="sf-record-motion">记录位移点</button>
          </div>
          <div class="sf-row sf-marker-edit-row">
            <label>标记名称<input id="sf-marker-name" maxlength="80" value="命中表现"></label>
            <label>标记类型<select id="sf-marker-kind"><option value="phase">动作阶段</option><option value="commit">出手锁定</option><option value="impact">命中表现</option><option value="recovery">收招</option><option value="effect">特效</option><option value="socket">骨骼插槽</option></select></label>
            <button type="button" id="sf-add-marker">在当前时间添加标记</button><div id="sf-marker-list" class="sf-marker-list"></div>
          </div>
        </details>
        <details class="sf-timeline-details sf-keyframe-position-details">
          <summary><span>关键帧位置参数</span><small>路径进度和相对偏移，通常直接拖动预览中的黄色位置点即可</small></summary>
          <div class="sf-detail-grid sf-position-grid">
            <label>位置点进度<input id="sf-frame-progress" type="number" min="-10" max="10" step="0.01"></label>
            <label>位置点横向偏移<input id="sf-frame-lateral" type="number" min="-10" max="10" step="0.01"></label>
            <label>位置点垂直偏移<input id="sf-frame-vertical" type="number" min="-10" max="10" step="0.01"></label>
            <button type="button" id="sf-record-frame-position">记录位置点</button>
          </div>
        </details>
      </section>
      </div>
    </div>
    </div>
    <div id="sf-weapons-view" class="sf-view sf-asset-workspace-view" hidden>
      <div class="sf-asset-workspace sf-weapon-workspace">
        <aside class="sf-panel sf-asset-ws-sidebar" aria-label="武器素材库">
          <div class="sf-panel-title"><strong>武器素材库</strong><span id="sf-wa-count" class="sf-weapon-gallery-count">0 个素材</span></div>
          <div class="sf-asset-ws-tools">
            <input id="sf-wa-search" type="search" placeholder="搜索武器素材名称…" aria-label="搜索武器素材">
            <button type="button" id="sf-wa-import" class="sf-primary">导入 SVG</button>
          </div>
          <div id="sf-wa-grid" class="sf-asset-ws-grid" role="listbox" aria-label="武器素材列表"></div>
        </aside>
        <section class="sf-panel sf-asset-ws-main" aria-label="武器点位标定画布">
          <div class="sf-weapon-editor-head">
            <div class="sf-weapon-editor-title-wrap">
              <strong id="sf-wa-title">未选择武器</strong>
              <span id="sf-wa-status-pill" class="sf-wa-status-pill" hidden></span>
            </div>
            <div class="sf-weapon-editor-actions">
              <button type="button" id="sf-wa-swing-toggle" class="sf-nle-tool-btn" aria-pressed="false" title="模拟挥砍弧线，实时检验刃尖与刃根拉出的刀光效果">试挥预览</button>
              <button type="button" id="sf-wa-confirm-points" class="sf-nle-tool-btn" title="将当前点位确认并保存，消除待标点角标">确认当前点位</button>
              <button type="button" id="sf-wa-reset-points" class="sf-nle-tool-btn" title="按紧包围盒重新自动估算刃根与刃尖">重置估算</button>
              <button type="button" id="sf-wa-sync-pivot" class="sf-nle-tool-btn" title="可选：将当前握点批量同步到已有姿势和动作里引用了该武器的实例">同步握点到已有姿势</button>
            </div>
          </div>
          <div class="sf-weapon-editor-stage-wrap">
            <svg id="sf-wa-stage" class="sf-weapon-editor-stage" viewBox="0 0 640 420" role="img" aria-label="武器握点与刀光刃段标定画布"></svg>
            <div id="sf-wa-empty" class="sf-weapon-editor-empty">请从左侧选择或导入一把武器 SVG，直接拖动画布中的控制点标定握点、刃根与刃尖。</div>
          </div>
          <div id="sf-wa-coords" class="sf-weapon-editor-coords">
            <div class="sf-wa-coord-group sf-wa-coord-grip"><span class="sf-wa-dot sf-wa-dot-grip"></span><strong>握点</strong><label>X<input id="sf-wa-pivot-x" type="number" min="0" max="1" step="0.01"></label><label>Y<input id="sf-wa-pivot-y" type="number" min="0" max="1" step="0.01"></label></div>
            <div class="sf-wa-coord-group sf-wa-coord-root"><span class="sf-wa-dot sf-wa-dot-root"></span><strong>刃根</strong><label>X<input id="sf-wa-root-x" type="number" min="0" max="1" step="0.01"></label><label>Y<input id="sf-wa-root-y" type="number" min="0" max="1" step="0.01"></label></div>
            <div class="sf-wa-coord-group sf-wa-coord-tip"><span class="sf-wa-dot sf-wa-dot-tip"></span><strong>刃尖</strong><label>X<input id="sf-wa-tip-x" type="number" min="0" max="1" step="0.01"></label><label>Y<input id="sf-wa-tip-y" type="number" min="0" max="1" step="0.01"></label></div>
            <span id="sf-wa-autosave-hint" class="sf-wa-autosave-hint">拖动松手即自动保存 · 刃尖/刃根修改实时同步到所有动作刀光；握点仅作新加默认（不破坏旧姿势）</span>
          </div>
        </section>
      </div>
    </div>
    <div id="sf-effects-view" class="sf-view sf-asset-workspace-view" hidden>
      <div class="sf-asset-workspace sf-effect-workspace">
        <section class="sf-panel sf-asset-ws-main sf-effect-ws-browser" aria-label="特效素材库浏览">
          <div class="sf-effect-ws-head">
            <div class="sf-effect-ws-title-row">
              <strong>特效素材库</strong>
              <div id="sf-ea-breadcrumb" class="sf-frame-pose-breadcrumb" aria-label="特效素材当前路径"></div>
              <span id="sf-ea-count" class="sf-weapon-gallery-count">0 个素材</span>
            </div>
            <div class="sf-asset-ws-tools">
              <input id="sf-ea-search" type="search" placeholder="搜索文件夹或特效素材（空格分隔多关键词）…" aria-label="搜索特效素材">
              <button type="button" id="sf-ea-import" class="sf-primary">导入 SVG</button>
              <button type="button" id="sf-ea-new-group">新建分组</button>
            </div>
          </div>
          <div id="sf-ea-grid" class="sf-frame-pose-gallery sf-tl-effect-gallery sf-ea-grid" role="listbox" aria-label="特效素材与分组"></div>
        </section>
        <aside class="sf-panel sf-effect-ws-preview" aria-label="特效素材预览">
          <div class="sf-panel-title"><strong id="sf-ea-preview-name">素材预览</strong></div>
          <div class="sf-ea-preview-box">
            <svg id="sf-ea-preview-svg" class="sf-ea-preview-svg" viewBox="0 0 320 260" role="img" aria-label="选中的特效素材预览"></svg>
            <div id="sf-ea-preview-empty" class="sf-ea-preview-empty">点击左侧任意特效素材卡片查看详情与大图预览</div>
          </div>
          <div id="sf-ea-preview-meta" class="sf-ea-preview-meta" hidden></div>
          <div id="sf-ea-preview-actions" class="sf-ea-preview-actions" hidden>
            <button type="button" id="sf-ea-rename">改名</button>
            <button type="button" id="sf-ea-move">移动分组</button>
            <button type="button" id="sf-ea-delete" class="sf-danger">删除</button>
          </div>
          <p class="sf-hint">此工作区与时间轴特效层、骨骼特效层共用同一特效素材库，便于集中管理分类并预留后续可视化素材编辑入口。</p>
        </aside>
      </div>
    </div>
    <div id="sf-frame-pose-picker" class="sf-frame-pose-picker sf-frame-pose-modal-backdrop" hidden role="dialog" aria-modal="true" aria-label="选择骨骼姿势">
      <div class="sf-frame-pose-modal">
        <div class="sf-frame-pose-modal-head">
          <div class="sf-frame-pose-modal-title-row">
            <strong id="sf-frame-pose-title">选择骨骼姿势</strong>
            <div id="sf-frame-pose-breadcrumb" class="sf-frame-pose-breadcrumb" aria-label="当前路径"></div>
            <button type="button" id="sf-frame-pose-close" class="sf-frame-pose-close-btn" aria-label="关闭姿势库" title="关闭（Esc）">✕</button>
          </div>
          <div class="sf-frame-pose-picker-tools">
            <input id="sf-frame-pose-search" type="search" placeholder="搜索文件夹或姿势（空格分隔多关键词）…" aria-label="搜索姿势或分组">
            <button type="button" id="sf-frame-pose-draft" class="sf-frame-pose-draft-btn" data-frame-pose-select="">使用当前草稿姿势</button>
          </div>
        </div>
        <div id="sf-frame-pose-tree" class="sf-frame-pose-tree sf-frame-pose-gallery" role="listbox" aria-label="姿势与文件夹"></div>
      </div>
    </div>
    <div id="sf-tl-effect-library" class="sf-tl-effect-library sf-frame-pose-modal-backdrop" hidden role="dialog" aria-modal="true" aria-label="特效素材库">
      <div class="sf-frame-pose-modal sf-tl-effect-modal">
        <div class="sf-frame-pose-modal-head">
          <div class="sf-frame-pose-modal-title-row">
            <strong id="sf-tl-effect-library-title">特效素材库</strong>
            <div id="sf-tl-effect-breadcrumb" class="sf-frame-pose-breadcrumb" aria-label="当前路径"></div>
            <button type="button" id="sf-tl-effect-library-close" class="sf-frame-pose-close-btn" aria-label="关闭特效库" title="关闭（Esc）">✕</button>
          </div>
          <div class="sf-frame-pose-picker-tools sf-tl-effect-picker-tools">
            <input id="sf-tl-effect-search" type="search" placeholder="搜索文件夹或特效素材（空格分隔多关键词）…" aria-label="搜索特效素材">
            <button type="button" id="sf-tl-effect-import" class="sf-tl-effect-tool-btn">导入 SVG</button>
            <button type="button" id="sf-tl-effect-new-group" class="sf-tl-effect-tool-btn">新建分组</button>
            <input id="sf-tl-effect-file" type="file" accept=".svg,image/svg+xml" hidden>
          </div>
        </div>
        <div id="sf-tl-effect-library-tree" class="sf-frame-pose-gallery sf-tl-effect-gallery" role="listbox" aria-label="特效素材与分组"></div>
        <div class="sf-tl-effect-library-foot">
          <span class="sf-tl-effect-library-hint">时间轴特效轴与骨骼特效层共用此素材库；左键点击素材直接使用，点击文件夹进入；右键卡片可改名、移动分组或删除。</span>
        </div>
      </div>
    </div>
    <div id="sf-tl-proc-library" class="sf-tl-effect-library sf-frame-pose-modal-backdrop" hidden role="dialog" aria-modal="true" aria-label="添加程序化特效">
      <div class="sf-frame-pose-modal sf-tl-effect-modal sf-tl-proc-modal">
        <div class="sf-frame-pose-modal-head">
          <div class="sf-frame-pose-modal-title-row">
            <strong>添加程序化特效</strong>
            <span id="sf-tl-proc-bind-hint" class="sf-weapon-gallery-count">将自动绑定当前两帧之间</span>
            <button type="button" id="sf-tl-proc-library-close" class="sf-frame-pose-close-btn" aria-label="关闭程序化特效库" title="关闭（Esc）">✕</button>
          </div>
          <div id="sf-tl-proc-filter-bar" class="sf-tl-proc-filter-bar" role="tablist" aria-label="程序化特效类型筛选"></div>
        </div>
        <div id="sf-tl-proc-preset-grid" class="sf-frame-pose-gallery sf-tl-proc-preset-grid" role="listbox" aria-label="程序化特效预设"></div>
        <div class="sf-tl-effect-library-foot">
          <span class="sf-tl-effect-library-hint">点击任意预设立即作为独立轨道添加到「特效层」，自动绑定当前红线所在的两帧之间；支持后续调整起止帧、颜色、余韵与强度。</span>
        </div>
      </div>
    </div>
    <div id="sf-weapon-gallery" class="sf-frame-pose-picker sf-frame-pose-modal-backdrop" hidden role="dialog" aria-modal="true" aria-label="武器素材库">
      <div class="sf-frame-pose-modal sf-tl-effect-modal">
        <div class="sf-frame-pose-modal-head">
          <div class="sf-frame-pose-modal-title-row">
            <strong>武器素材库</strong>
            <span id="sf-weapon-gallery-count" class="sf-weapon-gallery-count">0 个素材</span>
            <button type="button" id="sf-weapon-gallery-close" class="sf-frame-pose-close-btn" aria-label="关闭武器素材库" title="关闭（Esc）">✕</button>
          </div>
          <div class="sf-frame-pose-picker-tools">
            <input id="sf-weapon-gallery-search" type="search" placeholder="搜索武器素材名称…" aria-label="搜索武器素材">
            <button type="button" id="sf-weapon-gallery-import" class="sf-tl-effect-tool-btn">导入 SVG</button>
          </div>
        </div>
        <div id="sf-weapon-gallery-grid" class="sf-frame-pose-gallery sf-weapon-gallery-grid" role="listbox" aria-label="武器素材列表"></div>
        <div class="sf-tl-effect-library-foot">
          <span class="sf-tl-effect-library-hint">点击武器卡片直接添加到当前姿势；支持改名或删除未被引用的 SVG 素材。</span>
        </div>
      </div>
    </div>
    <div id="sf-timeline-context-menu" class="sf-context-menu" role="menu" hidden></div>
    <div id="sf-tl-effect-context-menu" class="sf-context-menu sf-tl-effect-context-menu" role="menu" hidden></div>
    <footer class="sf-status" id="sf-status" role="status" aria-live="polite"></footer><button id="sf-retry" type="button" hidden>重试保存</button>
    <dialog id="sf-dialog"><form id="sf-dialog-form"><h3 id="sf-dialog-title"></h3><div id="sf-dialog-body"></div><div id="sf-dialog-buttons" class="sf-dialog-buttons"></div></form></dialog>
  </div>`;
  function notice(message,error=false){state.message=message;state.error=error;q('status').textContent=message;q('status').classList.toggle('sf-error',error);}
  function modal(title,body,buttons){return new Promise(resolve=>{
    stop();const dialog=q('dialog');q('dialog-title').textContent=title;q('dialog-body').innerHTML=body;
    q('dialog-buttons').innerHTML=buttons.map((b,i)=>`<button type="${i===0?'submit':'button'}" data-result="${b.value}" class="${b.primary?'sf-primary':''}">${esc(b.label)}</button>`).join('');
    const finish=result=>{const values=Object.fromEntries(new FormData(q('dialog-form')));dialog.close();dialog.oncancel=null;q('dialog-form').onsubmit=null;q('dialog-buttons').onclick=null;resolve({result,values});};
    q('dialog-form').onsubmit=e=>{e.preventDefault();finish(buttons[0].value);};q('dialog-buttons').onclick=e=>{const b=e.target.closest('[data-result]');if(b?.type==='button')finish(b.dataset.result);};dialog.oncancel=e=>{e.preventDefault();finish('cancel');};
    dialog.showModal();requestAnimationFrame(()=>{const input=q('dialog-body').querySelector('input,select');input?.focus();input?.select?.();});
  });}
  const cancel={value:'cancel',label:'取消'};
  function history(){
    const payload={lib:C.copy(state.lib),poseDraftBeforePreview:C.copy(state.poseDraftBeforePreview),keyframeEditSession:C.copy(state.keyframeEditSession),time:state.time,timeDirty:state.timeDirty,timelineActionId:state.timelineActionId,selected:state.selected,weaponId:state.weaponId,timelineEffectId:state.timelineEffectId,bone:state.bone,nodeFocus:C.copy(state.nodeFocus),pinLeftFoot:state.pinLeftFoot,pinRightFoot:state.pinRightFoot};
    const sig=JSON.stringify(payload);
    if(state.undo.at(-1)?._sig!==sig){
      payload._sig=sig;
      state.undo.push(payload);
      if(state.undo.length>60)state.undo.shift();
    }
    state.redo=[];
  }
  function invalidateTimelineSample(){state.timelineSampler=null;state.timelineSamplerGeneration=-1;state.sampleCache=null;}
  function changed(message){if(state.timeDirty)state.sampledAttachmentTransforms=null;state.generation++;invalidateTimelineSample();state.lib.draft.pose.yaw=C.clamp(state.lib.draft.pose.yaw,-180,180);state.lib.activeTimelineId=state.timelineActionId||state.lib.activeTimelineId;schedule();render();if(message)notice(message);}
  function apply(ops,message){history();state.lib=C.applyOperations(state.lib,ops);changed(message);}
  function schedule(){clearTimeout(state.timer);state.timer=setTimeout(()=>persist(),350);syncStatus();}
  function syncStatus(){
    const workDirty=state.viewMode==='timeline'?timelineActionDirty():poseDirty(),workLabel=state.viewMode==='timeline'?'动作':'姿势';
    const pendingCategory=state.viewMode==='timeline'&&!validActionCategory(activeTimelineAction()?.category);
    const saveButton=q(state.viewMode==='timeline'?'save-timeline':'save');
    saveButton.textContent='保存'+workLabel+(state.ready&&workDirty?' *':'');
    saveButton.title=(state.ready&&workDirty?'尚未保存 · ':'')+'⌘S / Ctrl+S';
    const text=!state.ready?'正在读取…':state.blocked?'保存受阻 · 草稿保留':state.persisting?'正在写入磁盘…':state.savedGeneration<state.generation?'等待保存…':pendingCategory?(activeTimelineAction()?.category==='reaction'?'旧受动动作待细分':'当前动作待分类'):workDirty?'草稿已自动保存 · '+workLabel+'待保存':'已保存到本机';
    q('save-state').textContent=text;q('save-state').classList.toggle('sf-dirty',workDirty||pendingCategory||state.blocked);
    q('undo').disabled=!state.undo.length;q('redo').disabled=!state.redo.length;q('retry').hidden=!state.blocked;
    for(const id of ['save','save-as','new','group','save-timeline','save-timeline-as','rename-timeline','rename-current-action','new-timeline'])q(id).disabled=!state.ready||state.blocked||state.playing;
    const pickerDisabled=!state.ready||state.blocked||state.playing;
    q('action-picker-toggle').disabled=pickerDisabled;q('action-new-group').disabled=pickerDisabled;
    if(q('action-toggle-all'))q('action-toggle-all').disabled=pickerDisabled;
    if(q('action-refresh'))q('action-refresh').disabled=!state.ready||state.playing;
    q('action-category').disabled=pickerDisabled||!activeTimelineAction();
    if(q('action-sidebar'))q('action-sidebar').classList.toggle('sf-sidebar-disabled',pickerDisabled);
    if(state.ready)updateActionPickerLabel();
  }
  async function persist(){
    clearTimeout(state.timer);if(!state.ready||state.blocked||state.persisting||state.savedGeneration===state.generation)return !state.blocked;
    state.persisting=true;syncStatus();
    try {
      while(state.savedGeneration<state.generation){
        const generation=state.generation,library=C.copy(state.lib);
        // Timeline sampling is a view of a pose, not an edit to its library draft.
        if(state.poseDraftBeforePreview)library.draft=C.copy(state.poseDraftBeforePreview);
        const result=await native.executePaperdoll2({requestId:uid('edit'),expectedRevision:state.revision,operations:[{type:'library.replace',library}]});
        state.revision=result.revision;state.savedGeneration=generation;
      }
      return true;
    }catch(error){state.blocked=true;notice('保存未完成：'+error.message+'。请保留本窗口，点击“重试保存”。',true);return false;}
    finally{state.persisting=false;syncStatus();}
  }
  async function flush(){while(state.persisting)await new Promise(r=>setTimeout(r,20));return persist();}
  const blankDraftSnapJson=JSON.stringify(C.snapshot());
  function poseDirty(){
    const d=state.poseDraftBeforePreview||state.lib.draft;
    if(d.sourceId===null&&(JSON.stringify(d)===blankDraftJson||(d.name==='未命名姿势'&&JSON.stringify(C.snapshot(d.pose,d.visibility,d.attachments))===blankDraftSnapJson)))return false;
    const n=state.lib.nodes.find(n=>n.id===d.sourceId);
    return !n||n.name!==d.name||n.parentId!==d.parentId||JSON.stringify(n.snapshot)!==JSON.stringify(C.snapshot(d.pose,d.visibility,d.attachments));
  }
  function poseRefCountMap(){
    const counts=new Map();
    const activeId=state.timelineActionId;
    for(const action of state.lib.timelineActions||[]){
      const tl=action.id===activeId?state.lib.timeline:action.timeline;
      for(const frame of tl?.frames||[]){
        if(frame.poseId)counts.set(frame.poseId,(counts.get(frame.poseId)||0)+1);
      }
    }
    return counts;
  }
  function poseUsageStats(poseIds){
    const idSet=poseIds instanceof Set?poseIds:new Set(Array.isArray(poseIds)?poseIds:[poseIds]);
    const actions=new Set();let frameCount=0;
    const activeId=state.timelineActionId;
    for(const action of state.lib.timelineActions||[]){
      const tl=action.id===activeId?state.lib.timeline:action.timeline;
      let hit=0;
      for(const frame of tl?.frames||[]){
        if(frame.poseId&&idSet.has(frame.poseId))hit++;
      }
      if(hit){actions.add(action.name||action.id);frameCount+=hit;}
    }
    return {actions,frameCount};
  }
  async function savePose(asNew=false){
    if(!state.ready||state.blocked)return false;stop();const d=state.lib.draft;
    let nextName=String(d.name||'').trim();
    if(!asNew&&!nextName){notice('请先输入姿势名称',true);q('name').focus();return false;}
    let nextSourceId=d.sourceId;
    if(asNew){
      const answer=await modal('另存为新姿势',`<label>新姿势名称<input name="name" maxlength="80" required value="${esc(((nextName||'新姿势')+' 副本').slice(0,80))}"></label>`,[{value:'save',label:'保存新姿势',primary:true},cancel]);
      if(answer.result!=='save')return false;
      nextName=String(answer.values.name||'').trim();
      if(!nextName){notice('姿势名称不能为空',true);return false;}
      nextSourceId=null;
    }
    history();
    const id=nextSourceId||uid('pose');
    d.name=nextName;d.sourceId=id;
    state.lib=C.applyOperations(state.lib,[{type:'pose.save',id,name:d.name,parentId:d.parentId,snapshot:C.snapshot(d.pose,d.visibility,d.attachments)}]);
    if(asNew&&state.keyframeEditSession)state.keyframeEditSession.relinkedPoseId=id;
    state.timeDirty=false;state.sampledAttachmentTransforms=null;
    state.selected=id;reveal(id);changed();const ok=await flush();
    if(ok){
      const usage=poseUsageStats(id);
      notice(usage.frameCount?`已保存“${d.name}” · 已同步 ${usage.actions.size} 个动作中 ${usage.frameCount} 个关联关键帧`:'已保存“'+d.name+'”');
    }
    return ok;
  }
  async function guard(){if(!poseDirty())return true;const answer=await modal('当前姿势尚未保存到姿势库','<p>工作草稿已自动保存。切换前可将当前动作保存到姿势库。</p>',[{value:'save',label:'保存后继续',primary:true},{value:'discard',label:'放弃本次姿势修改'},cancel]);if(answer.result==='save')return savePose();return answer.result==='discard';}
  function reveal(id){let n=state.lib.nodes.find(n=>n.id===id);while(n?.parentId){n=state.lib.nodes.find(p=>p.id===n.parentId);if(n)n.expanded=true;}}
  function groupOptions(exclude=null){const forbidden=exclude?C.descendants(state.lib,exclude):new Set();return '<option value="">根目录</option>'+state.lib.nodes.filter(n=>n.type==='group'&&!forbidden.has(n.id)).map(n=>`<option value="${esc(n.id)}">${esc(C.pathName(state.lib,n.id))}</option>`).join('');}
  function selectedGroup(){const n=state.lib.nodes.find(n=>n.id===state.selected);return n?.type==='group'?n.id:n?.parentId??state.lib.draft.parentId;}
  function searchTokens(rawQuery){return String(rawQuery||'').trim().toLowerCase().split(/\s+/).filter(Boolean);}
  function matchesSearchTokens(haystack,tokens){if(!tokens.length)return true;const text=String(haystack||'').toLowerCase();return tokens.every(token=>text.includes(token));}
  let treeThumbObserver=null;
  function disconnectTreeThumbObserver(){if(treeThumbObserver){treeThumbObserver.disconnect();treeThumbObserver=null;}}
  function renderTree(){
    const treeEl=q('tree'),prevScrollTop=treeEl?treeEl.scrollTop:0;
    disconnectTreeThumbObserver();
    const rawQuery=q('search').value.trim(),tokens=searchTokens(rawQuery),query=Boolean(tokens.length),lib=state.lib,shown=new Set();
    const refCounts=poseRefCountMap();
    if(query)for(const n of lib.nodes)if(matchesSearchTokens(C.pathName(lib,n.id),tokens)){shown.add(n.id);let p=n.parentId;while(p){shown.add(p);p=lib.nodes.find(n=>n.id===p)?.parentId;}}
    function rows(parent,depth){return lib.nodes.filter(n=>n.parentId===parent&&(!query||shown.has(n.id))).map(n=>{
      const visible=C.effectiveVisible(lib,n.id),children=lib.nodes.filter(c=>c.parentId===n.id),isGroup=n.type==='group';
      const refs=isGroup?0:(refCounts.get(n.id)||0);
      return `<div class="sf-tree-row ${isGroup?'sf-tree-group':'sf-tree-pose'}${depth?' sf-nested':''}${n.id===state.selected?' sf-selected':''}${visible?'':' sf-muted'}" role="treeitem" ${isGroup?`aria-expanded="${query||n.expanded}"`:''} aria-selected="${n.id===state.selected}" aria-level="${depth+1}" data-node="${esc(n.id)}" draggable="true" style="--sf-depth:${depth}" title="${esc(C.pathName(lib,n.id)+(refs?` · 被 ${refs} 个关键帧引用`:''))}">
        <button type="button" class="sf-icon sf-tree-eye" data-eye="${esc(n.id)}" aria-label="${n.visible?'隐藏':'显示'}${esc(n.name)}" aria-pressed="${n.visible}" title="${n.visible?'隐藏':'显示'}${visible?'':'（可能被上级组隐藏）'}">${eye(n.visible)}</button>
        <button type="button" class="sf-fold" ${isGroup?`data-fold="${esc(n.id)}" aria-label="${n.expanded?'折叠':'展开'}${esc(n.name)}"`:'disabled tabindex="-1"'}>${isGroup?(query||n.expanded?'▾':'▸'):''}</button>
        <button type="button" class="sf-node-label" data-open="${esc(n.id)}">${isGroup?'':`<span class="sf-tree-thumb" data-tree-pose-thumb="${esc(n.id)}" aria-hidden="true"></span>`}<span class="sf-node-name">${esc(n.name)}</span>${isGroup?`<small>${children.length}</small>`:refs?`<small class="sf-pose-ref-badge" title="被 ${refs} 个关键帧引用">引${refs}</small>`:''}</button>${isGroup?'':`<button type="button" class="sf-tree-dup" data-pose-duplicate="${esc(n.id)}" aria-label="复制姿势 ${esc(n.name)}" title="复制一份“${esc(n.name)}”">⧉</button>`}</div>${isGroup&&(query||n.expanded)?rows(n.id,depth+1):''}`;
    }).join('');}
    treeEl.innerHTML=rows(null,0)||`<p class="sf-empty">${query?'没有匹配项目':'还没有保存的姿势。<br>先在画布中摆动作，再点击“保存姿势”。'}</p>`;
    treeEl.insertAdjacentHTML('beforeend','<button class="sf-root-drop" type="button" data-root-drop>根目录 · 拖到此处移出分组</button>');
    treeEl.scrollTop=prevScrollTop;
    const poseById=new Map(lib.nodes.filter(n=>n.type==='pose').map(n=>[n.id,n]));
    const thumbBoxes=[...treeEl.querySelectorAll('[data-tree-pose-thumb]')];
    let treeThumbSerial=0;
    const fillTreeThumb=box=>{
      const node=poseById.get(box.dataset.treePoseThumb);if(!node?.snapshot||box.dataset.hydrated==='1')return;
      box.dataset.hydrated='1';
      box.replaceChildren(getCachedPoseThumbSvg(node.snapshot,'tree-'+(++treeThumbSerial),true));
    };
    if(thumbBoxes.length){
      if(typeof IntersectionObserver==='function'){
        treeThumbObserver=new IntersectionObserver(entries=>{
          for(const entry of entries){if(!entry.isIntersecting)continue;treeThumbObserver?.unobserve(entry.target);fillTreeThumb(entry.target);}
        },{root:treeEl,rootMargin:'120px 0px'});
        thumbBoxes.forEach((box,idx)=>{if(idx<16)fillTreeThumb(box);else treeThumbObserver.observe(box);});
      }else thumbBoxes.slice(0,40).forEach(fillTreeThumb);
    }
    q('master-eye').innerHTML=eye(lib.rootVisible&&lib.nodes.every(n=>n.visible));q('master-eye').setAttribute('aria-pressed',String(lib.rootVisible&&lib.nodes.every(n=>n.visible)));
    for(const id of ['rename','move','delete'])q(id).disabled=!lib.nodes.some(n=>n.id===state.selected);
    const dest=q('destination');if(document.activeElement!==dest){dest.innerHTML=groupOptions();dest.value=lib.draft.parentId||'';}
  }
  const limbSideForBone=id=>['lu','ll','lt','ls'].includes(id)?'left':['ru','rl','rt','rs'].includes(id)?'right':'center';
  const limbSideForJoint=id=>['le','lw','lk','la'].includes(id)?'left':['re','rw','rk','ra'].includes(id)?'right':'center';
  const endEffectorParents={lw:'le',rw:'re',la:'lk',ra:'rk'};
  function renderLayers(){const vis=state.lib.draft.visibility;
    q('layers').innerHTML=Object.entries(C.layerLabels).map(([id,label])=>{const side=limbSideForBone(id),dot=state.sideColors?`<i class="sf-layer-side-dot sf-side-${side}" aria-hidden="true"></i>`:'';return `<div class="sf-layer${id===state.bone?' sf-selected':''}"><button class="sf-icon" type="button" data-layer="${id}" aria-label="${vis[id]?'隐藏':'显示'}${label}" aria-pressed="${vis[id]}">${eye(vis[id])}</button><button type="button" data-select-bone="${id}" ${id==='torso'||C.defs[id]?'':'disabled'}>${dot}${label}</button></div>`;}).join('');
    q('layer-eye').innerHTML=eye(Object.values(vis).every(Boolean));q('layer-eye').setAttribute('aria-pressed',String(Object.values(vis).every(Boolean)));
  }
  const attachmentKind=item=>item?.kind==='effect'?'effect':'weapon';
  const selectedAttachment=()=>state.lib.draft.attachments?.find(item=>item.id===state.weaponId)||null;
  function selectedWeapon(){const item=selectedAttachment();return state.viewMode==='skeleton'&&attachmentKind(item)==='weapon'?item:null;}
  function selectedEffect(){const item=selectedAttachment();return item&&attachmentKind(item)==='effect'?item:null;}
  const isEffectAsset=asset=>Boolean(asset&&(asset.kind==='effect'||asset.kind==='timeline_effect'));
  function assetsForKind(kind){return Object.values(state.assets).filter(asset=>kind==='effect'?isEffectAsset(asset):(asset.kind||'weapon')===kind).sort((a,b)=>String(a.name||a.id).localeCompare(String(b.name||b.id),'zh-CN'));}
  function addWeaponAsset(asset,message){
    if(state.viewMode!=='skeleton'||!asset||(asset.kind||'weapon')!=='weapon'||!state.ready||state.blocked||state.playing)return false;
    history();
    const attachments=state.lib.draft.attachments||(state.lib.draft.attachments=[]),base=String(asset.name||'武器素材').slice(0,80);
    let name=base,index=2;
    while(attachments.some(item=>item.name===name))name=(base.slice(0,76)+' '+index++).slice(0,80);
    const attachment=C.normalizeAttachment({id:uid('weapon'),kind:'weapon',assetId:asset.id,name,visible:true,binding:{mode:'free',socketId:null},transform:{x:40,y:-30,rotation:0,scaleX:1,scaleY:1},pivot:asset.pivot||{x:.5,y:.5},depthLayer:'in_front_of_body',zIndex:20});
    clearSocketFlash();attachments.push(attachment);state.weaponId=attachment.id;state.weaponAssetId=asset.id;state.nodeFocus=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;
    edited();notice(message||'已将“'+asset.name+'”添加到当前姿势');return true;
  }
  function addEffectAsset(asset,message){
    if(!isEffectAsset(asset)||!state.ready||state.blocked||state.playing)return false;
    history();const attachments=state.lib.draft.attachments||(state.lib.draft.attachments=[]),base=String(asset.name||'特效素材').slice(0,80);
    let name=base,index=2;while(attachments.some(item=>item.name===name))name=(base.slice(0,76)+' '+index++).slice(0,80);
    const attachment=C.normalizeAttachment({id:uid('effect'),kind:'effect',assetId:asset.id,name,visible:true,binding:{mode:'free',socketId:null},transform:{x:40,y:-30,rotation:0,scaleX:1,scaleY:1},pivot:asset.pivot||{x:.5,y:.5},depthLayer:'in_front_of_body',zIndex:25,opacity:1,gradient:{enabled:false,start:{x:0,y:.5},end:{x:1,y:.5}}});
    clearSocketFlash();attachments.push(attachment);state.weaponId=attachment.id;state.effectAssetId=asset.id;state.nodeFocus=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;state.effectGradientDrawMode=false;
    edited();notice(message||'已将“'+asset.name+'”添加到当前姿势');return true;
  }
  function deleteAttachmentInstance(kind,id){
    if(state.playing||state.blocked||kind==='weapon'&&state.viewMode!=='skeleton')return;
    const attachments=state.lib.draft.attachments||[],item=attachments.find(value=>value.id===id&&attachmentKind(value)===kind);
    if(!item)return;
    clearSocketFlash();history();state.lib.draft.attachments=attachments.filter(value=>value.id!==id);
    if(state.weaponId===id)state.weaponId=state.lib.draft.attachments.find(value=>attachmentKind(value)===kind)?.id||null;
    state.weaponTransformMode=false;state.weaponTransformSnapshot=null;state.effectGradientDrawMode=false;
    edited();notice('已从当前姿势删除'+(kind==='effect'?'特效':'武器')+'实例“'+item.name+'”');
  }
  function renderEffects(){
    const effects=(state.lib.draft.attachments||[]).filter(item=>attachmentKind(item)==='effect'),assets=assetsForKind('effect');
    if(!assets.some(asset=>asset.id===state.effectAssetId))state.effectAssetId=assets[0]?.id||null;
    const librarySelect=q('effect-library');librarySelect.innerHTML=assets.map(asset=>`<option value="${esc(asset.id)}">${esc(asset.name||asset.id)}</option>`).join('')||'<option value="">暂无素材，请导入 SVG</option>';
    librarySelect.value=state.effectAssetId||'';librarySelect.disabled=!assets.length||!state.ready||state.blocked;
    if(q('effect-gallery-open'))q('effect-gallery-open').disabled=!state.ready||state.blocked||state.playing;
    q('effect-add').disabled=!assets.length||!state.ready||state.blocked||state.playing;
    q('effect-rename-asset').disabled=!assets.length||!state.ready||state.blocked||state.playing;
    q('effect-import').disabled=!state.ready||state.blocked||state.playing;
    const selected=selectedEffect();q('effect-transform').disabled=!selected||state.playing||state.blocked||selected.locked;
    q('effects').innerHTML=effects.map(item=>`<div class="sf-layer sf-weapon-row${item.id===state.weaponId?' sf-selected':''}${item.visible?'':' sf-muted'}" role="listitem" data-effect-row="${esc(item.id)}">
      <button class="sf-icon" type="button" data-effect-eye="${esc(item.id)}" aria-label="${item.visible?'隐藏':'显示'}${esc(item.name)}" aria-pressed="${item.visible}">${eye(item.visible)}</button>
      <button type="button" class="sf-weapon-select" data-effect-select="${esc(item.id)}"><span class="sf-attachment-name">${esc(item.name)}</span><small>${item.binding.mode==='bone'?'跟随 '+esc(socketLabel(item.binding.socketId))+(item.binding.pinToSocket?' · 贴紧':''):'自由摆放'}</small></button>
      <button type="button" class="sf-attachment-delete" data-effect-delete="${esc(item.id)}" aria-label="删除特效实例 ${esc(item.name)}" title="从当前姿势删除此特效实例" ${state.playing||state.blocked?'disabled':''}>×</button></div>`).join('')||`<p class="sf-empty">还没有特效。点击上方“＋ 从特效库添加”选择或导入 SVG。</p>`;
    const allVisible=effects.length>0&&effects.every(item=>item.visible);q('effect-eye').innerHTML=eye(allVisible);q('effect-eye').setAttribute('aria-pressed',String(allVisible));
    const editor=q('effect-editor');editor.hidden=!selected;
    if(!selected){
      state.effectGradientDrawMode=false;
      if(!q('tl-effect-library').hidden&&tlEffectLibraryMode==='pose-replace')setTimelineEffectLibraryOpen(false);
      return;
    }
    const assetSelect=q('effect-asset');assetSelect.innerHTML=assets.map(asset=>`<option value="${esc(asset.id)}">${esc(asset.name||asset.id)}</option>`).join('')||'<option value="">资源缺失</option>';
    if(!assets.some(asset=>asset.id===selected.assetId))assetSelect.insertAdjacentHTML('beforeend',`<option value="${esc(selected.assetId)}">${esc(selected.assetId)}（缺失）</option>`);
    const curPoseEffectAsset=state.assets[selected.assetId],poseEffectLabel=curPoseEffectAsset?.name||(selected.assetId?selected.assetId+'（缺失）':'未选择素材');
    const poseAssetToggle=q('effect-asset-toggle');
    if(poseAssetToggle){
      q('effect-asset-label').textContent=poseEffectLabel;
      poseAssetToggle.title=(curPoseEffectAsset?tlEffectAssetPathName(curPoseEffectAsset.id):poseEffectLabel)+' · 点击打开统一特效库更换素材';
      poseAssetToggle.disabled=state.playing||state.blocked;
    }
    for(const [key,value] of Object.entries({'effect-name':selected.name,'effect-asset':selected.assetId,'effect-binding':selected.binding.mode,'effect-socket':selected.binding.socketId||'rw','effect-depth-layer':selected.depthLayer||(selected.zIndex<0?'behind_body':'in_front_of_body'),'effect-x':selected.transform.x,'effect-y':selected.transform.y,'effect-rotation':selected.transform.rotation,'effect-z':selected.zIndex,'effect-scale-x':selected.transform.scaleX,'effect-scale-y':selected.transform.scaleY,'effect-pivot-x':selected.pivot.x,'effect-pivot-y':selected.pivot.y}))setInput(key,value);
    const effectFollowOpt=q('effect-depth-layer')?.querySelector('option[value="follow_socket"]');if(effectFollowOpt)effectFollowOpt.disabled=selected.binding.mode!=='bone';
    for(const key of ['flip-x','flip-y','locked'])q('effect-'+key).checked=selected[key==='flip-x'?'flipX':key==='flip-y'?'flipY':'locked']===true;
    const effectIsBone=selected.binding.mode==='bone',effectPinned=effectIsBone&&selected.binding.pinToSocket===true;
    q('effect-socket-field').hidden=!effectIsBone;q('effect-pin-field').hidden=!effectIsBone;
    q('effect-pin-socket').checked=effectPinned;q('effect-pin-socket').disabled=state.playing||state.blocked||selected.locked;
    q('effect-x').disabled=state.playing||state.blocked||selected.locked||effectPinned;
    q('effect-y').disabled=state.playing||state.blocked||selected.locked||effectPinned;
    q('effect-save-pivot').disabled=state.playing||state.blocked||!state.assets[selected.assetId];
    q('effect-duplicate').disabled=state.playing||state.blocked;q('effect-delete').disabled=state.playing||state.blocked;
    const percent=Math.round(C.clamp(Number(selected.opacity??1),0,1)*100);setInput('effect-opacity',percent);q('effect-opacity-value').textContent=percent+'%';
    q('effect-gradient').checked=selected.gradient?.enabled===true;
    if(!selected.gradient?.enabled)state.effectGradientDrawMode=false;
    q('effect-gradient-draw').disabled=!selected.gradient?.enabled||selected.locked||state.playing||state.blocked;
    q('effect-gradient-draw').setAttribute('aria-pressed',String(state.effectGradientDrawMode));
    q('effect-gradient-draw').classList.toggle('sf-active',state.effectGradientDrawMode);
  }
  function renderWeapons(){
    const allAttachments=Array.isArray(state.lib.draft.attachments)?state.lib.draft.attachments:[];
    if(state.weaponId&&!allAttachments.some(item=>item.id===state.weaponId))state.weaponId=null;
    renderEffects();
    const attachments=allAttachments.filter(item=>attachmentKind(item)==='weapon');
    const assetIds=assetsForKind('weapon');
    if(!assetIds.some(asset=>asset.id===state.weaponAssetId))state.weaponAssetId=assetIds[0]?.id||null;
    const librarySelect=q('weapon-library');
    librarySelect.innerHTML=assetIds.map(asset=>`<option value="${esc(asset.id)}">${esc(asset.name||asset.id)}</option>`).join('')||'<option value="">暂无素材，请导入 SVG</option>';
    librarySelect.value=state.weaponAssetId||'';
    librarySelect.disabled=state.viewMode!=='skeleton'||!assetIds.length||!state.ready||state.blocked;
    q('weapon-add').disabled=state.viewMode!=='skeleton'||!assetIds.length||!state.ready||state.blocked||state.playing;
    q('weapon-rename-asset').disabled=state.viewMode!=='skeleton'||!assetIds.length||!state.ready||state.blocked||state.playing;
    if(q('weapon-delete-asset'))q('weapon-delete-asset').disabled=state.viewMode!=='skeleton'||!assetIds.length||!state.ready||state.blocked||state.playing;
    if(q('weapon-gallery-open'))q('weapon-gallery-open').disabled=state.viewMode!=='skeleton'||!state.ready||state.blocked||state.playing;
    if(q('copy-attachments'))q('copy-attachments').disabled=state.viewMode!=='skeleton'||!allAttachments.length||!state.ready||state.blocked||state.playing;
    if(q('paste-attachments')){
      const clipCount=state.attachmentClipboard?.length||0;
      q('paste-attachments').disabled=state.viewMode!=='skeleton'||!clipCount||!state.ready||state.blocked||state.playing;
      q('paste-attachments').textContent=clipCount?`粘贴附件 (${clipCount})`:'粘贴附件';
    }
    q('weapon-import').disabled=state.viewMode!=='skeleton'||!state.ready||state.blocked||state.playing;
    if(q('weapon-gallery')&&!q('weapon-gallery').hidden)renderWeaponGallery();
    q('weapon-transform').disabled=!selectedWeapon()||state.playing||state.blocked||selectedWeapon()?.locked;
    q('weapon-eye').disabled=state.viewMode!=='skeleton'||state.playing||state.blocked;
    q('weapons').innerHTML=attachments.map(item=>`<div class="sf-layer sf-weapon-row${item.id===state.weaponId?' sf-selected':''}${item.visible?'':' sf-muted'}" role="listitem" data-weapon-row="${esc(item.id)}">
      <button class="sf-icon" type="button" data-weapon-eye="${esc(item.id)}" aria-label="${item.visible?'隐藏':'显示'}${esc(item.name)}" aria-pressed="${item.visible}" ${state.viewMode!=='skeleton'||state.playing||state.blocked?'disabled':''}>${eye(item.visible)}</button>
      <button type="button" class="sf-weapon-select" data-weapon-select="${esc(item.id)}" ${state.viewMode!=='skeleton'?'disabled':''}><span class="sf-attachment-name">${esc(item.name)}</span><small>${item.binding.mode==='bone'?'跟随 '+esc(socketLabel(item.binding.socketId))+(item.binding.pinToSocket?' · 贴紧':''):'自由摆放'}</small></button>
      <button type="button" class="sf-attachment-delete" data-weapon-delete="${esc(item.id)}" aria-label="删除武器实例 ${esc(item.name)}" title="从当前姿势删除此武器实例" ${state.viewMode!=='skeleton'||state.playing||state.blocked?'disabled':''}>×</button></div>`).join('')||`<p class="sf-empty">还没有武器。${assetIds.length?'选择上方素材并点击“添加到姿势”。':'点击“导入 SVG”添加。'}</p>`;
    q('weapon-eye').innerHTML=eye(attachments.length>0&&attachments.every(item=>item.visible));q('weapon-eye').setAttribute('aria-pressed',String(attachments.length>0&&attachments.every(item=>item.visible)));
    const editor=q('weapon-editor'),item=selectedWeapon();editor.hidden=!item;
    if(!item)return;
    const assetSelect=q('weapon-asset');
    assetSelect.innerHTML=assetIds.map(asset=>`<option value="${esc(asset.id)}">${esc(asset.name||asset.id)}</option>`).join('')||'<option value="">资源缺失</option>';
    if(!assetIds.some(asset=>asset.id===item.assetId))assetSelect.insertAdjacentHTML('beforeend',`<option value="${esc(item.assetId)}">${esc(item.assetId)}（缺失）</option>`);
    setInput('weapon-name',item.name);setInput('weapon-asset',item.assetId);setInput('weapon-binding',item.binding.mode);setInput('weapon-socket',item.binding.socketId||'rw');setInput('weapon-depth-layer',item.depthLayer||(item.zIndex<0?'behind_body':'in_front_of_body'));setInput('weapon-x',item.transform.x);setInput('weapon-y',item.transform.y);setInput('weapon-rotation',item.transform.rotation);setInput('weapon-z',item.zIndex);setInput('weapon-scale-x',item.transform.scaleX);setInput('weapon-scale-y',item.transform.scaleY);setInput('weapon-pivot-x',item.pivot.x);setInput('weapon-pivot-y',item.pivot.y);
    const weaponFollowOpt=q('weapon-depth-layer')?.querySelector('option[value="follow_socket"]');if(weaponFollowOpt)weaponFollowOpt.disabled=item.binding.mode!=='bone';
    q('weapon-flip-x').checked=item.flipX===true;q('weapon-flip-y').checked=item.flipY===true;q('weapon-locked').checked=item.locked===true;
    const isBone=item.binding.mode==='bone',isPinned=isBone&&item.binding.pinToSocket===true;
    q('weapon-socket-field').hidden=!isBone;q('weapon-pin-field').hidden=!isBone;
    q('weapon-pin-socket').checked=isPinned;q('weapon-pin-socket').disabled=state.playing||state.blocked||item.locked;
    q('weapon-x').disabled=state.playing||state.blocked||item.locked||isPinned;
    q('weapon-y').disabled=state.playing||state.blocked||item.locked||isPinned;
    q('weapon-save-pivot').disabled=state.playing||state.blocked||!state.assets[item.assetId];
    q('weapon-duplicate').disabled=state.playing||state.blocked;q('weapon-delete').disabled=state.playing||state.blocked;
    q('weapon-hint').textContent=isPinned?'锚点已贴紧'+socketLabel(item.binding.socketId)+'（偏移锁定为 0）。拖动武器主体可绕挂点旋转，拖动锚点圆环可微调握点。':isBone?'当前变换相对于'+socketLabel(item.binding.socketId)+'挂点保存（已解锁自由偏移）。解绑后会保留当前世界位置。':'自由模式的位置相对于纸娃娃根节点保存。拖动画布上的锚点圆环可直接调整握点／旋转中心。';
  }
  function timelineU(time=state.time){const sampler=getTimelineSampler();return C.normalizedTime(sampler?.timeline||state.lib.timeline,time);}
  function getTimelineSampler(){
    if(state.timelineSampler&&state.timelineSamplerGeneration===state.generation&&state.timelineSampler.timeline===state.lib.timeline)return state.timelineSampler;
    state.timelineSampler=C.createTimelineSampler?C.createTimelineSampler(state.lib.timeline):null;
    if(state.timelineSampler?.timeline&&state.lib.timeline!==state.timelineSampler.timeline)state.lib.timeline=state.timelineSampler.timeline;
    state.timelineSamplerGeneration=state.generation;state.sampleCache=null;
    return state.timelineSampler;
  }
  const referenceSamplerCache={id:null,source:null,sampler:null};
  function referenceSamplerFor(action){
    if(!action||!C.createTimelineSampler)return null;
    if(referenceSamplerCache.id!==action.id||referenceSamplerCache.source!==action.timeline){
      referenceSamplerCache.id=action.id;referenceSamplerCache.source=action.timeline;
      referenceSamplerCache.sampler=C.createTimelineSampler(action.timeline);
    }
    return referenceSamplerCache.sampler;
  }
  function sampleTimeline(time=state.time){
    const sampler=getTimelineSampler(),value=Number.isFinite(Number(time))?Number(time):0;
    if(state.sampleCache&&state.sampleCache.sampler===sampler&&state.sampleCache.time===value)return state.sampleCache.value;
    const context={actorAnchor:{x:0,y:0},targetAnchor:{x:1,y:0},bodyHeight:1,actorForward:{x:1,y:0}};
    const sampled=sampler?.evaluateTimeline?sampler.evaluateTimeline(value,context):C.evaluateTimeline?C.evaluateTimeline(state.lib.timeline,value,context):C.frameAt(state.lib.timeline,value);
    state.sampleCache={sampler,time:value,value:sampled};
    return sampled;
  }
  function attachmentsForSample(sampled){
    const attachments=C.copy(sampled?.attachments||[]),worldById=new Map((sampled?.attachmentTransforms||[]).map(item=>[item.id,item.world]));
    return attachments.map(item=>{const world=worldById.get(item.id);if(world&&typeof C.attachmentLocalFromWorld==='function')item.transform=C.attachmentLocalFromWorld(sampled.pose,item,world);return item;});
  }
  function applySampledPose(sampled){
    if(!sampled?.pose||!sampled?.visibility)return;
    state.sampledAttachmentTransforms=C.copy(sampled.attachmentTransforms||[]);
    Object.assign(state.lib.draft,{pose:C.copy(sampled.pose),visibility:C.copy(sampled.visibility),attachments:attachmentsForSample(sampled)});
  }
  function timelinePlaybackEnd(){const sampler=getTimelineSampler();return sampler?.lastKeyframeTime?sampler.lastKeyframeTime():C.lastKeyframeTime(state.lib.timeline);}
  function keyframeTarget(direction){
    const frames=state.lib.timeline.frames||[],u=Math.round(timelineU());
    if(!frames.length)return null;
    if(direction<0)return frames.filter(frame=>frame.u<u).at(-1)?.u??frames[0].u;
    return frames.find(frame=>frame.u>u)?.u??frames.at(-1).u;
  }
  function jumpKeyframe(direction){const target=keyframeTarget(direction);if(target===null)return;seekU(target);}
  function segmentAt(u=timelineU()){
    const frames=state.lib.timeline.frames;let index=0;
    for(let i=0;i<frames.length-1;i++){
      if(u>=frames[i].u&&(u<frames[i+1].u||i===frames.length-2)){index=i;break;}
      if(u>=frames[i+1].u)index=i+1;
    }
    const a=frames[Math.min(index,frames.length-1)],b=frames[Math.min(index+1,frames.length-1)];return {index,a,b,hasNext:Boolean(b&&b!==a)};
  }
  function exactFrameAt(u=timelineU()){const phase=Math.round(u);return state.lib.timeline.frames.find(frame=>frame.u===phase)||null;}
  function framePosition(frame){return C.normalizeKeyframePosition(frame?.position);}
  function attackPointOf(marker){const point=marker?.payload?.point;return point?.space==='actor_local'&&Number.isFinite(point.x)&&Number.isFinite(point.y)?point:null;}
  function attackPointMarkerForFrame(frame){
    if(!frame)return null;
    const markers=state.lib.timeline.markers||[];
    return (frame.id?markers.find(marker=>marker.kind==='impact'&&marker.frameId===frame.id&&attackPointOf(marker)):null)
      ||markers.find(marker=>marker.kind==='impact'&&!marker.frameId&&marker.u===frame.u&&attackPointOf(marker))||null;
  }
  function availableImpactMarkerForFrame(frame){
    if(!frame)return null;
    return (frame.id?(state.lib.timeline.markers||[]).find(marker=>marker.kind==='impact'&&marker.frameId===frame.id&&!attackPointOf(marker)):null)
      ||(state.lib.timeline.markers||[]).find(marker=>marker.kind==='impact'&&!marker.frameId&&marker.u===frame.u&&!attackPointOf(marker))||null;
  }
  function attackPointEnabled(){return C.allowsAttackPoints?C.allowsAttackPoints(activeTimelineAction()):activeTimelineAction()?.category==='active';}
  function strikeBaseProgress(action=activeTimelineAction(),tl=state.lib.timeline){
    if(action?.category!=='active'||activeRoleValue(action)!=='strike')return 0;
    const mode=C.normalizePreviewContext(tl?.previewContext).anchorMode||'melee';
    return mode==='ranged'?0:.85;
  }
  function nleRulerStep(duration){
    const raw=Math.max(10,duration/6);
    for(const step of [10,20,25,50,100,150,200,250,300,500,1000,2000,5000,10000])if(step>=raw)return step;
    return 10000;
  }
  function renderNleRuler(duration){
    const ruler=q('nle-ruler');if(!ruler)return;
    const total=Math.max(50,Math.round(duration||1500)),major=nleRulerStep(total),minor=major/5,ticks=[];
    for(let ms=0;ms<=total+1e-6;ms+=minor){
      const rounded=Math.round(ms),pct=C.clamp(rounded/total*100,0,100),isMajor=rounded===0||rounded===total||Math.abs(rounded%major)<.5;
      ticks.push(`<span class="sf-nle-tick${isMajor?' sf-major':''}" style="left:${pct}%">${isMajor?`<b>${rounded}</b>`:''}</span>`);
    }
    if(total%major>major*.25)ticks.push(`<span class="sf-nle-tick sf-major sf-end-tick" style="left:100%"><b>${total}</b></span>`);
    ruler.innerHTML=ticks.join('');
    if(q('nle-duration-badge'))q('nle-duration-badge').textContent=total+' ms';
  }
  function targetBodyReference(){
    const action=(state.lib.timelineActions||[]).find(item=>item.category==='stance'&&item.timeline?.frames?.[0]?.pose);
    const frame=action?.timeline.frames[0];
    return {pose:frame?.pose||C.base,visibility:frame?.visibility||C.defaultVisibility(),label:action?'站姿首帧参考':'默认骨架参考'};
  }
  function poseNodeFor(id){return id?state.lib.nodes.find(node=>node.type==='pose'&&node.id===id)||null:null;}
  function poseLabelFor(frame){return frame?.poseId?(poseNodeFor(frame.poseId)?.name||'已删除姿势'):'当前草稿姿势';}
  function clearFramePosePreview(){state.framePosePreviewActive=false;state.framePosePreviewId=null;}
  function ensureFrameAt(u=timelineU()){
    const phase=Math.round(u),existing=exactFrameAt(phase);if(existing)return existing;
    if(state.lib.timeline.frames.length>=200)throw new Error('最多 200 个关键帧，请先删除不需要的帧');
    const sampler=getTimelineSampler(),sampled=sampler?.evaluateTimeline?sampler.evaluateTimeline({u:phase}):C.evaluateTimeline(state.lib.timeline,{u:phase}),poseId=sampled.poseId||null,poseNode=poseNodeFor(poseId),sampledAttachments=attachmentsForSample(sampled),attachments=poseNode?C.linkedAttachments(sampledAttachments,poseNode.snapshot.attachments):sampledAttachments,frame={u:phase,...C.snapshot(sampled.pose,sampled.visibility,attachments),poseId,position:C.normalizeKeyframePosition(sampled.position),transition:C.normalizeTransition(sampled.from?.transition)};
    state.lib.timeline.frames.push(frame);state.lib.timeline.frames.sort((a,b)=>a.u-b.u);invalidateTimelineSample();return frame;
  }
  function renderTransitionCurve(transition){
    const svgEl=q('transition-curve');if(!svgEl)return;
    const t=C.normalizeTransition(transition),W=56,H=22,padX=4,padY=3,innerW=W-padX*2,innerH=H-padY*2;
    const pts=[];
    for(let i=0;i<=20;i++){
      const x=i/20,y=typeof C.easingProgress==='function'?C.easingProgress(x,t):x;
      pts.push(`${(padX+x*innerW).toFixed(1)},${(padY+(1-C.clamp(y,0,1))*innerH).toFixed(1)}`);
    }
    const peakDot=t.type==='peak'?`<circle cx="${(padX+t.peak*innerW).toFixed(1)}" cy="${(padY+(1-C.clamp(C.easingProgress(t.peak,t),0,1))*innerH).toFixed(1)}" r="2.2" class="sf-curve-peak-dot"/>`:'';
    svgEl.innerHTML=`<line x1="${padX}" y1="${padY+innerH}" x2="${padX+innerW}" y2="${padY}" class="sf-curve-guide"/><polyline points="${pts.join(' ')}" class="sf-curve-line"/>${peakDot}`;
  }
  function renderAbLoopOverlay(){
    const overlay=q('ab-loop-overlay');if(!overlay)return;
    const {startU,endU}=state.loopRange||{},basis=state.lib.timeline?.timeBasis||C.TIMELINE_BASIS;
    const hasA=Number.isFinite(startU),hasB=Number.isFinite(endU);
    if(!hasA&&!hasB){overlay.innerHTML='';return;}
    const parts=[];
    if(hasA&&hasB&&endU>startU){
      const left=C.clamp(startU/basis*100,0,100),width=C.clamp((endU-startU)/basis*100,0,100-left);
      parts.push(`<div class="sf-ab-loop-bar" style="left:${left}%;width:${width}%"></div>`);
    }
    if(hasA)parts.push(`<i class="sf-ab-tick sf-ab-tick-a" style="left:${C.clamp(startU/basis*100,0,100)}%"><b>A</b></i>`);
    if(hasB)parts.push(`<i class="sf-ab-tick sf-ab-tick-b" style="left:${C.clamp(endU/basis*100,0,100)}%"><b>B</b></i>`);
    overlay.innerHTML=parts.join('');
  }
  function clearTimelineSelectionAndLoop(){
    state.selectedFrameIds.clear();
    state.loopRange={startU:null,endU:null};
  }
  function renderFrames(){
    const tl=state.lib.timeline,u=timelineU(),segment=segmentAt(u),frames=tl.frames;
    C.ensureTimelineFrameIds(tl);
    const validIds=new Set(frames.map(f=>f.id));
    for(const id of [...state.selectedFrameIds])if(!validIds.has(id))state.selectedFrameIds.delete(id);
    const systemLabel=frame=>C.HIT_REACTION_FRAMES.find(item=>item.key===frame.systemKey)?.label||'';
    renderNleRuler(tl.duration);
    if(q('nle-frame-count'))q('nle-frame-count').textContent=`${frames.length} 帧${state.selectedFrameIds.size>1?` · 已选 ${state.selectedFrameIds.size}`:''}`;
    q('frames').innerHTML=frames.map(f=>`<button type="button" data-frame="${f.u}" aria-pressed="${Math.round(u)===f.u}" class="${state.selectedFrameIds.has(f.id)&&state.selectedFrameIds.size>1?'sf-multi-selected':''}" title="${f.systemKey?'受击系统帧时间固定；点击定位':'点击定位关键帧；Shift/⌘ 多选；双击修改百分比'}">◆ ${systemLabel(f)?esc(systemLabel(f))+' · ':''}${Math.round(f.u/tl.timeBasis*tl.duration)} ms (${Math.round(f.u/tl.timeBasis*100)}%) · ${esc(poseLabelFor(f))}</button>`).join('');
    const lastFrameU=frames.length?frames[frames.length-1].u:0;
    const activeAction=activeTimelineAction();
    const masterBarLabel=`${activeAction?.name||tl.name} · ${Math.round(lastFrameU/tl.timeBasis*tl.duration)} ms`;
    const keyframeMarkers=frames.map(frame=>{
      const percent=frame.u/tl.timeBasis*100,ms=Math.round(frame.u/tl.timeBasis*tl.duration),active=Math.round(u)===frame.u,multi=state.selectedFrameIds.has(frame.id)&&state.selectedFrameIds.size>1,attackMarker=attackPointMarkerForFrame(frame),hasAttackPoint=Boolean(attackMarker);
      const attackType=hasAttackPoint?C.attackPointType(attackMarker):null,attackRegion=hasAttackPoint?C.attackPointRegion(attackMarker):null;
      const attackName=attackType==='ranged'?'远程':`近战·${C.HIT_REGION_LABELS[attackRegion]||'躯干'}`;
      const label=`${ms} ms (${Math.round(percent)}%) 关键帧${hasAttackPoint?`，有${attackName}攻击点`:''}`;
      const fixed=Boolean(frame.systemKey),fixedLabel=systemLabel(frame);
      return `<button type="button" class="sf-timeline-keyframe-marker${active?' sf-active':''}${multi?' sf-multi-selected':''}${hasAttackPoint?' sf-has-attack-point':''}${attackType==='ranged'?' sf-ranged-attack-point':''}${fixed?' sf-system-frame sf-system-'+esc(frame.systemKey):''}" style="left:${Math.max(1.4,Math.min(98.6,percent))}%" data-timeline-frame="${frame.u}" data-frame-id="${esc(frame.id)}" aria-pressed="${active}" aria-label="定位到 ${fixedLabel?fixedLabel+'，':''}${label}" title="${fixed?'受击系统帧 · '+fixedLabel+' · 时间固定':'点击定位 / Shift 或 ⌘ 多选成组拖动 · '+label}"><span aria-hidden="true"></span></button>`;
    }).join('');
    const timelineSegments=frames.slice(0,-1).map((frame,i)=>{
      const next=frames[i+1],width=(next.u-frame.u)/tl.timeBasis*100,normT=C.normalizeTransition(frame.transition),peak=Math.round((normT.peak??.5)*100),isPeak=normT.type==='peak';
      const fromMs=Math.round(frame.u/tl.timeBasis*tl.duration),toMs=Math.round(next.u/tl.timeBasis*tl.duration);
      return `<div class="sf-timeline-segment${isPeak?' sf-segment-peak':''}" style="width:${width}%"><span class="sf-segment-label">${fromMs}→${toMs}ms</span><input class="sf-peak-input${isPeak?'':' sf-peak-inactive'}" type="range" min="5" max="95" step="1" value="${peak}" data-peak-from="${frame.u}" aria-label="${fromMs} 到 ${toMs} ms 的速度峰值点"${isPeak?'':' disabled title="当前段过渡为“速度峰值”时可调节峰值位置"'}></div>`;
    }).join('');
    const keyframeLane=q('timeline-keyframe-lane'),segmentLane=q('timeline-segment-lane');
    if(keyframeLane)keyframeLane.innerHTML=`<div class="sf-nle-master-bar" style="left:0%;width:${Math.max(2,lastFrameU/tl.timeBasis*100)}%"><span>${esc(masterBarLabel)}</span></div>${keyframeMarkers}`;
    if(segmentLane)segmentLane.innerHTML=timelineSegments||'<div class="sf-nle-empty-seg">添加第 2 个关键帧后可调节段间过渡滑块</div>';
    q('timeline-guides').innerHTML=frames.map(frame=>{const percent=frame.u/tl.timeBasis*100,active=Math.round(u)===frame.u;return `<i class="sf-timeline-keyframe-guide${active?' sf-active':''}" style="left:${Math.max(1.4,Math.min(98.6,percent))}%" data-keyframe-guide="${frame.u}"></i>`;}).join('');
    renderAbLoopOverlay();
    q('marker-list').innerHTML=tl.markers.map(marker=>`<button type="button" class="sf-marker-chip" data-marker-u="${marker.u}" title="定位到 ${marker.name}"><span>${esc(marker.name)}</span><small>${Math.round(marker.u/tl.timeBasis*tl.duration)} ms</small><b data-delete-marker="${esc(marker.id)}" aria-label="删除${esc(marker.name)}">×</b></button>`).join('')||'<span class="sf-marker-empty">暂无标记</span>';
    renderTimelineEffectAxis();
    setTimelineCursor(u);
    return segment;
  }
  function timelineEffectCatalog(){return state.lib.timelineEffectCatalog||(state.lib.timelineEffectCatalog={groups:[],items:[]});}
  function timelineEffectAssets(){return Object.values(state.assets).filter(isEffectAsset);}
  function timelineEffects(){return state.lib.timeline.effects||[];}
  function proceduralEffects(){if(!Array.isArray(state.lib.timeline.proceduralEffects))state.lib.timeline.proceduralEffects=[];return state.lib.timeline.proceduralEffects;}
  function selectedTimelineEffect(){return timelineEffects().find(clip=>clip.id===state.timelineEffectId)||null;}
  function selectedProceduralEffect(){return proceduralEffects().find(clip=>clip.id===state.selectedProceduralEffectId)||null;}
  function selectedTimelineEffectFrame(){return selectedTimelineEffect()?.frames.find(frame=>frame.u===Math.round(timelineU()))||null;}
  function timelineEffectPercent(u){return Math.max(1.4,Math.min(98.6,u/C.TIMELINE_BASIS*100));}
  function timelineEffectTimeLabel(u){const ms=Math.round(u/C.TIMELINE_BASIS*(state.lib.timeline.duration||1500));return `${ms} ms (${(u/100).toFixed(1)}%)`;}
  function showTimelineEffectFirstFrameReference(){return state.lib.editor?.showEffectFirstFrameReference!==false;}
  function renderTimelineEffectAxis(){
    const track=q('tl-effect-track'),effects=timelineEffects(),procs=proceduralEffects(),selected=selectedTimelineEffect(),selectedProc=selectedProceduralEffect(),u=timelineU();
    const laneSample=track.querySelector('.sf-tl-effect-lane'),trackWidth=laneSample?.getBoundingClientRect().width||Math.max(200,(track.getBoundingClientRect().width||760)-176);
    const totalCount=effects.length+procs.length;
    const allClips=[...effects,...procs];
    const allVisible=totalCount>0&&allClips.every(clip=>clip.visible!==false);
    const anyVisible=allClips.some(clip=>clip.visible!==false);
    if(q('tl-effect-master-eye')){
      q('tl-effect-master-eye').innerHTML=eye(anyVisible||!totalCount);
      q('tl-effect-master-eye').classList.toggle('sf-eye-off',totalCount>0&&!anyVisible);
      q('tl-effect-master-eye').setAttribute('aria-pressed',String(allVisible));
      q('tl-effect-master-eye').disabled=!totalCount||state.playing||state.blocked;
    }
    if(q('tl-effect-count'))q('tl-effect-count').textContent=`${totalCount} 层`;
    const duration=Math.max(1,state.lib.timeline.duration||1500);
    const disabled=state.playing||state.blocked?' disabled':'';
    const procLanes=[...procs].reverse().map((clip)=>{
      const visible=clip.visible!==false;
      const range=C.resolveProceduralEffectRange(state.lib.timeline,clip);
      const kindLabel=C.PROCEDURAL_EFFECT_KIND_LABELS?.[clip.kind]||clip.kind;
      const accent=clip.color&&clip.color!=='actor'?clip.color:'#62d0ca';
      const isSelected=clip.id===selectedProc?.id;
      let barHtml='';
      let rangeDesc='需至少 2 个关键帧';
      if(range){
        const left=range.startU/C.TIMELINE_BASIS*100;
        const width=Math.max(.8,(range.endU-range.startU)/C.TIMELINE_BASIS*100);
        const tailU=clip.kind==='ink_phase'?0:Math.round((clip.tailMs||0)/duration*C.TIMELINE_BASIS);
        const tailWidth=Math.min(100-(left+width),tailU/C.TIMELINE_BASIS*100);
        const startMs=Math.round(range.startU/C.TIMELINE_BASIS*duration),endMs=Math.round(range.endU/C.TIMELINE_BASIS*duration);
        rangeDesc=`${startMs}→${endMs} ms`;
        const startActive=isSelected&&Math.abs(Math.round(u)-range.startU)<=12;
        const endActive=isSelected&&Math.abs(Math.round(u)-range.endU)<=12;
        barHtml=`<div class="sf-tl-effect-bar sf-tl-proc-bar" style="left:${left}%;width:${width}%" data-tl-proc-bar="${esc(clip.id)}">
          <span class="sf-tl-effect-resize sf-resize-start" data-tl-proc-resize="start" data-tl-proc-bar-id="${esc(clip.id)}" title="拖动自由调整开始时间"></span>
          <span class="sf-tl-effect-bar-body sf-tl-proc-bar-body" data-tl-proc-move="${esc(clip.id)}" title="按住拖动可整条平移 · ${esc(clip.name)} (${rangeDesc})"><em>${esc(clip.name)}</em></span>
          <span class="sf-tl-effect-resize sf-resize-end" data-tl-proc-resize="end" data-tl-proc-bar-id="${esc(clip.id)}" title="拖动自由调整结束时间"></span>
        </div>${tailWidth>0.2?`<div class="sf-tl-proc-tail-bar" style="left:${left+width}%;width:${tailWidth}%" title="余韵淡出 ${clip.tailMs||0} ms"></div>`:''}
        <button type="button" class="sf-tl-effect-frame sf-tl-proc-endpoint${startActive?' sf-active':''}" style="left:${timelineEffectPercent(range.startU)}%" data-tl-proc-endpoint="start" data-tl-proc-bar-id="${esc(clip.id)}" data-tl-proc-u="${range.startU}" title="拖动自由移动开始时间 · ${startMs} ms" aria-label="拖动调整 ${esc(clip.name)} 开始时间"><span aria-hidden="true"></span></button>
        <button type="button" class="sf-tl-effect-frame sf-end sf-tl-proc-endpoint${endActive?' sf-active':''}" style="left:${timelineEffectPercent(range.endU)}%" data-tl-proc-endpoint="end" data-tl-proc-bar-id="${esc(clip.id)}" data-tl-proc-u="${range.endU}" title="拖动自由移动结束时间 · ${endMs} ms" aria-label="拖动调整 ${esc(clip.name)} 结束时间"><span aria-hidden="true"></span></button>`;
      }else{
        barHtml=`<span class="sf-tl-proc-inactive-hint">添加第 2 个关键帧后自动激活</span>`;
      }
      return `<div class="sf-tl-effect-pair sf-tl-proc-pair${isSelected?' sf-selected':''}${visible?'':' sf-effect-hidden'}" style="--sf-effect-accent:${esc(accent)}">
        <div class="sf-nle-row sf-nle-effect-row sf-nle-proc-row">
          <div class="sf-nle-head sf-nle-effect-head">
            <button type="button" class="sf-nle-eye${visible?'':' sf-eye-off'}" data-tl-proc-eye="${esc(clip.id)}" aria-pressed="${visible}" aria-label="${visible?'隐藏':'显示'}程序化特效“${esc(clip.name)}”" title="${visible?'点击关闭显示':'点击开启显示'}"${disabled}>${eye(visible)}</button>
            <span class="sf-proc-badge" title="${esc(kindLabel)}">程序</span>
            <button type="button" class="sf-nle-effect-name-btn" data-tl-proc-select="${esc(clip.id)}" title="${esc(clip.name)} · ${esc(kindLabel)} · ${rangeDesc}">${esc(clip.name)}</button>
          </div>
          <div class="sf-nle-lane sf-tl-effect-lane sf-tl-proc-lane${isSelected?' sf-selected':''}" style="height:28px" data-tl-proc-clip="${esc(clip.id)}" aria-label="${esc(clip.name)} 的程序化特效轴">
            ${barHtml}
          </div>
        </div>
      </div>`;
    }).join('');
    const svgLanes=[...effects].reverse().map((clip,index)=>{
      const start=clip.frames[0]?.u??0,end=clip.frames.at(-1)?.u??start,left=start/C.TIMELINE_BASIS*100,width=Math.max(.6,(end-start)/C.TIMELINE_BASIS*100);
      const visible=clip.visible!==false,expanded=state.expandedEffectIds.has(clip.id);
      const centers=clip.frames.map(frame=>timelineEffectPercent(frame.u)/100*trackWidth),stackRows=new Array(clip.frames.length).fill(-1);
      for(let first=0;first<centers.length;){let last=first+1;while(last<centers.length&&centers[last]-centers[last-1]<24)last++;if(last-first>1)for(let i=first;i<last;i++)stackRows[i]=i-first;first=last;}
      const laneHeight=Math.max(28,14*(Math.max(-1,...stackRows)+1));
      const markers=clip.frames.map((frame,frameIndex)=>{
        const anchor=frame.anchor||clip.anchor||'actor',anchorLabel=(C.TIMELINE_EFFECT_ANCHOR_LABELS&&C.TIMELINE_EFFECT_ANCHOR_LABELS[anchor])||anchor,frameType=frameIndex===0?'出现':frameIndex===clip.frames.length-1?'结束':'变换',timeLabel=timelineEffectTimeLabel(frame.u);
        return `<button type="button" class="sf-tl-effect-frame${clip.id===selected?.id&&frame.u===Math.round(u)?' sf-active':''}${frameIndex===clip.frames.length-1?' sf-end':''}" style="left:${timelineEffectPercent(frame.u)}%${stackRows[frameIndex]>=0?`;top:${stackRows[frameIndex]*14}px;height:14px`:''}" data-tl-effect-frame="${esc(clip.id)}" data-tl-effect-u="${frame.u}" data-tl-effect-anchor="${anchor}" title="${esc(clip.name)} · ${timeLabel} · ${frameType}关键帧 · ${anchorLabel}" aria-label="定位到 ${esc(clip.name)} ${timeLabel} ${frameType}关键帧，${anchorLabel}"><span aria-hidden="true"></span></button>`;
      }).join('');
      const exitStart=Math.round(C.clamp(Number(clip.exit?.start)||0,0,.95)*100),mode=clip.exit?.mode==='shrink'?'shrink':'fade',legacy=!clip.exit;
      const accent=['#34d399','#38bdf8','#a78bfa','#f59e0b'][index%4];
      const exitGrad=!legacy?`style="left:${exitStart}%;width:${Math.max(0,100-exitStart)}%"`:'hidden';
      const startMs=Math.round(start/C.TIMELINE_BASIS*duration),endMs=Math.round(end/C.TIMELINE_BASIS*duration);
      return `<div class="sf-tl-effect-pair${clip.id===selected?.id?' sf-selected':''}${visible?'':' sf-effect-hidden'}${expanded?' sf-expanded':''}" style="--sf-effect-accent:${accent};--sf-effect-link-left:${timelineEffectPercent(start)}%">
        <div class="sf-nle-row sf-nle-effect-row">
          <div class="sf-nle-head sf-nle-effect-head">
            <button type="button" class="sf-nle-eye${visible?'':' sf-eye-off'}" data-tl-effect-eye="${esc(clip.id)}" aria-pressed="${visible}" aria-label="${visible?'隐藏':'显示'}特效“${esc(clip.name)}”" title="${visible?'点击关闭显示（编辑器与战斗均不播放）':'点击开启显示'}"${disabled}>${eye(visible)}</button>
            <button type="button" class="sf-nle-expand" data-tl-effect-expand="${esc(clip.id)}" aria-expanded="${expanded}" title="${expanded?'收起消失滑块':'展开消失控制（淡出／缩小）'}">${expanded?'▾':'▸'}</button>
            <button type="button" class="sf-nle-effect-name-btn" data-tl-effect-select="${esc(clip.id)}" title="${esc(clip.name)} · ${startMs}→${endMs} ms">${esc(clip.name)}</button>
          </div>
          <div class="sf-nle-lane sf-tl-effect-lane${clip.id===selected?.id?' sf-selected':''}" style="height:${laneHeight}px" data-tl-effect-clip="${esc(clip.id)}" aria-label="${esc(clip.name)} 的特效轴">
            <div class="sf-tl-effect-bar" style="left:${left}%;width:${width}%" data-tl-effect-bar="${esc(clip.id)}">
              <span class="sf-tl-effect-resize sf-resize-start" data-tl-effect-resize="start" data-tl-effect-bar-id="${esc(clip.id)}" title="拖动调整出现时间"></span>
              <span class="sf-tl-effect-bar-body" data-tl-effect-bar-move="${esc(clip.id)}" title="按住拖动可整条平移特效 · ${startMs}→${endMs} ms"><em>${esc(clip.name)}</em></span>
              <i class="sf-tl-effect-bar-exit" ${exitGrad}></i>
              <span class="sf-tl-effect-resize sf-resize-end" data-tl-effect-resize="end" data-tl-effect-bar-id="${esc(clip.id)}" title="拖动调整结束时间"></span>
            </div>
            ${markers}
          </div>
        </div>
        <div class="sf-nle-row sf-tl-effect-exit-row"${expanded?'':' hidden'}>
          <div class="sf-nle-head sf-tl-effect-exit-head">
            <span class="sf-tl-effect-exit-label" title="${esc(clip.name)}"><b data-tl-effect-exit-value="${esc(clip.id)}">${legacy?'旧透明度':exitStart+'% '+(mode==='fade'?'淡出':'缩小')}</b></span>
            <select data-tl-effect-exit-mode="${esc(clip.id)}" aria-label="${esc(clip.name)} 的消失方式"${disabled}><option value="fade"${mode==='fade'?' selected':''}>淡出</option><option value="shrink"${mode==='shrink'?' selected':''}>缩小</option></select>
          </div>
          <div class="sf-nle-lane sf-tl-effect-exit-lane">
            <div class="sf-tl-effect-exit-span" style="left:${left}%;width:${width}%"><span class="sf-tl-effect-exit-rail"></span><input class="sf-peak-input sf-tl-effect-exit-input" type="range" min="0" max="100" step="1" value="${exitStart}" data-tl-effect-exit-start="${esc(clip.id)}" aria-label="${esc(clip.name)} 开始消失的位置，最多 95%，越靠右消失越快"${disabled}></div>
          </div>
        </div>
      </div>`;
    }).join('');
    const lanes=procLanes+svgLanes;
    track.innerHTML=lanes||'<div class="sf-nle-row sf-tl-effect-empty-row"><div class="sf-nle-head sf-nle-empty-head">暂无特效</div><div class="sf-nle-lane sf-tl-effect-empty" aria-label="特效轴暂无特效"><span class="sf-tl-effect-empty-hint">点击上方「＋ 添加特效」或「＋ 程序化特效」叠加特效层</span></div></div>';
    q('tl-effect-record').disabled=!selected||state.playing||state.blocked||u<selected.frames[0].u||u>selected.frames.at(-1).u;
    q('tl-effect-duplicate').disabled=!selected||state.playing||state.blocked;
    q('tl-effect-delete-frame').disabled=!selectedTimelineEffectFrame()||selected.frames.length<=2||state.playing||state.blocked;
  }
  function renderTimelineEffectInspector(){
    const panel=q('tl-effect-inspector'),clip=selectedTimelineEffect();panel.hidden=!clip;
    if(!clip){
      if(!q('tl-effect-library').hidden&&tlEffectLibraryMode==='replace')setTimelineEffectLibraryOpen(false);
      return;
    }
    const currentU=timelineU(),frame=selectedTimelineEffectFrame(),sample=frame||C.sampleTimelineEffect?.(clip,currentU),transform=sample?.baseTransform||sample?.transform||clip.frames[0].transform,markers=(state.lib.timeline.markers||[]).filter(marker=>marker.kind==='impact'&&marker.payload?.point?.space==='actor_local'&&marker.u<=clip.frames[0].u),assets=timelineEffectAssets();
    q('tl-effect-selected-title').textContent='特效实例 · '+clip.name+' · 首帧 '+timelineEffectTimeLabel(clip.frames[0].u);setInput('tl-effect-name',clip.name);
    q('tl-effect-show-first').checked=showTimelineEffectFirstFrameReference();
    q('tl-effect-go-first').title='定位到“'+clip.name+'”的出现关键帧 · '+timelineEffectTimeLabel(clip.frames[0].u);
    q('tl-effect-asset').innerHTML=assets.map(asset=>`<option value="${esc(asset.id)}">${esc(asset.name)}</option>`).join('')||'<option value="">暂无 SVG 素材</option>';q('tl-effect-asset').value=clip.assetId;
    const curAsset=state.assets[clip.assetId],assetLabel=curAsset?.name||(assets.length?'未选择素材':'暂无 SVG 素材'),assetPath=curAsset?tlEffectAssetPathName(curAsset.id):assetLabel;
    const assetToggle=q('tl-effect-asset-toggle');
    if(assetToggle){
      q('tl-effect-asset-label').textContent=assetLabel;
      assetToggle.title=assetPath+' · 点击打开画廊更换 SVG 素材';
      assetToggle.setAttribute('aria-label','更换当前特效的 SVG 素材：'+assetPath);
    }
    const frameAnchor=frame?.anchor||clip.anchor||'actor';q('tl-effect-anchor').value=frameAnchor;q('tl-effect-layer').value=clip.layer;
    q('tl-effect-marker').innerHTML='<option value="">不关联攻击点</option>'+markers.map(marker=>`<option value="${esc(marker.id)}">${Math.round(marker.u/100)}% · ${esc(marker.name)}</option>`).join('');q('tl-effect-marker').value=clip.condition?.markerId||'';
    q('tl-effect-outcome').value=clip.condition?.outcome||'always';
    const frameIndex=frame?clip.frames.indexOf(frame):-1,frameType=frameIndex===0?'出现':frameIndex===clip.frames.length-1?'结束':'变换';
    q('tl-effect-frame-title').textContent=frame?`${timelineEffectTimeLabel(frame.u)} · ${frameType}关键帧`:'当前时间没有此特效的关键帧';
    const anchorHintMap={
      actor:'实时跟随施展者当前身体位置（施展者前冲/回位时特效同步移动）。',
      actor_fixed:'锁定在特效出现瞬间的施展者位置（脱手定格），之后施展者回位不会拉动特效。',
      target_fixed:'以目标站位格脚底为绝对原点，X 正方向沿进攻方向，不受双方位移或受击击退影响。',
      target:'特效出现瞬间定格在目标当时位置（兼容旧动作；之后目标受击移动不会带走特效）。',
      path:'按施展者站位 → 目标站位的路径进度（0～1）定位，适合飞行道具。',
      enemy_formation:'以敌方九宫格中心为绝对原点，X 正方向沿进攻方向，适合群体技与全屏大招。'
    };
    q('tl-effect-frame-hint').textContent=frame?(anchorHintMap[frameAnchor]||'每个特效关键帧都可独立选择位置参照；相邻帧会平滑衔接。')+(frame===clip.frames.at(-1)?' 末帧画布显示仅供编辑参考，实际播放到此已消失。':' 拖动画布或变换角可调整位置和缩放，按 Shift 等比缩放。'):'点击“设置特效关键帧”，可在当前时间调整该帧的位置参照和变换。';
    const values={x:transform?.x??0,y:transform?.y??0,path:transform?.pathProgress??0,rotation:transform?.rotation??0,'scale-x':transform?.scaleX??1,'scale-y':transform?.scaleY??1,opacity:Math.round((sample?.baseOpacity??sample?.opacity??1)*100),transition:frame?.transition||'linear'};
    for(const [key,value]of Object.entries(values))setInput('tl-effect-'+key,typeof value==='number'&&key!=='opacity'?Math.round(value*10000)/10000:value);
    q('tl-effect-opacity-value').textContent=values.opacity+'%';q('tl-effect-path-wrap').hidden=frameAnchor!=='path';
    for(const field of q('tl-effect-frame-fields').querySelectorAll('input,select'))field.disabled=!frame||state.playing||state.blocked;
    for(const field of panel.querySelectorAll('input,select,button'))if(!q('tl-effect-frame-fields').contains(field))field.disabled=state.playing||state.blocked;
    const index=timelineEffects().indexOf(clip);q('tl-effect-up').disabled=state.playing||state.blocked||index>=timelineEffects().length-1;q('tl-effect-down').disabled=state.playing||state.blocked||index<=0;
    if(assetToggle?.disabled&&!q('tl-effect-library').hidden&&tlEffectLibraryMode==='replace')setTimelineEffectLibraryOpen(false);
  }
  function tlEffectGroupParent(group){return group?.parentId||null;}
  function tlEffectGroupAncestors(groupId){
    const groups=timelineEffectCatalog().groups,chain=[],seen=new Set();let cur=groupId||null;
    while(cur&&!seen.has(cur)){
      seen.add(cur);
      const group=groups.find(item=>item.id===cur);
      if(!group)break;
      chain.unshift(group);
      cur=tlEffectGroupParent(group);
    }
    return chain;
  }
  function tlEffectGroupPathName(groupId){return tlEffectGroupAncestors(groupId).map(group=>group.name).join(' / ');}
  function tlEffectAssetPathName(assetId){
    const asset=state.assets[assetId],item=timelineEffectCatalog().items.find(entry=>entry.assetId===assetId);
    const prefix=item?.groupId?tlEffectGroupPathName(item.groupId):'';
    return (prefix?prefix+' / ':'')+(asset?.name||assetId||'');
  }
  function tlEffectGroupDescendantIds(groupId){
    const groups=timelineEffectCatalog().groups,ids=new Set(),stack=[groupId];
    while(stack.length){
      const id=stack.shift();if(!id||ids.has(id))continue;ids.add(id);
      for(const group of groups)if(tlEffectGroupParent(group)===id)stack.push(group.id);
    }
    return ids;
  }
  function tlEffectGroupDepth(groupId){return tlEffectGroupAncestors(groupId).length;}
  function tlEffectGroupMaxSubtreeHeight(groupId){
    const groups=timelineEffectCatalog().groups;
    const walk=(id,seen)=>{
      let max=0;
      for(const group of groups){
        if(tlEffectGroupParent(group)!==id||seen.has(group.id))continue;
        const next=new Set(seen);next.add(group.id);
        max=Math.max(max,1+walk(group.id,next));
      }
      return max;
    };
    return walk(groupId,new Set([groupId]));
  }
  function tlEffectCatalogItems(assets=timelineEffectAssets()){
    const catalog=timelineEffectCatalog();
    return [...catalog.items.filter(item=>assets.some(asset=>asset.id===item.assetId)),...assets.filter(asset=>!catalog.items.some(item=>item.assetId===asset.id)).map(asset=>({assetId:asset.id,groupId:null}))];
  }
  function tlEffectGroupDescendantAssets(groupId,items,byId){
    const groups=timelineEffectCatalog().groups,out=[],stack=[groupId],seen=new Set();
    while(stack.length){
      const id=stack.shift();if(!id||seen.has(id))continue;seen.add(id);
      for(const item of items){
        if(item.groupId===id){const asset=byId.get(item.assetId);if(asset)out.push(asset);}
      }
      for(const group of groups)if(tlEffectGroupParent(group)===id)stack.push(group.id);
    }
    return out;
  }
  function tlEffectGroupOptions(excludeGroupId=null){
    const groups=timelineEffectCatalog().groups,excluded=excludeGroupId?tlEffectGroupDescendantIds(excludeGroupId):new Set();
    const options=['<option value="">根目录（未分组）</option>'];
    const walk=(parentId,depth,seen)=>{
      for(const group of groups){
        if(tlEffectGroupParent(group)!==parentId||excluded.has(group.id)||seen.has(group.id))continue;
        const indent=depth?'　'.repeat(depth)+'└ ':'';
        options.push(`<option value="${esc(group.id)}">${esc(indent+group.name)}</option>`);
        const next=new Set(seen);next.add(group.id);
        walk(group.id,depth+1,next);
      }
    };
    walk(null,0,new Set());
    return options.join('');
  }
  const tlEffectThumbCache=new Map();
  const TL_EFFECT_THUMB_CACHE_LIMIT=400;
  let tlEffectThumbObserver=null;
  function disconnectTlEffectThumbObserver(){if(tlEffectThumbObserver){tlEffectThumbObserver.disconnect();tlEffectThumbObserver=null;}}
  function renderTimelineEffectThumbTemplate(asset){
    if(!asset?.svg)return null;
    try{
      const parsed=new DOMParser().parseFromString(asset.svg,'image/svg+xml'),source=parsed.documentElement;
      if(!source||source.localName!=='svg')return null;
      const vb=assetViewBox(asset),bb=assetContentBounds(asset),pad=Math.max(bb.width,bb.height)*0.08;
      const wrap=el('svg',{viewBox:`${bb.x-pad} ${bb.y-pad} ${bb.width+pad*2} ${bb.height+pad*2}`,preserveAspectRatio:'xMidYMid meet',class:'sf-tl-effect-thumb-svg','aria-hidden':'true'});
      const copyRoot=document.importNode(source,true);
      copyRoot.setAttribute('x',String(vb[0]));copyRoot.setAttribute('y',String(vb[1]));
      copyRoot.setAttribute('width',String(vb[2]));copyRoot.setAttribute('height',String(vb[3]));
      copyRoot.setAttribute('overflow','visible');
      wrap.append(copyRoot);
      return wrap;
    }catch(_){return null;}
  }
  function getCachedTimelineEffectThumbSvg(asset){
    const key=asset?.id?`${asset.id}:${asset.sha256||''}:${asset.svg?.length||0}`:'';
    let template=key?tlEffectThumbCache.get(key):null;
    if(template===undefined||template===null){
      template=renderTimelineEffectThumbTemplate(asset);
      if(template&&key){
        if(tlEffectThumbCache.size>=TL_EFFECT_THUMB_CACHE_LIMIT){
          const oldest=tlEffectThumbCache.keys().next().value;
          if(oldest!==undefined)tlEffectThumbCache.delete(oldest);
        }
        tlEffectThumbCache.set(key,template);
      }
    }
    if(!template){
      const fallback=document.createElement('span');
      fallback.className='sf-tl-effect-thumb-missing';
      fallback.textContent='SVG';
      return fallback;
    }
    const clone=template.cloneNode(true);
    const inner=clone.firstElementChild;
    if(inner)isolateSvgIds(inner);
    return clone;
  }
  let tlEffectContext=null;
  function hideTlEffectContextMenu(){
    const menu=q('tl-effect-context-menu');if(!menu)return;
    menu.hidden=true;menu.replaceChildren();tlEffectContext=null;
  }
  function showTlEffectContextMenu(event,context){
    const menu=q('tl-effect-context-menu');if(!menu)return;
    tlEffectContext=context;menu.replaceChildren();
    const add=(action,label,opts={})=>{
      const button=document.createElement('button');
      button.type='button';
      button.dataset.tlEffectMenuAction=action;
      button.setAttribute('role','menuitem');
      button.textContent=label;
      if(opts.disabled)button.disabled=true;
      if(opts.danger)button.classList.add('sf-menu-danger');
      menu.append(button);
    };
    const addDivider=()=>{const hr=document.createElement('div');hr.className='sf-context-menu-sep';hr.setAttribute('role','separator');menu.append(hr);};
    if(context.kind==='asset'){
      const useLabel=tlEffectLibraryMode==='replace'||tlEffectLibraryMode==='pose-replace'?'选用此素材':tlEffectLibraryMode==='pose-add'?'添加到当前姿势':'添加到时间轴';
      add('asset-use',useLabel);
      addDivider();
      add('asset-rename','改名');
      add('asset-move','移动到分组…');
      addDivider();
      add('asset-delete','删除素材',{danger:true});
    }else if(context.kind==='group'){
      add('group-open','打开分组');
      add('group-new-child','在此新建子分组');
      addDivider();
      add('group-rename','改名');
      add('group-move','移动到分组…');
      addDivider();
      add('group-delete','删除分组',{danger:true});
    }else{
      add('space-import','导入 SVG 到此处');
      add('space-new-group','在此新建分组');
    }
    menu.hidden=false;menu.style.left='0px';menu.style.top='0px';
    requestAnimationFrame(()=>{
      const rect=menu.getBoundingClientRect();
      const left=Math.max(8,Math.min(event.clientX,window.innerWidth-rect.width-8));
      const top=Math.max(8,Math.min(event.clientY,window.innerHeight-rect.height-8));
      menu.style.left=left+'px';menu.style.top=top+'px';
    });
  }
  function renderTimelineEffectLibrary(){
    const popup=q('tl-effect-library');if(!popup||popup.hidden)return;
    hideTlEffectContextMenu();
    const catalog=timelineEffectCatalog(),assets=timelineEffectAssets(),rawQuery=q('tl-effect-search').value.trim(),tokens=searchTokens(rawQuery),query=Boolean(tokens.length);
    const items=tlEffectCatalogItems(assets),byId=new Map(assets.map(asset=>[asset.id,asset]));
    const selectedAssetId=tlEffectLibraryMode==='replace'?(selectedTimelineEffect()?.assetId||''):tlEffectLibraryMode==='pose-replace'?(selectedEffect()?.assetId||''):'';
    if(tlEffectFolderId&&!catalog.groups.some(group=>group.id===tlEffectFolderId))tlEffectFolderId=null;
    const bc=q('tl-effect-breadcrumb');
    if(bc){
      if(query){
        bc.innerHTML=`<button type="button" class="sf-bc-item" data-tl-effect-folder="">全部素材</button><span class="sf-bc-sep" aria-hidden="true">/</span><span class="sf-bc-current">搜索“${esc(rawQuery)}”</span>`;
      }else{
        const ancestors=tlEffectGroupAncestors(tlEffectFolderId);
        const parts=[`<button type="button" class="sf-bc-item${!ancestors.length?' sf-current':''}" data-tl-effect-folder="">全部素材</button>`];
        ancestors.forEach((grp,idx)=>{
          parts.push('<span class="sf-bc-sep" aria-hidden="true">/</span>');
          const isLast=idx===ancestors.length-1;
          parts.push(`<button type="button" class="sf-bc-item${isLast?' sf-current':''}" data-tl-effect-folder="${esc(grp.id)}">${esc(grp.name)}</button>`);
        });
        if(ancestors.length){
          const upId=ancestors.length>=2?ancestors[ancestors.length-2].id:'';
          parts.unshift(`<button type="button" class="sf-bc-back" data-tl-effect-folder="${esc(upId)}" title="返回上一级">← 上一级</button>`);
        }
        bc.innerHTML=parts.join('');
      }
    }
    const gallery=q('tl-effect-library-tree');
    disconnectTlEffectThumbObserver();
    gallery.replaceChildren();
    let folders=[],shownItems=[];
    if(query){
      folders=catalog.groups.filter(group=>matchesSearchTokens(tlEffectGroupPathName(group.id),tokens));
      shownItems=items.filter(item=>matchesSearchTokens(tlEffectAssetPathName(item.assetId),tokens));
    }else{
      folders=catalog.groups.filter(group=>tlEffectGroupParent(group)===tlEffectFolderId);
      const validGroupIds=new Set(catalog.groups.map(group=>group.id));
      shownItems=items.filter(item=>{
        const groupId=item.groupId&&validGroupIds.has(item.groupId)?item.groupId:null;
        return groupId===tlEffectFolderId;
      });
    }
    const pendingThumbs=new Map();
    const hydrateThumb=box=>{
      const asset=pendingThumbs.get(box);if(!asset)return;
      pendingThumbs.delete(box);
      box.removeAttribute('data-sf-thumb-pending');
      const ph=box.querySelector('.sf-pose-thumb-placeholder');
      const svgNode=getCachedTimelineEffectThumbSvg(asset);
      if(ph)ph.replaceWith(svgNode);else box.prepend(svgNode);
    };
    const ObserverCtor=typeof IntersectionObserver==='function'?IntersectionObserver:null;
    if(ObserverCtor){
      tlEffectThumbObserver=new ObserverCtor(entries=>{
        for(const entry of entries){
          if(!entry.isIntersecting)continue;
          tlEffectThumbObserver?.unobserve(entry.target);
          hydrateThumb(entry.target);
        }
      },{root:gallery,rootMargin:'220px 0px'});
    }
    const attachLazyEffectThumb=(container,asset)=>{
      if(tlEffectThumbObserver){
        container.setAttribute('data-sf-thumb-pending','true');
        const ph=document.createElement('div');
        ph.className='sf-pose-thumb-placeholder';
        ph.setAttribute('aria-hidden','true');
        container.append(ph);
        pendingThumbs.set(container,asset);
        tlEffectThumbObserver.observe(container);
      }else{
        container.append(getCachedTimelineEffectThumbSvg(asset));
      }
    };
    if(folders.length){
      const grid=document.createElement('div');
      grid.className='sf-pose-folder-grid sf-tl-effect-folder-grid';
      for(const grp of folders){
        const descAssets=tlEffectGroupDescendantAssets(grp.id,items,byId);
        const childFolders=catalog.groups.filter(other=>tlEffectGroupParent(other)===grp.id).length;
        const hasSelected=Boolean(selectedAssetId&&descAssets.some(asset=>asset.id===selectedAssetId));
        const btn=document.createElement('button');
        btn.type='button';
        btn.className='sf-pose-folder-card sf-tl-effect-folder-card'+(hasSelected?' sf-has-selected':'');
        btn.dataset.tlEffectFolder=grp.id;
        btn.dataset.tlEffectGroupRow=grp.id;
        btn.draggable=!query;
        btn.title=tlEffectGroupPathName(grp.id)+' · 左键进入，右键管理，可拖入素材或子分组';
        const previewBox=document.createElement('div');
        previewBox.className='sf-pose-folder-preview sf-tl-effect-folder-preview';
        if(descAssets.length){
          const mosaic=document.createElement('div');
          mosaic.className='sf-tl-effect-mosaic';
          for(let i=0;i<4;i++){
            const cell=document.createElement('div');
            cell.className='sf-tl-effect-mosaic-cell'+(descAssets[i]?'':' sf-empty-slot');
            if(descAssets[i])attachLazyEffectThumb(cell,descAssets[i]);
            mosaic.append(cell);
          }
          previewBox.append(mosaic);
        }else{
          previewBox.innerHTML='<span class="sf-pose-folder-empty-icon" aria-hidden="true">📁</span>';
        }
        const badge=document.createElement('span');
        badge.className='sf-pose-folder-count';
        badge.textContent=descAssets.length+(childFolders?` · ${childFolders}组`:'');
        previewBox.append(badge);
        const meta=document.createElement('div');
        meta.className='sf-pose-folder-meta';
        const parentPath=query&&tlEffectGroupParent(grp)?tlEffectGroupPathName(tlEffectGroupParent(grp)):'';
        meta.innerHTML=`<span class="sf-pose-folder-icon" aria-hidden="true">📁</span><span class="sf-tl-effect-folder-text"><span class="sf-pose-folder-name">${esc(grp.name)}</span>${parentPath?`<small class="sf-pose-card-path">${esc(parentPath)}</small>`:''}</span>`;
        btn.append(previewBox,meta);
        grid.append(btn);
      }
      gallery.append(grid);
    }
    if(shownItems.length){
      const grid=document.createElement('div');
      grid.className='sf-pose-card-grid sf-tl-effect-card-grid';
      for(const item of shownItems){
        const asset=byId.get(item.assetId);if(!asset)continue;
        const selected=Boolean(selectedAssetId&&asset.id===selectedAssetId);
        const btn=document.createElement('button');
        btn.type='button';
        btn.className='sf-pose-card sf-tl-effect-card'+(selected?' sf-selected':'');
        btn.dataset.tlEffectUse=asset.id;
        btn.dataset.tlEffectAssetRow=asset.id;
        btn.draggable=!query;
        btn.setAttribute('role','option');
        btn.setAttribute('aria-selected',String(selected));
        const actionHint=tlEffectLibraryMode==='replace'||tlEffectLibraryMode==='pose-replace'?'更换为此素材':tlEffectLibraryMode==='pose-add'?'添加到当前姿势':'添加到时间轴';
        btn.title=tlEffectAssetPathName(asset.id)+' · 左键'+actionHint+'，右键改名／移动／删除';
        const thumb=document.createElement('div');
        thumb.className='sf-pose-card-thumb sf-tl-effect-card-thumb';
        attachLazyEffectThumb(thumb,asset);
        if(selected){
          const tag=document.createElement('span');
          tag.className='sf-pose-card-active-tag';
          tag.textContent='当前';
          thumb.append(tag);
        }
        const caption=document.createElement('div');
        caption.className='sf-pose-card-caption';
        const parentName=query&&item.groupId?tlEffectGroupPathName(item.groupId):'';
        caption.innerHTML=`<span class="sf-pose-card-name">${esc(asset.name)}</span>${parentName?`<small class="sf-pose-card-path">${esc(parentName)}</small>`:''}`;
        btn.append(thumb,caption);
        grid.append(btn);
      }
      gallery.append(grid);
    }
    if(!folders.length&&!shownItems.length){
      const empty=document.createElement('p');
      empty.className='sf-empty sf-pose-gallery-empty';
      empty.textContent=query?'没有匹配的特效素材或分组':(tlEffectFolderId?'该分组下暂无素材或子分组，可点击上方“导入 SVG”或“新建分组”':'暂无特效素材，点击上方“导入 SVG”');
      gallery.append(empty);
    }
  }
  function setTimelineCursor(u=timelineU()){
    const tl=state.lib.timeline,cursor=q('timeline-track').querySelector('.sf-timeline-cursor');
    if(!cursor||!tl?.timeBasis)return;
    const pct=`${C.clamp(Number(u)||0,0,tl.timeBasis)/tl.timeBasis*100}%`;
    cursor.style.left=pct;
    const headerCursor=q('tl-effect-axis').querySelector('.sf-tl-effect-header-cursor');
    if(headerCursor)headerCursor.style.left=pct;
    const effectCursor=q('tl-effect-axis').querySelector('.sf-tl-effect-cursor');
    if(effectCursor)effectCursor.style.left=pct;
  }
  let timelineContext=null;
  function hideTimelineContextMenu(){const menu=q('timeline-context-menu');if(!menu)return;menu.hidden=true;menu.replaceChildren();timelineContext=null;}
  function timelineUFromPointer(event){
    const segments=q('timeline-track').querySelector('.sf-timeline-segments'),rect=segments?.getBoundingClientRect();
    if(!rect?.width)return timelineU();
    return Math.round(C.clamp((event.clientX-rect.left)/rect.width,0,1)*state.lib.timeline.timeBasis);
  }
  function timelineFrameFromPointer(event){
    const row=q('timeline-track').querySelector('.sf-timeline-keyframe-row'),rect=row?.getBoundingClientRect();
    if(!rect?.width||event.clientY<rect.top-10||event.clientY>rect.bottom+10)return null;
    const tl=state.lib.timeline,tolerance=Math.max(18,Math.min(30,rect.width*.02));let nearest=null,distance=Infinity;
    for(const frame of tl.frames){const x=rect.left+frame.u/tl.timeBasis*rect.width,d=Math.abs(event.clientX-x);if(d<distance){nearest=frame;distance=d;}}
    return distance<=tolerance?nearest:null;
  }
  function setTimelineTimeFromPointer(event){
    const tl=state.lib.timeline,u=timelineUFromPointer(event);
    if(state.timeDirty){try{history();record();}catch(_){}}
    state.time=C.clamp(u/tl.timeBasis*tl.duration,0,tl.duration);
    applySampledPose(sampleTimeline(state.time));state.timeDirty=false;clearFramePosePreview();setTimelineCursor(u);if(state.viewMode==='timeline')drawTimelinePreview();else draw();syncInputs();syncStatus();
  }
  function showTimelineContextMenu(event,context){
    const menu=q('timeline-context-menu');if(!menu)return;
    timelineContext=context;menu.replaceChildren();
    const add=(action,label,disabled=false)=>{const button=document.createElement('button');button.type='button';button.dataset.contextAction=action;button.setAttribute('role','menuitem');button.textContent=label;button.disabled=disabled;menu.append(button);};
    if(context.kind==='effect-frame'){
      add('effect-seek','定位到此特效关键帧');
      add('effect-delete','删除此特效关键帧',context.endpoint);
    }else if(context.kind==='effect-empty'){
      add('effect-create','在 '+Math.round(context.u/state.lib.timeline.timeBasis*100)+'% 新建特效关键帧');
    }else if(context.kind==='frame'){
      add('seek','定位到此关键帧');
      const frame=state.lib.timeline.frames.find(item=>item.u===context.u);
      add('delete',frame?.systemKey?'受击系统帧不可删除':'删除当前帧',state.lib.timeline.frames.length<=1||context.u===0||Boolean(frame?.systemKey));
    }else add('create','在 '+Math.round(context.u/state.lib.timeline.timeBasis*100)+'% 新建关键帧');
    menu.hidden=false;menu.style.left='0px';menu.style.top='0px';
    requestAnimationFrame(()=>{const rect=menu.getBoundingClientRect(),left=Math.max(8,Math.min(event.clientX,window.innerWidth-rect.width-8)),top=Math.max(8,Math.min(event.clientY,window.innerHeight-rect.height-8));menu.style.left=left+'px';menu.style.top=top+'px';});
  }
  function latestBoundEffectStartForFrame(frame){
    const ids=new Set((state.lib.timeline.markers||[]).filter(marker=>marker.kind==='impact'&&marker.frameId===frame?.id).map(marker=>marker.id));
    return Math.min(C.TIMELINE_BASIS,...timelineEffects().filter(clip=>clip.condition?.outcome!=='always'&&ids.has(clip.condition?.markerId)).map(clip=>clip.frames[0].u));
  }
  function deleteFrameAt(u){
    const tl=state.lib.timeline,frame=tl.frames.find(item=>item.u===u);if(tl.frames.length<=1||!frame||frame.u===0)return;
    if(frame.systemKey)return notice('受击系统帧不能删除，只能修改该帧姿势',true);
    const linked=tl.markers.filter(marker=>marker.kind==='impact'&&marker.frameId===frame.id&&timelineEffects().some(clip=>clip.condition?.outcome!=='always'&&clip.condition?.markerId===marker.id));if(linked.length)return notice('此关键帧的攻击点被结果特效引用，请先改绑或设为始终播放',true);
    history();C.ensureTimelineFrameIds(tl);
    const oldFreeMarkers=tl.markers.filter(marker=>marker.kind==='impact'&&marker.frameId===frame.id&&marker.payload?.attackPointOriginalFree===true).map(marker=>{
      const restored=C.copy(marker),payload={...restored.payload};
      restored.u=payload.attackPointOriginalU;delete restored.frameId;delete payload.point;delete payload.attackPointOriginalFree;delete payload.attackPointOriginalU;restored.payload=payload;
      return restored;
    });
    state.lib.timeline=C.removeTimelineFrame(tl,frame.id);
    state.lib.timeline.markers.push(...oldFreeMarkers);state.lib.timeline.markers.sort((a,b)=>a.u-b.u);
    invalidateTimelineSample();state.time=C.clamp(u/tl.timeBasis*tl.duration,0,tl.duration);applySampledPose(sampleTimeline(state.time));state.timeDirty=false;clearFramePosePreview();changed('关键帧已删除');
  }
  function createFrameAt(u){
    const tl=state.lib.timeline,phase=Math.round(C.clamp(u,0,tl.timeBasis));if(exactFrameAt(phase))return seekU(phase);
    history();ensureFrameAt(phase);state.time=phase/tl.timeBasis*tl.duration;applySampledPose(sampleTimeline(state.time));state.timeDirty=false;clearFramePosePreview();changed('已在 '+Math.round(phase/tl.timeBasis*100)+'% 新建关键帧');
  }
  function syncReferencePosePicker(){
    const poses=state.lib.nodes.filter(n=>n.type==='pose'),referenceId=state.lib.editor.referencePoseId,isPose=state.lib.editor.referenceSource==='pose';
    const toggle=q('reference-pose-toggle');if(!toggle)return;
    const node=poseNodeFor(referenceId),label=node?.name||(poses.length?'选择参考姿势':'暂无已保存姿势'),path=node?C.pathName(state.lib,node.id):label;
    toggle.hidden=!isPose;
    toggle.disabled=!poses.length||state.blocked||Boolean(state.turn);
    q('reference-pose-label').textContent=label;
    toggle.title=isPose&&node?path+' · 保留原动作和朝向，脚底对齐当前地面 · 点击打开画廊更换':'';
    toggle.setAttribute('aria-label','选择参考姿势：'+path);
    if((toggle.hidden||toggle.disabled)&&!q('frame-pose-picker').hidden&&framePosePickerMode==='reference')setFramePosePickerOpen(false);
  }
  function renderReferences(){const poses=state.lib.nodes.filter(n=>n.type==='pose'),select=q('reference-pose');
    select.innerHTML=poses.length?poses.map(n=>`<option value="${esc(n.id)}">${esc(C.pathName(state.lib,n.id))}</option>`).join(''):'<option value="">暂无已保存姿势</option>';
    const option=q('reference-source').querySelector('[value="pose"]');option.disabled=!poses.length;option.textContent=poses.length?'已保存姿势':'已保存姿势（暂无）';
    syncReferencePosePicker();
    if(!q('frame-pose-picker').hidden&&framePosePickerMode==='reference')renderFramePoseTree();
  }
  function syncFramePosePicker(id){
    const node=poseNodeFor(id),label=node?.name||'当前草稿姿势',path=node?C.pathName(state.lib,node.id):label,toggle=q('frame-pose-picker-toggle');
    q('frame-pose-picker-label').textContent=label;toggle.title=path;toggle.setAttribute('aria-label','选择当前关键帧姿势：'+path);
    toggle.disabled=state.playing||!exactFrameAt();
    if(toggle.disabled&&!q('frame-pose-picker').hidden&&framePosePickerMode==='keyframe')setFramePosePickerOpen(false);
  }
  function framePoseFolderAncestors(folderId){
    const chain=[],seen=new Set();let cur=folderId||null;
    while(cur&&!seen.has(cur)){seen.add(cur);const node=state.lib.nodes.find(item=>item.id===cur&&item.type==='group');if(!node)break;chain.unshift(node);cur=node.parentId||null;}
    return chain;
  }
  function folderDescendantPoses(lib,groupId){
    const out=[],stack=[groupId],seen=new Set();
    while(stack.length){
      const id=stack.shift();if(seen.has(id))continue;seen.add(id);
      for(const node of lib.nodes){
        if(node.parentId!==id)continue;
        if(node.type==='pose')out.push(node);
        else if(node.type==='group')stack.push(node.id);
      }
    }
    return out;
  }
  const poseThumbCache=new Map();
  const POSE_THUMB_CACHE_LIMIT=800;
  let poseThumbObserver=null;
  function disconnectPoseThumbObserver(){if(poseThumbObserver){poseThumbObserver.disconnect();poseThumbObserver=null;}}
  function visibleRigPoints(pose,visibility){
    const rig=C.rig(pose),pts=[];
    if(visibility?.head!==false&&rig.head)pts.push(rig.head);
    if(visibility?.torso!==false){if(rig.hip)pts.push(rig.hip);if(rig.neck)pts.push(rig.neck);}
    for(const bone of C.boneKeys){
      if(visibility?.[bone]===false)continue;
      const def=C.defs[bone];
      if(rig[def.a])pts.push(rig[def.a]);
      if(rig[def.b])pts.push(rig[def.b]);
    }
    return pts.length?pts:Object.values(rig);
  }
  function poseThumbSignature(snapshot,small){
    const atts=(snapshot?.attachments||[]).filter(item=>item.visible!==false).map(att=>[att.assetId,state.assets[att.assetId]?.sha256||'',att.depthLayer||'',att.zIndex||0,att.binding?.mode||'',att.binding?.socketId||'',att.transform?.x||0,att.transform?.y||0,att.transform?.rotation||0,att.transform?.scaleX||1,att.transform?.scaleY||1,att.flipX?1:0,att.flipY?1:0,att.pivot?.x??'',att.pivot?.y??'',att.opacity??1,att.gradient||null]);
    return JSON.stringify([small?1:0,snapshot?.pose||null,snapshot?.visibility||null,atts]);
  }
  function renderPoseThumbnailSvg(snapshot,thumbId,small=false){
    const pose=snapshot?.pose||C.base,visibility=snapshot?.visibility||C.defaultVisibility(),attachments=(snapshot?.attachments||[]).filter(item=>item.visible!==false);
    const pts=visibleRigPoints(pose,visibility);
    let minX=Math.min(...pts.map(p=>p.x))-24,maxX=Math.max(...pts.map(p=>p.x))+24,minY=Math.min(...pts.map(p=>p.y))-32,maxY=Math.max(...pts.map(p=>p.y))+14;
    for(const att of attachments){
      const w=weaponWorld(att,pose);if(!w)continue;
      const asset=state.assets[att.assetId],box=asset?.viewBox||[0,0,80,80];
      const halfW=box[2]*Math.abs(w.scaleX||1)*.52,halfH=box[3]*Math.abs(w.scaleY||1)*.52;
      minX=Math.min(minX,w.x-halfW);maxX=Math.max(maxX,w.x+halfW);minY=Math.min(minY,w.y-halfH);maxY=Math.max(maxY,w.y+halfH);
    }
    const W=small?112:156,H=small?86:124,pad=small?7:10;
    const spanX=Math.max(60,maxX-minX),spanY=Math.max(60,maxY-minY);
    const scale=Math.min((W-pad*2)/spanX,(H-pad*2)/spanY),cx=(minX+maxX)/2,cy=(minY+maxY)/2;
    const map=pt=>({x:W/2+(pt.x-cx)*scale,y:H/2+(pt.y-cy)*scale});
    const thumbSvg=el('svg',{viewBox:`0 0 ${W} ${H}`,class:'sf-pose-thumb-svg','aria-hidden':'true'});
    const footY=map({x:cx,y:C.footBottom(pose,visibility)}).y;
    if(footY>6&&footY<H-4)thumbSvg.append(el('line',{x1:10,y1:footY,x2:W-10,y2:footY,class:'sf-pose-thumb-ground'}));
    if(typeof C.renderSilhouetteSvg==='function'){
      const slotNodes=typeof C.groupAttachmentNodesByDepthSlot==='function'
        ? C.groupAttachmentNodesByDepthSlot(pose,attachments,att=>att,att=>weaponSvgNode(att,weaponWorld(att,pose),map,scale))
        : null;
      if(slotNodes){
        C.renderSilhouetteSvg(el,{pose,visibility,map,scale,facing:1,idPrefix:`sf-thumb-${thumbId}`,inkColor:'#ffe14b',lineColor:'rgba(22,16,6,0.82)',boneClass:'sf-pose-thumb-bone',headClass:'sf-pose-thumb-head',slotNodes}).forEach(n=>thumbSvg.append(n));
      }else{
        const sortedAtts=attachments.slice().sort((a,b)=>(a.zIndex||0)-(b.zIndex||0));
        for(const att of sortedAtts)if((att.zIndex||0)<0)thumbSvg.append(weaponSvgNode(att,weaponWorld(att,pose),map,scale));
        C.renderSilhouetteSvg(el,{pose,visibility,map,scale,facing:1,idPrefix:`sf-thumb-${thumbId}`,inkColor:'#ffe14b',lineColor:'rgba(22,16,6,0.82)',boneClass:'sf-pose-thumb-bone',headClass:'sf-pose-thumb-head'}).forEach(n=>thumbSvg.append(n));
        for(const att of sortedAtts)if((att.zIndex||0)>=0)thumbSvg.append(weaponSvgNode(att,weaponWorld(att,pose),map,scale));
      }
    }
    return thumbSvg;
  }
  function getCachedPoseThumbSvg(snapshot,thumbId,small=false){
    const key=poseThumbSignature(snapshot,small);
    let cached=poseThumbCache.get(key);
    if(!cached){
      cached=renderPoseThumbnailSvg(snapshot,thumbId,small);
      if(poseThumbCache.size>=POSE_THUMB_CACHE_LIMIT){
        const oldest=poseThumbCache.keys().next().value;
        if(oldest!==undefined)poseThumbCache.delete(oldest);
      }
      poseThumbCache.set(key,cached);
    }
    const clone=cached.cloneNode(true);
    isolateSvgIds(clone);
    return clone;
  }
  function renderFramePoseTree(){
    const popup=q('frame-pose-picker');if(popup.hidden)return;
    const isRef=framePosePickerMode==='reference';
    const lib=state.lib,query=q('frame-pose-search').value.trim().toLowerCase(),selectedId=isRef?(state.lib.editor.referencePoseId||''):q('frame-pose').value;
    if(framePoseFolderId&&!lib.nodes.some(n=>n.id===framePoseFolderId&&n.type==='group'))framePoseFolderId=null;
    const draftBtn=q('frame-pose-draft');
    if(draftBtn){
      draftBtn.hidden=isRef;
      if(!isRef)draftBtn.classList.toggle('sf-active',!selectedId);
    }
    const bc=q('frame-pose-breadcrumb');
    if(bc){
      if(query){
        bc.innerHTML=`<button type="button" class="sf-bc-item" data-frame-pose-folder="">全部姿势</button><span class="sf-bc-sep" aria-hidden="true">/</span><span class="sf-bc-current">搜索“${esc(q('frame-pose-search').value.trim())}”</span>`;
      }else{
        const ancestors=framePoseFolderAncestors(framePoseFolderId);
        const parts=[`<button type="button" class="sf-bc-item${!ancestors.length?' sf-current':''}" data-frame-pose-folder="">全部姿势</button>`];
        ancestors.forEach((grp,idx)=>{
          parts.push('<span class="sf-bc-sep" aria-hidden="true">/</span>');
          const isLast=idx===ancestors.length-1;
          parts.push(`<button type="button" class="sf-bc-item${isLast?' sf-current':''}" data-frame-pose-folder="${esc(grp.id)}">${esc(grp.name)}</button>`);
        });
        if(ancestors.length){
          const upId=ancestors.length>=2?ancestors[ancestors.length-2].id:'';
          parts.unshift(`<button type="button" class="sf-bc-back" data-frame-pose-folder="${esc(upId)}" title="返回上一级">← 上一级</button>`);
        }
        bc.innerHTML=parts.join('');
      }
    }
    const gallery=q('frame-pose-tree');
    disconnectPoseThumbObserver();
    gallery.replaceChildren();
    let folders=[],poses=[];
    const tokens=searchTokens(query);
    if(tokens.length){
      folders=lib.nodes.filter(n=>n.type==='group'&&matchesSearchTokens(C.pathName(lib,n.id),tokens));
      poses=lib.nodes.filter(n=>n.type==='pose'&&matchesSearchTokens(C.pathName(lib,n.id),tokens));
    }else{
      folders=lib.nodes.filter(n=>n.type==='group'&&(n.parentId||null)===framePoseFolderId);
      poses=lib.nodes.filter(n=>n.type==='pose'&&(n.parentId||null)===framePoseFolderId);
    }
    let serial=0;
    const pendingPoseThumbs=new Map();
    const hydratePoseThumb=box=>{
      const info=pendingPoseThumbs.get(box);if(!info)return;
      pendingPoseThumbs.delete(box);
      box.removeAttribute('data-sf-thumb-pending');
      const ph=box.querySelector('.sf-pose-thumb-placeholder');
      const svgNode=getCachedPoseThumbSvg(info.snapshot,++serial,info.small);
      if(ph)ph.replaceWith(svgNode);else box.prepend(svgNode);
    };
    const ObserverCtor=typeof IntersectionObserver==='function'?IntersectionObserver:null;
    if(ObserverCtor){
      poseThumbObserver=new ObserverCtor(entries=>{
        for(const entry of entries){
          if(!entry.isIntersecting)continue;
          poseThumbObserver?.unobserve(entry.target);
          hydratePoseThumb(entry.target);
        }
      },{root:gallery,rootMargin:'220px 0px'});
    }
    let eagerCount=0;
    const attachLazyThumb=(container,snapshot,small)=>{
      if(poseThumbObserver&&eagerCount>=12){
        container.setAttribute('data-sf-thumb-pending','true');
        const ph=document.createElement('div');
        ph.className='sf-pose-thumb-placeholder';
        ph.setAttribute('aria-hidden','true');
        container.append(ph);
        pendingPoseThumbs.set(container,{snapshot,small});
        poseThumbObserver.observe(container);
      }else{
        eagerCount+=1;
        container.append(getCachedPoseThumbSvg(snapshot,++serial,small));
      }
    };
    if(folders.length){
      const grid=document.createElement('div');
      grid.className='sf-pose-folder-grid';
      for(const grp of folders){
        const descPoses=folderDescendantPoses(lib,grp.id);
        const childFolders=lib.nodes.filter(n=>n.type==='group'&&n.parentId===grp.id).length;
        const hasSelected=Boolean(selectedId&&descPoses.some(p=>p.id===selectedId));
        const btn=document.createElement('button');
        btn.type='button';
        btn.className='sf-pose-folder-card'+(hasSelected?' sf-has-selected':'');
        btn.dataset.framePoseFolder=grp.id;
        btn.title=C.pathName(lib,grp.id);
        const previewBox=document.createElement('div');
        previewBox.className='sf-pose-folder-preview';
        if(descPoses[0]?.snapshot){
          attachLazyThumb(previewBox,descPoses[0].snapshot,true);
        }else{
          previewBox.innerHTML='<span class="sf-pose-folder-empty-icon" aria-hidden="true">📁</span>';
        }
        const badge=document.createElement('span');
        badge.className='sf-pose-folder-count';
        badge.textContent=descPoses.length+(childFolders?` · ${childFolders}组`:'');
        previewBox.append(badge);
        const meta=document.createElement('div');
        meta.className='sf-pose-folder-meta';
        meta.innerHTML=`<span class="sf-pose-folder-icon" aria-hidden="true">📁</span><span class="sf-pose-folder-name">${esc(grp.name)}</span>`;
        btn.append(previewBox,meta);
        grid.append(btn);
      }
      gallery.append(grid);
    }
    if(poses.length){
      const grid=document.createElement('div');
      grid.className='sf-pose-card-grid';
      for(const node of poses){
        const selected=node.id===selectedId;
        const btn=document.createElement('button');
        btn.type='button';
        btn.className='sf-pose-card'+(selected?' sf-selected':'')+(C.effectiveVisible(lib,node.id)?'':' sf-muted');
        btn.dataset.framePoseSelect=node.id;
        btn.setAttribute('role','option');
        btn.setAttribute('aria-selected',String(selected));
        btn.title=C.pathName(lib,node.id);
        const thumb=document.createElement('div');
        thumb.className='sf-pose-card-thumb';
        attachLazyThumb(thumb,node.snapshot,false);
        if(selected){
          const tag=document.createElement('span');
          tag.className='sf-pose-card-active-tag';
          tag.textContent='当前';
          thumb.append(tag);
        }
        const caption=document.createElement('div');
        caption.className='sf-pose-card-caption';
        const parentName=query&&node.parentId?(lib.nodes.find(n=>n.id===node.parentId)?.name||''):'';
        caption.innerHTML=`<span class="sf-pose-card-name">${esc(node.name)}</span>${parentName?`<small class="sf-pose-card-path">${esc(parentName)}</small>`:''}`;
        btn.append(thumb,caption);
        grid.append(btn);
      }
      gallery.append(grid);
    }
    if(!folders.length&&!poses.length){
      const empty=document.createElement('p');
      empty.className='sf-empty sf-pose-gallery-empty';
      empty.textContent=query?'没有匹配的姿势或文件夹':'该文件夹下暂无保存的姿势';
      gallery.append(empty);
    }
  }
  function renderFramePoses(){const select=q('frame-pose'),poses=state.lib.nodes.filter(node=>node.type==='pose'),exact=exactFrameAt(),currentId=state.framePosePreviewActive&&exact?state.framePosePreviewId:(exact?.poseId||'');
    select.innerHTML='<option value="">当前草稿姿势</option>'+poses.map(node=>`<option value="${esc(node.id)}">${esc(C.pathName(state.lib,node.id))}</option>`).join('');
    select.value=poses.some(node=>node.id===currentId)?currentId:'';select.disabled=state.playing||!exact;
    select.title=select.selectedOptions[0]?.textContent||'';syncFramePosePicker(select.value);if(!q('frame-pose-picker').hidden)renderFramePoseTree();
  }
  function setFramePosePickerOpen(open,restoreFocus=false,mode='keyframe'){
    const popup=q('frame-pose-picker'),toggle=q('frame-pose-picker-toggle'),refToggle=q('reference-pose-toggle');
    const nextMode=mode==='reference'?'reference':'keyframe',prevMode=framePosePickerMode;
    if(open){
      if(nextMode==='reference'&&(state.viewMode!=='skeleton'||!refToggle||refToggle.hidden||refToggle.disabled))return;
      if(nextMode==='keyframe'&&(toggle.disabled||state.viewMode!=='timeline'))return;
      framePosePickerMode=nextMode;
      const title=q('frame-pose-title');
      if(title)title.textContent=nextMode==='reference'?'选择参考姿势':'选择骨骼姿势';
      popup.setAttribute('aria-label',nextMode==='reference'?'选择参考姿势':'选择当前关键帧姿势');
    }else{
      framePosePickerMode='keyframe';
    }
    popup.hidden=!open;
    toggle.setAttribute('aria-expanded',String(open&&framePosePickerMode==='keyframe'));
    if(refToggle)refToggle.setAttribute('aria-expanded',String(open&&framePosePickerMode==='reference'));
    if(open){
      const curId=framePosePickerMode==='reference'?state.lib.editor.referencePoseId:q('frame-pose').value;
      const curNode=poseNodeFor(curId);
      framePoseFolderId=curNode?.parentId||null;
      q('frame-pose-search').value='';
      renderFramePoseTree();
      requestAnimationFrame(()=>q('frame-pose-search').focus());
    }else{
      disconnectPoseThumbObserver();
      q('frame-pose-search').value='';
      if(restoreFocus)(prevMode==='reference'&&refToggle&&!refToggle.hidden&&!refToggle.disabled?refToggle:toggle).focus();
    }
  }
  function activeTimelineAction(){return state.lib.timelineActions?.find(action=>action.id===state.timelineActionId)||null;}
  function sameTimelineValue(left,right){
    if(left===right)return true;
    if(!left||!right||typeof left!=='object'||typeof right!=='object')return false;
    if(Array.isArray(left)||Array.isArray(right))return Array.isArray(left)&&Array.isArray(right)&&left.length===right.length&&left.every((value,index)=>sameTimelineValue(value,right[index]));
    const keys=Object.keys(left);
    return keys.length===Object.keys(right).length&&keys.every(key=>Object.prototype.hasOwnProperty.call(right,key)&&sameTimelineValue(left[key],right[key]));
  }
  function timelineForDirtyCheck(tl){
    const normalized=C.upgradeTimeline(tl);
    if(!normalized||typeof normalized!=='object')return normalized;
    // Return a shallow copy — NEVER mutate `normalized` because `upgradeTimeline`
    // returns already-normalized timelines by reference!
    return {...normalized,previewContext:{anchorMode:normalized.previewContext?.anchorMode||'melee'}};
  }
  function previewPreviousEnabled(tl=state.lib.timeline){
    if(typeof state.previewPreviousKeyframe==='boolean')return state.previewPreviousKeyframe;
    return C.normalizePreviewContext(tl?.previewContext).guides.previousKeyframe===true;
  }
  function timelineActionDirty(){
    const action=activeTimelineAction();
    // Normalizing a saved copy can reorder marker fields such as frameId.
    // Compare the data values so a saved attack point does not stay "dirty".
    return state.timeDirty||!action||!sameTimelineValue(timelineForDirtyCheck(action.timeline),timelineForDirtyCheck(state.lib.timeline));
  }
  function timelineGroup(id){return (state.lib.timelineGroups||[]).find(group=>group.id===id)||null;}
  function timelineActionPath(action){const group=timelineGroup(action?.parentId);return (group?group.name+' / ':'')+(action?.name||'当前动作');}
  function timelineGroupNameUsed(name,exceptId=null){return (state.lib.timelineGroups||[]).some(group=>group.id!==exceptId&&group.name.trim().toLocaleLowerCase()===name.toLocaleLowerCase());}
  function nextTimelineGroupName(){let name='新分组',index=2;while(timelineGroupNameUsed(name))name='新分组 '+index++;return name;}
  function actionMatchesFilter(action,filter=state.actionFilter){
    if(!filter||filter==='all')return true;
    if(filter==='stance')return action.category==='stance';
    if(filter==='reaction')return ['hit','dodge','parry','downed','dead','controlled','reaction'].includes(action.category);
    if(['startup','strike','recovery','full'].includes(filter))return action.category==='active'&&activeRoleValue(action)===filter;
    return true;
  }
  function isActionCategoryGroupExpanded(categoryKey,group){
    const key=`${categoryKey}:${group.id}`;
    return state.actionCategoryGroupExpanded.has(key)?state.actionCategoryGroupExpanded.get(key):Boolean(group.expanded);
  }
  function renderActionTree(){
    const tree=q('action-tree'),prevScrollTop=tree?tree.scrollTop:0,rawQuery=q('action-search').value.trim(),tokens=searchTokens(rawQuery),filter=state.actionFilter||'all',groups=state.lib.timelineGroups||[],actions=state.lib.timelineActions||[],activeId=state.timelineActionId||state.lib.activeTimelineId;
    if(q('action-sidebar-count'))q('action-sidebar-count').textContent=String(actions.length);
    if(q('action-role-filters'))q('action-role-filters').querySelectorAll('[data-action-filter]').forEach(btn=>{
      const on=btn.dataset.actionFilter===filter;btn.classList.toggle('sf-active',on);btn.setAttribute('aria-pressed',String(on));
    });
    const selectedAction=actions.find(action=>action.id===activeId),emptyGroupCategory=validActionCategory(selectedAction?.category)?selectedAction.category:selectedAction?.category==='reaction'?'reaction':null;
    const emptyGroups=groups.filter(group=>!actions.some(action=>action.parentId===group.id));
    const searching=Boolean(tokens.length),filtering=Boolean(searching||filter!=='all');
    const matches=action=>actionMatchesFilter(action,filter)&&matchesSearchTokens(`${action.name} ${timelineGroup(action.parentId)?.name||''} ${actionSystemLabel(action)} ${actionCategoryLabel(action.category)} ${actionWeaponTagsText(action)}`,tokens);
    const roleClass=action=>action.category==='active'?` sf-role-${activeRoleValue(action)}`:'';
    const actionRow=(action,depth)=>{
      const dur=Math.round(action.timeline?.duration||0);
      return `<div class="sf-tree-row sf-tree-pose sf-action-row${depth?' sf-nested':''}${action.id===activeId?' sf-selected':''}" role="treeitem" aria-selected="${action.id===activeId}" aria-level="${depth+1}" data-action-row="${esc(action.id)}" data-category="${validActionCategory(action.category)?action.category:action.category==='reaction'?'reaction':'unclassified'}" style="--sf-depth:${depth}" title="${esc(actionSystemLabel(action)+' / '+timelineActionPath(action)+(dur?` (${dur}ms)`:''))}"><button type="button" class="sf-node-label sf-action-tree-main" data-action-select="${esc(action.id)}"><span class="sf-node-name">${esc(action.name)}</span><small class="sf-action-category-badge${roleClass(action)}${validActionCategory(action.category)?'':action.category==='reaction'?' sf-legacy-reaction':' sf-unclassified'}">${esc(actionSystemLabel(action))}</small>${dur?`<small class="sf-action-dur">${dur}ms</small>`:''}${action.id===activeId&&timelineActionDirty()?'<small class="sf-dirty-tag">*</small>':''}</button><button type="button" class="sf-action-row-menu" data-action-menu="${esc(action.id)}" aria-label="管理动作 ${esc(action.name)}" title="移动、更改类别或删除此动作">⋮</button></div>`;
    };
    const rows=[],managedGroups=new Set(),visibleCategoryKeys=[];
    const categorySections=[...actionCategories,'reaction',null];
    for(const category of categorySections){
      const categoryActions=actions.filter(action=>category===null?action.category===null:action.category===category),visibleCategoryActions=categoryActions.filter(matches);
      const emptyGroupsHere=filter==='all'&&category===emptyGroupCategory?emptyGroups:[];
      if((category===null||category==='reaction')&&!categoryActions.length&&!emptyGroupsHere.length)continue;
      if(filtering&&!visibleCategoryActions.length&&!emptyGroupsHere.some(group=>matchesSearchTokens(`${group.name} ${actionCategoryLabel(category)}`,tokens)))continue;
      const categoryKey=category||'unclassified';
      visibleCategoryKeys.push(categoryKey);
      const categoryCollapsed=!searching&&state.collapsedActionCategories.has(categoryKey),categoryExpanded=!categoryCollapsed;
      rows.push(`<button type="button" class="sf-action-category-heading${category===null?' sf-unclassified':category==='reaction'?' sf-legacy-reaction':''}${categoryCollapsed?' sf-collapsed':''}" data-category-heading="${categoryKey}" data-action-category-toggle="${categoryKey}" aria-expanded="${categoryExpanded}" title="${categoryExpanded?'点击收起':'点击展开'}${esc(actionCategoryLabel(category))}"><span class="sf-action-category-heading-main"><span class="sf-action-chevron" aria-hidden="true">${categoryExpanded?'▾':'▸'}</span><strong>${esc(actionCategoryLabel(category))}</strong></span><small>${filtering?visibleCategoryActions.length:categoryActions.length}</small></button>`);
      if(categoryCollapsed)continue;
      for(const group of groups){
        const children=categoryActions.filter(action=>action.parentId===group.id),visible=children.filter(matches);
        const showEmpty=emptyGroupsHere.includes(group)&&matchesSearchTokens(`${group.name} ${actionCategoryLabel(category)}`,tokens);
        if(!children.length&&!showEmpty||filtering&&children.length&&!visible.length)continue;
        const expanded=Boolean(searching||isActionCategoryGroupExpanded(categoryKey,group));
        const menu=managedGroups.has(group.id)?'<span class="sf-action-row-menu-placeholder" aria-hidden="true"></span>':`<button type="button" class="sf-action-row-menu" data-action-group-menu="${esc(group.id)}" aria-label="管理分组 ${esc(group.name)}" title="重命名或删除此分组">⋮</button>`;
        managedGroups.add(group.id);
        rows.push(`<div class="sf-tree-row sf-tree-group sf-action-group-row sf-nested${children.some(action=>action.id===activeId)?' sf-current-group':''}" role="treeitem" aria-expanded="${expanded}" aria-level="2" data-action-group-cat="${categoryKey}" data-action-group-row="${esc(group.id)}" style="--sf-depth:1"><button type="button" class="sf-node-label sf-action-tree-main" data-action-group-cat="${categoryKey}" data-action-group-toggle="${esc(group.id)}" aria-label="${expanded?'折叠':'展开'}分组 ${esc(group.name)}"><span class="sf-action-chevron" aria-hidden="true">${expanded?'▾':'▸'}</span><span class="sf-node-name">${esc(group.name)}</span><small>${filtering?visible.length:children.length}</small></button>${menu}</div>`);
        if(expanded)for(const action of (filtering?visible:children))rows.push(actionRow(action,2));
      }
      const ungrouped=categoryActions.filter(action=>!timelineGroup(action.parentId)&&matches(action));
      if(ungrouped.length){
        if(groups.length)rows.push(`<div class="sf-tree-row sf-tree-group sf-action-root-heading sf-nested" role="presentation" style="--sf-depth:1"><span class="sf-node-label"><span class="sf-action-chevron" aria-hidden="true"></span><span class="sf-node-name">未分组</span><small>${ungrouped.length}</small></span></div>`);
        for(const action of ungrouped)rows.push(actionRow(action,groups.length?2:1));
      }
    }
    const toggleAllBtn=q('action-toggle-all');
    if(toggleAllBtn){
      const anyCategoryExpanded=visibleCategoryKeys.some(key=>!state.collapsedActionCategories.has(key));
      toggleAllBtn.textContent=anyCategoryExpanded?'全部收起':'全部展开';
      toggleAllBtn.dataset.actionToggleMode=anyCategoryExpanded?'collapse':'expand';
      toggleAllBtn.setAttribute('aria-label',anyCategoryExpanded?'全部收起动作分类与分组':'全部展开动作分类与分组');
    }
    tree.innerHTML=rows.join('')||`<p class="sf-empty">${filtering?'没有匹配的动作':'还没有动作'}</p>`;
    tree.scrollTop=prevScrollTop;
  }
  function updateActionPickerLabel(){
    const actions=Array.isArray(state.lib.timelineActions)?state.lib.timelineActions:[],activeId=state.timelineActionId||state.lib.activeTimelineId||actions[0]?.id||'';
    const active=actions.find(action=>action.id===activeId);
    const label=(active?actionCategoryLabel(active.category)+' / '+timelineActionPath(active):state.lib.timeline.name||'当前动作')+(timelineActionDirty()?' · 未保存':'');
    q('action-picker-label').textContent=label;q('action-picker-toggle').title=label+' · 点击展开动作与分组';q('action-picker-toggle').setAttribute('aria-label','选择动作：'+label);
  }
  function renderTimelineActions(){
    updateActionPickerLabel();
    renderActionTree();
    const action=activeTimelineAction(),category=validActionCategory(action?.category)?action.category:'';
    q('action-category').options[0].textContent=action?.category==='reaction'?'旧受动动作·请选择新类别':'旧动作待分类';
    q('action-category').value=category;
    q('action-category').disabled=!state.ready||state.blocked||state.playing||!action;
    const isActive=action?.category==='active',role=activeRoleValue(action);
    q('active-role-field').hidden=!isActive;
    if(isActive){q('active-role').value=role;q('active-role').disabled=!state.ready||state.blocked||state.playing;}
    const isStrike=isActive&&role==='strike';
    q('strike-anchor-field').hidden=!isStrike;
    if(isStrike){q('strike-anchor').value=C.normalizePreviewContext(state.lib.timeline.previewContext).anchorMode||'melee';q('strike-anchor').disabled=!state.ready||state.blocked||state.playing;}
    const regionCat=action?.category==='hit'||action?.category==='dodge'||action?.category==='parry'?action.category:'';
    q('hit-region-field').hidden=!regionCat;
    if(regionCat){
      const suffix=reactionRegionShortLabel(regionCat);
      const regionLabelEl=q('hit-region-label');
      if(regionLabelEl)regionLabelEl.textContent=`${suffix}部位`;
      const sel=q('hit-region');
      if(sel.dataset.regionCategory!==regionCat){
        sel.dataset.regionCategory=regionCat;
        sel.setAttribute('aria-label',`当前${suffix}动作对应部位`);
        const opts=regionCat==='hit'
          ? [['head',`头部${suffix}`],['torso',`躯干${suffix}`],['lower',`下盘${suffix}`]]
          : [['',`通用${suffix}（不限部位）`],['head',`头部${suffix}`],['torso',`躯干${suffix}`],['lower',`下盘${suffix}`]];
        sel.innerHTML=opts.map(([v,text])=>`<option value="${v}">${text}</option>`).join('');
      }
      sel.value=regionCat==='hit'?(action.reactionRegion||C.DEFAULT_HIT_REGION):(C.HIT_REGIONS.includes(action.reactionRegion)?action.reactionRegion:'');
      sel.disabled=!state.ready||state.blocked||state.playing;
    }
    const actionWeapons=new Set(Array.isArray(action?.weaponCategories)?action.weaponCategories:[]);
    q('action-weapons')?.querySelectorAll('[data-action-weapon-tag]').forEach(btn=>{
      const active=actionWeapons.has(btn.dataset.actionWeaponTag);
      btn.classList.toggle('active',active);
      btn.setAttribute('aria-pressed',String(active));
      btn.disabled=!state.ready||state.blocked||state.playing||!action;
    });
    q('action-category-hint').textContent=isActive&&role==='startup'?'起手（前摇）可复用片段，默认 150 ms；从站立进入攻击位，不包含攻击点，但可加特效。':isActive&&role==='strike'?'攻击（出招）可复用片段，默认 500 ms；可配 1 个或多个攻击点，战斗中可被多次串联调用。':isActive&&role==='recovery'?'收招（后摇）可复用片段，默认 150 ms；从攻击结束位回到原站位，不包含攻击点，但可加特效。':category?'类别供战斗系统识别；动作名和自定义分组只用于查找。持续姿态新建时默认循环，播放设置仍可单独调整。':action?.category==='reaction'?'旧受动动作仍可读取，但请明确归为受击、闪避或招架后再保存。':'旧动作尚未分类。请选择系统类别，才能保存或供后续战斗系统调用。';
    q('action-category-hint').classList.toggle('sf-warning',!category);
    renderComboPanel();
  }
  function comboActionList(filterFn){return (state.lib.timelineActions||[]).filter(filterFn);}
  function comboActionOptions(list,selected,emptyLabel='不使用'){
    return `<option value="">${esc(emptyLabel)}</option>`+list.map(action=>{const ms=Math.round(C.lastKeyframeTime(action.timeline)||action.timeline?.duration||0);return `<option value="${esc(action.id)}"${action.id===selected?' selected':''}>${esc(timelineActionPath(action))} (${ms}ms)</option>`;}).join('');
  }
  function comboActionById(id){
    if(!id)return null;
    if(id===state.timelineActionId){const a=activeTimelineAction();if(a)return {...a,timeline:C.upgradeTimeline(state.lib.timeline)};}
    const found=(state.lib.timelineActions||[]).find(item=>item.id===id);
    return found?{...found,timeline:C.upgradeTimeline(found.timeline)}:null;
  }
  function autofillCombo(silent=false){
    const cur=activeTimelineAction(),groupId=cur?.parentId??null;
    const sameGroup=list=>list.filter(a=>(a.parentId??null)===groupId);
    const pick=(list,fallback)=>{const g=sameGroup(list);return (g[0]||fallback||list[0])?.id||'';};
    const stances=comboActionList(a=>a.category==='stance');
    const startups=comboActionList(a=>a.category==='active'&&activeRoleValue(a)==='startup');
    const strikes=comboActionList(a=>a.category==='active'&&activeRoleValue(a)==='strike');
    const fulls=comboActionList(a=>a.category==='active'&&activeRoleValue(a)==='full');
    const recoveries=comboActionList(a=>a.category==='active'&&activeRoleValue(a)==='recovery');
    const role=cur?.category==='active'?activeRoleValue(cur):null;
    state.comboConfig={
      stanceId:cur?.category==='stance'?cur.id:pick(stances),
      startupId:role==='startup'?cur.id:pick(startups),
      strikeIds:role==='strike'?[cur.id]:strikes.length?[pick(strikes)]:role==='full'?[cur.id]:[pick(fulls)],
      recoveryId:role==='recovery'?cur.id:pick(recoveries),
      transitionMs:state.comboConfig?.transitionMs??100
    };
    if(!state.comboConfig.strikeIds[0])state.comboConfig.strikeIds=[''];
    renderComboPanel();
    if(!silent)notice('已按当前动作分组填充组合连播序列');
  }
  function comboStages(){
    const cfg=state.comboConfig,stages=[];
    const stance=comboActionById(cfg.stanceId),startup=comboActionById(cfg.startupId),recovery=comboActionById(cfg.recoveryId);
    const strikes=(cfg.strikeIds||[]).map(id=>comboActionById(id)).filter(Boolean);
    const stanceLeadMs=stance?Math.min(350,Math.max(200,Math.round(C.lastKeyframeTime(stance.timeline)||300))):0;
    const transitionMs=C.clamp(Math.round(Number(cfg.transitionMs??100)||0),0,400);
    let cursor=0;
    const pushStage=(kind,label,action,durationMs,extra={})=>{
      const span=Math.max(1,Math.round(durationMs));
      const bridgeInMs=stages.length>0?transitionMs:0;
      const bridgeStartMs=cursor;
      cursor+=bridgeInMs;
      stages.push({kind,label,action,bridgeStartMs,bridgeInMs,startMs:cursor,endMs:cursor+span,durationMs:span,...extra});
      cursor+=span;
    };
    if(stance)pushStage('stance_in','站立',stance,stanceLeadMs);
    if(startup)pushStage('startup','起手',startup,C.lastKeyframeTime(startup.timeline)||startup.timeline.duration);
    strikes.forEach((strike,idx)=>pushStage('strike',`攻击 ${idx+1}`,strike,C.lastKeyframeTime(strike.timeline)||strike.timeline.duration,{strikeIndex:idx}));
    if(recovery)pushStage('recovery','收招',recovery,C.lastKeyframeTime(recovery.timeline)||recovery.timeline.duration);
    if(stance)pushStage('stance_out','站立',stance,stanceLeadMs);
    return {stages,transitionMs,totalMs:cursor};
  }
  function collectComboEffects(stages,clampedMs){
    if(typeof C.sampleTimelineEffect!=='function')return [];
    const results=[];
    for(const st of stages){
      if(clampedMs<st.startMs)continue;
      const tl=st.action?.timeline;
      if(!tl?.effects?.length)continue;
      const localMs=clampedMs-st.startMs;
      const u=localMs/Math.max(1,tl.duration)*C.TIMELINE_BASIS;
      for(const clip of tl.effects){
        if(clip.visible===false)continue;
        const firstU=clip.frames?.[0]?.u??0,lastU=clip.frames?.[clip.frames.length-1]?.u??0;
        if(u<firstU||u>lastU)continue;
        const sampled=C.sampleTimelineEffect(clip,u);
        if(sampled)results.push(sampled);
      }
    }
    return results;
  }
  function sampleComboAt(ms,context){
    const {stages,totalMs}=comboStages();if(!stages.length||totalMs<=0)return null;
    const clamped=C.clamp(ms,0,totalMs);
    const evalStage=(st,t)=>{
      const tl=st.action.timeline,end=Math.max(1,C.lastKeyframeTime(tl)),sampleT=st.kind.startsWith('stance')?(t%end):C.clamp(t,0,end);
      return C.evaluateTimeline(tl,sampleT,context);
    };
    const lerpPos=(a,b,m)=>({progress:a.progress+(b.progress-a.progress)*m,lateral:a.lateral+(b.lateral-a.lateral)*m,vertical:a.vertical+(b.vertical-a.vertical)*m});
    const smoothstep=t=>{const x=C.clamp(t,0,1);return x*x*(3-2*x);};
    const hasStartup=stages.some(s=>s.kind==='startup');
    const firstStrike=stages.find(s=>s.kind==='strike');
    const defaultStrikeAnchor=firstStrike&&((C.normalizePreviewContext(firstStrike.action.timeline.previewContext).anchorMode||'melee')==='ranged'?0:.85);
    let carryPos={progress:0,lateral:0,vertical:0};
    let engagePos={progress:!hasStartup&&firstStrike?defaultStrikeAnchor:0,lateral:0,vertical:0};
    let prevEnd=null;

    const authoredPosOf=data=>{
      if(data?.rootMotion&&data.rootMotion.mode&&data.rootMotion.mode!=='none'){
        return {progress:Number(data.rootMotion.progress)||0,lateral:Number(data.rootMotion.lateral)||0,vertical:Number(data.rootMotion.vertical)||0};
      }
      return {...C.normalizeKeyframePosition(data?.position)};
    };
    const evalStagePos=(st,t,data)=>{
      if(st.kind.startsWith('stance'))return {progress:0,lateral:0,vertical:0};
      if(st.kind==='startup')return authoredPosOf(data);
      if(st.kind==='strike'){
        const role=activeRoleValue(st.action);
        const pos=authoredPosOf(data);
        if(role==='full')return pos;
        return {progress:engagePos.progress+pos.progress,lateral:engagePos.lateral+pos.lateral,vertical:pos.vertical};
      }
      if(st.kind==='recovery'){
        const firstAuthored=C.normalizeKeyframePosition(st.action.timeline.frames[0]?.position);
        const curAuthored=authoredPosOf(data);
        const p=st.durationMs>0?C.clamp(t/st.durationMs,0,1):1;
        const smooth=p*p*(3-2*p);
        return {
          progress:curAuthored.progress+(carryPos.progress-firstAuthored.progress)*(1-smooth),
          lateral:curAuthored.lateral+(carryPos.lateral-firstAuthored.lateral)*(1-smooth),
          vertical:curAuthored.vertical+(carryPos.vertical-firstAuthored.vertical)*(1-smooth)
        };
      }
      return {...carryPos};
    };

    for(let i=0;i<stages.length;i++){
      const st=stages[i];
      if(i>0&&st.bridgeInMs>0&&clamped<st.startMs&&prevEnd){
        const mix=smoothstep((clamped-st.bridgeStartMs)/st.bridgeInMs);
        const nextData=evalStage(st,0);
        const nextPos=evalStagePos(st,0,nextData);
        const bridgedPose=C.interpolate(prevEnd.data.pose,nextData.pose,mix);
        const bridgedSample={
          ...nextData,
          pose:bridgedPose,
          visibility:mix<.5?prevEnd.data.visibility:nextData.visibility,
          attachments:C.interpolateAttachmentStates(prevEnd.data.attachments||[],nextData.attachments||[],mix,mix),
          attachmentTransforms:C.interpolateAttachments(prevEnd.data.pose,prevEnd.data.attachments||[],nextData.pose,nextData.attachments||[],mix,mix,bridgedPose)
        };
        return {
          stage:st,stageIdx:i,stages,totalMs,localMs:0,
          bridging:true,bridgeFrom:stages[i-1],bridgeTo:st,bridgeProgress:mix,
          sample:bridgedSample,
          position:lerpPos(prevEnd.position,nextPos,mix),
          effects:collectComboEffects(stages,clamped)
        };
      }
      const isActive=clamped<st.endMs||i===stages.length-1;
      const localMs=isActive?C.clamp(clamped-st.startMs,0,st.durationMs):st.durationMs;
      const data=evalStage(st,localMs);
      const pos=evalStagePos(st,localMs,data);
      if(!isActive){
        carryPos=pos;
        if(st.kind==='startup')engagePos={...pos};
        prevEnd={data,position:pos};
        continue;
      }
      return {
        stage:st,stageIdx:i,stages,totalMs,localMs,
        bridging:false,
        sample:data,
        position:pos,
        effects:collectComboEffects(stages,clamped)
      };
    }
    return null;
  }
  function comboTriggerContent(action,emptyLabel){
    if(!action)return `<span class="pd-ap-trigger-text"><span class="pd-ap-trigger-name" style="color:#8fa4ad">${esc(emptyLabel)}</span></span><span class="pd-ap-trigger-arrow" aria-hidden="true">▾</span>`;
    const grp=timelineGroup(action.parentId)?.name||'';
    const ms=Math.round(C.lastKeyframeTime(action.timeline)||action.timeline?.duration||0);
    return `<span class="pd-ap-trigger-text">${grp?`<span class="pd-ap-trigger-grp">${esc(grp)}</span>`:''}<span class="pd-ap-trigger-name">${esc(action.name)}</span>${ms?`<span class="pd-ap-trigger-dur">${ms}ms</span>`:''}</span><span class="pd-ap-trigger-arrow" aria-hidden="true">▾</span>`;
  }
  function comboPreferredGroupId(){
    const cfg=state.comboConfig||{};
    const candidates=[...(cfg.strikeIds||[]),cfg.startupId,cfg.recoveryId,cfg.stanceId];
    for(const id of candidates){
      const act=comboActionById(id);
      if(act?.parentId&&timelineGroup(act.parentId))return act.parentId;
    }
    const cur=activeTimelineAction();
    return cur?.parentId&&timelineGroup(cur.parentId)?cur.parentId:'';
  }
  function renderComboPanel(){
    const panel=q('combo-panel'),toggle=q('combo-toggle');if(!panel||!toggle)return;
    panel.hidden=!state.comboOpen;
    toggle.setAttribute('aria-expanded',String(state.comboOpen));
    toggle.classList.toggle('sf-active',state.comboOpen);
    if(!state.comboOpen)return;
    const stances=comboActionList(a=>a.category==='stance');
    const startups=comboActionList(a=>a.category==='active'&&activeRoleValue(a)==='startup');
    const strikes=comboActionList(a=>a.category==='active'&&['strike','full'].includes(activeRoleValue(a)));
    const recoveries=comboActionList(a=>a.category==='active'&&activeRoleValue(a)==='recovery');
    const findIn=(list,id)=>list.find(a=>a.id===id)||null;
    q('combo-stance').innerHTML=comboActionOptions(stances,state.comboConfig.stanceId,'无站姿');
    q('combo-startup').innerHTML=comboActionOptions(startups,state.comboConfig.startupId,'跳过起手');
    q('combo-recovery').innerHTML=comboActionOptions(recoveries,state.comboConfig.recoveryId,'跳过收招');
    const stanceAct=findIn(stances,state.comboConfig.stanceId);
    const startupAct=findIn(startups,state.comboConfig.startupId);
    const recoveryAct=findIn(recoveries,state.comboConfig.recoveryId);
    q('combo-stance-btn').innerHTML=comboTriggerContent(stanceAct,'无站姿');
    q('combo-stance-btn').title=stanceAct?`${timelineActionPath(stanceAct)} · 点击按武器分组选择站姿`:'点击按武器分组选择站姿';
    q('combo-startup-btn').innerHTML=comboTriggerContent(startupAct,'跳过起手');
    q('combo-startup-btn').title=startupAct?`${timelineActionPath(startupAct)} · 点击按武器分组选择起手`:'点击按武器分组选择起手';
    q('combo-recovery-btn').innerHTML=comboTriggerContent(recoveryAct,'跳过收招');
    q('combo-recovery-btn').title=recoveryAct?`${timelineActionPath(recoveryAct)} · 点击按武器分组选择收招`:'点击按武器分组选择收招';
    const strikeIds=state.comboConfig.strikeIds?.length?state.comboConfig.strikeIds:[''];
    q('combo-strikes').innerHTML=strikeIds.map((id,idx)=>{
      const strikeAct=findIn(strikes,id);
      const title=strikeAct?`${timelineActionPath(strikeAct)} · 点击按武器分组选择第 ${idx+1} 段攻击`:`点击按武器分组选择第 ${idx+1} 段攻击`;
      return `<span class="sf-combo-strike-slot"><select class="pd-ap-native-hidden" data-combo-strike="${idx}" aria-label="第 ${idx+1} 段攻击">${comboActionOptions(strikes,id,`第 ${idx+1} 段`)}</select><button type="button" class="pd-ap-trigger" data-combo-pick="strike" data-combo-strike-index="${idx}" title="${esc(title)}" aria-label="选择第 ${idx+1} 段攻击">${comboTriggerContent(strikeAct,`第 ${idx+1} 段`)}</button>${strikeIds.length>1?`<button type="button" data-combo-remove-strike="${idx}" aria-label="移除第 ${idx+1} 段" title="移除此段">×</button>`:''}</span>`;
    }).join('');
    if(q('combo-transition'))q('combo-transition').value=String(state.comboConfig.transitionMs??100);
    q('combo-add-strike').disabled=strikeIds.length>=5||state.comboPlaying;
    q('combo-play').textContent=state.comboPlaying?'■ 停止连播':'▶ 连播试看';
    q('combo-loop').classList.toggle('sf-active',state.comboLoop);
    q('combo-loop').setAttribute('aria-pressed',String(state.comboLoop));
    const {stages,totalMs}=comboStages();
    let activeStageIdx=-1,activeBridgeIdx=-1;
    if(state.comboPlaying&&totalMs>0){
      for(let i=0;i<stages.length;i++){
        const st=stages[i];
        if(i>0&&st.bridgeInMs>0&&state.comboTime>=st.bridgeStartMs&&state.comboTime<st.startMs){activeBridgeIdx=i;break;}
        if(state.comboTime<st.endMs||i===stages.length-1){activeStageIdx=i;break;}
      }
    }
    q('combo-strip').innerHTML=stages.length?stages.map((st,i)=>`${i>0&&st.bridgeInMs>0?`<span class="sf-combo-bridge${i===activeBridgeIdx?' sf-playing':''}" title="平滑衔接过渡 · ${st.bridgeInMs}ms" aria-label="衔接过渡 ${st.bridgeInMs}ms">↷</span>`:''}<button type="button" class="sf-combo-chip sf-combo-${st.kind}${i===activeStageIdx?' sf-playing':''}" style="flex:${Math.max(1,st.durationMs)}" data-combo-jump="${esc(st.action.id)}" title="点击编辑「${esc(st.action.name)}」（${st.durationMs} ms）"><b>${esc(st.label)}</b><span>${esc(st.action.name)} · ${st.durationMs}ms</span></button>`).join('')+`<span class="sf-combo-total">总 ${totalMs} ms</span>`:'<span class="sf-combo-empty">请至少选择一条攻击或动作片段</span>';
  }
  function stopComboPlayback(){
    if(!state.comboPlaying)return;
    state.comboPlaying=false;cancelAnimationFrame(state.comboRaf);state.comboRaf=0;
    renderComboPanel();drawTimelinePreview();syncInputs();
  }
  function startComboPlayback(){
    stop();
    const {stages,totalMs}=comboStages();
    if(!stages.length||totalMs<=0){notice('请先在组合连播中选择至少一条动作片段',true);return;}
    state.comboPlaying=true;state.comboTime=0;
    const speed=state.previewSpeed||1;let last=performance.now();
    renderComboPanel();
    function step(now){
      if(!state.comboPlaying)return;
      const elapsed=Math.max(0,now-last)*speed;last=now;
      state.comboTime+=elapsed;
      if(state.comboTime>=totalMs){
        if(state.comboLoop){state.comboTime%=totalMs;}
        else{state.comboTime=totalMs;drawTimelinePreview();stopComboPlayback();notice('组合连播结束 · 总时长 '+totalMs+' ms');return;}
      }
      renderComboPanel();drawTimelinePreview();
      state.comboRaf=requestAnimationFrame(step);
    }
    state.comboRaf=requestAnimationFrame(step);
  }
  function availableReferenceActions(){
    const currentId=state.timelineActionId||state.lib.activeTimelineId;
    return (state.lib.timelineActions||[]).filter(action=>action.id!==currentId);
  }
  function selectedReferenceAction(ctx=C.normalizePreviewContext(state.lib.timeline.previewContext)){
    return availableReferenceActions().find(action=>action.id===ctx.referenceActionId)||null;
  }
  function renderReferenceActions(){
    const select=q('reference-action'),toggle=q('preview-reference-action'),actions=availableReferenceActions(),ctx=C.normalizePreviewContext(state.lib.timeline.previewContext);
    let selected=actions.find(action=>action.id===ctx.referenceActionId)||null;
    // A copied or removed action may leave a stale ID. Clear it instead of
    // silently showing a different reference action.
    if(ctx.referenceActionId&&!selected&&state.ready){
      ctx.referenceActionId=null;ctx.guides.referenceAction=false;state.lib.timeline.previewContext=ctx;state.generation++;schedule();selected=null;
    }
    select.innerHTML=actions.length?'<option value="">选择参考动作</option>'+actions.map(action=>`<option value="${esc(action.id)}">${esc(timelineActionPath(action))}</option>`).join(''):'<option value="">暂无其他已保存动作</option>';
    select.value=selected?.id||'';toggle.checked=Boolean(ctx.guides.referenceAction&&selected);
    toggle.disabled=select.disabled=!state.ready||state.blocked||!actions.length;
  }
  function nextTimelineName(){
    const names=new Set((state.lib.timelineActions||[]).map(action=>action.name));if(!names.has('新动作'))return '新动作';
    let index=2;while(names.has('新动作 '+index))index++;return '新动作 '+index;
  }
  function wireActionModalRoleFields(defaultDurationMode='auto'){
    const body=q('dialog-body'),catSelect=body.querySelector('select[name="category"]'),roleWrap=body.querySelector('[data-modal-active-role-wrap]'),roleSelect=body.querySelector('select[name="activeRole"]'),durationInput=body.querySelector('input[name="duration"]');
    if(!catSelect||!roleWrap||!roleSelect)return;
    const sync=(updateDuration=false)=>{
      const cat=catSelect.value,isActive=cat==='active';
      roleWrap.hidden=!isActive;roleSelect.disabled=!isActive;
      if(durationInput){
        const isHit=cat==='hit';
        durationInput.disabled=isHit;
        if(updateDuration||isHit){
          const defMs=C.defaultDurationForAction?C.defaultDurationForAction(cat,roleSelect.value||'full'):1500;
          durationInput.value=String(defMs);
        }
      }
    };
    catSelect.addEventListener('change',()=>sync(defaultDurationMode==='auto'));
    roleSelect.addEventListener('change',()=>sync(defaultDurationMode==='auto'));
    sync(false);
  }
  async function saveTimelineAction(){
    if(!state.ready||state.blocked)return false;stop();
    const category=activeTimelineAction()?.category;
    if(!validActionCategory(category)){notice(category==='reaction'?'旧受动动作请先选择受击、闪避或招架，再保存动作':'请先选择动作类别，再保存动作',true);q('action-category').focus();return false;}
    try{if(state.timeDirty)record();}catch(error){notice(error.message,true);return false;}
    const timeline=C.upgradeTimeline(C.copy(state.lib.timeline)),id=state.timelineActionId||state.lib.activeTimelineId||uid('timeline'),name=(timeline.name||'新动作').trim()||'新动作',actions=state.lib.timelineActions||[],index=actions.findIndex(action=>action.id===id);
    if(index<0&&actions.length>=MAX_ACTIONS){notice(`最多保存 ${MAX_ACTIONS} 个动作，请先整理动作列表`,true);return false;}
    history();timeline.name=name;const sourceAction=activeTimelineAction(),role=category==='active'?activeRoleValue(sourceAction):undefined;
    const savedWeapons=C.normalizeActionWeaponCategories?C.normalizeActionWeaponCategories(sourceAction?.weaponCategories):[];
    let entry={id,name,category,parentId:index>=0?actions[index].parentId??null:sourceAction?.parentId??null,...(role&&role!=='full'?{activeRole:role}:sourceAction?.activeRole!==undefined&&category==='active'?{activeRole:sourceAction.activeRole}:{}),...((category==='hit'||((category==='dodge'||category==='parry')&&C.HIT_REGIONS.includes(sourceAction?.reactionRegion)))?{reactionRegion:sourceAction?.reactionRegion}:{}),...(savedWeapons.length?{weaponCategories:savedWeapons}:{}),timeline:C.copy(timeline)};if(category==='hit')entry=C.normalizeHitReactionAction(entry);state.lib.timeline=C.copy(entry.timeline);state.timelineActionId=id;state.lib.activeTimelineId=id;
    if(index>=0)actions[index]=entry;else actions.unshift(entry);state.lib.timelineActions=actions;
    changed('动作“'+name+'”已保存');return flush();
  }
  async function saveTimelineActionAs(){
    if(!state.ready||state.blocked||state.playing)return false;
    const actions=state.lib.timelineActions||[];
    if(actions.length>=MAX_ACTIONS){notice(`最多保存 ${MAX_ACTIONS} 个动作，请先整理动作列表`,true);return false;}
    const source=activeTimelineAction(),currentName=state.lib.timeline.name||source?.name||'新动作',suggested=(currentName.slice(0,77)+' 副本').slice(0,80);
    const promise=modal('另存为新动作',`<label>新动作名称<input name="name" maxlength="80" required value="${esc(suggested)}"></label><label>系统类别<select name="category" required>${actionCategoryOptions(source?.category)}</select></label><label data-modal-active-role-wrap${source?.category==='active'?'':' hidden'}>时间轴类型<select name="activeRole">${activeRoleOptions(activeRoleValue(source))}</select></label><p class="sf-hint">类别和主动类型供战斗系统识别；另存为保留源动作的关键帧与播放设置。</p>`,[{value:'save',label:'保存新动作',primary:true},cancel]);
    wireActionModalRoleFields('keep');
    const answer=await promise;
    if(answer.result!=='save')return false;
    const name=String(answer.values.name||'').trim();if(!name){notice('动作名称不能为空',true);return false;}
    const category=String(answer.values.category||'');if(!validActionCategory(category)){notice('请选择动作类别',true);return false;}
    const role=category==='active'&&activeRoles.includes(answer.values.activeRole)?answer.values.activeRole:'full';
    if(category==='active'&&['startup','recovery'].includes(role)&&(state.lib.timeline.markers||[]).some(m=>m.kind==='impact')){notice('起手与收招片段不能包含攻击点，请先删除攻击点或选择完整/攻击类型',true);return false;}
    stop();try{if(state.timeDirty)record();}catch(error){notice(error.message,true);return false;}
    const sourceAction=activeTimelineAction();
    const copyWeapons=C.normalizeActionWeaponCategories?C.normalizeActionWeaponCategories(sourceAction?.weaponCategories):[];
    history();const timeline=C.upgradeTimeline(C.copy(state.lib.timeline)),id=uid('timeline');timeline.name=name;let entry={id,name,category,parentId:sourceAction?.parentId??null,...(category==='active'&&role!=='full'?{activeRole:role}:{}),reactionRegion:sourceAction?.reactionRegion,...(copyWeapons.length?{weaponCategories:copyWeapons}:{}),timeline:C.copy(timeline)};if(category==='hit')entry=C.normalizeHitReactionAction(entry);else if(category==='dodge'||category==='parry'){if(!C.HIT_REGIONS.includes(entry.reactionRegion))delete entry.reactionRegion;}else delete entry.reactionRegion;
    state.lib.timeline=C.copy(entry.timeline);state.lib.timelineActions=[entry,...actions];state.timelineActionId=id;state.lib.activeTimelineId=id;
    changed('已另存为动作“'+name+'”');return flush();
  }
  async function renameTimelineAction(){
    if(!state.ready||state.blocked)return false;
    const action=activeTimelineAction();if(!action)return false;
    const promise=modal('重命名动作',`<label>动作名称<input name="name" maxlength="80" required value="${esc(action.name)}"></label><label>系统类别<select name="category" required>${actionCategoryOptions(action.category)}</select></label><label data-modal-active-role-wrap${action.category==='active'?'':' hidden'}>时间轴类型<select name="activeRole">${activeRoleOptions(activeRoleValue(action))}</select></label>${actionCategoryMigrationHint(action)}`,[{value:'rename',label:'保存名称',primary:true},cancel]);
    wireActionModalRoleFields('keep');
    const answer=await promise;
    if(answer.result!=='rename')return false;
    const name=String(answer.values.name||'').trim();if(!name){notice('动作名称不能为空',true);return false;}
    const category=String(answer.values.category||'');if(!validActionCategory(category)){notice('请选择动作类别',true);return false;}
    const role=category==='active'&&activeRoles.includes(answer.values.activeRole)?answer.values.activeRole:undefined;
    const activeMarkers=action.id===state.timelineActionId?(state.lib.timeline?.markers||[]):(action.timeline?.markers||[]);
    if(category==='active'&&['startup','recovery'].includes(role)&&activeMarkers.some(m=>m.kind==='impact')){notice('起手与收招片段不能包含攻击点，请先删除攻击点',true);return false;}
    if(name===action.name&&category===action.category&&role===action.activeRole)return true;
    history();action.name=name;action.category=category;action.timeline.name=name;
    if(category==='active'){if(role&&role!=='full')action.activeRole=role;else delete action.activeRole;}else delete action.activeRole;
    if(category==='hit')Object.assign(action,C.normalizeHitReactionAction(action));
    else{
      delete action.reactionProfile;
      if(category==='dodge'||category==='parry'){if(!C.HIT_REGIONS.includes(action.reactionRegion))delete action.reactionRegion;}
      else delete action.reactionRegion;
      action.timeline.frames.forEach(frame=>delete frame.systemKey);
    }
    if(action.id===state.timelineActionId){
      state.lib.timeline.name=name;
      if(category==='hit'){
        const norm=C.normalizeHitReactionAction({...action,timeline:C.copy(state.lib.timeline)});
        state.lib.timeline=C.copy(norm.timeline);
      }else{
        (state.lib.timeline.frames||[]).forEach(frame=>delete frame.systemKey);
      }
      state.time=Math.min(state.time,state.lib.timeline.duration);
    }
    changed('动作已重命名为“'+name+'”');return flush();
  }
  function createTimelineAction(name,category,activeRole='full',customDuration=null){
    if(!state.ready||state.blocked||!validActionCategory(category))return;stop();history();
    const role=category==='active'&&activeRoles.includes(activeRole)?activeRole:'full';
    const parentId=activeTimelineAction()?.parentId??null,timeline=C.defaultTimeline(),source=C.snapshot(current(),state.lib.draft.visibility,currentAttachments());
    timeline.name=name;
    const defaultMs=C.defaultDurationForAction?C.defaultDurationForAction(category,role):1500;
    const requestedMs=Number.isFinite(Number(customDuration))&&Number(customDuration)>=C.TIMELINE_MIN_DURATION?Math.round(Number(customDuration)):defaultMs;
    timeline.duration=category==='hit'?C.HIT_REACTION_DURATION:C.clamp(requestedMs,C.TIMELINE_MIN_DURATION||50,60000);
    timeline.playback.loop=category==='stance'?'loop':'none';
    const startProgress=category==='active'&&role==='recovery'?.85:0;
    timeline.frames=[{u:0,...source,poseId:null,position:{progress:startProgress,lateral:0,vertical:0},transition:C.normalizeTransition()}];
    timeline.previewContext=C.normalizePreviewContext({...state.lib.timeline.previewContext,referenceActionId:null,...(category==='active'&&role==='strike'?{anchorMode:'melee'}:{}),guides:{...state.lib.timeline.previewContext?.guides,referenceAction:false}});
    const id=uid('timeline');
    let entry={id,name,category,parentId,...(category==='active'&&role!=='full'?{activeRole:role}:{}),timeline:C.copy(timeline)};
    if(category==='hit')entry=C.normalizeHitReactionAction(entry);
    state.lib.timeline=C.copy(entry.timeline);state.lib.timelineActions=[entry,...(state.lib.timelineActions||[])].slice(0,MAX_ACTIONS);state.timelineActionId=id;state.lib.activeTimelineId=id;state.timelineEffectId=null;clearTimelineSelectionAndLoop();state.time=0;state.timeDirty=false;state.sampledAttachmentTransforms=null;clearFramePosePreview();Object.assign(state.lib.draft,C.copy(source));
    changed(`已新建${actionSystemLabel(entry)}“${name}”（${entry.timeline.duration} ms）`);
  }
  async function requestCreateTimelineAction(){
    if(!state.ready||state.blocked||state.playing)return;
    if((state.lib.timelineActions||[]).length>=MAX_ACTIONS){notice(`最多保存 ${MAX_ACTIONS} 个动作，请先整理动作列表`,true);return;}
    const dirty=timelineActionDirty();
    if(dirty){
      const answer=await modal('当前动作尚未保存','<p>当前动作还有未保存的修改。新建动作前请选择如何处理当前修改。</p>',[{value:'save',label:'保存后新建',primary:true},{value:'discard',label:'放弃修改并新建'},cancel]);
      if(answer.result==='save'){if(!await saveTimelineAction())return;}else if(answer.result!=='discard')return;
    }
    const promise=modal('确认新建动作',`<p>以当前姿势作为起始关键帧。主动动作需明确为「完整单段」或「可复用片段（起手 / 攻击 / 收招）」，默认时长可单独修改。</p><label>动作名称<input name="name" maxlength="80" required value="${esc(nextTimelineName())}"></label><label>系统类别<select name="category" required>${actionCategoryOptions(null)}</select></label><label data-modal-active-role-wrap hidden>时间轴类型<select name="activeRole">${activeRoleOptions('full')}</select></label><label>默认时长（ms）<input name="duration" type="number" min="50" max="60000" step="10" value="1500"></label>`,[{value:'create',label:'新建动作',primary:true},cancel]);
    wireActionModalRoleFields('auto');
    const answer=await promise;
    if(answer.result!=='create')return;
    const name=String(answer.values.name||'').trim(),category=String(answer.values.category||'');
    if(!name||!validActionCategory(category)){notice('请填写动作名称并选择系统类别',true);return;}
    const role=category==='active'&&activeRoles.includes(answer.values.activeRole)?answer.values.activeRole:'full';
    const customDuration=Number(answer.values.duration);
    createTimelineAction(name,category,role,Number.isFinite(customDuration)?customDuration:null);
  }
  async function switchTimelineAction(id){
    const action=state.lib.timelineActions?.find(item=>item.id===id);if(!action)return false;if(id===state.timelineActionId)return true;
    if(timelineActionDirty()){
      const answer=await modal('当前动作尚未保存','<p>切换动作会放弃当前动作自上次保存后的修改。</p>',[{value:'save',label:'保存后切换',primary:true},{value:'discard',label:'放弃修改'},cancel]);
      if(answer.result==='save'){if(!await saveTimelineAction())return false;}else if(answer.result!=='discard')return false;
    }
    history();const timeline=C.upgradeTimeline(action.timeline);state.lib.timeline=timeline;state.lib.activeTimelineId=id;state.timelineActionId=id;state.timelineEffectId=null;clearTimelineSelectionAndLoop();state.time=0;state.timeDirty=false;state.sampledAttachmentTransforms=null;clearFramePosePreview();const firstFrame=timeline.frames[0];if(firstFrame)Object.assign(state.lib.draft,C.copy({pose:firstFrame.pose,visibility:firstFrame.visibility,attachments:firstFrame.attachments||[]}));changed('已切换动作“'+action.name+'”');return true;
  }
  function setActionPickerOpen(open,restoreFocus=false){
    const popup=q('action-picker'),toggle=q('action-picker-toggle'),workspace=q('timeline-workspace'),collapseBtn=q('action-sidebar-collapse');
    state.actionSidebarOpen=Boolean(open);
    if(workspace)workspace.classList.toggle('sf-action-sidebar-open',state.actionSidebarOpen);
    popup.hidden=!state.actionSidebarOpen;
    toggle.setAttribute('aria-expanded',String(state.actionSidebarOpen));
    const arrow=toggle.querySelector('.sf-action-picker-arrow');
    if(arrow)arrow.textContent=state.actionSidebarOpen?'◂':'▸';
    if(collapseBtn){
      collapseBtn.textContent=state.actionSidebarOpen?'‹':'›';
      collapseBtn.setAttribute('aria-expanded',String(state.actionSidebarOpen));
      collapseBtn.setAttribute('aria-label',state.actionSidebarOpen?'收起动作库侧栏':'展开动作库侧栏');
      collapseBtn.title=state.actionSidebarOpen?'收起动作库侧栏':'展开动作库侧栏';
    }
    if(state.actionSidebarOpen)renderActionTree();
    else if(restoreFocus)toggle.focus();
    requestAnimationFrame(drawTimelinePreview);
  }
  async function createTimelineGroup(){
    const answer=await modal('新建动作分组',`<label>分组名称<input name="name" maxlength="80" required value="${esc(nextTimelineGroupName())}"></label>`,[{value:'create',label:'创建分组',primary:true},cancel]);
    if(answer.result!=='create')return;
    const name=String(answer.values.name||'').trim();if(!name){notice('请输入分组名称',true);return;}if(timelineGroupNameUsed(name)){notice('已有同名动作分组，请换一个名称',true);return;}
    apply([{type:'timeline.group.create',id:uid('action_group'),name}],'已创建动作分组“'+name+'”');q('action-search').value='';renderActionTree();
  }
  async function manageTimelineGroup(id){
    const group=timelineGroup(id);if(!group)return;
    const choice=await modal('管理动作分组',`<p>分组“${esc(group.name)}”</p>`,[{value:'rename',label:'重命名',primary:true},{value:'delete',label:'删除分组'},cancel]);
    if(choice.result==='rename'){
      const answer=await modal('重命名动作分组',`<label>分组名称<input name="name" maxlength="80" required value="${esc(group.name)}"></label>`,[{value:'rename',label:'保存名称',primary:true},cancel]);
      if(answer.result!=='rename')return;const name=String(answer.values.name||'').trim();if(!name){notice('分组名称不能为空',true);return;}if(timelineGroupNameUsed(name,id)){notice('已有同名动作分组，请换一个名称',true);return;}if(name!==group.name)apply([{type:'timeline.group.rename',id,name}],'动作分组已重命名为“'+name+'”');
    }else if(choice.result==='delete'){
      const count=(state.lib.timelineActions||[]).filter(action=>action.parentId===id).length;
      const answer=await modal('删除动作分组',`<p>删除分组“${esc(group.name)}”？${count?'组内 '+count+' 个动作会移到“未分组”，不会删除动作。':'该分组没有动作。'}</p>`,[{value:'delete',label:'删除分组',primary:true},cancel]);
      if(answer.result==='delete')apply([{type:'timeline.group.delete',id}],'已删除分组；组内动作已移到未分组');
    }
  }
  function timelineGroupOptions(selectedId){return '<option value="">未分组</option>'+(state.lib.timelineGroups||[]).map(group=>`<option value="${esc(group.id)}"${group.id===selectedId?' selected':''}>${esc(group.name)}</option>`).join('');}
  async function manageTimelineAction(id){
    const action=state.lib.timelineActions?.find(item=>item.id===id);if(!action)return;
    const choice=await modal('管理动作',`<p>${esc(actionCategoryLabel(action.category)+' / '+timelineActionPath(action))}</p>`,[{value:'move',label:'移入分组',primary:true},{value:'category',label:'更改类别'},{value:'rename',label:'重命名'},{value:'delete',label:'删除动作'},cancel]);
    if(choice.result==='move'){
      const answer=await modal('移动动作',`<p>${esc(action.name)}</p><label>目标分组<select name="parentId">${timelineGroupOptions(action.parentId)}</select></label>`,[{value:'move',label:'移动',primary:true},cancel]);
      if(answer.result==='move'&&answer.values.parentId!==(action.parentId||''))apply([{type:'timeline.action.move',id,parentId:answer.values.parentId||null}],'已移动动作“'+action.name+'”');
    }else if(choice.result==='category'){
      const promise=modal('更改动作类别',`<p>${esc(action.name)}</p><label>系统类别<select name="category" required>${actionCategoryOptions(action.category)}</select></label><label data-modal-active-role-wrap${action.category==='active'?'':' hidden'}>时间轴类型<select name="activeRole">${activeRoleOptions(activeRoleValue(action))}</select></label>`,[{value:'save',label:'保存类别',primary:true},cancel]);
      wireActionModalRoleFields('preserve');
      const answer=await promise;
      if(answer.result!=='save')return;
      const category=String(answer.values.category||'');if(!validActionCategory(category)){notice('请选择动作类别',true);return;}
      const role=category==='active'&&activeRoles.includes(answer.values.activeRole)?answer.values.activeRole:'full';
      const prevRole=activeRoleValue(action);
      if(category!==action.category||(category==='active'&&role!==prevRole)){
        const checkMarkers=id===state.timelineActionId?(state.lib.timeline?.markers||[]):(action.timeline?.markers||[]);
        if(category==='active'&&(role==='startup'||role==='recovery')&&checkMarkers.some(m=>m.kind==='impact')){
          notice('起手与收招片段不允许包含攻击点，请先删除该动作中的攻击点',true);return;
        }
        apply([{type:'timeline.action.category',id,category,preserveWorkingTimeline:true,...(category==='active'?{activeRole:role}:{})}],'动作类型已设为“'+(category==='active'?`${actionCategoryLabel(category)} · ${activeRoleLabels[role]||role}`:actionCategoryLabel(category))+'”');await flush();
      }
    }else if(choice.result==='rename'){
      const promise=modal('重命名动作',`<label>动作名称<input name="name" maxlength="80" required value="${esc(action.name)}"></label><label>系统类别<select name="category" required>${actionCategoryOptions(action.category)}</select></label><label data-modal-active-role-wrap${action.category==='active'?'':' hidden'}>时间轴类型<select name="activeRole">${activeRoleOptions(activeRoleValue(action))}</select></label>${actionCategoryMigrationHint(action)}`,[{value:'rename',label:'保存名称',primary:true},cancel]);
      wireActionModalRoleFields('preserve');
      const answer=await promise;
      if(answer.result!=='rename')return;const name=String(answer.values.name||'').trim(),category=String(answer.values.category||'');if(!name){notice('动作名称不能为空',true);return;}if(!validActionCategory(category)){notice('请选择动作类别',true);return;}
      const role=category==='active'&&activeRoles.includes(answer.values.activeRole)?answer.values.activeRole:'full';
      const prevRole=activeRoleValue(action);
      const checkMarkers=id===state.timelineActionId?(state.lib.timeline?.markers||[]):(action.timeline?.markers||[]);
      if(category==='active'&&(role==='startup'||role==='recovery')&&checkMarkers.some(m=>m.kind==='impact')){
        notice('起手与收招片段不允许包含攻击点，请先删除该动作中的攻击点',true);return;
      }
      if(name!==action.name||category!==action.category||(category==='active'&&role!==prevRole)){
        history();action.name=name;action.category=category;
        if(category==='active'&&role!=='full')action.activeRole=role;else delete action.activeRole;
        action.timeline.name=name;
        if(category==='hit')Object.assign(action,C.normalizeHitReactionAction(action));
        else{
          delete action.reactionProfile;
          if(category==='dodge'||category==='parry'){if(!C.HIT_REGIONS.includes(action.reactionRegion))delete action.reactionRegion;}
          else delete action.reactionRegion;
          (action.timeline.frames||[]).forEach(frame=>delete frame.systemKey);
        }
        if(action.id===state.timelineActionId){
          state.lib.timeline.name=name;
          if(category==='hit'){
            const norm=C.normalizeHitReactionAction({...action,timeline:C.copy(state.lib.timeline)});
            state.lib.timeline=C.copy(norm.timeline);
          }else{
            (state.lib.timeline.frames||[]).forEach(frame=>delete frame.systemKey);
          }
        }
        changed('动作已更新为“'+name+'”');await flush();
      }
    }else if(choice.result==='delete'){
      if((state.lib.timelineActions||[]).length<=1){notice('至少保留一个动作',true);return;}
      const active=id===state.timelineActionId,dirty=active&&timelineActionDirty();
      const answer=await modal('删除动作',`<p>删除动作“${esc(action.name)}”？可用撤销恢复。${dirty?'当前动作的未保存修改也会被放弃。':''}</p>`,[{value:'delete',label:'删除动作',primary:true},cancel]);
      if(answer.result!=='delete')return;
      history();state.lib=C.applyOperations(state.lib,[{type:'timeline.action.delete',id}]);
      if(active){state.timelineActionId=state.lib.activeTimelineId;state.time=0;state.timeDirty=false;state.sampledAttachmentTransforms=null;clearFramePosePreview();const f0=state.lib.timeline.frames[0];if(f0)Object.assign(state.lib.draft,C.copy({pose:f0.pose,visibility:f0.visibility,attachments:f0.attachments||[]}));}
      changed('已删除动作“'+action.name+'”');
    }
  }
  function renderKeyframeEditBanner(){
    const banner=q('keyframe-edit-banner');if(!banner)return;
    const session=state.viewMode==='skeleton'?state.keyframeEditSession:null;
    banner.hidden=!session;
    if(!session)return;
    const pct=Math.round(session.frameU/C.TIMELINE_BASIS*100);
    const liveNode=session.poseId?poseNodeFor(session.poseId):null;
    const targetText=session.isIndependent
      ? `独立关键帧（${pct}%） · 保存返回后直接写回该帧`
      : `姿势「${liveNode?.name||session.poseName||'已关联姿势'}」（${pct}%） · 保存后同步全部引用帧`;
    q('kf-banner-text').textContent=`正在编辑动作「${session.actionName}」的 ${targetText}`;
    const hasPrev=Boolean(session.previousFrameSnapshot);
    q('kf-prev-ref-wrap').hidden=!hasPrev;
    q('kf-prev-ref').checked=hasPrev&&session.showPreviousReference===true;
    q('kf-save-return').disabled=state.playing||state.blocked;
    q('kf-cancel-return').disabled=state.playing||state.blocked;
  }
  async function jumpToEditCurrentKeyframe(){
    if(!state.ready||state.blocked||state.playing)return;
    clearFramePosePreview();
    const exact=exactFrameAt();
    if(!exact){notice('请先定位到一个已有关键帧',true);return;}
    const node=poseNodeFor(exact.poseId);
    if(state.poseDraftBeforePreview&&poseDirty()){
      const answer=await modal('当前姿势尚未保存到姿势库','<p>进入时间轴前，骨骼编辑页仍有未保存到姿势库的修改。跳转编辑该关键帧前，可先保存原草稿。</p>',[{value:'save',label:'保存原姿势并继续',primary:true},{value:'discard',label:'放弃原草稿修改'},cancel]);
      if(answer.result==='cancel')return;
      if(answer.result==='save'){
        state.lib.draft=C.copy(state.poseDraftBeforePreview);
        state.poseDraftBeforePreview=null;
        const ok=await savePose(false);
        if(!ok)return;
      }
    }
    const frames=state.lib.timeline.frames||[];
    const idx=frames.findIndex(f=>f===exact||f.u===exact.u);
    const prevFrame=idx>0?frames[idx-1]:null;
    const prevNode=prevFrame?poseNodeFor(prevFrame.poseId):null;
    const actionName=activeTimelineAction()?.name||state.lib.timeline.name||'当前动作';
    const pct=Math.round(exact.u/C.TIMELINE_BASIS*100);
    const previousDraft=state.poseDraftBeforePreview?C.copy(state.poseDraftBeforePreview):null;
    state.keyframeEditSession={
      actionId:state.timelineActionId,
      actionName,
      frameU:exact.u,
      frameId:exact.id||null,
      timeMs:state.time,
      poseId:node?.id||null,
      poseName:node?.name||null,
      isIndependent:!node,
      originalFrameSnapshot:C.snapshot(exact.pose,exact.visibility,exact.attachments),
      previousFrameSnapshot:prevFrame?C.snapshot(prevFrame.pose,prevFrame.visibility,prevFrame.attachments):null,
      previousFrameLabel:prevFrame?`${Math.round(prevFrame.u/C.TIMELINE_BASIS*100)}% 关键帧`+(prevNode?' · '+prevNode.name:''):null,
      showPreviousReference:false,
      previousDraft
    };
    history();
    state.poseDraftBeforePreview=null;
    state.sampledAttachmentTransforms=null;
    state.weaponId=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;state.effectGradientDrawMode=false;state.nodeFocus=null;
    clearSocketFlash();
    if(node){
      state.selected=node.id;reveal(node.id);
      state.lib.draft={...C.copy(node.snapshot),name:node.name,parentId:node.parentId,sourceId:node.id};
    }else{
      state.selected=null;
      state.lib.draft={...C.snapshot(exact.pose,exact.visibility,exact.attachments),name:`${actionName}_${pct}%`.slice(0,80),parentId:state.lib.draft.parentId??null,sourceId:null};
    }
    state.timeDirty=false;
    setViewMode('skeleton');
    if(node)requestAnimationFrame(()=>{q('tree')?.querySelector(`[data-node="${node.id}"]`)?.scrollIntoView({block:'nearest'});});
    notice(node?`已跳转到骨骼编辑 · 正在编辑姿势“${node.name}”`:`已跳转到骨骼编辑 · 正在编辑第 ${pct}% 独立关键帧，完成后点“保存并返回时间轴”直接写回`);
  }
  async function saveAndReturnFromKeyframeEdit(){
    const session=state.keyframeEditSession;
    if(!session||!state.ready||state.blocked)return;
    stop();
    const d=state.lib.draft;
    const pct=Math.round(session.frameU/C.TIMELINE_BASIS*100);
    const findTargetFrame=()=>(state.lib.timeline.frames||[]).find(f=>(session.frameId&&f.id===session.frameId)||f.u===session.frameU)||null;
    let returnNotice='';
    const restoreSafePreviousDraft=prevDraft=>{
      if(!prevDraft)return false;
      const safe=C.copy(prevDraft);
      if(safe.sourceId&&!state.lib.nodes.some(n=>n.id===safe.sourceId&&n.type==='pose'))safe.sourceId=null;
      if(safe.parentId&&!state.lib.nodes.some(n=>n.id===safe.parentId&&n.type==='group'))safe.parentId=null;
      state.lib.draft=safe;
      state.selected=safe.sourceId;
      return true;
    };
    if(!session.isIndependent||d.sourceId){
      const ok=await savePose(false);
      if(!ok)return;
      const savedNode=poseNodeFor(state.lib.draft.sourceId);
      const targetFrame=findTargetFrame();
      if(savedNode&&targetFrame&&(session.isIndependent||session.relinkedPoseId===savedNode.id||savedNode.id!==session.poseId)){
        history();
        targetFrame.poseId=savedNode.id;
        targetFrame.pose=C.copy(savedNode.snapshot.pose);
        targetFrame.visibility=C.copy(savedNode.snapshot.visibility);
        targetFrame.attachments=C.linkedAttachments(targetFrame.attachments,savedNode.snapshot.attachments);
        invalidateTimelineSample();
      }
      returnNotice=`已保存姿势“${savedNode?.name||d.name}”并返回第 ${pct}% 关键帧`;
    }else{
      const targetFrame=findTargetFrame();
      if(targetFrame){
        history();
        const snap=C.snapshot(d.pose,d.visibility,d.attachments);
        targetFrame.pose=C.copy(snap.pose);
        targetFrame.visibility=C.copy(snap.visibility);
        targetFrame.attachments=C.copy(snap.attachments);
        targetFrame.poseId=null;
        invalidateTimelineSample();
      }
      restoreSafePreviousDraft(session.previousDraft);
      returnNotice=`已将修改写回第 ${pct}% 独立关键帧并返回时间轴`;
    }
    state.keyframeEditSession=null;
    setViewMode('timeline');
    const targetTime=C.clamp(session.frameU/state.lib.timeline.timeBasis*state.lib.timeline.duration,0,state.lib.timeline.duration);
    state.time=targetTime;
    invalidateTimelineSample();
    applySampledPose(sampleTimeline(state.time));
    state.timeDirty=false;
    changed(returnNotice);
    await flush();
  }
  function cancelAndReturnFromKeyframeEdit(){
    const session=state.keyframeEditSession;
    if(!session)return;
    stop();
    if(session.previousDraft){
      const safe=C.copy(session.previousDraft);
      if(safe.sourceId&&!state.lib.nodes.some(n=>n.id===safe.sourceId&&n.type==='pose'))safe.sourceId=null;
      if(safe.parentId&&!state.lib.nodes.some(n=>n.id===safe.parentId&&n.type==='group'))safe.parentId=null;
      state.lib.draft=safe;
      state.selected=safe.sourceId;
    }else if(!session.isIndependent&&poseNodeFor(session.poseId)){
      const node=poseNodeFor(session.poseId);
      state.lib.draft={...C.copy(node.snapshot),name:node.name,parentId:node.parentId,sourceId:node.id};
      state.selected=node.id;
    }else{
      state.lib.draft={...C.copy(session.originalFrameSnapshot),name:'未命名姿势',parentId:null,sourceId:null};
      state.selected=null;
    }
    state.keyframeEditSession=null;
    state.timeDirty=false;
    state.sampledAttachmentTransforms=null;
    setViewMode('timeline');
    state.time=C.clamp(Number(session.timeMs)||0,0,state.lib.timeline.duration);
    invalidateTimelineSample();
    applySampledPose(sampleTimeline(state.time));
    state.generation++;schedule();
    render();
    notice('已放弃本次修改并返回时间轴');
  }
  function stopWeaponSwingPreview(){
    state.weaponEditorSwing=false;
    if(state.weaponEditorSwingRaf){cancelAnimationFrame(state.weaponEditorSwingRaf);state.weaponEditorSwingRaf=0;}
    const btn=q('wa-swing-toggle');
    if(btn){btn.setAttribute('aria-pressed','false');btn.classList.remove('sf-active');}
  }
  function setViewMode(mode){
    const nextMode=['timeline','skeleton','weapons','effects'].includes(mode)?mode:'skeleton';
    if(nextMode!==state.viewMode&&state.playing){if(state.turn)stop();else pauseTimelinePlayback('');}
    if(nextMode!=='weapons'&&state.weaponEditorSwing)stopWeaponSwingPreview();
    if(nextMode==='timeline'){
      if(state.keyframeEditSession&&state.viewMode==='skeleton'){
        const s=state.keyframeEditSession;
        if(s.previousDraft){
          const safe=C.copy(s.previousDraft);
          if(safe.sourceId&&!state.lib.nodes.some(n=>n.id===safe.sourceId&&n.type==='pose'))safe.sourceId=null;
          if(safe.parentId&&!state.lib.nodes.some(n=>n.id===safe.parentId&&n.type==='group'))safe.parentId=null;
          state.lib.draft=safe;
          state.selected=safe.sourceId;
        }
      }
      state.weaponDrag=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;
      state.effectGradientDrawMode=false;state.effectGradientDrag=null;
      state.keyframeEditSession=null;
    }
    if(nextMode==='timeline'&&state.viewMode==='skeleton'){
      state.poseDraftBeforePreview=C.copy(state.lib.draft);
      state.timeDirty=false;
      applySampledPose(sampleTimeline(state.time));
    }
    if(nextMode==='skeleton'&&state.viewMode==='timeline'&&state.poseDraftBeforePreview){
      state.lib.draft=state.poseDraftBeforePreview;
      state.poseDraftBeforePreview=null;
      state.sampledAttachmentTransforms=null;
      state.timeDirty=false;
    }
    if(nextMode!=='skeleton')clearSocketFlash();
    if(nextMode!==state.viewMode&&!q('frame-pose-picker').hidden)setFramePosePickerOpen(false);
    if(nextMode!==state.viewMode&&!q('tl-effect-library').hidden)setTimelineEffectLibraryOpen(false);
    if(nextMode!==state.viewMode&&q('tl-proc-library')&&!q('tl-proc-library').hidden)setProceduralLibraryOpen(false);
    if(nextMode!==state.viewMode&&q('weapon-gallery')&&!q('weapon-gallery').hidden)setWeaponGalleryOpen(false);
    if(nextMode!=='skeleton'){state.spacePanning=false;svg.classList.remove('sf-stage-pan-ready');}
    state.viewMode=nextMode;
    q('skeleton-view').hidden=state.viewMode!=='skeleton';
    q('timeline-view').hidden=state.viewMode!=='timeline';
    if(q('weapons-view'))q('weapons-view').hidden=state.viewMode!=='weapons';
    if(q('effects-view'))q('effects-view').hidden=state.viewMode!=='effects';
    q('pose-actions').hidden=state.viewMode!=='skeleton';
    q('timeline-actions').hidden=state.viewMode!=='timeline';
    for(const [id,key] of [['view-timeline','timeline'],['view-skeleton','skeleton'],['view-weapons','weapons'],['view-effects','effects']]){
      const tab=q(id);if(!tab)continue;
      tab.classList.toggle('sf-active',state.viewMode===key);
      tab.setAttribute('aria-selected',String(state.viewMode===key));
    }
    render({forceAll:true});
    if(state.viewMode==='timeline')requestAnimationFrame(drawTimelinePreview);
    else if(state.viewMode==='skeleton')requestAnimationFrame(()=>{const rect=svg.getBoundingClientRect();if(rect.width){state.width=Math.max(240,rect.width);state.height=Math.max(300,rect.height);draw();}});
    else if(state.viewMode==='weapons')requestAnimationFrame(renderWeaponEditorCanvas);
    else if(state.viewMode==='effects')requestAnimationFrame(renderEffectWorkspacePreview);
  }
  function setReferencePanelOpen(open){
    q('reference-panel-body').hidden=!open;
    q('reference-panel-toggle').textContent=open?'›':'‹';
    q('reference-panel-toggle').setAttribute('aria-expanded',String(open));
    q('reference-panel-toggle').setAttribute('aria-label',open?'收起位置参考':'展开位置参考');
    q('reference-panel-toggle').title=open?'收起位置参考':'展开位置参考';
    q('timeline-view').querySelector('.sf-timeline-preview-layout').classList.toggle('sf-reference-open',open);
    requestAnimationFrame(drawTimelinePreview);
  }
  let initialDomRendered=false;
  function render(options={}){
    const all=!state.ready||!initialDomRendered||options.forceAll===true;
    if(state.ready)initialDomRendered=true;
    renderWeapons();
    if(all||state.viewMode==='skeleton'){
      renderTree();renderLayers();renderReferences();
    }
    if(all||state.viewMode==='timeline'){
      renderFrames();renderTimelineEffectInspector();renderProceduralEffectInspector();renderFramePoses();renderTimelineActions();renderReferenceActions();
    }
    if(all||state.viewMode==='weapons'){
      renderWeaponWorkspace();
    }
    if(all||state.viewMode==='effects'){
      renderEffectWorkspace();
    }
    if(!q('tl-effect-library').hidden)renderTimelineEffectLibrary();
    syncInputs();syncNodeFocus();syncAllModernRanges();
    if(state.viewMode==='timeline')drawTimelinePreview();
    else if(state.viewMode==='skeleton')draw();
    syncStatus();
  }
  function setInput(id,value){if(document.activeElement!==q(id))q(id).value=String(value);}
  function syncInputs(){const p=current(),d=state.lib.draft,tl=state.lib.timeline,isTorso=state.bone==='torso',chain=isTorso?null:C.chains[C.defs[state.bone].chain],segment=segmentAt(),sampled=sampleTimeline(state.time),motion=sampled.rootMotion||C.rootMotionAt(tl,timelineU()),exact=exactFrameAt(),position=exact?framePosition(exact):sampled.position;
    const fullYaw=state.lib.editor?.allowFullYaw===true;
    const facingInput=q('facing');facingInput.min=fullYaw?'-180':'-90';facingInput.max=fullYaw?'180':'90';
    if(q('allow-full-yaw'))q('allow-full-yaw').checked=fullYaw;
    root.querySelectorAll('[data-full-yaw="true"]').forEach(btn=>{btn.hidden=!fullYaw;});
    setInput('name',d.name);setInput('facing',Math.round(p.yaw));setInput('bone',state.bone);
    setInput('angle',Math.round(C.displayAngle(p,state.bone)));setInput('length',Math.round(C.displayLength(p,state.bone)));
    q('bend').closest('label').hidden=isTorso;q('bend-scale').hidden=isTorso;q('flip').hidden=isTorso;
    if(chain){setInput('bend',Math.round(C.displayAngle(p,chain.lower)));q('bend-value').textContent=C.labels[chain.lower]+' '+Math.round(C.displayAngle(p,chain.lower))+'°';}
    const curve=(p[state.bone+'Curve']??0)*100;setInput('curve',curve);q('curve-value').textContent=C.labels[state.bone]+' '+(curve>0?'+':'')+Number(curve.toFixed(1))+'%';
    const locked=state.lib.editor.groundMode==='locked';q('ground-lock').setAttribute('aria-checked',String(locked));q('ground-mode-label').textContent=locked?'锁定地面':'自动贴脚';q('ground-lock').setAttribute('aria-label','地面模式：'+q('ground-mode-label').textContent);const kfPrevActive=Boolean(state.viewMode==='skeleton'&&state.keyframeEditSession?.showPreviousReference&&state.keyframeEditSession?.previousFrameSnapshot);q('reference').checked=state.lib.editor.showReference;q('reference-hint').hidden=!state.lib.editor.showReference&&!kfPrevActive;
    const referenceId=state.lib.editor.referencePoseId,isPose=state.lib.editor.referenceSource==='pose';q('reference-source').value=state.lib.editor.referenceSource;q('reference-pose').hidden=!isPose;q('reference-pose').value=referenceId||'';
    q('reference-pose').title=isPose?C.pathName(state.lib,referenceId)+' · 保留原动作和朝向，脚底对齐当前地面':'';q('reference-hint').title=kfPrevActive?'临时参考：'+(state.keyframeEditSession.previousFrameLabel||'上一关键帧'):isPose?'参考：'+C.pathName(state.lib,referenceId):'默认体型参考';
    syncReferencePosePicker();
    const yawLabel=Math.abs(p.yaw)>=172?'背面':p.yaw<-98?'左后侧':p.yaw<-82?'左侧面':p.yaw>98?'右后侧':p.yaw>82?'右侧面':Math.abs(p.yaw)<8?'正面':p.yaw<0?'左前侧':'右前侧';
    q('facing-value').textContent=yawLabel+' · '+Math.round(p.yaw)+'°';
    const hitReaction=activeTimelineAction()?.category==='hit',playbackEnd=Math.round(timelinePlaybackEnd());setInput('duration',tl.duration);if(q('duration-mode')){q('duration-mode').value=state.durationMode||'scale';q('duration-mode').disabled=state.playing||hitReaction;}if(q('loop-default')){q('loop-default').checked=tl.playback?.loop==='loop';q('loop-default').disabled=state.playing||state.blocked||hitReaction;}q('playback-speed').querySelectorAll('[data-playback-speed]').forEach(button=>{const active=Math.abs(Number(button.dataset.playbackSpeed)-(state.previewSpeed||1))<1e-7;button.setAttribute('aria-pressed',String(active));button.classList.toggle('sf-active',active);button.disabled=!state.ready||state.blocked;});q('time').max=String(tl.duration);setInput('time',Math.round(state.time));q('time-value').textContent=`${Math.round(state.time)} / ${tl.duration} ms · ${Math.round(timelineU()/tl.timeBasis*100)}%`+(playbackEnd!==tl.duration?` (末帧 ${playbackEnd}ms)`:'')+(hitReaction?' · 固定':'');
    const transition=C.normalizeTransition(segment.a?.transition);q('transition').value=transition.type;
    const strPct=Math.round((transition.strength??1)*100);
    if(q('transition-strength')){setInput('transition-strength',strPct);q('transition-strength').disabled=state.playing||!segment.hasNext||transition.type==='linear'||transition.type==='hold';}
    if(q('transition-strength-val'))q('transition-strength-val').textContent=strPct+'%';
    renderTransitionCurve(transition);
    const hasA=Number.isFinite(state.loopRange?.startU),hasB=Number.isFinite(state.loopRange?.endU);
    if(q('loop-set-a')){q('loop-set-a').classList.toggle('sf-active',hasA);q('loop-set-a').textContent=hasA?`A:${Math.round(state.loopRange.startU/tl.timeBasis*100)}%`:'设A';}
    if(q('loop-set-b')){q('loop-set-b').classList.toggle('sf-active',hasB);q('loop-set-b').textContent=hasB?`B:${Math.round(state.loopRange.endU/tl.timeBasis*100)}%`:'设B';}
    if(q('loop-clear-ab'))q('loop-clear-ab').hidden=!hasA&&!hasB;
    if(q('preview-next'))q('preview-next').checked=state.previewNextKeyframe===true;
    if(q('preview-outcome'))q('preview-outcome').value=state.previewOutcome||'none';
    if(q('jump-start'))q('jump-start').disabled=state.playing||state.time<=0;
    const refAction=selectedReferenceAction();
    if(q('apply-ref-last-pose')){
      const showAlign=Boolean(refAction&&activeTimelineAction()?.category==='active');
      q('apply-ref-last-pose').hidden=!showAlign;
      q('apply-ref-last-pose').disabled=state.playing||state.blocked||!refAction;
    }
    setInput('motion-mode',motion.mode);setInput('motion-progress',Number(motion.progress.toFixed(3)));setInput('motion-lateral',Number(motion.lateral.toFixed(3)));setInput('motion-vertical',Number(motion.vertical.toFixed(3)));
    const framePoseValue=state.framePosePreviewActive&&exact?state.framePosePreviewId:(exact?.poseId||''),framePoseSelect=q('frame-pose');framePoseSelect.value=framePoseValue||'';framePoseSelect.title=framePoseSelect.selectedOptions[0]?.textContent||'';syncFramePosePicker(framePoseSelect.value);setInput('frame-progress',Number(position.progress.toFixed(3)));setInput('frame-lateral',Number(position.lateral.toFixed(3)));setInput('frame-vertical',Number(position.vertical.toFixed(3)));
    const preview=C.normalizePreviewContext(tl.previewContext);q('preview-previous').checked=previewPreviousEnabled(tl);q('guide-ground').checked=preview.guides.ground;q('guide-formations').checked=preview.guides.formation;
    setInput('anchor-actor-x',Math.round(preview.anchors.actor.x*100));setInput('anchor-target-x',Math.round(preview.anchors.target.x*100));setInput('anchor-actor-facing',preview.anchors.actor.facing);setInput('anchor-target-facing',preview.anchors.target.facing);
    const timelinePlaying=state.playing&&!state.turn,loopEnabled=tl.playback?.loop==='loop',loopPlaying=timelinePlaying&&state.playbackMode==='loop';q('play-icon').innerHTML=playIcon(timelinePlaying);q('play').setAttribute('aria-label',timelinePlaying?'暂停':'播放');q('play').title=timelinePlaying?'暂停（空格）':'播放（空格）';q('loop').classList.toggle('sf-active',loopEnabled);q('loop').setAttribute('aria-pressed',String(loopEnabled));q('loop').setAttribute('aria-label',loopPlaying?'循环播放：暂停':loopEnabled?'循环播放：播放':'循环播放：开始');q('loop').title=loopPlaying?'循环播放：暂停':loopEnabled?'循环播放：播放':'循环播放：开始';q('turn').textContent=state.turn?'停止转身':(fullYaw?'预览 360° 转身':'预览 180° 转身');
    const previous=keyframeTarget(-1),next=keyframeTarget(1);q('prev-frame').disabled=state.playing||previous===null;q('next-frame').disabled=state.playing||next===null;
    for(const id of ['facing','angle','length','bend','curve','curve-natural','bone','record','duration','flip','transition','motion-mode','motion-progress','motion-lateral','motion-vertical','record-motion','marker-name','marker-kind','add-marker','frame-pose','frame-progress','frame-lateral','frame-vertical','record-frame-position'])q(id).disabled=state.playing;
    q('length').disabled=state.playing||state.lockBoneLengths;
    if(q('all-joints'))q('all-joints').checked=state.alwaysShowJoints;
    if(q('lock-lengths'))q('lock-lengths').checked=state.lockBoneLengths;
    if(q('mirror-pose'))q('mirror-pose').disabled=state.playing||state.blocked;
    if(q('fk-mode')){q('fk-mode').classList.toggle('sf-active',state.fkMode);q('fk-mode').setAttribute('aria-pressed',String(state.fkMode));q('fk-mode').disabled=state.playing||state.blocked;}
    if(q('pin-left-foot')){q('pin-left-foot').classList.toggle('sf-active',state.pinLeftFoot);q('pin-left-foot').setAttribute('aria-pressed',String(state.pinLeftFoot));q('pin-left-foot').disabled=state.playing||state.blocked;}
    if(q('pin-right-foot')){q('pin-right-foot').classList.toggle('sf-active',state.pinRightFoot);q('pin-right-foot').setAttribute('aria-pressed',String(state.pinRightFoot));q('pin-right-foot').disabled=state.playing||state.blocked;}
    for(const id of ['reset-bone-len','reset-all-lens','reset-root'])if(q(id))q(id).disabled=state.playing||state.blocked;
    q('duration').disabled=state.playing||hitReaction;
    q('bend').disabled=state.playing||isTorso;q('flip').disabled=state.playing||isTorso;
    q('frame-pose').disabled=state.playing||!exact;q('frame-pose-picker-toggle').disabled=state.playing||!exact;q('record-frame-position').disabled=state.playing||!exact;
    if(q('edit-frame-pose')){
      const linkedNode=exact?poseNodeFor(exact.poseId):null;
      q('edit-frame-pose').disabled=state.playing||state.blocked||!exact;
      q('edit-frame-pose').title=!exact?'请先定位到一个已有关键帧':linkedNode?`跳转到骨骼编辑页修改姿势“${linkedNode.name}”（保存后自动同步全部引用帧）`:'跳转到骨骼编辑页修改当前独立关键帧（保存并返回后直接写回此帧）';
    }
    renderKeyframeEditBanner();
    q('transition').disabled=state.playing||!segment.hasNext;q('record-motion').disabled=state.playing;
    const attackHint=q('attack-point-hint'),attackMarker=attackPointMarkerForFrame(exact),hasAttackPoint=Boolean(attackMarker),showAttackPoint=attackPointEnabled()||hasAttackPoint;
    const attackType=hasAttackPoint?C.attackPointType(attackMarker):null,attackRegion=hasAttackPoint?C.attackPointRegion(attackMarker):null;
    q('attack-point-choices').hidden=!showAttackPoint;attackHint.hidden=!showAttackPoint;
    for(const [type,region,label] of [['melee','head','近战·头部'],['melee','torso','近战·躯干'],['melee','lower','近战·下盘'],['ranged',null,'远程']]){
      const button=q('attack-point-'+(type==='ranged'?'ranged':`melee-${region}`)),selected=attackType===type&&(type==='ranged'||attackRegion===region);
      button.disabled=state.playing||state.blocked||!exact||(hasAttackPoint&&!selected);
      button.textContent=`${selected?'删除':'增加'}${label}攻击点`;
      button.setAttribute('aria-pressed',String(selected));
      button.title=!exact?'请先定位到一个已有关键帧':hasAttackPoint&&!selected?'当前关键帧已有攻击点，请先删除':selected?'删除当前关键帧的攻击点':'攻击点与当前关键帧绑定，可在预览画布自由拖动';
    }
    attackHint.textContent=!attackPointEnabled()?(activeTimelineAction()?.category==='active'?'起手与收招片段不含攻击点；可在特效轴添加光效与残影':'当前动作不是主动动作，可调整或删除已有攻击点'):!exact?'请先选中已有关键帧':attackType==='ranged'?'远程点在此帧结算，不校准贴身；紫色菱形可拖动':attackType==='melee'?`近战·${C.HIT_REGION_LABELS[attackRegion]||'躯干'}点对齐目标近侧身体竖线；紫色菱形可拖动`:'当前关键帧可设置头部、躯干、下盘或远程攻击点';
  }
  const svg=q('stage'),socketFlashSvg=q('socket-flash'),timelineSvg=q('timeline-preview'),NS='http://www.w3.org/2000/svg';
  const currentAttachments=()=>state.turn?.attachments||state.lib.draft.attachments||[];
  function el(name,attrs={}){const node=document.createElementNS(NS,name);for(const[k,v]of Object.entries(attrs))node.setAttribute(k,String(v));return node;}
  function screen(pt){const v=state.view;return{x:v.x+pt.x*v.scale,y:v.y+pt.y*v.scale};}
  let socketFlashTimeout=0;
  function clearSocketFlash(){clearTimeout(socketFlashTimeout);socketFlashTimeout=0;socketFlashSvg.replaceChildren();}
  function updateSocketFlashPosition(){
    const marker=socketFlashSvg.querySelector('[data-socket-flash]');if(!marker)return;
    const socketId=marker.dataset.socketId,point=C.rig(current())[socketId];if(!point){clearSocketFlash();return;}
    const headRadius=C.bodyProfile.headRadius*(C.silhouetteProfile?.headScale??1);
    const position=screen(point),radius=socketId==='head'?Math.max(12,headRadius*state.view.scale+3):Math.max(10,11*state.view.scale);
    socketFlashSvg.setAttribute('viewBox',`0 0 ${state.width} ${state.height}`);
    marker.setAttribute('cx',String(position.x));marker.setAttribute('cy',String(position.y));marker.setAttribute('r',String(radius));
  }
  function flashSocket(socketId){
    if(state.viewMode!=='skeleton'||!(C.attachmentSocketIds||[]).includes(socketId)){clearSocketFlash();return;}
    clearSocketFlash();const marker=el('circle',{class:'sf-socket-flash-marker','data-socket-flash':'','data-socket-id':socketId});
    socketFlashSvg.append(marker);updateSocketFlashPosition();
    marker.addEventListener('animationend',()=>{if(socketFlashSvg.firstChild===marker)clearSocketFlash();},{once:true});
    socketFlashTimeout=setTimeout(()=>{if(socketFlashSvg.firstChild===marker)clearSocketFlash();},1300);
  }
  function world(e){const r=svg.getBoundingClientRect(),v=state.view;return{x:(e.clientX-r.left-v.x)/v.scale,y:(e.clientY-r.top-v.y)/v.scale};}
  function assetViewBox(asset){const value=Array.isArray(asset?.viewBox)&&asset.viewBox.length===4?asset.viewBox.map(Number):[0,0,100,100];return value.every(Number.isFinite)&&value[2]>0&&value[3]>0?value:[0,0,100,100];}
  let svgMeasureHost=null;
  const assetContentBoundsCache=new Map();
  function ensureSvgMeasureHost(){
    if(svgMeasureHost&&svgMeasureHost.isConnected)return svgMeasureHost;
    svgMeasureHost=el('svg',{width:'0',height:'0',overflow:'visible','aria-hidden':'true'});
    svgMeasureHost.style.cssText='position:fixed;left:-99999px;top:-99999px;width:0;height:0;visibility:hidden;pointer-events:none;overflow:visible;';
    document.body.append(svgMeasureHost);
    return svgMeasureHost;
  }
  function parseSvgRawViewBox(source,fallback=[0,0,100,100]){
    const attr=source?.getAttribute?.('viewBox');
    if(attr){
      const parts=attr.trim().split(/[\s,]+/).map(Number);
      if(parts.length===4&&parts.every(Number.isFinite)&&parts[2]>0&&parts[3]>0)return parts;
    }
    const w=parseFloat(source?.getAttribute?.('width')||'');
    const h=parseFloat(source?.getAttribute?.('height')||'');
    if(Number.isFinite(w)&&w>0&&Number.isFinite(h)&&h>0)return [0,0,w,h];
    return fallback;
  }
  function measureSvgElementBBox(source,viewBox){
    if(!source||typeof document==='undefined'||!document.body)return null;
    const host=ensureSvgMeasureHost();
    const copyRoot=document.importNode(source,true);
    copyRoot.setAttribute('x','0');
    copyRoot.setAttribute('y','0');
    copyRoot.setAttribute('width',String(viewBox[2]));
    copyRoot.setAttribute('height',String(viewBox[3]));
    if(!copyRoot.getAttribute('viewBox'))copyRoot.setAttribute('viewBox',viewBox.join(' '));
    copyRoot.setAttribute('overflow','visible');
    host.append(copyRoot);
    let bbox=null;
    try{
      // Hide invisible artboard placeholder rects (fill:none & stroke:none) so Figma/Sketch exports still get tight bounds
      for(const rect of copyRoot.querySelectorAll('rect')){
        const cs=window.getComputedStyle(rect);
        if(cs&&(cs.fill==='none'||cs.fillOpacity==='0')&&(cs.stroke==='none'||cs.strokeOpacity==='0'||cs.strokeWidth==='0px')){
          rect.setAttribute('display','none');
        }
      }
      const raw=copyRoot.getBBox();
      if(raw&&Number.isFinite(raw.x)&&Number.isFinite(raw.y)&&Number.isFinite(raw.width)&&Number.isFinite(raw.height)&&(raw.width>0||raw.height>0)){
        bbox={x:raw.x,y:raw.y,width:raw.width,height:raw.height};
      }
    }catch(_){}
    copyRoot.remove();
    return bbox;
  }
  function assetContentBounds(asset){
    const vb=assetViewBox(asset);
    const fallback={x:vb[0],y:vb[1],width:vb[2],height:vb[3]};
    if(!asset?.svg)return fallback;
    const key=`${asset.id||''}:${asset.sha256||''}:${asset.svg.length}`;
    if(assetContentBoundsCache.has(key))return assetContentBoundsCache.get(key);
    const source=parsedSvgTemplate(asset.svg);
    const bbox=source?measureSvgElementBBox(source,vb):null;
    let result=fallback;
    if(bbox){
      const pad=Math.min(Math.max(bbox.width,bbox.height)*0.02,4);
      const minX=bbox.x-pad;
      const minY=bbox.y-pad;
      const w=Math.max(4,bbox.width+pad*2);
      const h=Math.max(4,bbox.height+pad*2);
      if(Number.isFinite(minX)&&Number.isFinite(minY)&&w>0&&h>0){
        result={x:minX,y:minY,width:w,height:h};
      }
    }
    if(assetContentBoundsCache.size>400)assetContentBoundsCache.clear();
    assetContentBoundsCache.set(key,result);
    return result;
  }
  function trimSvgViewBoxToContent(svgText){
    try{
      const parsed=new DOMParser().parseFromString(svgText,'image/svg+xml');
      const source=parsed.documentElement;
      if(!source||source.localName!=='svg'||parsed.querySelector('parsererror'))return {svg:svgText,trimmed:false};
      const vb=parseSvgRawViewBox(source,[0,0,100,100]);
      const bbox=measureSvgElementBBox(source,vb);
      if(!bbox)return {svg:svgText,trimmed:false,originalBox:vb};
      const pad=Math.max(1,Math.min(Math.max(bbox.width,bbox.height)*0.03,6));
      const tx=Number((bbox.x-pad).toFixed(2));
      const ty=Number((bbox.y-pad).toFixed(2));
      const tw=Number(Math.max(2,bbox.width+pad*2).toFixed(2));
      const th=Number(Math.max(2,bbox.height+pad*2).toFixed(2));
      const meaningful=tw<vb[2]*0.96||th<vb[3]*0.96||Math.abs(tx-vb[0])>2||Math.abs(ty-vb[1])>2;
      if(!meaningful)return {svg:svgText,trimmed:false,originalBox:vb,trimmedBox:vb};
      source.setAttribute('viewBox',`${tx} ${ty} ${tw} ${th}`);
      if(source.hasAttribute('width'))source.setAttribute('width',String(tw));
      if(source.hasAttribute('height'))source.setAttribute('height',String(th));
      const styleAttr=source.getAttribute('style');
      if(styleAttr&&/enable-background/i.test(styleAttr)){
        const cleaned=styleAttr.replace(/enable-background\s*:[^;]+;?/ig,'').trim();
        if(cleaned)source.setAttribute('style',cleaned);else source.removeAttribute('style');
      }
      const serialized=new XMLSerializer().serializeToString(source);
      return {svg:serialized,trimmed:true,originalBox:vb,trimmedBox:[tx,ty,tw,th]};
    }catch(_){
      return {svg:svgText,trimmed:false};
    }
  }
  function weaponWorld(attachment,pose=current()){return C.attachmentWorldTransform?C.attachmentWorldTransform(pose,attachment):{x:pose.x+(attachment.transform?.x||0),y:pose.y+(attachment.transform?.y||0),rotation:attachment.transform?.rotation||0,scaleX:attachment.transform?.scaleX||1,scaleY:attachment.transform?.scaleY||1};}
  function renderedWeaponWorld(attachment,pose=current()){const sampled=state.turn?null:state.sampledAttachmentTransforms?.find(item=>item.id===attachment.id);return sampled?.world||weaponWorld(attachment,pose);}
  let renderedSvgSerial=0;
  function isolateSvgIds(rootNode){
    const prefix='sf-svg-'+(++renderedSvgSerial)+'-',rootId=prefix+'root',ids=new Map();
    for(const node of [rootNode,...rootNode.querySelectorAll('[id]')]){const old=node.getAttribute('id');if(old){const next=node===rootNode?rootId:prefix+old;ids.set(old,next);node.setAttribute('id',next);}}
    rootNode.setAttribute('id',rootId);
    const rewrite=value=>String(value).replace(/url\(\s*(['"]?)#([^)'"\s]+)\1\s*\)/g,(match,quote,id)=>ids.has(id)?`url(${quote}#${ids.get(id)}${quote})`:match);
    const escapeRegex=value=>String(value).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
    const scopeStyle=style=>{
      try{
        const sheet=new CSSStyleSheet();sheet.replaceSync(rewrite(style.textContent));
        const scope=rules=>{for(const rule of rules){
          if(rule.type===CSSRule.STYLE_RULE){
            let selector=rule.selectorText.replace(/:root\b/g,'#'+rootId);
            for(const [oldId,newId] of ids)selector=selector.replace(new RegExp('#'+escapeRegex(oldId)+'(?![\\w-])','g'),'#'+newId);
            rule.selectorText=`#${rootId}:is(${selector}), #${rootId} :is(${selector})`;
          }else if(rule.cssRules&&rule.type!==CSSRule.KEYFRAMES_RULE)scope(rule.cssRules);
        }};
        scope(sheet.cssRules);style.textContent=[...sheet.cssRules].map(rule=>rule.cssText).join('\n');
      }catch(_){style.remove();}
    };
    for(const node of [rootNode,...rootNode.querySelectorAll('*')]){
      for(const attr of [...node.attributes]){
        let next=rewrite(attr.value);
        if((attr.name==='href'||attr.name==='xlink:href')&&next.startsWith('#')&&ids.has(next.slice(1)))next='#'+ids.get(next.slice(1));
        if(next!==attr.value)node.setAttributeNS(attr.namespaceURI,attr.name,next);
      }
      if(node.localName==='style')scopeStyle(node);
    }
  }
  const parsedSvgTemplateCache=new Map();
  function parsedSvgTemplate(svgText){
    if(!svgText)return null;
    if(parsedSvgTemplateCache.has(svgText))return parsedSvgTemplateCache.get(svgText);
    const parsed=new DOMParser().parseFromString(svgText,'image/svg+xml'),source=parsed.documentElement;
    if(!source||source.localName!=='svg')return null;
    if(parsedSvgTemplateCache.size>250)parsedSvgTemplateCache.clear();
    parsedSvgTemplateCache.set(svgText,source);
    return source;
  }
  function weaponSvgNode(attachment,worldValue,map,scaleFactor=1,extraClass=''){
    const effect=attachmentKind(attachment)==='effect',asset=state.assets[attachment.assetId],group=el('g',{class:`${effect?'sf-effect':'sf-weapon'} ${extraClass}`.trim(),'data-weapon':attachment.id,'data-weapon-asset':attachment.assetId,'aria-label':attachment.name||(effect?'特效':'武器')}),point=map({x:worldValue.x,y:worldValue.y});
    if(effect){group.setAttribute('data-effect',attachment.id);group.setAttribute('opacity',String(C.clamp(Number(attachment.opacity??1),0,1)));}
    const flipX=attachment.flipX===true?-1:1,flipY=attachment.flipY===true?-1:1;
    group.setAttribute('transform',`translate(${point.x} ${point.y}) rotate(${worldValue.rotation||0}) scale(${(worldValue.scaleX??1)*scaleFactor*flipX} ${(worldValue.scaleY??1)*scaleFactor*flipY})`);
    if(!asset?.svg){group.append(el('rect',{x:-35,y:-8,width:70,height:16,rx:5,class:'sf-weapon-missing'}));return group;}
    try{
      const source=parsedSvgTemplate(asset.svg);if(!source)throw new Error('SVG 根元素无效');
      const viewBox=assetViewBox(asset),pivot=attachment.pivot||{x:.5,y:.5},localX=-viewBox[2]*pivot.x,localY=-viewBox[3]*pivot.y,copyRoot=document.importNode(source,true);copyRoot.setAttribute('x',String(localX));copyRoot.setAttribute('y',String(localY));copyRoot.setAttribute('width',String(viewBox[2]));copyRoot.setAttribute('height',String(viewBox[3]));copyRoot.setAttribute('overflow','visible');isolateSvgIds(copyRoot);
      if(effect&&attachment.gradient?.enabled){
        const id='sf-effect-alpha-'+(++renderedSvgSerial),gradientId=id+'-gradient',maskId=id+'-mask',start=attachment.gradient.start||{x:0,y:.5},end=attachment.gradient.end||{x:1,y:.5};
        const defs=el('defs'),linear=el('linearGradient',{id:gradientId,gradientUnits:'userSpaceOnUse',x1:localX+viewBox[2]*start.x,y1:localY+viewBox[3]*start.y,x2:localX+viewBox[2]*end.x,y2:localY+viewBox[3]*end.y});
        linear.append(el('stop',{offset:'0%','stop-color':'white','stop-opacity':1}),el('stop',{offset:'100%','stop-color':'white','stop-opacity':0}));
        const mask=el('mask',{id:maskId,maskUnits:'userSpaceOnUse',maskContentUnits:'userSpaceOnUse',x:localX,y:localY,width:viewBox[2],height:viewBox[3],style:'mask-type:alpha'});
        mask.append(el('rect',{x:localX,y:localY,width:viewBox[2],height:viewBox[3],fill:`url(#${gradientId})`}));defs.append(linear,mask);group.append(defs);
        const masked=el('g',{mask:`url(#${maskId})`});masked.append(copyRoot);group.append(masked);
      }else group.append(copyRoot);
    }catch(_){group.append(el('rect',{x:-35,y:-8,width:70,height:16,rx:5,class:'sf-weapon-missing'}));}
    return group;
  }
  function weaponCorners(attachment,worldValue,scaleFactor=1){
    const asset=state.assets[attachment.assetId],viewBox=assetViewBox(asset),bounds=assetContentBounds(asset),pivot=attachment.pivot||{x:.5,y:.5},x0=(bounds.x-viewBox[0])-viewBox[2]*pivot.x,y0=(bounds.y-viewBox[1])-viewBox[3]*pivot.y,x1=x0+bounds.width,y1=y0+bounds.height,local=[[x0,y0],[x1,y0],[x1,y1],[x0,y1]],angle=C.rad(worldValue.rotation||0),cos=Math.cos(angle),sin=Math.sin(angle),sx=(worldValue.scaleX??1)*scaleFactor*(attachment.flipX===true?-1:1),sy=(worldValue.scaleY??1)*scaleFactor*(attachment.flipY===true?-1:1);
    return local.map(([x,y])=>({x:worldValue.x+(x*sx)*cos-(y*sy)*sin,y:worldValue.y+(x*sx)*sin+(y*sy)*cos}));
  }
  function drawWeaponSelection(target,attachment,worldValue,map,scaleFactor=1){
    if(!attachment||state.weaponId!==attachment.id||!state.weaponTransformMode)return;
    const corners=weaponCorners(attachment,worldValue,scaleFactor).map(map),group=el('g',{class:'sf-weapon-transform-box','data-weapon-transform-group':attachment.id});
    group.append(el('polygon',{points:corners.map(point=>`${point.x},${point.y}`).join(' '),'data-weapon-transform':'move','data-weapon-id':attachment.id}));
    const handles=[...corners.map((point,index)=>({point,index})),...corners.map((point,index)=>({point:{x:(point.x+corners[(index+1)%4].x)/2,y:(point.y+corners[(index+1)%4].y)/2},index:index+4}))];
    for(const handle of handles)group.append(el('circle',{cx:handle.point.x,cy:handle.point.y,r:6,class:'sf-weapon-transform-handle','data-weapon-transform':'scale','data-weapon-handle':handle.index,'data-weapon-id':attachment.id}));
    const top={x:(corners[0].x+corners[1].x)/2,y:(corners[0].y+corners[1].y)/2},dx=top.x-((corners[2].x+corners[3].x)/2),dy=top.y-((corners[2].y+corners[3].y)/2),length=Math.max(1,Math.hypot(dx,dy)),rotation={x:top.x+dx/length*26,y:top.y+dy/length*26};
    group.append(el('line',{x1:top.x,y1:top.y,x2:rotation.x,y2:rotation.y,class:'sf-weapon-transform-line'}));group.append(el('circle',{cx:rotation.x,cy:rotation.y,r:6,class:'sf-weapon-transform-rotate','data-weapon-transform':'rotate','data-weapon-id':attachment.id}));
    const pivot=map({x:worldValue.x,y:worldValue.y});group.append(el('circle',{cx:pivot.x,cy:pivot.y,r:5,class:'sf-weapon-transform-pivot','data-weapon-transform':'pivot','data-weapon-id':attachment.id}));target.append(group);
  }
  function drawWeaponAnchorMarker(target,attachment,worldValue,map){
    if(!attachment||state.weaponId!==attachment.id||state.weaponTransformMode||state.playing||attachment.locked)return;
    const isPinned=attachment.binding?.mode==='bone'&&attachment.binding?.pinToSocket===true;
    const pivot=map({x:worldValue.x,y:worldValue.y});
    const group=el('g',{class:'sf-weapon-anchor-marker'+(isPinned?' sf-weapon-anchor-pinned':''),'data-weapon-anchor-group':attachment.id});
    group.append(
      el('line',{x1:pivot.x-10,y1:pivot.y,x2:pivot.x+10,y2:pivot.y,class:'sf-weapon-anchor-cross'}),
      el('line',{x1:pivot.x,y1:pivot.y-10,x2:pivot.x,y2:pivot.y+10,class:'sf-weapon-anchor-cross'}),
      el('circle',{cx:pivot.x,cy:pivot.y,r:7,class:'sf-weapon-anchor-ring','data-weapon-anchor':'pivot','data-weapon-id':attachment.id}),
      el('circle',{cx:pivot.x,cy:pivot.y,r:2.4,class:'sf-weapon-anchor-core'})
    );
    const title=el('title');
    title.textContent=isPinned
      ? `锚点（已贴紧${socketLabel(attachment.binding.socketId)}）：拖动调整握点位置；拖动武器主体绕挂点旋转`
      : '锚点：拖动可直接调整握柄／旋转中心（画面不跳动）';
    group.append(title);
    target.append(group);
  }
  function effectGradientWorldPoint(attachment,worldValue,point){
    const box=assetViewBox(state.assets[attachment.assetId]),pivot=attachment.pivot||{x:.5,y:.5},localX=box[2]*(point.x-pivot.x),localY=box[3]*(point.y-pivot.y),angle=C.rad(worldValue.rotation||0),cos=Math.cos(angle),sin=Math.sin(angle),sx=(worldValue.scaleX||1)*(attachment.flipX===true?-1:1),sy=(worldValue.scaleY||1)*(attachment.flipY===true?-1:1);
    return{x:worldValue.x+localX*sx*cos-localY*sy*sin,y:worldValue.y+localX*sx*sin+localY*sy*cos};
  }
  function effectGradientLocalPoint(attachment,worldValue,point){
    const box=assetViewBox(state.assets[attachment.assetId]),pivot=attachment.pivot||{x:.5,y:.5},angle=-C.rad(worldValue.rotation||0),dx=point.x-worldValue.x,dy=point.y-worldValue.y,sx=(worldValue.scaleX||1)*(attachment.flipX===true?-1:1),sy=(worldValue.scaleY||1)*(attachment.flipY===true?-1:1);
    return{x:C.clamp(((dx*Math.cos(angle)-dy*Math.sin(angle))/(sx||1))/box[2]+pivot.x,0,1),y:C.clamp(((dx*Math.sin(angle)+dy*Math.cos(angle))/(sy||1))/box[3]+pivot.y,0,1)};
  }
  function drawEffectGradientGuide(target,attachment,worldValue,map){
    if(!state.effectGradientDrawMode||selectedEffect()?.id!==attachment.id||!attachment.gradient?.enabled)return;
    const corners=weaponCorners(attachment,worldValue).map(map),group=el('g',{class:'sf-effect-gradient-guide','data-effect-gradient-guide':attachment.id});
    group.append(el('polygon',{points:corners.map(point=>`${point.x},${point.y}`).join(' '),'data-effect-gradient-area':attachment.id,'aria-label':'在特效范围内拖线设置线性渐隐'}));
    const start=map(effectGradientWorldPoint(attachment,worldValue,attachment.gradient.start)),end=map(effectGradientWorldPoint(attachment,worldValue,attachment.gradient.end));
    group.append(el('line',{x1:start.x,y1:start.y,x2:end.x,y2:end.y,class:'sf-effect-gradient-line'}));
    group.append(el('circle',{cx:start.x,cy:start.y,r:8,class:'sf-effect-gradient-handle sf-effect-gradient-start','data-effect-gradient-handle':'start','data-effect-id':attachment.id,'aria-label':'完全显示端'}));
    group.append(el('circle',{cx:end.x,cy:end.y,r:8,class:'sf-effect-gradient-handle sf-effect-gradient-end','data-effect-gradient-handle':'end','data-effect-id':attachment.id,'aria-label':'完全透明端'}));
    target.append(group);
  }
  function focusForHit(hit){
    const handle=C.handleDefs[hit.id];
    if(hit.kind==='stretch'||hit.kind==='curve')return {type:'bone',id:hit.id};
    if(handle?.bone)return {type:'bone',id:handle.bone};
    if(hit.id==='head')return {type:'head',id:'head'};
    if(hit.id==='neck'||hit.id==='hip')return {type:'torso',id:'torso'};
    return null;
  }
  function nodeVisible(kind,id){
    if(state.lockBoneLengths&&kind==='stretch')return false;
    if(state.alwaysShowJoints&&kind==='joint')return true;
    const focus=state.nodeFocus;if(!focus)return kind==='joint';
    if(focus.type==='bone')return kind==='stretch'||kind==='curve'?id===focus.id:focus.id==='torso'&&(id==='neck'||id==='hip')||C.handleDefs[id]?.bone===focus.id;
    if(focus.type==='head')return kind==='joint'&&id==='head';
    return (kind==='joint'&&(id==='neck'||id==='hip'))||((kind==='stretch'||kind==='curve')&&id==='torso');
  }
  function syncNodeFocus(){
    const focus=state.nodeFocus,base=!focus?'全部关节点 · 点击节点显示相关控制':focus.type==='bone'?(C.labels[focus.id]+'相关节点 · 点击空白显示关节点'):focus.type==='head'?'头部相关节点 · 点击空白显示关节点':'躯干相关节点 · 点击空白显示关节点';
    const tags=[];
    if(state.fkMode)tags.push('纯 FK 旋转');
    if(state.pinLeftFoot&&state.pinRightFoot)tags.push('双脚已钉');
    else if(state.pinLeftFoot)tags.push('左脚已钉');
    else if(state.pinRightFoot)tags.push('右脚已钉');
    if(state.lockBoneLengths)tags.push('骨长锁定');
    q('node-mode').textContent=tags.length?`${base} · [${tags.join(' / ')}]`:base;
    q('node-mode').dataset.focus=focus?focus.type:'all';
    svg.classList.toggle('sf-fk-active',state.fkMode);
  }
  function fit(){if(state.drag||state.sliderActive)return;const points=[],floorY=C.groundY(state.lib,current()),reference=C.referenceSnapshot(state.lib,current(),floorY).pose;
    // In Skeleton Mode, fit only to the current pose, its attachments, and reference
    // so unrelated timeline actions cannot shrink or shift the stage.
    const poses=state.viewMode==='timeline'?[current(),...state.lib.timeline.frames.map(f=>f.pose),reference]:[current(),reference];
    for(const p of poses){
      const j=C.rig(p);for(const [id,pt]of Object.entries(j)){const radius=Math.hypot(pt.x-p.x,pt.z)+(id==='head'?C.bodyProfile.headRadius+15:0),verticalPadding=id==='head'?C.bodyProfile.headRadius+3:22;points.push({x:p.x-radius,y:pt.y-verticalPadding},{x:p.x+radius,y:pt.y+verticalPadding});}
      for(const bone of ['torso',...C.boneKeys]){const g=C.curveGeometry(p,bone,j),radius=Math.hypot(g.control.x-p.x,g.control.z);points.push({x:p.x-radius,y:g.control.y},{x:p.x+radius,y:g.control.y});}
    }
    if(state.viewMode==='skeleton'){
      for(const att of currentAttachments()){
        if(att.visible===false)continue;
        const w=weaponWorld(att);if(!w)continue;
        for(const c of weaponCorners(att,w))points.push({x:c.x,y:c.y});
      }
    }
    const bottom=Math.max(225,floorY+90,...points.map(p=>p.y+40)),top=Math.min(-145,...points.map(p=>p.y)),left=Math.min(-105,...points.map(p=>p.x)),right=Math.max(105,...points.map(p=>p.x));
    const topInset=root.querySelector('.sf-stage-tools').offsetHeight+16,bottomInset=q('stage-footer').offsetHeight+12;
    const scale=Math.max(.05,Math.min(1.35,(state.width-86)/(right-left+40),Math.max(1,state.height-topInset-bottomInset)/(bottom-top+30)));
    const zoom=state.lib.editor.zoomPercent/100,cx=state.width/2,cy=state.height/2;
    const x=cx-(left+right)/2*scale,y=(topInset+state.height-bottomInset)/2-(top+bottom)/2*scale;
    state.view={scale:scale*zoom,x:cx+(x-cx)*zoom+(state.canvasPan?.previewX??state.lib.editor.zoomOffsetX)*state.width,y:cy+(y-cy)*zoom+(state.canvasPan?.previewY??state.lib.editor.zoomOffsetY)*state.height};
  }
  const zoomSteps=[25,50,75,100,125,150,200,250,300,400];
  function syncZoom(){const zoom=state.lib.editor.zoomPercent,disabled=!state.ready||state.blocked||Boolean(state.drag);
    q('zoom-value').textContent=zoom+'%';q('zoom-out').disabled=disabled||zoom<=25;q('zoom-in').disabled=disabled||zoom>=400;q('zoom-reset').disabled=disabled;
  }
  function zoomTo(percent,anchor={x:state.width/2,y:state.height/2},reset=false,wheel=false){
    if(!state.ready||state.blocked||state.drag)return;
    const editor=state.lib.editor,zoom=C.clamp(Math.round(percent),25,400),ratio=zoom/editor.zoomPercent;
    const offset=(axis,size)=>reset?0:C.clamp((anchor[axis]-size/2-(anchor[axis]-size/2-editor[axis==='x'?'zoomOffsetX':'zoomOffsetY']*size)*ratio)/size,-20,20);
    const patch={zoomPercent:zoom,zoomOffsetX:offset('x',state.width),zoomOffsetY:offset('y',state.height)};
    if(Object.keys(patch).every(key=>patch[key]===editor[key]))return;
    // View zoom is navigation, not an edit; keep Undo/Redo stack intact.
    state.lib=C.applyOperations(state.lib,[{type:'editor.update',patch}]);state.generation++;schedule();draw();syncStatus();
  }
  svg.addEventListener('wheel',e=>{
    e.preventDefault();if(!e.deltaY)return;
    const r=svg.getBoundingClientRect(),delta=C.clamp(e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?state.height:1),-200,200);
    const zoom=state.lib.editor.zoomPercent,next=zoom*Math.exp(-delta*.002);
    zoomTo(Math.round(next)===zoom?zoom-Math.sign(delta):next,{x:e.clientX-r.left,y:e.clientY-r.top},false,true);
  },{passive:false});
  function pathFor(geometry){const a=screen(geometry.a),b=screen(geometry.b),c=screen(geometry.control);return `M ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`;}
  function torsoNode(p,j,map,attrs){
    const a=map(j.hip),b=map(j.neck);
    if((p.torsoCurve??0)===0)return el('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,...attrs});
    const c=map(C.curveGeometry(p,'torso',j).control);
    return el('path',{d:`M ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`,...attrs});
  }
  function drawReference(p,floorY){
    const kfPrev=state.viewMode==='skeleton'&&state.keyframeEditSession?.showPreviousReference&&state.keyframeEditSession?.previousFrameSnapshot?state.keyframeEditSession.previousFrameSnapshot:null;
    if(!kfPrev&&!state.lib.editor.showReference)return;
    let value;
    if(kfPrev){
      const snap=C.copy(kfPrev);snap.pose.x=p.x;
      snap.pose.y+=floorY-C.footBottom(snap.pose,snap.visibility,C.footBottom(snap.pose));
      value={...snap,source:'keyframe_prev',sourceId:null,name:state.keyframeEditSession.previousFrameLabel||'上一关键帧'};
    }else value=C.referenceSnapshot(state.lib,p,floorY);
    const ref=value.pose,vis=value.visibility,j=C.rig(ref),group=el('g',{class:'sf-reference','data-reference':value.source,'data-reference-id':value.sourceId||'','data-floor-y':floorY,'data-yaw':ref.yaw,'aria-label':'参考：'+value.name+'，同地面、同一比例'});
    const attachments=(value.source==='pose'||value.source==='keyframe_prev')?(value.attachments||[]).filter(item=>item.visible!==false):[];
    if(typeof C.renderSilhouetteSvg==='function'){
      const slotNodes=typeof C.groupAttachmentNodesByDepthSlot==='function'
        ? C.groupAttachmentNodesByDepthSlot(ref,attachments,item=>item,item=>weaponSvgNode(item,weaponWorld(item,ref),screen,state.view.scale,'sf-reference-attachment'))
        : null;
      const refNodes=C.renderSilhouetteSvg(el,{
        pose:ref,visibility:vis,map:screen,scale:state.view.scale,facing:1,
        idPrefix:'sf-ref',skipLines:true,sideColors:state.sideColors,
        palette:state.sideColors?{left:'#62abe8',right:'#ee8a75',center:'#c9b47c'}:{left:'#91cce1',right:'#91cce1',center:'#91cce1'},
        boneClass:'sf-ref-bone',headClass:'sf-reference-head',slotNodes
      });
      refNodes.forEach(node=>group.append(node));
    }else{
      const sorted=attachments.slice().sort((a,b)=>(a.zIndex||0)-(b.zIndex||0));
      for(const item of sorted)if((item.zIndex||0)<0)group.append(weaponSvgNode(item,weaponWorld(item,ref),screen,state.view.scale,'sf-reference-attachment'));
      for(const bone of C.boneKeys)if(vis[bone])group.append(el('path',{d:pathFor(C.curveGeometry(ref,bone,j)),'stroke-width':10*state.view.scale,'data-reference-bone':bone,...(state.sideColors?{class:'sf-ref-side-'+limbSideForBone(bone)}:{})}));
      if(vis.torso)group.append(torsoNode(ref,j,screen,{'stroke-width':15*state.view.scale,'data-reference-part':'torso',...(state.sideColors?{class:'sf-ref-side-center'}:{})}));
      for(const[a,b,part,size]of [['lsh','rsh','torso',10],['lh','rh','torso',11],['neck','head','head',9]])if(vis[part]){const A=screen(j[a]),B=screen(j[b]);group.append(el('line',{x1:A.x,y1:A.y,x2:B.x,y2:B.y,'stroke-width':size*state.view.scale,'data-reference-part':part,...(state.sideColors?{class:'sf-ref-side-center'}:{})}));}
      if(vis.head){const head=screen(j.head);group.append(el('circle',{cx:head.x,cy:head.y,r:C.bodyProfile.headRadius*state.view.scale,class:'sf-reference-head'+(state.sideColors?' sf-ref-side-center':'')}));}
      for(const item of sorted)if((item.zIndex||0)>=0)group.append(weaponSvgNode(item,weaponWorld(item,ref),screen,state.view.scale,'sf-reference-attachment'));
    }
    svg.append(group);
  }
  function draw(){
    fit();syncZoom();svg.replaceChildren();svg.setAttribute('viewBox',`0 0 ${state.width} ${state.height}`);updateSocketFlashPosition();state.hits=[];
    const p=current(),j=C.rig(p),vis=state.lib.draft.visibility,shown=C.effectiveVisible(state.lib,state.lib.draft.sourceId);
    q('hidden').hidden=shown;const title=el('title');title.textContent='火柴人骨骼编辑：圆点调姿势，方点调长度，菱形调弧度';svg.append(title);
    const floorY=C.groundY(state.lib,p),floor=screen({x:0,y:floorY});svg.append(el('line',{x1:20,y1:floor.y,x2:state.width-20,y2:floor.y,class:'sf-ground','data-ground-y':floorY,'data-ground-mode':state.lib.editor.groundMode}));
    drawReference(p,floorY);
    if(!shown)return;
    const headEditAttrs=state.handles&&!state.playing?{'data-kind':'joint','data-id':'head'}:null;
    const weapons=currentAttachments().filter(item=>item.visible!==false).map(item=>({attachment:item,world:renderedWeaponWorld(item,p),node:weaponSvgNode(item,renderedWeaponWorld(item,p),screen,state.view.scale)}));
    if(typeof C.renderSilhouetteSvg==='function'&&typeof C.groupAttachmentNodesByDepthSlot==='function'){
      const slotNodes=C.groupAttachmentNodesByDepthSlot(p,weapons);
      C.renderSilhouetteSvg(el,{
        pose:p,visibility:vis,map:screen,scale:state.view.scale,facing:1,
        idPrefix:'sf-st',sideColors:state.sideColors,inkColor:'#ffe14b',
        lineColor:state.sideColors?'rgba(42,32,14,0.68)':'rgba(22,16,6,0.88)',
        boneClass:'sf-bone-line',headClass:'sf-head',headAttrs:headEditAttrs,includeDataAttrs:true,slotNodes
      }).forEach(node=>svg.append(node));
    }else{
      const bodyNodes=typeof C.renderSilhouetteSvg==='function'
        ? C.renderSilhouetteSvg(el,{
            pose:p,visibility:vis,map:screen,scale:state.view.scale,facing:1,
            idPrefix:'sf-st',sideColors:state.sideColors,inkColor:'#ffe14b',
            lineColor:state.sideColors?'rgba(42,32,14,0.68)':'rgba(22,16,6,0.88)',
            boneClass:'sf-bone-line',headClass:'sf-head',headAttrs:headEditAttrs,includeDataAttrs:true
          })
        : [];
      weapons.filter(item=>(item.attachment.zIndex||0)<0).sort((a,b)=>(a.attachment.zIndex||0)-(b.attachment.zIndex||0)).forEach(item=>svg.append(item.node));
      bodyNodes.forEach(node=>svg.append(node));
      weapons.filter(item=>(item.attachment.zIndex||0)>=0).sort((a,b)=>(a.attachment.zIndex||0)-(b.attachment.zIndex||0)).forEach(item=>svg.append(item.node));
    }
    const selectedRendered=weapons.find(item=>item.attachment.id===state.weaponId);if(selectedRendered){drawWeaponSelection(svg,selectedRendered.attachment,selectedRendered.world,screen,state.view.scale);drawWeaponAnchorMarker(svg,selectedRendered.attachment,selectedRendered.world,screen);drawEffectGradientGuide(svg,selectedRendered.attachment,selectedRendered.world,screen);}
    if(state.handles&&!state.playing&&!state.weaponId){
      for(const bone of ['torso',...C.boneKeys]){if(!vis[bone]||!nodeVisible('stretch',bone))continue;const d=bone==='torso'?{a:'hip',b:'neck'}:C.defs[bone],A=screen(j[d.a]),B=screen(j[d.b]),dx=B.x-A.x,dy=B.y-A.y,length=Math.max(1,Math.hypot(dx,dy)),side=bone[0]==='l'?-1:1,offset=bone===state.bone?23:16;
        const point={x:(A.x+B.x)/2-dy/length*offset*side,y:(A.y+B.y)/2+dx/length*offset*side};
        svg.append(el('line',{x1:(A.x+B.x)/2,y1:(A.y+B.y)/2,x2:point.x,y2:point.y,class:'sf-handle-guide sf-length-guide'}));
        const square=el('rect',{x:point.x-6.5,y:point.y-6.5,width:13,height:13,rx:2,class:'sf-stretch'+(bone===state.bone?' sf-active-handle':''),'data-kind':'stretch','data-node-type':'length','data-id':bone,'aria-label':C.labels[bone]+'长度调整点'});const title=el('title');title.textContent=C.labels[bone]+'：拖动调整长度';square.append(title);svg.append(square);state.hits.push({kind:'stretch',id:bone,point});}
      if(vis[state.bone]&&nodeVisible('curve',state.bone)){const g=C.curveGeometry(p,state.bone,j),pt=screen(g.mid),diamond=el('polygon',{points:`${pt.x},${pt.y-8} ${pt.x+8},${pt.y} ${pt.x},${pt.y+8} ${pt.x-8},${pt.y}`,class:'sf-curve-handle'+(state.nodeFocus?.type==='bone'&&state.nodeFocus.id===state.bone?' sf-active-handle':''),'data-kind':'curve','data-node-type':'curve','data-id':state.bone,'aria-label':C.labels[state.bone]+'弧度调整点'});const title=el('title');title.textContent=C.labels[state.bone]+'：拖动调整弧度，双击拉直';diamond.append(title);svg.append(diamond);state.hits.push({kind:'curve',id:state.bone,point:pt});}
      for(const[id,h]of Object.entries(C.handleDefs)){if(!vis[h.bone|| (id==='head'?'head':'torso')]||!nodeVisible('joint',id))continue;let pt=screen(j[id]);
        if(id==='head'){
          const neck=screen(j.neck),dx=pt.x-neck.x,dy=pt.y-neck.y,length=Math.max(.001,Math.hypot(dx,dy)),radius=C.bodyProfile.headRadius*(C.silhouetteProfile?.headScale??1)*state.view.scale;
          const edge={x:pt.x+dx/length*radius,y:pt.y+dy/length*radius};
          pt={x:pt.x+dx/length*(radius+12),y:pt.y+dy/length*(radius+12)};
          svg.append(el('line',{x1:edge.x,y1:edge.y,x2:pt.x,y2:pt.y,class:'sf-handle-guide'}));
        }
        const side=limbSideForJoint(id),sideClass=state.sideColors?' sf-side-'+side:'';
        const active=(h.bone&&h.bone===state.bone)||(state.nodeFocus?.type==='head'&&id==='head')||(state.nodeFocus?.type==='torso'&&(id==='neck'||id==='hip'));const circle=el('circle',{cx:pt.x,cy:pt.y,r:id==='hip'?7:6,class:'sf-joint'+sideClass+(active?' sf-active-handle':''),'data-kind':'joint','data-node-type':'angle','data-id':id,'data-limb-side':side,'aria-label':h.label+'姿势／角度调整点'});const title=el('title');title.textContent=h.label+'：拖动调整姿势／角度';circle.append(title);svg.append(circle);svg.append(el('circle',{cx:pt.x,cy:pt.y,r:2,class:'sf-angle-center'+sideClass+(active?' sf-active-center':'')}));state.hits.push({kind:'joint',id,point:pt});
        if(state.sideColors&&endEffectorParents[id]){
          const parentPt=screen(j[endEffectorParents[id]]),bdx=pt.x-parentPt.x,bdy=pt.y-parentPt.y,blen=Math.max(.001,Math.hypot(bdx,bdy));
          let ux=bdx/blen,uy=bdy/blen;
          if(id==='lw'||id==='rw'){
            const hipPt=screen(j.hip),outX=Math.abs(pt.x-hipPt.x)>=4?Math.sign(pt.x-hipPt.x):(side==='left'?-1:1);
            ux=ux*0.45+outX*0.85;uy=uy*0.45;
            const nlen=Math.max(.001,Math.hypot(ux,uy));ux/=nlen;uy/=nlen;
          }
          const dist=(id==='lw'||id==='rw')?19:18,bx=pt.x+ux*dist,by=pt.y+uy*dist;
          const badge=el('g',{class:'sf-side-badge sf-side-'+side,'data-side-badge':id});
          badge.append(el('rect',{x:bx-8.5,y:by-7.5,width:17,height:15,rx:7.5}));
          const label=el('text',{x:bx,y:by});label.textContent=side==='left'?'左':'右';badge.append(label);
          svg.append(badge);
        }
      }
      for(const [footId,pinned,visKey] of [['la',state.pinLeftFoot,'ls'],['ra',state.pinRightFoot,'rs']]){
        if(!pinned||!vis[visKey]||!j[footId])continue;
        const fp=screen(j[footId]),gPin=el('g',{class:'sf-foot-pin-marker','data-foot-pin':footId,'pointer-events':'none'});
        gPin.append(el('circle',{cx:fp.x,cy:fp.y,r:11.5,class:'sf-foot-pin-ring'}),el('polygon',{points:`${fp.x},${fp.y-16} ${fp.x+4},${fp.y-11} ${fp.x-4},${fp.y-11}`,class:'sf-foot-pin-tip'}));
        svg.append(gPin);
      }
    }
    if(state.arrow){const a=screen({x:p.x,y:floorY+28}),b=screen({x:p.x+78*Math.sin(C.rad(p.yaw)),y:floorY+28+36*Math.cos(C.rad(p.yaw))}),theta=Math.atan2(b.y-a.y,b.x-a.x),g=el('g',{class:'sf-facing-arrow','data-annotation':'facing'});
      g.append(el('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y}));for(const sign of [-1,1])g.append(el('line',{x1:b.x,y1:b.y,x2:b.x-8*Math.cos(theta+sign*.45),y2:b.y-8*Math.sin(theta+sign*.45)}));const text=el('text',{x:(a.x+b.x)/2,y:Math.max(a.y,b.y)+20,'text-anchor':'middle'});text.textContent=Math.abs(p.yaw)>=172?'背面朝你':Math.abs(p.yaw)<8?'正面朝你':'正面朝向';g.append(text);svg.append(g);}
  }
  function rootMotionPreviewPoint(motion,{actorX,targetX,groundY,bodyHeight,width,actorFacing=1}){
    if(!motion||motion.mode==='none'||typeof C.resolveRootMotion!=='function')return null;
    const resolved=C.resolveRootMotion(motion,{actorAnchor:{x:actorX,y:groundY},targetAnchor:{x:targetX,y:groundY},bodyHeight,actorForward:{x:actorFacing||1,y:0}});
    return {x:C.clamp(resolved.x,14,width-14),y:C.clamp(resolved.y,28,groundY+12)};
  }
  function previewCharacterScale(bodyHeight){return Math.max(.16,Math.max(1,Number(bodyHeight)||165)/215);}
  function drawReferenceActionPreview(ctx,{width,groundY,actorX,targetX,bodyHeight,pointForPosition}){
    if(!ctx.guides.referenceAction)return;
    const action=selectedReferenceAction(ctx),sampler=referenceSamplerFor(action);
    if(!action||!sampler)return;
    const currentEnd=timelinePlaybackEnd(),referenceEnd=sampler.lastKeyframeTime(),progress=currentEnd>0?C.clamp(state.time/currentEnd,0,1):0,referenceTime=progress*referenceEnd;
    const referenceFacing=actorX<=targetX?1:-1;
    const sample=sampler.evaluateTimeline(referenceTime,{actorAnchor:{x:0,y:0},targetAnchor:{x:1,y:0},bodyHeight:1,actorForward:{x:referenceFacing,y:0}});
    const pose=sample.pose,visibility=sample.visibility,rig=C.rig(pose),scale=previewCharacterScale(bodyHeight);
    const origin=rootMotionPreviewPoint(sample.rootMotion,{actorX,targetX,groundY,bodyHeight,width,actorFacing:referenceFacing})||pointForPosition(sample.position);
    const map=point=>({x:origin.x+referenceFacing*(point.x-pose.x)*scale,y:origin.y+(point.y-C.footBottom(pose,visibility))*scale});
    const group=el('g',{class:'sf-reference-action-pose','data-reference-action-id':action.id,'data-reference-time-ms':String(referenceTime),'data-reference-progress':String(progress),'data-reference-x':String(origin.x),'data-reference-y':String(origin.y),'aria-label':'参考动作 '+action.name,'pointer-events':'none'});
    const attachments=(sample.attachmentTransforms||[]).filter(item=>item.visible!==false);
    if(typeof C.renderSilhouetteSvg==='function'&&typeof C.groupAttachmentNodesByDepthSlot==='function'){
      const slotNodes=C.groupAttachmentNodesByDepthSlot(pose,attachments,att=>att,att=>weaponSvgNode(att,att.world||weaponWorld(att,pose),map,scale,'sf-reference-action-weapon'));
      C.renderSilhouetteSvg(el,{
        pose,visibility,map,scale,facing:referenceFacing,idPrefix:'sf-ref-act',skipLines:true,
        palette:{left:'#91cce1',right:'#91cce1',center:'#91cce1'},
        boneClass:'sf-reference-action-bone',headClass:'sf-reference-action-head',slotNodes
      }).forEach(node=>group.append(node));
    }else{
      const sorted=attachments.map((attachment,index)=>({attachment,index})).sort((left,right)=>(left.attachment.zIndex||0)-(right.attachment.zIndex||0)||left.index-right.index).map(value=>value.attachment);
      const appendWeapons=negative=>{for(const attachment of sorted){if(((attachment.zIndex||0)<0)!==negative)continue;group.append(weaponSvgNode(attachment,attachment.world||weaponWorld(attachment,pose),map,scale,'sf-reference-action-weapon'));}};
      appendWeapons(true);
      for(const bone of C.boneKeys){if(visibility[bone]===false)continue;const geometry=C.curveGeometry(pose,bone,rig),a=map(geometry.a),b=map(geometry.b),control=map(geometry.control);group.append(el('path',{d:`M ${a.x} ${a.y} Q ${control.x} ${control.y} ${b.x} ${b.y}`,class:'sf-reference-action-bone'}));}
      if(visibility.torso!==false)group.append(torsoNode(pose,rig,map,{class:'sf-reference-action-bone'}));
      for(const[aId,bId,part]of [['lsh','rsh','torso'],['lh','rh','torso'],['neck','head','head']])if(visibility[part]!==false){const a=map(rig[aId]),b=map(rig[bId]);group.append(el('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:'sf-reference-action-bone'}));}
      if(visibility.head!==false){const head=map(rig.head);group.append(el('circle',{cx:head.x,cy:head.y,r:C.bodyProfile.headRadius*scale,class:'sf-reference-action-head'}));}
      appendWeapons(false);
    }
    timelineSvg.append(group);
    const label=el('text',{x:origin.x,y:60,'text-anchor':'middle',class:'sf-reference-action-label','pointer-events':'none'});label.textContent='参考动作 · '+action.name;timelineSvg.append(label);
  }
  const reactionSamplerCache={id:null,source:null,sampler:null};
  function reactionSamplerFor(action){
    if(!action||!C.createTimelineSampler)return null;
    if(reactionSamplerCache.id!==action.id||reactionSamplerCache.source!==action.timeline){
      reactionSamplerCache.id=action.id;reactionSamplerCache.source=action.timeline;
      reactionSamplerCache.sampler=C.createTimelineSampler(action.timeline);
    }
    return reactionSamplerCache.sampler;
  }
  function previewReactionForEnemy({actorX,targetX,groundY,bodyHeight,width}){
    const outcome=state.previewOutcome;
    if(!outcome||outcome==='none')return null;
    const tl=state.lib.timeline,curU=timelineU();
    const impacts=[...(tl.markers||[])].filter(m=>m.kind==='impact'&&m.u<=curU).sort((a,b)=>a.u-b.u);
    const trigger=impacts.at(-1);
    if(!trigger)return null;
    const region=typeof C.attackPointRegion==='function'?C.attackPointRegion(trigger):'torso';
    const candidates=(state.lib.timelineActions||[]).filter(a=>a.category===outcome&&a.timeline?.frames?.length);
    if(!candidates.length)return null;
    const picked=candidates.find(a=>a.reactionRegion===region)||candidates.find(a=>!a.reactionRegion)||candidates[0];
    const sampler=reactionSamplerFor(picked);if(!sampler)return null;
    const elapsedMs=Math.max(0,(curU-trigger.u)/tl.timeBasis*(tl.duration||1500));
    const reactionEnd=Math.max(1,sampler.lastKeyframeTime());
    if(elapsedMs>reactionEnd+250)return null;
    const enemyFacing=actorX<=targetX?-1:1;
    const sample=sampler.evaluateTimeline(C.clamp(elapsedMs,0,reactionEnd),{actorAnchor:{x:targetX,y:groundY},targetAnchor:{x:actorX,y:groundY},bodyHeight,actorFacing:enemyFacing,actorForward:{x:enemyFacing,y:0}});
    const dx=actorX-targetX,pos=C.normalizeKeyframePosition(sample.position);
    const rx=C.clamp(targetX+dx*pos.progress,14,width-14),ry=C.clamp(groundY-pos.vertical*bodyHeight,28,groundY+12);
    return {action:picked,pose:sample.pose,visibility:sample.visibility,attachments:(sample.attachmentTransforms||[]).filter(a=>a.visible!==false),originX:rx,originY:ry,elapsedMs:Math.round(elapsedMs),label:`${picked.name} (${Math.round(Math.min(elapsedMs,reactionEnd))}ms)`};
  }
  function buildEnemyReferenceMetrics({actorX,targetX,groundY,bodyHeight,width=760}){
    const reaction=previewReactionForEnemy({actorX,targetX,groundY,bodyHeight,width});
    const reference=reaction?{pose:reaction.pose,visibility:reaction.visibility,attachments:reaction.attachments,label:reaction.label,isReaction:true}:targetBodyReference();
    const pose=reference.pose,visibility=reference.visibility,rig=C.rig(pose);
    const visible=Object.entries(rig).filter(([id])=>visibility[id]!==false).map(([,v])=>v),bounds=visible.length?visible:Object.values(rig);
    const scale=previewCharacterScale(bodyHeight);
    const foot=C.footBottom(pose,visibility),nearSide=actorX<=targetX?-1:1,enemyFacing=nearSide;
    const baseX=reaction?reaction.originX:targetX,baseY=reaction?reaction.originY:groundY;
    const map=value=>({x:baseX+enemyFacing*(value.x-pose.x)*scale,y:baseY+(value.y-foot)*scale});
    return {reference,pose,visibility,rig,bounds,scale,nearSide,enemyFacing,map,reaction};
  }
  function appendEnemyReferenceSilhouette(group,{pose,visibility,rig,map,scale,enemyFacing,idPrefix,boneClass,headClass,attachments=[]}){
    if(typeof C.renderSilhouetteSvg==='function'){
      const slotNodes=attachments.length&&typeof C.groupAttachmentNodesByDepthSlot==='function'
        ? C.groupAttachmentNodesByDepthSlot(pose,attachments,att=>att,att=>weaponSvgNode(att,att.world||weaponWorld(att,pose),map,scale,'sf-target-reaction-weapon'))
        : null;
      C.renderSilhouetteSvg(el,{
        pose,visibility,map,scale,facing:enemyFacing,idPrefix,
        inkColor:'#ffe14b',lineColor:'rgba(22,16,6,0.55)',
        boneClass,headClass,...(slotNodes?{slotNodes}:{})
      }).forEach(node=>group.append(node));
    }else{
      for(const bone of ['torso',...C.boneKeys]){if(visibility[bone]===false)continue;const g=C.curveGeometry(pose,bone,rig),a=map(g.a),b=map(g.b),c=map(g.control);group.append(el('path',{d:`M ${a.x} ${a.y} Q ${c.x} ${c.y} ${b.x} ${b.y}`,class:boneClass}));}
      if(visibility.head!==false){const h=map(rig.head);group.append(el('circle',{cx:h.x,cy:h.y,r:C.bodyProfile.headRadius*scale,class:headClass}));}
    }
  }
  function drawAttackPointAndTargetReference({frame,actorX,targetX,groundY,bodyHeight,targetBodyHeight,originX,originY,actorFacing,targetFacing,width,showTargetReference=false}){
    const marker=frame?attackPointMarkerForFrame(frame):null,point=attackPointOf(marker);
    const metrics=buildEnemyReferenceMetrics({actorX,targetX,groundY,bodyHeight:targetBodyHeight||bodyHeight,width});
    const {reference,pose,visibility,rig,bounds,scale,nearSide,enemyFacing,map,reaction}=metrics;
    const headTopY=visibility.head!==false?map(rig.head).y-C.bodyProfile.headRadius*(C.silhouetteProfile?.headScale??0.85)*scale:Infinity;
    const labelY=Math.min(headTopY,...bounds.map(value=>map(value).y));
    const reactionActive=Boolean(reaction);
    if(!point&&!showTargetReference&&!reactionActive){
      const group=el('g',{class:'sf-ambient-enemy-dummy','data-ambient-enemy-b':'true','data-enemy-facing':String(enemyFacing),'aria-label':'敌方 B 站位参考小人','pointer-events':'none'});
      appendEnemyReferenceSilhouette(group,{pose,visibility,rig,map,scale,enemyFacing,idPrefix:'sf-tl-enemy-ref',boneClass:'sf-ambient-enemy-bone',headClass:'sf-ambient-enemy-head'});
      const label=el('text',{x:C.clamp(targetX,60,width-60),y:Math.max(24,labelY-12),'text-anchor':'middle',class:'sf-ambient-enemy-label'});
      label.textContent=state.previewOutcome&&state.previewOutcome!=='none'?`敌方 B · 等待攻击点（${{hit:'受击',dodge:'闪避',parry:'招架'}[state.previewOutcome]||''}）`:'敌方 B 参考';group.append(label);
      timelineSvg.append(group);
      return;
    }
    const attackType=point?C.attackPointType(marker):null,attackRegion=point?C.attackPointRegion(marker):null,
      attackLabel=attackType==='ranged'?'远程攻击点':`近战·${C.HIT_REGION_LABELS[attackRegion]||'躯干'}攻击点`;
    let attackX,attackY;
    if(point){
      const context={actorAnchor:{x:actorX,y:groundY},targetAnchor:{x:targetX,y:groundY},bodyHeight,actorFacing,actorForward:{x:actorFacing,y:0}};
      const resolvedOrigin=C.impactOriginAt(state.lib.timeline,marker,context),resolvedPoint=C.impactPointAt(state.lib.timeline,marker,context);
      attackX=originX+resolvedPoint.x-resolvedOrigin.x;attackY=originY+resolvedPoint.y-resolvedOrigin.y;
    }
    const group=el('g',{class:'sf-target-body-reference'+(reactionActive?' sf-target-reaction-active':''),'data-reference-target':'true','data-enemy-facing':String(enemyFacing),'data-reaction-action':reaction?.action?.id||'','aria-label':'目标参考身体，非实际战斗目标','pointer-events':'none'});
    appendEnemyReferenceSilhouette(group,{pose,visibility,rig,map,scale,enemyFacing,idPrefix:'sf-tl-enemy-target',boneClass:'sf-target-body-bone',headClass:'sf-target-body-head',attachments:reaction?.attachments||[]});
    let nearEdge=null,contourTop=Infinity,contourBottom=-Infinity;
    const quadraticExtremum=(start,control,end)=>{
      const denominator=start-2*control+end;
      const time=Math.abs(denominator)<1e-9?-1:(start-control)/denominator;
      const values=[{value:start,time:0},{value:end,time:1}];
      if(time>0&&time<1){const inverse=1-time;values.push({value:inverse*inverse*start+2*inverse*time*control+time*time*end,time});}
      return values;
    };
    const includeContour=(x,y,radius)=>{
      const edgeX=x+nearSide*radius;
      if(!nearEdge||(nearSide<0?edgeX<nearEdge.x:edgeX>nearEdge.x))nearEdge={x:edgeX,y};
    };
    const limbHalf=Math.max(4,7*scale);
    for(const bone of ['torso',...C.boneKeys]){
      if(visibility[bone]===false)continue;
      const geometry=C.curveGeometry(pose,bone,rig),a=map(geometry.a),control=map(geometry.control),b=map(geometry.b);
      const xs=quadraticExtremum(a.x,control.x,b.x),ys=quadraticExtremum(a.y,control.y,b.y);
      for(const candidate of xs){const t=candidate.time,s=1-t;includeContour(candidate.value,s*s*a.y+2*s*t*control.y+t*t*b.y,limbHalf);}
      contourTop=Math.min(contourTop,...ys.map(candidate=>candidate.value-limbHalf));
      contourBottom=Math.max(contourBottom,...ys.map(candidate=>candidate.value+limbHalf));
    }
    if(visibility.head!==false){
      const head=map(rig.head),radius=C.bodyProfile.headRadius*(C.silhouetteProfile?.headScale??0.85)*scale,outerRadius=radius+1.5;
      includeContour(head.x,head.y,outerRadius);
      contourTop=Math.min(contourTop,head.y-outerRadius);
      contourBottom=Math.max(contourBottom,head.y+outerRadius);
    }
    if(point||reactionActive){
      const label=el('text',{x:C.clamp(reaction?reaction.originX:targetX,80,width-80),y:Math.max(24,labelY-12),'text-anchor':'middle',class:'sf-target-body-label'});
      label.textContent=(reactionActive?'敌方 B 反应 · ':'敌方 B 参考 · ')+reference.label;group.append(label);
    }
    timelineSvg.append(group);
    if(point&&attackType==='melee'){
      const regionPoint=typeof C.hitRegionTargetPoint==='function'
        ? map(C.hitRegionTargetPoint(pose,attackRegion,rig))
        : nearEdge;
      if(regionPoint){
        const lineTop=Math.max(22,contourTop-6),lineBottom=Math.min(timelineSvg.viewBox.baseVal.height-18,contourBottom+6);
        timelineSvg.append(el('line',{x1:regionPoint.x,y1:lineTop,x2:regionPoint.x,y2:lineBottom,class:'sf-target-edge-axis'}));
        timelineSvg.append(el('line',{x1:attackX,y1:lineTop,x2:attackX,y2:lineBottom,class:'sf-attack-point-axis'}));
        timelineSvg.append(el('line',{x1:attackX,y1:attackY,x2:regionPoint.x,y2:attackY,class:'sf-attack-point-guide'}));
        timelineSvg.append(el('circle',{cx:regionPoint.x,cy:regionPoint.y,r:5,class:'sf-target-contour-guide'}));
      }
    }
    if(!point)return;
    timelineSvg.append(el('polygon',{points:`${attackX},${attackY-8} ${attackX+8},${attackY} ${attackX},${attackY+8} ${attackX-8},${attackY}`,class:'sf-attack-point', 'pointer-events':'none'}));
    timelineSvg.append(el('circle',{cx:attackX,cy:attackY,r:17,class:'sf-attack-point-hit','data-attack-point-marker':marker.id,'aria-label':'拖动'+attackLabel}));
    const pointLabel=el('text',{x:attackX,y:attackY-19,'text-anchor':'middle',class:'sf-attack-point-label'});
    pointLabel.textContent=attackLabel;timelineSvg.append(pointLabel);
  }
  function timelineEffectContextForClip(clip,baseContext,atU=null){
    if(!baseContext)return baseContext;
    let next=baseContext;
    if(clip?.frames?.length&&typeof baseContext.actorPointAtU==='function'){
      const spawnPoint=baseContext.actorPointAtU(clip.frames[0].u);
      if(spawnPoint)next={...next,actorFixedAnchor:spawnPoint};
      if(Number.isFinite(atU)){
        const framePoint=baseContext.actorPointAtU(atU);
        if(framePoint)next={...next,actorVisualAnchor:framePoint};
      }
    }
    return next;
  }
  function appendTimelineEffectsPreview(layer,context){
    const samples=C.timelineEffectsAt(state.lib.timeline,timelineU()),size=context.bodyHeight/215,outcomeFilter=state.previewOutcome&&state.previewOutcome!=='none'?state.previewOutcome:null;
    for(const sample of samples){
      if(sample.layer!==layer)continue;
      if(outcomeFilter){
        const cond=sample.condition?.outcome||'always';
        if(cond!=='always'&&cond!==outcomeFilter)continue;
      }
      const clip=timelineEffects().find(item=>item.id===sample.id);
      const clipCtx=timelineEffectContextForClip(clip,context);
      const editingEnd=!state.playing&&sample.id===state.timelineEffectId&&Math.round(timelineU())===sample.endU,preview=editingEnd?{...sample,transform:sample.baseTransform,opacity:.42}:sample,asset=state.assets[sample.assetId],world=C.resolveTimelineEffectPosition(preview,clipCtx),attachment={id:sample.id,assetId:sample.assetId,kind:'effect',name:sample.name,pivot:asset?.pivot||{x:.5,y:.5},opacity:preview.opacity},node=weaponSvgNode(attachment,world,point=>point,size,'sf-tl-effect-canvas-item'+(editingEnd?' sf-tl-effect-edit-ghost':''));
      node.dataset.tlEffectCanvas=sample.id;if(sample.id===state.timelineEffectId)node.classList.add('sf-selected');
      const corners=weaponCorners(attachment,world,size);timelineSvg.append(node);timelineSvg.append(el('polygon',{points:corners.map(point=>`${point.x},${point.y}`).join(' '),fill:'#fff',opacity:.001,'pointer-events':'all','data-tl-effect-canvas':sample.id,'aria-label':'拖动特效“'+sample.name+'”调整位置'}));
    }
  }
  function drawTimelineEffectFirstFrameReference({actorX,targetX,groundY,bodyHeight,width,actorFacing,pointForPosition,effectContext}){
    const clip=selectedTimelineEffect(),first=clip?.frames[0];if(state.playing||!first||clip.visible===false||!showTimelineEffectFirstFrameReference())return;
    const firstSample=sampleTimeline(first.u/C.TIMELINE_BASIS*state.lib.timeline.duration),firstPoint=rootMotionPreviewPoint(firstSample.rootMotion,{actorX,targetX,groundY,bodyHeight,width,actorFacing})||pointForPosition(firstSample.position),firstEffect=C.sampleTimelineEffect(clip,first.u);
    if(!firstEffect)return;
    const context={...effectContext,actorVisualAnchor:firstPoint,actorFixedAnchor:firstPoint},world=C.resolveTimelineEffectPosition({...firstEffect,transform:firstEffect.baseTransform,opacity:1},context);
    if(!world)return;
    const asset=state.assets[clip.assetId],attachment={id:clip.id,assetId:clip.assetId,kind:'effect',name:clip.name,pivot:asset?.pivot||{x:.5,y:.5},opacity:1},group=el('g',{class:'sf-tl-effect-first-frame-reference','data-tl-effect-first-frame':clip.id,'data-first-frame-u':String(first.u),'pointer-events':'none','aria-label':'所选特效首帧位置参考'});
    group.append(weaponSvgNode(attachment,world,point=>point,bodyHeight/215,'sf-tl-effect-first-frame-art'));
    group.append(el('circle',{cx:world.x,cy:world.y,r:5,class:'sf-tl-effect-first-frame-origin'}));
    const label=el('text',{x:world.x,y:world.y-13,'text-anchor':'middle',class:'sf-tl-effect-first-frame-label'});label.textContent='特效首帧 · '+timelineEffectTimeLabel(first.u);group.append(label);
    timelineSvg.append(group);
  }
  function drawTimelineEffectSelection(context){
    const clip=selectedTimelineEffect(),frame=selectedTimelineEffectFrame();if(!clip||!frame||clip.visible===false||state.playing)return;
    const clipCtx=timelineEffectContextForClip(clip,context);
    const sample=C.sampleTimelineEffect(clip,frame.u);if(!sample)return;const world=C.resolveTimelineEffectPosition({...sample,transform:sample.baseTransform},clipCtx),asset=state.assets[clip.assetId];if(!world)return;
    const frameAnchor=frame.anchor||clip.anchor||'actor';
    const origin=C.resolveTimelineEffectPosition({anchor:frameAnchor,transform:{...(frame.transform||{}),x:0,y:0,rotation:0,scaleX:1,scaleY:1},opacity:1},clipCtx);
    if(origin){
      const {facing}=timelineEffectAnchorMetrics(frameAnchor,clipCtx);
      const guideGroup=el('g',{class:'sf-tl-effect-ref-guide','data-tl-effect-ref-anchor':frameAnchor,'pointer-events':'none'});
      guideGroup.append(el('line',{x1:origin.x,y1:origin.y,x2:world.x,y2:world.y,class:'sf-tl-effect-ref-line'}));
      guideGroup.append(el('circle',{cx:origin.x,cy:origin.y,r:5.5,class:'sf-tl-effect-ref-origin'}));
      guideGroup.append(el('line',{x1:origin.x-9,y1:origin.y,x2:origin.x+9,y2:origin.y,class:'sf-tl-effect-ref-cross'}));
      guideGroup.append(el('line',{x1:origin.x,y1:origin.y-9,x2:origin.x,y2:origin.y+9,class:'sf-tl-effect-ref-cross'}));
      const ax=origin.x+facing*26,ay=origin.y;
      guideGroup.append(el('line',{x1:origin.x+facing*6,y1:ay,x2:ax,y2:ay,class:'sf-tl-effect-ref-axis'}));
      guideGroup.append(el('polygon',{points:`${ax},${ay} ${ax-facing*5},${ay-3.5} ${ax-facing*5},${ay+3.5}`,class:'sf-tl-effect-ref-arrow'}));
      const axisText=el('text',{x:ax+facing*9,y:ay+3,'text-anchor':'middle',class:'sf-tl-effect-ref-axis-label'});
      axisText.textContent='+X';
      guideGroup.append(axisText);
      const anchorName=(C.TIMELINE_EFFECT_ANCHOR_LABELS&&C.TIMELINE_EFFECT_ANCHOR_LABELS[frameAnchor])||frameAnchor;
      const originLabel=el('text',{x:origin.x,y:origin.y-13,'text-anchor':'middle',class:'sf-tl-effect-ref-label'});
      originLabel.textContent='参照：'+anchorName;
      guideGroup.append(originLabel);
      timelineSvg.append(guideGroup);
    }
    const attachment={id:clip.id,assetId:clip.assetId,kind:'effect',pivot:asset?.pivot||{x:.5,y:.5}},corners=weaponCorners(attachment,world,clipCtx.bodyHeight/215),group=el('g',{class:'sf-tl-effect-transform-box','data-tl-effect-selected':clip.id});
    group.append(el('polygon',{points:corners.map(point=>`${point.x},${point.y}`).join(' '),'data-tl-effect-transform':'move','data-tl-effect-id':clip.id}));
    for(const [index,point]of corners.entries())group.append(el('circle',{cx:point.x,cy:point.y,r:6,'data-tl-effect-transform':'scale','data-tl-effect-handle':index,'data-tl-effect-id':clip.id}));
    const top={x:(corners[0].x+corners[1].x)/2,y:(corners[0].y+corners[1].y)/2},bottom={x:(corners[2].x+corners[3].x)/2,y:(corners[2].y+corners[3].y)/2},dx=top.x-bottom.x,dy=top.y-bottom.y,length=Math.max(1,Math.hypot(dx,dy)),rotate={x:top.x+dx/length*25,y:top.y+dy/length*25};
    group.append(el('line',{x1:top.x,y1:top.y,x2:rotate.x,y2:rotate.y,class:'sf-weapon-transform-line'}));group.append(el('circle',{cx:rotate.x,cy:rotate.y,r:6,'data-tl-effect-transform':'rotate','data-tl-effect-handle':'rotate','data-tl-effect-id':clip.id}));timelineSvg.append(group);
  }
  function drawTimelinePreview(){
    if(!timelineSvg||state.viewMode!=='timeline')return;
    const rect=timelineSvg.getBoundingClientRect(),width=Math.max(420,Math.round(rect.width||760)),height=Math.max(260,Math.round(rect.height||440));timelineSvg.replaceChildren();timelineSvg.setAttribute('viewBox',`0 0 ${width} ${height}`);timelineSvg.setAttribute('width',width);timelineSvg.setAttribute('height',height);
    const tl=state.lib.timeline,ctx=C.normalizePreviewContext(tl.previewContext),actor=ctx.anchors.actor,target=ctx.anchors.target,groundY=height*.79,actorX=actor.x*width,targetX=target.x*width;
    const title=el('title');title.textContent='时间轴参考场景：我方 A 与敌方 B';timelineSvg.append(title);
    if(ctx.guides.grid){for(let i=1;i<10;i++){const x=i*width/10;timelineSvg.append(el('line',{x1:x,y1:24,x2:x,y2:height-28,class:'sf-preview-grid-line'}));}for(let i=1;i<4;i++){const y=24+i*(groundY-24)/4;timelineSvg.append(el('line',{x1:20,y1:y,x2:width-20,y2:y,class:'sf-preview-grid-line'}));}}
    if(ctx.guides.ground){
      const hatchHeight=18,defs=el('defs');
      const pattern=el('pattern',{id:'sf-ground-hatch',width:'10',height:'10',patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'});
      pattern.append(el('line',{x1:'0',y1:'0',x2:'0',y2:'10',stroke:'rgba(255,255,255,0.11)','stroke-width':'1'}));
      const fadeGrad=el('linearGradient',{id:'sf-ground-fade',x1:'0',y1:'0',x2:'0',y2:'1'});
      fadeGrad.append(el('stop',{offset:'0%','stop-color':'white','stop-opacity':'1'}),el('stop',{offset:'100%','stop-color':'white','stop-opacity':'0'}));
      const mask=el('mask',{id:'sf-ground-mask'});
      mask.append(el('rect',{x:'0',y:String(groundY),width:String(width),height:String(hatchHeight),fill:'url(#sf-ground-fade)'}));
      defs.append(pattern,fadeGrad,mask);
      timelineSvg.append(defs);
      timelineSvg.append(el('rect',{x:20,y:groundY,width:Math.max(0,width-40),height:hatchHeight,fill:'url(#sf-ground-hatch)',mask:'url(#sf-ground-mask)',class:'sf-preview-ground-hatch','pointer-events':'none'}));
      timelineSvg.append(el('line',{x1:20,y1:groundY,x2:width-20,y2:groundY,class:'sf-preview-ground'}));
    }
    const bodyHeight=Math.max(1,165*Math.min(width/760,1)),dx=targetX-actorX,dy=0,length=Math.max(1,Math.hypot(dx,dy)),nx=-dy/length,ny=dx/length,enemyFacing=actorX<=targetX?-1:1,actorFacing=-enemyFacing;
    if(state.comboPlaying){
      const comboContext={actorAnchor:{x:actorX,y:groundY},targetAnchor:{x:targetX,y:groundY},bodyHeight,actorFacing,actorForward:{x:actorFacing,y:0}};
      const combo=sampleComboAt(state.comboTime,comboContext);
      if(combo){
        const pt={x:C.clamp(actorX+dx*combo.position.progress+nx*combo.position.lateral*bodyHeight,14,width-14),y:C.clamp(groundY-combo.position.vertical*bodyHeight+ny*combo.position.lateral*bodyHeight,28,groundY+12)};
        const comboEffCtx={actorAnchor:{x:actorX,y:groundY},actorFixedAnchor:pt,targetAnchor:{x:targetX,y:groundY},actorVisualAnchor:pt,targetVisualAnchor:{x:targetX,y:groundY},pathActorAnchor:{x:actorX,y:groundY},pathTargetAnchor:{x:targetX,y:groundY},enemyFormationAnchor:{x:targetX,y:groundY},actorFacing,bodyHeight,targetFacing:enemyFacing,targetBodyHeight:bodyHeight};
        const appendComboEff=layer=>{for(const s of combo.effects||[]){if(s.layer!==layer)continue;const asset=state.assets[s.assetId],world=C.resolveTimelineEffectPosition(s,comboEffCtx);if(!world)continue;timelineSvg.append(weaponSvgNode({id:s.id,assetId:s.assetId,kind:'effect',name:s.name,pivot:asset?.pivot||{x:.5,y:.5},opacity:s.opacity},world,p=>p,bodyHeight/215,'sf-tl-effect-canvas-item'));}};
        const Vfx=window.Paperdoll2Vfx;
        const appendComboProc=layer=>{
          if(!Vfx||!combo)return;
          const activeStage=combo.bridging?combo.bridgeFrom:combo.stage;
          const activeTl=activeStage?.action?.timeline;
          if(!activeTl?.proceduralEffects?.length)return;
          const stageStartMs=activeStage.startMs??0;
          const localMs=combo.bridging?(activeStage.durationMs+(state.comboTime-(activeStage.endMs??(stageStartMs+activeStage.durationMs)))):(state.comboTime-stageStartMs);
          const stageScale=previewCharacterScale(bodyHeight);
          const stageBaseProgress=activeStage.baseProgress??0;
          const nodes=Vfx.renderProceduralLayer({
            doc:document,core:C,timeline:activeTl,currentMs:localMs,layer,facing:actorFacing,bodyHeight,actorColor:'#ffe14b',
            sampleAtMs:ms=>{
              const clampedMs=C.clamp(ms,0,Math.max(1,activeTl.duration));
              const s=C.evaluateTimeline(activeTl,clampedMs,comboContext);
              const pos=s.position||{progress:0,lateral:0,vertical:0};
              const p={x:C.clamp(actorX+dx*(stageBaseProgress+pos.progress)+nx*pos.lateral*bodyHeight,14,width-14),y:C.clamp(groundY-pos.vertical*bodyHeight+ny*pos.lateral*bodyHeight,28,groundY+12)};
              const fb=C.footBottom(s.pose,s.visibility);
              return {pose:s.pose,visibility:s.visibility,attachments:s.attachments,attachmentTransforms:s.attachmentTransforms,scale:stageScale,origin:p,map:pt2=>({x:p.x+actorFacing*(pt2.x-s.pose.x)*stageScale,y:p.y+(pt2.y-fb)*stageScale})};
            },
            getAsset:id=>state.assets[id],
            getAssetBounds:asset=>assetContentBounds(asset),
            renderWeaponNode:(att,world,map,scale,opts)=>{const n=weaponSvgNode(att,world,map,scale,'sf-proc-weapon-ghost');if(opts?.opacity!==undefined)n.setAttribute('opacity',String(opts.opacity));return n;}
          });
          nodes.forEach(n=>timelineSvg.append(n));
        };
        appendComboEff('behind');
        appendComboProc('behind');
        const cPose=combo.sample.pose,cVis=combo.sample.visibility,cScale=previewCharacterScale(bodyHeight);
        const cMap=p=>({x:pt.x+actorFacing*(p.x-cPose.x)*cScale,y:pt.y+(p.y-C.footBottom(cPose,cVis))*cScale});
        const comboStageTl=!combo.bridging?combo.stage?.action?.timeline:null;
        const comboInkOp=Vfx&&comboStageTl?.proceduralEffects?.length?Vfx.computeActorOpacityFactor(C,comboStageTl,state.comboTime-(combo.stage.startMs??0)):1;
        const cGroup=el('g',{class:'sf-keyframe-pose-preview',...(comboInkOp<0.999?{opacity:comboInkOp.toFixed(3)}:{})}),cAtt=(combo.sample.attachmentTransforms||[]).filter(att=>att.visible!==false);
        if(typeof C.renderSilhouetteSvg==='function'&&typeof C.groupAttachmentNodesByDepthSlot==='function'){
          const slotNodes=C.groupAttachmentNodesByDepthSlot(cPose,cAtt,att=>att,att=>weaponSvgNode(att,att.world||weaponWorld(att,cPose),cMap,cScale));
          C.renderSilhouetteSvg(el,{pose:cPose,visibility:cVis,map:cMap,scale:cScale,facing:actorFacing,idPrefix:'sf-tl-combo',inkColor:'#ffe14b',lineColor:'rgba(22,16,6,0.88)',boneClass:'sf-keyframe-pose-bone',headClass:'sf-keyframe-pose-head',slotNodes}).forEach(n=>cGroup.append(n));
        }else{
          const sorted=cAtt.slice().sort((a,b)=>(a.zIndex||0)-(b.zIndex||0));
          for(const att of sorted)if((att.zIndex||0)<0)cGroup.append(weaponSvgNode(att,att.world||weaponWorld(att,cPose),cMap,cScale));
          if(typeof C.renderSilhouetteSvg==='function')C.renderSilhouetteSvg(el,{pose:cPose,visibility:cVis,map:cMap,scale:cScale,facing:actorFacing,idPrefix:'sf-tl-combo',inkColor:'#ffe14b',lineColor:'rgba(22,16,6,0.88)',boneClass:'sf-keyframe-pose-bone',headClass:'sf-keyframe-pose-head'}).forEach(n=>cGroup.append(n));
          for(const att of sorted)if((att.zIndex||0)>=0)cGroup.append(weaponSvgNode(att,att.world||weaponWorld(att,cPose),cMap,cScale));
        }
        timelineSvg.append(cGroup);
        appendComboProc('front');
        appendComboEff('front');
        const appendAnchor=(anchorItem,x)=>{if(anchorItem.visible===false)return;timelineSvg.append(el('circle',{cx:x,cy:groundY,r:4.5,class:'sf-preview-anchor '+(anchorItem.side==='ally'?'sf-preview-anchor-ally':'sf-preview-anchor-enemy')}));const l=el('text',{x,y:groundY+28,'text-anchor':'middle',class:'sf-preview-anchor-label'});l.textContent=anchorItem.label;timelineSvg.append(l);};
        appendAnchor(actor,actorX);appendAnchor(target,targetX);
        drawAttackPointAndTargetReference({frame:null,actorX,targetX,groundY,bodyHeight,targetBodyHeight:bodyHeight,originX:pt.x,originY:pt.y,actorFacing,targetFacing:enemyFacing,width,showTargetReference:true});
        const badge=el('text',{x:width/2,y:28,'text-anchor':'middle',class:'sf-keyframe-pose-label'});
        badge.textContent=combo.bridging
          ?`组合连播 · 衔接过渡：${combo.bridgeFrom.label} → ${combo.bridgeTo.label}（${Math.round(state.comboTime)} / ${combo.totalMs} ms）`
          :`组合连播 · ${combo.stage.label}：${combo.stage.action.name}（${Math.round(state.comboTime)} / ${combo.totalMs} ms）`;
        timelineSvg.append(badge);
        return;
      }
    }
    const baseProgress=strikeBaseProgress(),sampled=sampleTimeline(state.time),exact=exactFrameAt(),segment=segmentAt(),frame=exact||segment.a,frameIndex=state.lib.timeline.frames.indexOf(frame),previousFrame=exact?(frameIndex>0?state.lib.timeline.frames[frameIndex-1]:null):segment.a,position=sampled.position,pointForPosition=value=>({x:C.clamp(actorX+dx*(baseProgress+value.progress)+nx*value.lateral*bodyHeight,14,width-14),y:C.clamp(groundY-value.vertical*bodyHeight+ny*value.lateral*bodyHeight,28,groundY+12)}),rootPoint=rootMotionPreviewPoint(sampled.rootMotion,{actorX,targetX,groundY,bodyHeight,width,actorFacing}),currentPoint=rootPoint||pointForPosition(position),pointX=currentPoint.x,pointY=currentPoint.y;
    timelineSvg.dataset.attackOriginX=String(pointX);timelineSvg.dataset.attackOriginY=String(pointY);timelineSvg.dataset.attackBodyHeight=String(bodyHeight);timelineSvg.dataset.attackFacing=String(actorFacing);
    const targetBodyHeight=bodyHeight;
    const actorPointAtU=sampleU=>{
      const s=sampleTimeline(C.clamp(Number(sampleU)||0,0,C.TIMELINE_BASIS)/C.TIMELINE_BASIS*state.lib.timeline.duration);
      return rootMotionPreviewPoint(s.rootMotion,{actorX,targetX,groundY,bodyHeight,width,actorFacing})||pointForPosition(s.position);
    };
    const effectContext=state.timelineEffectPreviewContext={actorAnchor:{x:actorX,y:groundY},actorFixedAnchor:{x:actorX,y:groundY},targetAnchor:{x:targetX,y:groundY},actorVisualAnchor:{x:pointX,y:pointY},targetVisualAnchor:{x:targetX,y:groundY},pathActorAnchor:{x:actorX,y:groundY},pathTargetAnchor:{x:targetX,y:groundY},enemyFormationAnchor:{x:targetX,y:groundY},actorPointAtU,actorFacing,bodyHeight,targetFacing:enemyFacing,targetBodyHeight};
    const overrideActive=!state.playing&&Boolean(exact)&&state.framePosePreviewActive,draftPreviewActive=!state.playing&&state.timeDirty,previewNode=overrideActive&&state.framePosePreviewId?poseNodeFor(state.framePosePreviewId):null,previewPose=previewNode?C.copy(previewNode.snapshot.pose):(overrideActive||draftPreviewActive)?C.copy(state.lib.draft.pose):C.copy(sampled.pose),previewVisibility=previewNode?C.copy(previewNode.snapshot.visibility):(overrideActive||draftPreviewActive)?C.copy(state.lib.draft.visibility):sampled.visibility,previewPoseId=overrideActive?(previewNode?.id||''):(frame?.poseId||''),previewLabel=overrideActive?(previewNode?.name||'当前草稿姿势'):poseLabelFor(frame),previewRig=C.rig(previewPose),visiblePoints=Object.entries(previewRig).filter(([id])=>previewVisibility[id]!==false).map(([,point])=>point),boundsPoints=visiblePoints.length?visiblePoints:Object.values(previewRig),minX=Math.min(...boundsPoints.map(point=>point.x)),maxX=Math.max(...boundsPoints.map(point=>point.x)),minY=Math.min(...boundsPoints.map(point=>point.y)),maxY=Math.max(...boundsPoints.map(point=>point.y)),poseWidth=Math.max(1,maxX-minX),poseHeight=Math.max(1,maxY-minY),poseScale=previewCharacterScale(bodyHeight),poseOriginX=pointX,poseFloor=pointY;
    const poseGroup=el('g',{class:'sf-keyframe-pose-preview','data-pose-preview':'true','data-pose-id':previewPoseId,'data-keyframe-pose':'true','aria-label':'拖动当前关键帧姿势调整位置'}),poseMap=point=>({x:poseOriginX+actorFacing*(point.x-previewPose.x)*poseScale,y:poseFloor+(point.y-C.footBottom(previewPose,previewVisibility))*poseScale}),poseLeft=Math.min(poseMap({x:minX,y:0}).x,poseMap({x:maxX,y:0}).x)-18,poseTop=poseMap({x:0,y:minY}).y-18,poseHit=el('rect',{x:poseLeft,y:poseTop,width:poseWidth*poseScale+36,height:poseHeight*poseScale+36,fill:'#fff',opacity:.001,'pointer-events':'all',class:'sf-keyframe-pose-hit','data-keyframe-pose':'true','aria-label':'拖动当前关键帧姿势调整位置'}),previewAttachmentsRaw=overrideActive?(previewNode?.snapshot.attachments||state.lib.draft.attachments||[]):draftPreviewActive?(state.lib.draft.attachments||[]):(sampled.attachmentTransforms||[]),previewAttachments=previewAttachmentsRaw.map((attachment,index)=>({attachment,index})).sort((left,right)=>(left.attachment.zIndex||0)-(right.attachment.zIndex||0)||left.index-right.index).map(value=>value.attachment),appendPreviewWeapons=(group,mapper,scale,minimum=null)=>{for(const attachment of previewAttachments){if(attachment.visible===false)continue;if(minimum!==null&&((attachment.zIndex||0)<0)!==minimum)continue;const worldValue=attachment.world||weaponWorld(attachment,previewPose);group.append(weaponSvgNode(attachment,worldValue,mapper,scale));}};
    poseGroup.append(poseHit);
    if(typeof C.renderSilhouetteSvg==='function'&&typeof C.groupAttachmentNodesByDepthSlot==='function'){
      const slotNodes=C.groupAttachmentNodesByDepthSlot(previewPose,previewAttachments.filter(a=>a.visible!==false),att=>att,att=>weaponSvgNode(att,att.world||weaponWorld(att,previewPose),poseMap,poseScale));
      C.renderSilhouetteSvg(el,{
        pose:previewPose,visibility:previewVisibility,map:poseMap,scale:poseScale,facing:actorFacing,
        idPrefix:'sf-tl-cur',inkColor:'#ffe14b',lineColor:'rgba(22,16,6,0.88)',
        boneClass:'sf-keyframe-pose-bone',headClass:'sf-keyframe-pose-head',slotNodes
      }).forEach(node=>poseGroup.append(node));
    }else{
      appendPreviewWeapons(poseGroup,poseMap,poseScale,true);
      for(const bone of C.boneKeys){if(previewVisibility[bone]===false)continue;const geometry=C.curveGeometry(previewPose,bone,previewRig),a=poseMap(geometry.a),b=poseMap(geometry.b),control=poseMap(geometry.control);poseGroup.append(el('path',{d:`M ${a.x} ${a.y} Q ${control.x} ${control.y} ${b.x} ${b.y}`,class:'sf-keyframe-pose-bone'}));}
      if(previewVisibility.torso!==false)poseGroup.append(torsoNode(previewPose,previewRig,poseMap,{class:'sf-keyframe-pose-bone'}));
      for(const[aId,bId,part]of [['lsh','rsh','torso'],['lh','rh','torso'],['neck','head','head']])if(previewVisibility[part]!==false){const a=poseMap(previewRig[aId]),b=poseMap(previewRig[bId]);poseGroup.append(el('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:'sf-keyframe-pose-bone'}));}
      if(previewVisibility.head!==false){const head=poseMap(previewRig.head);poseGroup.append(el('circle',{cx:head.x,cy:head.y,r:C.bodyProfile.headRadius*poseScale,class:'sf-keyframe-pose-head'}));}
      appendPreviewWeapons(poseGroup,poseMap,poseScale,false);
    }
    const Vfx=window.Paperdoll2Vfx;
    const appendProceduralPreview=layer=>{
      if(!Vfx||!tl.proceduralEffects?.length)return;
      const pScale=previewCharacterScale(bodyHeight);
      const nodes=Vfx.renderProceduralLayer({
        doc:document,core:C,timeline:tl,currentMs:state.time,layer,facing:actorFacing,bodyHeight,actorColor:'#ffe14b',
        sampleAtMs:ms=>{
          const s=sampleTimeline(C.clamp(ms,0,Math.max(1,tl.duration)));
          const pt=rootMotionPreviewPoint(s.rootMotion,{actorX,targetX,groundY,bodyHeight,width,actorFacing})||pointForPosition(s.position);
          const fb=C.footBottom(s.pose,s.visibility);
          return {pose:s.pose,visibility:s.visibility,attachments:s.attachments,attachmentTransforms:s.attachmentTransforms,scale:pScale,origin:pt,map:p=>({x:pt.x+actorFacing*(p.x-s.pose.x)*pScale,y:pt.y+(p.y-fb)*pScale})};
        },
        getAsset:id=>state.assets[id],
        getAssetBounds:asset=>assetContentBounds(asset),
        renderWeaponNode:(att,world,map,scale,opts)=>{const n=weaponSvgNode(att,world,map,scale,'sf-proc-weapon-ghost');if(opts?.opacity!==undefined)n.setAttribute('opacity',String(opts.opacity));return n;}
      });
      nodes.forEach(n=>timelineSvg.append(n));
    };
    const inkOpacity=Vfx&&tl.proceduralEffects?.length?Vfx.computeActorOpacityFactor(C,tl,state.time):1;
    if(inkOpacity<0.999)poseGroup.setAttribute('opacity',inkOpacity.toFixed(3));
    appendTimelineEffectsPreview('behind',effectContext);
    appendProceduralPreview('behind');
    drawReferenceActionPreview(ctx,{width,groundY,actorX,targetX,bodyHeight,pointForPosition});
    if(previewPreviousEnabled(tl)&&previousFrame){
      const previousPose=C.copy(previousFrame.pose),previousVisibility=C.copy(previousFrame.visibility),previousRig=C.rig(previousPose),previousScale=previewCharacterScale(bodyHeight),previousMotion=getTimelineSampler()?.rootMotionAt?.(previousFrame.u),previousPoint=rootMotionPreviewPoint(previousMotion,{actorX,targetX,groundY,bodyHeight,width,actorFacing})||pointForPosition(framePosition(previousFrame)),previousGroup=el('g',{class:'sf-previous-keyframe-pose','data-previous-keyframe':'true','data-previous-frame-u':String(previousFrame.u),'aria-label':'上一关键帧姿势'}),previousMap=point=>({x:previousPoint.x+actorFacing*(point.x-previousPose.x)*previousScale,y:previousPoint.y+(point.y-C.footBottom(previousPose,previousVisibility))*previousScale});
      const previousAttachments=(previousFrame.attachments||[]).filter(a=>a.visible!==false);
      if(typeof C.renderSilhouetteSvg==='function'&&typeof C.groupAttachmentNodesByDepthSlot==='function'){
        const slotNodes=C.groupAttachmentNodesByDepthSlot(previousPose,previousAttachments,att=>att,att=>weaponSvgNode(att,C.attachmentWorldTransform(previousPose,att),previousMap,previousScale,'sf-previous-keyframe-weapon'));
        C.renderSilhouetteSvg(el,{
          pose:previousPose,visibility:previousVisibility,map:previousMap,scale:previousScale,facing:actor.facing,
          idPrefix:'sf-tl-prev',skipLines:true,
          palette:{left:'#b8c9ce',right:'#b8c9ce',center:'#b8c9ce'},
          boneClass:'sf-previous-keyframe-bone',headClass:'sf-previous-keyframe-head',slotNodes
        }).forEach(node=>previousGroup.append(node));
      }else{
        const sortedPrev=previousAttachments.map((attachment,index)=>({attachment,index})).sort((left,right)=>(left.attachment.zIndex||0)-(right.attachment.zIndex||0)||left.index-right.index).map(value=>value.attachment);
        const appendPreviousWeapons=negative=>{for(const attachment of sortedPrev){if(((attachment.zIndex||0)<0)!==negative)continue;previousGroup.append(weaponSvgNode(attachment,C.attachmentWorldTransform(previousPose,attachment),previousMap,previousScale,'sf-previous-keyframe-weapon'));}};
        appendPreviousWeapons(true);
        for(const bone of C.boneKeys){if(previousVisibility[bone]===false)continue;const geometry=C.curveGeometry(previousPose,bone,previousRig),a=previousMap(geometry.a),b=previousMap(geometry.b),control=previousMap(geometry.control);previousGroup.append(el('path',{d:`M ${a.x} ${a.y} Q ${control.x} ${control.y} ${b.x} ${b.y}`,class:'sf-previous-keyframe-bone'}));}
        if(previousVisibility.torso!==false)previousGroup.append(torsoNode(previousPose,previousRig,previousMap,{class:'sf-previous-keyframe-bone'}));
        for(const[aId,bId,part]of [['lsh','rsh','torso'],['lh','rh','torso'],['neck','head','head']])if(previousVisibility[part]!==false){const a=previousMap(previousRig[aId]),b=previousMap(previousRig[bId]);previousGroup.append(el('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:'sf-previous-keyframe-bone'}));}
        if(previousVisibility.head!==false){const head=previousMap(previousRig.head);previousGroup.append(el('circle',{cx:head.x,cy:head.y,r:C.bodyProfile.headRadius*previousScale,class:'sf-previous-keyframe-head'}));}
        appendPreviousWeapons(false);
      }
      timelineSvg.append(previousGroup);const previousTitle=el('text',{x:previousPoint.x,y:44,'text-anchor':'middle',class:'sf-previous-keyframe-label'});previousTitle.textContent='上一关键帧';timelineSvg.append(previousTitle);
    }
    const nextFrame=exact?(frameIndex>=0&&frameIndex<state.lib.timeline.frames.length-1?state.lib.timeline.frames[frameIndex+1]:null):(segment.hasNext?segment.b:null);
    if(state.previewNextKeyframe&&nextFrame){
      const nextPose=C.copy(nextFrame.pose),nextVisibility=C.copy(nextFrame.visibility),nextScale=previewCharacterScale(bodyHeight),nextMotion=getTimelineSampler()?.rootMotionAt?.(nextFrame.u),nextPoint=rootMotionPreviewPoint(nextMotion,{actorX,targetX,groundY,bodyHeight,width,actorFacing})||pointForPosition(framePosition(nextFrame)),nextGroup=el('g',{class:'sf-next-keyframe-pose','data-next-keyframe':'true','data-next-frame-u':String(nextFrame.u),'aria-label':'下一关键帧姿势','pointer-events':'none'}),nextMap=point=>({x:nextPoint.x+actorFacing*(point.x-nextPose.x)*nextScale,y:nextPoint.y+(point.y-C.footBottom(nextPose,nextVisibility))*nextScale});
      const nextAttachments=(nextFrame.attachments||[]).filter(a=>a.visible!==false);
      if(typeof C.renderSilhouetteSvg==='function'&&typeof C.groupAttachmentNodesByDepthSlot==='function'){
        const slotNodes=C.groupAttachmentNodesByDepthSlot(nextPose,nextAttachments,att=>att,att=>weaponSvgNode(att,C.attachmentWorldTransform(nextPose,att),nextMap,nextScale,'sf-next-keyframe-weapon'));
        C.renderSilhouetteSvg(el,{
          pose:nextPose,visibility:nextVisibility,map:nextMap,scale:nextScale,facing:actorFacing,
          idPrefix:'sf-tl-next',skipLines:true,
          palette:{left:'#f59e0b',right:'#f59e0b',center:'#f59e0b'},
          boneClass:'sf-next-keyframe-bone',headClass:'sf-next-keyframe-head',slotNodes
        }).forEach(node=>nextGroup.append(node));
      }
      timelineSvg.append(nextGroup);
      const nextTitle=el('text',{x:nextPoint.x,y:58,'text-anchor':'middle',class:'sf-next-keyframe-label','pointer-events':'none'});nextTitle.textContent='下一关键帧';timelineSvg.append(nextTitle);
    }
    timelineSvg.append(poseGroup);appendProceduralPreview('front');appendTimelineEffectsPreview('front',effectContext);
    drawTimelineEffectFirstFrameReference({actorX,targetX,groundY,bodyHeight,width,actorFacing,pointForPosition,effectContext});
    const poseTitle=el('text',{x:poseOriginX,y:28,'text-anchor':'middle',class:'sf-keyframe-pose-label'});poseTitle.textContent='当前关键帧姿势 · '+previewLabel;timelineSvg.append(poseTitle);
    const appendAnchor=(anchor,x)=>{if(anchor.visible===false)return;timelineSvg.append(el('circle',{cx:x,cy:groundY,r:4.5,class:'sf-preview-anchor '+(anchor.side==='ally'?'sf-preview-anchor-ally':'sf-preview-anchor-enemy'),'data-anchor':anchor.id,'aria-label':anchor.label+'位置标记'}));const label=el('text',{x,y:groundY+28,'text-anchor':'middle',class:'sf-preview-anchor-label'});label.textContent=anchor.label;timelineSvg.append(label);};
    appendAnchor(actor,actorX);appendAnchor(target,targetX);
    const rootMotionActive=Boolean(sampled.rootMotion&&sampled.rootMotion.mode!=='none'),keyframePoint=el('polygon',{cx:pointX,cy:pointY,points:`${pointX},${pointY-7} ${pointX+7},${pointY} ${pointX},${pointY+7} ${pointX-7},${pointY}`,class:'sf-keyframe-position','data-keyframe-point':'true','data-root-motion-mode':rootMotionActive?sampled.rootMotion.mode:'none','aria-label':rootMotionActive?'当前根部位移位置点':'当前关键帧位置点'});timelineSvg.append(keyframePoint);const keyframeLabel=el('text',{x:pointX,y:pointY-16,'text-anchor':'middle',class:'sf-keyframe-position-label'});keyframeLabel.textContent=rootMotionActive?'根部位移位置':'关键帧位置点';timelineSvg.append(keyframeLabel);
    if(ctx.guides.formation){const slot=(center,side,label)=>[-1,0,1].forEach((offset,index)=>{const x=center+offset*width*.07;timelineSvg.append(el('line',{x1:x,y1:groundY-15,x2:x,y2:groundY+15,class:'sf-preview-formation-tick'}));timelineSvg.append(el('circle',{cx:x,cy:groundY,r:4,class:'sf-preview-formation-dot '+(side==='ally'?'sf-formation-ally':'sf-formation-enemy')}));const text=el('text',{x,y:groundY-24,'text-anchor':'middle',class:'sf-preview-formation-label'});text.textContent=label+(index===0?'前':index===1?'中':'后');timelineSvg.append(text);});slot(actorX,'ally','我方');slot(targetX,'enemy','敌方');const text=el('text',{x:width-18,y:28,'text-anchor':'end',class:'sf-preview-guide-label'});text.textContent='阵位提示';timelineSvg.append(text);}
    const showMeleeStrikeTarget=activeTimelineAction()?.category==='active'&&activeRoleValue(activeTimelineAction())==='strike'&&(C.normalizePreviewContext(tl.previewContext).anchorMode||'melee')==='melee';
    const selectedEffAnchor=selectedTimelineEffectFrame()?.anchor||selectedTimelineEffect()?.anchor;
    drawAttackPointAndTargetReference({frame:exact,actorX,targetX,groundY,bodyHeight,targetBodyHeight,originX:pointX,originY:pointY,actorFacing,targetFacing:enemyFacing,width,showTargetReference:showMeleeStrikeTarget||['target','target_fixed','enemy_formation'].includes(selectedEffAnchor)});
    drawTimelineEffectSelection(effectContext);
  }
  function playbackMarkerRanges(fromU,toU,wrapped=false){
    const sampler=getTimelineSampler(),endU=sampler?.lastKeyframeU?sampler.lastKeyframeU():C.lastKeyframeU(state.lib.timeline);
    if(wrapped)return [{fromU,toU:endU},{fromU:-1,toU}].filter(range=>range.toU>range.fromU);
    return [{fromU,toU}];
  }
  function consumePlaybackMarkers(fromU,toU,wrapped=false,playbackTime=state.time){
    const sampler=getTimelineSampler(),between=sampler?.markersBetween?(a,b)=>sampler.markersBetween(a,b):(a,b)=>C.markersBetween(state.lib.timeline,a,b),ranges=playbackMarkerRanges(fromU,toU,wrapped),events=ranges.flatMap(range=>between(range.fromU,range.toU).map(marker=>({...C.copy(marker),fromU,toU,wrapped,segmentFromU:range.fromU,segmentToU:range.toU,playbackTime})));
    if(!events.length)return [];
    state.playbackMarkers=[...state.playbackMarkers,...events].slice(-200);window.__paperdoll2PlaybackMarkers=state.playbackMarkers;
    window.dispatchEvent(new CustomEvent('paperdoll2:timeline-markers',{detail:{markers:events,fromU,toU,wrapped,ranges}}));
    return events;
  }
  function resetPlaybackMarkers(){state.playbackMarkers=[];window.__paperdoll2PlaybackMarkers=[];}
  function stop(){state.turn=null;state.playing=false;state.playbackMode=null;cancelAnimationFrame(state.raf);resetPlaybackMarkers();if(state.comboPlaying){state.comboPlaying=false;cancelAnimationFrame(state.comboRaf);state.comboRaf=0;}}
  function pauseTimelinePlayback(message='播放已暂停'){
    if(!state.playing||state.turn)return false;
    state.playing=false;cancelAnimationFrame(state.raf);syncInputs();drawTimelinePreview();syncStatus();if(message)notice(message);return true;
  }
  function startTimelinePlayback(mode=null){
    clearFramePosePreview();if(state.timeDirty)record();invalidateTimelineSample();const tl=state.lib.timeline,endTime=timelinePlaybackEnd(),playMode=mode||state.playbackMode||(tl.playback?.loop==='loop'?'loop':'single');
    if(endTime<=0){state.time=0;syncInputs();drawTimelinePreview();notice('当前时间轴只有起始关键帧，没有可播放的过渡');return false;}
    const getAbWindow=()=>{
      const a=state.loopRange?.startU,b=state.loopRange?.endU;
      if(Number.isFinite(a)&&Number.isFinite(b)&&b>a){
        const sMs=C.clamp(a/tl.timeBasis*tl.duration,0,endTime),eMs=C.clamp(b/tl.timeBasis*tl.duration,0,endTime);
        if(eMs>sMs+1)return {startMs:sMs,endMs:eMs,active:true};
      }
      return {startMs:0,endMs:endTime,active:false};
    };
    const initWin=getAbWindow();
    if(state.time<initWin.startMs||state.time>=initWin.endMs){state.time=initWin.startMs;applySampledPose(sampleTimeline(state.time));draw();drawTimelinePreview();}
    state.playing=true;state.playbackMode=playMode;let last=performance.now();
    if(state.time===0)consumePlaybackMarkers(-1,0,false,0);
    function step(now){
      if(!state.playing||state.turn)return;
      const speed=state.previewSpeed||1,win=getAbWindow(),span=Math.max(1,win.endMs-win.startMs);
      const elapsed=Math.max(0,now-last)*speed;last=now;const looping=state.playbackMode==='loop',previousTime=state.time,previousU=timelineU(previousTime);let nextTime=previousTime+elapsed,wrapped=false;
      if(looping){
        if(nextTime>=win.endMs){wrapped=true;nextTime=win.startMs+((nextTime-win.startMs)%span);}
        else if(nextTime<win.startMs)nextTime=win.startMs;
      }else nextTime=Math.min(win.endMs,nextTime);
      const nextU=timelineU(nextTime);state.time=nextTime;consumePlaybackMarkers(previousU,nextU,wrapped,nextTime);
      const ended=!looping&&nextTime>=win.endMs;
      if(ended&&!win.active&&tl.playback?.endPolicy==='return_to_start'){
        state.time=0;const first=tl.frames[0];if(first){state.lib.draft.pose=C.copy(first.pose);state.lib.draft.visibility=C.copy(first.visibility);state.lib.draft.attachments=C.copy(first.attachments||[]);state.sampledAttachmentTransforms=C.evaluateTimeline(tl,0).attachmentTransforms;}state.playing=false;state.playbackMode=null;render();notice('播放结束 · 已回到起始帧');return;
      }
      const sampled=sampleTimeline(state.time);applySampledPose(sampled);setTimelineCursor(timelineU());draw();drawTimelinePreview();syncInputs();
      if(ended){state.playing=false;state.playbackMode=null;syncInputs();drawTimelinePreview();notice(win.active?'A-B 区间播放结束':'播放结束 · 已停在末帧');return;}
      state.raf=requestAnimationFrame(step);
    }
    state.raf=requestAnimationFrame(step);syncInputs();return true;
  }
  function sameSkeleton(left,right){return Boolean(left?.pose&&right?.pose&&left?.visibility&&right?.visibility)&&Object.keys(left.pose).length===Object.keys(right.pose).length&&Object.keys(left.pose).every(key=>Math.abs(left.pose[key]-right.pose[key])<1e-7)&&Object.keys(left.visibility).length===Object.keys(right.visibility).length&&Object.keys(left.visibility).every(key=>left.visibility[key]===right.visibility[key]);}
  function record(){
    const tl=state.lib.timeline,u=Math.round(timelineU()),frame=tl.frames.find(f=>f.u===u);
    if(!frame&&tl.frames.length>=200)throw new Error('最多 200 个关键帧，请先删除不需要的帧');
    const poseId=q('frame-pose')?.value||null,poseNode=poseNodeFor(poseId),sampled=sampleTimeline(state.time),position=frame?framePosition(frame):C.normalizeKeyframePosition(sampled.position),sampledAttachments=state.timeDirty?currentAttachments():attachmentsForSample(sampled);
    const source=state.timeDirty?C.snapshot(current(),state.lib.draft.visibility,sampledAttachments):frame?C.snapshot(frame.pose,frame.visibility,frame.attachments):poseNode?C.copy(poseNode.snapshot):C.snapshot(current(),state.lib.draft.visibility,sampledAttachments);
    const editedSkeleton=state.timeDirty&&!sameSkeleton(source,sampled);
    const linkedPoseId=poseNode&&!editedSkeleton?poseNode.id:null;
    if(linkedPoseId){source.pose=C.copy(poseNode.snapshot.pose);source.visibility=C.copy(poseNode.snapshot.visibility);source.attachments=C.linkedAttachments(source.attachments,poseNode.snapshot.attachments);}
    const value={u,...C.copy(source),poseId:linkedPoseId,position,transition:frame?.transition||C.normalizeTransition()};
    if(frame)Object.assign(frame,value);else tl.frames.push(value);
    tl.frames.sort((a,b)=>a.u-b.u);state.timeDirty=false;invalidateTimelineSample();
  }
  function edited(){if(state.viewMode==='timeline')state.poseDraftBeforePreview=null;state.timeDirty=true;state.sampledAttachmentTransforms=null;changed();}
  function seekMs(value){stop();clearFramePosePreview();const hadEdit=state.timeDirty;if(hadEdit)history();try{if(hadEdit)record();const tl=state.lib.timeline;state.time=C.clamp(Number(value)||0,0,tl.duration);applySampledPose(sampleTimeline(state.time));state.timeDirty=false;if(hadEdit)changed();else render();}catch(error){notice(error.message,true);}}
  function seekU(value){stop();clearFramePosePreview();const hadEdit=state.timeDirty;if(hadEdit)history();try{if(hadEdit)record();const tl=state.lib.timeline;state.time=C.clamp(Math.round(Number(value))/tl.timeBasis*tl.duration,0,tl.duration);applySampledPose(sampleTimeline(state.time));state.timeDirty=false;if(hadEdit)changed();else render();}catch(error){notice(error.message,true);}}
  function updateWeaponTransform(item,worldValue,pose=current()){item.transform=C.attachmentLocalFromWorld?C.attachmentLocalFromWorld(pose,item,worldValue):C.normalizeAttachmentTransform(worldValue);}
  function weaponById(id){return state.lib.draft.attachments?.find(item=>item.id===id)||null;}
  function enterWeaponTransform(){const item=selectedAttachment();if(!item||item.locked||attachmentKind(item)==='weapon'&&state.viewMode!=='skeleton')return false;state.effectGradientDrawMode=false;state.weaponTransformSnapshot={item:C.copy(item),timeDirty:state.timeDirty,sampledAttachmentTransforms:C.copy(state.sampledAttachmentTransforms),undoLen:state.undo.length,redoBefore:state.redo.slice()};state.weaponTransformMode=true;renderWeapons();draw();return true;}
  function commitWeaponTransform(){state.weaponTransformSnapshot=null;state.weaponTransformMode=false;state.weaponDrag=null;renderWeapons();draw();}
  function cancelWeaponTransform(){const item=selectedAttachment(),snapshot=state.weaponTransformSnapshot;if(item&&snapshot?.item)Object.assign(item,C.copy(snapshot.item));if(snapshot){state.timeDirty=snapshot.timeDirty===true;state.sampledAttachmentTransforms=C.copy(snapshot.sampledAttachmentTransforms);if(Number.isInteger(snapshot.undoLen)&&state.undo.length>snapshot.undoLen)state.undo.length=snapshot.undoLen;if(Array.isArray(snapshot.redoBefore))state.redo=snapshot.redoBefore;}state.weaponTransformSnapshot=null;state.weaponDrag=null;state.weaponTransformMode=false;changed();}
  function pick(e){const gradientHandle=e.target.closest('[data-effect-gradient-handle]');if(gradientHandle)return{kind:'effect-gradient',id:gradientHandle.dataset.effectId,handle:gradientHandle.dataset.effectGradientHandle};const gradientArea=e.target.closest('[data-effect-gradient-area]');if(gradientArea)return{kind:'effect-gradient',id:gradientArea.dataset.effectGradientArea,handle:'new'};const anchorHandle=e.target.closest('[data-weapon-anchor]');if(anchorHandle)return{kind:'weapon-anchor',id:anchorHandle.dataset.weaponId,transform:'pivot'};const transform=e.target.closest('[data-weapon-transform]');if(transform)return{kind:'weapon-transform',id:transform.dataset.weaponId,transform:transform.dataset.weaponTransform,handle:transform.dataset.weaponHandle===undefined?undefined:Number(transform.dataset.weaponHandle)};const r=svg.getBoundingClientRect(),pt={x:e.clientX-r.left,y:e.clientY-r.top};const nearestSkeletonHit=()=>{let best=null,distance=20;for(const hit of state.hits){const d=Math.hypot(hit.point.x-pt.x,hit.point.y-pt.y);if(d<distance){distance=d;best=hit;}}return best;};const weapon=e.target.closest('[data-weapon]');if(weapon){const att=weaponById(weapon.dataset.weapon);if(!att?.locked)return{kind:'weapon',id:weapon.dataset.weapon};const under=nearestSkeletonHit();if(under)return under;return{kind:'weapon',id:weapon.dataset.weapon};}const direct=e.target.closest('[data-kind]');if(direct)return{kind:direct.dataset.kind,id:direct.dataset.id};return nearestSkeletonHit();}
  function beginEffectGradientDrag(e,hit){
    const item=selectedEffect();if(!item||item.id!==hit.id||!item.gradient?.enabled||!state.effectGradientDrawMode||item.locked)return false;
    history();const worldValue=weaponWorld(item),point=world(e),original=C.copy(item.gradient),local=effectGradientLocalPoint(item,worldValue,point);
    state.effectGradientDrag={pointerId:e.pointerId,id:item.id,handle:hit.handle,original,originalTimeDirty:state.timeDirty,startWorld:point,start:local,moved:false};
    if(hit.handle==='new')item.gradient={...item.gradient,start:local,end:local};
    draw();return true;
  }
  function updateEffectGradientDrag(e){
    const drag=state.effectGradientDrag,item=weaponById(drag?.id);if(!drag||!item)return false;
    const worldValue=weaponWorld(item),point=world(e);let target=point;
    if(drag.handle==='new'&&e.shiftKey){const dx=point.x-drag.startWorld.x,dy=point.y-drag.startWorld.y,length=Math.hypot(dx,dy),angle=Math.round(Math.atan2(dy,dx)/(Math.PI/4))*(Math.PI/4);target={x:drag.startWorld.x+length*Math.cos(angle),y:drag.startWorld.y+length*Math.sin(angle)};}
    const local=effectGradientLocalPoint(item,worldValue,target);
    if(drag.handle==='new')item.gradient={...item.gradient,start:drag.start,end:local};
    else item.gradient={...item.gradient,[drag.handle]:local};
    drag.moved=drag.moved||Math.hypot(point.x-drag.startWorld.x,point.y-drag.startWorld.y)>2;
    state.timeDirty=true;draw();syncStatus();return true;
  }
  function endEffectGradientDrag(e,cancelled=false){
    const drag=state.effectGradientDrag;if(!drag)return false;const item=weaponById(drag.id);
    const gradient=item?.gradient,distance=gradient?Math.hypot(gradient.end.x-gradient.start.x,gradient.end.y-gradient.start.y):0;
    if(item&&(cancelled||!drag.moved||distance<.015))item.gradient=C.copy(drag.original);
    state.effectGradientDrag=null;try{svg.releasePointerCapture(e.pointerId);}catch(_){}
    if(cancelled||!drag.moved||distance<.015){state.timeDirty=drag.originalTimeDirty;render();if(!cancelled)notice('请在特效范围内拖出一条渐隐线');}
    else changed('特效线性渐隐已更新');
    return true;
  }
  function beginWeaponDrag(e,hit){
    const item=weaponById(hit.id);if(!item||attachmentKind(item)==='weapon'&&state.viewMode!=='skeleton')return false;if(state.weaponId!==item.id)state.effectGradientDrawMode=false;state.weaponId=item.id;if(attachmentKind(item)==='effect')state.effectAssetId=item.assetId;else state.weaponAssetId=item.assetId;state.nodeFocus=null;syncNodeFocus();
    if(item.locked){renderWeapons();syncNodeFocus();draw();return true;}
    const isPinned=item.binding?.mode==='bone'&&item.binding?.pinToSocket===true;
    const transformDrag=hit.kind==='weapon-transform'||(hit.kind!=='weapon-anchor'&&state.weaponTransformMode);
    const pose=current(),original=C.copy(item),originalWorld=C.attachmentWorldTransform(pose,original),start=world(e),center={x:originalWorld.x,y:originalWorld.y};
    const inverseAngle=-C.rad(originalWorld.rotation||0),dx=start.x-center.x,dy=start.y-center.y;
    const originalCorners=weaponCorners(item,originalWorld),boxCenter=originalCorners.reduce((sum,point)=>({x:sum.x+point.x/4,y:sum.y+point.y/4}),{x:0,y:0});
    let dragKind=hit.kind==='weapon-anchor'?'pivot':hit.kind==='weapon-transform'?hit.transform:'move';
    if(dragKind==='move'&&isPinned)dragKind='rotate';
    state.weaponDrag={pointerId:e.pointerId,kind:dragKind,handle:hit.handle,id:item.id,original,originalWorld,start,startClient:{x:e.clientX,y:e.clientY},moved:false,center,boxCenter,startAngle:Math.atan2(start.y-center.y,start.x-center.x),startDistance:Math.max(.001,Math.hypot(start.x-center.x,start.y-center.y)),startLocal:{x:dx*Math.cos(inverseAngle)-dy*Math.sin(inverseAngle),y:dx*Math.sin(inverseAngle)+dy*Math.cos(inverseAngle)}};
    if(transformDrag){
      if(!state.weaponTransformSnapshot)state.weaponTransformSnapshot={item:C.copy(original),timeDirty:state.timeDirty,sampledAttachmentTransforms:C.copy(state.sampledAttachmentTransforms),undoLen:state.undo.length,redoBefore:state.redo.slice()};
      state.weaponTransformMode=true;
    }else state.weaponTransformSnapshot=null;
    return true;
  }
  function updateWeaponDrag(e){
    const drag=state.weaponDrag,item=weaponById(drag?.id);if(!drag||!item)return false;
    if(!drag.moved&&Math.hypot(e.clientX-drag.startClient.x,e.clientY-drag.startClient.y)<2)return true;
    if(!drag.moved){history();drag.moved=true;}
    const pose=current(),pt=world(e),worldValue={...drag.originalWorld};
    const isPinned=item.binding?.mode==='bone'&&item.binding?.pinToSocket===true;
    if(drag.kind==='move'){worldValue.x=drag.originalWorld.x+pt.x-drag.start.x;worldValue.y=drag.originalWorld.y+pt.y-drag.start.y;updateWeaponTransform(item,worldValue,pose);}
    else if(drag.kind==='rotate'){
      let nextRot=drag.originalWorld.rotation+C.deg(Math.atan2(pt.y-drag.center.y,pt.x-drag.center.x)-drag.startAngle);
      if(e.shiftKey)nextRot=Math.round(nextRot/15)*15;
      worldValue.rotation=nextRot;updateWeaponTransform(item,worldValue,pose);
    }
    else if(drag.kind==='pivot'){
      const viewBox=assetViewBox(state.assets[item.assetId]),angle=-C.rad(worldValue.rotation||0),dx=pt.x-drag.center.x,dy=pt.y-drag.center.y,localX=dx*Math.cos(angle)-dy*Math.sin(angle),localY=dx*Math.sin(angle)+dy*Math.cos(angle),sx=(worldValue.scaleX||1)*(item.flipX===true?-1:1),sy=(worldValue.scaleY||1)*(item.flipY===true?-1:1);
      const nextPivot={x:C.clamp(drag.original.pivot.x+localX/(sx||1)/Math.max(1,viewBox[2]),0,1),y:C.clamp(drag.original.pivot.y+localY/(sy||1)/Math.max(1,viewBox[3]),0,1)};
      item.pivot=nextPivot;
      if(!isPinned){
        const dLocalX=(nextPivot.x-drag.original.pivot.x)*viewBox[2]*sx,dLocalY=(nextPivot.y-drag.original.pivot.y)*viewBox[3]*sy;
        const rot=C.rad(worldValue.rotation||0),cos=Math.cos(rot),sin=Math.sin(rot);
        worldValue.x=drag.originalWorld.x+dLocalX*cos-dLocalY*sin;
        worldValue.y=drag.originalWorld.y+dLocalX*sin+dLocalY*cos;
        updateWeaponTransform(item,worldValue,pose);
      }
    } else {
      const asset=state.assets[item.assetId],viewBox=assetViewBox(asset),bounds=assetContentBounds(asset);
      const angle=-C.rad(drag.originalWorld.rotation||0),dx=pt.x-drag.center.x,dy=pt.y-drag.center.y,lx=dx*Math.cos(angle)-dy*Math.sin(angle),ly=dx*Math.sin(angle)+dy*Math.cos(angle),handle=Number.isInteger(drag.handle)?drag.handle:-1;
      if(handle<0){const ratio=Math.max(.01,Math.hypot(pt.x-drag.center.x,pt.y-drag.center.y)/drag.startDistance);worldValue.scaleX=drag.originalWorld.scaleX*ratio;worldValue.scaleY=drag.originalWorld.scaleY*ratio;}
      else {
        const axes=handle<4?[{x:-1,y:-1},{x:1,y:-1},{x:1,y:1},{x:-1,y:1}][handle]:[{x:0,y:-1},{x:1,y:0},{x:0,y:1},{x:-1,y:0}][handle-4];
        const minRefX=Math.max(6,bounds.width*Math.abs(drag.originalWorld.scaleX||1)*.08);
        const minRefY=Math.max(6,bounds.height*Math.abs(drag.originalWorld.scaleY||1)*.08);
        const rx=axes.x?(Math.abs(drag.startLocal.x)>=minRefX?C.clamp(Math.abs(lx)/Math.abs(drag.startLocal.x),.01,100):C.clamp(1+(lx-drag.startLocal.x)*axes.x/Math.max(12,bounds.width*Math.abs(drag.originalWorld.scaleX||1)),.01,100)):1;
        const ry=axes.y?(Math.abs(drag.startLocal.y)>=minRefY?C.clamp(Math.abs(ly)/Math.abs(drag.startLocal.y),.01,100):C.clamp(1+(ly-drag.startLocal.y)*axes.y/Math.max(12,bounds.height*Math.abs(drag.originalWorld.scaleY||1)),.01,100)):1;
        const ratio=e.shiftKey?(axes.x&&axes.y?Math.max(rx,ry):axes.x?rx:ry):1;
        if(e.shiftKey){worldValue.scaleX=drag.originalWorld.scaleX*ratio;worldValue.scaleY=drag.originalWorld.scaleY*ratio;}
        else {worldValue.scaleX=drag.originalWorld.scaleX*(axes.x?rx:1);worldValue.scaleY=drag.originalWorld.scaleY*(axes.y?ry:1);}
        if(e.altKey){
          const pivot=item.pivot||{x:.5,y:.5},localCenter={x:(bounds.x-viewBox[0]+bounds.width*.5)-viewBox[2]*pivot.x,y:(bounds.y-viewBox[1]+bounds.height*.5)-viewBox[3]*pivot.y},rotAngle=C.rad(worldValue.rotation||0),cos=Math.cos(rotAngle),sin=Math.sin(rotAngle),sx=worldValue.scaleX*(item.flipX===true?-1:1),sy=worldValue.scaleY*(item.flipY===true?-1:1);
          worldValue.x=drag.boxCenter.x-(localCenter.x*sx*cos-localCenter.y*sy*sin);worldValue.y=drag.boxCenter.y-(localCenter.x*sx*sin+localCenter.y*sy*cos);
        }
      }
      updateWeaponTransform(item,worldValue,pose);
    }
    state.timeDirty=true;draw();syncInputs();syncStatus();return true;
  }
  function endWeaponDrag(e,cancelled=false){
    const drag=state.weaponDrag;if(!drag)return false;const item=weaponById(drag.id);if(cancelled&&item)Object.assign(item,C.copy(drag.original));state.weaponDrag=null;try{svg.releasePointerCapture(e.pointerId);}catch(_){}if(!cancelled&&drag.moved)changed((attachmentKind(item)==='effect'?'特效':'武器')+'变换已更新');else render();return true;
  }
  function beginCanvasPan(e){
    if(state.canvasPan||state.drag||state.weaponDrag||state.effectGradientDrag)return;
    e.preventDefault();const rect=svg.getBoundingClientRect(),editor=state.lib.editor;
    state.canvasPan={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,offsetX:editor.zoomOffsetX,offsetY:editor.zoomOffsetY,previewX:editor.zoomOffsetX,previewY:editor.zoomOffsetY,unitX:state.width/rect.width,unitY:state.height/rect.height};
    svg.classList.add('sf-stage-panning');try{svg.setPointerCapture(e.pointerId);}catch(_){}
  }
  function moveCanvasPan(e){
    const pan=state.canvasPan;if(!pan||e.pointerId!==pan.pointerId)return false;
    if(pan.previewX===pan.offsetX&&pan.previewY===pan.offsetY&&Math.hypot(e.clientX-pan.startX,e.clientY-pan.startY)<2)return true;
    const x=C.clamp(pan.offsetX+(e.clientX-pan.startX)*pan.unitX/state.width,-20,20),y=C.clamp(pan.offsetY+(e.clientY-pan.startY)*pan.unitY/state.height,-20,20);
    if(x===pan.previewX&&y===pan.previewY)return true;
    pan.previewX=x;pan.previewY=y;draw();return true;
  }
  function endCanvasPan(e,cancelled=false){
    const pan=state.canvasPan;if(!pan||e.pointerId!==pan.pointerId)return false;
    state.canvasPan=null;svg.classList.remove('sf-stage-panning');try{svg.releasePointerCapture(e.pointerId);}catch(_){}
    if(!cancelled&&(pan.previewX!==pan.offsetX||pan.previewY!==pan.offsetY)){
      state.lib.editor.zoomOffsetX=pan.previewX;state.lib.editor.zoomOffsetY=pan.previewY;state.generation++;schedule();draw();syncStatus();notice('已平移画布');
    }else draw();return true;
  }
  svg.addEventListener('auxclick',e=>{if(e.button===1)e.preventDefault();});
  svg.addEventListener('pointerdown',e=>{if(!state.ready||state.playing||state.blocked||state.canvasPan)return;if(e.button===1||(e.button===0&&state.spacePanning)){beginCanvasPan(e);return;}if(e.button!==0)return;clearSocketFlash();const hit=pick(e);if(hit?.kind==='curve'&&hit.id==='torso'&&C.curveGeometry(current(),'torso').curveLength<4){notice('当前朝向下躯干弧度几乎不可见，请转回可见角度后拖动');return;}if(hit?.kind==='effect-gradient'){e.preventDefault();if(beginEffectGradientDrag(e,hit)){try{svg.setPointerCapture(e.pointerId);}catch(_){}renderWeapons();draw();}return;}if(hit?.kind==='weapon'||hit?.kind==='weapon-transform'||hit?.kind==='weapon-anchor'){e.preventDefault();if(beginWeaponDrag(e,hit)){try{svg.setPointerCapture(e.pointerId);}catch(_){}renderWeapons();draw();}return;}if(!hit){if(state.nodeFocus||state.weaponId||state.weaponTransformMode){state.nodeFocus=null;state.weaponId=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;state.weaponDrag=null;state.effectGradientDrawMode=false;renderWeapons();syncNodeFocus();draw();}return;}e.preventDefault();if(state.weaponId||state.weaponTransformMode){state.weaponId=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;state.weaponDrag=null;state.effectGradientDrawMode=false;renderWeapons();}const undoBefore=state.undo.slice(),redoBefore=state.redo.slice();history();state.nodeFocus=focusForHit(hit);syncNodeFocus();const original=C.copy(current()),h=C.handleDefs[hit.id];
    const selectingBone=hit.kind==='stretch'||hit.kind==='curve'||Boolean(h?.bone);
    if(selectingBone||hit.id==='neck'||hit.id==='hip'){
      state.bone=selectingBone?(hit.kind==='stretch'||hit.kind==='curve'?hit.id:h.bone):'torso';
      if(selectingBone&&hit.kind==='stretch'){if(state.bone==='torso')C.alignTorsoToView(current());else C.alignChainToView(current(),C.chains[C.defs[state.bone].chain]);}
    }
    const p=current(),j=C.rig(p),bone=h?.bone,chain=bone?C.chains[C.defs[bone].chain]:null,viewPlane=true,viewDepth=chain?(h.kind==='upper'?j[C.defs[chain.upper].b].z:j[chain.end].z):null;
    const pinnedFeet=h?.kind==='root'?{la:state.pinLeftFoot?{...j.la}:null,ra:state.pinRightFoot?{...j.ra}:null}:null;
    state.drag={...hit,start:world(e),startClient:{x:e.clientX,y:e.clientY},moved:false,undoBefore,redoBefore,pose:C.copy(p),original,chain,viewPlane,viewDepth,pinnedFeet};if(hit.kind==='stretch'){const v=C.vector(p,hit.id),len=Math.max(.001,Math.hypot(v.x,v.y));state.drag.axis={x:v.x/len,y:v.y/len};state.drag.length=C.displayLength(p,hit.id);}
    else if(hit.id==='head'){const head=C.rig(p).head;state.drag.headOffset={x:head.x-state.drag.start.x,y:head.y-state.drag.start.y};}
    else if(hit.kind==='curve'){const g=C.curveGeometry(p,hit.id);state.drag.normal=g.normal;state.drag.length=Math.max(.001,g.curveLength);state.drag.curve=p[hit.id+'Curve']??0;}
    svg.setPointerCapture(e.pointerId);renderLayers();syncInputs();draw();});
  svg.addEventListener('pointermove',e=>{if(moveCanvasPan(e))return;if(state.effectGradientDrag){updateEffectGradientDrag(e);return;}if(state.weaponDrag){updateWeaponDrag(e);return;}const drag=state.drag;if(!drag)return;if(!drag.moved&&Math.hypot(e.clientX-drag.startClient.x,e.clientY-drag.startClient.y)<2)return;drag.moved=true;const pt=world(e),p=current();
    if(drag.kind==='stretch')C.setDisplayLength(p,drag.id,drag.length+2*((pt.x-drag.start.x)*drag.axis.x+(pt.y-drag.start.y)*drag.axis.y));
    else if(drag.kind==='curve')C.setCurve(p,drag.id,C.clamp(drag.curve+((pt.x-drag.start.x)*drag.normal.x+(pt.y-drag.start.y)*drag.normal.y)/drag.length,-.3,.3));
    else {const h=C.handleDefs[drag.id],j=C.rig(p),chain=drag.chain||C.chains[C.defs[h.bone]?.chain];
      if(h.kind==='root'){
        p.x=C.clamp(drag.pose.x+pt.x-drag.start.x,-10000,10000);p.y=C.clamp(drag.pose.y+pt.y-drag.start.y,-10000,10000);
        if(drag.pinnedFeet?.la){if(drag.viewPlane&&C.solveIKView)C.solveIKView(p,C.chains.leftLeg,drag.pinnedFeet.la,drag.pinnedFeet.la.z);else C.solveIK(p,C.chains.leftLeg,drag.pinnedFeet.la);}
        if(drag.pinnedFeet?.ra){if(drag.viewPlane&&C.solveIKView)C.solveIKView(p,C.chains.rightLeg,drag.pinnedFeet.ra,drag.pinnedFeet.ra.z);else C.solveIK(p,C.chains.rightLeg,drag.pinnedFeet.ra);}
      }else if(h.kind==='end'){if(drag.viewPlane&&chain&&C.solveIKView)C.solveIKView(p,chain,pt,drag.viewDepth);else C.solveIK(p,chain,pt);}
      else if(h.kind==='upper'){
        if(state.fkMode&&chain){
          if(C.rotateChainFKView)C.rotateChainFKView(p,chain,pt,drag.viewDepth,e.shiftKey?15:0);
          else{
            const origin=j[C.defs[chain.upper].a];
            let screenDeg=C.deg(Math.atan2(pt.y-origin.y,pt.x-origin.x));
            if(e.shiftKey)screenDeg=Math.round(screenDeg/15)*15;
            const parentDeg=(chain.upper==='lu'||chain.upper==='ru')?C.deg(Math.atan2(j.neck.y-j.hip.y,j.neck.x-j.hip.x)):0;
            C.setDisplayAngle(p,chain.upper,C.shortest(0,screenDeg-parentDeg));
          }
        }else if(drag.viewPlane&&chain&&C.moveMiddleJointView)C.moveMiddleJointView(p,chain,pt,drag.pose,drag.viewDepth);
        else C.moveMiddleJoint(p,chain,pt,drag.pose);
      }else if(h.kind==='head'){p.headPlane=p.yaw;let targetHead=C.deg(Math.atan2(pt.y+drag.headOffset.y-j.neck.y,pt.x+drag.headOffset.x-j.neck.x))-p.torso;if(e.shiftKey)targetHead=Math.round(targetHead/15)*15;p.head+=C.shortest(p.head,targetHead);}
      else {p.torsoPlane=p.yaw;let targetTorso=C.deg(Math.atan2(pt.y-j.hip.y,pt.x-j.hip.x));if(e.shiftKey)targetTorso=Math.round(targetTorso/15)*15;p.torso+=C.shortest(p.torso,targetTorso);}
    }
    state.timeDirty=true;draw();syncInputs();syncStatus();});
  function endDrag(e,cancelled=false){if(state.effectGradientDrag){endEffectGradientDrag(e,cancelled);return;}if(state.weaponDrag){endWeaponDrag(e,cancelled);return;}const drag=state.drag;if(!drag)return;state.drag=null;try{svg.releasePointerCapture(e.pointerId);}catch(_){}if(cancelled||!drag.moved||JSON.stringify(current())===JSON.stringify(drag.original)){state.lib.draft.pose=drag.original;state.undo=drag.undoBefore;state.redo=drag.redoBefore;render();return;}changed();}
  svg.addEventListener('pointerup',e=>{if(!endCanvasPan(e))endDrag(e);});svg.addEventListener('pointercancel',e=>{if(!endCanvasPan(e,true))endDrag(e,true);});
  svg.addEventListener('dblclick',e=>{const handle=e.target.closest('[data-kind="curve"]');if(!handle||state.playing)return;history();C.setCurve(current(),handle.dataset.id,0);edited();});
  function updatePreviewContext(patch,message){history();const next=C.normalizePreviewContext(state.lib.timeline.previewContext);state.lib.timeline.previewContext=C.normalizePreviewContext({...next,...patch,anchors:{...next.anchors,...(patch.anchors||{})},guides:{...next.guides,...(patch.guides||{})}});changed(message);}
  function updatePreviewGuide(patch,message){const next=C.normalizePreviewContext(state.lib.timeline.previewContext);state.lib.timeline.previewContext=C.normalizePreviewContext({...next,...patch,anchors:{...next.anchors,...(patch.anchors||{})},guides:{...next.guides,...(patch.guides||{})}});renderReferenceActions();syncInputs();drawTimelinePreview();syncStatus();if(message)notice(message);}
  function updateAnchor(id,patch,message){const next=C.normalizePreviewContext(state.lib.timeline.previewContext),anchor={...next.anchors[id],...patch};if(id==='actor'&&anchor.x>=next.anchors.target.x-.03)anchor.x=Math.max(0,next.anchors.target.x-.03);if(id==='target'&&anchor.x<=next.anchors.actor.x+.03)anchor.x=Math.min(1,next.anchors.actor.x+.03);updatePreviewContext({anchors:{[id]:anchor}},message);}
  bind('view-skeleton','click',()=>setViewMode('skeleton'));bind('view-timeline','click',()=>setViewMode('timeline'));
  bind('view-weapons','click',()=>setViewMode('weapons'));bind('view-effects','click',()=>setViewMode('effects'));
  bind('edit-frame-pose','click',()=>jumpToEditCurrentKeyframe());
  bind('kf-save-return','click',()=>saveAndReturnFromKeyframeEdit());
  bind('kf-cancel-return','click',()=>cancelAndReturnFromKeyframeEdit());
  bind('kf-prev-ref','change',e=>{if(!state.keyframeEditSession)return;state.keyframeEditSession.showPreviousReference=e.target.checked===true;syncInputs();draw();notice(e.target.checked?'已临时叠加上一关键帧作参考（返回时间轴后自动恢复原设置）':'已关闭上一关键帧参考');});
  bind('reference-panel-toggle','click',()=>setReferencePanelOpen(q('reference-panel-toggle').getAttribute('aria-expanded')!=='true'));
  bind('preview-previous','change',e=>{state.previewPreviousKeyframe=e.target.checked;updatePreviewGuide({guides:{previousKeyframe:e.target.checked}},e.target.checked?'已显示上一关键帧':'已隐藏上一关键帧');});
  bind('preview-next','change',e=>{state.previewNextKeyframe=e.target.checked===true;drawTimelinePreview();syncInputs();notice(state.previewNextKeyframe?'已开启下一关键帧（琥珀色虚影）':'已隐藏下一关键帧');});
  bind('preview-outcome','change',e=>{state.previewOutcome=e.target.value||'none';drawTimelinePreview();syncInputs();const labels={none:'静立 · 全部特效',hit:'命中受击联调',dodge:'闪避反应联调',parry:'招架反应联调'};notice('对招预览已切换为：'+(labels[state.previewOutcome]||state.previewOutcome));});
  bind('preview-reference-action','change',e=>{
    const selected=selectedReferenceAction(),action=selected||availableReferenceActions()[0];
    if(!action){e.target.checked=false;notice('暂无其他已保存动作可供参考',true);return;}
    updatePreviewGuide({referenceActionId:action.id,guides:{referenceAction:e.target.checked}},e.target.checked?'已显示参考动作“'+action.name+'”':'已隐藏参考动作');
  });
  bind('reference-action','change',e=>{
    const action=availableReferenceActions().find(item=>item.id===e.target.value);
    updatePreviewGuide({referenceActionId:action?.id||null,guides:{referenceAction:Boolean(action)}},action?'已选择参考动作“'+action.name+'”':'已清除参考动作');
  });
  for(const [id,key]of [['guide-ground','ground'],['guide-formations','formation']])bind(id,'change',e=>updatePreviewGuide({guides:{[key]:e.target.checked}},'已更新位置参考线'));
  bind('anchor-actor-x','change',e=>updateAnchor('actor',{x:C.clamp(Number(e.target.value)/100,0,.97)},'已更新我方 A 参考位置'));
  bind('anchor-target-x','change',e=>updateAnchor('target',{x:C.clamp(Number(e.target.value)/100,.03,1)},'已更新敌方 B 参考位置'));
  bind('anchor-actor-facing','change',e=>updateAnchor('actor',{facing:Number(e.target.value)===-1?-1:1},'已更新我方朝向'));
  bind('anchor-target-facing','change',e=>updateAnchor('target',{facing:Number(e.target.value)===1?1:-1},'已更新敌方朝向'));
  bind('reset-anchors','click',()=>updatePreviewContext({presetId:'duel_melee',anchors:{actor:{...C.defaultPreviewContext().anchors.actor},target:{...C.defaultPreviewContext().anchors.target}}},'已恢复默认 A/B 位置'));
  function timelineEffectCanvasPoint(event){const matrix=timelineSvg.getScreenCTM(),point=timelineSvg.createSVGPoint();point.x=event.clientX;point.y=event.clientY;return matrix?point.matrixTransform(matrix.inverse()):{x:event.clientX,y:event.clientY};}
  function timelineEffectAnchorMetrics(anchor,context){
    if(anchor==='target')return {facing:context.targetFacing===-1?-1:1,height:Math.max(.0001,Number(context.targetBodyHeight)||Number(context.bodyHeight)||165)};
    if(anchor==='target_fixed'||anchor==='enemy_formation')return {facing:context.actorFacing===-1?-1:1,height:Math.max(.0001,Number(context.targetBodyHeight)||Number(context.bodyHeight)||165)};
    return {facing:context.actorFacing===-1?-1:1,height:Math.max(.0001,Number(context.bodyHeight)||165)};
  }
  function timelineEffectFrameFromSample(clip,u){
    const sampled=C.sampleTimelineEffect(clip,u);if(!sampled)return null;
    const anchor=(sampled.positionMix??0)<.5?(sampled.positionFrom?.anchor||clip.anchor):(sampled.positionTo?.anchor||clip.anchor),transform=C.copy(sampled.baseTransform),context=timelineEffectContextForClip(clip,state.timelineEffectPreviewContext,u);
    if(context){
      const world=C.resolveTimelineEffectPosition({...sampled,transform:sampled.baseTransform},context),origin=C.resolveTimelineEffectPosition({anchor,transform:{...transform,x:0,y:0},opacity:1},context),{facing,height}=timelineEffectAnchorMetrics(anchor,context);
      if(world&&origin){transform.x=C.clamp((world.x-origin.x)/(facing*height),-10,10);transform.y=C.clamp((world.y-origin.y)/height,-10,10);}
    }
    return {u,anchor,transform,opacity:sampled.baseOpacity,transition:'linear'};
  }
  function beginTimelineEffectDrag(event){
    const hit=event.target.closest('[data-tl-effect-transform],[data-tl-effect-canvas]');if(!hit)return false;
    const id=hit.dataset.tlEffectId||hit.dataset.tlEffectCanvas,clip=timelineEffects().find(item=>item.id===id),cursorU=Math.round(timelineU());if(!clip||cursorU<clip.frames[0].u||cursorU>clip.frames.at(-1).u)return false;
    const snapU=Math.max(1,Math.round(C.TIMELINE_BASIS/Math.max(1,state.lib.timeline.duration))),nearest=clip.frames.reduce((best,frame)=>Math.abs(frame.u-cursorU)<Math.abs((best?.u??Infinity)-cursorU)?frame:best,null),u=nearest&&Math.abs(nearest.u-cursorU)<=snapU?nearest.u:cursorU;
    if(u!==cursorU)state.time=u/C.TIMELINE_BASIS*state.lib.timeline.duration;
    state.timelineEffectId=id;const sample=C.sampleTimelineEffect(clip,u),context=timelineEffectContextForClip(clip,state.timelineEffectPreviewContext,u),world=C.resolveTimelineEffectPosition({...sample,transform:sample.baseTransform},context),start=timelineEffectCanvasPoint(event),angle=-C.rad(world.rotation),dx=start.x-world.x,dy=start.y-world.y;
    state.timelineEffectDrag={pointerId:event.pointerId,clipId:id,u,kind:hit.dataset.tlEffectTransform||'move',handle:hit.dataset.tlEffectHandle,start,world,original:clip.frames.find(frame=>frame.u===u)?C.copy(clip.frames.find(frame=>frame.u===u)):null,moved:false,startAngle:Math.atan2(dy,dx),startLocal:{x:dx*Math.cos(angle)-dy*Math.sin(angle),y:dx*Math.sin(angle)+dy*Math.cos(angle)}};
    event.preventDefault();try{timelineSvg.setPointerCapture(event.pointerId);}catch(_){}renderTimelineEffectAxis();renderTimelineEffectInspector();drawTimelinePreview();return true;
  }
  function syncTimelineEffectTransformInputs(transform){
    if(!transform)return;
    const values={x:transform.x??0,y:transform.y??0,path:transform.pathProgress??0,rotation:transform.rotation??0,'scale-x':transform.scaleX??1,'scale-y':transform.scaleY??1};
    for(const [key,value]of Object.entries(values))setInput('tl-effect-'+key,Math.round(value*10000)/10000);
  }
  function scheduleTimelineEffectDragFrame(transform){
    state.tlEffectDragPendingTransform=transform;
    if(state.tlEffectDragRaf)return;
    state.tlEffectDragRaf=requestAnimationFrame(()=>{
      state.tlEffectDragRaf=0;
      const latest=state.tlEffectDragPendingTransform;
      state.tlEffectDragPendingTransform=null;
      drawTimelinePreview();
      if(latest)syncTimelineEffectTransformInputs(latest);
      syncStatus();
    });
  }
  function updateTimelineEffectDrag(event){
    const drag=state.timelineEffectDrag;if(!drag||event.pointerId!==drag.pointerId)return false;
    const point=timelineEffectCanvasPoint(event),distance=Math.hypot(point.x-drag.start.x,point.y-drag.start.y);if(!drag.moved&&distance<3)return true;
    const clip=timelineEffects().find(item=>item.id===drag.clipId);if(!clip)return true;
    if(!drag.moved){history();if(!drag.original){const frame=timelineEffectFrameFromSample(clip,drag.u);if(!frame)return true;drag.baseFrame=C.copy(frame);clip.frames.push(frame);clip.frames.sort((a,b)=>a.u-b.u);}drag.moved=true;}
    const frame=clip.frames.find(item=>item.u===drag.u),original=drag.original||drag.baseFrame||C.sampleTimelineEffect(clip,drag.u),baseTransform=original.baseTransform||original.transform,transform={...baseTransform},context=timelineEffectContextForClip(clip,state.timelineEffectPreviewContext,drag.u),{facing,height}=timelineEffectAnchorMetrics(frame.anchor||clip.anchor,context);
    if(drag.kind==='move'){transform.x=C.clamp(baseTransform.x+(point.x-drag.start.x)/(facing*height),-10,10);transform.y=C.clamp(baseTransform.y+(point.y-drag.start.y)/height,-10,10);}
    else if(drag.kind==='rotate'){const rotationFacing=context.actorFacing===-1?-1:1;transform.rotation=C.clamp(baseTransform.rotation+C.deg(Math.atan2(point.y-drag.world.y,point.x-drag.world.x)-drag.startAngle)/rotationFacing,-100000,100000);}
    else if(drag.kind==='scale'){
      const angle=-C.rad(drag.world.rotation),dx=point.x-drag.world.x,dy=point.y-drag.world.y,lx=dx*Math.cos(angle)-dy*Math.sin(angle),ly=dx*Math.sin(angle)+dy*Math.cos(angle),rx=Math.max(.01,Math.abs(lx)/Math.max(4,Math.abs(drag.startLocal.x))),ry=Math.max(.01,Math.abs(ly)/Math.max(4,Math.abs(drag.startLocal.y))),ratio=Math.max(rx,ry);
      const sxSign=baseTransform.scaleX<0?-1:1,sySign=baseTransform.scaleY<0?-1:1;
      transform.scaleX=sxSign*C.clamp(Math.abs(baseTransform.scaleX)*(event.shiftKey?ratio:rx),.01,100);
      transform.scaleY=sySign*C.clamp(Math.abs(baseTransform.scaleY)*(event.shiftKey?ratio:ry),.01,100);
    }
    frame.transform=transform;state.generation++;schedule();scheduleTimelineEffectDragFrame(transform);event.preventDefault();return true;
  }
  function endTimelineEffectDrag(event,cancelled=false){
    const drag=state.timelineEffectDrag;if(!drag||event.pointerId!==drag.pointerId)return false;state.timelineEffectDrag=null;
    if(state.tlEffectDragRaf){cancelAnimationFrame(state.tlEffectDragRaf);state.tlEffectDragRaf=0;state.tlEffectDragPendingTransform=null;}
    try{timelineSvg.releasePointerCapture(event.pointerId);}catch(_){};
    if(cancelled&&drag.moved){const clip=timelineEffects().find(item=>item.id===drag.clipId),index=clip?.frames.findIndex(frame=>frame.u===drag.u);if(index>=0){if(drag.original)clip.frames[index]=drag.original;else clip.frames.splice(index,1);}render();return true;}
    if(drag.moved)changed('已更新特效关键帧变换');else render();return true;
  }
  timelineSvg.addEventListener('pointerdown',e=>{if(state.playing||state.blocked)return;if(beginTimelineEffectDrag(e))return;const attackHit=e.target.closest('[data-attack-point-marker]');if(attackHit){const marker=(state.lib.timeline.markers||[]).find(item=>item.id===attackHit.dataset.attackPointMarker);if(!attackPointOf(marker))return;e.preventDefault();state.attackPointDrag={pointerId:e.pointerId,markerId:marker.id,startX:e.clientX,startY:e.clientY,moved:false,original:C.copy(marker.payload.point)};timelineSvg.setPointerCapture(e.pointerId);return;}const point=e.target.closest('[data-keyframe-point],[data-keyframe-pose]');if(point){const sampled=sampleTimeline(state.time);if(sampled.rootMotion?.mode&&sampled.rootMotion.mode!=='none')return;e.preventDefault();const exact=exactFrameAt(),startPos=exact?framePosition(exact):C.normalizeKeyframePosition(sampled.position);state.positionDrag={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,startPos,hadExact:Boolean(exact),originalTimeline:null,moved:false};timelineSvg.setPointerCapture(e.pointerId);return;}const item=e.target.closest('[data-anchor]');if(!item)return;const id=item.dataset.anchor==='actor_a'?'actor':'target',anchor=C.normalizePreviewContext(state.lib.timeline.previewContext).anchors[id];if(anchor.locked)return;e.preventDefault();state.anchorDrag={id,pointerId:e.pointerId,startX:e.clientX,moved:false,originalX:anchor.x};timelineSvg.setPointerCapture(e.pointerId);});
  timelineSvg.addEventListener('pointermove',e=>{if(updateTimelineEffectDrag(e))return;const attackDrag=state.attackPointDrag;if(attackDrag){if(e.pointerId!==attackDrag.pointerId)return;if(!attackDrag.moved&&Math.hypot(e.clientX-attackDrag.startX,e.clientY-attackDrag.startY)<2)return;const marker=(state.lib.timeline.markers||[]).find(item=>item.id===attackDrag.markerId),matrix=timelineSvg.getScreenCTM();if(!marker||!matrix)return;if(!attackDrag.moved){history();attackDrag.moved=true;}const clientPoint=timelineSvg.createSVGPoint();clientPoint.x=e.clientX;clientPoint.y=e.clientY;const local=clientPoint.matrixTransform(matrix.inverse()),box=timelineSvg.viewBox.baseVal,originX=Number(timelineSvg.dataset.attackOriginX),originY=Number(timelineSvg.dataset.attackOriginY),bodyHeight=Math.max(1,Number(timelineSvg.dataset.attackBodyHeight)||1),facing=Number(timelineSvg.dataset.attackFacing)===-1?-1:1,x=C.clamp(local.x,14,box.width-14),y=C.clamp(local.y,16,box.height-16);marker.payload.point={space:'actor_local',x:C.clamp(Number(((x-originX)/(facing*bodyHeight)).toFixed(4)),-10,10),y:C.clamp(Number(((y-originY)/bodyHeight).toFixed(4)),-10,10)};state.generation++;schedule();drawTimelinePreview();syncStatus();e.preventDefault();return;}if(state.positionDrag){const pdrag=state.positionDrag;if(e.pointerId!==pdrag.pointerId)return;if(!pdrag.moved&&Math.hypot(e.clientX-pdrag.startX,e.clientY-pdrag.startY)<3)return;if(!pdrag.moved){history();pdrag.originalTimeline=C.copy(state.lib.timeline);pdrag.moved=true;}const rect=timelineSvg.getBoundingClientRect(),ctx=C.normalizePreviewContext(state.lib.timeline.previewContext),width=Math.max(420,rect.width),height=Math.max(260,rect.height),actorX=ctx.anchors.actor.x*width,targetX=ctx.anchors.target.x*width,bodyHeight=Math.max(1,165*Math.min(width/760,1)),dx=Math.max(1,targetX-actorX),frame=ensureFrameAt(),deltaX=(e.clientX-pdrag.startX)/dx,deltaY=(pdrag.startY-e.clientY)/bodyHeight;frame.position={...pdrag.startPos,progress:C.clamp(pdrag.startPos.progress+deltaX,-10,10),vertical:C.clamp(pdrag.startPos.vertical+deltaY,-10,10)};state.generation++;schedule();syncInputs();drawTimelinePreview();syncStatus();return;}const drag=state.anchorDrag;if(!drag||e.pointerId!==drag.pointerId)return;if(!drag.moved&&Math.abs(e.clientX-drag.startX)<2)return;if(!drag.moved){history();drag.moved=true;}const rect=timelineSvg.getBoundingClientRect(),ctx=C.normalizePreviewContext(state.lib.timeline.previewContext),x=C.clamp((e.clientX-rect.left)/Math.max(1,rect.width),0,1),anchor={...ctx.anchors[drag.id],x};if(drag.id==='actor')anchor.x=Math.min(anchor.x,ctx.anchors.target.x-.03);else anchor.x=Math.max(anchor.x,ctx.anchors.actor.x+.03);state.lib.timeline.previewContext={...ctx,anchors:{...ctx.anchors,[drag.id]:anchor}};state.generation++;schedule();syncInputs();drawTimelinePreview();syncStatus();});
  timelineSvg.addEventListener('pointerup',e=>{if(endTimelineEffectDrag(e))return;const attackDrag=state.attackPointDrag;if(attackDrag&&e.pointerId===attackDrag.pointerId){try{timelineSvg.releasePointerCapture(e.pointerId);}catch(_){}state.attackPointDrag=null;if(attackDrag.moved)changed('攻击点位置已更新');return;}if(state.positionDrag){const pdrag=state.positionDrag;try{timelineSvg.releasePointerCapture(e.pointerId);}catch(_){}state.positionDrag=null;if(pdrag.moved)changed('已调整当前关键帧位置点');return;}if(!state.anchorDrag)return;const adrag=state.anchorDrag;try{timelineSvg.releasePointerCapture(e.pointerId);}catch(_){}state.anchorDrag=null;if(adrag.moved)changed('已调整位置参考点');});timelineSvg.addEventListener('pointercancel',e=>{if(endTimelineEffectDrag(e,true))return;const attackDrag=state.attackPointDrag;if(attackDrag){const marker=(state.lib.timeline.markers||[]).find(item=>item.id===attackDrag.markerId);if(marker)marker.payload.point=attackDrag.original;state.attackPointDrag=null;if(attackDrag.moved){state.generation++;schedule();}}if(state.positionDrag){if(state.positionDrag.moved&&state.positionDrag.originalTimeline){state.lib.timeline=C.upgradeTimeline(state.positionDrag.originalTimeline);invalidateTimelineSample();}state.positionDrag=null;}if(state.anchorDrag){if(state.anchorDrag.moved){const ctx=C.normalizePreviewContext(state.lib.timeline.previewContext);ctx.anchors[state.anchorDrag.id].x=state.anchorDrag.originalX;state.lib.timeline.previewContext=ctx;}state.anchorDrag=null;}try{timelineSvg.releasePointerCapture(e.pointerId);}catch(_){}render();});
  function bind(id,event,fn){q(id).addEventListener(event,e=>Promise.resolve(fn(e)).catch(error=>notice(error.message,true)));}
  function createTimelineEffect(assetId){
    const asset=state.assets[assetId],u=Math.round(timelineU());if(!isEffectAsset(asset))return;
    if(timelineEffects().length>=C.TIMELINE_LIMITS.maxEffectClips)return notice('当前动作的特效实例已达上限',true);
    if(u>=C.TIMELINE_BASIS)return notice('请在 100% 之前添加特效，给结束帧留出时间',true);
    const end=Math.min(C.TIMELINE_BASIS,Math.max(u+1,u+1000)),transform={x:0,y:-.5,rotation:0,scaleX:1,scaleY:1,pathProgress:0};
    const clip={id:uid('timeline_effect'),name:asset.name,assetId:asset.id,visible:true,anchor:'actor',layer:'front',condition:{markerId:null,outcome:'always'},exit:{mode:'fade',start:0},frames:[{u,anchor:'actor',transform:C.copy(transform),opacity:1,transition:'linear'},{u:end,anchor:'actor',transform:C.copy(transform),opacity:1,transition:'linear'}]};
    history();state.lib.timeline.effects.push(clip);state.timelineEffectId=clip.id;changed('已在 '+Math.round(u/100)+'% 添加特效“'+asset.name+'”；拖动结束菱形可调整播放时长');
  }
  function recordTimelineEffectFrame(){
    const clip=selectedTimelineEffect(),u=Math.round(timelineU());if(!clip)return;
    if(u<clip.frames[0].u||u>clip.frames.at(-1).u)return notice('请在此特效的开始与结束帧之间记录关键帧',true);
    const existing=clip.frames.find(frame=>frame.u===u);if(existing){renderTimelineEffectInspector();return;}
    if(clip.frames.length>=C.TIMELINE_LIMITS.maxEffectFrames)return notice('此特效的关键帧已达上限',true);
    const frame=timelineEffectFrameFromSample(clip,u);if(!frame)return;
    history();clip.frames.push(frame);clip.frames.sort((a,b)=>a.u-b.u);changed('已记录 '+Math.round(u/100)+'% 特效关键帧');
  }
  function duplicateTimelineEffect(){
    const source=selectedTimelineEffect();if(!source)return;
    if(timelineEffects().length>=C.TIMELINE_LIMITS.maxEffectClips)return notice('当前动作的特效实例已达上限',true);
    const start=Math.round(timelineU()),span=source.frames.at(-1).u-source.frames[0].u;
    if(start+span>C.TIMELINE_BASIS)return notice('剩余时间不足以复制整段特效，请先调整游标或原特效时长',true);
    history();const clip=C.copy(source),offset=start-source.frames[0].u;clip.id=uid('timeline_effect');clip.name=(source.name+' 副本').slice(0,80);clip.frames.forEach(frame=>{frame.u+=offset;});
    if(clip.condition?.outcome!=='always'){
      const marker=state.lib.timeline.markers.find(item=>item.id===clip.condition.markerId);
      if(!marker||clip.frames[0].u<marker.u)clip.condition={markerId:null,outcome:'always'};
    }
    state.lib.timeline.effects.push(clip);state.timelineEffectId=clip.id;state.time=clip.frames[0].u/C.TIMELINE_BASIS*state.lib.timeline.duration;changed('已复制为新的独立特效实例');
  }
  function moveTimelineEffectFrame(clip,frame,u){
    const index=clip.frames.indexOf(frame),previous=clip.frames[index-1],next=clip.frames[index+1],marker=state.lib.timeline.markers.find(item=>item.id===clip.condition?.markerId),minimum=index===0&&clip.condition?.outcome!=='always'?Math.max(0,marker?.u||0):0;
    const target=Math.round(C.clamp(u,Math.max(minimum,previous?previous.u+1:0),next?next.u-1:C.TIMELINE_BASIS));
    if(target===frame.u)return false;frame.u=target;state.time=target/C.TIMELINE_BASIS*state.lib.timeline.duration;return true;
  }
  function removeTimelineEffectFrame(){
    const clip=selectedTimelineEffect(),frame=selectedTimelineEffectFrame();if(!clip||!frame)return;
    if(clip.frames.length<=2||frame===clip.frames[0]||frame===clip.frames.at(-1))return notice('开始帧和结束帧不能删除；可拖动它们调整时间，或删除整段特效',true);
    history();clip.frames.splice(clip.frames.indexOf(frame),1);changed('已删除当前特效关键帧');
  }
  function selectTimelineEffect(id,u=null){state.timelineEffectId=id;if(id)state.selectedProceduralEffectId=null;if(u!==null)seekU(u);else render();}
  function selectProceduralEffect(id){state.selectedProceduralEffectId=id;if(id)state.timelineEffectId=null;render();}
  function enableTimelineEffectExit(clip,mode){
    let stackedOpacity=false;
    if(!clip.exit){
      const first=clip.frames[0],last=clip.frames.at(-1);
      if(clip.frames.length===2&&first.opacity===1&&last.opacity===0)last.opacity=1;
      else stackedOpacity=clip.frames.some(frame=>frame.opacity<1);
    }
    clip.exit={mode:mode==='shrink'?'shrink':'fade',start:C.clamp(Number(clip.exit?.start)||0,0,.95)};
    return stackedOpacity;
  }
  let timelineEffectExitInputActive=false,timelineEffectExitWarning=false;
  q('tl-effect-track').addEventListener('input',e=>{
    const input=e.target.closest('[data-tl-effect-exit-start]');if(!input||state.playing||state.blocked)return;
    const clip=timelineEffects().find(item=>item.id===input.dataset.tlEffectExitStart);if(!clip)return;
    if(!timelineEffectExitInputActive){history();timelineEffectExitInputActive=true;}
    timelineEffectExitWarning=enableTimelineEffectExit(clip,clip.exit?.mode||'fade')||timelineEffectExitWarning;
    const percent=C.clamp(Number(input.value)||0,0,95);input.value=String(percent);clip.exit.start=percent/100;state.timelineEffectId=clip.id;
    const label=q('tl-effect-track').querySelector(`[data-tl-effect-exit-value="${CSS.escape(clip.id)}"]`);if(label)label.textContent=percent+'% 开始'+(clip.exit.mode==='shrink'?'缩小':'淡出');
    state.generation++;schedule();drawTimelinePreview();renderTimelineEffectInspector();syncStatus();
  });
  q('tl-effect-track').addEventListener('change',e=>{
    const modeSelect=e.target.closest('[data-tl-effect-exit-mode]');
    if(modeSelect){if(state.playing||state.blocked)return;const clip=timelineEffects().find(item=>item.id===modeSelect.dataset.tlEffectExitMode);if(!clip)return;history();const warning=enableTimelineEffectExit(clip,modeSelect.value);state.timelineEffectId=clip.id;changed('已设置“'+clip.name+'”的消失方式');if(warning)notice('旧特效有自定义透明度，消失效果会与关键帧透明度叠加',true);return;}
    const input=e.target.closest('[data-tl-effect-exit-start]');if(!input)return;
    if(timelineEffectExitInputActive){timelineEffectExitInputActive=false;changed('已调整特效开始消失的位置');if(timelineEffectExitWarning)notice('旧特效有自定义透明度，消失效果会与关键帧透明度叠加',true);timelineEffectExitWarning=false;}
  });
  bind('tl-effect-record','click',recordTimelineEffectFrame);
  bind('tl-effect-duplicate','click',duplicateTimelineEffect);
  bind('tl-effect-delete-frame','click',removeTimelineEffectFrame);
  bind('tl-effect-go-first','click',()=>{const clip=selectedTimelineEffect();if(clip)seekU(clip.frames[0].u);});
  bind('tl-effect-show-first','change',e=>{
    state.lib.editor.showEffectFirstFrameReference=e.target.checked;
    state.generation++;schedule();drawTimelinePreview();syncStatus();
  });
  bind('tl-effect-remove','click',()=>{const clip=selectedTimelineEffect();if(!clip)return;history();state.lib.timeline.effects=timelineEffects().filter(item=>item.id!==clip.id);state.timelineEffectId=timelineEffects()[0]?.id||null;changed('已删除特效实例“'+clip.name+'”');});
  for(const [button,step] of [['tl-effect-up',1],['tl-effect-down',-1]])bind(button,'click',()=>{const clip=selectedTimelineEffect(),effects=timelineEffects(),index=effects.indexOf(clip),target=index+step;if(index<0||target<0||target>=effects.length)return;history();effects.splice(index,1);effects.splice(target,0,clip);changed('已调整特效上下顺序');});
  bind('tl-effect-name','change',e=>{const clip=selectedTimelineEffect(),name=e.target.value.trim().slice(0,80);if(!clip||!name)return renderTimelineEffectInspector();if(name===clip.name)return;history();clip.name=name;changed('特效实例已改名为“'+name+'”');});
  bind('tl-effect-asset','change',e=>{const clip=selectedTimelineEffect(),asset=state.assets[e.target.value];if(!clip||!isEffectAsset(asset))return;history();clip.assetId=asset.id;changed('已更换特效素材');});
  bind('tl-effect-asset-toggle','click',()=>{if(!selectedTimelineEffect()||state.playing||state.blocked)return;setTimelineEffectLibraryOpen(true,{mode:'replace'});});
  bind('tl-effect-anchor','change',async e=>{
    const clip=selectedTimelineEffect(),frame=selectedTimelineEffectFrame(),anchor=e.target.value,baseCtx=state.timelineEffectPreviewContext;
    const validAnchors=C.TIMELINE_EFFECT_ANCHORS||['actor','actor_fixed','target_fixed','target','path','enemy_formation'];
    if(!frame||!validAnchors.includes(anchor)||anchor===(frame.anchor||clip.anchor))return;
    const convertFrameAnchor=(targetFrame,nextAnchor)=>{
      const ctx=timelineEffectContextForClip(clip,baseCtx,targetFrame.u);
      const sampled=ctx?C.sampleTimelineEffect(clip,targetFrame.u):null;
      const world=sampled?C.resolveTimelineEffectPosition({...sampled,transform:sampled.baseTransform},ctx):null;
      targetFrame.anchor=nextAnchor;
      if(world&&ctx){
        const origin=C.resolveTimelineEffectPosition({anchor:nextAnchor,transform:{...targetFrame.transform,x:0,y:0},opacity:1},ctx);
        const {facing,height}=timelineEffectAnchorMetrics(nextAnchor,ctx);
        if(origin){
          targetFrame.transform.x=C.clamp((world.x-origin.x)/(facing*height),-10,10);
          targetFrame.transform.y=C.clamp((world.y-origin.y)/height,-10,10);
        }
      }
    };
    const isFirst=frame===clip.frames[0];
    const tail=clip.frames.length>=2?clip.frames[clip.frames.length-1]:null;
    const shouldAskTail=Boolean(isFirst&&tail&&tail!==frame&&(tail.anchor||clip.anchor)!==anchor);
    let syncTail=false;
    if(shouldAskTail){
      const label=(C.TIMELINE_EFFECT_ANCHOR_LABELS&&C.TIMELINE_EFFECT_ANCHOR_LABELS[anchor])||anchor;
      const answer=await modal(
        '同步尾帧位置参照',
        `<p>是否自动将尾帧的位置参照也修改为「<strong>${esc(label)}</strong>」？</p><p class="sf-hint">确定后会自动换算尾帧坐标以保持画布位置不变；按 Esc 或取消则仅修改首帧。</p>`,
        [{value:'sync',label:'同步尾帧',primary:true},{value:'only_first',label:'仅改首帧'}]
      );
      syncTail=answer.result==='sync';
    }
    history();
    convertFrameAnchor(frame,anchor);
    if(syncTail&&tail)convertFrameAnchor(tail,anchor);
    const label=(C.TIMELINE_EFFECT_ANCHOR_LABELS&&C.TIMELINE_EFFECT_ANCHOR_LABELS[anchor])||anchor;
    changed(syncTail?`已将首帧与尾帧位置参照同步修改为「${label}」`:`已将当前特效关键帧位置参照调整为「${label}」`);
  });
  bind('tl-effect-layer','change',e=>{const clip=selectedTimelineEffect();if(!clip)return;history();clip.layer=e.target.value;changed('已调整特效显示层级');});
  bind('tl-effect-marker','change',e=>{const clip=selectedTimelineEffect();if(!clip)return;const markerId=e.target.value||null;if(clip.condition.outcome!=='always'&&!markerId){renderTimelineEffectInspector();return notice('结果条件必须关联一个攻击点；可先把条件改为“始终播放”',true);}history();clip.condition={...clip.condition,markerId};changed('已调整关联攻击点');});
  bind('tl-effect-outcome','change',e=>{
    const clip=selectedTimelineEffect();if(!clip)return;
    const outcome=e.target.value;
    const validMarkers=(state.lib.timeline.markers||[]).filter(item=>item.kind==='impact'&&item.payload?.point?.space==='actor_local'&&item.u<=clip.frames[0].u);
    let markerId=clip.condition?.markerId||null;
    if(outcome!=='always'&&(!markerId||!validMarkers.some(m=>m.id===markerId))){
      markerId=validMarkers.at(-1)?.id||null;
      if(!markerId){renderTimelineEffectInspector();return notice('请先在此特效开始时间之前设置攻击点，再选择结果条件',true);}
    }
    history();clip.condition={markerId:outcome==='always'?null:markerId,outcome};changed('已调整特效触发条件');
  });
  for(const [id,key]of [['x','x'],['y','y'],['path','pathProgress'],['rotation','rotation'],['scale-x','scaleX'],['scale-y','scaleY']])bind('tl-effect-'+id,'change',e=>{
    const frame=selectedTimelineEffectFrame(),value=Number(e.target.value);if(!frame||!Number.isFinite(value))return;
    history();
    const clampedScale=v=>v<0?-C.clamp(Math.abs(v),.01,100):C.clamp(v,.01,100);
    frame.transform={...frame.transform,[key]:key==='pathProgress'?C.clamp(value,0,1):key.startsWith('scale')?clampedScale(value):key==='rotation'?C.clamp(value,-100000,100000):C.clamp(value,-10,10)};
    changed('已调整特效关键帧变换');
  });
  bind('tl-effect-opacity','input',e=>{const frame=selectedTimelineEffectFrame();if(!frame)return;frame.opacity=C.clamp(Number(e.target.value)/100,0,1);q('tl-effect-opacity-value').textContent=Math.round(frame.opacity*100)+'%';state.generation++;schedule();drawTimelinePreview();syncStatus();});
  bind('tl-effect-opacity','pointerdown',()=>{if(selectedTimelineEffectFrame())history();});
  bind('tl-effect-opacity','change',()=>{if(selectedTimelineEffectFrame())changed('已调整特效透明度');});
  bind('tl-effect-transition','change',e=>{const frame=selectedTimelineEffectFrame();if(!frame)return;history();frame.transition=e.target.value==='smooth'?'smooth':'linear';changed('已调整特效过渡');});
  bind('tl-effect-master-eye','click',()=>{
    const effects=timelineEffects(),procs=proceduralEffects(),all=[...effects,...procs];
    if(!all.length||state.playing||state.blocked)return;
    history();const anyVisible=all.some(clip=>clip.visible!==false);const nextVisible=!anyVisible;
    for(const clip of all)clip.visible=nextVisible;
    changed(nextVisible?'已开启全部特效层显示':'已关闭全部特效层显示（编辑器与战斗均不播放）');
  });
  function effectMinAllowedU(clip){
    if(clip?.condition?.outcome&&clip.condition.outcome!=='always'&&clip.condition.markerId){
      const marker=(state.lib.timeline.markers||[]).find(item=>item.id===clip.condition.markerId);
      if(marker)return marker.u;
    }
    return 0;
  }
  q('tl-effect-track').addEventListener('pointerdown',e=>{
    if(state.playing||state.blocked)return;
    const marker=e.target.closest('[data-tl-effect-frame]');
    if(marker){
      e.preventDefault();
      const clip=timelineEffects().find(item=>item.id===marker.dataset.tlEffectFrame),frame=clip?.frames.find(item=>item.u===Number(marker.dataset.tlEffectU)),lane=marker.closest('.sf-tl-effect-lane');
      if(!frame||!lane)return;
      state.timelineEffectId=clip.id;state.timelineEffectFrameDrag={pointerId:e.pointerId,clipId:clip.id,frame,lane,startX:e.clientX,startY:e.clientY,originalU:frame.u,moved:false};
      marker.setAttribute('aria-grabbed','true');try{q('tl-effect-track').setPointerCapture(e.pointerId);}catch(_){}
      return;
    }
    const procEndpoint=e.target.closest('[data-tl-proc-endpoint]');
    const procResize=e.target.closest('[data-tl-proc-resize]');
    const procMove=e.target.closest('[data-tl-proc-move]');
    if(procEndpoint||procResize||procMove){
      const clipId=procEndpoint?procEndpoint.dataset.tlProcBarId:procResize?procResize.dataset.tlProcBarId:procMove.dataset.tlProcMove;
      const clip=proceduralEffects().find(item=>item.id===clipId),lane=(procEndpoint||procResize||procMove).closest('.sf-tl-proc-lane');
      const origRange=clip?C.resolveProceduralEffectRange(state.lib.timeline,clip):null;
      if(!clip||!lane||!origRange)return;
      e.preventDefault();state.selectedProceduralEffectId=clip.id;state.timelineEffectId=null;
      const mode=procEndpoint?procEndpoint.dataset.tlProcEndpoint:procResize?procResize.dataset.tlProcResize:'move';
      const clickU=procEndpoint?Number(procEndpoint.dataset.tlProcU):null;
      state.procBarDrag={pointerId:e.pointerId,clipId:clip.id,mode,clickU,lane,startX:e.clientX,origClip:C.copy(clip),origRange,moved:false};
      try{q('tl-effect-track').setPointerCapture(e.pointerId);}catch(_){}
      return;
    }
    const resize=e.target.closest('[data-tl-effect-resize]'),move=e.target.closest('[data-tl-effect-bar-move]');
    if(resize||move){
      const clipId=resize?resize.dataset.tlEffectBarId:move.dataset.tlEffectBarMove,clip=timelineEffects().find(item=>item.id===clipId),lane=(resize||move).closest('.sf-tl-effect-lane');
      if(!clip||!lane)return;
      e.preventDefault();state.timelineEffectId=clip.id;
      state.timelineEffectBarDrag={pointerId:e.pointerId,clipId:clip.id,mode:resize?resize.dataset.tlEffectResize:'move',lane,startX:e.clientX,startY:e.clientY,originalFrames:C.copy(clip.frames),moved:false};
      try{q('tl-effect-track').setPointerCapture(e.pointerId);}catch(_){}
    }
  });
  q('tl-effect-track').addEventListener('pointermove',e=>{
    const drag=state.timelineEffectFrameDrag;
    if(drag&&e.pointerId===drag.pointerId){
      if(!drag.moved&&Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY)<3)return;
      const clip=timelineEffects().find(item=>item.id===drag.clipId),lane=q('tl-effect-track').querySelector(`[data-tl-effect-clip="${CSS.escape(drag.clipId)}"]`)||drag.lane,rect=lane?.getBoundingClientRect();
      if(!clip||!rect?.width)return;
      if(!drag.moved){history();drag.moved=true;}
      if(moveTimelineEffectFrame(clip,drag.frame,(e.clientX-rect.left)/rect.width*C.TIMELINE_BASIS)){state.generation++;schedule();renderTimelineEffectAxis();renderTimelineEffectInspector();drawTimelinePreview();syncStatus();}
      e.preventDefault();return;
    }
    const procDrag=state.procBarDrag;
    if(procDrag&&e.pointerId===procDrag.pointerId){
      if(!procDrag.moved&&Math.abs(e.clientX-procDrag.startX)<3)return;
      const clip=proceduralEffects().find(item=>item.id===procDrag.clipId),lane=q('tl-effect-track').querySelector(`[data-tl-proc-clip="${CSS.escape(procDrag.clipId)}"]`)||procDrag.lane,rect=lane?.getBoundingClientRect();
      if(!clip||!rect?.width)return;
      if(!procDrag.moved){history();procDrag.moved=true;}
      const baseClip={...procDrag.origClip,startU:procDrag.origRange.startU,endU:procDrag.origRange.endU};
      let updated;
      if(procDrag.mode==='move'){
        const deltaU=Math.round((e.clientX-procDrag.startX)/rect.width*C.TIMELINE_BASIS);
        updated=C.shiftProceduralEffectClip(state.lib.timeline,baseClip,deltaU);
      }else{
        const targetU=Math.round(C.clamp((e.clientX-rect.left)/rect.width,0,1)*C.TIMELINE_BASIS);
        updated=C.resizeProceduralEffectClip(state.lib.timeline,baseClip,procDrag.mode,targetU);
      }
      clip.startU=updated.startU;clip.endU=updated.endU;clip.fromFrameId=null;clip.toFrameId=null;
      state.generation++;schedule();renderTimelineEffectAxis();renderProceduralEffectInspector();drawTimelinePreview();syncStatus();e.preventDefault();return;
    }
    const barDrag=state.timelineEffectBarDrag;
    if(!barDrag||e.pointerId!==barDrag.pointerId)return;
    if(!barDrag.moved&&Math.hypot(e.clientX-barDrag.startX,e.clientY-barDrag.startY)<3)return;
    const clip=timelineEffects().find(item=>item.id===barDrag.clipId),lane=q('tl-effect-track').querySelector(`[data-tl-effect-clip="${CSS.escape(barDrag.clipId)}"]`)||barDrag.lane,rect=lane?.getBoundingClientRect();
    if(!clip||!rect?.width)return;
    if(!barDrag.moved){history();barDrag.moved=true;}
    const minU=effectMinAllowedU(clip),baseClip={...clip,frames:C.copy(barDrag.originalFrames)};
    let updated;
    if(barDrag.mode==='move'){
      const deltaU=Math.round((e.clientX-barDrag.startX)/rect.width*C.TIMELINE_BASIS);
      updated=C.shiftTimelineEffectClip(baseClip,deltaU,minU);
    }else{
      const targetU=Math.round(C.clamp((e.clientX-rect.left)/rect.width,0,1)*C.TIMELINE_BASIS);
      updated=C.resizeTimelineEffectClip(baseClip,barDrag.mode,targetU,minU);
    }
    clip.frames=updated.frames;
    state.generation++;schedule();renderTimelineEffectAxis();renderTimelineEffectInspector();drawTimelinePreview();syncStatus();e.preventDefault();
  });
  q('tl-effect-track').addEventListener('pointerup',e=>{
    const drag=state.timelineEffectFrameDrag;
    if(drag&&e.pointerId===drag.pointerId){
      try{q('tl-effect-track').releasePointerCapture(e.pointerId);}catch(_){}
      state.timelineEffectFrameDrag=null;
      if(drag.moved)changed('已移动特效关键帧到 '+timelineEffectTimeLabel(drag.frame.u));else selectTimelineEffect(drag.clipId,drag.frame.u);
      return;
    }
    const procDrag=state.procBarDrag;
    if(procDrag&&e.pointerId===procDrag.pointerId){
      try{q('tl-effect-track').releasePointerCapture(e.pointerId);}catch(_){}
      state.procBarDrag=null;
      if(procDrag.moved)changed(procDrag.mode==='move'?'已平移程序化特效区间':'已自由调整程序化特效起止时间');
      else{state.selectedProceduralEffectId=procDrag.clipId;state.timelineEffectId=null;if(Number.isFinite(procDrag.clickU))seekU(procDrag.clickU);else render();}
      return;
    }
    const barDrag=state.timelineEffectBarDrag;
    if(barDrag&&e.pointerId===barDrag.pointerId){
      try{q('tl-effect-track').releasePointerCapture(e.pointerId);}catch(_){}
      state.timelineEffectBarDrag=null;
      if(barDrag.moved)changed(barDrag.mode==='move'?'已平移特效时间区间':'已调整特效起止时长');
      else selectTimelineEffect(barDrag.clipId);
    }
  });
  q('tl-effect-track').addEventListener('pointercancel',e=>{
    const drag=state.timelineEffectFrameDrag;
    if(drag&&e.pointerId===drag.pointerId){drag.frame.u=drag.originalU;state.timelineEffectFrameDrag=null;try{q('tl-effect-track').releasePointerCapture(e.pointerId);}catch(_){}render();return;}
    const procDrag=state.procBarDrag;
    if(procDrag&&e.pointerId===procDrag.pointerId){const clip=proceduralEffects().find(item=>item.id===procDrag.clipId);if(clip){clip.startU=procDrag.origClip.startU;clip.endU=procDrag.origClip.endU;clip.fromFrameId=procDrag.origClip.fromFrameId;clip.toFrameId=procDrag.origClip.toFrameId;}state.procBarDrag=null;try{q('tl-effect-track').releasePointerCapture(e.pointerId);}catch(_){}render();return;}
    const barDrag=state.timelineEffectBarDrag;
    if(barDrag&&e.pointerId===barDrag.pointerId){const clip=timelineEffects().find(item=>item.id===barDrag.clipId);if(clip)clip.frames=barDrag.originalFrames;state.timelineEffectBarDrag=null;try{q('tl-effect-track').releasePointerCapture(e.pointerId);}catch(_){}render();}
  });
  q('tl-effect-track').addEventListener('click',e=>{
    const procEye=e.target.closest('[data-tl-proc-eye]');
    if(procEye&&!state.playing&&!state.blocked){
      const clip=proceduralEffects().find(item=>item.id===procEye.dataset.tlProcEye);if(!clip)return;
      history();clip.visible=clip.visible===false;
      changed(clip.visible?`已开启程序化特效“${clip.name}”显示`:`已关闭程序化特效“${clip.name}”显示`);return;
    }
    const procSelect=e.target.closest('[data-tl-proc-select]');
    if(procSelect){selectProceduralEffect(procSelect.dataset.tlProcSelect);return;}
    const procLane=e.target.closest('[data-tl-proc-clip]');
    if(procLane){if(!e.target.closest('[data-tl-proc-resize],[data-tl-proc-endpoint],[data-tl-proc-move]'))selectProceduralEffect(procLane.dataset.tlProcClip);return;}
    const eyeBtn=e.target.closest('[data-tl-effect-eye]');
    if(eyeBtn&&!state.playing&&!state.blocked){
      const clip=timelineEffects().find(item=>item.id===eyeBtn.dataset.tlEffectEye);if(!clip)return;
      history();clip.visible=clip.visible===false;
      changed(clip.visible?`已开启特效“${clip.name}”显示`:`已关闭特效“${clip.name}”显示（编辑器与战斗均不播放）`);return;
    }
    const expandBtn=e.target.closest('[data-tl-effect-expand]');
    if(expandBtn){
      const id=expandBtn.dataset.tlEffectExpand;
      if(state.expandedEffectIds.has(id))state.expandedEffectIds.delete(id);else state.expandedEffectIds.add(id);
      renderTimelineEffectAxis();return;
    }
    const nameBtn=e.target.closest('[data-tl-effect-select]');
    if(nameBtn){selectTimelineEffect(nameBtn.dataset.tlEffectSelect);return;}
    if(e.target.closest('[data-tl-effect-frame],[data-tl-effect-resize],[data-tl-effect-bar-move]'))return;
    const lane=e.target.closest('[data-tl-effect-clip]');if(lane)selectTimelineEffect(lane.dataset.tlEffectClip);
  });
  q('tl-effect-track').addEventListener('dblclick',e=>{const marker=e.target.closest('[data-tl-effect-frame]');if(marker){const clip=timelineEffects().find(item=>item.id===marker.dataset.tlEffectFrame),frame=clip?.frames.find(item=>item.u===Number(marker.dataset.tlEffectU));if(!frame)return;modal('调整特效帧时间',`<label>百分比<input name="percent" type="number" min="0" max="100" step="0.01" value="${(frame.u/100).toFixed(2)}" required></label>`,[{value:'move',label:'移动',primary:true},cancel]).then(answer=>{if(answer.result!=='move')return;history();if(moveTimelineEffectFrame(clip,frame,Number(answer.values.percent)*100))changed('特效关键帧已移动');});return;}const lane=e.target.closest('[data-tl-effect-clip]');if(lane){state.timelineEffectId=lane.dataset.tlEffectClip;renderTimelineEffectInspector();q('tl-effect-name').focus();q('tl-effect-name').select();}});
  q('tl-effect-track').addEventListener('contextmenu',e=>{const lane=e.target.closest('[data-tl-effect-clip]');if(!lane||state.playing||state.blocked)return;e.preventDefault();const clip=timelineEffects().find(item=>item.id===lane.dataset.tlEffectClip);if(!clip)return;state.timelineEffectId=clip.id;const marker=e.target.closest('[data-tl-effect-frame]'),rect=lane.getBoundingClientRect(),u=marker?Number(marker.dataset.tlEffectU):Math.round(C.clamp((e.clientX-rect.left)/Math.max(1,rect.width),0,1)*C.TIMELINE_BASIS);seekU(u);const frame=clip.frames.find(item=>item.u===u);showTimelineContextMenu(e,{kind:frame?'effect-frame':'effect-empty',clipId:clip.id,u,endpoint:frame===clip.frames[0]||frame===clip.frames.at(-1)});});
  function setTimelineEffectLibraryOpen(open,options={}){
    const panel=q('tl-effect-library'),toggle=q('tl-effect-library-toggle'),assetToggle=q('tl-effect-asset-toggle'),poseGalleryBtn=q('effect-gallery-open'),poseAssetToggle=q('effect-asset-toggle');
    const allowedModes=['add','replace','pose-add','pose-replace'];
    const mode=allowedModes.includes(options.mode)?options.mode:'add';
    const isPoseMode=mode==='pose-add'||mode==='pose-replace';
    if(open){
      if(state.playing||state.blocked)return;
      if(isPoseMode&&state.viewMode!=='skeleton')return;
      if(!isPoseMode&&state.viewMode!=='timeline')return;
      if(mode==='replace'&&!selectedTimelineEffect())return;
      if(mode==='pose-replace'&&!selectedEffect())return;
    }
    const wasHidden=panel.hidden,prevMode=tlEffectLibraryMode;
    if(open){
      tlEffectLibraryMode=mode;
      const titles={add:'特效素材库',replace:'更换特效 SVG 素材','pose-add':'特效素材库 · 添加到姿势','pose-replace':'更换姿势特效素材'};
      const title=q('tl-effect-library-title');
      if(title)title.textContent=titles[mode];
      panel.setAttribute('aria-label',titles[mode]);
      if(mode==='replace'||mode==='pose-replace'){
        const curAssetId=mode==='replace'?selectedTimelineEffect()?.assetId:selectedEffect()?.assetId;
        const curItem=timelineEffectCatalog().items.find(item=>item.assetId===curAssetId);
        const validParent=curItem?.groupId&&timelineEffectCatalog().groups.some(group=>group.id===curItem.groupId);
        tlEffectFolderId=validParent?curItem.groupId:null;
      }else if(tlEffectFolderId&&!timelineEffectCatalog().groups.some(group=>group.id===tlEffectFolderId)){
        tlEffectFolderId=null;
      }
      if(wasHidden)q('tl-effect-search').value='';
    }else{
      tlEffectLibraryMode='add';
      hideTlEffectContextMenu();
      disconnectTlEffectThumbObserver();
      q('tl-effect-search').value='';
    }
    panel.hidden=!open;
    toggle.setAttribute('aria-expanded',String(open&&tlEffectLibraryMode==='add'));
    if(assetToggle)assetToggle.setAttribute('aria-expanded',String(open&&tlEffectLibraryMode==='replace'));
    if(poseGalleryBtn)poseGalleryBtn.setAttribute('aria-expanded',String(open&&tlEffectLibraryMode==='pose-add'));
    if(poseAssetToggle)poseAssetToggle.setAttribute('aria-expanded',String(open&&tlEffectLibraryMode==='pose-replace'));
    if(open){
      renderTimelineEffectLibrary();
      if(wasHidden)requestAnimationFrame(()=>q('tl-effect-search').focus());
    }else if(options.restoreFocus){
      const focusTarget=prevMode==='replace'?assetToggle:prevMode==='pose-add'?poseGalleryBtn:prevMode==='pose-replace'?poseAssetToggle:toggle;
      if(focusTarget&&!focusTarget.disabled&&!focusTarget.hidden)focusTarget.focus();
    }
  }
  function selectTimelineEffectAsset(assetId){
    const asset=state.assets[assetId];
    if(tlEffectLibraryMode==='replace'){
      const clip=selectedTimelineEffect();
      setTimelineEffectLibraryOpen(false,{restoreFocus:true});
      if(!clip||!isEffectAsset(asset))return;
      if(clip.assetId===asset.id)return;
      const select=q('tl-effect-asset');
      if(select){select.value=asset.id;select.dispatchEvent(new Event('change',{bubbles:true}));}
      else{history();clip.assetId=asset.id;changed('已更换特效素材');}
    }else if(tlEffectLibraryMode==='pose-add'){
      setTimelineEffectLibraryOpen(false,{restoreFocus:true});
      if(isEffectAsset(asset))addEffectAsset(asset);
    }else if(tlEffectLibraryMode==='pose-replace'){
      const item=selectedEffect();
      setTimelineEffectLibraryOpen(false,{restoreFocus:true});
      if(!item||!isEffectAsset(asset)||item.assetId===asset.id)return;
      const select=q('effect-asset');
      if(select){select.value=asset.id;select.dispatchEvent(new Event('change',{bubbles:true}));}
      else{history();item.assetId=asset.id;state.effectAssetId=asset.id;if(asset.pivot)item.pivot=C.copy(asset.pivot);edited();}
    }else{
      createTimelineEffect(assetId);
      setTimelineEffectLibraryOpen(false,{restoreFocus:true});
    }
  }
  bind('tl-effect-library-toggle','click',()=>setTimelineEffectLibraryOpen(q('tl-effect-library').hidden||tlEffectLibraryMode!=='add',{mode:'add'}));
  bind('tl-effect-library-close','click',()=>setTimelineEffectLibraryOpen(false,{restoreFocus:true}));
  bind('tl-effect-search','input',renderTimelineEffectLibrary);
  function svgImportTrimMeta(svgText){
    const info=trimSvgViewBoxToContent(svgText);
    const origUrl=URL.createObjectURL(new Blob([svgText],{type:'image/svg+xml'}));
    const trimmedUrl=info.trimmed?URL.createObjectURL(new Blob([info.svg],{type:'image/svg+xml'})):origUrl;
    const hint=info.trimmed&&info.originalBox&&info.trimmedBox
      ? `检测到多余透明留白，画板将从 ${Math.round(info.originalBox[2])}×${Math.round(info.originalBox[3])} 裁切为 ${Math.round(info.trimmedBox[2])}×${Math.round(info.trimmedBox[3])}`
      : '当前 SVG 画板已贴合图形边缘，无需裁切';
    const html=`<label class="sf-import-trim-toggle"><input type="checkbox" name="trimPadding" value="1" checked>自动裁切多余透明留白（推荐）</label><p class="sf-hint sf-import-trim-hint">${esc(hint)}</p>`;
    const bindPreview=()=>{
      const cb=q('dialog-body').querySelector('input[name="trimPadding"]');
      const img=q('dialog-body').querySelector('.sf-weapon-import-preview img');
      if(cb&&img){
        const sync=()=>{img.src=cb.checked?trimmedUrl:origUrl;};
        sync();
        cb.addEventListener('change',sync);
      }
    };
    const resolveSvg=values=>(values.trimPadding&&info.trimmed)?info.svg:svgText;
    const dispose=()=>{URL.revokeObjectURL(origUrl);if(trimmedUrl!==origUrl)URL.revokeObjectURL(trimmedUrl);};
    return {info,initialUrl:trimmedUrl,html,bindPreview,resolveSvg,dispose};
  }
  bind('tl-effect-import','click',()=>q('tl-effect-file').click());
  bind('tl-effect-file','change',async e=>{
    const file=e.target.files?.[0];e.target.value='';if(!file)return;
    if(!/\.svg$/i.test(file.name)||(file.type&&file.type!=='image/svg+xml'))throw new Error('特效素材只接受 SVG 文件');
    if(file.size===0||file.size>10*1024*1024)throw new Error('SVG 文件必须大于 0 且不超过 10 MB');
    const svgText=await file.text(),suggested=file.name.replace(/\.svg$/i,'').slice(0,80)||'特效素材',trimMeta=svgImportTrimMeta(svgText);
    let saved,targetGroupId=tlEffectFolderId||null;
    try{
      const promise=modal('导入特效 SVG',`<p>文件：${esc(file.name)}</p><div class="sf-weapon-import-preview"><img src="${esc(trimMeta.initialUrl)}" alt="SVG 预览"></div><label>素材名称<input name="name" maxlength="80" required value="${esc(suggested)}"></label><label>放入分组<select name="groupId">${tlEffectGroupOptions()}</select></label>${trimMeta.html}<p class="sf-hint">统一特效素材库：可在时间轴特效轴与骨骼特效层中通用复用。</p>`,[{value:'save',label:'加入特效库',primary:true},cancel]);
      const groupSelect=q('dialog-body').querySelector('select[name="groupId"]');
      if(groupSelect)groupSelect.value=targetGroupId||'';
      trimMeta.bindPreview();
      const answer=await promise;
      if(answer.result!=='save')return;
      const name=String(answer.values.name||'').trim();if(!name)throw new Error('请输入素材名称');
      targetGroupId=answer.values.groupId||null;
      if(targetGroupId&&!timelineEffectCatalog().groups.some(group=>group.id===targetGroupId))targetGroupId=null;
      const finalSvg=trimMeta.resolveSvg(answer.values);
      saved=await native.savePaperdoll2Asset({kind:'effect',name,svg:finalSvg,pivot:{x:.5,y:.5}});if(saved?.error)throw new Error(saved.error);
    }finally{trimMeta.dispose();}
    const id=saved?.asset?.id;if(!id)throw new Error('导入后未取得素材编号');const loaded=await native.loadPaperdoll2Asset(id,'effect');if(loaded?.error)throw new Error(loaded.error);
    state.assets[id]={...saved.asset,...loaded,kind:'effect'};state.undo=[];state.redo=[];const catalog=timelineEffectCatalog();
    if(!catalog.items.some(item=>item.assetId===id)){
      catalog.items.push({assetId:id,groupId:targetGroupId});
      tlEffectFolderId=targetGroupId;
      if(state.viewMode==='effects'){state.effectWorkspaceFolderId=targetGroupId;state.effectWorkspaceAssetId=id;}
      changed('已将“'+state.assets[id].name+'”加入特效素材库');
    }else{
      if(state.viewMode==='effects'){state.effectWorkspaceAssetId=id;renderEffectWorkspace();}
      else renderTimelineEffectLibrary();
      renderWeapons();syncStatus();notice('该 SVG 已在特效素材库中，可直接选择使用');
    }
    if(state.viewMode!=='effects')setTimelineEffectLibraryOpen(true,{mode:tlEffectLibraryMode});
  });
  async function createTimelineEffectGroup(defaultParentId=tlEffectFolderId){
    const catalog=timelineEffectCatalog();
    const initialParent=defaultParentId&&catalog.groups.some(group=>group.id===defaultParentId)?defaultParentId:null;
    const siblingNames=parentId=>new Set(catalog.groups.filter(group=>tlEffectGroupParent(group)===parentId).map(group=>group.name));
    let name='新分组',index=2;const existing=siblingNames(initialParent);while(existing.has(name))name='新分组 '+index++;
    const promise=modal('新建时间轴特效分组',`<label>分组名称<input name="name" maxlength="80" required value="${esc(name)}"></label><label>放入分组<select name="parentId">${tlEffectGroupOptions()}</select></label>`,[{value:'create',label:'创建分组',primary:true},cancel]);
    const parentSelect=q('dialog-body').querySelector('select[name="parentId"]');
    if(parentSelect)parentSelect.value=initialParent||'';
    const answer=await promise;
    if(answer.result!=='create')return;
    name=String(answer.values.name||'').trim();
    const parentId=answer.values.parentId||null;
    if(parentId&&!catalog.groups.some(group=>group.id===parentId))return notice('目标父分组不存在',true);
    if(parentId&&tlEffectGroupDepth(parentId)>=32)return notice('分组最多支持 32 层',true);
    if(!name||siblingNames(parentId).has(name))return notice('同级分组名称不能为空或重复',true);
    history();catalog.groups.push({id:uid('effect_group'),name,parentId,expanded:true});
    changed('已创建时间轴特效分组“'+name+'”');
    setTimelineEffectLibraryOpen(true,{mode:tlEffectLibraryMode});
  }
  bind('tl-effect-new-group','click',()=>createTimelineEffectGroup(tlEffectFolderId).catch(error=>notice(error.message,true)));
  async function renameTimelineEffectAsset(id){const asset=state.assets[id];if(!asset)return;const answer=await modal('特效素材改名',`<label>素材名称<input name="name" maxlength="80" required value="${esc(asset.name)}"></label>`,[{value:'rename',label:'保存名称',primary:true},cancel]);if(answer.result!=='rename')return;const name=String(answer.values.name||'').trim();if(!name||name===asset.name)return;const result=await native.renamePaperdoll2Asset({kind:'effect',id,name});if(result?.error)throw new Error(result.error);state.assets[id]={...asset,...result.asset,name,kind:'effect'};renderTimelineEffectLibrary();renderTimelineEffectInspector();renderWeapons();notice('素材已改名为“'+name+'”');}
  async function moveTimelineEffectAsset(id){
    const asset=state.assets[id],catalog=timelineEffectCatalog();if(!asset)return;
    let item=catalog.items.find(entry=>entry.assetId===id);
    const currentGroupId=item?.groupId||null;
    const promise=modal('移动特效素材到分组',`<p>${esc(asset.name)}</p><label>目标分组<select name="groupId">${tlEffectGroupOptions()}</select></label>`,[{value:'move',label:'移动',primary:true},cancel]);
    const select=q('dialog-body').querySelector('select[name="groupId"]');if(select)select.value=currentGroupId||'';
    const answer=await promise;if(answer.result!=='move')return;
    const nextGroupId=answer.values.groupId||null;
    if(nextGroupId&&!catalog.groups.some(group=>group.id===nextGroupId))return notice('目标分组不存在',true);
    if(nextGroupId===currentGroupId)return;
    history();
    item=catalog.items.find(entry=>entry.assetId===id);
    if(!item)catalog.items.push({assetId:id,groupId:nextGroupId});
    else item.groupId=nextGroupId;
    changed('已移动到 '+(nextGroupId?tlEffectGroupPathName(nextGroupId):'根目录'));
  }
  async function deleteTimelineEffectAsset(id){
    const asset=state.assets[id];if(!asset)return;
    const actions=[...state.lib.timelineActions.map(action=>action.timeline),state.lib.timeline];
    const tlUses=actions.reduce((n,timeline)=>n+(timeline.effects||[]).filter(clip=>clip.assetId===id).length,0);
    const snapshots=[state.lib.draft,...(state.poseDraftBeforePreview?[state.poseDraftBeforePreview]:[]),...(state.lib.nodes||[]).filter(node=>node.type==='pose').map(node=>node.snapshot),...actions.flatMap(timeline=>timeline.frames||[])];
    const poseUses=snapshots.reduce((n,snapshot)=>n+(snapshot?.attachments||[]).filter(att=>attachmentKind(att)==='effect'&&att.assetId===id).length,0);
    if(tlUses||poseUses)return notice('该素材仍被动作特效或骨骼姿势引用；请先移除对应特效实例并保存，再删除素材',true);
    const answer=await modal('删除特效素材',`<p>删除 SVG 素材“${esc(asset.name)}”？此操作会从统一特效素材库移除文件，不能通过撤销恢复。</p>`,[{value:'delete',label:'删除素材',primary:true},cancel]);
    if(answer.result!=='delete')return;
    const result=await native.deletePaperdoll2Asset(id,'effect');if(result?.error)throw new Error(result.error);
    state.undo=[];state.redo=[];delete state.assets[id];timelineEffectCatalog().items=timelineEffectCatalog().items.filter(item=>item.assetId!==id);
    changed('已删除特效素材“'+asset.name+'”');
  }
  async function renameTimelineEffectGroup(id){
    const catalog=timelineEffectCatalog(),group=catalog.groups.find(item=>item.id===id);if(!group)return;
    const answer=await modal('时间轴特效分组改名',`<label>分组名称<input name="name" maxlength="80" required value="${esc(group.name)}"></label>`,[{value:'rename',label:'保存名称',primary:true},cancel]);
    if(answer.result!=='rename')return;
    const name=String(answer.values.name||'').trim();if(!name||name===group.name)return;
    const parentId=tlEffectGroupParent(group);
    if(catalog.groups.some(other=>other.id!==id&&tlEffectGroupParent(other)===parentId&&other.name===name))return notice('同级已有同名分组',true);
    history();group.name=name;changed('分组已改名为“'+name+'”');
  }
  async function moveTimelineEffectGroup(id){
    const catalog=timelineEffectCatalog(),group=catalog.groups.find(item=>item.id===id);if(!group)return;
    const currentParentId=tlEffectGroupParent(group);
    const promise=modal('移动分组到',`<p>${esc(group.name)}</p><label>目标父分组<select name="parentId">${tlEffectGroupOptions(id)}</select></label>`,[{value:'move',label:'移动',primary:true},cancel]);
    const select=q('dialog-body').querySelector('select[name="parentId"]');if(select)select.value=currentParentId||'';
    const answer=await promise;if(answer.result!=='move')return;
    const nextParentId=answer.values.parentId||null;
    if(nextParentId===currentParentId)return;
    const descendants=tlEffectGroupDescendantIds(id);
    if(nextParentId&&(descendants.has(nextParentId)||!catalog.groups.some(other=>other.id===nextParentId)))return notice('不能将分组移动到自身或其子分组内',true);
    if(nextParentId&&tlEffectGroupDepth(nextParentId)+1+tlEffectGroupMaxSubtreeHeight(id)>32)return notice('分组最多支持 32 层',true);
    if(catalog.groups.some(other=>other.id!==id&&tlEffectGroupParent(other)===nextParentId&&other.name===group.name))return notice('目标位置已有同名分组',true);
    history();group.parentId=nextParentId;
    changed('分组已移动到 '+(nextParentId?tlEffectGroupPathName(nextParentId):'根目录'));
  }
  async function deleteTimelineEffectGroup(id){
    const catalog=timelineEffectCatalog(),group=catalog.groups.find(item=>item.id===id);if(!group)return;
    const parentId=tlEffectGroupParent(group);
    const assetCount=catalog.items.filter(item=>item.groupId===id).length;
    const childGroupCount=catalog.groups.filter(other=>tlEffectGroupParent(other)===id).length;
    const targetDesc=parentId?'上级分组“'+tlEffectGroupPathName(parentId)+'”':'根目录（未分组）';
    const summaryParts=[];
    if(childGroupCount)summaryParts.push(childGroupCount+' 个子分组');
    if(assetCount)summaryParts.push(assetCount+' 个素材');
    const moveHint=summaryParts.length?`${summaryParts.join('和')}会移到${esc(targetDesc)}，SVG 文件仍保留。`:'该分组当前为空。';
    const answer=await modal('删除时间轴特效分组',`<p>删除分组“${esc(group.name)}”？${moveHint}</p>`,[{value:'delete',label:'删除分组',primary:true},cancel]);
    if(answer.result!=='delete')return;
    history();
    catalog.groups=catalog.groups.filter(item=>item.id!==id);
    catalog.groups.forEach(other=>{if(tlEffectGroupParent(other)===id)other.parentId=parentId;});
    catalog.items.forEach(item=>{if(item.groupId===id)item.groupId=parentId;});
    if(tlEffectFolderId===id)tlEffectFolderId=parentId;
    changed('已删除分组，原有内容已移到'+(parentId?'上级分组':'未分组'));
  }
  q('tl-effect-library').addEventListener('click',e=>{
    hideTlEffectContextMenu();
    if(e.target===q('tl-effect-library')){setTimelineEffectLibraryOpen(false,{restoreFocus:true});return;}
    const folderBtn=e.target.closest('[data-tl-effect-folder]');
    if(folderBtn){
      tlEffectFolderId=folderBtn.dataset.tlEffectFolder||null;
      q('tl-effect-search').value='';
      renderTimelineEffectLibrary();
      return;
    }
    const use=e.target.closest('[data-tl-effect-use]');
    if(use)selectTimelineEffectAsset(use.dataset.tlEffectUse);
  });
  q('tl-effect-library-tree').addEventListener('contextmenu',e=>{
    if(state.playing||state.blocked)return;
    e.preventDefault();e.stopPropagation();
    const assetCard=e.target.closest('[data-tl-effect-asset-row]');
    if(assetCard){showTlEffectContextMenu(e,{kind:'asset',id:assetCard.dataset.tlEffectAssetRow});return;}
    const groupCard=e.target.closest('[data-tl-effect-group-row]');
    if(groupCard){showTlEffectContextMenu(e,{kind:'group',id:groupCard.dataset.tlEffectGroupRow});return;}
    showTlEffectContextMenu(e,{kind:'space'});
  });
  q('tl-effect-library-tree').addEventListener('scroll',hideTlEffectContextMenu);
  q('tl-effect-context-menu').addEventListener('click',e=>{
    const button=e.target.closest('[data-tl-effect-menu-action]');if(!button||!tlEffectContext)return;
    const action=button.dataset.tlEffectMenuAction,context=tlEffectContext;
    hideTlEffectContextMenu();
    if(action==='asset-use')selectTimelineEffectAsset(context.id);
    else if(action==='asset-rename')renameTimelineEffectAsset(context.id).catch(error=>notice(error.message,true));
    else if(action==='asset-move')moveTimelineEffectAsset(context.id).catch(error=>notice(error.message,true));
    else if(action==='asset-delete')deleteTimelineEffectAsset(context.id).catch(error=>notice(error.message,true));
    else if(action==='group-open'){tlEffectFolderId=context.id;q('tl-effect-search').value='';renderTimelineEffectLibrary();}
    else if(action==='group-new-child')createTimelineEffectGroup(context.id).catch(error=>notice(error.message,true));
    else if(action==='group-rename')renameTimelineEffectGroup(context.id).catch(error=>notice(error.message,true));
    else if(action==='group-move')moveTimelineEffectGroup(context.id).catch(error=>notice(error.message,true));
    else if(action==='group-delete')deleteTimelineEffectGroup(context.id).catch(error=>notice(error.message,true));
    else if(action==='space-import')q('tl-effect-file').click();
    else if(action==='space-new-group')createTimelineEffectGroup(tlEffectFolderId).catch(error=>notice(error.message,true));
  });
  q('tl-effect-library').addEventListener('keydown',e=>{
    if(e.key==='Escape'){
      e.preventDefault();e.stopPropagation();
      if(!q('tl-effect-context-menu').hidden){hideTlEffectContextMenu();return;}
      setTimelineEffectLibraryOpen(false,{restoreFocus:true});return;
    }
    if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    if(document.activeElement===q('tl-effect-search'))return;
    const items=[...q('tl-effect-library-tree').querySelectorAll('[data-tl-effect-folder],[data-tl-effect-use]')],index=items.indexOf(document.activeElement);
    if(!items.length)return;e.preventDefault();
    const next=e.key==='Home'?0:e.key==='End'?items.length-1:(e.key==='ArrowDown'||e.key==='ArrowRight')?Math.min(index+1,items.length-1):Math.max(index-1,0);items[next].focus();
  });
  q('tl-effect-search').addEventListener('keydown',e=>{if(e.key==='Enter'){const first=q('tl-effect-library-tree').querySelector('[data-tl-effect-use]')||q('tl-effect-library-tree').querySelector('[data-tl-effect-folder]');if(first){e.preventDefault();first.click();}}});
  let effectLibraryDropTarget=null;
  function clearEffectLibraryDrop(){effectLibraryDropTarget?.classList.remove('sf-drop-before','sf-drop-after','sf-drop-inside','sf-drop-root');effectLibraryDropTarget=null;}
  q('tl-effect-library').addEventListener('dragstart',e=>{const asset=e.target.closest('[data-tl-effect-asset-row]'),group=e.target.closest('[data-tl-effect-group-row]');if(q('tl-effect-search').value.trim()){e.preventDefault();return notice('请先清空搜索，再拖动排序');}const kind=asset?'asset':group?'group':null,id=asset?.dataset.tlEffectAssetRow||group?.dataset.tlEffectGroupRow;if(!kind)return;hideTlEffectContextMenu();state.timelineEffectLibraryDrag={kind,id};e.dataTransfer.setData('text/plain',kind+':'+id);e.dataTransfer.effectAllowed='move';});
  q('tl-effect-library').addEventListener('dragover',e=>{
    const drag=state.timelineEffectLibraryDrag;if(!drag)return;
    const bcTarget=e.target.closest('#sf-tl-effect-breadcrumb [data-tl-effect-folder]');
    const row=e.target.closest('[data-tl-effect-asset-row],[data-tl-effect-group-row]');
    clearEffectLibraryDrop();
    if(bcTarget){
      const targetId=bcTarget.dataset.tlEffectFolder||null;
      if(drag.kind==='group'&&(targetId===drag.id||(targetId&&tlEffectGroupDescendantIds(drag.id).has(targetId))))return;
      e.preventDefault();effectLibraryDropTarget=bcTarget;bcTarget.classList.add('sf-drop-inside');e.dataTransfer.dropEffect='move';return;
    }
    if(!row)return;
    if(drag.kind==='group'&&!row.dataset.tlEffectGroupRow||drag.kind==='asset'&&row.dataset.tlEffectAssetRow===drag.id||drag.kind==='group'&&row.dataset.tlEffectGroupRow===drag.id)return;
    if(drag.kind==='group'&&row.dataset.tlEffectGroupRow&&tlEffectGroupDescendantIds(drag.id).has(row.dataset.tlEffectGroupRow))return;
    e.preventDefault();
    const rect=row.getBoundingClientRect();
    const xRatio=(e.clientX-rect.left)/Math.max(1,rect.width);
    let placement;
    if(drag.kind==='asset'&&row.dataset.tlEffectGroupRow)placement='inside';
    else if(drag.kind==='group'&&row.dataset.tlEffectGroupRow)placement=xRatio<.28?'before':xRatio>.72?'after':'inside';
    else placement=xRatio<.5?'before':'after';
    effectLibraryDropTarget=row;row.classList.add('sf-drop-'+placement);e.dataTransfer.dropEffect='move';
  });
  q('tl-effect-library').addEventListener('drop',e=>{
    const drag=state.timelineEffectLibraryDrag;if(!drag)return;e.preventDefault();
    const catalog=timelineEffectCatalog();
    const bcTarget=e.target.closest('#sf-tl-effect-breadcrumb [data-tl-effect-folder]');
    const row=e.target.closest('[data-tl-effect-asset-row],[data-tl-effect-group-row]');
    const placement=effectLibraryDropTarget?.classList.contains('sf-drop-inside')?'inside':effectLibraryDropTarget?.classList.contains('sf-drop-before')?'before':'after';
    clearEffectLibraryDrop();state.timelineEffectLibraryDrag=null;
    if(!bcTarget&&!row)return;
    if(bcTarget){
      const targetId=bcTarget.dataset.tlEffectFolder||null;
      if(drag.kind==='group'){
        const group=catalog.groups.find(item=>item.id===drag.id);if(!group||tlEffectGroupParent(group)===targetId)return;
        if(targetId&&(tlEffectGroupDescendantIds(drag.id).has(targetId)||tlEffectGroupDepth(targetId)+1+tlEffectGroupMaxSubtreeHeight(drag.id)>32))return notice('无法移动到该分组（防止循环或超过 32 层）',true);
        if(catalog.groups.some(other=>other.id!==drag.id&&tlEffectGroupParent(other)===targetId&&other.name===group.name))return notice('目标位置已有同名分组',true);
        history();group.parentId=targetId;changed('已调整特效分组位置');return;
      }else{
        const items=catalog.items,from=items.findIndex(item=>item.assetId===drag.id);if(from<0)return;
        history();const [item]=items.splice(from,1);item.groupId=targetId;items.push(item);changed('已移动特效素材分组');return;
      }
    }
    if(drag.kind==='group'){
      const targetGroupId=row.dataset.tlEffectGroupRow;if(!targetGroupId||targetGroupId===drag.id)return;
      const groups=catalog.groups,from=groups.findIndex(group=>group.id===drag.id),targetGroup=groups.find(group=>group.id===targetGroupId);
      if(from<0||!targetGroup)return;
      if(placement==='inside'){
        if(tlEffectGroupDescendantIds(drag.id).has(targetGroupId)||tlEffectGroupDepth(targetGroupId)+1+tlEffectGroupMaxSubtreeHeight(drag.id)>32)return notice('无法移入该分组（防止循环或超过 32 层）',true);
        if(groups.some(other=>other.id!==drag.id&&tlEffectGroupParent(other)===targetGroupId&&other.name===groups[from].name))return notice('目标分组内已有同名子分组',true);
        history();groups[from].parentId=targetGroupId;changed('已将分组移入“'+targetGroup.name+'”');return;
      }
      history();
      const [group]=groups.splice(from,1);
      let target=groups.findIndex(item=>item.id===targetGroupId);if(target<0)return;
      if(placement==='after')target++;
      group.parentId=tlEffectGroupParent(targetGroup);
      groups.splice(target,0,group);
      changed('已调整特效分组顺序');
    }else{
      const items=catalog.items,from=items.findIndex(item=>item.assetId===drag.id);if(from<0)return;
      history();
      const [item]=items.splice(from,1);
      if(row.dataset.tlEffectGroupRow){
        item.groupId=row.dataset.tlEffectGroupRow;items.push(item);
      }else{
        const to=items.findIndex(other=>other.assetId===row.dataset.tlEffectAssetRow);if(to<0)return;
        item.groupId=items[to].groupId;items.splice(to+(placement==='after'?1:0),0,item);
      }
      changed('已调整特效素材顺序或分组');
    }
  });
  q('tl-effect-library').addEventListener('dragend',()=>{state.timelineEffectLibraryDrag=null;clearEffectLibraryDrop();});
  document.addEventListener('pointerdown',e=>{if(!q('tl-effect-context-menu').hidden&&!e.target?.closest?.('#sf-tl-effect-context-menu'))hideTlEffectContextMenu();});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!q('tl-effect-context-menu').hidden){e.preventDefault();e.stopPropagation();hideTlEffectContextMenu();return;}
    if(e.key==='Escape'&&!q('tl-effect-library').hidden&&!q('dialog').open){e.preventDefault();e.stopPropagation();setTimelineEffectLibraryOpen(false,{restoreFocus:true});}
  });
  for(const [kind,label] of [['weapon','武器'],['effect','特效']])bind(kind+'-collapse','click',()=>{
    const button=q(kind+'-collapse'),expanded=button.getAttribute('aria-expanded')!=='true';
    button.setAttribute('aria-expanded',String(expanded));
    button.setAttribute('aria-label',(expanded?'收起':'展开')+label+'层');
    q(kind+'-body').hidden=!expanded;
  });
  bind('save','click',()=>savePose());bind('save-as','click',()=>savePose(true));
  function clearSkeletonTransientModes(){
    state.weaponDrag=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;
    state.effectGradientDrawMode=false;state.effectGradientDrag=null;state.nodeFocus=null;state.weaponId=null;
  }
  bind('new','click',async()=>{if(!await guard())return;state.keyframeEditSession=null;clearSocketFlash();clearSkeletonTransientModes();history();const parentId=selectedGroup();state.lib.draft={...C.snapshot(),name:'未命名姿势',parentId,sourceId:null};if(state.poseDraftBeforePreview)state.poseDraftBeforePreview=C.copy(state.lib.draft);state.selected=null;state.timeDirty=false;changed('新姿势已就绪，摆好后可自定义名称并保存');q('name').focus();q('name').select();});
  let nameEditHistoryPushed=false;
  bind('name','focus',()=>{nameEditHistoryPushed=false;});bind('name','input',e=>{if(e.target.value.trim()){if(!nameEditHistoryPushed){history();nameEditHistoryPushed=true;}state.lib.draft.name=e.target.value;state.generation++;schedule();}});bind('name','change',e=>{nameEditHistoryPushed=false;if(!e.target.value.trim()){state.lib.draft.name='未命名姿势';e.target.value='未命名姿势';}changed();});
  bind('destination','change',e=>apply([{type:'draft.update',patch:{parentId:e.target.value||null}}]));
  bind('group','click',async()=>{const answer=await modal('新建分组',`<label>分组名称<input name="name" maxlength="80" required value="新分组"></label><label>放入<select name="parentId">${groupOptions()}</select></label>`,[{value:'create',label:'创建分组',primary:true},cancel]);
    if(answer.result!=='create')return;const id=uid('group');apply([{type:'group.create',id,name:answer.values.name.trim(),parentId:answer.values.parentId||null}],'分组已创建，可在组内继续建立子组');state.selected=id;reveal(id);render();});
  // Keep destination selectors predictable: the selected group is the default parent.
  q('group').addEventListener('click',()=>{const select=q('dialog-body').querySelector('select[name="parentId"]');if(select)select.value=selectedGroup()||'';});
  bind('rename','click',async()=>{const n=state.lib.nodes.find(n=>n.id===state.selected);if(!n)return;const answer=await modal('重命名',`<label>名称<input name="name" required maxlength="80" value="${esc(n.name)}"></label>`,[{value:'rename',label:'保存名称',primary:true},cancel]);if(answer.result!=='rename')return;const name=answer.values.name.trim(),ops=[{type:'node.rename',id:n.id,name}];if(state.lib.draft.sourceId===n.id)ops.push({type:'draft.update',patch:{name}});apply(ops,'名称已保存');});
  bind('move','click',async()=>{const n=state.lib.nodes.find(n=>n.id===state.selected);if(!n)return;const promise=modal('移入分组',`<p>${esc(n.name)}</p><label>目标分组<select name="parentId">${groupOptions(n.id)}</select></label>`,[{value:'move',label:'移动',primary:true},cancel]);q('dialog-body').querySelector('select').value=n.parentId||'';const answer=await promise;if(answer.result==='move')moveNode(n.id,answer.values.parentId||null);});
  function moveNode(id,parentId){const ops=[{type:'node.move',id,parentId}];if(state.lib.draft.sourceId===id)ops.push({type:'draft.update',patch:{parentId}});apply(ops,'已移动到 '+(parentId?C.pathName(state.lib,parentId):'根目录'));reveal(id);render();}
  function reorderNode(id,targetId,placement){
    const node=state.lib.nodes.find(n=>n.id===id),target=state.lib.nodes.find(n=>n.id===targetId);
    if(!node||!target||id===targetId)return;
    if(node.parentId===target.parentId){
      const siblings=state.lib.nodes.filter(n=>n.parentId===node.parentId),from=siblings.indexOf(node),to=siblings.indexOf(target);
      if(placement==='before'&&from===to-1||placement==='after'&&from===to+1)return;
    }
    apply([{type:'node.reorder',id,targetId,placement}],'排序已保存');
    reveal(id);
    render();
  }
  bind('delete','click',async()=>{
    const n=state.lib.nodes.find(n=>n.id===state.selected);if(!n)return;
    const ids=C.descendants(state.lib,n.id),count=ids.size,referenceDeleted=ids.has(state.lib.editor.referencePoseId),deletingCurrent=ids.has(state.lib.draft.sourceId),discardingDraft=deletingCurrent&&poseDirty();
    const usage=poseUsageStats(ids);
    const usageWarning=usage.frameCount?`<p class="sf-warning">注意：有 ${usage.actions.size} 个动作中的 ${usage.frameCount} 个关键帧正在引用即将删除的姿势（删除后这些关键帧会保留当前快照，但不再随姿势联动）。</p>`:'';
    const answer=await modal('删除'+(n.type==='group'?'分组':'姿势'),`<p>删除“${esc(n.name)}”${count>1?'及其中 '+(count-1)+' 个项目':''}？可用撤销恢复。${discardingDraft?'当前姿势的未保存修改也会一并删除。':''}</p>${usageWarning}`,[{value:'delete',label:'删除'},cancel]);
    if(answer.result==='delete'){apply([{type:'node.delete',id:n.id}],referenceDeleted?'已删除，参考已切回默认；可点击撤销恢复':'已删除，可点击撤销恢复');state.selected=deletingCurrent?state.lib.draft.sourceId:null;render();}
  });
  bind('master-eye','click',()=>{const lib=state.lib;apply([{type:'library.visibility',visible:!(lib.rootVisible&&lib.nodes.every(n=>n.visible))}]);});
  for(const [id,expanded]of [['expand',true],['collapse',false]])bind(id,'click',()=>{const ops=state.lib.nodes.filter(n=>n.type==='group').map(n=>({type:'node.expand',id:n.id,expanded}));if(ops.length)apply(ops);});
  bind('search','input',renderTree);
  async function duplicatePoseNode(poseId){
    const n=state.lib.nodes.find(item=>item.id===poseId&&item.type==='pose');if(!n||!state.ready||state.blocked||state.playing)return;
    const newId=uid('pose'),baseName=n.name.slice(0,76);
    const existingNames=new Set(state.lib.nodes.filter(item=>item.type==='pose'&&item.parentId===n.parentId).map(item=>item.name));
    let nextName=(baseName+' 副本').slice(0,80),idx=2;
    while(existingNames.has(nextName))nextName=(baseName+' 副本 '+idx++).slice(0,80);
    history();
    state.lib=C.applyOperations(state.lib,[{type:'pose.save',id:newId,name:nextName,parentId:n.parentId,snapshot:C.copy(n.snapshot)}]);
    state.selected=newId;reveal(newId);changed(`已复制姿势为“${nextName}”`);await flush();
  }
  q('tree').addEventListener('click',async e=>{try{const dupBtn=e.target.closest('[data-pose-duplicate]');if(dupBtn){e.stopPropagation();await duplicatePoseNode(dupBtn.dataset.poseDuplicate);return;}const node=e.target.closest('[data-node]'),eyeButton=e.target.closest('[data-eye]'),fold=e.target.closest('[data-fold]'),open=e.target.closest('[data-open]');if(e.target.closest('[data-root-drop]')){state.selected=null;renderTree();return;}if(!node)return;const n=state.lib.nodes.find(n=>n.id===node.dataset.node);if(eyeButton){apply([{type:'node.visibility',id:n.id,visible:!n.visible}]);return;}if(fold){apply([{type:'node.expand',id:n.id,expanded:!n.expanded}]);return;}if(open){if(n.type==='group'){state.selected=n.id;renderTree();return;}if(n.id===state.lib.draft.sourceId){state.selected=n.id;renderTree();return;}if(!await guard())return;state.keyframeEditSession=null;clearSocketFlash();clearSkeletonTransientModes();history();state.selected=n.id;state.lib.draft={...C.copy(n.snapshot),name:n.name,parentId:n.parentId,sourceId:n.id};if(state.poseDraftBeforePreview)state.poseDraftBeforePreview=C.copy(state.lib.draft);state.timeDirty=false;changed('已打开“'+n.name+'”'+(C.effectiveVisible(state.lib,n.id)?'':' · 当前被隐藏'));}}catch(error){notice(error.message,true);}});
  let treeDragId=null,treeDragDescendants=null,treeDropMarker=null;
  function clearTreeDrop(){treeDropMarker?.classList.remove('sf-drop-before','sf-drop-after','sf-drop-inside','sf-drop-root');treeDropMarker=null;}
  function treeDropPosition(row,y){
    const rect=row.getBoundingClientRect(),ratio=Math.max(0,Math.min(1,(y-rect.top)/Math.max(1,rect.height)));
    if(!row.classList.contains('sf-tree-group'))return ratio<.5?'before':'after';
    if(ratio<.25)return 'before';
    if(ratio>.75)return 'after';
    return 'inside';
  }
  function treeDropIndicator(row,placement){
    if(placement!=='after'||!row.classList.contains('sf-tree-group'))return row;
    const level=Number(row.getAttribute('aria-level')),rows=[...q('tree').querySelectorAll('[data-node]')],index=rows.indexOf(row);
    let last=row;
    for(let i=index+1;i<rows.length&&Number(rows[i].getAttribute('aria-level'))>level;i++)last=rows[i];
    return last;
  }
  q('tree').addEventListener('dragstart',e=>{
    const row=e.target.closest('[data-node]');if(!row)return;
    if(q('search').value.trim()){e.preventDefault();notice('请先清空搜索，再拖动排序');return;}
    treeDragId=row.dataset.node;treeDragDescendants=C.descendants(state.lib,treeDragId);
    e.dataTransfer.setData('application/x-mud-stick-node',treeDragId);e.dataTransfer.effectAllowed='move';
  });
  q('tree').addEventListener('dragover',e=>{
    if(!treeDragId)return;
    const row=e.target.closest('[data-node]'),rootDrop=e.target.closest('[data-root-drop]');
    clearTreeDrop();
    if(rootDrop){e.preventDefault();e.dataTransfer.dropEffect='move';rootDrop.classList.add('sf-drop-root');treeDropMarker=rootDrop;return;}
    if(!row)return;
    const targetId=row.dataset.node;
    if(treeDragDescendants?.has(targetId))return;
    const placement=treeDropPosition(row,e.clientY);
    e.preventDefault();e.dataTransfer.dropEffect='move';
    treeDropMarker=treeDropIndicator(row,placement);treeDropMarker.classList.add('sf-drop-'+placement);
  });
  q('tree').addEventListener('drop',e=>{
    e.preventDefault();const id=e.dataTransfer.getData('application/x-mud-stick-node')||treeDragId,row=e.target.closest('[data-node]'),rootDrop=e.target.closest('[data-root-drop]');
    clearTreeDrop();treeDragId=null;treeDragDescendants=null;if(!id)return;
    try{
      if(rootDrop){const node=state.lib.nodes.find(n=>n.id===id);if(node&&(node.parentId!==null||state.lib.nodes.filter(n=>n.parentId===null).at(-1)!==node))moveNode(id,null);return;}
      if(!row)return;
      const targetId=row.dataset.node;if(C.descendants(state.lib,id).has(targetId))return;
      const placement=treeDropPosition(row,e.clientY);
      if(placement==='inside'){
        const node=state.lib.nodes.find(n=>n.id===id),children=state.lib.nodes.filter(n=>n.parentId===targetId);
        if(node&&(node.parentId!==targetId||children.at(-1)!==node))moveNode(id,targetId);
      }else reorderNode(id,targetId,placement);
    }catch(error){notice(error.message,true);}
  });
  q('tree').addEventListener('dragend',()=>{treeDragId=null;treeDragDescendants=null;clearTreeDrop();});
  bind('bone','change',e=>{clearSocketFlash();state.bone=e.target.value;state.weaponId=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;state.weaponDrag=null;state.nodeFocus={type:'bone',id:state.bone};renderWeapons();renderLayers();syncInputs();syncNodeFocus();draw();});
  q('layers').addEventListener('click',e=>{const eyeButton=e.target.closest('[data-layer]'),bone=e.target.closest('[data-select-bone]');if(eyeButton){clearSocketFlash();state.weaponId=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;state.weaponDrag=null;history();const id=eyeButton.dataset.layer;state.lib.draft.visibility[id]=!state.lib.draft.visibility[id];edited();}else if(bone&&(bone.dataset.selectBone==='torso'||C.defs[bone.dataset.selectBone])){clearSocketFlash();state.bone=bone.dataset.selectBone;state.weaponId=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;state.weaponDrag=null;state.nodeFocus={type:'bone',id:state.bone};render();}});
  bind('layer-eye','click',()=>{clearSocketFlash();state.weaponId=null;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;state.weaponDrag=null;history();const value=!Object.values(state.lib.draft.visibility).every(Boolean);for(const id of Object.keys(C.layerLabels))state.lib.draft.visibility[id]=value;edited();});
  q('effects').addEventListener('click',e=>{const remove=e.target.closest('[data-effect-delete]'),eyeButton=e.target.closest('[data-effect-eye]'),select=e.target.closest('[data-effect-select]');if(remove){deleteAttachmentInstance('effect',remove.dataset.effectDelete);return;}if(eyeButton){const item=weaponById(eyeButton.dataset.effectEye);if(!item||attachmentKind(item)!=='effect')return;clearSocketFlash();history();item.visible=!item.visible;state.weaponId=item.id;state.effectAssetId=item.assetId;state.nodeFocus=null;edited();}else if(select){clearSocketFlash();state.weaponId=select.dataset.effectSelect;state.effectAssetId=selectedEffect()?.assetId||state.effectAssetId;state.nodeFocus=null;state.weaponTransformSnapshot=null;state.weaponTransformMode=false;state.effectGradientDrawMode=false;renderWeapons();syncNodeFocus();draw();}});
  bind('effect-eye','click',()=>{const effects=(state.lib.draft.attachments||[]).filter(item=>attachmentKind(item)==='effect');if(!effects.length)return;state.nodeFocus=null;history();const value=!effects.every(item=>item.visible);for(const item of effects)item.visible=value;edited();});
  bind('effect-library','change',e=>{state.effectAssetId=e.target.value||null;});
  bind('effect-gallery-open','click',()=>setTimelineEffectLibraryOpen(q('tl-effect-library').hidden||tlEffectLibraryMode!=='pose-add',{mode:'pose-add'}));
  bind('effect-asset-toggle','click',()=>{if(!selectedEffect()||state.playing||state.blocked)return;setTimelineEffectLibraryOpen(true,{mode:'pose-replace'});});
  bind('effect-add','click',()=>{const asset=state.assets[q('effect-library').value];if(isEffectAsset(asset))addEffectAsset(asset);});
  bind('effect-rename-asset','click',async()=>{
    const asset=state.assets[q('effect-library').value];if(!asset)return;
    const answer=await modal('素材改名',`<label>素材名称<input name="name" maxlength="80" required value="${esc(asset.name||asset.id)}"></label><p class="sf-hint">这里修改特效素材库名称。姿势里的实例名称和摆放位置会保留。</p>`,[{value:'rename',label:'保存名称',primary:true},cancel]);
    if(answer.result!=='rename')return;const name=String(answer.values.name||'').trim().slice(0,80);if(!name){notice('特效素材名称不能为空',true);return;}
    if(!native?.renamePaperdoll2Asset)throw new Error('当前环境不支持 SVG 素材改名');
    const renamed=await native.renamePaperdoll2Asset({kind:'effect',id:asset.id,name});if(renamed?.error)throw new Error(renamed.error);
    state.assets[asset.id]={...asset,...renamed.asset,name,kind:'effect'};renderWeapons();notice('特效素材已改名为“'+name+'”');
  });
  bind('effect-import','click',()=>q('effect-file').click());
  bind('effect-file','change',async e=>{
    const file=e.target.files?.[0];e.target.value='';if(!file)return;
    if(!/\.svg$/i.test(file.name)||(file.type&&file.type!=='image/svg+xml'))throw new Error('特效资源只接受 .svg / image/svg+xml');
    if(file.size===0||file.size>10*1024*1024)throw new Error('SVG 文件必须大于 0 且不超过 10 MB');
    if(!native?.savePaperdoll2Asset||!native?.loadPaperdoll2Asset)throw new Error('当前环境不支持 SVG 素材保存');
    const svgText=await file.text(),fileName=file.name.replace(/\.svg$/i,'').slice(0,80)||'特效素材',trimMeta=svgImportTrimMeta(svgText);let name=fileName,saved,errorText='';
    try{while(true){
      const promise=modal('导入特效素材',`<p>文件：${esc(file.name)}</p><div class="sf-weapon-import-preview"><img src="${esc(trimMeta.initialUrl)}" alt="${esc(fileName)} 预览"></div><label>素材名称<input name="name" maxlength="80" required value="${esc(name)}"></label>${trimMeta.html}${errorText?`<p class="sf-weapon-import-error">${esc(errorText)}</p>`:''}`,[{value:'save',label:'保存并添加',primary:true},cancel]);
      trimMeta.bindPreview();
      const answer=await promise;
      if(answer.result!=='save')return;name=String(answer.values.name||'').trim().slice(0,80);if(!name){errorText='请输入特效素材名称';continue;}
      const finalSvg=trimMeta.resolveSvg(answer.values);
      saved=await native.savePaperdoll2Asset({kind:'effect',name,svg:finalSvg,pivot:{x:.5,y:.5}});if(saved?.error){if(saved.error.includes('素材名称已存在')){errorText=saved.error;continue;}throw new Error(saved.error);}break;
    }}finally{trimMeta.dispose();}
    const assetId=saved.asset?.id;if(!assetId)throw new Error('特效资源保存未返回资源编号');
    const loaded=await native.loadPaperdoll2Asset(assetId,'effect');if(loaded?.error)throw new Error(loaded.error);
    const asset=state.assets[assetId]={...(saved.asset||{}),...(loaded||{}),svg:loaded.svg,kind:'effect'};state.effectAssetId=assetId;
    if(saved.reused){renderWeapons();const answer=await modal('素材已存在',`<p>这份 SVG 已保存为“${esc(asset.name)}”。可以直接复用它。</p>`,[{value:'add',label:'添加到姿势',primary:true},cancel]);if(answer.result!=='add'){notice('已保留素材“'+asset.name+'”，没有添加特效实例');return;}}
    addEffectAsset(asset,saved.reused?'已复用素材“'+asset.name+'”并添加到当前姿势':'已导入素材“'+asset.name+'”并添加到当前姿势');
  });
  bind('effect-name','change',e=>{const item=selectedEffect();if(!item)return;const name=e.target.value.trim().slice(0,80);if(!name){e.target.value=item.name;return;}history();item.name=name;edited();});
  bind('effect-asset','change',e=>{const item=selectedEffect(),asset=state.assets[e.target.value];if(!item||!isEffectAsset(asset))return;history();item.assetId=asset.id;state.effectAssetId=item.assetId;if(asset.pivot)item.pivot=C.copy(asset.pivot);edited();});
  bind('effect-transform','click',()=>{if(state.weaponTransformMode){commitWeaponTransform();notice('已应用特效变换');}else if(enterWeaponTransform())notice('已进入特效自由变换模式 · 可拖动边角、旋转点和枢轴');});
  async function saveAttachmentDefaultPivot(kind){
    const item=kind==='effect'?selectedEffect():selectedWeapon();
    if(!item||!state.ready||state.blocked||state.playing)return;
    const asset=state.assets[item.assetId];
    if(!asset){notice('找不到对应的素材文件，无法保存默认锚点',true);return;}
    if(!native?.updatePaperdoll2AssetPivot){notice('当前环境不支持保存素材默认锚点',true);return;}
    const pivot={x:Number(C.clamp(Number(item.pivot?.x??.5),0,1).toFixed(4)),y:Number(C.clamp(Number(item.pivot?.y??.5),0,1).toFixed(4))};
    const saved=await native.updatePaperdoll2AssetPivot({kind,id:asset.id,pivot});
    if(saved?.error){notice(saved.error,true);return;}
    state.assets[asset.id]={...asset,...(saved.asset||{}),pivot:saved.asset?.pivot||pivot,kind};
    renderWeapons();
    notice(`已将当前锚点 (${pivot.x.toFixed(2)}, ${pivot.y.toFixed(2)}) 存为“${asset.name||asset.id}”的默认锚点`);
  }
  bind('effect-binding','change',e=>{const item=selectedEffect();if(!item)return;history();const pose=current(),worldValue=C.attachmentWorldTransform(pose,item),mode=e.target.value==='bone'?'bone':'free';item.binding=mode==='bone'?{mode:'bone',socketId:q('effect-socket').value||'rw',pinToSocket:true}:{mode:'free',socketId:null};if(mode!=='bone'&&item.depthLayer==='follow_socket')item.depthLayer='in_front_of_body';item.transform=C.attachmentLocalFromWorld(pose,item,worldValue);edited();if(mode==='bone')flashSocket(item.binding.socketId);else clearSocketFlash();});
  bind('effect-pin-socket','change',e=>{const item=selectedEffect();if(!item||item.binding.mode!=='bone')return;history();if(e.target.checked){item.binding.pinToSocket=true;item.transform=C.normalizeAttachmentTransform({...item.transform,x:0,y:0});edited();flashSocket(item.binding.socketId);notice('锚点已贴紧'+socketLabel(item.binding.socketId)+'（偏移锁定为 0）');}else{delete item.binding.pinToSocket;edited();notice('已解锁挂点偏移，可自由调整相对 X/Y 位置');}});
  bind('effect-depth-layer','change',e=>{const item=selectedEffect();if(!item)return;const layer=e.target.value;if(!(C.ATTACHMENT_DEPTH_LAYERS||[]).includes(layer))return;if(layer==='follow_socket'&&item.binding.mode!=='bone'){notice('请先将绑定方式设为“跟随骨骼”再使用跟随绑点深度',true);renderEffects();return;}history();item.depthLayer=layer;edited();});
  bind('effect-socket','change',e=>{const item=selectedEffect();if(!item||item.binding.mode!=='bone')return;history();const pose=current(),worldValue=C.attachmentWorldTransform(pose,item);item.binding.socketId=(C.attachmentSocketIds||[]).includes(e.target.value)?e.target.value:'rw';item.transform=C.attachmentLocalFromWorld(pose,item,worldValue);edited();flashSocket(item.binding.socketId);});
  for(const [id,key] of [['effect-x','x'],['effect-y','y'],['effect-rotation','rotation'],['effect-scale-x','scaleX'],['effect-scale-y','scaleY'],['effect-z','zIndex']])bind(id,'change',e=>{const item=selectedEffect();if(!item)return;if((key==='x'||key==='y')&&item.binding?.mode==='bone'&&item.binding?.pinToSocket===true)return;const value=Number(e.target.value);if(!Number.isFinite(value))return;history();if(key==='zIndex')item.zIndex=C.clamp(Math.round(value),-1000,1000);else item.transform=C.normalizeAttachmentTransform({...item.transform,[key]:value});edited();});
  for(const [id,key] of [['effect-pivot-x','x'],['effect-pivot-y','y']])bind(id,'change',e=>{const item=selectedEffect();if(!item)return;const value=Number(e.target.value);if(!Number.isFinite(value))return;history();item.pivot={...item.pivot,[key]:C.clamp(value,0,1)};edited();});
  bind('effect-save-pivot','click',()=>saveAttachmentDefaultPivot('effect'));
  for(const [id,key] of [['effect-flip-x','flipX'],['effect-flip-y','flipY'],['effect-locked','locked']])bind(id,'change',e=>{const item=selectedEffect();if(!item)return;history();item[key]=e.target.checked===true;state.weaponTransformMode=item.locked?false:state.weaponTransformMode;if(item.locked)state.effectGradientDrawMode=false;edited();});
  bind('effect-opacity','pointerdown',history);bind('effect-opacity','keydown',e=>{if(e.key.startsWith('Arrow'))history();});
  bind('effect-opacity','input',e=>{const item=selectedEffect();if(!item)return;item.opacity=C.clamp(Number(e.target.value)/100,0,1);q('effect-opacity-value').textContent=Math.round(item.opacity*100)+'%';state.timeDirty=true;state.sampledAttachmentTransforms=null;draw();syncStatus();});
  bind('effect-opacity','change',()=>{if(selectedEffect())edited();});
  bind('effect-gradient','change',e=>{const item=selectedEffect();if(!item)return;history();item.gradient={...(item.gradient||{start:{x:0,y:.5},end:{x:1,y:.5}}),enabled:e.target.checked};state.effectGradientDrawMode=e.target.checked===true&&!item.locked;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;edited();if(e.target.checked)notice('请在画布上的特效范围内，从完全显示端拖向完全透明端');});
  bind('effect-gradient-draw','click',()=>{const item=selectedEffect();if(!item||!item.gradient?.enabled||item.locked)return;state.effectGradientDrawMode=!state.effectGradientDrawMode;state.weaponTransformMode=false;state.weaponTransformSnapshot=null;renderWeapons();draw();if(state.effectGradientDrawMode)notice('拖线起点完全显示、终点完全透明；按 Shift 锁定 45°');});
  bind('effect-duplicate','click',()=>{const item=selectedEffect();if(!item)return;history();const copy=C.copy(item);copy.id=uid('effect');copy.name=(item.name+' 副本').slice(0,80);if(!(copy.binding?.mode==='bone'&&copy.binding?.pinToSocket===true)){copy.transform.x+=18;copy.transform.y+=18;}state.lib.draft.attachments.push(copy);state.weaponId=copy.id;state.effectGradientDrawMode=false;edited();notice('已复制特效实例');});
  bind('effect-delete','click',()=>deleteAttachmentInstance('effect',selectedEffect()?.id));
  q('weapons').addEventListener('click',e=>{if(state.viewMode!=='skeleton')return;const remove=e.target.closest('[data-weapon-delete]'),eyeButton=e.target.closest('[data-weapon-eye]'),select=e.target.closest('[data-weapon-select]');if(remove){deleteAttachmentInstance('weapon',remove.dataset.weaponDelete);return;}if(eyeButton){const item=weaponById(eyeButton.dataset.weaponEye);if(!item||attachmentKind(item)!=='weapon')return;clearSocketFlash();history();item.visible=!item.visible;state.weaponId=item.id;state.weaponAssetId=item.assetId;state.nodeFocus=null;state.effectGradientDrawMode=false;edited();}else if(select){clearSocketFlash();state.weaponId=select.dataset.weaponSelect;state.weaponAssetId=selectedWeapon()?.assetId||state.weaponAssetId;state.nodeFocus=null;state.weaponTransformSnapshot=null;state.weaponTransformMode=false;state.effectGradientDrawMode=false;renderWeapons();syncNodeFocus();draw();}});
  bind('weapon-eye','click',()=>{if(state.viewMode!=='skeleton')return;const attachments=(state.lib.draft.attachments||[]).filter(item=>attachmentKind(item)==='weapon');if(!attachments.length)return;state.nodeFocus=null;history();const value=!attachments.every(item=>item.visible);for(const item of attachments)item.visible=value;edited();});
  bind('weapon-library','change',e=>{state.weaponAssetId=e.target.value||null;});
  bind('weapon-add','click',()=>{const asset=state.assets[q('weapon-library').value];if((asset?.kind||'weapon')==='weapon')addWeaponAsset(asset);});
  bind('weapon-rename-asset','click',async()=>{
    if(state.viewMode!=='skeleton'&&state.viewMode!=='weapons')return;
    const asset=state.assets[q('weapon-library').value];if(!asset)return;
    const answer=await modal('素材改名',`<label>素材名称<input name="name" maxlength="80" required value="${esc(asset.name||asset.id)}"></label><p class="sf-hint">这里修改素材库名称。姿势里的实例名称和摆放位置会保留。</p>`,[{value:'rename',label:'保存名称',primary:true},cancel]);
    if(answer.result!=='rename')return;
    const name=String(answer.values.name||'').trim().slice(0,80);if(!name){notice('武器素材名称不能为空',true);return;}
    if(!native?.renamePaperdoll2Asset)throw new Error('当前环境不支持武器素材改名');
    const renamed=await native.renamePaperdoll2Asset({kind:'weapon',id:asset.id,name});if(renamed?.error)throw new Error(renamed.error);
    state.assets[asset.id]={...asset,...renamed.asset,name,kind:'weapon'};renderWeapons();if(state.viewMode==='weapons')renderWeaponWorkspace();notice('武器素材已改名为“'+name+'”');
  });
  bind('weapon-import','click',()=>{if(state.viewMode==='skeleton'||state.viewMode==='weapons')q('weapon-file').click();});
  bind('weapon-file','change',async e=>{
    if(state.viewMode!=='skeleton'&&state.viewMode!=='weapons'){e.target.value='';return;}
    const file=e.target.files?.[0];e.target.value='';if(!file)return;
    if(!/\.svg$/i.test(file.name)||(file.type&&file.type!=='image/svg+xml'))throw new Error('武器资源只接受 .svg / image/svg+xml');
    if(file.size===0||file.size>10*1024*1024)throw new Error('SVG 文件必须大于 0 且不超过 10 MB');
    if(!native?.savePaperdoll2Asset||!native?.loadPaperdoll2Asset)throw new Error('当前环境不支持纸娃娃系统武器资源保存');
    const svgText=await file.text(),fileName=file.name.replace(/\.svg$/i,'').slice(0,80)||'武器素材';
    const trimMeta=svgImportTrimMeta(svgText);let name=fileName,saved,errorText='';
    const inWorkspace=state.viewMode==='weapons';
    try{
      while(true){
        const promise=modal('导入武器素材',`<p>文件：${esc(file.name)}</p><div class="sf-weapon-import-preview"><img src="${esc(trimMeta.initialUrl)}" alt="${esc(fileName)} 预览"></div><label>素材名称<input name="name" maxlength="80" required value="${esc(name)}"></label>${trimMeta.html}${errorText?`<p class="sf-weapon-import-error">${esc(errorText)}</p>`:''}`,[{value:'save',label:inWorkspace?'保存到武器库':'保存并添加',primary:true},cancel]);
        trimMeta.bindPreview();
        const answer=await promise;
        if(answer.result!=='save')return;
        name=String(answer.values.name||'').trim().slice(0,80);
        if(!name){errorText='请输入武器素材名称';continue;}
        const finalSvg=trimMeta.resolveSvg(answer.values);
        saved=await native.savePaperdoll2Asset({kind:'weapon',name,svg:finalSvg,pivot:{x:.5,y:.5}});
        if(saved?.error){if(saved.error.includes('素材名称已存在')){errorText=saved.error;continue;}throw new Error(saved.error);}
        break;
      }
    }finally{trimMeta.dispose();}
    const assetId=saved.asset?.id;if(!assetId)throw new Error('武器资源保存未返回资源编号');
    const loaded=await native.loadPaperdoll2Asset(assetId,'weapon');if(loaded?.error)throw new Error(loaded.error);
    const asset=state.assets[assetId]={...(saved.asset||{}),...(loaded||{}),svg:loaded.svg,kind:'weapon'};
    state.weaponAssetId=assetId;
    if(inWorkspace){
      state.weaponEditorAssetId=assetId;
      state.weaponEditorDraftPoints=null;
      renderWeapons();renderWeaponWorkspace();
      notice(saved.reused?`武器素材“${asset.name}”已在库中，已自动定位`:`已导入武器素材“${asset.name}”，请在画布中标定握点、刃根与刃尖`);
      return;
    }
    if(saved.reused){
      renderWeapons();
      const answer=await modal('素材已存在',`<p>这份 SVG 已保存为“${esc(asset.name)}”。可以直接复用它。</p>`,[{value:'add',label:'添加到姿势',primary:true},cancel]);
      if(answer.result!=='add'){notice('已保留素材“'+asset.name+'”，没有添加武器实例');return;}
    }
    addWeaponAsset(asset,saved.reused?'已复用素材“'+asset.name+'”并添加到当前姿势':'已导入素材“'+asset.name+'”并添加到当前姿势');
  });
  bind('weapon-name','change',e=>{const item=selectedWeapon();if(!item)return;const name=e.target.value.trim().slice(0,80);if(!name){e.target.value=item.name;return;}history();item.name=name;edited();});
  bind('weapon-asset','change',e=>{const item=selectedWeapon(),asset=state.assets[e.target.value];if(!item||!asset||(asset.kind||'weapon')!=='weapon')return;history();item.assetId=asset.id;state.weaponAssetId=item.assetId;if(asset.pivot)item.pivot=C.copy(asset.pivot);edited();});
  bind('weapon-transform','click',()=>{if(state.weaponTransformMode){commitWeaponTransform();notice('已应用武器变换');}else if(enterWeaponTransform())notice('已进入武器自由变换模式 · 可拖动边角、旋转点和枢轴');});
  bind('weapon-binding','change',e=>{const item=selectedWeapon();if(!item)return;history();const pose=current(),worldValue=C.attachmentWorldTransform(pose,item),mode=e.target.value==='bone'?'bone':'free';item.binding=mode==='bone'?{mode:'bone',socketId:q('weapon-socket').value||'rw',pinToSocket:true}:{mode:'free',socketId:null};if(mode!=='bone'&&item.depthLayer==='follow_socket')item.depthLayer='in_front_of_body';item.transform=C.attachmentLocalFromWorld(pose,item,worldValue);edited();if(mode==='bone')flashSocket(item.binding.socketId);else clearSocketFlash();});
  bind('weapon-pin-socket','change',e=>{const item=selectedWeapon();if(!item||item.binding.mode!=='bone')return;history();if(e.target.checked){item.binding.pinToSocket=true;item.transform=C.normalizeAttachmentTransform({...item.transform,x:0,y:0});edited();flashSocket(item.binding.socketId);notice('锚点已贴紧'+socketLabel(item.binding.socketId)+'（偏移锁定为 0，拖武器主体可绕挂点旋转）');}else{delete item.binding.pinToSocket;edited();notice('已解锁挂点偏移，可自由调整相对 X/Y 位置');}});
  bind('weapon-depth-layer','change',e=>{const item=selectedWeapon();if(!item)return;const layer=e.target.value;if(!(C.ATTACHMENT_DEPTH_LAYERS||[]).includes(layer))return;if(layer==='follow_socket'&&item.binding.mode!=='bone'){notice('请先将绑定方式设为“跟随骨骼”再使用跟随绑点深度',true);renderWeapons();return;}history();item.depthLayer=layer;edited();});
  bind('weapon-socket','change',e=>{const item=selectedWeapon();if(!item||item.binding.mode!=='bone')return;history();const pose=current(),worldValue=C.attachmentWorldTransform(pose,item);item.binding.socketId=(C.attachmentSocketIds||[]).includes(e.target.value)?e.target.value:'rw';item.transform=C.attachmentLocalFromWorld(pose,item,worldValue);edited();flashSocket(item.binding.socketId);});
  for(const [id,key] of [['weapon-x','x'],['weapon-y','y'],['weapon-rotation','rotation'],['weapon-scale-x','scaleX'],['weapon-scale-y','scaleY'],['weapon-z','zIndex']])bind(id,'change',e=>{const item=selectedWeapon();if(!item)return;if((key==='x'||key==='y')&&item.binding?.mode==='bone'&&item.binding?.pinToSocket===true)return;const value=Number(e.target.value);if(!Number.isFinite(value))return;history();if(key==='zIndex')item.zIndex=C.clamp(Math.round(value),-1000,1000);else item.transform=C.normalizeAttachmentTransform({...item.transform,[key]:value});edited();});
  for(const [id,key] of [['weapon-pivot-x','x'],['weapon-pivot-y','y']])bind(id,'change',e=>{const item=selectedWeapon();if(!item)return;const value=Number(e.target.value);if(!Number.isFinite(value))return;history();item.pivot={...item.pivot,[key]:C.clamp(value,0,1)};edited();});
  bind('weapon-save-pivot','click',()=>saveAttachmentDefaultPivot('weapon'));
  for(const [id,key] of [['weapon-flip-x','flipX'],['weapon-flip-y','flipY'],['weapon-locked','locked']])bind(id,'change',e=>{const item=selectedWeapon();if(!item)return;history();item[key]=e.target.checked===true;state.weaponTransformMode=item.locked?false:state.weaponTransformMode;edited();});
  bind('weapon-duplicate','click',()=>{const item=selectedWeapon();if(!item)return;history();const copy=C.copy(item);copy.id=uid('weapon');copy.name=(item.name+' 副本').slice(0,80);if(!(copy.binding?.mode==='bone'&&copy.binding?.pinToSocket===true)){copy.transform.x+=18;copy.transform.y+=18;}state.lib.draft.attachments.push(copy);state.weaponId=copy.id;edited();notice('已复制武器实例');});
  function countWeaponAssetReferences(assetId){
    const actions=[...(state.lib.timelineActions||[]).map(a=>a.timeline),state.lib.timeline];
    const snapshots=[state.lib.draft,...(state.poseDraftBeforePreview?[state.poseDraftBeforePreview]:[]),...(state.lib.nodes||[]).filter(n=>n.type==='pose').map(n=>n.snapshot),...actions.flatMap(tl=>tl?.frames||[])];
    return snapshots.reduce((sum,snap)=>sum+(snap?.attachments||[]).filter(att=>attachmentKind(att)==='weapon'&&att.assetId===assetId).length,0);
  }
  async function deleteWeaponAsset(id){
    const asset=state.assets[id];if(!asset||(asset.kind||'weapon')!=='weapon')return;
    const uses=countWeaponAssetReferences(id);
    if(uses>0)return notice(`该武器素材仍被 ${uses} 处姿势或关键帧引用，请先移除对应武器实例并保存后再删除`,true);
    const answer=await modal('删除武器素材',`<p>永久删除武器 SVG 素材“${esc(asset.name||asset.id)}”？此操作会从素材库移除文件，无法通过撤销恢复。</p>`,[{value:'delete',label:'删除素材',primary:true},cancel]);
    if(answer.result!=='delete')return;
    if(!native?.deletePaperdoll2Asset)throw new Error('当前环境不支持删除武器素材');
    const result=await native.deletePaperdoll2Asset(id,'weapon');if(result?.error)throw new Error(result.error);
    delete state.assets[id];
    if(state.weaponAssetId===id)state.weaponAssetId=assetsForKind('weapon')[0]?.id||null;
    renderWeapons();
    if(q('weapon-gallery')&&!q('weapon-gallery').hidden)renderWeaponGallery();
    notice('已删除武器素材“'+(asset.name||id)+'”');
  }
  function renderWeaponGallery(){
    const modalEl=q('weapon-gallery'),grid=q('weapon-gallery-grid');if(!modalEl||modalEl.hidden||!grid)return;
    const rawQuery=q('weapon-gallery-search')?.value.trim()||'',tokens=searchTokens(rawQuery);
    const assets=assetsForKind('weapon').filter(a=>matchesSearchTokens(`${a.name||''} ${a.id||''}`,tokens));
    if(q('weapon-gallery-count'))q('weapon-gallery-count').textContent=`${assets.length} 个素材`;
    grid.replaceChildren();
    if(!assets.length){
      const empty=document.createElement('p');empty.className='sf-empty sf-pose-gallery-empty';
      empty.textContent=rawQuery?'没有匹配的武器素材':'暂无武器素材，点击上方“导入 SVG”添加';
      grid.append(empty);return;
    }
    const cardGrid=document.createElement('div');cardGrid.className='sf-pose-card-grid sf-tl-effect-card-grid';
    for(const asset of assets){
      const uses=countWeaponAssetReferences(asset.id);
      const card=document.createElement('div');card.className='sf-weapon-gallery-card'+(asset.id===state.weaponAssetId?' sf-selected':'');
      const mainBtn=document.createElement('button');mainBtn.type='button';mainBtn.className='sf-pose-card sf-weapon-card-main';mainBtn.dataset.weaponGalleryAdd=asset.id;mainBtn.title=`点击将“${asset.name||asset.id}”添加到当前姿势`;
      const thumb=document.createElement('div');thumb.className='sf-pose-card-thumb sf-tl-effect-card-thumb';
      thumb.append(getCachedTimelineEffectThumbSvg(asset));
      if(!asset.pointsConfigured){
        const badge=document.createElement('span');
        badge.className='sf-asset-unconfigured-badge';
        badge.textContent='待标点';
        badge.title='尚未在「武器素材」中标定握点、刃根与刃尖';
        thumb.append(badge);
      }
      const caption=document.createElement('div');caption.className='sf-pose-card-caption';
      caption.innerHTML=`<span class="sf-pose-card-name">${esc(asset.name||asset.id)}</span>${uses?`<small class="sf-pose-card-path">引用 ${uses} 处</small>`:'<small class="sf-pose-card-path">未引用</small>'}`;
      mainBtn.append(thumb,caption);
      const actions=document.createElement('div');actions.className='sf-weapon-card-actions';
      actions.innerHTML=`<button type="button" data-weapon-gallery-rename="${esc(asset.id)}" title="改名">改名</button><button type="button" class="sf-danger" data-weapon-gallery-delete="${esc(asset.id)}" title="${uses?`被 ${uses} 处引用，需先移除实例`:'从素材库永久删除'}">删除</button>`;
      card.append(mainBtn,actions);
      cardGrid.append(card);
    }
    grid.append(cardGrid);
  }
  function setWeaponGalleryOpen(open,restoreFocus=false){
    const modalEl=q('weapon-gallery'),btn=q('weapon-gallery-open');if(!modalEl)return;
    if(open&&(state.viewMode!=='skeleton'||state.playing||state.blocked))return;
    modalEl.hidden=!open;
    if(btn)btn.setAttribute('aria-expanded',String(open));
    if(open){if(q('weapon-gallery-search'))q('weapon-gallery-search').value='';renderWeaponGallery();requestAnimationFrame(()=>q('weapon-gallery-search')?.focus());}
    else if(restoreFocus&&btn&&!btn.disabled)btn.focus();
  }
  bind('weapon-gallery-open','click',()=>setWeaponGalleryOpen(q('weapon-gallery').hidden));
  bind('weapon-gallery-close','click',()=>setWeaponGalleryOpen(false,true));
  bind('weapon-gallery-search','input',renderWeaponGallery);
  bind('weapon-gallery-import','click',()=>{setWeaponGalleryOpen(false);q('weapon-file').click();});
  q('weapon-gallery')?.addEventListener('click',async e=>{
    if(e.target===q('weapon-gallery')){setWeaponGalleryOpen(false,true);return;}
    const addBtn=e.target.closest('[data-weapon-gallery-add]');
    if(addBtn){const asset=state.assets[addBtn.dataset.weaponGalleryAdd];setWeaponGalleryOpen(false,true);if(asset)addWeaponAsset(asset);return;}
    const renBtn=e.target.closest('[data-weapon-gallery-rename]');
    if(renBtn){q('weapon-library').value=renBtn.dataset.weaponGalleryRename;state.weaponAssetId=renBtn.dataset.weaponGalleryRename;q('weapon-rename-asset').click();return;}
    const delBtn=e.target.closest('[data-weapon-gallery-delete]');
    if(delBtn){await deleteWeaponAsset(delBtn.dataset.weaponGalleryDelete).catch(err=>notice(err.message,true));}
  });
  bind('weapon-delete-asset','click',()=>deleteWeaponAsset(q('weapon-library').value));
  bind('copy-attachments','click',()=>{
    if(state.viewMode!=='skeleton')return;
    const list=C.copy(state.lib.draft.attachments||[]);
    if(!list.length)return notice('当前姿势没有可复制的附件',true);
    state.attachmentClipboard=list;
    renderWeapons();
    notice(`已复制当前姿势的 ${list.length} 个附件（切换到其他姿势后点“粘贴附件”）`);
  });
  bind('paste-attachments','click',()=>{
    if(state.viewMode!=='skeleton'||!state.attachmentClipboard?.length||state.playing||state.blocked)return;
    history();
    const target=state.lib.draft.attachments||(state.lib.draft.attachments=[]);
    const pasted=state.attachmentClipboard.map(src=>{
      const clone=C.copy(src);
      clone.id=uid(attachmentKind(clone)==='effect'?'effect':'weapon');
      return C.normalizeAttachment(clone);
    });
    target.push(...pasted);
    state.weaponId=pasted[pasted.length-1]?.id||state.weaponId;
    edited();
    notice(`已粘贴 ${pasted.length} 个附件到当前姿势`);
  });
  q('weapon-editor')?.addEventListener('click',e=>{
    const quick=e.target.closest('[data-weapon-quick-socket]');
    if(quick){
      const item=selectedWeapon();if(!item||item.locked||state.playing||state.blocked)return;
      const target=quick.dataset.weaponQuickSocket;
      history();
      if(target==='back'){
        item.binding={mode:'bone',socketId:'neck',pinToSocket:false};
        item.depthLayer='behind_body';
        item.transform=C.normalizeAttachmentTransform({...item.transform,x:0,y:18,rotation:35});
        edited();flashSocket('neck');notice('武器已快捷背负到背后（身体后方层级）');
      }else{
        item.binding={mode:'bone',socketId:target,pinToSocket:true};
        item.depthLayer='follow_socket';
        item.transform=C.normalizeAttachmentTransform({...item.transform,x:0,y:0});
        edited();flashSocket(target);notice(`武器已快捷装备到${socketLabel(target)}（自动跟随深度）`);
      }
    }
  });
  bind('weapon-swap-hand','click',()=>{
    const item=selectedWeapon();if(!item||item.locked||state.playing||state.blocked)return;
    history();
    const nextSocket=item.binding?.mode==='bone'&&item.binding?.socketId==='lw'?'rw':'lw';
    const wasPinned=item.binding?.mode==='bone'&&item.binding?.pinToSocket===true;
    item.binding={mode:'bone',socketId:nextSocket,pinToSocket:wasPinned||item.binding?.mode!=='bone'};
    if(item.binding.pinToSocket){item.transform=C.normalizeAttachmentTransform({...item.transform,x:0,y:0});}
    else{item.transform=C.normalizeAttachmentTransform({...item.transform,x:-(item.transform.x||0),rotation:-(item.transform.rotation||0)});}
    item.flipX=!item.flipX;
    if(item.depthLayer==='follow_socket'||!item.depthLayer)item.depthLayer='follow_socket';
    edited();flashSocket(nextSocket);notice(`已换手至${socketLabel(nextSocket)}并自动水平镜像`);
  });
  bind('weapon-delete','click',()=>deleteAttachmentInstance('weapon',selectedWeapon()?.id));
  for(const id of ['facing','angle','length','bend']){
    let fieldHistoryPushed=false;
    if(id==='angle'||id==='length')bind(id,'focus',()=>{fieldHistoryPushed=false;});
    bind(id,'pointerdown',()=>{stop();state.sliderActive=true;fieldHistoryPushed=false;});
    bind(id,'pointerup',()=>{state.sliderActive=false;});
    bind(id,'blur',()=>{state.sliderActive=false;fieldHistoryPushed=false;});
    bind(id,'keydown',e=>{if(e.key.startsWith('Arrow')&&!fieldHistoryPushed){history();fieldHistoryPushed=true;}});
    bind(id,'input',e=>{const v=Number(e.target.value);if(e.target.value===''||!Number.isFinite(v))return;if(!fieldHistoryPushed){history();fieldHistoryPushed=true;}const p=current(),chain=state.bone==='torso'?null:C.chains[C.defs[state.bone].chain];
      if(id==='facing'){const limit=state.lib.editor?.allowFullYaw?180:90;p.yaw=C.clamp(v,-limit,limit);}else if(id==='angle')C.setDisplayAngle(p,state.bone,C.clamp(v,-180,180));else if(id==='length'){if(v<12||v>190)return;if(chain)C.alignChainToView(p,chain);else C.alignTorsoToView(p);C.setDisplayLength(p,state.bone,v);}else if(chain)C.setDisplayAngle(p,chain.lower,C.clamp(v,-179,179));else return;state.timeDirty=true;draw();syncInputs();syncStatus();});
    bind(id,'change',()=>{
      state.sliderActive=false;
      if(!fieldHistoryPushed)history();
      fieldHistoryPushed=false;
      const p=current(),value=Number(q(id).value);
      if(id==='length'&&Number.isFinite(value)){if(state.bone==='torso')C.alignTorsoToView(p);else C.alignChainToView(p,C.chains[C.defs[state.bone].chain]);C.setDisplayLength(p,state.bone,C.clamp(value,12,190));}
      if(id==='length')q(id).value=String(Math.round(C.displayLength(p,state.bone)));
      else if(id==='angle')q(id).value=String(Math.round(C.displayAngle(p,state.bone)));
      edited();
    });
  }
  bind('allow-full-yaw','change',e=>{const enabled=e.target.checked===true;apply([{type:'editor.update',patch:{allowFullYaw:enabled}}],enabled?'已开启 360° 转向（−180° ～ +180°）':'已关闭 360° 转向（默认 −90° ～ +90°）');});
  root.querySelectorAll('[data-yaw]').forEach(button=>button.addEventListener('click',()=>{stop();history();current().yaw=Number(button.dataset.yaw);edited();}));
  bind('flip','click',()=>{if(state.bone==='torso')return;history();const p=current(),chain=C.chains[C.defs[state.bone].chain];C.alignChainToView(p,chain);const end=C.rig(p)[chain.end],bend=C.shortest(0,p[chain.lower]);p[chain.lower]=bend<0?Math.max(.01,-bend):-Math.max(.01,bend);C.solveIK(p,chain,end);edited();});
  bind('handles','change',e=>{state.handles=e.target.checked;draw();});bind('arrow','change',e=>{state.arrow=e.target.checked;draw();});bind('side-colors','change',e=>{state.sideColors=e.target.checked;q('side-legend').hidden=!state.sideColors;renderLayers();draw();notice(state.sideColors?'已开启左右四肢分色与左／右标注（仅骨骼编辑辅助）':'已切回纯黄剪影显示');});
  bind('all-joints','change',e=>{state.alwaysShowJoints=e.target.checked===true;draw();notice(state.alwaysShowJoints?'已开启常显全部关节点':'已切回聚焦单骨骼关节点显示');});
  bind('lock-lengths','change',e=>{state.lockBoneLengths=e.target.checked===true;syncInputs();syncNodeFocus();draw();notice(state.lockBoneLengths?'已锁定全身骨骼长度（已隐藏长度拉伸方点）':'已解锁骨骼长度编辑');});
  bind('mirror-pose','click',()=>{
    if(state.playing||state.blocked)return;
    stop();
    clearSocketFlash();
    history();
    const mirrored=C.mirrorSnapshot({pose:state.lib.draft.pose,visibility:state.lib.draft.visibility,attachments:state.lib.draft.attachments});
    state.lib.draft.pose=mirrored.pose;
    state.lib.draft.visibility=mirrored.visibility;
    state.lib.draft.attachments=mirrored.attachments;
    const prevPinLeft=state.pinLeftFoot;
    state.pinLeftFoot=state.pinRightFoot;
    state.pinRightFoot=prevPinLeft;
    if(C.MIRROR_BONE_MAP?.[state.bone])state.bone=C.MIRROR_BONE_MAP[state.bone];
    if(state.nodeFocus?.type==='bone'&&C.MIRROR_BONE_MAP?.[state.nodeFocus.id])state.nodeFocus={type:'bone',id:C.MIRROR_BONE_MAP[state.nodeFocus.id]};
    state.weaponTransformSnapshot=null;
    state.effectGradientDrawMode=false;
    edited();
    notice('已左右镜像当前骨骼、武器层与特效层');
  });
  bind('fk-mode','click',()=>{state.fkMode=!state.fkMode;syncInputs();syncNodeFocus();draw();notice(state.fkMode?'已开启纯 FK 旋转：拖动肘／膝将刚性转动整条四肢与绑定武器':'已切回 IK / 固定末端模式');});
  bind('pin-left-foot','click',()=>{state.pinLeftFoot=!state.pinLeftFoot;syncInputs();syncNodeFocus();draw();notice(state.pinLeftFoot?'已钉住左脚：拖动腰胯时左腿将自动 IK 保持踩地':'已取消左脚固定');});
  bind('pin-right-foot','click',()=>{state.pinRightFoot=!state.pinRightFoot;syncInputs();syncNodeFocus();draw();notice(state.pinRightFoot?'已钉住右脚：拖动腰胯时右腿将自动 IK 保持踩地':'已取消右脚固定');});
  bind('reset-bone-len','click',()=>{if(state.playing||state.blocked)return;history();const p=current(),lenKey=state.bone==='torso'?'torsoLen':state.bone+'Len';if(Number.isFinite(C.base[lenKey]))p[lenKey]=C.base[lenKey];edited();notice(`已将${C.labels[state.bone]||state.bone}恢复为标准长度`);});
  bind('reset-all-lens','click',()=>{if(state.playing||state.blocked)return;history();const p=current();p.torsoLen=C.base.torsoLen;for(const bone of C.boneKeys)p[bone+'Len']=C.base[bone+'Len'];edited();notice('已将全身骨骼恢复为标准比例');});
  bind('reset-root','click',()=>{if(state.playing||state.blocked)return;history();const p=current();p.x=C.base.x;p.y=C.base.y;edited();notice('已将人物根节点归零 (0, 0)');});
  bind('zoom-out','click',()=>zoomTo(zoomSteps.findLast(value=>value<state.lib.editor.zoomPercent)??25));
  bind('zoom-in','click',()=>zoomTo(zoomSteps.find(value=>value>state.lib.editor.zoomPercent)??400));
  bind('zoom-reset','click',()=>zoomTo(100,undefined,true));bind('fit','click',()=>zoomTo(100,undefined,true));
  bind('ground-lock','click',()=>{const locked=state.lib.editor.groundMode!=='locked';apply([{type:'editor.update',patch:{groundMode:locked?'locked':'auto'}}],locked?'已锁定当前地面，可观察脚部离地高度':'参考线已切回自动贴齐最低脚底');});
  bind('reference','change',e=>apply([{type:'editor.update',patch:{showReference:e.target.checked}}],e.target.checked?'已显示参考：'+C.referenceSnapshot(state.lib).name+' · 与当前人物使用同一地面和比例':'已隐藏参考'));
  bind('reference-source','change',e=>{const source=e.target.value,poses=state.lib.nodes.filter(n=>n.type==='pose'),id=state.lib.editor.referencePoseId||state.lib.draft.sourceId||poses[0]?.id;
    if(source==='pose'&&!id){render();notice('请先将姿势保存到姿势库，再选择姿势参考');return;}
    const patch={referenceSource:source,showReference:true};if(source==='pose')patch.referencePoseId=id;
    apply([{type:'editor.update',patch}],source==='pose'?'已显示姿势参考：'+C.pathName(state.lib,id)+' · 保留原动作和朝向，脚底对齐地面':'已显示默认参考，随当前人物转向');
  });
  bind('reference-pose','change',e=>apply([{type:'editor.update',patch:{referenceSource:'pose',referencePoseId:e.target.value,showReference:true}}],'已显示姿势参考：'+C.pathName(state.lib,e.target.value)+' · 当前编辑姿势保持不变'));
  bind('reference-pose-toggle','click',()=>setFramePosePickerOpen(q('frame-pose-picker').hidden||framePosePickerMode!=='reference',false,'reference'));
  bind('curve','pointerdown',()=>{stop();history();});bind('curve','keydown',e=>{if(e.key.startsWith('Arrow'))history();});
  bind('curve','input',e=>{C.setCurve(current(),state.bone,C.clamp(Number(e.target.value)/100,-.3,.3));state.timeDirty=true;draw();syncInputs();syncStatus();});bind('curve','change',edited);
  bind('curve-natural','click',()=>{history();C.setCurve(current(),state.bone,state.bone[0]==='l' ? .04 : -.04);edited();});
  bind('curve-straight','click',()=>{history();C.setCurve(current(),state.bone,0);edited();});
  bind('record','click',()=>{history();record();changed('已记录关键帧 · '+Math.round(timelineU()/C.TIMELINE_BASIS*100)+'%');});
  function toggleAttackPoint(type,region=null){
    if(state.playing||state.blocked)return;
    const tl=state.lib.timeline,frame=exactFrameAt();
    if(!frame)return notice('请先选中已有关键帧，再设置攻击点',true);
    const existing=attackPointMarkerForFrame(frame);
    const selected=existing&&C.attackPointType(existing)===type&&(type==='ranged'||C.attackPointRegion(existing)===region);
    if(existing&&!selected)return;
    if(selected&&timelineEffects().some(clip=>clip.condition?.outcome!=='always'&&clip.condition?.markerId===existing.id))return notice('此攻击点被结果特效引用，请先改绑或设为始终播放',true);
    if(!attackPointEnabled()&&!existing)return;
    if(!existing&&!availableImpactMarkerForFrame(frame)&&tl.markers.length>=C.TIMELINE_LIMITS.maxMarkers)return notice('时间标记数量已达上限',true);
    history();C.ensureTimelineFrameIds(tl);
    if(selected){
      if(existing.payload?.pointOnly===true)tl.markers=tl.markers.filter(marker=>marker.id!==existing.id);
      else{const payload={...existing.payload};if(payload.attackPointOriginalFree===true){existing.u=payload.attackPointOriginalU;delete existing.frameId;}delete payload.point;delete payload.attackType;delete payload.hitRegion;delete payload.attackPointOriginalFree;delete payload.attackPointOriginalU;existing.payload=payload;tl.markers.sort((a,b)=>a.u-b.u);}
      changed('已删除当前关键帧的攻击点');return;
    }
    const point={space:'actor_local',x:.3,y:-.55},marker=availableImpactMarkerForFrame(frame);
    const hitRegion=type==='melee'?(region||C.DEFAULT_HIT_REGION):undefined;
    if(marker){const wasFree=!marker.frameId,originalU=marker.u;marker.frameId=frame.id;marker.u=frame.u;marker.payload={...marker.payload,point,attackType:type,...(hitRegion?{hitRegion}:{}),...(wasFree?{attackPointOriginalFree:true,attackPointOriginalU:originalU}:{})};}
    else{tl.markers.push({id:uid('marker'),name:'攻击点',kind:'impact',u:frame.u,frameId:frame.id,socket:null,payload:{point,attackType:type,...(hitRegion?{hitRegion}:{}),pointOnly:true}});tl.markers.sort((a,b)=>a.u-b.u);}
    changed(`已在当前关键帧增加${type==='ranged'?'远程':`近战·${C.HIT_REGION_LABELS[hitRegion]}`}攻击点，可拖动紫色菱形调整`);
  }
  bind('attack-point-melee-head','click',()=>toggleAttackPoint('melee','head'));
  bind('attack-point-melee-torso','click',()=>toggleAttackPoint('melee','torso'));
  bind('attack-point-melee-lower','click',()=>toggleAttackPoint('melee','lower'));
  bind('attack-point-ranged','click',()=>toggleAttackPoint('ranged'));
  bind('frame-pose-picker-toggle','click',()=>setFramePosePickerOpen(q('frame-pose-picker').hidden||framePosePickerMode!=='keyframe',false,'keyframe'));
  bind('frame-pose-close','click',()=>setFramePosePickerOpen(false,true));
  bind('frame-pose-search','input',renderFramePoseTree);
  q('frame-pose-picker').addEventListener('click',e=>{
    if(e.target===q('frame-pose-picker')){setFramePosePickerOpen(false,true);return;}
    const folderBtn=e.target.closest('[data-frame-pose-folder]');
    if(folderBtn){
      framePoseFolderId=folderBtn.dataset.framePoseFolder||null;
      q('frame-pose-search').value='';
      renderFramePoseTree();
      return;
    }
    const choice=e.target.closest('[data-frame-pose-select]');if(!choice)return;
    if(framePosePickerMode==='reference'){
      const poseId=choice.dataset.framePoseSelect;
      if(!poseId||!poseNodeFor(poseId)||state.viewMode!=='skeleton'||state.blocked){setFramePosePickerOpen(false);return;}
      const select=q('reference-pose');select.value=poseId;setFramePosePickerOpen(false,true);select.dispatchEvent(new Event('change',{bubbles:true}));
      return;
    }
    if(q('frame-pose-picker-toggle').disabled||state.playing||!exactFrameAt()){setFramePosePickerOpen(false);return;}
    const select=q('frame-pose');select.value=choice.dataset.framePoseSelect;setFramePosePickerOpen(false,true);select.dispatchEvent(new Event('change',{bubbles:true}));
  });
  q('frame-pose-picker').addEventListener('keydown',e=>{
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();setFramePosePickerOpen(false,true);return;}
    if(!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;
    if(document.activeElement===q('frame-pose-search'))return;
    const items=[...q('frame-pose-tree').querySelectorAll('[data-frame-pose-folder],[data-frame-pose-select]')],index=items.indexOf(document.activeElement);
    if(!items.length)return;e.preventDefault();
    const next=e.key==='Home'?0:e.key==='End'?items.length-1:(e.key==='ArrowDown'||e.key==='ArrowRight')?Math.min(index+1,items.length-1):Math.max(index-1,0);items[next].focus();
  });
  q('frame-pose-search').addEventListener('keydown',e=>{if(e.key==='Enter'){const first=q('frame-pose-tree').querySelector('[data-frame-pose-select]')||q('frame-pose-tree').querySelector('[data-frame-pose-folder]');if(first){e.preventDefault();first.click();}}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!q('frame-pose-picker').hidden&&!q('dialog').open){e.preventDefault();e.stopPropagation();setFramePosePickerOpen(false,true);}});
  bind('frame-pose','change',e=>{
    const frame=exactFrameAt();if(!frame)return;
    history();
    const poseId=e.target.value||null,node=poseNodeFor(poseId),source=node?.snapshot||C.snapshot(current(),state.lib.draft.visibility,currentAttachments());
    Object.assign(frame,{...C.copy(source),poseId:node?.id||null});
    Object.assign(state.lib.draft,C.copy({pose:frame.pose,visibility:frame.visibility,attachments:frame.attachments}));
    state.sampledAttachmentTransforms=null;clearFramePosePreview();state.timeDirty=false;
    changed(node?'已引用“'+node.name+'”，源姿势保存后会同步骨骼、武器与特效':'已将当前草稿姿势应用到当前关键帧');
  });
  bind('record-frame-position','click',()=>{history();const frame=ensureFrameAt(),position={progress:C.clamp(Number(q('frame-progress').value)||0,-10,10),lateral:C.clamp(Number(q('frame-lateral').value)||0,-10,10),vertical:C.clamp(Number(q('frame-vertical').value)||0,-10,10)};frame.position=position;changed('已记录当前关键帧位置点 · '+Math.round(frame.u/state.lib.timeline.timeBasis*100)+'%');});
  bind('time','input',e=>seekMs(Number(e.target.value)));q('frames').addEventListener('click',e=>{const b=e.target.closest('[data-frame]');if(b)seekU(Number(b.dataset.frame));});
  async function promptMoveKeyframeTime(old){
    const locked=state.lib.timeline.frames.find(frame=>frame.u===old)?.systemKey;
    if(locked)return notice('受击系统帧时间固定，只能修改姿势',true);
    if(old===0)return notice('起始关键帧固定在 0%',true);
    const tl=state.lib.timeline,oldPercent=Math.round(old/C.TIMELINE_BASIS*1000)/10,oldMs=Math.round(old/C.TIMELINE_BASIS*tl.duration);
    const answer=await modal('调整关键帧位置',`<label>时间百分比（0 ～ 100%）<input name="percent" type="number" min="0" max="100" step="0.1" value="${oldPercent}" required></label><p class="sf-hint">当前对应约 ${oldMs} ms（总时长 ${tl.duration} ms）</p>`,[{value:'move',label:'确定',primary:true},cancel]);
    if(answer.result!=='move')return;
    const percent=C.clamp(Number(answer.values.percent),0,100),u=Math.round(percent/100*C.TIMELINE_BASIS);
    if(tl.frames.some(f=>f.u===u&&f.u!==old)){notice('该百分比已有关键帧，请选择其他位置',true);return;}
    const frame=tl.frames.find(f=>f.u===old);if(!frame)return;
    if(u>latestBoundEffectStartForFrame(frame))return notice('此帧攻击点关联的结果特效开始得更早；请先移动或改绑特效',true);
    history();C.ensureTimelineFrameIds(tl);state.lib.timeline=C.moveTimelineFrame(tl,frame.id,u);
    const moved=state.lib.timeline.frames.find(item=>item.id===frame.id);
    state.time=moved.u/C.TIMELINE_BASIS*tl.duration;
    changed('关键帧已移动到 '+Math.round(moved.u/tl.timeBasis*1000)/10+'%');
  }
  q('frames').addEventListener('dblclick',e=>{const b=e.target.closest('[data-frame]');if(b)promptMoveKeyframeTime(Number(b.dataset.frame));});
  q('timeline-track').addEventListener('dblclick',e=>{if(state.playing||state.blocked)return;const marker=e.target.closest('[data-timeline-frame]');if(marker)promptMoveKeyframeTime(Number(marker.dataset.timelineFrame));});
  q('timeline-context-menu').addEventListener('click',e=>{const action=e.target.closest('[data-context-action]')?.dataset.contextAction,context=timelineContext;if(!action||!context)return;hideTimelineContextMenu();if(action.startsWith('effect-')){state.timelineEffectId=context.clipId;seekU(context.u);if(action==='effect-create')recordTimelineEffectFrame();else if(action==='effect-delete')removeTimelineEffectFrame();return;}if(action==='seek')seekU(context.u);else if(action==='delete')deleteFrameAt(context.u);else if(action==='create')createFrameAt(context.u);});
  q('timeline-track').addEventListener('contextmenu',e=>{if(state.playing||state.blocked)return;if(e.target.closest('.sf-peak-input'))return;e.preventDefault();const marker=e.target.closest('[data-timeline-frame]'),nearby=marker?null:timelineFrameFromPointer(e),frame=marker?state.lib.timeline.frames.find(item=>item.u===Number(marker.dataset.timelineFrame)):nearby;if(frame){const u=frame.u;seekU(u);showTimelineContextMenu(e,{kind:'frame',u});return;}const u=timelineUFromPointer(e);if(exactFrameAt(u)){seekU(u);showTimelineContextMenu(e,{kind:'frame',u});}else showTimelineContextMenu(e,{kind:'empty',u});});
  document.addEventListener('pointerdown',e=>{if(!e.target?.closest?.('#sf-timeline-context-menu'))hideTimelineContextMenu();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hideTimelineContextMenu();});
  function selectTimelineFrameWithModifiers(frame,event){
    const tl=state.lib.timeline;C.ensureTimelineFrameIds(tl);
    const frames=tl.frames;
    if(event?.shiftKey){
      const anchorFrame=exactFrameAt()||frames.find(f=>state.selectedFrameIds.has(f.id))||frame;
      const i0=frames.indexOf(anchorFrame),i1=frames.indexOf(frame);
      if(i0>=0&&i1>=0){
        const lo=Math.min(i0,i1),hi=Math.max(i0,i1);
        for(let i=lo;i<=hi;i++)state.selectedFrameIds.add(frames[i].id);
      }
      renderFrames();
      notice(`已选中 ${state.selectedFrameIds.size} 个关键帧（拖动其中任意帧可成组平移）`);
      return true;
    }
    if(event?.metaKey||event?.ctrlKey){
      if(!state.selectedFrameIds.size){const cur=exactFrameAt();if(cur)state.selectedFrameIds.add(cur.id);}
      if(state.selectedFrameIds.has(frame.id)){if(state.selectedFrameIds.size>1)state.selectedFrameIds.delete(frame.id);}
      else state.selectedFrameIds.add(frame.id);
      renderFrames();
      notice(`已选中 ${state.selectedFrameIds.size} 个关键帧（拖动其中任意帧可成组平移）`);
      return true;
    }
    state.selectedFrameIds.clear();
    if(frame?.id)state.selectedFrameIds.add(frame.id);
    return false;
  }
  function computeGroupDragBounds(tl,movableIdSet){
    const frames=tl.frames;
    let minDelta=-Infinity,maxDelta=Infinity;
    for(let i=0;i<frames.length;i++){
      const f=frames[i];
      if(!movableIdSet.has(f.id))continue;
      minDelta=Math.max(minDelta,1-f.u);
      maxDelta=Math.min(maxDelta,Math.min(tl.timeBasis,latestBoundEffectStartForFrame(f))-f.u);
      let leftIdx=-1,kLeft=0;
      for(let j=i-1;j>=0;j--){if(movableIdSet.has(frames[j].id))kLeft++;else{leftIdx=j;break;}}
      if(leftIdx>=0)minDelta=Math.max(minDelta,(frames[leftIdx].u+kLeft+1)-f.u);
      let rightIdx=-1,kRight=0;
      for(let j=i+1;j<frames.length;j++){if(movableIdSet.has(frames[j].id))kRight++;else{rightIdx=j;break;}}
      if(rightIdx>=0)maxDelta=Math.min(maxDelta,(frames[rightIdx].u-kRight-1)-f.u);
    }
    if(!Number.isFinite(minDelta))minDelta=0;
    if(!Number.isFinite(maxDelta))maxDelta=0;
    if(minDelta>maxDelta){minDelta=0;maxDelta=0;}
    return {minDelta,maxDelta};
  }
  q('timeline-track').addEventListener('pointerdown',e=>{
    const cursor=e.target.closest('.sf-timeline-cursor-head');
    if(cursor&&!state.playing&&!state.blocked){
      e.preventDefault();state.timelineCursorDrag={pointerId:e.pointerId,startX:e.clientX,startTime:state.time};setTimelineTimeFromPointer(e);
      try{q('timeline-track').setPointerCapture(e.pointerId);}catch(_){}
      return;
    }
    const marker=e.target.closest('[data-timeline-frame]');
    if(marker&&!state.playing&&!state.blocked){
      C.ensureTimelineFrameIds(state.lib.timeline);
      const u=Number(marker.dataset.timelineFrame),frame=state.lib.timeline.frames.find(item=>item.u===u);
      if(!frame)return;
      if(e.shiftKey||e.metaKey||e.ctrlKey){
        e.preventDefault();
        state.timelineFrameClickSuppressed=true;setTimeout(()=>{state.timelineFrameClickSuppressed=false;},0);
        selectTimelineFrameWithModifiers(frame,e);
        return;
      }
      if(frame.systemKey){state.selectedFrameIds.clear();seekU(frame.u);return;}
      const isGroupDrag=state.selectedFrameIds.size>1&&state.selectedFrameIds.has(frame.id);
      const movableIds=isGroupDrag?state.lib.timeline.frames.filter(f=>state.selectedFrameIds.has(f.id)&&f.u>0&&!f.systemKey).map(f=>f.id):[];
      const groupMode=movableIds.length>1;
      const bounds=groupMode?computeGroupDragBounds(state.lib.timeline,new Set(movableIds)):null;
      e.preventDefault();state.timelineFrameDrag={pointerId:e.pointerId,marker,frame,frameId:frame.id||null,startX:e.clientX,startY:e.clientY,startTime:state.time,moved:false,originalTimeline:null,groupMode,movableIds,groupBounds:bounds,lastDeltaU:0};marker.setAttribute('aria-grabbed','true');
      try{q('timeline-track').setPointerCapture(e.pointerId);}catch(_){}
      return;
    }
    const input=e.target.closest('[data-peak-from]');if(input)history();
  });
  q('timeline-track').addEventListener('pointermove',e=>{
    const cursorDrag=state.timelineCursorDrag;
    if(cursorDrag&&e.pointerId===cursorDrag.pointerId){setTimelineTimeFromPointer(e);e.preventDefault();return;}
    const drag=state.timelineFrameDrag;if(!drag||e.pointerId!==drag.pointerId)return;
    const distance=Math.hypot(e.clientX-drag.startX,e.clientY-drag.startY);
    if(!drag.moved&&distance<3)return;
    const tl=state.lib.timeline,segments=q('timeline-track').querySelector('.sf-timeline-segments'),rect=segments?.getBoundingClientRect();
    if(!rect?.width)return;
    if(drag.groupMode){
      const rawDelta=Math.round((e.clientX-drag.startX)/rect.width*tl.timeBasis);
      const deltaU=C.clamp(rawDelta,drag.groupBounds.minDelta,drag.groupBounds.maxDelta);
      if(deltaU===drag.lastDeltaU)return;
      if(!drag.moved){history();drag.originalTimeline=C.copy(tl);drag.moved=true;clearFramePosePreview();}
      let nextTl=C.copy(drag.originalTimeline);
      const origById=new Map(nextTl.frames.map(f=>[f.id,f.u]));
      const ordered=[...drag.movableIds].sort((a,b)=>deltaU>0?(origById.get(b)-origById.get(a)):(origById.get(a)-origById.get(b)));
      for(const fid of ordered){
        const baseU=origById.get(fid);
        if(Number.isFinite(baseU))nextTl=C.moveTimelineFrame(nextTl,fid,baseU+deltaU);
      }
      drag.lastDeltaU=deltaU;
      state.lib.timeline=nextTl;
      const anchorFrame=nextTl.frames.find(f=>f.id===drag.frameId)||nextTl.frames[0];
      invalidateTimelineSample();state.time=anchorFrame.u/nextTl.timeBasis*nextTl.duration;applySampledPose(sampleTimeline(state.time));state.timeDirty=false;
      renderFrames();syncInputs();syncStatus();drawTimelinePreview();e.preventDefault();return;
    }
    const frames=tl.frames,currentFrame=drag.frameId?frames.find(item=>item.id===drag.frameId):drag.frame,index=frames.indexOf(currentFrame);
    if(index<0)return;
    let next=Math.round(C.clamp((e.clientX-rect.left)/rect.width,0,1)*tl.timeBasis);
    // The first keyframe is the clip start. Other frames stay between their neighbors.
    if(index===0)next=0;
    else next=C.clamp(next,frames[index-1].u+1,index<frames.length-1?frames[index+1].u-1:tl.timeBasis);
    next=Math.min(next,latestBoundEffectStartForFrame(currentFrame));
    if(next===currentFrame.u)return;
    if(!drag.moved){history();drag.originalTimeline=C.copy(tl);C.ensureTimelineFrameIds(tl);drag.frameId=currentFrame.id;drag.moved=true;clearFramePosePreview();}
    state.lib.timeline=C.moveTimelineFrame(tl,drag.frameId,next);
    invalidateTimelineSample();state.time=next/tl.timeBasis*tl.duration;applySampledPose(sampleTimeline(state.time));state.timeDirty=false;
    const percent=next/tl.timeBasis*100,marker=drag.marker;marker.dataset.timelineFrame=String(next);marker.style.left=`${Math.max(1.4,Math.min(98.6,percent))}%`;marker.setAttribute('aria-label','定位到 '+Math.round(percent)+'% 关键帧');marker.title='按住拖动调整到 '+Math.round(percent)+'% 关键帧';
    q('timeline-track').querySelectorAll('[data-timeline-frame]').forEach(item=>{const active=item===marker;item.classList.toggle('sf-active',active);item.setAttribute('aria-pressed',String(active));});
    setTimelineCursor(next);
    syncInputs();syncStatus();drawTimelinePreview();e.preventDefault();
  });
  q('timeline-track').addEventListener('input',e=>{const input=e.target.closest('[data-peak-from]');if(!input)return;const frame=state.lib.timeline.frames.find(f=>f.u===Number(input.dataset.peakFrom));if(!frame)return;frame.transition={...C.normalizeTransition(frame.transition),type:'peak',peak:C.clamp(Number(input.value)/100,.05,.95)};state.generation++;schedule();syncInputs();syncStatus();});
  q('timeline-track').addEventListener('pointerup',e=>{
    const cursorDrag=state.timelineCursorDrag;
    if(cursorDrag&&e.pointerId===cursorDrag.pointerId){
      try{q('timeline-track').releasePointerCapture(e.pointerId);}catch(_){}
      state.timelineCursorDrag=null;
      if(Math.round(state.time)!==Math.round(cursorDrag.startTime)){render();notice('已定位到 '+Math.round(state.time)+' ms');}
      return;
    }
    const drag=state.timelineFrameDrag;
    if(drag&&e.pointerId===drag.pointerId){
      try{q('timeline-track').releasePointerCapture(e.pointerId);}catch(_){}
      drag.marker.removeAttribute('aria-grabbed');state.timelineFrameDrag=null;state.timelineFrameClickSuppressed=true;setTimeout(()=>{state.timelineFrameClickSuppressed=false;},0);
      const frame=drag.moved?state.lib.timeline.frames.find(item=>item.id===drag.frameId):drag.frame;
      if(drag.moved)changed(drag.groupMode?`已成组移动 ${drag.movableIds.length} 个关键帧`:'关键帧已移动到 '+Math.round(frame.u/state.lib.timeline.timeBasis*100)+'%');
      else{state.selectedFrameIds.clear();if(frame?.id)state.selectedFrameIds.add(frame.id);seekU(frame.u);}
      return;
    }
    renderFrames();
  });
  q('timeline-track').addEventListener('pointercancel',e=>{const cursorDrag=state.timelineCursorDrag;if(cursorDrag&&e.pointerId===cursorDrag.pointerId){try{q('timeline-track').releasePointerCapture(e.pointerId);}catch(_){}state.timelineCursorDrag=null;setTimelineTimeFromPointer({clientX:cursorDrag.startX});return;}const drag=state.timelineFrameDrag;if(!drag||e.pointerId!==drag.pointerId)return;try{q('timeline-track').releasePointerCapture(e.pointerId);}catch(_){}drag.marker.removeAttribute('aria-grabbed');state.timelineFrameDrag=null;if(drag.moved&&drag.originalTimeline){state.lib.timeline=C.upgradeTimeline(drag.originalTimeline);state.time=drag.startTime;invalidateTimelineSample();applySampledPose(sampleTimeline(state.time));render();}else renderFrames();});
  q('timeline-track').addEventListener('click',e=>{const marker=e.target.closest('[data-timeline-frame]');if(marker){if(state.timelineFrameClickSuppressed){state.timelineFrameClickSuppressed=false;return;}const u=Number(marker.dataset.timelineFrame),frame=state.lib.timeline.frames.find(f=>f.u===u);if(frame&&selectTimelineFrameWithModifiers(frame,e))return;seekU(u);return;}const segment=e.target.closest('.sf-timeline-segment');if(!segment||e.target.closest('input'))return;});
  q('transition').addEventListener('change',e=>{const segment=segmentAt();if(!segment.hasNext)return;history();const currentTransition=C.normalizeTransition(segment.a.transition);segment.a.transition={...currentTransition,type:e.target.value};changed('已调整当前段过渡方式');});
  let transitionStrengthHistoryPushed=false;
  bind('transition-strength','pointerdown',()=>{transitionStrengthHistoryPushed=false;});
  bind('transition-strength','input',e=>{
    const segment=segmentAt();if(!segment.hasNext)return;
    if(!transitionStrengthHistoryPushed){history();transitionStrengthHistoryPushed=true;}
    const nextStrength=C.clamp(Number(e.target.value)/100,0,1);
    segment.a.transition={...C.normalizeTransition(segment.a.transition),strength:nextStrength};
    if(q('transition-strength-val'))q('transition-strength-val').textContent=Math.round(nextStrength*100)+'%';
    renderTransitionCurve(segment.a.transition);
    state.generation++;invalidateTimelineSample();schedule();syncStatus();
  });
  bind('transition-strength','change',()=>{transitionStrengthHistoryPushed=false;if(segmentAt().hasNext)changed('已调整当前段缓动强度');});
  q('motion-mode').addEventListener('change',e=>{history();state.lib.timeline.rootMotion.mode=e.target.value;changed('已调整根部位移模式');});
  bind('record-motion','click',()=>{history();const tl=state.lib.timeline,u=Math.round(timelineU()),point={u,progress:C.clamp(Number(q('motion-progress').value)||0,-10,10),lateral:C.clamp(Number(q('motion-lateral').value)||0,-10,10),vertical:C.clamp(Number(q('motion-vertical').value)||0,-10,10),transition:C.normalizeTransition()};const old=tl.rootMotion.points.find(item=>item.u===u);if(old)Object.assign(old,point);else tl.rootMotion.points.push(point);tl.rootMotion.points.sort((a,b)=>a.u-b.u);changed('已记录根部位移点 · '+Math.round(u/tl.timeBasis*100)+'%');});
  bind('add-marker','click',()=>{
    const tl=state.lib.timeline,u=Math.round(timelineU()),name=q('marker-name').value.trim()||'时间标记',kind=q('marker-kind').value;
    const action=activeTimelineAction();
    if(kind==='impact'&&action?.category==='active'&&['startup','recovery'].includes(activeRoleValue(action))){
      return notice('起手与收招片段不能添加攻击点标记',true);
    }
    if((tl.markers||[]).length>=(C.TIMELINE_LIMITS?.maxMarkers||500)){
      return notice('当前动作标记数量已达上限',true);
    }
    history();tl.markers.push({id:uid('marker'),name,kind,u,socket:null,payload:{}});tl.markers.sort((a,b)=>a.u-b.u);changed('已添加标记“'+name+'”');
  });
  q('marker-list').addEventListener('click',e=>{const del=e.target.closest('[data-delete-marker]');if(del){if(timelineEffects().some(clip=>clip.condition?.outcome!=='always'&&clip.condition?.markerId===del.dataset.deleteMarker))return notice('此攻击点被结果特效引用，请先改绑或设为始终播放',true);history();state.lib.timeline.markers=state.lib.timeline.markers.filter(marker=>marker.id!==del.dataset.deleteMarker);changed('时间标记已删除');return;}const button=e.target.closest('[data-marker-u]');if(button)seekU(Number(button.dataset.markerU));});
  bind('action-picker-toggle','click',()=>setActionPickerOpen(!state.actionSidebarOpen));
  bind('action-sidebar-collapse','click',()=>setActionPickerOpen(!state.actionSidebarOpen));
  if(q('action-role-filters'))q('action-role-filters').addEventListener('click',e=>{
    const btn=e.target.closest('[data-action-filter]');if(!btn)return;
    state.actionFilter=btn.dataset.actionFilter||'all';
    renderActionTree();
  });
  async function reloadLibraryFromDisk(){
    if(!native?.loadPaperdoll2){notice('当前环境不支持从磁盘刷新存档',true);return false;}
    stop();
    const refreshBtn=q('action-refresh');
    if(refreshBtn)refreshBtn.disabled=true;
    try{
      while(state.persisting)await new Promise(r=>setTimeout(r,20));
      const loaded=await native.loadPaperdoll2();
      if(loaded?.error)throw new Error(loaded.error);
      C.validateLibrary(loaded.library);
      const prevRevision=state.revision;
      const hasUnsaved=state.savedGeneration<state.generation||timelineActionDirty()||poseDirty();
      if(hasUnsaved){
        const detail=loaded.revision!==prevRevision
          ? `磁盘存档已更新至修订 #${loaded.revision}，但当前窗口还有未保存的编辑。是否放弃本地未保存修改并加载最新存档？`
          : `当前动作或姿势还有尚未点击“保存”的草稿修改。刷新将从磁盘重新载入上次保存的版本并清空撤销历史，是否继续？`;
        const answer=await modal('发现本地未保存修改',`<p>${detail}</p>`,[{value:'reload',label:'放弃草稿并刷新',primary:true},cancel]);
        if(answer.result!=='reload')return false;
      }
      const prevActionId=state.timelineActionId,prevTime=state.time,prevScrollTop=q('action-tree')?.scrollTop||0;
      state.lib=loaded.library;
      state.revision=loaded.revision;
      state.blocked=false;
      const keptAction=state.lib.timelineActions?.find(item=>item.id===prevActionId);
      if(keptAction){
        state.timelineActionId=keptAction.id;
        state.lib.activeTimelineId=keptAction.id;
        state.lib.timeline=C.upgradeTimeline(keptAction.timeline);
      }else{
        state.timelineActionId=state.lib.activeTimelineId;
      }
      state.poseDraftBeforePreview=state.viewMode==='timeline'?C.copy(state.lib.draft):null;
      state.undo=[];state.redo=[];
      state.selected=state.lib.draft.sourceId;
      state.timeDirty=false;
      state.keyframeEditSession=null;
      state.sampledAttachmentTransforms=null;
      poseThumbCache.clear();
      invalidateTimelineSample();
      await loadAttachmentAssets();
      if(state.viewMode==='timeline'){
        state.time=C.clamp(Number(prevTime)||0,0,state.lib.timeline.duration);
        applySampledPose(sampleTimeline(state.time));
      }
      state.generation++;state.savedGeneration=state.generation;
      render();
      if(q('action-tree'))q('action-tree').scrollTop=prevScrollTop;
      const count=(state.lib.timelineActions||[]).length;
      notice(loaded.revision!==prevRevision?`已刷新存档（#${prevRevision} → #${loaded.revision}，共 ${count} 个动作）`:`已是最新存档（#${loaded.revision}，共 ${count} 个动作）`);
      return true;
    }catch(error){
      notice('刷新存档失败：'+error.message,true);
      return false;
    }finally{
      syncStatus();
    }
  }
  bind('action-refresh','click',()=>reloadLibraryFromDisk());
  bind('action-toggle-all','click',()=>{
    const expandAll=q('action-toggle-all')?.dataset.actionToggleMode==='expand';
    state.actionCategoryGroupExpanded.clear();
    if(expandAll)state.collapsedActionCategories.clear();
    else {
      q('action-search').value='';
      for(const cat of [...actionCategories,'reaction',null])state.collapsedActionCategories.add(cat||'unclassified');
    }
    const groupOps=(state.lib.timelineGroups||[])
      .filter(group=>Boolean(group.expanded)!==expandAll)
      .map(group=>({type:'timeline.group.expand',id:group.id,expanded:expandAll}));
    if(groupOps.length)apply(groupOps);
    else renderActionTree();
  });
  bind('action-new-group','click',()=>createTimelineGroup().catch(error=>notice(error.message,true)));
  bind('action-search','input',renderActionTree);
  bind('action-category','change',e=>{
    const action=activeTimelineAction(),category=e.target.value;
    if(!action||!validActionCategory(category))return;
    if(action.category===category)return;
    try{apply([{type:'timeline.action.category',id:action.id,category,preserveWorkingTimeline:true}],'动作类别已设为“'+actionCategoryLabel(category)+'”');}
    catch(error){renderTimelineActions();notice(error.message,true);}
  });
  bind('active-role','change',e=>{
    const action=activeTimelineAction(),role=e.target.value;
    if(!action||action.category!=='active'||!activeRoles.includes(role))return;
    if(activeRoleValue(action)===role)return;
    try{
      apply([{type:'timeline.action.activeRole',id:action.id,activeRole:role}],'主动动作类型已设为“'+activeRoleLabels[role]+'”');
    }catch(error){renderTimelineActions();notice(error.message,true);}
  });
  bind('strike-anchor','change',e=>{
    const mode=e.target.value==='ranged'?'ranged':'melee';
    history();state.lib.timeline.previewContext=C.normalizePreviewContext({...state.lib.timeline.previewContext,anchorMode:mode});
    changed(mode==='melee'?'攻击片段预览基准已设为近战交战位（敌方 B 身前）':'攻击片段预览基准已设为原地远程位（我方 A 点）');
  });
  bind('apply-ref-last-pose','click',()=>{
    const ref=selectedReferenceAction();if(!ref?.timeline?.frames?.length||state.playing||state.blocked)return;
    const last=ref.timeline.frames[ref.timeline.frames.length-1];
    history();const frame=ensureFrameAt();
    frame.pose=C.copy(last.pose);frame.visibility=C.copy(last.visibility);frame.attachments=C.copy(last.attachments||[]);frame.poseId=last.poseId||null;
    Object.assign(state.lib.draft,C.copy({pose:frame.pose,visibility:frame.visibility,attachments:frame.attachments}));
    state.sampledAttachmentTransforms=null;clearFramePosePreview();state.timeDirty=false;
    changed(`已将参考动作“${ref.name}”的末帧姿势套用到当前关键帧`);
  });
  bind('jump-start','click',()=>seekMs(0));
  bind('combo-toggle','click',()=>{
    state.comboOpen=!state.comboOpen;
    if(!state.comboOpen)stopComboPlayback();
    else if(!state.comboConfig.stanceId&&!state.comboConfig.startupId&&!state.comboConfig.strikeIds?.some(Boolean))autofillCombo(true);
    renderComboPanel();
  });
  bind('combo-autofill','click',()=>autofillCombo(false));
  bind('combo-play','click',()=>{if(state.comboPlaying)stopComboPlayback();else startComboPlayback();});
  bind('combo-loop','click',()=>{state.comboLoop=!state.comboLoop;renderComboPanel();});
  bind('combo-transition','change',e=>{state.comboConfig.transitionMs=C.clamp(Math.round(Number(e.target.value)||0),0,400);renderComboPanel();if(state.comboPlaying)drawTimelinePreview();});
  bind('combo-stance','change',e=>{state.comboConfig.stanceId=e.target.value||'';renderComboPanel();});
  bind('combo-startup','change',e=>{state.comboConfig.startupId=e.target.value||'';renderComboPanel();});
  bind('combo-recovery','change',e=>{state.comboConfig.recoveryId=e.target.value||'';renderComboPanel();});
  bind('combo-add-strike','click',()=>{
    const list=state.comboConfig.strikeIds||[''];if(list.length>=5)return;
    list.push(list[list.length-1]||'');state.comboConfig.strikeIds=list;renderComboPanel();
  });
  q('combo-panel').addEventListener('click',e=>{
    const trigger=e.target.closest('[data-combo-pick]');
    if(!trigger)return;
    const Battle=window.Paperdoll2Battle;
    if(!Battle?.openActionPicker)return;
    if(state.comboPlaying)stopComboPlayback();
    const kind=trigger.dataset.comboPick;
    const preferGroupId=comboPreferredGroupId();
    const applyToSelect=(selectEl,id)=>{
      if(!selectEl)return;
      selectEl.value=id;
      selectEl.dispatchEvent(new Event('change',{bubbles:true}));
    };
    if(kind==='stance'){
      Battle.openActionPicker({core:C,library:state.lib,assets:state.assets,actions:comboActionList(a=>a.category==='stance'),selectedId:state.comboConfig.stanceId||'',title:'选择站姿动作',emptyLabel:'无站姿',allowEmpty:true,preferGroupId,onSelect:id=>applyToSelect(q('combo-stance'),id)});
    }else if(kind==='startup'){
      Battle.openActionPicker({core:C,library:state.lib,assets:state.assets,actions:comboActionList(a=>a.category==='active'&&activeRoleValue(a)==='startup'),selectedId:state.comboConfig.startupId||'',title:'选择起手（前摇）动作',emptyLabel:'跳过起手',allowEmpty:true,preferGroupId,onSelect:id=>applyToSelect(q('combo-startup'),id)});
    }else if(kind==='recovery'){
      Battle.openActionPicker({core:C,library:state.lib,assets:state.assets,actions:comboActionList(a=>a.category==='active'&&activeRoleValue(a)==='recovery'),selectedId:state.comboConfig.recoveryId||'',title:'选择收招（后摇）动作',emptyLabel:'跳过收招',allowEmpty:true,preferGroupId,onSelect:id=>applyToSelect(q('combo-recovery'),id)});
    }else if(kind==='strike'){
      const idx=Number(trigger.dataset.comboStrikeIndex);
      const curId=(state.comboConfig.strikeIds||[])[idx]||'';
      Battle.openActionPicker({core:C,library:state.lib,assets:state.assets,actions:comboActionList(a=>a.category==='active'&&['strike','full'].includes(activeRoleValue(a))),selectedId:curId,title:`选择第 ${idx+1} 段攻击动作`,emptyLabel:`清空第 ${idx+1} 段`,allowEmpty:true,preferGroupId,splitStrikeAndFull:true,onSelect:id=>{const sel=q('combo-strikes').querySelector(`[data-combo-strike="${idx}"]`);if(sel)applyToSelect(sel,id);else{state.comboConfig.strikeIds[idx]=id;renderComboPanel();}}});
    }
  });
  q('combo-strikes').addEventListener('change',e=>{
    const sel=e.target.closest('[data-combo-strike]');if(!sel)return;
    state.comboConfig.strikeIds[Number(sel.dataset.comboStrike)]=sel.value||'';renderComboPanel();
  });
  q('combo-strikes').addEventListener('click',e=>{
    const btn=e.target.closest('[data-combo-remove-strike]');if(!btn)return;
    const idx=Number(btn.dataset.comboRemoveStrike);
    if((state.comboConfig.strikeIds||[]).length>1){state.comboConfig.strikeIds.splice(idx,1);renderComboPanel();}
  });
  q('combo-strip').addEventListener('click',e=>{
    const jump=e.target.closest('[data-combo-jump]');if(!jump)return;
    stopComboPlayback();switchTimelineAction(jump.dataset.comboJump);
  });
  q('action-weapons')?.addEventListener('click',e=>{
    const btn=e.target.closest('[data-action-weapon-tag]');if(!btn)return;
    const action=activeTimelineAction();if(!action||!state.ready||state.blocked||state.playing)return;
    const tag=btn.dataset.actionWeaponTag;
    const currentSet=new Set(Array.isArray(action.weaponCategories)?action.weaponCategories:[]);
    if(currentSet.has(tag))currentSet.delete(tag);else currentSet.add(tag);
    const next=weaponCategories.filter(cat=>currentSet.has(cat));
    const labelText=next.length?next.map(cat=>weaponCategoryShortLabels[cat]||cat).join(' / '):'未指定';
    try{apply([{type:'timeline.action.weaponCategories',id:action.id,weaponCategories:next}],`适用武器已更新：${labelText}`);}
    catch(error){renderTimelineActions();notice(error.message,true);}
  });
  bind('hit-region','change',e=>{
    const action=activeTimelineAction();
    if(!action||!['hit','dodge','parry'].includes(action.category))return;
    const suffix=reactionRegionShortLabel(action.category),value=e.target.value;
    const label=value?`${C.HIT_REGION_LABELS[value]}${suffix}`:`通用${suffix}（不限部位）`;
    try{apply([{type:'timeline.action.reactionRegion',id:action.id,region:value}],`${suffix}动作已设为“${label}”`);}
    catch(error){renderTimelineActions();notice(error.message,true);}
  });
  q('action-tree').addEventListener('click',async e=>{try{
    const tree=q('action-tree'),categoryToggle=e.target.closest('[data-action-category-toggle]'),fold=e.target.closest('[data-action-group-toggle]'),groupMenu=e.target.closest('[data-action-group-menu]'),actionMenu=e.target.closest('[data-action-menu]'),select=e.target.closest('[data-action-select]');
    if(categoryToggle){
      const key=categoryToggle.dataset.actionCategoryToggle;
      const anchorTop=categoryToggle.getBoundingClientRect().top-tree.getBoundingClientRect().top;
      if(state.collapsedActionCategories.has(key))state.collapsedActionCategories.delete(key);else state.collapsedActionCategories.add(key);
      renderActionTree();
      const nextBtn=tree.querySelector(`[data-action-category-toggle="${key}"]`);
      if(nextBtn){
        const nextTop=nextBtn.getBoundingClientRect().top-tree.getBoundingClientRect().top;
        tree.scrollTop+=nextTop-anchorTop;
        requestAnimationFrame(()=>nextBtn.focus({preventScroll:true}));
      }
      return;
    }
    if(fold){
      const id=fold.dataset.actionGroupToggle,categoryKey=fold.dataset.actionGroupCat||'',group=timelineGroup(id);
      if(group){
        const anchorTop=fold.getBoundingClientRect().top-tree.getBoundingClientRect().top;
        const catGroupKey=`${categoryKey}:${id}`;
        const nextExpanded=!isActionCategoryGroupExpanded(categoryKey,group);
        state.actionCategoryGroupExpanded.set(catGroupKey,nextExpanded);
        if(q('action-search').value)q('action-search').value='';
        renderActionTree();
        const nextBtn=tree.querySelector(`[data-action-group-cat="${categoryKey}"][data-action-group-toggle="${id}"]`)||tree.querySelector(`[data-action-group-toggle="${id}"]`);
        if(nextBtn){
          const nextTop=nextBtn.getBoundingClientRect().top-tree.getBoundingClientRect().top;
          tree.scrollTop+=nextTop-anchorTop;
          requestAnimationFrame(()=>nextBtn.focus({preventScroll:true}));
        }
      }
      return;
    }
    if(groupMenu){await manageTimelineGroup(groupMenu.dataset.actionGroupMenu);return;}
    if(actionMenu){await manageTimelineAction(actionMenu.dataset.actionMenu);return;}
    if(select)await switchTimelineAction(select.dataset.actionSelect);
  }catch(error){notice(error.message,true);}});
  q('action-picker').addEventListener('keydown',e=>{
    if(e.key==='Escape'&&document.activeElement===q('action-search')&&q('action-search').value){e.preventDefault();q('action-search').value='';renderActionTree();return;}
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
    const items=[...q('action-tree').querySelectorAll('[data-action-category-toggle],[data-action-group-toggle],[data-action-select]')],index=items.indexOf(document.activeElement);
    if(!items.length)return;e.preventDefault();
    const next=e.key==='Home'?0:e.key==='End'?items.length-1:e.key==='ArrowDown'?Math.min(index+1,items.length-1):Math.max(index-1,0);
    items[next].focus();
  });
  q('action-search').addEventListener('keydown',e=>{if(e.key==='Enter'){const first=q('action-tree').querySelector('[data-action-select]');if(first){e.preventDefault();first.click();}}});
  bind('save-timeline','click',()=>saveTimelineAction());bind('save-timeline-as','click',()=>saveTimelineActionAs());bind('rename-timeline','click',()=>renameTimelineAction());bind('rename-current-action','click',()=>renameTimelineAction());bind('new-timeline','click',()=>requestCreateTimelineAction());
  bind('duration-mode','change',e=>{state.durationMode=e.target.value==='pad'?'pad':'scale';notice(state.durationMode==='pad'?'时长修改模式：保留原毫秒（在尾部增减留白）':'时长修改模式：等比缩放（关键帧随总时长同步缩放）');});
  bind('loop-default','change',e=>{
    if(activeTimelineAction()?.category==='hit'){e.target.checked=false;return notice('受击动作不支持默认循环',true);}
    history();state.lib.timeline.playback={...(state.lib.timeline.playback||{}),loop:e.target.checked?'loop':'none'};
    changed(e.target.checked?'已开启此动作默认循环播放':'已关闭此动作默认循环播放');
  });
  let durationEditHistoryPushed=false;
  bind('duration','focus',()=>{durationEditHistoryPushed=false;});
  bind('duration','change',e=>{
    if(activeTimelineAction()?.category==='hit'){e.target.value=String(C.HIT_REACTION_DURATION);return notice('受击动作总时长固定为 300 ms',true);}
    const tl=state.lib.timeline,oldDur=Math.max(1,tl.duration||1500),newDur=C.clamp(Math.round(Number(e.target.value)||1500),C.TIMELINE_MIN_DURATION||50,60000);
    if(newDur===oldDur)return;
    if(state.durationMode==='pad'){
      const allUs=[...(tl.frames||[]).map(f=>f.u),...(tl.markers||[]).map(m=>m.u),...(tl.rootMotion?.points||[]).map(p=>p.u),...(tl.effects||[]).flatMap(c=>(c.frames||[]).map(f=>f.u))];
      const maxU=allUs.length?Math.max(...allUs):0,maxUsedMs=Math.ceil(maxU/tl.timeBasis*oldDur);
      if(newDur<maxUsedMs){
        e.target.value=String(oldDur);
        return notice(`保留原毫秒模式下，总时长不能小于已有最晚关键帧/特效时间（${maxUsedMs} ms）`,true);
      }
      if(!durationEditHistoryPushed){history();durationEditHistoryPushed=true;}
      const remapU=u=>u===0?0:Math.round(C.clamp(u*oldDur/newDur,1,tl.timeBasis));
      const frameUMap=new Map();
      let prevU=-1;
      for(const f of tl.frames){
        const oldU=f.u;
        let nu=remapU(oldU);
        if(nu<=prevU)nu=Math.min(tl.timeBasis,prevU+1);
        f.u=nu;prevU=nu;
        if(f.id)frameUMap.set(f.id,nu);
      }
      for(const m of tl.markers||[]){m.u=(m.frameId&&frameUMap.has(m.frameId))?frameUMap.get(m.frameId):remapU(m.u);}
      for(const p of tl.rootMotion?.points||[]){p.u=remapU(p.u);}
      for(const c of tl.effects||[]){
        let prevEu=-1;
        for(const ef of c.frames||[]){
          let nu=remapU(ef.u);
          if(nu<=prevEu)nu=Math.min(tl.timeBasis,prevEu+1);
          ef.u=nu;prevEu=nu;
        }
      }
      tl.duration=newDur;state.time=C.clamp(state.time,0,newDur);
      changed(`总时长已调整为 ${newDur} ms（保留原关键帧绝对毫秒）`);
      return;
    }
    if(!durationEditHistoryPushed){history();durationEditHistoryPushed=true;}
    tl.duration=newDur;state.time=C.clamp(state.time/oldDur*newDur,0,newDur);
    changed(`总时长已等比缩放为 ${newDur} ms`);
  });
  q('playback-speed').addEventListener('click',e=>{const button=e.target.closest('[data-playback-speed]');if(!button||!state.ready||state.blocked)return;const value=Number(button.dataset.playbackSpeed);if(!Number.isFinite(value))return;state.previewSpeed=C.clamp(value,.05,8);syncInputs();notice('预览倍速已切换为 '+state.previewSpeed+'x（播放中即时生效）');});
  bind('loop-set-a','click',()=>{
    const u=Math.round(timelineU());
    state.loopRange.startU=u;
    if(Number.isFinite(state.loopRange.endU)&&state.loopRange.endU<=u)state.loopRange.endU=null;
    renderAbLoopOverlay();syncInputs();
    notice(`已设循环起点 A = ${Math.round(state.time)} ms (${Math.round(u/state.lib.timeline.timeBasis*100)}%)`);
  });
  bind('loop-set-b','click',()=>{
    const u=Math.round(timelineU());
    if(Number.isFinite(state.loopRange.startU)&&u<=state.loopRange.startU)return notice('终点 B 必须晚于起点 A',true);
    state.loopRange.endU=u;
    if(!Number.isFinite(state.loopRange.startU))state.loopRange.startU=0;
    renderAbLoopOverlay();syncInputs();
    notice(`已设 A-B 循环区间：${Math.round(state.loopRange.startU/state.lib.timeline.timeBasis*state.lib.timeline.duration)}ms → ${Math.round(state.time)}ms`);
  });
  bind('loop-clear-ab','click',()=>{
    state.loopRange={startU:null,endU:null};
    renderAbLoopOverlay();syncInputs();
    notice('已清除 A-B 区间循环');
  });
  bind('loop','click',()=>{
    if(state.turn)return;
    const isHit=activeTimelineAction()?.category==='hit';
    if(state.playing){
      if(state.playbackMode==='loop'){pauseTimelinePlayback('循环播放已暂停');return;}
      if(!isHit){history();state.lib.timeline.playback.loop='loop';changed('已切换为循环播放');}
      else notice('受击动作仅预览循环，不写入循环属性');
      state.playbackMode='loop';syncInputs();return;
    }
    if(!isHit&&state.lib.timeline.playback.loop!=='loop'){history();state.lib.timeline.playback.loop='loop';changed('循环播放已开始');}
    else notice(isHit?'受击动作仅预览循环，不写入循环属性':'循环播放已开始');
    startTimelinePlayback('loop');
  });
  bind('prev-frame','click',()=>jumpKeyframe(-1));bind('next-frame','click',()=>jumpKeyframe(1));
  bind('play','click',()=>{if(state.playing){pauseTimelinePlayback();return;}startTimelinePlayback('single');});
  bind('turn','click',()=>{if(state.turn){stop();render();return;}stop();const fullYaw=state.lib.editor?.allowFullYaw===true,spanMs=fullYaw?2600:2000;state.turn={pose:C.copy(current()),attachments:C.copy(currentAttachments()),start:performance.now(),fullYaw};state.playing=true;
    function step(now){if(!state.turn)return;const u=C.clamp((now-state.turn.start)/spanMs,0,1);current().yaw=state.turn.fullYaw?(-180+360*u):(90-180*(.5-.5*Math.cos(Math.PI*u)));draw();syncInputs();if(u>=1){stop();render();notice('转身预览结束，已回到编辑姿势');return;}state.raf=requestAnimationFrame(step);}state.raf=requestAnimationFrame(step);});
  function undo(redo=false){
    stop();const from=redo?state.redo:state.undo,to=redo?state.undo:state.redo,entry=from.pop();if(!entry)return;
    const snap={lib:C.copy(state.lib),poseDraftBeforePreview:C.copy(state.poseDraftBeforePreview),keyframeEditSession:C.copy(state.keyframeEditSession),time:state.time,timeDirty:state.timeDirty,timelineActionId:state.timelineActionId,selected:state.selected,weaponId:state.weaponId,timelineEffectId:state.timelineEffectId,bone:state.bone,nodeFocus:C.copy(state.nodeFocus),pinLeftFoot:state.pinLeftFoot,pinRightFoot:state.pinRightFoot};
    snap._sig=JSON.stringify(snap);to.push(snap);
    const {_sig,...rest}=entry;Object.assign(state,rest);
    if(state.viewMode==='skeleton'&&state.poseDraftBeforePreview){state.lib.draft=C.copy(state.poseDraftBeforePreview);state.poseDraftBeforePreview=null;state.sampledAttachmentTransforms=null;}
    changed(redo?'已重做':'已撤销');
  }
  bind('undo','click',()=>undo());bind('redo','click',()=>undo(true));
  document.addEventListener('keydown',e=>{
    if(state.viewMode!=='timeline'||!state.ready||state.blocked||root.hidden||!root.closest('.app-page')?.classList.contains('active')||q('dialog').open)return;
    if(e.code!=='Space'&&e.key!==' '&&e.key!=='Spacebar')return;
    if(e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return;
    const target=e.target,tag=target?.tagName;
    if(target?.isContentEditable||tag==='TEXTAREA'||tag==='SELECT'||tag==='INPUT'&&!['checkbox','radio','range','button','submit','reset'].includes((target.type||'text').toLowerCase()))return;
    e.preventDefault();
    if(!e.repeat)q('play').click();
  });
  function isTextEditingTarget(target){
    if(!target)return false;
    const tag=target.tagName;
    if(target.isContentEditable||tag==='TEXTAREA'||tag==='SELECT')return true;
    if(tag==='INPUT')return !['checkbox','radio','range','button','submit','reset'].includes((target.type||'text').toLowerCase());
    return false;
  }
  // =========================================================================
  // Module 1: Procedural Effects (程序化特效：预设弹窗 + 属性面板 + 参数绑定)
  // =========================================================================
  function currentProceduralBindFrames(){
    const tl=state.lib.timeline;
    C.ensureTimelineFrameIds(tl);
    const frames=tl.frames||[];
    if(frames.length<2)return {fromFrame:frames[0]||null,toFrame:frames[0]||null,fromIndex:0,toIndex:0,valid:false};
    const u=Math.round(timelineU());
    let fromIdx=0;
    for(let i=0;i<frames.length-1;i++){
      if(u>=frames[i].u&&u<=frames[i+1].u){fromIdx=i;break;}
      if(u>frames[i+1].u)fromIdx=i+1;
    }
    if(fromIdx>=frames.length-1)fromIdx=frames.length-2;
    const toIdx=fromIdx+1;
    return {fromFrame:frames[fromIdx],toFrame:frames[toIdx],fromIndex:fromIdx,toIndex:toIdx,valid:true};
  }
  function proceduralPresetThumbSvg(preset){
    const c=preset.color&&preset.color!=='actor'?preset.color:'#62d0ca';
    const s=preset.secondaryColor||'#f4ffff';
    const k=preset.kind;
    if(k==='afterimage'){
      return `<svg viewBox="0 0 120 72" class="sf-proc-card-svg" aria-hidden="true">
        <g opacity="0.22" fill="${esc(c)}" transform="translate(-26,2) scale(0.88)"><circle cx="64" cy="18" r="6"/><path d="M58 26 L70 26 L67 45 L61 45 Z M61 45 L55 62 M67 45 L74 62 M58 28 L46 38 M70 28 L82 24" stroke="${esc(c)}" stroke-width="4" stroke-linecap="round"/></g>
        <g opacity="0.48" fill="${esc(c)}" transform="translate(-13,1) scale(0.94)"><circle cx="64" cy="18" r="6"/><path d="M58 26 L70 26 L67 45 L61 45 Z M61 45 L55 62 M67 45 L74 62 M58 28 L46 38 M70 28 L82 24" stroke="${esc(c)}" stroke-width="4" stroke-linecap="round"/></g>
        <g fill="${preset.params?.style==='outline'?'none':'#ffe14b'}" stroke="${preset.params?.style==='outline'?esc(c):'rgba(20,16,8,0.6)'}" stroke-width="2" transform="translate(8,0)"><circle cx="64" cy="18" r="6"/><path d="M58 26 L70 26 L67 45 L61 45 Z M61 45 L55 62 M67 45 L74 62 M58 28 L46 38 M70 28 L82 24" stroke="${preset.params?.style==='outline'?esc(c):'#ffe14b'}" stroke-width="4" stroke-linecap="round"/></g>
      </svg>`;
    }
    if(k==='weapon_trail'){
      const gid='proc-prev-wt-'+esc(preset.presetId);
      return `<svg viewBox="0 0 120 72" class="sf-proc-card-svg" aria-hidden="true">
        <defs><linearGradient id="${gid}" x1="12" y1="56" x2="106" y2="18" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${esc(c)}" stop-opacity="0"/><stop offset="60%" stop-color="${esc(c)}" stop-opacity="0.88"/><stop offset="100%" stop-color="${esc(s)}" stop-opacity="1"/></linearGradient></defs>
        <path d="M16 56 Q48 10 104 20 Q60 28 32 54 Z" fill="url(#${gid})"/>
        <path d="M16 56 Q48 10 104 20" fill="none" stroke="${esc(s)}" stroke-width="2.2" stroke-linecap="round"/>
      </svg>`;
    }
    if(k==='limb_trail'){
      const gid='proc-prev-lt-'+esc(preset.presetId);
      return `<svg viewBox="0 0 120 72" class="sf-proc-card-svg" aria-hidden="true">
        <defs><linearGradient id="${gid}" x1="16" y1="50" x2="104" y2="24" gradientUnits="userSpaceOnUse"><stop offset="0%" stop-color="${esc(c)}" stop-opacity="0"/><stop offset="55%" stop-color="${esc(c)}" stop-opacity="0.85"/><stop offset="100%" stop-color="${esc(s)}" stop-opacity="1"/></linearGradient></defs>
        <path d="M18 50 Q58 58 102 22 Q68 38 30 44 Z" fill="url(#${gid})"/>
        <path d="M22 47 Q60 50 102 22" fill="none" stroke="${esc(s)}" stroke-width="1.8" stroke-linecap="round"/>
      </svg>`;
    }
    if(k==='motion_smear'){
      return `<svg viewBox="0 0 120 72" class="sf-proc-card-svg" aria-hidden="true">
        <path d="M14 22 Q54 19 94 22 Q54 25 14 22 Z" fill="${esc(c)}" opacity="0.72"/>
        <path d="M8 36 Q56 32 104 36 Q56 40 8 36 Z" fill="${esc(s)}" opacity="0.92"/>
        <path d="M22 50 Q60 47 96 50 Q60 53 22 50 Z" fill="${esc(c)}" opacity="0.78"/>
        <circle cx="96" cy="36" r="7" fill="#ffe14b" opacity="0.85"/>
      </svg>`;
    }
    if(k==='speed_lines'){
      return `<svg viewBox="0 0 120 72" class="sf-proc-card-svg" aria-hidden="true">
        <path d="M10 14 Q48 12.5 84 14 Q48 15.5 10 14 Z" fill="${esc(s)}" opacity="0.85"/>
        <path d="M26 26 Q68 24.5 110 26 Q68 27.5 26 26 Z" fill="${esc(c)}" opacity="0.78"/>
        <path d="M14 40 Q56 38.5 96 40 Q56 41.5 14 40 Z" fill="${esc(s)}" opacity="0.9"/>
        <path d="M30 54 Q70 52.5 106 54 Q70 55.5 30 54 Z" fill="${esc(c)}" opacity="0.72"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 120 72" class="sf-proc-card-svg" aria-hidden="true">
      <circle cx="34" cy="36" r="14" fill="${esc(c)}" opacity="0.32"/>
      <circle cx="52" cy="24" r="3" fill="${esc(s)}" opacity="0.85"/><circle cx="66" cy="46" r="2.6" fill="${esc(c)}" opacity="0.82"/>
      <circle cx="58" cy="34" r="2" fill="${esc(s)}" opacity="0.78"/><circle cx="76" cy="28" r="2.8" fill="${esc(s)}" opacity="0.85"/>
      <circle cx="90" cy="36" r="11" fill="#ffe14b" opacity="0.92"/>
    </svg>`;
  }
  function renderProceduralLibrary(){
    const modalEl=q('tl-proc-library');if(!modalEl||modalEl.hidden)return;
    const bindInfo=currentProceduralBindFrames();
    const bindHint=q('tl-proc-bind-hint');
    if(bindHint){
      if(bindInfo.valid){
        const dur=Math.max(1,state.lib.timeline.duration||1500);
        const msA=Math.round(bindInfo.fromFrame.u/C.TIMELINE_BASIS*dur),msB=Math.round(bindInfo.toFrame.u/C.TIMELINE_BASIS*dur);
        bindHint.textContent=`将自动绑定：第 ${bindInfo.fromIndex+1} 帧 (${msA} ms) → 第 ${bindInfo.toIndex+1} 帧 (${msB} ms)`;
      }else{
        bindHint.textContent='当前只有 1 个关键帧，添加后需再加 1 帧激活';
      }
    }
    const filterBar=q('tl-proc-filter-bar');
    if(filterBar){
      const tabs=[{id:'all',label:'全部 (6类)'},...(C.PROCEDURAL_EFFECT_KINDS||[]).map(k=>({id:k,label:C.PROCEDURAL_EFFECT_KIND_LABELS[k]||k}))];
      filterBar.innerHTML=tabs.map(t=>`<button type="button" class="sf-proc-filter-tab${state.procLibraryFilter===t.id?' sf-active':''}" data-proc-filter="${esc(t.id)}" role="tab" aria-selected="${state.procLibraryFilter===t.id}">${esc(t.label)}</button>`).join('');
    }
    const grid=q('tl-proc-preset-grid');if(!grid)return;
    const presets=(C.PROCEDURAL_EFFECT_PRESETS||[]).filter(p=>state.procLibraryFilter==='all'||p.kind===state.procLibraryFilter);
    grid.innerHTML=`<div class="sf-proc-card-grid">${presets.map(p=>`<button type="button" class="sf-proc-preset-card" data-proc-preset="${esc(p.presetId)}">
      <div class="sf-proc-card-preview">${proceduralPresetThumbSvg(p)}<span class="sf-proc-card-kind">${esc(C.PROCEDURAL_EFFECT_KIND_LABELS[p.kind]||p.kind)}</span></div>
      <div class="sf-proc-card-meta"><strong>${esc(p.name)}</strong><p>${esc(p.desc)}</p></div>
    </button>`).join('')}</div>`;
  }
  function setProceduralLibraryOpen(open,restoreFocus=false){
    const modalEl=q('tl-proc-library'),btn=q('tl-proc-library-toggle');if(!modalEl)return;
    if(open&&(state.playing||state.blocked||state.viewMode!=='timeline'))return;
    modalEl.hidden=!open;
    if(btn)btn.setAttribute('aria-expanded',String(open));
    if(open){renderProceduralLibrary();}
    else if(restoreFocus&&btn&&!btn.disabled)btn.focus();
  }
  function syncRangeFill(input){
    if(!input||input.type!=='range')return;
    const min=Number(input.min)||0,max=Number(input.max)||100,val=Number(input.value)||0;
    const pct=max>min?C.clamp((val-min)/(max-min)*100,0,100):0;
    input.style.setProperty('--sf-range-pct',pct.toFixed(2)+'%');
  }
  function syncAllModernRanges(scope=root){
    if(!scope)return;
    for(const input of scope.querySelectorAll('input[type="range"]')){
      if(input.id==='sf-time'||input.classList.contains('sf-peak-input'))continue;
      syncRangeFill(input);
    }
  }
  root.addEventListener('input',e=>{
    const input=e.target;
    if(input?.tagName==='INPUT'&&input.type==='range'&&input.id!=='sf-time'&&!input.classList.contains('sf-peak-input'))syncRangeFill(input);
  },true);
  function addProceduralEffectFromPreset(presetId){
    const preset=(C.PROCEDURAL_EFFECT_PRESETS||[]).find(p=>p.presetId===presetId);
    if(!preset)return;
    const tl=state.lib.timeline;
    C.ensureTimelineFrameIds(tl);
    const bindInfo=currentProceduralBindFrames();
    const curU=Math.round(timelineU());
    const startU=bindInfo.valid?bindInfo.fromFrame.u:C.clamp(curU,0,C.TIMELINE_BASIS-100);
    const endU=bindInfo.valid?bindInfo.toFrame.u:Math.min(C.TIMELINE_BASIS,startU+2500);
    history();
    const list=proceduralEffects();
    const clip=C.normalizeProceduralEffectClip({
      id:uid('proc_fx'),
      name:preset.name,
      kind:preset.kind,
      visible:true,
      layer:preset.layer,
      startU,
      endU,
      fromFrameId:bindInfo.valid?bindInfo.fromFrame.id:null,
      toFrameId:bindInfo.valid?bindInfo.toFrame.id:null,
      tailMs:preset.tailMs,
      color:preset.color,
      secondaryColor:preset.secondaryColor,
      opacity:preset.opacity,
      params:C.copy(preset.params)
    },list.length);
    list.push(clip);
    state.selectedProceduralEffectId=clip.id;
    state.timelineEffectId=null;
    setProceduralLibraryOpen(false);
    const dur=Math.max(1,tl.duration||1500);
    changed(`已添加程序化特效“${clip.name}”（${Math.round(startU/C.TIMELINE_BASIS*dur)}→${Math.round(endU/C.TIMELINE_BASIS*dur)} ms，可在特效层自由拖动首尾与平移）`);
  }
  function renderProceduralEffectInspector(){
    const panel=q('tl-proc-inspector'),clip=selectedProceduralEffect();
    if(!panel)return;
    panel.hidden=!clip;
    if(!clip)return;
    const tl=state.lib.timeline;
    C.ensureTimelineFrameIds(tl);
    const frames=tl.frames||[],dur=Math.max(1,tl.duration||1500);
    const kindLabel=C.PROCEDURAL_EFFECT_KIND_LABELS?.[clip.kind]||clip.kind;
    q('tl-proc-selected-title').textContent=`程序化特效 · ${kindLabel}`;
    setInput('tl-proc-name',clip.name);
    q('tl-proc-layer').value=clip.layer||'behind';
    const range=C.resolveProceduralEffectRange(tl,clip);
    const startMs=range?Math.round(range.startU/C.TIMELINE_BASIS*dur):0;
    const endMs=range?Math.round(range.endU/C.TIMELINE_BASIS*dur):dur;
    const startInput=q('tl-proc-start-ms'),endInput=q('tl-proc-end-ms');
    if(startInput){startInput.max=String(dur);setInput('tl-proc-start-ms',startMs);}
    if(endInput){endInput.max=String(dur);setInput('tl-proc-end-ms',endMs);}
    const fromSel=q('tl-proc-from-frame'),toSel=q('tl-proc-to-frame');
    const frameOpts='<option value="">自由时间</option>'+frames.map((f,idx)=>`<option value="${esc(f.id)}">第 ${idx+1} 帧 (${Math.round(f.u/C.TIMELINE_BASIS*dur)} ms)</option>`).join('');
    fromSel.innerHTML=frameOpts;toSel.innerHTML=frameOpts;
    fromSel.value=range?.fromFrame?.id||'';
    toSel.value=range?.toFrame?.id||'';
    const dis=state.playing||state.blocked;
    if(startInput)startInput.disabled=dis;
    if(endInput)endInput.disabled=dis;
    fromSel.disabled=dis||frames.length<2;toSel.disabled=dis||frames.length<2;
    q('tl-proc-tail-wrap').hidden=clip.kind==='ink_phase';
    q('tl-proc-tail').value=String(clip.tailMs??110);
    q('tl-proc-tail-val').textContent=`${clip.tailMs??110} ms`;
    const opPct=Math.round(C.clamp(Number(clip.opacity??.9),.05,1)*100);
    q('tl-proc-opacity').value=String(opPct);
    q('tl-proc-opacity-val').textContent=`${opPct}%`;
    const swatchesEl=q('tl-proc-swatches');
    if(swatchesEl){
      swatchesEl.innerHTML=(C.PROCEDURAL_EFFECT_COLOR_SWATCHES||[]).map(sw=>{
        const active=clip.color===sw.color;
        const dotStyle=sw.color==='actor'?'background:linear-gradient(135deg,#ffe14b,#5ec8c4)':`background:${esc(sw.color)}`;
        return `<button type="button" class="sf-proc-swatch${active?' sf-active':''}" data-proc-swatch="${esc(sw.id)}" title="${esc(sw.label)}"><i style="${dotStyle}"></i><span>${esc(sw.label)}</span></button>`;
      }).join('');
    }
    if(clip.color&&clip.color!=='actor'&&/^#[0-9a-fA-F]{6}$/.test(clip.color))q('tl-proc-color').value=clip.color;
    if(clip.secondaryColor&&/^#[0-9a-fA-F]{6}$/.test(clip.secondaryColor))q('tl-proc-secondary').value=clip.secondaryColor;
    const list=proceduralEffects(),idx=list.findIndex(item=>item.id===clip.id);
    q('tl-proc-up').disabled=dis||idx<0||idx>=list.length-1;
    q('tl-proc-down').disabled=dis||idx<=0;
    q('tl-proc-duplicate').disabled=dis;
    q('tl-proc-remove').disabled=dis;

    const paramsBox=q('tl-proc-params');
    const p=clip.params||{};
    const rangeHtml=(key,label,min,max,step,val,unit='')=>`<label>${esc(label)}<span class="sf-range-inline"><input type="range" class="sf-modern-range" data-proc-param="${esc(key)}" min="${min}" max="${max}" step="${step}" value="${val}"${dis?' disabled':''}><output data-proc-param-out="${esc(key)}">${val}${unit}</output></span></label>`;
    const checkHtml=(key,label,checked)=>`<label class="sf-proc-check"><input type="checkbox" data-proc-param-check="${esc(key)}"${checked?' checked':''}${dis?' disabled':''}><span>${esc(label)}</span></label>`;
    const selectHtml=(key,label,options,val)=>`<label>${esc(label)}<select data-proc-param-select="${esc(key)}"${dis?' disabled':''}>${options.map(([v,t])=>`<option value="${esc(v)}"${v===val?' selected':''}>${esc(t)}</option>`).join('')}</select></label>`;

    if(clip.kind==='afterimage'){
      paramsBox.innerHTML=rangeHtml('count','残影数量',2,10,1,p.count??4,' 个')+
        rangeHtml('spacingMs','采样间隔',10,160,2,p.spacingMs??34,' ms')+
        selectHtml('style','剪影风格',[['ink','水墨实心'],['outline','亮边空心'],['tint','纯色染色']],p.style||'ink')+
        rangeHtml('scaleDecay','远影微缩',0,15,1,Math.round((p.scaleDecay??.03)*100),'%')+
        checkHtml('includeWeapons','含武器残影',p.includeWeapons!==false);
    }else if(clip.kind==='weapon_trail'){
      paramsBox.innerHTML=selectHtml('target','追踪武器',[['all','全部武器'],['main','仅主手'],['off','仅副手']],p.target||'all')+
        rangeHtml('lengthMs','刀光长度',30,450,5,p.lengthMs??135,' ms')+
        rangeHtml('widthScale','刀光宽度',30,250,5,Math.round((p.widthScale??1.05)*100),'%')+
        checkHtml('coreGlow','刃尖亮白高光',p.coreGlow!==false);
    }else if(clip.kind==='limb_trail'){
      paramsBox.innerHTML=selectHtml('limb','追踪肢体',[['front_hand','前手（右腕）'],['back_hand','后手（左腕）'],['front_foot','前脚（右踝）'],['back_foot','后脚（左踝）'],['both_hands','双手掌风'],['both_feet','双脚腿影']],p.limb||'front_hand')+
        rangeHtml('lengthMs','弧光长度',30,450,5,p.lengthMs??125,' ms')+
        rangeHtml('width','弧光粗细',30,250,5,Math.round((p.width??1.05)*100),'%')+
        checkHtml('coreGlow','内芯亮丝',p.coreGlow!==false);
    }else if(clip.kind==='motion_smear'){
      paramsBox.innerHTML=rangeHtml('streaks','拉丝条数',3,14,1,p.streaks??7,' 条')+
        rangeHtml('lengthScale','拉丝长度',30,250,5,Math.round((p.lengthScale??1.15)*100),'%')+
        checkHtml('ghostEcho','极速重影',p.ghostEcho!==false);
    }else if(clip.kind==='speed_lines'){
      paramsBox.innerHTML=rangeHtml('count','速度线条数',3,18,1,p.count??8,' 条')+
        rangeHtml('lengthScale','线长倍率',30,250,5,Math.round((p.lengthScale??1.1)*100),'%')+
        rangeHtml('spread','周身扩散',40,200,5,Math.round((p.spread??1)*100),'%');
    }else{
      paramsBox.innerHTML=rangeHtml('minOpacity','隐身最低透明度',0,60,2,Math.round((p.minOpacity??.1)*100),'%')+
        rangeHtml('fadeOutAt','化墨隐没点',5,48,1,Math.round((p.fadeOutAt??.24)*100),'%')+
        rangeHtml('fadeInAt','聚墨现身点',52,95,1,Math.round((p.fadeInAt??.78)*100),'%')+
        rangeHtml('particles','墨点数量',0,28,1,p.particles??12,' 粒');
    }
    syncAllModernRanges(panel);
  }
  bind('tl-proc-library-toggle','click',()=>setProceduralLibraryOpen(q('tl-proc-library').hidden));
  bind('tl-proc-library-close','click',()=>setProceduralLibraryOpen(false,true));
  q('tl-proc-library')?.addEventListener('click',e=>{
    if(e.target===q('tl-proc-library')){setProceduralLibraryOpen(false,true);return;}
    const tab=e.target.closest('[data-proc-filter]');
    if(tab){state.procLibraryFilter=tab.dataset.procFilter||'all';renderProceduralLibrary();return;}
    const card=e.target.closest('[data-proc-preset]');
    if(card){addProceduralEffectFromPreset(card.dataset.procPreset);}
  });
  bind('tl-proc-name','change',e=>{const clip=selectedProceduralEffect();if(!clip)return;const v=e.target.value.trim().slice(0,80);if(!v){e.target.value=clip.name;return;}history();clip.name=v;changed('已更新程序化特效名称');});
  bind('tl-proc-start-ms','change',e=>{
    const clip=selectedProceduralEffect();if(!clip)return;
    const tl=state.lib.timeline,dur=Math.max(1,tl.duration||1500),ms=Number(e.target.value);
    if(!Number.isFinite(ms))return;
    const targetU=Math.round(C.clamp(ms,0,dur)/dur*C.TIMELINE_BASIS);
    history();
    const updated=C.resizeProceduralEffectClip(tl,clip,'start',targetU);
    clip.startU=updated.startU;clip.endU=updated.endU;clip.fromFrameId=null;clip.toFrameId=null;
    changed('已更新程序化特效开始时间');
  });
  bind('tl-proc-end-ms','change',e=>{
    const clip=selectedProceduralEffect();if(!clip)return;
    const tl=state.lib.timeline,dur=Math.max(1,tl.duration||1500),ms=Number(e.target.value);
    if(!Number.isFinite(ms))return;
    const targetU=Math.round(C.clamp(ms,0,dur)/dur*C.TIMELINE_BASIS);
    history();
    const updated=C.resizeProceduralEffectClip(tl,clip,'end',targetU);
    clip.startU=updated.startU;clip.endU=updated.endU;clip.fromFrameId=null;clip.toFrameId=null;
    changed('已更新程序化特效结束时间');
  });
  bind('tl-proc-from-frame','change',e=>{
    const clip=selectedProceduralEffect();if(!clip||!e.target.value)return;
    const tl=state.lib.timeline,frames=tl.frames||[],fromIdx=frames.findIndex(f=>f.id===e.target.value);
    if(fromIdx<0)return;
    history();
    const updated=C.resizeProceduralEffectClip(tl,clip,'start',frames[fromIdx].u);
    clip.startU=updated.startU;clip.endU=updated.endU;clip.fromFrameId=frames[fromIdx].id;clip.toFrameId=null;
    changed('已将起始时间对齐到关键帧');
  });
  bind('tl-proc-to-frame','change',e=>{
    const clip=selectedProceduralEffect();if(!clip||!e.target.value)return;
    const tl=state.lib.timeline,frames=tl.frames||[],toIdx=frames.findIndex(f=>f.id===e.target.value);
    if(toIdx<0)return;
    history();
    const updated=C.resizeProceduralEffectClip(tl,clip,'end',frames[toIdx].u);
    clip.startU=updated.startU;clip.endU=updated.endU;clip.toFrameId=frames[toIdx].id;clip.fromFrameId=null;
    changed('已将结束时间对齐到关键帧');
  });
  bind('tl-proc-layer','change',e=>{const clip=selectedProceduralEffect();if(!clip)return;history();clip.layer=e.target.value==='front'?'front':'behind';changed('已调整程序化特效显示层级');});
  let procSliderHistoryPushed=false;
  bind('tl-proc-tail','input',e=>{const clip=selectedProceduralEffect();if(!clip)return;if(!procSliderHistoryPushed){history();procSliderHistoryPushed=true;}clip.tailMs=C.clamp(Math.round(Number(e.target.value)||0),0,500);q('tl-proc-tail-val').textContent=`${clip.tailMs} ms`;state.generation++;schedule();renderTimelineEffectAxis();drawTimelinePreview();syncStatus();});
  bind('tl-proc-tail','change',()=>{procSliderHistoryPushed=false;if(selectedProceduralEffect())changed('已调整余韵时长');});
  bind('tl-proc-opacity','input',e=>{const clip=selectedProceduralEffect();if(!clip)return;if(!procSliderHistoryPushed){history();procSliderHistoryPushed=true;}clip.opacity=Number(C.clamp(Number(e.target.value)/100,.05,1).toFixed(2));q('tl-proc-opacity-val').textContent=`${Math.round(clip.opacity*100)}%`;state.generation++;schedule();drawTimelinePreview();syncStatus();});
  bind('tl-proc-opacity','change',()=>{procSliderHistoryPushed=false;if(selectedProceduralEffect())changed('已调整程序化特效透明度');});
  q('tl-proc-swatches')?.addEventListener('click',e=>{
    const btn=e.target.closest('[data-proc-swatch]');if(!btn)return;
    const sw=(C.PROCEDURAL_EFFECT_COLOR_SWATCHES||[]).find(item=>item.id===btn.dataset.procSwatch);
    const clip=selectedProceduralEffect();if(!sw||!clip)return;
    history();clip.color=sw.color;clip.secondaryColor=sw.secondary;changed(`已切换配色为“${sw.label}”`);
  });
  bind('tl-proc-color','input',e=>{const clip=selectedProceduralEffect();if(!clip)return;if(!procSliderHistoryPushed){history();procSliderHistoryPushed=true;}clip.color=e.target.value;state.generation++;schedule();renderTimelineEffectAxis();drawTimelinePreview();syncStatus();});
  bind('tl-proc-color','change',()=>{procSliderHistoryPushed=false;if(selectedProceduralEffect())changed('已调整程序化特效主色');});
  bind('tl-proc-secondary','input',e=>{const clip=selectedProceduralEffect();if(!clip)return;if(!procSliderHistoryPushed){history();procSliderHistoryPushed=true;}clip.secondaryColor=e.target.value;state.generation++;schedule();drawTimelinePreview();syncStatus();});
  bind('tl-proc-secondary','change',()=>{procSliderHistoryPushed=false;if(selectedProceduralEffect())changed('已调整程序化特效高光色');});
  q('tl-proc-params')?.addEventListener('input',e=>{
    const clip=selectedProceduralEffect();if(!clip)return;
    const range=e.target.closest('[data-proc-param]');if(!range)return;
    const key=range.dataset.procParam;const raw=Number(range.value);
    if(!procSliderHistoryPushed){history();procSliderHistoryPushed=true;}
    const pctKeys=['scaleDecay','widthScale','width','lengthScale','spread','minOpacity','fadeOutAt','fadeInAt'];
    const val=pctKeys.includes(key)?Number((raw/100).toFixed(3)):Math.round(raw);
    clip.params={...clip.params,[key]:val};
    const out=q('tl-proc-params').querySelector(`[data-proc-param-out="${CSS.escape(key)}"]`);
    if(out){const unit=out.textContent.replace(/^[-+\d.]+/,'');out.textContent=`${raw}${unit}`;}
    state.generation++;schedule();drawTimelinePreview();syncStatus();
  });
  q('tl-proc-params')?.addEventListener('change',e=>{
    const clip=selectedProceduralEffect();if(!clip)return;
    if(e.target.closest('[data-proc-param]')){procSliderHistoryPushed=false;changed('已更新程序化特效参数');return;}
    const chk=e.target.closest('[data-proc-param-check]');
    if(chk){history();clip.params={...clip.params,[chk.dataset.procParamCheck]:chk.checked};changed('已更新程序化特效参数');return;}
    const sel=e.target.closest('[data-proc-param-select]');
    if(sel){history();clip.params={...clip.params,[sel.dataset.procParamSelect]:sel.value};changed('已更新程序化特效参数');}
  });
  bind('tl-proc-up','click',()=>{const list=proceduralEffects(),i=list.findIndex(item=>item.id===state.selectedProceduralEffectId);if(i<0||i>=list.length-1)return;history();[list[i],list[i+1]]=[list[i+1],list[i]];changed('已上移程序化特效');});
  bind('tl-proc-down','click',()=>{const list=proceduralEffects(),i=list.findIndex(item=>item.id===state.selectedProceduralEffectId);if(i<=0)return;history();[list[i-1],list[i]]=[list[i],list[i-1]];changed('已下移程序化特效');});
  bind('tl-proc-duplicate','click',()=>{const clip=selectedProceduralEffect();if(!clip)return;history();const clone=C.normalizeProceduralEffectClip({...C.copy(clip),id:uid('proc_fx'),name:(clip.name+' 副本').slice(0,80)});proceduralEffects().push(clone);state.selectedProceduralEffectId=clone.id;changed('已复制程序化特效');});
  bind('tl-proc-remove','click',()=>{const list=proceduralEffects(),i=list.findIndex(item=>item.id===state.selectedProceduralEffectId);if(i<0)return;history();const removed=list.splice(i,1)[0];state.selectedProceduralEffectId=list[Math.min(i,list.length-1)]?.id||null;changed('已删除程序化特效“'+(removed?.name||'')+'”');});

  // =========================================================================
  // Module 2: Weapon Asset Workspace (武器素材工作区：握点 / 刃根 / 刃尖标定 + 试挥预览)
  // =========================================================================
  function selectedWeaponWorkspaceAsset(){
    const list=assetsForKind('weapon');
    if(!list.length){state.weaponEditorAssetId=null;return null;}
    let asset=state.weaponEditorAssetId?state.assets[state.weaponEditorAssetId]:null;
    if(!asset||(asset.kind||'weapon')!=='weapon'){asset=list[0];state.weaponEditorAssetId=asset.id;}
    return asset;
  }
  function activeWeaponEditorPoints(asset){
    if(!asset)return null;
    if(state.weaponEditorDraftPoints&&state.weaponEditorDraftPoints.assetId===asset.id){
      return state.weaponEditorDraftPoints;
    }
    const resolved=C.resolveWeaponTrailPoints(asset,assetContentBounds(asset));
    return {assetId:asset.id,pivot:C.copy(resolved.pivot),trailStart:C.copy(resolved.trailStart),trailEnd:C.copy(resolved.trailEnd),configured:resolved.configured};
  }
  function weaponEditorGeometry(asset){
    const stage=q('wa-stage');
    const rect=stage?.getBoundingClientRect();
    const width=Math.max(460,Math.round(rect?.width||640)),height=Math.max(320,Math.round(rect?.height||420));
    const vb=assetViewBox(asset),vw=Math.max(1,vb[2]),vh=Math.max(1,vb[3]);
    const padX=state.weaponEditorSwing?width*0.26:width*0.18,padY=state.weaponEditorSwing?height*0.26:height*0.18;
    const scale=Math.min((width-padX*2)/vw,(height-padY*2)/vh);
    const drawW=vw*scale,drawH=vh*scale;
    const ox=(width-drawW)/2,oy=(height-drawH)/2;
    return {width,height,vb,vw,vh,scale,ox,oy,drawW,drawH,
      toScreen:pt=>({x:ox+C.clamp(pt.x,0,1)*drawW,y:oy+C.clamp(pt.y,0,1)*drawH}),
      fromScreen:pt=>({x:Number(C.clamp((pt.x-ox)/Math.max(1,drawW),0,1).toFixed(4)),y:Number(C.clamp((pt.y-oy)/Math.max(1,drawH),0,1).toFixed(4))})
    };
  }
  async function persistWeaponEditorPoints(asset,pts,markConfigured=true){
    if(!asset||!pts)return;
    const payload={
      kind:'weapon',
      id:asset.id,
      pivot:{x:Number(C.clamp(pts.pivot.x,0,1).toFixed(4)),y:Number(C.clamp(pts.pivot.y,0,1).toFixed(4))},
      trailStart:{x:Number(C.clamp(pts.trailStart.x,0,1).toFixed(4)),y:Number(C.clamp(pts.trailStart.y,0,1).toFixed(4))},
      trailEnd:{x:Number(C.clamp(pts.trailEnd.x,0,1).toFixed(4)),y:Number(C.clamp(pts.trailEnd.y,0,1).toFixed(4))},
      pointsConfigured:Boolean(markConfigured)
    };
    const saver=native?.updatePaperdoll2AssetPoints||native?.updatePaperdoll2AssetPivot;
    if(!saver)return;
    const res=await saver(payload);
    if(res?.error){notice(res.error,true);return;}
    state.assets[asset.id]={...asset,...(res.asset||{}),pivot:payload.pivot,trailStart:payload.trailStart,trailEnd:payload.trailEnd,pointsConfigured:payload.pointsConfigured,kind:'weapon'};
    state.weaponEditorDraftPoints=null;
    renderWeaponWorkspace();
    if(q('weapon-gallery')&&!q('weapon-gallery').hidden)renderWeaponGallery();
    notice(`已自动保存“${asset.name||asset.id}”的握点与刃段点位`);
  }
  function renderWeaponWorkspace(){
    const grid=q('wa-grid');if(!grid)return;
    const rawQuery=q('wa-search')?.value.trim()||'',tokens=searchTokens(rawQuery);
    const allWeapons=assetsForKind('weapon');
    const unconfiguredCount=allWeapons.filter(a=>!a.pointsConfigured).length;
    const assets=allWeapons.filter(a=>matchesSearchTokens(`${a.name||''} ${a.id||''}`,tokens));
    if(q('wa-count'))q('wa-count').textContent=unconfiguredCount>0?`${allWeapons.length} 个素材 · ${unconfiguredCount} 个待标点`:`${allWeapons.length} 个素材 · 全部已标点`;
    const active=selectedWeaponWorkspaceAsset();
    grid.replaceChildren();
    if(!assets.length){
      const empty=document.createElement('p');empty.className='sf-empty sf-pose-gallery-empty';
      empty.textContent=rawQuery?'没有匹配的武器素材':'暂无武器素材，点击上方「导入 SVG」添加';
      grid.append(empty);
    }else{
      const cardGrid=document.createElement('div');cardGrid.className='sf-wa-card-grid';
      for(const asset of assets){
        const uses=countWeaponAssetReferences(asset.id);
        const card=document.createElement('div');card.className='sf-weapon-gallery-card sf-wa-card'+(asset.id===active?.id?' sf-selected':'');
        const mainBtn=document.createElement('button');mainBtn.type='button';mainBtn.className='sf-pose-card sf-weapon-card-main';mainBtn.dataset.waSelect=asset.id;
        const thumb=document.createElement('div');thumb.className='sf-pose-card-thumb sf-tl-effect-card-thumb';
        thumb.append(getCachedTimelineEffectThumbSvg(asset));
        if(!asset.pointsConfigured){
          const badge=document.createElement('span');badge.className='sf-asset-unconfigured-badge';badge.textContent='待标点';badge.title='尚未标定握点、刃根与刃尖';thumb.append(badge);
        }
        const caption=document.createElement('div');caption.className='sf-pose-card-caption';
        caption.innerHTML=`<span class="sf-pose-card-name">${esc(asset.name||asset.id)}</span><small class="sf-pose-card-path">${uses?`引用 ${uses} 处`:'未引用'}</small>`;
        mainBtn.append(thumb,caption);
        const actions=document.createElement('div');actions.className='sf-weapon-card-actions';
        actions.innerHTML=`<button type="button" data-wa-rename="${esc(asset.id)}">改名</button><button type="button" class="sf-danger" data-wa-delete="${esc(asset.id)}">删除</button>`;
        card.append(mainBtn,actions);
        cardGrid.append(card);
      }
      grid.append(cardGrid);
    }
    const emptyNote=q('wa-empty'),coordsBar=q('wa-coords'),pill=q('wa-status-pill');
    const hasAsset=Boolean(active);
    if(emptyNote)emptyNote.hidden=hasAsset;
    if(coordsBar)coordsBar.hidden=!hasAsset;
    for(const btnId of ['wa-swing-toggle','wa-confirm-points','wa-reset-points','wa-sync-pivot']){
      if(q(btnId))q(btnId).disabled=!hasAsset;
    }
    if(q('wa-title'))q('wa-title').textContent=active?(active.name||active.id):'未选择武器';
    if(pill){
      pill.hidden=!hasAsset;
      if(active){
        pill.textContent=active.pointsConfigured?'已标定':'待标点（自动估算）';
        pill.className='sf-wa-status-pill '+(active.pointsConfigured?'sf-wa-pill-ok':'sf-wa-pill-warn');
      }
    }
    renderWeaponEditorCanvas();
  }
  function renderWeaponEditorCanvas(){
    const stage=q('wa-stage');if(!stage)return;
    stage.replaceChildren();
    const asset=selectedWeaponWorkspaceAsset();
    if(!asset)return;
    const pts=activeWeaponEditorPoints(asset);
    const geom=weaponEditorGeometry(asset);
    stage.setAttribute('viewBox',`0 0 ${geom.width} ${geom.height}`);
    // Sync coordinate inputs
    const syncNum=(id,val)=>{const elInput=q(id);if(elInput&&document.activeElement!==elInput)elInput.value=Number(val).toFixed(2);};
    syncNum('wa-pivot-x',pts.pivot.x);syncNum('wa-pivot-y',pts.pivot.y);
    syncNum('wa-root-x',pts.trailStart.x);syncNum('wa-root-y',pts.trailStart.y);
    syncNum('wa-tip-x',pts.trailEnd.x);syncNum('wa-tip-y',pts.trailEnd.y);

    // Subtle dark studio grid
    const gridG=el('g',{class:'sf-wa-grid-bg','pointer-events':'none'});
    for(let x=40;x<geom.width;x+=40)gridG.append(el('line',{x1:x,y1:0,x2:x,y2:geom.height}));
    for(let y=40;y<geom.height;y+=40)gridG.append(el('line',{x1:0,y1:y,x2:geom.width,y2:y}));
    stage.append(gridG);

    const gripS=geom.toScreen(pts.pivot),rootS=geom.toScreen(pts.trailStart),tipS=geom.toScreen(pts.trailEnd);
    let swingDeg=0;
    if(state.weaponEditorSwing&&window.Paperdoll2Vfx){
      const elapsed=(performance.now()-(state.weaponEditorSwingStart||0))%1150;
      const rawPhase=C.clamp(elapsed/720,0,1);
      // Smooth ease-out-in slash cadence
      const sweepPhase=rawPhase<1?(1-Math.pow(1-rawPhase,2.2)):1;
      swingDeg=-72+(68-(-72))*sweepPhase;
      const fadeOut=elapsed>720?C.clamp(1-(elapsed-720)/360,0,1):1;
      const rib=window.Paperdoll2Vfx.renderWeaponSwingRibbon(
        document,gripS,
        {x:tipS.x-gripS.x,y:tipS.y-gripS.y},
        {x:rootS.x-gripS.x,y:rootS.y-gripS.y},
        sweepPhase,
        {color:'#63d3cd',secondaryColor:'#f5ffff',opacity:0.92*fadeOut}
      );
      if(rib)stage.append(rib);
    }

    // Weapon SVG preview (rotates around grip when swing preview is active)
    const weaponWrap=el('g',{
      class:'sf-wa-weapon-art',
      ...(state.weaponEditorSwing?{transform:`rotate(${swingDeg.toFixed(2)} ${gripS.x.toFixed(2)} ${gripS.y.toFixed(2)})`}:{})
    });
    if(!state.weaponEditorSwing){
      weaponWrap.append(el('rect',{x:geom.ox,y:geom.oy,width:geom.drawW,height:geom.drawH,class:'sf-wa-vb-frame','pointer-events':'none'}));
    }
    const tpl=parsedSvgTemplate(asset.svg);
    if(tpl){
      const copyRoot=document.importNode(tpl,true);
      copyRoot.setAttribute('x',String(geom.ox));
      copyRoot.setAttribute('y',String(geom.oy));
      copyRoot.setAttribute('width',String(geom.drawW));
      copyRoot.setAttribute('height',String(geom.drawH));
      copyRoot.setAttribute('overflow','visible');
      isolateSvgIds(copyRoot);
      weaponWrap.append(copyRoot);
    }
    stage.append(weaponWrap);

    if(!state.weaponEditorSwing){
      // Highlighted blade trail segment (Root -> Tip)
      stage.append(el('line',{x1:rootS.x,y1:rootS.y,x2:tipS.x,y2:tipS.y,class:'sf-wa-blade-glow','pointer-events':'none'}));
      stage.append(el('line',{x1:rootS.x,y1:rootS.y,x2:tipS.x,y2:tipS.y,class:'sf-wa-blade-line','pointer-events':'none'}));
      // Subtle dashed grip-to-root reference line
      stage.append(el('line',{x1:gripS.x,y1:gripS.y,x2:rootS.x,y2:rootS.y,class:'sf-wa-grip-line','pointer-events':'none'}));

      const drawHandle=(key,pt,label,cls)=>{
        const g=el('g',{class:`sf-wa-handle ${cls}`,'data-wa-handle':key});
        g.append(el('circle',{cx:pt.x,cy:pt.y,r:16,class:'sf-wa-handle-hit'}));
        g.append(el('circle',{cx:pt.x,cy:pt.y,r:8,class:'sf-wa-handle-dot'}));
        g.append(el('line',{x1:pt.x-12,y1:pt.y,x2:pt.x+12,y2:pt.y,class:'sf-wa-handle-cross'}));
        g.append(el('line',{x1:pt.x,y1:pt.y-12,x2:pt.x,y2:pt.y+12,class:'sf-wa-handle-cross'}));
        const txt=el('text',{x:pt.x,y:pt.y-16,'text-anchor':'middle',class:'sf-wa-handle-label'});
        txt.textContent=label;
        g.append(txt);
        stage.append(g);
      };
      drawHandle('pivot',gripS,'握点','sf-wa-h-grip');
      drawHandle('trailStart',rootS,'刃根','sf-wa-h-root');
      drawHandle('trailEnd',tipS,'刃尖','sf-wa-h-tip');
    }
  }
  function tickWeaponSwingPreview(){
    if(!state.weaponEditorSwing||state.viewMode!=='weapons'){stopWeaponSwingPreview();return;}
    renderWeaponEditorCanvas();
    state.weaponEditorSwingRaf=requestAnimationFrame(tickWeaponSwingPreview);
  }
  bind('wa-search','input',renderWeaponWorkspace);
  bind('wa-import','click',()=>q('weapon-file')?.click());
  bind('wa-swing-toggle','click',()=>{
    if(!selectedWeaponWorkspaceAsset())return;
    if(state.weaponEditorSwing){stopWeaponSwingPreview();renderWeaponEditorCanvas();return;}
    state.weaponEditorSwing=true;state.weaponEditorSwingStart=performance.now();
    q('wa-swing-toggle').setAttribute('aria-pressed','true');q('wa-swing-toggle').classList.add('sf-active');
    tickWeaponSwingPreview();
  });
  bind('wa-confirm-points','click',async()=>{
    const asset=selectedWeaponWorkspaceAsset();if(!asset)return;
    await persistWeaponEditorPoints(asset,activeWeaponEditorPoints(asset),true);
  });
  bind('wa-reset-points','click',async()=>{
    const asset=selectedWeaponWorkspaceAsset();if(!asset)return;
    const est=C.resolveWeaponTrailPoints({...asset,trailStart:null,trailEnd:null,pointsConfigured:false},assetContentBounds(asset));
    const next={assetId:asset.id,pivot:est.pivot,trailStart:est.trailStart,trailEnd:est.trailEnd,configured:true};
    state.weaponEditorDraftPoints=next;
    await persistWeaponEditorPoints(asset,next,true);
  });
  bind('wa-sync-pivot','click',async()=>{
    const asset=selectedWeaponWorkspaceAsset();if(!asset)return;
    const pts=activeWeaponEditorPoints(asset);
    const uses=countWeaponAssetReferences(asset.id);
    if(!uses){notice('当前没有任何姿势或动作引用该武器，无需同步');return;}
    const answer=await modal('同步握点到已有姿势',`<p>将把 <strong>${esc(asset.name||asset.id)}</strong> 的当前握点 (${pts.pivot.x.toFixed(2)}, ${pts.pivot.y.toFixed(2)}) 批量写入所有引用该武器的姿势和动作（共 ${uses} 处）。是否继续？</p>`,[{value:'sync',label:'确认同步',primary:true},cancel]);
    if(answer.result!=='sync')return;
    history();
    const updateSnap=snap=>{
      for(const att of snap?.attachments||[]){
        if((att.kind||'weapon')==='weapon'&&att.assetId===asset.id)att.pivot=C.copy(pts.pivot);
      }
    };
    updateSnap(state.lib.draft);
    for(const n of state.lib.nodes||[])if(n.type==='pose')updateSnap(n.snapshot);
    for(const f of state.lib.timeline?.frames||[])updateSnap(f);
    for(const act of state.lib.timelineActions||[])for(const f of act.timeline?.frames||[])updateSnap(f);
    changed(`已将“${asset.name||asset.id}”的握点同步到 ${uses} 处姿势/动作实例`);
  });
  q('wa-grid')?.addEventListener('click',async e=>{
    const sel=e.target.closest('[data-wa-select]');
    if(sel){state.weaponEditorAssetId=sel.dataset.waSelect;state.weaponEditorDraftPoints=null;stopWeaponSwingPreview();renderWeaponWorkspace();return;}
    const ren=e.target.closest('[data-wa-rename]');
    if(ren){q('weapon-library').value=ren.dataset.waRename;state.weaponAssetId=ren.dataset.waRename;state.weaponEditorAssetId=ren.dataset.waRename;q('weapon-rename-asset').click();return;}
    const del=e.target.closest('[data-wa-delete]');
    if(del){await deleteWeaponAsset(del.dataset.waDelete).catch(err=>notice(err.message,true));renderWeaponWorkspace();}
  });
  for(const [id,ptKey,axis] of [['wa-pivot-x','pivot','x'],['wa-pivot-y','pivot','y'],['wa-root-x','trailStart','x'],['wa-root-y','trailStart','y'],['wa-tip-x','trailEnd','x'],['wa-tip-y','trailEnd','y']]){
    bind(id,'change',async e=>{
      const asset=selectedWeaponWorkspaceAsset();if(!asset)return;
      const v=Number(e.target.value);if(!Number.isFinite(v))return;
      const pts=activeWeaponEditorPoints(asset);
      pts[ptKey]={...pts[ptKey],[axis]:C.clamp(v,0,1)};
      state.weaponEditorDraftPoints=pts;
      await persistWeaponEditorPoints(asset,pts,true);
    });
  }
  q('wa-stage')?.addEventListener('pointerdown',e=>{
    const handle=e.target.closest('[data-wa-handle]');if(!handle||state.weaponEditorSwing)return;
    const asset=selectedWeaponWorkspaceAsset();if(!asset)return;
    e.preventDefault();
    const pts=activeWeaponEditorPoints(asset);
    state.weaponEditorDraftPoints=pts;
    state.weaponEditorDrag={pointerId:e.pointerId,assetId:asset.id,key:handle.dataset.waHandle};
    try{q('wa-stage').setPointerCapture(e.pointerId);}catch(_){}
  });
  q('wa-stage')?.addEventListener('pointermove',e=>{
    const drag=state.weaponEditorDrag;if(!drag||e.pointerId!==drag.pointerId)return;
    const asset=state.assets[drag.assetId];if(!asset)return;
    const stage=q('wa-stage'),rect=stage.getBoundingClientRect();if(!rect.width||!rect.height)return;
    const geom=weaponEditorGeometry(asset);
    const sx=(e.clientX-rect.left)/rect.width*geom.width;
    const sy=(e.clientY-rect.top)/rect.height*geom.height;
    const norm=geom.fromScreen({x:sx,y:sy});
    const pts=activeWeaponEditorPoints(asset);
    pts[drag.key]=norm;
    state.weaponEditorDraftPoints=pts;
    renderWeaponEditorCanvas();
    e.preventDefault();
  });
  const finishWeaponHandleDrag=async e=>{
    const drag=state.weaponEditorDrag;if(!drag||e.pointerId!==drag.pointerId)return;
    state.weaponEditorDrag=null;
    try{q('wa-stage').releasePointerCapture(e.pointerId);}catch(_){}
    const asset=state.assets[drag.assetId],pts=state.weaponEditorDraftPoints;
    if(asset&&pts)await persistWeaponEditorPoints(asset,pts,true);
  };
  q('wa-stage')?.addEventListener('pointerup',finishWeaponHandleDrag);
  q('wa-stage')?.addEventListener('pointercancel',e=>{
    const drag=state.weaponEditorDrag;if(!drag||e.pointerId!==drag.pointerId)return;
    state.weaponEditorDrag=null;state.weaponEditorDraftPoints=null;
    try{q('wa-stage').releasePointerCapture(e.pointerId);}catch(_){}
    renderWeaponEditorCanvas();
  });

  // =========================================================================
  // Module 3: Effect Asset Workspace (特效素材工作区：集中浏览、分组管理、预览)
  // =========================================================================
  function countEffectAssetReferences(assetId){
    let total=0;
    const checkSnap=snap=>{for(const att of snap?.attachments||[])if(att.kind==='effect'&&att.assetId===assetId)total++;};
    checkSnap(state.lib.draft);
    for(const n of state.lib.nodes||[])if(n.type==='pose')checkSnap(n.snapshot);
    const checkTl=tl=>{
      for(const f of tl?.frames||[])checkSnap(f);
      for(const c of tl?.effects||[])if(c.assetId===assetId)total++;
    };
    checkTl(state.lib.timeline);
    for(const act of state.lib.timelineActions||[])checkTl(act.timeline);
    return total;
  }
  function renderEffectWorkspace(){
    const grid=q('ea-grid');if(!grid)return;
    const catalog=timelineEffectCatalog(),assets=timelineEffectAssets();
    const rawQuery=q('ea-search')?.value.trim()||'',tokens=searchTokens(rawQuery),query=Boolean(tokens.length);
    const items=tlEffectCatalogItems(assets),byId=new Map(assets.map(a=>[a.id,a]));
    if(state.effectWorkspaceFolderId&&!catalog.groups.some(g=>g.id===state.effectWorkspaceFolderId))state.effectWorkspaceFolderId=null;
    if(state.effectWorkspaceAssetId&&!byId.has(state.effectWorkspaceAssetId))state.effectWorkspaceAssetId=null;
    if(!state.effectWorkspaceAssetId&&assets.length)state.effectWorkspaceAssetId=assets[0].id;
    if(q('ea-count'))q('ea-count').textContent=`${assets.length} 个素材`;

    const bc=q('ea-breadcrumb');
    if(bc){
      if(query){
        bc.innerHTML=`<button type="button" class="sf-bc-item" data-ea-folder="">全部素材</button><span class="sf-bc-sep" aria-hidden="true">/</span><span class="sf-bc-current">搜索“${esc(rawQuery)}”</span>`;
      }else{
        const ancestors=tlEffectGroupAncestors(state.effectWorkspaceFolderId);
        const parts=[`<button type="button" class="sf-bc-item${!ancestors.length?' sf-current':''}" data-ea-folder="">全部素材</button>`];
        ancestors.forEach((grp,idx)=>{
          parts.push('<span class="sf-bc-sep" aria-hidden="true">/</span>');
          parts.push(`<button type="button" class="sf-bc-item${idx===ancestors.length-1?' sf-current':''}" data-ea-folder="${esc(grp.id)}">${esc(grp.name)}</button>`);
        });
        if(ancestors.length){
          const upId=ancestors.length>=2?ancestors[ancestors.length-2].id:'';
          parts.unshift(`<button type="button" class="sf-bc-back" data-ea-folder="${esc(upId)}" title="返回上一级">← 上一级</button>`);
        }
        bc.innerHTML=parts.join('');
      }
    }

    grid.replaceChildren();
    let folders=[],shownItems=[];
    if(query){
      folders=catalog.groups.filter(g=>matchesSearchTokens(tlEffectGroupPathName(g.id),tokens));
      shownItems=items.filter(item=>matchesSearchTokens(tlEffectAssetPathName(item.assetId),tokens));
    }else{
      folders=catalog.groups.filter(g=>tlEffectGroupParent(g)===state.effectWorkspaceFolderId);
      const validIds=new Set(catalog.groups.map(g=>g.id));
      shownItems=items.filter(item=>(item.groupId&&validIds.has(item.groupId)?item.groupId:null)===state.effectWorkspaceFolderId);
    }
    if(folders.length){
      const fg=document.createElement('div');fg.className='sf-pose-folder-grid sf-tl-effect-folder-grid';
      for(const grp of folders){
        const desc=tlEffectGroupDescendantAssets(grp.id,items,byId);
        const btn=document.createElement('button');btn.type='button';btn.className='sf-pose-folder-card sf-tl-effect-folder-card';btn.dataset.eaFolder=grp.id;
        const preview=document.createElement('div');preview.className='sf-pose-folder-preview sf-tl-effect-folder-preview';
        const mosaic=document.createElement('div');mosaic.className='sf-tl-effect-mosaic';
        for(let i=0;i<4;i++){const cell=document.createElement('div');cell.className='sf-tl-effect-mosaic-cell'+(desc[i]?'':' sf-empty-slot');if(desc[i])cell.append(getCachedTimelineEffectThumbSvg(desc[i]));mosaic.append(cell);}
        preview.append(mosaic);
        const meta=document.createElement('div');meta.className='sf-pose-folder-meta';
        meta.innerHTML=`<span class="sf-pose-folder-icon" aria-hidden="true">📁</span><span class="sf-tl-effect-folder-text"><span class="sf-pose-folder-name">${esc(grp.name)}</span></span><span class="sf-pose-folder-count">${desc.length} 项</span>`;
        btn.append(preview,meta);fg.append(btn);
      }
      grid.append(fg);
    }
    if(shownItems.length){
      const cg=document.createElement('div');cg.className='sf-pose-card-grid sf-tl-effect-card-grid';
      for(const item of shownItems){
        const asset=byId.get(item.assetId);if(!asset)continue;
        const btn=document.createElement('button');btn.type='button';btn.className='sf-pose-card sf-tl-effect-card'+(asset.id===state.effectWorkspaceAssetId?' sf-selected':'');btn.dataset.eaSelect=asset.id;
        const thumb=document.createElement('div');thumb.className='sf-pose-card-thumb sf-tl-effect-card-thumb';
        thumb.append(getCachedTimelineEffectThumbSvg(asset));
        const cap=document.createElement('div');cap.className='sf-pose-card-caption';
        cap.innerHTML=`<span class="sf-pose-card-name">${esc(asset.name||asset.id)}</span>`;
        btn.append(thumb,cap);cg.append(btn);
      }
      grid.append(cg);
    }
    if(!folders.length&&!shownItems.length){
      const empty=document.createElement('p');empty.className='sf-empty sf-pose-gallery-empty';
      empty.textContent=query?'没有匹配的特效素材':'当前分组暂无特效素材，点击上方「导入 SVG」或「新建分组」';
      grid.append(empty);
    }
    renderEffectWorkspacePreview();
  }
  function renderEffectWorkspacePreview(){
    const stage=q('ea-preview-svg'),empty=q('ea-preview-empty'),meta=q('ea-preview-meta'),actions=q('ea-preview-actions'),nameEl=q('ea-preview-name');
    if(!stage)return;
    stage.replaceChildren();
    const asset=state.effectWorkspaceAssetId?state.assets[state.effectWorkspaceAssetId]:null;
    const valid=asset&&isEffectAsset(asset);
    if(empty)empty.hidden=Boolean(valid);
    if(meta)meta.hidden=!valid;
    if(actions)actions.hidden=!valid;
    if(nameEl)nameEl.textContent=valid?(asset.name||asset.id):'素材预览';
    if(!valid)return;
    const vb=assetViewBox(asset),bb=assetContentBounds(asset);
    const pad=Math.max(bb.width,bb.height)*0.14;
    stage.setAttribute('viewBox',`${bb.x-pad} ${bb.y-pad} ${bb.width+pad*2} ${bb.height+pad*2}`);
    const tpl=parsedSvgTemplate(asset.svg);
    if(tpl){
      const copyRoot=document.importNode(tpl,true);
      copyRoot.setAttribute('x',String(vb[0]));copyRoot.setAttribute('y',String(vb[1]));
      copyRoot.setAttribute('width',String(vb[2]));copyRoot.setAttribute('height',String(vb[3]));
      copyRoot.setAttribute('overflow','visible');
      isolateSvgIds(copyRoot);
      stage.append(copyRoot);
    }
    const uses=countEffectAssetReferences(asset.id);
    const pathLabel=tlEffectAssetPathName(asset.id)||asset.name;
    const kb=asset.bytes?`${(asset.bytes/1024).toFixed(1)} KB`:'—';
    meta.innerHTML=`<div><span>所属路径</span><strong>${esc(pathLabel)}</strong></div>
      <div><span>画布尺寸</span><strong>${Math.round(vb[2])} × ${Math.round(vb[3])}</strong></div>
      <div><span>实际内容区</span><strong>${Math.round(bb.width)} × ${Math.round(bb.height)}</strong></div>
      <div><span>文件体积</span><strong>${esc(kb)}</strong></div>
      <div><span>当前引用</span><strong>${uses?`${uses} 处`:'未引用'}</strong></div>`;
  }
  bind('ea-search','input',renderEffectWorkspace);
  bind('ea-import','click',()=>{tlEffectFolderId=state.effectWorkspaceFolderId;q('tl-effect-file')?.click();});
  bind('ea-new-group','click',()=>{tlEffectFolderId=state.effectWorkspaceFolderId;createTimelineEffectGroup(state.effectWorkspaceFolderId).then(()=>renderEffectWorkspace()).catch(err=>notice(err.message,true));});
  q('ea-breadcrumb')?.addEventListener('click',e=>{const btn=e.target.closest('[data-ea-folder]');if(!btn)return;state.effectWorkspaceFolderId=btn.dataset.eaFolder||null;q('ea-search').value='';renderEffectWorkspace();});
  q('ea-grid')?.addEventListener('click',e=>{
    const folder=e.target.closest('[data-ea-folder]');
    if(folder){state.effectWorkspaceFolderId=folder.dataset.eaFolder||null;q('ea-search').value='';renderEffectWorkspace();return;}
    const card=e.target.closest('[data-ea-select]');
    if(card){state.effectWorkspaceAssetId=card.dataset.eaSelect;renderEffectWorkspace();}
  });
  bind('ea-rename','click',async()=>{if(!state.effectWorkspaceAssetId)return;await renameTimelineEffectAsset(state.effectWorkspaceAssetId).catch(err=>notice(err.message,true));renderEffectWorkspace();});
  bind('ea-move','click',async()=>{if(!state.effectWorkspaceAssetId)return;await moveTimelineEffectAsset(state.effectWorkspaceAssetId).catch(err=>notice(err.message,true));renderEffectWorkspace();});
  bind('ea-delete','click',async()=>{if(!state.effectWorkspaceAssetId)return;await deleteTimelineEffectAsset(state.effectWorkspaceAssetId).catch(err=>notice(err.message,true));renderEffectWorkspace();});

  document.addEventListener('keydown',e=>{
    if(root.hidden||!root.closest('.app-page')?.classList.contains('active')||q('dialog').open)return;
    const modifier=e.metaKey||e.ctrlKey;
    if(e.key==='Escape'&&q('tl-proc-library')&&!q('tl-proc-library').hidden){e.preventDefault();e.stopPropagation();setProceduralLibraryOpen(false,true);return;}
    if(e.key==='Escape'&&q('weapon-gallery')&&!q('weapon-gallery').hidden){e.preventDefault();e.stopPropagation();setWeaponGalleryOpen(false,true);return;}
    if(state.effectGradientDrag&&e.key==='Escape'){e.preventDefault();endEffectGradientDrag({pointerId:state.effectGradientDrag.pointerId},true);notice('已取消本次渐隐拖线');return;}
    if(state.effectGradientDrawMode&&e.key==='Escape'){e.preventDefault();state.effectGradientDrawMode=false;renderWeapons();draw();notice('已退出渐隐拖线');return;}
    if(state.weaponTransformMode&&e.key==='Escape'){e.preventDefault();cancelWeaponTransform();notice('已取消自由变换');return;}
    if(state.weaponTransformMode&&e.key==='Enter'){e.preventDefault();commitWeaponTransform();notice('已应用自由变换');return;}
    if(modifier&&e.key.toLowerCase()==='s'){e.preventDefault();if(state.viewMode==='timeline')saveTimelineAction();else savePose();return;}
    if(modifier&&!isTextEditingTarget(e.target)){
      if(e.key.toLowerCase()==='t'&&state.viewMode==='skeleton'&&selectedAttachment()){e.preventDefault();if(!state.weaponTransformMode){enterWeaponTransform();notice('已进入自由变换模式');}}
      else if(e.key.toLowerCase()==='z'){e.preventDefault();undo(e.shiftKey);}
      else if(e.key.toLowerCase()==='y'){e.preventDefault();undo(true);}
      return;
    }
    if(state.viewMode==='skeleton'&&state.ready&&!state.blocked&&!state.playing&&!modifier&&!e.altKey&&!isTextEditingTarget(e.target)&&q('frame-pose-picker').hidden&&q('tl-effect-library').hidden&&(!q('weapon-gallery')||q('weapon-gallery').hidden)){
      if((e.code==='Space'||e.key===' ')&&!e.isComposing){
        e.preventDefault();
        if(!state.spacePanning){state.spacePanning=true;svg.classList.add('sf-stage-pan-ready');}
        return;
      }
      if(e.key==='Delete'||e.key==='Backspace'){
        const att=selectedAttachment();
        if(att&&!att.locked){e.preventDefault();deleteAttachmentInstance(attachmentKind(att),att.id);}
        return;
      }
      if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)){
        const step=e.shiftKey?10:1,dx=e.key==='ArrowLeft'?-step:e.key==='ArrowRight'?step:0,dy=e.key==='ArrowUp'?-step:e.key==='ArrowDown'?step:0;
        const att=selectedAttachment();
        if(att){
          if(att.locked||(att.binding?.mode==='bone'&&att.binding?.pinToSocket===true))return;
          e.preventDefault();history();
          att.transform=C.normalizeAttachmentTransform({...att.transform,x:Number(((att.transform.x||0)+dx).toFixed(2)),y:Number(((att.transform.y||0)+dy).toFixed(2))});
          edited();
        }else{
          e.preventDefault();history();const p=current();
          p.x=C.clamp(p.x+dx,-10000,10000);p.y=C.clamp(p.y+dy,-10000,10000);
          edited();
        }
      }
    }
  });
  document.addEventListener('keyup',e=>{if(e.code==='Space'||e.key===' '){if(state.spacePanning){state.spacePanning=false;svg.classList.remove('sf-stage-pan-ready');}}});
  window.addEventListener('blur',()=>{if(state.spacePanning){state.spacePanning=false;svg.classList.remove('sf-stage-pan-ready');}});
  async function loadAttachmentAssets(){
    if(!native?.listPaperdoll2Assets||!native?.loadPaperdoll2Asset)return;
    const listed=await native.listPaperdoll2Assets('all');if(listed?.error)throw new Error(listed.error);const assets=listed?.assets||{};
    state.assets={};for(const item of Array.isArray(assets)?assets:[]){const kind=item.kind==='effect'||item.kind==='timeline_effect'?'effect':'weapon',loaded=await native.loadPaperdoll2Asset(item.id,kind);if(!loaded?.error)state.assets[item.id]={...item,...loaded,kind};}
    const effectList=await native.listPaperdoll2Assets('timeline_effect');
    if(!effectList?.error){
      for(const item of effectList?.assets||[]){
        if(state.assets[item.id])continue;
        const loaded=await native.loadPaperdoll2Asset(item.id,'effect');
        if(!loaded?.error)state.assets[item.id]={...item,...loaded,kind:'effect'};
      }
    }
    const catalog=timelineEffectCatalog();for(const asset of timelineEffectAssets())if(!catalog.items.some(item=>item.assetId===asset.id))catalog.items.push({assetId:asset.id,groupId:null});
  }
  bind('retry','click',async()=>{const loaded=await native.loadPaperdoll2();if(loaded.error)throw new Error(loaded.error);if(loaded.revision!==state.revision){const answer=await modal('火柴人库有更新','<p>其他操作已更新此库。可导出当前草稿后重新读取，或明确用当前窗口内容覆盖新版本。</p>',[{value:'reload',label:'读取磁盘版本',primary:true},{value:'overwrite',label:'用当前内容覆盖'},{value:'export',label:'导出当前草稿'},cancel]);if(answer.result==='export'){const url=URL.createObjectURL(new Blob([JSON.stringify(state.lib,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='火柴人草稿.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return;}if(answer.result==='reload'){state.lib=loaded.library;state.poseDraftBeforePreview=state.viewMode==='timeline'?C.copy(state.lib.draft):null;invalidateTimelineSample();state.timelineActionId=state.lib.activeTimelineId;await loadAttachmentAssets();state.generation++;state.savedGeneration=state.generation;}else if(answer.result!=='overwrite')return;state.revision=loaded.revision;}state.blocked=false;await flush();render();});
  const observer=new ResizeObserver(()=>{const rect=svg.getBoundingClientRect();if(rect.width>0){state.width=Math.max(240,rect.width);state.height=Math.max(300,rect.height);draw();}});observer.observe(svg);
  const previewObserver=new ResizeObserver(()=>{if(state.viewMode==='timeline')drawTimelinePreview();});previewObserver.observe(timelineSvg);
  let effectTrackWidth=0;const effectTrackObserver=new ResizeObserver(entries=>{const width=entries[0]?.contentRect.width||0;if(state.viewMode==='timeline'&&width>0&&Math.abs(width-effectTrackWidth)>=1){effectTrackWidth=width;renderTimelineEffectAxis();}});effectTrackObserver.observe(q('tl-effect-track'));
  window.addEventListener('beforeunload',e=>{if(state.savedGeneration<state.generation||state.persisting){e.preventDefault();e.returnValue='火柴人数据尚未写入磁盘，请稍候';flush();}});
  native?.onPaperdoll2Changed?.(async revision=>{if(revision===state.revision)return;if(state.persisting)return;if(state.savedGeneration<state.generation){state.blocked=true;notice('火柴人库被其他操作更新；当前草稿已保留，请点击重试保存选择处理方式',true);syncStatus();return;}const loaded=await native.loadPaperdoll2();if(!loaded.error&&loaded.revision!==state.revision){state.lib=loaded.library;state.poseDraftBeforePreview=state.viewMode==='timeline'?C.copy(state.lib.draft):null;state.timelineActionId=state.lib.activeTimelineId;state.revision=loaded.revision;state.undo=[];state.redo=[];state.selected=state.lib.draft.sourceId;invalidateTimelineSample();await loadAttachmentAssets();render();notice('已同步最新火柴人库');}});
  async function init(){try{if(!native?.loadPaperdoll2||!native?.executePaperdoll2)throw new Error('需要通过 MUD 策划工具打开此编辑器');const loaded=await native.loadPaperdoll2();if(loaded.error)throw new Error(loaded.error);C.validateLibrary(loaded.library);state.lib=loaded.library;state.poseDraftBeforePreview=state.viewMode==='timeline'?C.copy(state.lib.draft):null;invalidateTimelineSample();state.timelineActionId=state.lib.activeTimelineId;state.revision=loaded.revision;await loadAttachmentAssets();state.ready=true;state.selected=state.lib.draft.sourceId;render();if(state.viewMode==='timeline')requestAnimationFrame(drawTimelinePreview);}catch(error){state.blocked=true;notice(error.message,true);syncStatus();}}
  render();init();
})();
