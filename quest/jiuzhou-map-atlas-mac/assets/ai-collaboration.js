(function () {
  'use strict';
  const button = document.getElementById('ai-collaboration-button');
  const dialog = document.getElementById('ai-collaboration-dialog');
  const status = document.getElementById('ai-collaboration-status');
  const lanToggle = document.getElementById('ai-lan-toggle');
  const workDocumentButton = document.getElementById('ai-work-document');
  const workDocumentDialog = document.getElementById('ai-work-document-dialog');
  const workDocumentContent = document.getElementById('ai-work-document-content');
  if (!button || !dialog || !status) return;

  const scopeLabels = {read: '读取', 'item.write': '物品', 'combat.write': '战斗', 'formula.write': '公式', 'world.write': '地图', 'quest.write': '任务', 'backup.restore': '恢复', admin: '管理'};
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function render(info) {
    if (!info?.enabled) {
      status.innerHTML = '<div><strong class="disabled">接口已撤销</strong></div><div>重新启动应用后会生成新的本机连接令牌。</div>';
      return;
    }
    const scopes = (info.scopes || []).map(scope => `<span class="ai-collaboration-scope">${scopeLabels[scope] || scope}</span>`).join('');
    const addressText = info.lanEnabled ? `${(info.addresses || []).join('、') || info.host}:${info.port}` : `${info.host}:${info.port}`;
    const lanText = info.lanEnabled ? `<div class="enabled">局域网已临时开启，至 ${new Date(info.lanExpiresAt).toLocaleTimeString()} 自动关闭。</div>` : '<div>局域网访问：已关闭</div>';
    status.innerHTML = `<div><strong class="enabled">已启用</strong>　协议 v${info.protocolVersion}</div><div>连接地址：<strong>${addressText}</strong></div>${lanText}<div>当前令牌：<strong>${info.tokenMasked}</strong></div><div>权限范围：</div><div class="ai-collaboration-scope-list">${scopes}</div>`;
    if (lanToggle) { lanToggle.textContent = info.lanEnabled ? '关闭局域网' : '开启局域网 15 分钟'; lanToggle.classList.toggle('danger', Boolean(info.lanEnabled)); }
  }
  async function refresh() {
    try { render(await window.jiuzhouNative?.getAiStatus?.()); await refreshHistory(); }
    catch (error) { status.textContent = `读取失败：${error.message}`; }
  }
  async function refreshHistory() {
    const auditList=document.getElementById('ai-audit-list'),checkpointList=document.getElementById('ai-checkpoint-list');
    try {
      const [audit,checkpointData]=await Promise.all([window.jiuzhouNative?.getAiAudit?.(),window.jiuzhouNative?.getAiCheckpoints?.()]);
      const entries=(audit?.entries||[]).slice(-20).reverse();
      auditList.innerHTML=entries.length?entries.map(entry=>`<div class="ai-collaboration-history-row"><span title="${esc(entry.operationId||entry.type||'操作')}">${esc(entry.operationId||entry.type||'操作')} · ${esc(entry.affectedIds?.length?`${entry.affectedIds.length} 项`:'无对象')}</span><time>${esc(entry.recordedAt?new Date(entry.recordedAt).toLocaleString():'')}</time></div>`).join(''):'<span>暂无操作记录</span>';
      const checkpoints=checkpointData?.checkpoints||[];
      checkpointList.innerHTML=checkpoints.length?checkpoints.slice().reverse().map(entry=>`<div class="ai-collaboration-history-row"><span title="${esc(entry.name||entry.id)}">${esc(entry.name||'未命名检查点')} · r${esc(entry.revision)}</span><time>${esc(entry.createdAt?new Date(entry.createdAt).toLocaleString():'')}</time><button type="button" data-ai-restore="${esc(entry.id)}">恢复</button><button type="button" data-ai-delete="${esc(entry.id)}" class="danger">删除</button></div>`).join(''):'<span>暂无命名检查点</span>';
    } catch (error) { if(auditList) auditList.textContent=`读取失败：${error.message}`; if(checkpointList) checkpointList.textContent='读取失败'; }
  }
  button.addEventListener('click', async () => { dialog.showModal(); await refresh(); });
  workDocumentButton?.addEventListener('click', async () => {
    if (!workDocumentDialog || !workDocumentContent) return;
    workDocumentDialog.showModal();
    workDocumentContent.textContent = '正在读取文档…';
    try {
      const result = await window.jiuzhouNative.getAiWorkDocument();
      workDocumentContent.textContent = result?.content || '文档为空';
    } catch (error) { workDocumentContent.textContent = `读取失败：${error.message}`; }
  });
  document.getElementById('ai-copy-work-document')?.addEventListener('click', async () => {
    try {
      await window.jiuzhouNative.writeClipboard(workDocumentContent?.textContent || '');
      workDocumentContent?.insertAdjacentHTML('beforebegin', '<div class="enabled ai-work-document-copy-note">全文已复制到剪贴板。</div>');
    } catch (error) { workDocumentContent?.insertAdjacentHTML('beforebegin', `<div class="disabled ai-work-document-copy-note">复制失败：${esc(error.message)}</div>`); }
  });
  document.getElementById('ai-copy-connection')?.addEventListener('click', async () => {
    try { await window.jiuzhouNative.copyAiConnection(); status.insertAdjacentHTML('afterbegin', '<div class="enabled">连接信息已复制到剪贴板。</div>'); }
    catch (error) { status.insertAdjacentHTML('afterbegin', `<div class="disabled">复制失败：${error.message}</div>`); }
  });
  document.getElementById('ai-rotate-token')?.addEventListener('click', async () => {
    try { render(await window.jiuzhouNative.rotateAiToken()); status.insertAdjacentHTML('afterbegin', '<div class="enabled">令牌已更新，旧连接已失效。</div>'); }
    catch (error) { status.insertAdjacentHTML('afterbegin', `<div class="disabled">更新失败：${error.message}</div>`); }
  });
  lanToggle?.addEventListener('click', async () => {
    try { const info = await (lanToggle.classList.contains('danger') ? window.jiuzhouNative.disableAiLan() : window.jiuzhouNative.enableAiLan()); render(info); }
    catch (error) { status.insertAdjacentHTML('afterbegin', `<div class="disabled">局域网切换失败：${error.message}</div>`); }
  });
  document.getElementById('ai-revoke-session')?.addEventListener('click', async () => {
    if (!window.confirm('撤销后当前 AI 连接会立即失效，确认继续吗？')) return;
    try { render(await window.jiuzhouNative.revokeAiSession()); }
    catch (error) { status.textContent = `撤销失败：${error.message}`; }
  });
  document.getElementById('ai-refresh-history')?.addEventListener('click', refreshHistory);
  document.getElementById('ai-create-checkpoint')?.addEventListener('click', async () => {
    const name=window.prompt('检查点名称（留空则创建未命名检查点）：','');
    if(name===null) return;
    try { await window.jiuzhouNative.createAiCheckpoint({name,reason:'manual'}); await refreshHistory(); }
    catch (error) { status.insertAdjacentHTML('afterbegin', `<div class="disabled">创建检查点失败：${esc(error.message)}</div>`); }
  });
  document.getElementById('ai-checkpoint-list')?.addEventListener('click', async event => {
    const restore=event.target.closest('[data-ai-restore]'),remove=event.target.closest('[data-ai-delete]');
    try {
      if(restore){ if(!window.confirm('恢复检查点会先自动保存当前状态，确认继续吗？')) return; await window.jiuzhouNative.restoreAiCheckpoint({checkpointId:restore.dataset.aiRestore}); await refresh(); }
      if(remove){ if(!window.confirm('确认删除这个命名检查点吗？')) return; await window.jiuzhouNative.deleteAiCheckpoint(remove.dataset.aiDelete); await refreshHistory(); }
    } catch(error) { status.insertAdjacentHTML('afterbegin', `<div class="disabled">检查点操作失败：${esc(error.message)}</div>`); }
  });
})();
