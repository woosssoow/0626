const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const assets = path.join(__dirname, '..', 'assets');
const simulator = fs.readFileSync(path.join(assets, 'combat-simulator.js'), 'utf8');
const styles = fs.readFileSync(path.join(assets, 'combat-simulator.css'), 'utf8');
const effects = fs.readFileSync(path.join(assets, 'combat-effects.js'), 'utf8');
const presets = fs.readFileSync(path.join(assets, 'combat-effect-presets.js'), 'utf8');
const cinematics = fs.readFileSync(path.join(assets, 'combat-effect-cinematics.js'), 'utf8');
const martialEffects = fs.readFileSync(path.join(assets, 'combat-martial-effects.js'), 'utf8');
const html = fs.readFileSync(path.join(assets, 'jiuzhou-map-atlas.html'), 'utf8');
const packageJson = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));

function numericConstant(name) {
  const match = simulator.match(new RegExp(`const ${name}\\s*=\\s*(\\d+)`));
  assert.ok(match, `缺少 ${name} 常量`);
  return Number(match[1]);
}

function sourceFunction(source, name) {
  const start = source.indexOf(`function ${name}(`);
  assert.notEqual(start, -1, `缺少 ${name} 函数`);
  const parameterStart = source.indexOf('(', start);
  let parameterDepth = 0;
  let parameterEnd = parameterStart;
  for (; parameterEnd < source.length; parameterEnd += 1) {
    if (source[parameterEnd] === '(') parameterDepth += 1;
    if (source[parameterEnd] === ')') parameterDepth -= 1;
    if (parameterDepth === 0) break;
  }
  const bodyStart = source.indexOf('{', parameterEnd);
  assert.notEqual(bodyStart, -1, `${name} 缺少函数体`);
  let depth = 0;
  for (let index = bodyStart; index < source.length; index += 1) {
    if (source[index] === '{') depth += 1;
    if (source[index] === '}') depth -= 1;
    if (depth === 0) return source.slice(start, index + 1);
  }
  assert.fail(`${name} 函数体不完整`);
}

function functionSource(name) {
  return sourceFunction(simulator, name);
}

function martialFunctionSource(name) {
  return sourceFunction(martialEffects, name);
}

test('单位编辑子项初次全部收起，并在本次会话中跨单位保持手动展开状态', () => {
  ['identity', 'resources', 'derived-stats', 'modifiers', 'actions']
    .forEach(section => assert.match(simulator, new RegExp(`data-editor-section="${section}"`)));
  assert.match(simulator, /data-editor-section="\$\{handName === 'mainHand' \? 'main-hand' : 'off-hand'\}"/);
  assert.match(simulator, /data-editor-section="action-slot:\$\{index\}"/);

  assert.match(simulator, /editorOpenSections:\s*new Set\(\)/);
  assert.match(simulator, /details\.open\s*=\s*state\.editorOpenSections\.has\(details\.dataset\.editorSection\)/);
  assert.match(simulator, /addEventListener\('toggle',[\s\S]*?state\.editorOpenSections\.add\([\s\S]*?state\.editorOpenSections\.delete\([\s\S]*?true\);/);

  assert.doesNotMatch(simulator, /<details\s+open(?:\s|>)/);
  assert.doesNotMatch(simulator, /handName === 'mainHand' \? ' open'/);
  assert.doesNotMatch(simulator, /\$\{state\.engine\.scenario\.id\}::\$\{unit\.config\.id\}/);
  assert.doesNotMatch(simulator, /dataset\.editorContext|data-editor-context/);
  assert.doesNotMatch(simulator, /state\.editorOpenSections\s*=|state\.editorOpenSections\.clear\s*\(/);
});

test('战斗动效使用独立版本化 SDK、注册表与受管生命周期', () => {
  assert.match(effects, /const API_VERSION = '1\.0'/);
  assert.match(effects, /function registerCombatEffect\(definition\)/);
  assert.match(effects, /function createRuntime\(adapter, options = \{\}\)/);
  assert.match(effects, /function createScope\(adapter\)/);
  assert.match(effects, /frameCallbacks = new Set\(\)/);
  assert.match(effects, /cleanups\.splice\(0\)\.reverse\(\)\.forEach/);
  assert.match(effects, /adapter\.clearEffectSurfaces\?\.\(\)/);
  assert.match(effects, /activate\(activeId, \{force: true, persist: false\}\)/);
  assert.match(effects, /get activeManifest\(\)/);
  assert.doesNotMatch(simulator, /targetTraces|enqueueTargetTrace|paintTargetOverlay|TARGET_TRACE_/);
});

test('动效 SDK 提供可选能力库、任意自定义表面和结果兜底，不规定固定阶段', () => {
  ['scene', 'visual', 'motion', 'card', 'camera', 'result', 'random', 'clock', 'assets', 'scope']
    .forEach(capability => assert.match(effects, new RegExp(capability + ': Object\\.freeze')));
  assert.match(effects, /mountCustomSurface/);
  assert.match(effects, /canvas: true/);
  assert.match(simulator, /type === 'canvas'/);
  assert.match(effects, /webAnimations/);
  assert.match(effects, /deterministicRandom/);
  assert.match(effects, /resultPresentation/);
  assert.match(effects, /if \(event\.requiresResult && !event\.__combatResultScheduled\) scheduleResult\(event, 0\)/);
  assert.doesNotMatch(effects, /effectMode\s*===|switch\s*\(.*effect/);
});

test('招式库弹窗提供作用筛选、双分类、排序与只读专属演出详情', () => {
  const shell = functionSource('renderShell');
  const render = functionSource('renderMartialLibraryDialog');
  const items = functionSource('martialLibraryItems');
  const list = functionSource('martialLibraryList');
  const details = functionSource('martialLibraryDetails');
  const bindings = functionSource('bindEvents');

  assert.match(shell, /combat-martial-library-dialog[\s\S]*<h3>招式库<\/h3>/);
  assert.match(shell, /data-action="preview-martial-preset"[\s\S]*在当前阵容预演/);
  assert.match(shell, /data-action="apply-martial-preset"[\s\S]*添加到单位/);
  assert.match(render, /data-control="martial-library-kind"[\s\S]*damage[\s\S]*heal[\s\S]*shield/);
  assert.match(render, /data-martial-library-mode="role"[\s\S]*按作用[\s\S]*data-martial-library-mode="root"[\s\S]*按体系/);
  assert.match(render, /data-control="martial-library-sort"[\s\S]*cooldown[\s\S]*mpCost[\s\S]*power/);
  assert.match(render, /data-martial-library-direction="asc"[\s\S]*▲[\s\S]*data-martial-library-direction="desc"[\s\S]*▼/);
  assert.match(items, /martialLibraryKind === 'all'[\s\S]*item\.kind === state\.martialLibraryKind/);
  assert.match(items, /martialLibraryDirection === 'desc' \? -1 : 1/);
  assert.match(list, /<details class="weapon-distance-group martial-library-group"[\s\S]*data-martial-library-group[\s\S]*<summary>/);
  assert.match(details, /完整招式参数[\s\S]*预设是只读模板[\s\S]*复制完整快照/);
  assert.match(details, /thunder_reverberation[\s\S]*敌方全体同步发射连线/);
  assert.match(bindings, /martial-library-kind[\s\S]*martialLibraryKind[\s\S]*renderMartialLibraryDialog/);
  assert.match(bindings, /martial-library-sort[\s\S]*martialLibrarySort[\s\S]*renderMartialLibraryDialog/);
  assert.match(bindings, /data-martial-library-mode[\s\S]*martialLibraryMode[\s\S]*renderMartialLibraryDialog/);
  assert.match(bindings, /data-martial-library-direction[\s\S]*martialLibraryDirection[\s\S]*renderMartialLibraryDialog/);
});

test('招式预演只播放专属画面且不会改写单位与方案数据', () => {
  const preview = functionSource('previewMartialPreset');
  const apply = functionSource('applyMartialPreset');
  assert.match(preview, /actionFromMartialPreset\(preset, `preview-\$\{preset\.id\}`\)/);
  assert.match(preview, /preview:\s*true[\s\S]*requiresResult:\s*false/);
  assert.match(preview, /state\.martialRuntime\?\.dispatch\(/);
  assert.doesNotMatch(preview, /toast\(`正在预演/);
  assert.doesNotMatch(preview, /updateUnit|updateScenarioFromEngine|savePlanningNow/);
  assert.match(apply, /actionFromMartialPreset\(preset, current\?\.id \|\| makeId\('action'\)\)/);
  assert.match(apply, /state\.engine\.updateUnit/);
});

test('武学演出使用居中题字与中心强放大淡出，并让全体测试招式额外发射连线', () => {
  const profile = martialFunctionSource('playProfile');
  const telegraph = martialFunctionSource('playTelegraph');
  const title = martialFunctionSource('showTitle');
  const volley = martialFunctionSource('playAllTargetVolley');
  const results = martialFunctionSource('scheduleResults');
  const profileExecution = profile.slice(0, profile.indexOf('    const actor'));
  const telegraphExecution = telegraph.slice(0, telegraph.indexOf('    const actor'));
  assert.match(profileExecution, /showTitle\(context, execution, profile\);[\s\S]*profile\.motif === 'thunder-waves'[\s\S]*playAllTargetVolley[\s\S]*scheduleResults\(context, execution, profile\);[\s\S]*return;/);
  assert.match(title, /translate: '-50% 0'/);
  assert.match(title, /transformOrigin: 'center center'/);
  assert.match(title, /opacity: 0, transform: 'scale\(2\.2\)', filter: 'blur\(2\.4px\)'/);
  assert.match(styles, /\.martial-action-title\s*\{[^}]*justify-items:\s*center;[^}]*text-align:\s*center;/s);
  assert.match(volley, /execution\.outcomes[\s\S]*martial-all-target-link[\s\S]*martial-all-target-core[\s\S]*martial-all-target-impact/);
  assert.match(telegraphExecution, /showTitle\(context, execution, definition\);[\s\S]*return;/);
  assert.doesNotMatch(telegraphExecution, /martial-cast-ring|martial-cast-seal|makeScene|pulseCircle/);
  assert.match(results, /context\.result\.present\(outcome, delay\)/);
  assert.doesNotMatch(results, /context\.card\.(flash|shake)/);
});

test('普攻全局方案与武学专属演出使用两个独立运行时并按来源分流', () => {
  const shell = functionSource('renderShell');
  const initializer = functionSource('initializeMartialRuntime');
  const queue = functionSource('queueMartialOutcome');
  assert.match(shell, /<label class="combat-effect-picker">普攻动效/);
  assert.match(simulator, /const MartialEffects = window\.MudCombatMartialEffects/);
  assert.match(simulator, /effectRuntime:\s*null[\s\S]*martialRuntime:\s*null/);
  assert.match(initializer, /MartialEffects\.createRuntime/);
  assert.match(queue, /state\.martialRuntime[\s\S]*dispatch\(item\)/);
  const routing = functionSource('attachEngine');
  assert.match(routing, /event\.type === 'damage'[\s\S]*event\.source === 'skill'\) queueMartialOutcome\(event\)[\s\S]*else presentDamageEvent\(event\)/);
  assert.match(routing, /\['heal', 'shield'\]\.includes\(event\.type\)[\s\S]*event\.source === 'skill'\) queueMartialOutcome\(event\)[\s\S]*else presentCombatResult\(event\)/);
  assert.match(functionSource('clearCombatPresentation'), /state\.effectRuntime\?\.resetScene\(\)[\s\S]*state\.martialRuntime\?\.reset\(\)/);
  assert.ok(html.indexOf('combat-martial-effects.js') < html.indexOf('combat-simulator.js'));
  assert.ok(packageJson.build.extraResources.map(item => item.from).includes('assets/combat-martial-effects.js'));
  assert.match(martialEffects, /const API_VERSION = '1\.0'/);
  assert.match(martialEffects, /function registerPerformance\(definition\)/);
  assert.match(martialEffects, /function createRuntime\(adapter/);
});

test('十种动效以独立插件注册并允许每种方案自行选择能力', () => {
  const ids = ['wuxia-brush', 'flying-edge', 'card-resonance', 'afterimage-dash', 'qi-channel', 'impact-mark'];
  ids.forEach(id => assert.match(presets, new RegExp("id: '" + id + "'")));
  const cinematicIds = ['wuxia-theater', 'ink-martial', 'impact-rhythm', 'skill-storyboard'];
  cinematicIds.forEach(id => assert.match(cinematics, new RegExp("id: '" + id + "'")));
  assert.equal((presets.match(/apiVersion: API_VERSION/g) || []).length, 6);
  assert.equal((cinematics.match(/apiVersion: API_VERSION/g) || []).length, 4);
  assert.equal((presets.match(/Effects\.registerCombatEffect/g) || []).length, 1);
  assert.equal((cinematics.match(/Effects\.registerCombatEffect/g) || []).length, 1);
  [...presets.matchAll(/label: '(\d{2}) · /g), ...cinematics.matchAll(/label: '(\d{2}) · /g)]
    .forEach((match, index) => assert.equal(match[1], String(index + 1).padStart(2, '0')));
  assert.match(presets, /wuxiaBrushDefinition\(\), flyingEdgeDefinition\(\), resonanceDefinition\(\)/);
  assert.match(presets, /afterimageDefinition\(\), qiChannelDefinition\(\), impactMarkDefinition\(\)/);
  assert.match(presets, /context\.result\.present\(raw, travel\)/);
  assert.match(presets, /createPluginKit\(context/);
  assert.match(presets, /context\.scene\.createSurface/);
  assert.match(effects, /\.sort\(\(left, right\) => left\.order - right\.order/);
  assert.doesNotMatch(cinematics, /cinematic-cut|qi-field-resonance/);
});

test('主模拟器只发送语义事件，主副手同目标也保持两次独立动效', () => {
  const damage = functionSource('presentDamageEvent');
  assert.match(damage, /kind: 'attack'/);
  assert.match(damage, /hand,/);
  assert.match(damage, /weaponType: traceWeaponType\(actor, hand\)/);
  assert.match(damage, /actorName:/);
  assert.match(damage, /targetName:/);
  assert.match(damage, /sourceStyle,/);
  assert.match(damage, /requiresResult: true/);
  assert.match(damage, /state\.effectRuntime\?\.dispatch/);
  const routing = functionSource('attachEngine');
  assert.match(routing, /event\.type === 'damage'[\s\S]*event\.source === 'skill'[\s\S]*else presentDamageEvent\(event\)/);
  assert.match(routing, /\['heal', 'shield'\]\.includes\(event\.type\)[\s\S]*queueMartialOutcome\(event\)[\s\S]*presentCombatResult\(event\)/);
  assert.match(simulator, /previousLockedTargetId[\s\S]{0,2600}kind: 'lock'[\s\S]{0,180}requiresResult: false/);
  assert.match(presets, /event\.hand === 'main'[\s\S]*event\.hand === 'off'/);
});

test('顶部方案切换器来自注册表并把全局偏好与战斗方案存档分离', () => {
  const shell = functionSource('renderShell');
  assert.match(shell, /data-control="effect-mode"/);
  assert.match(shell, /data-role="effect-description"/);
  assert.match(functionSource('renderToolbar'), /CombatEffects\.listCombatEffects\(\)/);
  assert.match(functionSource('changeEffectMode'), /state\.effectRuntime\.activate\(effectId\)/);
  assert.match(effects, /preferenceKey = options\.preferenceKey \|\| 'mud-combat-effect-mode'/);
  assert.match(effects, /localStorage\?\.setItem\(preferenceKey, activeId\)/);
  assert.doesNotMatch(functionSource('savePlanningNow'), /effectMode|effectRuntime|mud-combat-effect-mode/);
  assert.ok(html.indexOf('combat-effects.js') < html.indexOf('combat-effect-presets.js'));
  assert.ok(html.indexOf('combat-effect-presets.js') < html.indexOf('combat-effect-cinematics.js'));
  assert.ok(html.indexOf('combat-effect-cinematics.js') < html.indexOf('combat-simulator.js'));
  const resources = packageJson.build.extraResources.map(item => item.from);
  assert.ok(resources.includes('assets/combat-effects.js'));
  assert.ok(resources.includes('assets/combat-effect-presets.js'));
  assert.ok(resources.includes('assets/combat-effect-cinematics.js'));
  assert.ok(resources.includes('COMBAT_EFFECTS_SDK.md'));
});

test('十种方案都有清晰而互不相同的视觉语汇', () => {
  assert.match(styles, /\.combat-effect-surface\s*\{[^}]*position:\s*absolute;[^}]*pointer-events:\s*none;/s);
  assert.match(styles, /\.combat-effect-entry\.self,[\s\S]*color:\s*#fbbf24/);
  assert.match(styles, /\.combat-effect-entry\.ally,[\s\S]*color:\s*#38bdf8/);
  assert.match(styles, /\.combat-effect-entry\.enemy,[\s\S]*color:\s*#fb4b4b/);
  assert.match(styles, /\.combat-effect-brush[^}]*filter:\s*blur\(1\.45px\)/);
  assert.match(styles, /\.combat-resonance-ring/);
  assert.match(styles, /\.afterimage-lead/);
  assert.match(styles, /\.afterimage-echo/);
  assert.match(styles, /\.afterimage-impact-slash/);
  assert.match(presets, /context\.card\.flash\(raw\.actorId, 'client-afterimage-launch'/);
  assert.match(styles, /\.combat-qi-channel-outer/);
  assert.match(styles, /\.combat-impact-slash/);
  assert.match(styles, /\.theater-silhouette/);
  assert.match(styles, /\.ink-weapon-mark/);
  assert.match(styles, /\.rhythm-ray/);
  assert.match(styles, /\.skill-story-banner/);
  assert.doesNotMatch(cinematics, /curveGeometry|combat-effect-line|combat-effect-brush/);
  assert.doesNotMatch(styles, /cinematic-cut|qi-field-(?:ambient|source|target)/);
  ['fist', 'blade', 'sword', 'staff', 'whip', 'dart']
    .forEach(weapon => assert.match(presets, new RegExp(weapon + ": 'M ")));
});

test('伤害浮字逐条散开显示并由插件结果时机统一触发', () => {
  const floatDuration = numericConstant('COMBAT_FLOAT_MS');
  assert.ok(floatDuration >= 560 && floatDuration <= 700);
  assert.ok(numericConstant('MAX_FLOATS_PER_TARGET') >= 4);
  assert.ok(numericConstant('MAX_FLOATS_TOTAL') >= numericConstant('MAX_FLOATS_PER_TARGET'));
  assert.match(simulator, /combatFloats:\s*\[\]/);
  assert.match(simulator, /const COMBAT_FLOAT_SLOTS\s*=\s*\[/);
  assert.match(simulator, /function\s+spawnCombatFloat\s*\(/);
  assert.match(functionSource('presentDamageResult'), /spawnCombatFloat\(event\.targetId, 'dodge'/);
  assert.match(functionSource('presentDamageResult'), /event\.crit\?\.success \? 'crit' : 'damage'/);
  assert.match(functionSource('presentHealEvent'), /spawnCombatFloat\(event\.targetId, 'heal'/);
  assert.match(functionSource('presentCombatResult'), /presentDamageResult\(event,[\s\S]*presentHealEvent\(event\)[\s\S]*presentShieldEvent\(event\)/);
  assert.match(functionSource('initializeEffectRuntime'), /presentResult:\s*presentCombatResult/);
  assert.match(functionSource('initializeMartialRuntime'), /presentResult:\s*presentCombatResult/);
  assert.match(styles, /\.combat-float-motion\s*\{[^}]*animation:\s*combat-float-rise\s+620ms\s+linear\s+forwards;/s);
});

test('浮字与动效共用缓存几何，场景重建会重建插件作用域', () => {
  assert.match(simulator, /battlefieldGeometryVersion:\s*0/);
  assert.match(functionSource('readBattlefieldGeometry'), /return cached/);
  assert.match(functionSource('spawnCombatFloat'), /readBattlefieldGeometry\(\)/);
  assert.doesNotMatch(functionSource('spawnCombatFloat'), /getBoundingClientRect|offset(?:Left|Top|Width|Height)/);
  assert.match(functionSource('renderBattlefield'), /state\.effectRuntime\?\.resetScene\(\)/);
  assert.match(functionSource('clearCombatPresentation'), /state\.effectRuntime\?\.resetScene\(\)/);
  assert.match(functionSource('createEffectSurface'), /dataset\.effectOwner[\s\S]*syncEffectSurfaceGeometry\(surface\.dataset\.effectOwner\)/);
  assert.match(functionSource('initializeMartialRuntime'), /createEffectSurface\(\{\.\.\.specification, owner: 'martial'\}\)/);
  assert.doesNotMatch(functionSource('paintBattlefieldLive'), /\.innerHTML\s*=|replaceChildren\s*\(/);
});

test('气血条用白色承伤残影和绿色治疗预览分别延迟追赶红色当前值', () => {
  assert.match(simulator, /class="combat-meter hp"[^>]*data-hp-ratio="\$\{hpRatio\}"[^>]*--hp-current-ratio:\$\{hpRatio\};--hp-trail-ratio:\$\{hpRatio\};--hp-heal-ratio:\$\{hpRatio\}[^>]*><i class="combat-hp-trail"><\/i><i class="combat-hp-heal"><\/i><i class="combat-hp-current"><\/i>/);
  const hpMeter = functionSource('setHpMeter');
  assert.match(hpMeter, /previousRatio\s*=\s*number\(node\.dataset\.hpRatio, nextRatio\)/);
  assert.match(hpMeter, /const isHealing\s*=\s*nextRatio > previousRatio \+ 1e-9/);
  assert.match(hpMeter, /if \(isHealing\)[\s\S]*classList\.remove\('hp-trail-moving'\)[\s\S]*classList\.add\('hp-trail-snap'\)[\s\S]*classList\.add\('hp-healing'\)/);
  assert.match(hpMeter, /setProperty\('--hp-heal-ratio',\s*ratio\)/);
  assert.match(hpMeter, /setProperty\('--hp-current-ratio',\s*ratio\)/);
  assert.match(hpMeter, /setProperty\('--hp-trail-ratio',\s*ratio\)/);
  assert.doesNotMatch(hpMeter, /createElement|\.innerHTML\s*=|replaceChildren\s*\(/);
  assert.match(functionSource('paintUnitCard'), /const visibleHp = presentedHp\(unit\)[\s\S]*setHpMeter\(card\.querySelector\('\[data-meter="hp"\]'\),\s*visibleHp,\s*unit\.config\.maxHp\)/);
  assert.match(functionSource('stageMartialHp'), /martialHpPresentation[\s\S]*pending:\s*new Map\(\)[\s\S]*entry\.pending\.set\(event\.id, delta\)/);
  assert.match(functionSource('commitMartialHp'), /entry\.pending\.delete\(event\.id\)[\s\S]*paintUnitCard\(target, card\)/);
  assert.match(functionSource('stageMartialHp'), /lifeState:[\s\S]*stateText:[\s\S]*pending:\s*new Map\(\)/);
  assert.match(functionSource('presentedLifeState'), /martialHpPresentation[\s\S]*lifeState[\s\S]*unit\.runtime\.state/);
  assert.match(functionSource('unitStateText'), /pending && pending\.stateText !== undefined/);
  assert.match(functionSource('paintUnitCard'), /const lifeState = presentedLifeState\(unit\)[\s\S]*card\.classList\.toggle\(value, lifeState === value\)/);

  assert.match(styles, /\.combat-meter\.hp \.combat-hp-trail\s*\{[^}]*z-index:\s*1;[^}]*background:\s*#f8fafc;[^}]*transform:\s*scaleX\(var\(--hp-trail-ratio,\s*0\)\);[^}]*transition:\s*transform\s+280ms[^;]*90ms;/s);
  assert.match(styles, /\.combat-meter\.hp\.hp-trail-moving \.combat-hp-trail\s*\{\s*transition-delay:\s*0ms;\s*\}/);
  assert.match(styles, /\.combat-meter\.hp\.hp-trail-snap \.combat-hp-trail\s*\{\s*transition:\s*none;\s*\}/);
  assert.match(styles, /\.combat-meter\.hp \.combat-hp-heal\s*\{[^}]*z-index:\s*2;[^}]*background:\s*#22c55e;[^}]*transform:\s*scaleX\(var\(--hp-heal-ratio,\s*0\)\);/s);
  assert.match(styles, /\.combat-meter\.hp \.combat-hp-current\s*\{[^}]*z-index:\s*3;[^}]*background:\s*#ef4444;[^}]*transform:\s*scaleX\(var\(--hp-current-ratio,\s*0\)\);[^}]*transition:\s*transform\s+120ms/s);
  assert.match(styles, /\.combat-meter\.hp\.hp-healing \.combat-hp-current\s*\{[^}]*transition:\s*transform\s+260ms[^;]*90ms;/s);
  assert.match(styles, /\.combat-meter\.hp\.hp-healing\.hp-heal-moving \.combat-hp-current\s*\{\s*transition-delay:\s*0ms;/);

  const bindings = functionSource('bindEvents');
  assert.match(bindings, /addEventListener\('transitionstart',[\s\S]*matches\('\.combat-hp-trail'\)[\s\S]*classList\.add\('hp-trail-moving'\)[\s\S]*matches\('\.combat-hp-current'\)[\s\S]*classList\.add\('hp-heal-moving'\)/);
  assert.match(bindings, /addEventListener\('transitionend',[\s\S]*matches\('\.combat-hp-trail'\)[\s\S]*classList\.remove\('hp-trail-moving'\)[\s\S]*matches\('\.combat-hp-current'\)[\s\S]*classList\.remove\('hp-healing', 'hp-heal-moving'\)/);
});

test('主副手攻速条保留独立进度，但统一使用银色', () => {
  assert.match(styles, /--combat-silver:\s*#cbd5e1;/);
  assert.match(styles, /\.combat-meter\.attack > i\s*\{\s*background:\s*var\(--combat-silver\);\s*\}/);
  assert.doesNotMatch(styles, /\.combat-meter\.attack\.(?:main|off)\s*>\s*i\s*\{[^}]*background\s*:/s);
  assert.match(simulator, /attackTimer\('main',\s*'主',\s*runtime\.mainProgress\)/);
  assert.match(simulator, /attackTimer\('off',\s*'副',\s*runtime\.offProgress\)/);
});

test('实时统计按单项查看本局累计值，并让敌我两侧独立排序显示占比', () => {
  assert.match(simulator, /damageDealt:\s*\{label:\s*'累计伤害',\s*kind:\s*'share'\}/);
  assert.match(simulator, /hitRate:\s*\{label:\s*'命中率',\s*kind:\s*'rate'\}/);
  assert.match(simulator, /critRate:\s*\{label:\s*'会心率',\s*kind:\s*'rate'\}/);
  assert.match(simulator, /parryRate:\s*\{label:\s*'被招架率',\s*kind:\s*'rate'\}/);
  assert.match(simulator, /damageTaken:\s*\{label:\s*'累计承伤',\s*kind:\s*'share'\}/);
  assert.match(simulator, /statsMetric:\s*'damageDealt'/);

  const stats = functionSource('renderStats');
  assert.match(stats, /data-control="stats-metric"/);
  assert.match(stats, /所有指标始终按本局累计/);
  assert.match(stats, /renderStatsTeam\(summary, 'ally', metric\).*renderStatsTeam\(summary, 'enemy', metric\)/s);
  assert.doesNotMatch(stats, /DPS|damageDealt\s*\/\s*duration/);

  const team = functionSource('renderStatsTeam');
  assert.match(team, /entries\.sort\(\(a, b\)/);
  assert.match(team, /definition\.kind === 'rate'/);
  assert.match(team, /entry\.value\s*\/\s*total/);
  assert.match(team, /class="combat-stat-bar" role="progressbar"/);
  assert.match(styles, /\.combat-stats-sides\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)\s+minmax\(0,\s*1fr\);/s);
  assert.match(styles, /\.combat-stat-team\.enemy \.combat-stat-bar i\s*\{[^}]*background:\s*var\(--combat-enemy\);[^}]*transform-origin:\s*right center;/s);
  assert.match(simulator, /choosingStatsMetric[\s\S]*document\.activeElement\?\.matches\?\.\('\[data-control="stats-metric"\]'\)[\s\S]*!choosingStatsMetric \|\| finished/);
});

test('右侧默认优先显示实时统计并把统计标签排在事件日志之前', () => {
  assert.match(simulator, /inspectorTab:\s*'stats'/);
  const shell = functionSource('renderShell');
  assert.ok(shell.indexOf('data-tab="stats"') < shell.indexOf('data-tab="log"'));
  assert.match(functionSource('renderInspector'), /state\.inspectorTab === 'stats' \? renderStats\(\)/);
});

test('战斗模拟器强制开启九名友方测试容量但不修改引擎正式默认值', () => {
  const normalize = functionSource('normalizeSimulatorScenario');
  assert.match(normalize, /allowAllyOverflow:\s*true/);
  assert.match(simulator, /normalizeSimulatorScenario\(item\)/);
  assert.match(simulator, /state\.scenario = normalizeSimulatorScenario\(scenario\)/);
  assert.match(simulator, /state\.planning\.scenarios\.push\(normalizeSimulatorScenario\(scenario\)\)/);
  assert.doesNotMatch(simulator, /normalizeScenario\(scenario\)/);
});

test('公式参数弹窗以直观调试为默认并保留完整公式与全部参数', () => {
  const reference = functionSource('formulaReferenceHtml');
  [
    '统一符号与基础比值', '命中与闪避', '会心与御心', '招架', '等级伤害倍率',
    '外功、内功与防御模块', '完整直接伤害流水线', '随机浮动', '距离、破阵与保护层',
    '普攻间隔与双持', '治疗、护盾与主手回内', '模拟边界与档案差异'
  ].forEach(title => assert.match(reference, new RegExp(title)));
  assert.match(reference, /H₀ = R\(攻击者命中, 目标闪避\)/);
  assert.match(reference, /C₀ = R\(攻击者会心, 目标御心\)/);
  assert.match(reference, /P₀ = R\(目标招架, 攻击者命中\)/);
  assert.match(reference, /护盾吸收 = min\(目标当前护盾/);
  assert.match(reference, /气血伤害 = max\(0, 护盾前最终伤害/);
  assert.match(reference, /实际间隔 = clamp\(武器基础间隔/);
  assert.match(reference, /有效治疗 = 实际增加的气血/);
  assert.match(reference, /safe \? '安全钳制 \/ 连续随机' : '老案整数掷骰 \/ 不钳制'/);

  const dialog = functionSource('renderFormulaDialog');
  assert.match(dialog, /data-formula-tab="debug"[^>]*>直观调试/);
  assert.match(dialog, /data-formula-tab="reference"[^>]*>完整公式/);
  assert.match(dialog, /data-formula-tab="parameters"[^>]*>全部参数/);
  assert.match(dialog, /data-role="formula-debug">\$\{formulaDebugHtml\(f\)\}/);
  assert.match(dialog, /data-role="formula-reference">\$\{formulaReferenceHtml\(f\)\}/);
  assert.match(dialog, /\$\{formulaParametersHtml\(f\)\}/);
  assert.match(dialog, /scroll\.scrollTop\s*=\s*0/);
  const readDraft = functionSource('readFormulaDraft');
  assert.match(readDraft, /querySelectorAll\('\[data-formula-field\]'\)/);
  assert.match(readDraft, /normalizeFormula\(\{\.\.\.state\.engine\.formula, \.\.\.patch\}\)/);
  const refresh = functionSource('refreshFormulaReference');
  assert.match(refresh, /const draft = readFormulaDraft\(form\)/);
  assert.match(refresh, /formulaReferenceHtml\(draft\)/);
  assert.match(refresh, /renderFormulaDebug\(dialog, draft\)/);
  const debug = functionSource('formulaDebugHtml');
  assert.match(debug, /data-formula-preview="attacker"/);
  assert.match(debug, /data-formula-preview="target"/);
  assert.match(debug, /data-formula-preview="action"/);
  assert.match(debug, /formulaProbabilityHtml\(draft\)/);
  assert.match(debug, /formulaWaterfallHtml\(draft\)/);
  assert.match(debug, /formulaComparisonHtml\(current, draft\)/);
  const preview = functionSource('formulaPreview');
  assert.match(preview, /new BattleSimulation\(scenario/);
  assert.match(preview, /engine\.calculateDamage\(/);
  assert.match(preview, /engine\.actionCanTarget\(/);
  assert.match(preview, /expectedDamage:/);
  const bindings = functionSource('bindEvents');
  assert.match(bindings, /input\.matches\?\.\('\[data-formula-field\]'\)[\s\S]*refreshFormulaReference/);
  assert.match(bindings, /input\.matches\?\.\('\[data-formula-field\]'\)[\s\S]*refreshFormulaReference/);
  assert.match(styles, /\.formula-card-grid\s*\{[^}]*grid-template-columns:\s*repeat\(2,/s);
  assert.match(styles, /\.formula-pipeline-track\s*\{[^}]*grid-template-columns:\s*repeat\(9,/s);
  assert.match(styles, /\.formula-debug-grid\s*\{[^}]*grid-template-columns:/s);
  assert.match(styles, /\.formula-comparison-table\s*\{[^}]*grid-template-columns:/s);
  assert.match(styles, /\.combat-formula-dialog\s*\{\s*width:\s*min\(1120px,\s*96vw\);/);
});

test('主副攻手无合法目标只让对应攻速条短暂抖动泛红', () => {
  assert.match(simulator, /event\.type === 'no_target' \|\| event\.type === 'action_failed'/);
  assert.match(simulator, /event\.actorId && \['main', 'off'\]\.includes\(event\.hand\)/);
  const feedback = functionSource('presentNoTargetEvent');
  assert.match(feedback, /data-attack-hand="\$\{event\.hand\}"/);
  assert.match(feedback, /classList\.add\('no-target'\)/);
  assert.match(feedback, /setTimeout\([\s\S]*classList\.remove\('no-target'\)[\s\S]*520/);
  assert.match(styles, /\.combat-meter\.attack\.no-target\s*\{\s*animation:\s*combat-no-target-shake\s+480ms/);
  assert.match(styles, /@keyframes combat-no-target-shake[\s\S]*translateX\(-2px\)[\s\S]*#ef4444/);
  assert.match(styles, /@keyframes combat-no-target-fill[\s\S]*background:\s*#ef4444;[\s\S]*var\(--combat-silver\)/);
});

test('副手启用开关位于标题右侧，当前资源按钮步长为100', () => {
  const hand = functionSource('handEditor');
  assert.match(hand, /summary class="combat-hand-summary"/);
  assert.match(hand, /combat-summary-switch[\s\S]*data-hand-\$\{handName\}-field="enabled"[\s\S]*aria-label="启用副攻手"/);
  assert.doesNotMatch(hand, /checkField\('启用副攻手'/);
  assert.match(styles, /\.combat-hand-summary\s*\{[^}]*display:\s*flex;[^}]*justify-content:\s*space-between;/s);

  const editor = functionSource('renderEditor');
  ['maxHp', 'hp', 'maxMp', 'mp', 'shield']
    .forEach(key => assert.match(editor, new RegExp(`field\\('[^']+', '${key}',[\\s\\S]{0,130}step: 100`), `${key} 应以100为步长`));
  assert.doesNotMatch(editor, /方案初始气血|方案初始内力|方案初始护盾|initialHp|initialMp|initialShield/);
});

test('单位数值使用左右排列的减号与加号，并按字段步长精确提交', () => {
  assert.match(simulator, /class="combat-number-stepper"[\s\S]*data-number-step="-1"[\s\S]*data-number-step="1"/);
  assert.match(simulator, /type === 'number' \? `step="any" data-number-step-value="\$\{options\.step\}"`/);
  assert.match(styles, /\.combat-number-stepper\s*\{[^}]*grid-template-columns:\s*30px\s+minmax\(0,\s*1fr\)\s+30px;/s);
  assert.match(styles, /\.combat-number-stepper input\[type='number'\][\s\S]*appearance:\s*textfield;/s);
  assert.match(styles, /::-webkit-inner-spin-button,[\s\S]*::-webkit-outer-spin-button\s*\{[^}]*appearance:\s*none;/s);
  const stepper = functionSource('stepEditorNumber');
  assert.match(stepper, /input\.dataset\.numberStepValue \|\| input\.getAttribute\('step'\)/);
  assert.match(stepper, /current \+ direction \* step/);
  assert.match(stepper, /clamp\([^)]*minimum, maximum\)/);
  assert.match(stepper, /dispatchEvent\(new Event\('input', \{bubbles: true\}\)\)/);
  assert.match(stepper, /dispatchEvent\(new Event\('change', \{bubbles: true\}\)\)/);
  assert.match(functionSource('bindEvents'), /closest\('\[data-number-step\]'\)[\s\S]*stepEditorNumber\(stepButton\)/);
});

test('主副攻手通过武器库选择完整预设并显示只读非会心秒伤', () => {
  const shell = functionSource('renderShell');
  const hand = functionSource('handEditor');
  assert.match(shell, /combat-weapon-library-dialog[\s\S]*秒伤由当前战斗公式实时计算，不能手工修改/);
  assert.match(hand, /data-action="open-weapon-library" data-hand="\$\{handName\}"/);
  assert.match(hand, /非会心DPS/);
  assert.doesNotMatch(hand, /field\('武器', 'weaponType'/);
  assert.match(functionSource('weaponPayload'), /presetId[\s\S]*WEAPON_HAND_FIELDS/);
  assert.match(functionSource('applyWeaponPreset'), /updateUnit\([^;]+\[state\.weaponLibraryHand\]: weaponPayload\(preset, current\.enabled\)/);
  assert.match(functionSource('weaponLibraryDetails'), /标准非会心秒伤[\s\S]*平均单次期望[\s\S]*每秒攻击次数[\s\S]*当前单位预估/);
  assert.match(functionSource('weaponLibraryDetails'), /明确不计算会心[\s\S]*范围总伤害不参与排名/);
  assert.doesNotMatch(simulator, /data-(?:weapon|library)-dps-field|name="dps"/);
  assert.match(styles, /\.combat-weapon-picker\s*\{[^}]*display:\s*grid;/s);
  assert.match(styles, /\.weapon-library-dps-summary\s*\{[^}]*grid-template-columns:\s*repeat\(4,/s);
});

test('新增单位按阵列位置智能匹配武器距离并轮换具体预设', () => {
  const preset = functionSource('addUnitWeaponPreset');
  const add = functionSource('addUnit');
  assert.match(simulator, /ADD_UNIT_WEAPON_RANGES[\s\S]*front:[\s\S]*min:\s*1,\s*max:\s*2[\s\S]*middle:[\s\S]*min:\s*3,\s*max:\s*3[\s\S]*back:[\s\S]*min:\s*4,\s*max:\s*5/);
  assert.match(preset, /preset\.range >= profile\.min && preset\.range <= profile\.max/);
  assert.match(preset, /Math\.floor\(Number\(index\) \|\| 0\).*candidates\.length/);
  assert.match(add, /addUnitWeaponPreset\(position, state\.engine\.teamUnits\(team\)\.length\)/);
  assert.match(add, /weaponType: weaponPreset\?\.weaponType/);
  assert.match(add, /unit\.mainHand = weaponPayload\(weaponPreset, true\)/);
});

test('武器库分类控件位于列表上方，距离小类可折叠并用三角图标排序', () => {
  const render = functionSource('renderWeaponLibraryDialog');
  const items = functionSource('weaponLibraryItems');
  assert.match(render, /data-weapon-library-mode="distance"[\s\S]*按距离/);
  assert.match(render, /data-weapon-library-mode="dps"[\s\S]*按秒伤/);
  assert.match(render, /weapon-library-browser[\s\S]*weapon-library-controls[\s\S]*weapon-library-list/);
  assert.match(render, /data-weapon-library-direction="asc"[\s\S]*aria-label="升序"[\s\S]*▲/);
  assert.match(render, /data-weapon-library-direction="desc"[\s\S]*aria-label="降序"[\s\S]*▼/);
  assert.match(render, /data-control="weapon-library-type"/);
  assert.doesNotMatch(render, /weapon-library-search|type="search"/);
  assert.match(items, /weaponLibraryDirection === 'desc' \? -1 : 1/);
  assert.match(items, /weaponLibraryMode === 'dps'[\s\S]*standard\.dps[\s\S]*preset\.range/);
  assert.match(functionSource('weaponLibraryList'), /按标准单体非会心秒伤[\s\S]*<details class="weapon-distance-group"[\s\S]*data-weapon-library-group[\s\S]*<summary>/);
  const bindings = functionSource('bindEvents');
  assert.match(bindings, /weapon-library-type[\s\S]*weaponLibraryType[\s\S]*renderWeaponLibraryDialog/);
  assert.match(bindings, /data-weapon-library-group[\s\S]*weaponLibraryCollapsedGroups/);
  assert.match(bindings, /data-weapon-library-direction[\s\S]*weaponLibraryDirection[\s\S]*renderWeaponLibraryDialog/);
  assert.match(bindings, /data-weapon-library-mode[\s\S]*weaponLibraryMode[\s\S]*renderWeaponLibraryDialog/);
  assert.doesNotMatch(simulator, /weaponLibrarySearch|weapon-library-search/);
  assert.match(styles, /\.weapon-distance-group\s*>\s*summary[\s\S]*cursor:\s*pointer/);
  assert.match(styles, /\.weapon-distance-group:not\(\[open\]\)\s*>\s*summary::before[\s\S]*rotate\(-90deg\)/);
});

test('重置本场使用固定资源基线并移除旧初始值入口', () => {
  const shell = functionSource('renderShell');
  assert.doesNotMatch(shell, /sync-runtime|当前值设为初始值/);
  assert.doesNotMatch(simulator, /syncRuntimeToInitial/);
  assert.match(functionSource('resetBattle'), /满气血、满内力和零护盾/);
  assert.match(functionSource('renderBatch'), /每场都从满气血、满内力、零护盾开始/);
  assert.doesNotMatch(functionSource('applyUnitInput'), /initialHp|initialMp|initialShield/);
});

test('战场顶部只显示双方总伤害与承伤，并使用分秒百分秒计时', () => {
  const score = functionSource('renderScoreboard');
  assert.match(score, /damageTaken = members\.reduce/);
  assert.match(score, /总伤害 \$\{round\(value\.damage, 0\)\} · 承伤 \$\{round\(damageTaken, 0\)\}/);
  assert.match(score, /formatBattleClock\(summary\.duration\)/);
  assert.doesNotMatch(score, /standing|可战斗|气血|护盾/);
  const clock = functionSource('formatBattleClock');
  assert.match(clock, /totalHundredths[\s\S]*padStart\(2, '0'\)[\s\S]*secondsPart[\s\S]*hundredths/);
});

test('实时统计不再显示本场热修改记录', () => {
  const stats = functionSource('renderStats');
  assert.doesNotMatch(stats, /本场热修改记录|commandLog|尚无热修改/);
  assert.doesNotMatch(simulator, /<h3>本场热修改记录<\/h3>/);
});

test('三栏之间提供可拖动分隔线并保持战场尺寸同步', () => {
  assert.match(simulator, /data-column-resizer="left"[^>]*role="separator"[^>]*title="左右拖动调整区域宽度"/);
  assert.match(simulator, /data-column-resizer="right"[^>]*role="separator"[^>]*title="左右拖动调整区域宽度"/);
  assert.match(simulator, /layoutLeftWidth:\s*300/);
  assert.match(simulator, /layoutRightWidth:\s*350/);
  assert.match(functionSource('moveColumnResize'), /minLeft\s*=\s*240[\s\S]*minRight\s*=\s*280[\s\S]*applyLayoutWidths\(false\)/);
  const bindings = functionSource('bindEvents');
  assert.match(bindings, /addEventListener\('pointerdown'[\s\S]*startColumnResize/);
  assert.match(bindings, /addEventListener\('pointermove',\s*moveColumnResize\)/);
  assert.match(bindings, /addEventListener\('pointerup',\s*endColumnResize\)/);
  assert.match(styles, /\.combat-layout\s*\{[^}]*grid-template-columns:\s*var\(--combat-left-width[^;]*8px\s+minmax\(420px,\s*1fr\)\s+8px\s+var\(--combat-right-width/s);
  assert.match(styles, /\.combat-column-resizer\s*\{[^}]*cursor:\s*col-resize;[^}]*touch-action:\s*none;/s);
  assert.match(styles, /content:\s*'↔ 拖动'/);
});

test('单位卡片把气血数值放入血条并只显示特殊生命状态', () => {
  const card = functionSource('unitCard');
  assert.match(card, /class="combat-meter hp"[\s\S]*class="combat-hp-value" data-card-hp/);
  assert.match(card, /combat-card-name" data-card-name>[\s\S]*combat-card-state" data-card-state[\s\S]*combat-card-level" data-card-level/);
  assert.doesNotMatch(card, /combat-card-values|<span>气血<\/span>/);
  const stateText = functionSource('unitStateText');
  assert.match(stateText, /runtime\.state === 'standing'\) return ''/);
  assert.match(stateText, /runtime\.state === 'downed'/);
  assert.doesNotMatch(stateText, /shield|castTarget|lockTarget|可战斗/);
  assert.match(styles, /\.combat-meter\.hp\s*\{\s*height:\s*13px;/);
  assert.match(styles, /\.combat-hp-value\s*\{[^}]*position:\s*absolute;[^}]*place-items:\s*center;[^}]*color:\s*#fff;/s);
  assert.match(styles, /\.combat-card-state\s*\{[^}]*font-size:\s*8px;/s);
  assert.match(styles, /\.combat-unit-card\.downed\s*\{[^}]*filter:\s*brightness\(\.55\)\s+saturate\(\.46\);/s);
  assert.match(styles, /\.combat-unit-card\.dead\s*\{[^}]*filter:\s*brightness\(\.38\)\s+grayscale\(1\);/s);
  assert.match(styles, /\.combat-unit-card\.escaped\s*\{[^}]*filter:\s*brightness\(\.52\)\s+saturate\(\.25\);/s);
});

test('九宫格空位默认弱化，仅在悬停、键盘聚焦或拖入时增强', () => {
  assert.match(simulator, /class="combat-slot\$\{unit \? '' : ' empty'\}"/);
  assert.match(styles, /\.combat-slot\.empty\s*\{[^}]*border-color:[^}]*42%[^}]*background:[^}]*38%/s);
  assert.match(styles, /\.combat-add-slot\s*\{[^}]*opacity:\s*\.28;[^}]*transition:/s);
  assert.match(styles, /\.combat-slot\.empty:hover \.combat-add-slot,[\s\S]*\.combat-slot\.empty:focus-within \.combat-add-slot,[\s\S]*\.combat-slot\.empty\.drag-over \.combat-add-slot\s*\{[^}]*opacity:\s*\.92;/s);
});

test('九宫格右键菜单按空位和单位状态显示对应操作', () => {
  const openMenu = functionSource('openGridContextMenu');
  assert.match(openMenu, /event\.target\.closest\?\.\('\[data-slot\]'\)/);
  assert.match(openMenu, /event\.preventDefault\(\)/);
  assert.match(openMenu, /unit\s*\? `[\s\S]*恢复全部血量[\s\S]*移除单位[\s\S]*:\s*`[\s\S]*添加单位/);
  assert.match(openMenu, /unit\.config\.isSelf \? ' disabled title="“自己”不能移除"'/);
  assert.match(openMenu, /window\.innerWidth - bounds\.width - 8/);
  assert.match(openMenu, /window\.innerHeight - bounds\.height - 8/);

  const restore = functionSource('restoreUnitHp');
  assert.match(restore, /setRuntime\(unitId,\s*\{state:\s*'standing',\s*hp:\s*unit\.config\.maxHp,\s*dyingHits:\s*0\}\)/);
  assert.match(restore, /render\(\{liveOnly:\s*true\}\)/);
  assert.match(restore, /spawnCombatFloat\(unitId, 'heal', restored/);
  assert.match(functionSource('bindEvents'), /addEventListener\('contextmenu',\s*openGridContextMenu\)/);
  assert.match(functionSource('bindEvents'), /event\.target\.closest\('\.combat-slot\.empty\[data-slot\]'\)[\s\S]*openGridContextMenu\(event\)/);
  assert.doesNotMatch(simulator, /data-action="add-unit"[^>]*class="combat-add-slot"|data-action="open-slot-menu"/);
  assert.match(simulator, /'context-add-unit':\s*\(\) => addUnit/);
  assert.match(simulator, /data-context-unit-id=/);
  assert.match(simulator, /'context-delete-unit':\s*\(\) => deleteUnitById\(button\.dataset\.contextUnitId\)/);
  assert.match(simulator, /'context-restore-hp':\s*\(\) => restoreUnitHp\(button\.dataset\.contextUnitId\)/);
  assert.match(styles, /\.combat-slot-menu\s*\{[^}]*position:\s*fixed;[^}]*z-index:\s*1600;/s);
});

test('移除单位立即执行且不再弹出二次确认', () => {
  const remove = functionSource('deleteUnitById');
  assert.match(remove, /state\.engine\.removeUnit\(unit\.config\.id\)/);
  assert.match(remove, /updateScenarioFromEngine\(\)[\s\S]*render\(\)/);
  assert.doesNotMatch(remove, /showPrompt|confirmText|hideInput/);
});

test('自己名称与类型在编辑、复制和删除入口均受保护', () => {
  assert.match(simulator, /config\.isSelf \? ' self' : ''/);
  assert.match(simulator, /field\(config\.isSelf \? '名称（固定）' : '名称',[\s\S]{0,180}disabled:\s*config\.isSelf/);
  assert.match(simulator, /unit\.config\.isSelf && \(key === 'name' \|\| key === 'type'\)/);
  assert.match(simulator, /copy\.isSelf\s*=\s*false/);
  assert.match(simulator, /if \(unit\.config\.isSelf\) return toast\('“自己”是我方固定单位，不能移除'/);
});

test('单步到伤害事件只做战场增量刷新，不会在绘制前清空浮字', () => {
  const stepBattle = simulator.match(/function\s+stepBattle\(\)\s*\{([\s\S]*?)\n\s*\}/)?.[1];
  assert.ok(stepBattle, '缺少 stepBattle 实现');
  assert.match(stepBattle, /stepToNextEvent\(\)/);
  assert.match(stepBattle, /render\(\{liveOnly:\s*true\}\)/);
  assert.match(stepBattle, /renderEditor\(\)/);
  assert.doesNotMatch(stepBattle, /(?:^|[^\w])render\(\s*\)/);
});

test('手机客户端预览固定为 390×844、完整九宫格与十六个稳定技能位', () => {
  const shell = functionSource('renderShell');
  assert.match(simulator, /const CLIENT_UI_SPEC_VERSION = '3\.6'/);
  assert.match(simulator, /const CLIENT_VIEWPORT = Object\.freeze\(\{id: '390x844', width: 390, height: 844/);
  assert.doesNotMatch(simulator, /360x800|430x932/);
  assert.match(shell, /data-action="toggle-client-preview"/);
  assert.doesNotMatch(shell, /data-control="client-viewport"|<select[^>]*手机客户端预览尺寸/);
  assert.match(shell, /combat-client-preview-tools[\s\S]*data-action="toggle-run"[\s\S]*data-action="reset"[\s\S]*data-action="exit-client-preview"[\s\S]*data-action="toggle-client-martial-auto"/);
  assert.doesNotMatch(shell, /combat-client-viewport-fixed|390 × 844/);
  assert.doesNotMatch(shell, /combat-client-preview-bar|手机客户端预览设置|基准动效/);
  assert.match(shell, /combat-client-action-dock/);
  const dock = functionSource('renderClientActionDock');
  assert.match(dock, /slice\(0, 16\)/);
  assert.match(dock, /16 - actions\.length/);
  assert.match(dock, /combat-client-action-grid/);
  assert.doesNotMatch(dock, /combat-client-command-head|client-preview-basic|当前操作者|当前目标|战斗预览/);
  assert.match(styles, /\.client-preview-active \.combat-layout\s*\{[^}]*width:\s*var\(--client-preview-width\);[^}]*height:\s*var\(--client-preview-height\);/s);
  assert.match(styles, /\.client-preview-active \.combat-arena-panel\s*\{[^}]*grid-template-rows:\s*minmax\(0,\s*4fr\) minmax\(0,\s*1fr\);/s);
  assert.match(styles, /\.client-preview-active \.combat-battlefield-content\s*\{[^}]*grid-template-rows:\s*max-content minmax\(0,\s*1fr\) max-content;/s);
  assert.match(styles, /\.client-preview-active \.combat-battlefield-content > \.combat-team-zone:first-child\s*\{[^}]*align-self:\s*start;/s);
  assert.match(styles, /\.client-preview-active \.combat-battlefield-content > \.combat-team-zone:last-child\s*\{[^}]*align-self:\s*end;/s);
  assert.match(styles, /\.client-preview-active \.combat-battlefield\s*\{[^}]*background:\s*#000;/s);
  assert.doesNotMatch(styles, /\.client-preview-active \.combat-battlefield\s*\{[^}]*linear-gradient\(to bottom/s);
  assert.match(styles, /\.client-preview-active \.combat-slot\.empty\s*\{[^}]*--formation-corner:\s*rgb\(255 255 255 \/ 9%\);[^}]*border-color:\s*transparent;[^}]*linear-gradient\(var\(--formation-corner\)/s);
  assert.match(styles, /\.client-preview-active \.combat-slot:not\(\.empty\)\s*\{[^}]*border-color:\s*transparent;[^}]*background:\s*transparent;/s);
  assert.match(styles, /\.client-preview-active \.combat-facing-client\s*\{\s*display:\s*none;/s);
  assert.match(styles, /\.client-preview-active \.combat-scoreboard\s*\{\s*display:\s*none;/);
  assert.match(styles, /\.client-preview-active \.combat-grid\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\);/s);
  assert.match(styles, /\.combat-slot:not\(\.empty\)::after\s*\{[^}]*radial-gradient\(ellipse,[^}]*filter:\s*blur\(2px\);/s);
  assert.match(styles, /\.combat-battlefield-content > \.combat-team-zone:first-child \.combat-grid\s*\{[^}]*transform:\s*perspective\(520px\) rotateX\(var\(--client-enemy-perspective-angle, 8deg\)\);[^}]*transform-origin:\s*center center;/s);
  assert.match(styles, /\.combat-battlefield-content > \.combat-team-zone:last-child \.combat-grid\s*\{[^}]*transform:\s*perspective\(520px\) rotateX\(var\(--client-ally-perspective-angle, -10deg\)\);[^}]*transform-origin:\s*center center;/s);
  assert.match(styles, /\.combat-slot\[data-team="enemy"\]\[data-slot\^="back_"\]\s*\{\s*opacity:\s*\.86;\s*\}/s);
  assert.match(styles, /\.combat-slot\[data-team="enemy"\]\[data-slot\^="middle_"\]\s*\{\s*opacity:\s*\.94;\s*\}/s);
  assert.match(styles, /\.client-preview-active \.combat-unit-card\s*\{[^}]*border:\s*1px solid var\(--formation-card-border\);[^}]*background:\s*var\(--formation-card-background\);/s);
  assert.doesNotMatch(styles, /formation-card-cut|formation-card-tilt/);
  assert.doesNotMatch(styles, /\.client-preview-active \.combat-unit-card::before/);
  assert.match(styles, /\.client-preview-active \.combat-client-action-grid\s*\{[^}]*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\);[^}]*grid-template-rows:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\);/s);
  assert.match(styles, /\.combat-unit-card\.client-targeted[\s\S]*outline:[\s\S]*box-shadow:/);
  assert.match(styles, /\.client-preview-active \.combat-client-preview-tools\s*\{[^}]*position:\s*fixed;[^}]*right:\s*24px;[^}]*bottom:\s*24px;/s);
});

test('手机客户端武学自动释放总开关控制主角全部招式', () => {
  const toggle = functionSource('toggleClientMartialAuto');
  const paint = functionSource('paintClientMartialAutoToggle');
  const shell = functionSource('renderShell');
  assert.match(shell, /combat-client-preview-control-row[\s\S]*combat-client-martial-auto/);
  assert.match(toggle, /enabledActions\.every\(action => action\.auto\)/);
  assert.match(toggle, /action\.auto = nextEnabled/);
  assert.match(toggle, /state\.engine\.updateUnit\(actor\.config\.id, \{actions\}\)/);
  assert.match(toggle, /updateScenarioFromEngine\(\)/);
  assert.match(paint, /aria-pressed[\s\S]*已开启[\s\S]*已关闭/);
  assert.match(styles, /\.combat-client-martial-auto\.active/);
});

test('手机客户端按钮预演只分发只读效果，不改战斗方案与运行数值', () => {
  const basic = functionSource('previewClientBasicAttack');
  const action = functionSource('previewClientAction');
  const result = functionSource('presentCombatResult');
  [basic, action].forEach(source => {
    assert.match(source, /preview:\s*true/);
    assert.match(source, /requiresResult:\s*false/);
    assert.doesNotMatch(source, /updateUnit|setRuntime|updateScenarioFromEngine|savePlanningNow/);
  });
  assert.match(basic, /state\.effectRuntime\?\.dispatch/);
  assert.match(action, /state\.martialRuntime\?\.dispatch/);
  assert.match(result, /if \(event\.preview\) return/);
  assert.match(functionSource('bindEvents'), /state\.clientTargetId[\s\S]*kind:\s*'lock'/);
});

test('手机客户端预览同时具备人工入口和结构化 AI 操作', () => {
  assert.match(functionSource('init'), /window\.__mudCombatPreview\s*=\s*Object\.freeze\(\{get:\s*clientPreviewState,\s*set:\s*setClientPreview,\s*setPerspective:\s*setClientPerspective\}\)/);
  assert.match(html, /combatPreview:window\.__mudCombatPreview\?\.get\?\.\(\)/);
  assert.match(html, /payload\.type==='setCombatPreview'/);
  assert.match(html, /payload\.viewport==='390x844'/);
  assert.doesNotMatch(html, /360x800|430x932/);
  assert.match(html, /window\.__mudCombatPreview\.set\(\{enabled:payload\.enabled,viewport:payload\.viewport\}\)/);
  assert.match(html, /payload\.type==='setCombatPerspective'/);
  assert.match(html, /payload\[key\]>=-100&&payload\[key\]<=100/);
  assert.match(html, /window\.__mudCombatPreview\.setPerspective\(\{enemy:payload\.enemy,ally:payload\.ally\}\)/);
});

test('手机客户端透视面板独立实时调节敌我方向与强度', () => {
  const shell = functionSource('renderShell');
  const apply = functionSource('applyClientPerspective');
  const set = functionSource('setClientPerspective');
  const renderTools = functionSource('renderClientPerspectiveTools');
  const events = functionSource('bindEvents');
  const previewState = functionSource('clientPreviewState');
  assert.match(simulator, /const CLIENT_PERSPECTIVE_MIN = -100;/);
  assert.match(simulator, /const CLIENT_PERSPECTIVE_MAX = 100;/);
  assert.match(simulator, /const CLIENT_PERSPECTIVE_DEFAULTS = Object\.freeze\(\{enemy: 80, ally: -100\}\)/);
  assert.match(shell, /data-action="toggle-client-perspective"[\s\S]*data-role="client-perspective-panel"[\s\S]*data-client-perspective="enemy"[\s\S]*data-client-perspective="ally"/);
  assert.match(shell, /type="range" min="-100" max="100"/);
  assert.match(shell, /type="number" min="-100" max="100"/);
  assert.match(apply, /--client-enemy-perspective-angle[\s\S]*state\.clientPerspective\.enemy \/ 10/);
  assert.match(apply, /--client-ally-perspective-angle[\s\S]*state\.clientPerspective\.ally \/ 10/);
  assert.match(set, /normalizeClientPerspective\(options\[team\]/);
  assert.match(set, /renderClientPerspectiveTools\(Boolean\(renderOptions\.preserveActiveNumber\)\)/);
  assert.match(set, /invalidateBattlefieldGeometry\(\)[\s\S]*effectRuntime\?\.resize[\s\S]*martialRuntime\?\.resize/);
  assert.match(renderTools, /panel\.hidden = !state\.clientPerspectiveOpen/);
  assert.match(renderTools, /signedClientPerspective/);
  assert.match(renderTools, /preserveActiveNumber[\s\S]*document\.activeElement === input[\s\S]*input\.type === 'number'[\s\S]*CLIENT_PERSPECTIVE_MIN[\s\S]*CLIENT_PERSPECTIVE_MAX/);
  assert.match(renderTools, /input\.valueAsNumber = nextValue/);
  assert.match(renderTools, /input\.setAttribute\('value', String\(nextValue\)\)/);
  assert.match(events, /input\.matches\?\.\('\[data-client-perspective\]'\)[\s\S]*setClientPerspective\(\{\[team\]: input\.value\}, \{preserveActiveNumber: input\.type === 'number'\}\)/);
  assert.match(events, /'toggle-client-perspective': toggleClientPerspectiveTools/);
  assert.match(events, /'reset-client-perspective': \(\) => setClientPerspective\(CLIENT_PERSPECTIVE_DEFAULTS\)/);
  assert.match(previewState, /perspective:\s*\{\.\.\.state\.clientPerspective\}/);
  assert.match(styles, /\.combat-client-perspective-panel\s*\{[^}]*width:\s*264px;[^}]*display:\s*grid|\.combat-client-perspective-panel\s*\{[^}]*display:\s*grid;[^}]*width:\s*264px;/s);
  assert.match(styles, /\.combat-client-perspective-panel input\[type="range"\]/);
  assert.match(styles, /\.combat-client-perspective-panel input\[type="number"\]/);
});

test('手机客户端预览保留自动普攻表现并随 6.25 安装包携带规范', () => {
  assert.match(effects, /const DEFAULT_EFFECT_ID = 'impact-rhythm'/);
  const preview = functionSource('setClientPreview');
  assert.doesNotMatch(preview, /activate\('impact-rhythm'/);
  assert.doesNotMatch(preview, /clientPreviousEffectMode/);
  assert.match(functionSource('previewClientBasicAttack'), /state\.effectRuntime\?\.dispatch\(/);
  assert.equal(packageJson.version, '6.25.0');
  assert.match(html, /版本 6\.25/);
  assert.ok(packageJson.build.extraResources.map(item => item.from).includes('COMBAT_CLIENT_UI_SPEC.md'));
});

test('手机客户端战场右侧统计抽屉实时显示累计伤害、累计承伤与秒伤排行', () => {
  const shell = functionSource('renderShell');
  const value = functionSource('clientStatsValue');
  const format = functionSource('formatClientStatsValue');
  const team = functionSource('renderClientStatsTeam');
  const drawer = functionSource('renderClientStatsDrawer');
  const live = functionSource('paintBattlefieldLive');
  const events = functionSource('bindEvents');
  assert.match(shell, /combat-battlefield[\s\S]*combat-client-stats-drawer[\s\S]*combat-client-action-dock/);
  assert.equal(numericConstant('CLIENT_STATS_REFRESH_MS'), 400);
  assert.match(value, /damageTaken/);
  assert.match(value, /metric === 'dps'[\s\S]*damageDealt\)\) \/ duration/);
  assert.match(value, /return Math\.max\(0, number\(unit\.damageDealt\)\)/);
  assert.match(format, /amount > 1000/);
  assert.match(format, /toFixed\(1\)\.replace\(\/\\\.0\$\//);
  assert.match(team, /sort\(\(a, b\) => b\.value - a\.value/);
  assert.match(team, /entries\[0\]\?\.value/);
  assert.match(team, /entry\.value \/ maximum/);
  assert.match(team, /combat-client-stat-name/);
  assert.match(team, /<strong>\$\{formatClientStatsValue\(entry\.value\)\}<\/strong><small>\$\{percentage\}%<\/small>/);
  assert.match(drawer, /data-client-stats-metric="damageDealt"[\s\S]*>伤害<\/button>/);
  assert.match(drawer, /data-client-stats-metric="dps"/);
  assert.match(drawer, /data-client-stats-metric="damageTaken"/);
  assert.match(drawer, />秒伤<\/button>/);
  assert.match(drawer, /data-action="toggle-client-stats"/);
  assert.match(live, /state\.clientStatsOpen[\s\S]*CLIENT_STATS_REFRESH_MS[\s\S]*renderClientStatsDrawer\(\)/);
  assert.match(events, /state\.clientStatsOpen = !state\.clientStatsOpen/);
  assert.match(functionSource('closeClientStatsForExternalButton'), /closest\?\.\('button'\)[\s\S]*combat-client-stats-panel[\s\S]*combat-client-preview-tools[\s\S]*state\.clientStatsOpen = false/);
  assert.match(styles, /\.client-preview-active \.combat-client-stats-drawer\s*\{[^}]*right:\s*0;[^}]*bottom:\s*8px;[^}]*width:\s*74%;[^}]*transform:\s*translateX\(100%\);[^}]*transition:\s*transform 260ms/s);
  assert.match(styles, /\.client-preview-active \.combat-client-stats-drawer\.open\s*\{\s*transform:\s*translateX\(0\);/);
  assert.match(styles, /\.client-preview-active \.combat-client-stats-handle\s*\{[^}]*left:\s*-29px;[^}]*pointer-events:\s*auto;/s);
  assert.match(styles, /\.client-preview-active \.combat-client-stats-metrics\s*\{[^}]*grid-template-columns:\s*repeat\(3,/s);
  assert.match(styles, /\.combat-client-stat-bar > i\s*\{[^}]*background:\s*#32945a;/s);
  assert.match(styles, /\.combat-client-stat-team\.enemy \.combat-client-stat-bar > i\s*\{\s*background:\s*#c94747;/);
});

test('手机客户端阵线标签只在开场短暂滑出，策划标尺不在实战画面常驻', () => {
  const attach = functionSource('attachEngine');
  const frontline = functionSource('syncClientFrontlineCue');
  const paintBreak = functionSource('paintClientFormationBreak');
  const previewAction = functionSource('previewClientAction');
  assert.equal(numericConstant('CLIENT_FORMATION_INTRO_MS'), 1900);
  assert.equal(numericConstant('CLIENT_FORMATION_CUE_MS'), 1900);
  assert.match(attach, /event\.type === 'battle_start'\) showClientFormationIntro\(\)/);
  assert.match(frontline, /已破 · \$\{FORMATION_ROW_LABELS\[current\]\}暴露/);
  assert.match(frontline, /kind: 'break'/);
  assert.match(frontline, /brokenRowIndex: previous/);
  assert.match(paintBreak, /--formation-travel-y/);
  assert.match(paintBreak, /--formation-travel-20/);
  assert.match(simulator, /data-role="client-formation-break-layer"/);
  assert.match(simulator, /combat-formation-crack crack-core/);
  assert.match(simulator, /combat-formation-shard shard-12/);
  assert.match(previewAction, /presentClientFormationActionCue\(actor, action, executionId, primary\.config\.id\)/);
  assert.match(styles, /\.client-preview-active\.client-formation-intro \.combat-row-labels[\s\S]*combat-client-row-intro 1900ms/);
  assert.match(styles, /@keyframes combat-client-row-intro[\s\S]*translateX\(-28px\)/);
  assert.match(styles, /@keyframes combat-formation-crack-draw/);
  assert.match(styles, /@keyframes combat-formation-shard-flight/);
  assert.match(styles, /@keyframes combat-formation-surge/);
  assert.match(styles, /@keyframes combat-formation-line-exposed/);
  assert.doesNotMatch(styles, /combat-formation-line-collapse/);
  assert.doesNotMatch(simulator, /classList\.add\('client-line-broken'\)/);
  assert.match(styles, /\.client-preview-active \.combat-formation-cracks\s*\{[^}]*background:\s*transparent;/s);
  assert.match(styles, /combat-formation-break-layer\.active \.combat-formation-crack\s*\{\s*animation:/);
  assert.match(styles, /combat-formation-break-layer\.active \.combat-formation-shard\s*\{\s*animation:/);
  assert.match(functionSource('showClientFormationCue'), /clientFormationCue\?\.kind === 'break' && kind !== 'break'/);
  assert.match(styles, /\.combat-formation-notice\.cue-break\s*\{[^}]*border:\s*0;[^}]*background:\s*transparent;[^}]*box-shadow:\s*none;[^}]*text-shadow:/s);
  assert.doesNotMatch(styles, /\.combat-formation-notice\.cue-break\s*\{[^}]*linear-gradient/s);
  assert.match(styles, /\.client-preview-active \.combat-team-heading\s*\{\s*display:\s*none;/);
  assert.match(styles, /\.client-preview-active \.combat-slot-label\s*\{\s*display:\s*none;/);
  assert.match(styles, /\.client-preview-active \.combat-facing-planner\s*\{\s*display:\s*none;/);
  assert.match(styles, /\.client-preview-active \.combat-grid-wrap\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\);/s);
});

test('手机客户端单位卡片内部紧凑成组且目标名不挤占攻速条', () => {
  assert.match(styles, /\.client-preview-active \.combat-unit-card\s*\{[^}]*grid-template-rows:\s*auto auto auto auto minmax\(14px, auto\);[^}]*align-content:\s*center;[^}]*gap:\s*2px;/s);
  assert.match(styles, /\.client-preview-active \.combat-slot:not\(\.empty\)\s*\{[^}]*display:\s*flex;[^}]*align-items:\s*center;/s);
  assert.match(styles, /\.client-preview-active \.combat-unit-card\s*\{[^}]*height:\s*auto;[^}]*min-height:\s*64px;/s);
  assert.match(styles, /\.client-preview-active \.combat-attack-timer\s*\{[^}]*grid-template-columns:\s*8px minmax\(0,\s*1fr\);[^}]*gap:\s*2px;/s);
  assert.match(styles, /\.client-preview-active \.combat-meter\.attack\s*\{\s*height:\s*3px;/);
  assert.match(styles, /\.client-preview-active \.combat-attack-target\s*\{[^}]*position:\s*absolute;[^}]*width:\s*1px;[^}]*clip:\s*rect\(0,\s*0,\s*0,\s*0\);/s);
  assert.match(styles, /\.client-preview-active \.combat-card-name\s*\{\s*font-size:\s*10px;/);
  assert.match(simulator, /combat-attack-timer-placeholder/);
  assert.match(styles, /\.combat-attack-timer-placeholder\s*\{\s*display:\s*none;/);
  assert.match(styles, /\.client-preview-active \.combat-attack-timer-placeholder\s*\{\s*display:\s*grid;\s*visibility:\s*hidden;/);
  assert.match(styles, /\.client-preview-active \.combat-meter\.mp > i\s*\{\s*background:\s*#2589dc;/);
});

test('手机客户端卡片底部状态条支持武学添加、倒计时、自动到期与点击移除', () => {
  const apply = functionSource('applyClientActionTestStatuses');
  const add = functionSource('applyClientTestStatus');
  const markup = functionSource('clientTestStatusMarkup');
  const paint = functionSource('paintClientTestStatuses');
  const remove = functionSource('removeClientTestStatus');
  const clearUnit = functionSource('clearClientTestStatusesForUnit');
  const pool = functionSource('randomClientTestStatus');
  const preview = functionSource('previewClientAction');
  const pointer = functionSource('endClientStatusPointer');
  const names = constant => {
    const match = simulator.match(new RegExp(`const ${constant} = Object\\.freeze\\(\\[([\\s\\S]*?)\\]\\);`));
    assert.ok(match, `缺少 ${constant}`);
    return [...match[1].matchAll(/'([^']+)'/g)].map(item => item[1]);
  };
  const buffs = names('CLIENT_TEST_BUFF_NAMES');
  const debuffs = names('CLIENT_TEST_DEBUFF_NAMES');
  assert.equal(buffs.length, 50);
  assert.equal(debuffs.length, 50);
  assert.equal(new Set([...buffs, ...debuffs]).size, 100);
  [...buffs, ...debuffs].forEach(name => assert.ok(Array.from(name).length <= 4, `${name} 超过四个字`));
  assert.match(simulator, /CLIENT_TEST_STATUS_POOL = Object\.freeze\(\[[\s\S]*CLIENT_TEST_BUFF_NAMES\.map[\s\S]*CLIENT_TEST_DEBUFF_NAMES\.map/);
  const durationMatch = simulator.match(/const CLIENT_TEST_STATUS_DURATIONS = Object\.freeze\(\[([\s\S]*?)\]\);/);
  assert.ok(durationMatch, '缺少测试状态持续时间分布');
  const repeated = [...durationMatch[1].matchAll(/\[([^\]]+)\]\.flatMap\(duration => Array\((\d+)\)\.fill\(duration\)\)/g)];
  const durations = repeated.flatMap(match => match[1].split(',').map(Number).flatMap(value => Array(Number(match[2])).fill(value)));
  durations.push(...[...durationMatch[1].matchAll(/^\s*(\d+)\s*$/gm)].map(match => Number(match[1])));
  assert.equal(durations.length, 50);
  assert.equal(durations.reduce((sum, value) => sum + value, 0) / durations.length, 6);
  assert.equal(Math.max(...durations), 20);
  assert.equal(Math.min(...durations), 3);
  assert.equal((simulator.match(/duration: CLIENT_TEST_STATUS_DURATIONS\[index\]/g) || []).length, 2);
  assert.match(simulator, /const JINGHONG_RANDOM_STATUS_PRESET_ID = 'jinghong_sword'/);
  assert.match(simulator, /CLIENT_TEST_STATUS_BY_PRESET[\s\S]*cloud_piercing_sword[\s\S]*soul_chasing_dart[\s\S]*golden_bell_guard/);
  assert.match(simulator, /data-client-statuses/);
  assert.match(simulator, /data-action="remove-client-status"/);
  assert.doesNotMatch(markup, /data-client-status-seconds|<small/);
  assert.match(apply, /action\.presetId === JINGHONG_RANDOM_STATUS_PRESET_ID[\s\S]*clientJinghongStatusExecutions[\s\S]*randomClientTestStatus\(\)/);
  assert.match(apply, /CLIENT_TEST_STATUS_BY_PRESET\[action\.presetId\]/);
  assert.match(pool, /CLIENT_TEST_STATUS_POOL\[Math\.floor\(Math\.random\(\) \* CLIENT_TEST_STATUS_POOL\.length\)\]/);
  assert.match(preview, /clientDesignatedStatusTarget\(primary\)/);
  assert.match(add, /expiresAt:\s*now \+ durationMs/);
  assert.match(add, /current[\s\S]*Object\.assign\(current/);
  assert.match(add, /unit\.runtime\.state !== 'standing'/);
  assert.match(paint, /item\.expiresAt > now/);
  assert.match(paint, /unit\.runtime\.state !== 'standing'[\s\S]*clearClientTestStatusesForUnit\(unitId\)/);
  assert.match(remove, /filter\(item => item\.instanceId !== instanceId\)/);
  assert.match(clearUnit, /state\.clientTestStatuses\.delete\(unitId\)/);
  assert.match(functionSource('paintUnitCard'), /unit\.runtime\.state !== 'standing'[\s\S]*clearClientTestStatusesForUnit\(unit\.config\.id\)/);
  assert.match(functionSource('clientDesignatedStatusTarget'), /selected\?\.runtime\.state === 'standing'/);
  [apply, add, paint, remove, clearUnit].forEach(source => assert.doesNotMatch(source, /updateUnit|updateScenarioFromEngine|savePlanningNow|engine\.advance/));
  assert.match(styles, /\.client-preview-active \.combat-client-statuses\s*\{[^}]*display:\s*flex;[^}]*min-height:\s*14px;/s);
  assert.match(styles, /\.client-preview-active \.combat-client-statuses\s*\{[^}]*overflow-x:\s*auto;[^}]*touch-action:\s*pan-x;/s);
  assert.match(styles, /\.client-preview-active \.combat-client-status\s*\{[^}]*flex:\s*0 0 auto;[^}]*width:\s*max-content;[^}]*min-width:\s*max-content;/s);
  assert.match(styles, /\.combat-client-status\.debuff > i\s*\{\s*background:\s*#d54a48;/);
  assert.match(styles, /--client-status-ratio/);
  assert.match(pointer, /clientStatusSuppressClickUntil = performance\.now\(\) \+ 350/);
  assert.match(functionSource('bindEvents'), /performance\.now\(\) < state\.clientStatusSuppressClickUntil/);
});

test('手机客户端四行四列武学操作位使用纯文字与左右冷却信息', () => {
  const dock = functionSource('renderClientActionDock');
  const action = functionSource('clientActionButton');
  assert.match(action, /combat-client-action-name/);
  assert.match(action, /combat-client-action-meta/);
  assert.doesNotMatch(action, /<i(?:\s|>)/);
  assert.doesNotMatch(action, /<b(?:\s|>)/);
  assert.doesNotMatch(dock, /<i(?:\s|>)/);
  assert.doesNotMatch(dock, /<b(?:\s|>)/);
  assert.match(styles, /\.client-preview-active \.combat-client-action\s*\{(?=[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\) auto;)(?=[^}]*min-height:\s*0;)[^}]*\}/s);
  assert.match(styles, /\.client-preview-active \.combat-client-action::after\s*\{[^}]*inset:\s*0;[^}]*background:\s*rgb\(0 0 0 \/ 66%\);[^}]*transform:\s*scaleX\([^)]*client-cooldown-ratio/s);
  assert.match(styles, /\.client-preview-active \.combat-client-action-meta\s*\{[^}]*text-align:\s*right;/s);
  assert.match(styles, /\.client-preview-active \.combat-client-action\s*\{[^}]*--client-action-color:\s*#a8a8a8;/s);
});

test('手机客户端成功预演不弹出提示，仅保留异常提示', () => {
  const basic = functionSource('previewClientBasicAttack');
  const action = functionSource('previewClientAction');
  const preset = functionSource('previewMartialPreset');
  [basic, action, preset].forEach(source => {
    assert.doesNotMatch(source, /toast\(`(?:正在预演|预演普攻)/);
  });
  assert.match(action, /if \(!primary\) return toast\('当前没有可用于预演的目标'/);
});
