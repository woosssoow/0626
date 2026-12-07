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
const formulaSimulator = fs.readFileSync(path.join(assets, 'formula-simulator.js'), 'utf8');
const formulaStyles = fs.readFileSync(path.join(assets, 'formula-simulator.css'), 'utf8');
const itemSimulator = fs.readFileSync(path.join(assets, 'item-simulator.js'), 'utf8');
const itemStyles = fs.readFileSync(path.join(assets, 'item-simulator.css'), 'utf8');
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
  ['identity', 'resources', 'equipment', 'basic-attack', 'derived-stats', 'modifiers', 'actions']
    .forEach(section => assert.match(simulator, new RegExp(`data-editor-section="${section}"`)));
  assert.match(simulator, /data-editor-section="martial-locked-moves"/);

  assert.match(simulator, /editorOpenSections:\s*new Set\(\)/);
  assert.match(simulator, /details\.open\s*=\s*state\.editorOpenSections\.has\(details\.dataset\.editorSection\)/);
  assert.match(simulator, /addEventListener\('toggle',[\s\S]*?state\.editorOpenSections\.add\([\s\S]*?state\.editorOpenSections\.delete\([\s\S]*?true\);/);

  assert.doesNotMatch(simulator, /<details\s+open(?:\s|>)/);
  assert.doesNotMatch(simulator, /handName === 'mainHand' \? ' open'/);
  assert.doesNotMatch(simulator, /\$\{state\.engine\.scenario\.id\}::\$\{unit\.config\.id\}/);
  assert.doesNotMatch(simulator, /dataset\.editorContext|data-editor-context/);
  assert.doesNotMatch(simulator, /state\.editorOpenSections\s*=|state\.editorOpenSections\.clear\s*\(/);
});

test('公式与参数页面按计算链展示公式并随安装包携带资源', () => {
  assert.match(html, /data-app-page="formulas"/);
  assert.match(html, /id="formula-simulation-page"/);
  assert.match(html, /formula-simulator\.js/);
  assert.match(formulaSimulator, /id:'hit',label:'命中'/);
  assert.doesNotMatch(formulaSimulator, /id:'hit',name:'命中 \/ 闪避'/);
  assert.match(formulaSimulator, /我方命中/);
  assert.match(formulaSimulator, /敌方闪避/);
  assert.match(formulaSimulator, /formula-term/);
  assert.match(formulaSimulator, /PIPELINE_STEPS/);
  assert.match(formulaSimulator, /data-formula-pipeline-step/);
  assert.match(formulaSimulator, /完整流程自动演示，每秒推进一步/);
  assert.match(formulaSimulator, /data-formula-action="toggle-pipeline"/);
  assert.match(formulaSimulator, /formula-pipeline-connector/);
  assert.match(formulaSimulator, /--pipeline-delay:\$\{index\}s/);
  assert.match(formulaStyles, /formula-pipeline-connector::after/);
  assert.match(formulaStyles, /formula-pipeline-border-sweep/);
  assert.match(formulaSimulator, /formula-pipeline-step-glint/);
  assert.match(formulaStyles, /formula-pipeline-vertical-sweep/);
  assert.match(formulaStyles, /animation-delay:var\(--pipeline-delay\)/);
  assert.doesNotMatch(formulaStyles, /animation-delay:calc\(var\(--pipeline-index\) \* -1s\)/);
  assert.doesNotMatch(formulaSimulator, /id:'checks',name:'命中与防御判定'/);
  assert.match(formulaSimulator, /id:'crit',label:'会心',status:'suggested',formula:/);
  assert.match(formulaSimulator, /id:'parry',label:'招架',status:'suggested',formula:/);
  assert.match(formulaSimulator, /ATTRIBUTE_SECTIONS/);
  assert.match(formulaSimulator, /一、原生输入/);
  assert.match(formulaSimulator, /formula-attribute-section-link/);
  assert.match(formulaSimulator, /formula-attribute-lane-\$\{section\.id\}/);
  assert.match(formulaSimulator, /formula-compact-overview/);
  assert.match(formulaSimulator, /nodeButton\(item,'formula-index-node'\)/);
  assert.doesNotMatch(formulaSimulator, /formula-arrow/);
  assert.doesNotMatch(formulaSimulator, /formula-attribute-lane-head"><strong/);
  assert.match(formulaSimulator, /当前套路/);
  assert.match(formulaSimulator, /外功攻击/);
  assert.match(formulaSimulator, /growthChartMarkup/);
  assert.match(formulaSimulator, /LEVEL_EXPERIENCE/);
  assert.match(formulaSimulator, /\[40,206020,18480\]/);
  assert.match(formulaSimulator, /\[100,15172170,null\]/);
  assert.match(formulaSimulator, /EXPERIENCE_ANCHORS/);
  assert.match(formulaSimulator, /levelExperienceRows/);
  assert.match(formulaSimulator, /升级经验公式与参数/);
  assert.match(formulaSimulator, /experienceLevelFactor/);
  assert.match(formulaSimulator, /experienceBase/);
  assert.match(formulaSimulator, /formula-params-inline/);
  assert.doesNotMatch(formulaSimulator, /<aside class="formula-params">/);
  assert.match(formulaSimulator, /item\.status==='locked'\?'':/);
  assert.match(formulaSimulator, /升到下一级经验/);
  assert.match(formulaSimulator, /达到本级累计经验/);
  assert.match(formulaSimulator, /data-growth-level/);
  assert.match(formulaSimulator, /1–100 级成长曲线/);
  assert.match(formulaSimulator, /升级经验曲线/);
  assert.match(formulaSimulator, /formula-growth-xp-svg/);
  assert.match(formulaSimulator, /label:'会心'/);
  assert.match(formulaSimulator, /敌方御心/);
  assert.match(formulaSimulator, /伤害结算顺序/);
  assert.match(formulaSimulator, /保存后会同步到战斗模拟方案/);
  assert.match(formulaStyles, /formula-flow-wrap/);
  assert.match(formulaStyles, /formula-attribute-overview/);
  assert.match(formulaStyles, /formula-growth-chart/);
  assert.match(formulaStyles, /formula-growth-xp-svg/);
  assert.match(formulaStyles, /formula-growth-experience-params/);
  assert.match(formulaStyles, /grid-template-columns:repeat\(5,minmax\(140px,1fr\)\)/);
  assert.match(formulaStyles, /formula-groups[^\{]*\{[^}]*overflow-x:auto/);
  assert.match(formulaStyles, /formula-groups > \.formula-group\s*\{[^}]*margin:0/);
  assert.match(formulaStyles, /formula-attribute-section-link/);
  assert.match(formulaStyles, /grid-template-columns:145px minmax\(0,1fr\)/);
  assert.match(formulaStyles, /formula-compact-cards/);
  assert.match(formulaStyles, /formula-index-node/);
  const resources = packageJson.build.extraResources.map(item => item.from);
  assert.ok(resources.includes('assets/formula-simulator.js'));
  assert.ok(resources.includes('assets/formula-simulator.css'));
});

test('战斗动效使用独立版本化 SDK、注册表与受管生命周期', () => {
  assert.match(effects, /const API_VERSION = '1\.0'/);
  assert.match(effects, /function registerCombatEffect\(definition\)/);
  assert.match(effects, /function createRuntime\(adapter, options = \{\}\)/);
  assert.match(effects, /function createScope\(adapter, initialSpeed = 1, initiallyPaused = false\)/);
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

test('战斗模拟已彻底下线旧版32招式库并接入四槽位武学激发与卡片画廊选择器', () => {
  const shell = functionSource('renderShell');
  const loadoutEditor = functionSource('renderMartialLoadoutEditor');
  const openPicker = functionSource('openUnitMartialPicker');
  const bindings = functionSource('bindEvents');

  assert.doesNotMatch(shell, /combat-martial-library-dialog/);
  assert.doesNotMatch(simulator, /open-martial-library|add-custom-action|actionFromMartialPreset|renderMartialLibraryDialog/);
  assert.match(loadoutEditor, /武学激发与招式/);
  assert.match(loadoutEditor, /data-action="toggle-unit-exiled"/);
  assert.match(loadoutEditor, /data-action="open-unit-martial-picker"/);
  assert.match(loadoutEditor, /data-martial-slot-level=/);
  assert.match(loadoutEditor, /data-martial-move-toggle="enabled"/);
  assert.match(loadoutEditor, /data-martial-move-toggle="auto"/);
  assert.match(openPicker, /Pickers\.openMartialPicker\(/);
  assert.match(openPicker, /showPreview:\s*true/);
  assert.match(bindings, /'open-unit-martial-picker'/);
  assert.match(bindings, /'toggle-unit-exiled'/);
  assert.match(simulator, /addEventListener\('mud-martial-store-changed',\s*syncUnitsAfterMartialOrBuffChange\)/);
  assert.match(simulator, /addEventListener\('mud-buff-store-changed',\s*syncUnitsAfterMartialOrBuffChange\)/);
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

test('主模拟器按每次伤害发送语义事件，由动效系统呈现结果', () => {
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
  ['fist', 'blade', 'sword', 'staff', 'spear', 'whip', 'dart']
    .forEach(weapon => assert.match(presets, new RegExp(weapon + ": 'M ")));
  assert.match(functionSource('initializeEffectRuntime'), /spear:\s*'M -9 -1\.2/);
  assert.match(cinematics, /spear:\s*'M -27 6/);
  assert.match(itemSimulator, /spear:'枪'/);
  assert.match(itemSimulator, /\['staff', 'spear'\]\.includes\(preset\.weaponType\)/);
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
  assert.match(functionSource('paintUnitCard'), /const visibleHp = presentedHp\(unit\)[\s\S]*setHpMeter\(card\.querySelector\('\[data-meter="hp"\]'\),\s*visibleHp,\s*(?:unit\.config\.maxHp|maxHp)\)/);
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

test('所有单位只显示一根银色行动条，副武器没有独立进度', () => {
  assert.match(styles, /--combat-silver:\s*#cbd5e1;/);
  assert.match(styles, /\.combat-meter\.attack > i\s*\{\s*background:\s*var\(--combat-silver\);\s*\}/);
  assert.doesNotMatch(styles, /\.combat-meter\.attack\.(?:main|off)\s*>\s*i\s*\{[^}]*background\s*:/s);
  const card = functionSource('unitCard');
  assert.match(card, /actionTimer\(runtime\.mainProgress\)/);
  assert.match(card, /data-action-progress="\$\{percent\}"/);
  assert.doesNotMatch(card, /combat-attack-label|combat-attack-target/);
  assert.doesNotMatch(card, /runtime\.offProgress|combat-attack-timer-placeholder/);
  assert.match(functionSource('paintUnitCard'), /paintActionProgress\(unit, card\)/);
  assert.match(functionSource('paintActionProgress'), /timer\.title = `行动进度 \$\{percent\}%`/);
});

test('副武器接替普攻时，手机预演和正式命中特效使用实际攻击武器', () => {
  const preview = functionSource('previewClientBasicAttack');
  assert.match(preview, /state\.engine\.primaryBasicHand\(actor\)/);
  assert.match(preview, /kind: 'attack', type: 'damage', hand: slot/);
  assert.doesNotMatch(preview, /actor\.config\.mainHand|hand: 'main'/);
  const damage = functionSource('presentDamageEvent');
  assert.match(damage, /const hand = event\.hand \|\| traceHand\(event\.source\)/);
  assert.match(damage, /\.\.\.event,[\s\S]*\n\s*hand,/);
  assert.match(simulator, /\['main', 'off', 'fist'\]\.includes\(event\.hand\)/);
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
    '行动间隔与双持', '治疗、护盾与主手回内', '模拟边界与档案差异'
  ].forEach(title => assert.match(reference, new RegExp(title)));
  assert.match(reference, /H₀ = R\(攻击者命中, 目标闪避\)/);
  assert.match(reference, /C₀ = R\(攻击者会心, 目标御心\)/);
  assert.match(reference, /P₀ = R\(目标招架, 攻击者命中\)/);
  assert.match(reference, /护盾吸收 = min\(目标当前护盾/);
  assert.match(reference, /气血伤害 = max\(0, 护盾前最终伤害/);
  assert.match(reference, /行动间隔 = clamp\(当前普攻武器基础间隔/);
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
  const options = functionSource('formulaActionOptions');
  assert.match(options, /当前普攻武器/);
  assert.doesNotMatch(options, /key: 'off'|副攻手/);
  assert.match(preview, /new BattleSimulation\(scenario/);
  assert.match(preview, /engine\.basicAction\(attacker\)/);
  assert.doesNotMatch(preview, /basicAction\(attacker, 'off'\)/);
  assert.doesNotMatch(reference, /副攻手倍率|主、副攻手分别推进/);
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

test('普攻无合法目标时只让唯一行动条短暂抖动泛红', () => {
  assert.match(simulator, /event\.type === 'no_target' \|\| event\.type === 'action_failed'/);
  assert.match(simulator, /event\.actorId && \['main', 'off', 'fist'\]\.includes\(event\.hand\)/);
  const feedback = functionSource('presentNoTargetEvent');
  assert.match(feedback, /data-action-progress/);
  assert.match(feedback, /classList\.add\('no-target'\)/);
  assert.match(feedback, /scheduleCombatPresentation\([\s\S]*classList\.remove\('no-target'\)[\s\S]*\}, 520\)/);
  assert.match(styles, /\.combat-meter\.attack\.no-target\s*\{\s*animation:\s*combat-no-target-shake\s+480ms/);
  assert.match(styles, /@keyframes combat-no-target-shake[\s\S]*translateX\(-2px\)[\s\S]*#ef4444/);
  assert.match(styles, /@keyframes combat-no-target-fill[\s\S]*background:\s*#ef4444;[\s\S]*var\(--combat-silver\)/);
});

test('当前资源按钮步长为100，旧独立武器库和主副武器重复编辑面板已移除', () => {
  const editor = functionSource('renderEditor');
  ['maxHp', 'hp', 'maxMp', 'mp', 'shield']
    .forEach(key => assert.match(editor, new RegExp(`(?:statFieldWithBonus|field)\\('[^']+', '${key}',[\\s\\S]{0,160}step: 100`), `${key} 应以100为步长`));
  assert.doesNotMatch(editor, /方案初始气血|方案初始内力|方案初始护盾|initialHp|initialMp|initialShield/);
  assert.doesNotMatch(simulator, /combat-weapon-library-dialog|open-weapon-library|WEAPON_LIBRARY|function handEditor/);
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

test('当前普攻生效参数面板由13槽装备只读推导，并提供高级临时覆盖与跨页编辑入口', () => {
  const summary = functionSource('basicAttackSummaryEditor');
  assert.match(summary, /当前普攻\s*·/);
  assert.match(summary, /非会心DPS/);
  assert.match(summary, /data-action="open-equip-picker"/);
  assert.match(summary, /data-action="edit-equipped-item"/);
  assert.match(summary, /高级：临时覆盖普攻参数/);
  assert.match(summary, /scope:\s*'basic-override'/);
  assert.match(summary, /data-action="clear-basic-override"/);
  assert.match(summary, /↺ 恢复装备原参数/);
  assert.doesNotMatch(simulator, /data-(?:weapon|library)-dps-field|name="dps"/);
});

test('新增单位默认空手拳脚并自动绑定拳脚 PRO 动作，13槽支持随机武器与随机配装', () => {
  const add = functionSource('addUnit');
  assert.match(add, /weaponType:\s*'fist'/);
  assert.match(add, /unit\.equipped\s*=\s*\{\}/);
  assert.match(add, /Equipment\?\.bareFistHand/);
  assert.match(add, /buildPaperdollBindingForWeaponCategory\('fist', state\.paperdollActions, 1\)/);

  const equipPanel = functionSource('renderEquipmentEditor');
  assert.match(equipPanel, /data-action="equip-random-weapon"/);
  assert.match(equipPanel, /data-action="equip-random-all"/);
  assert.match(equipPanel, /data-action="open-equip-picker"/);
  assert.match(functionSource('openEquipmentSlotPicker'), /window\.MudEquipmentPicker/);
  assert.match(functionSource('openEquipmentSlotPicker'), /onEditInItemSim:/);
});

test('共享双栏装备选择器随安装包打包，物品模拟提供排序、快捷兵器与槽位换装', () => {
  const projectRoot = path.join(__dirname, '..');
  const pkg = JSON.parse(fs.readFileSync(path.join(projectRoot, 'package.json'), 'utf8'));
  const extraFiles = (pkg.build?.extraResources || []).map(item => typeof item === 'string' ? item : item.from);
  assert.ok(extraFiles.includes('assets/equipment-picker.js'), 'package.json 必须打包 equipment-picker.js');
  assert.ok(extraFiles.includes('assets/equipment-picker.css'), 'package.json 必须打包 equipment-picker.css');
  assert.match(html, /equipment-picker\.css/);
  assert.match(html, /equipment-picker\.js/);

  const pickerJs = fs.readFileSync(path.join(projectRoot, 'assets/equipment-picker.js'), 'utf8');
  assert.match(pickerJs, /window\.MudEquipmentPicker\s*=/);
  assert.match(pickerJs, /PAGE_SIZE\s*=\s*72/);
  assert.match(pickerJs, /换装对比/);
  assert.match(pickerJs, /去物品模拟编辑/);

  const itemSimJs = fs.readFileSync(path.join(projectRoot, 'assets/item-simulator.js'), 'utf8');
  assert.match(itemSimJs, /item-quick-weapon-bar/);
  assert.match(itemSimJs, /item-sort-by/);
  assert.match(itemSimJs, /LIBRARY_PAGE_SIZE\s*=\s*80/);
  assert.match(itemSimJs, /character-slot-swap/);
  assert.match(itemSimJs, /window\.__mudOpenItemInEditor\s*=/);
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

test('PRO 单位头顶显示姓名、气血、内力、行动条及手机端 Buff 状态栏', () => {
  const card = functionSource('unitCard');
  assert.match(card, /class="combat-meter hp"[\s\S]*class="combat-hp-value" data-card-hp/);
  assert.match(card, /combat-card-name" data-card-name>[\s\S]*combat-meter hp[\s\S]*combat-meter mp/);
  assert.match(card, /\$\{actionTimer\(runtime\.mainProgress\)\}/);
  assert.match(card, /class="combat-client-statuses" data-client-statuses=/);
  assert.doesNotMatch(card, /combat-card-state|combat-card-level|combat-card-values|<span>气血<\/span>/);
  assert.match(styles, /\.combat-meter\.hp\s*\{\s*height:\s*13px;/);
  assert.match(styles, /\.combat-hp-value\s*\{[^}]*position:\s*absolute;[^}]*place-items:\s*center;[^}]*color:\s*#fff;/s);
  assert.match(styles, /\.combat-paperdoll-ready \.combat-hp-value\s*\{\s*display:\s*none;/);
  assert.match(card, /const defeated = runtime\.state === 'downed' \|\| runtime\.state === 'dead'/);
  assert.match(card, /defeated \? ' combat-defeated' : ''/);
  assert.match(functionSource('paintUnitCard'), /card\.classList\.toggle\('combat-defeated', unit\.runtime\.state === 'downed' \|\| unit\.runtime\.state === 'dead'\)/);
  assert.match(styles, /\.combat-unit-card\.combat-defeated \.combat-card-hud > \*\s*\{[^}]*filter:\s*grayscale\(1\);[^}]*opacity:\s*\.14;/s);
  assert.match(styles, /\.combat-unit-card\.escaped\s*\{[^}]*filter:\s*brightness\(\.52\)\s+saturate\(\.25\);/s);
});

test('倒地目标新增濒死打击时才触发纸娃娃全身红闪', () => {
  const events = functionSource('attachEngine');
  const flash = functionSource('flashPaperdollDyingHit');
  assert.match(events, /event\.type === 'damage' && event\.dyingHit\)\s*\{\s*flashPaperdollDyingHit\(event\.targetId\)/);
  assert.match(flash, /\.paperdoll-battle-actor\[data-paperdoll-unit\]/);
  assert.match(flash, /classList\.add\('dying-hit-flash'\)/);
  assert.match(flash, /animationName === 'paperdoll-dying-hit-flash'[\s\S]*classList\.remove\('dying-hit-flash'\)/);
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
  assert.match(restore, /setRuntime\(unitId,\s*\{state:\s*'standing',\s*hp:\s*(?:unit\.config\.maxHp|unitMaxHp\(unit\)),\s*dyingHits:\s*0\}\)/);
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

test('手机客户端维持 390×844 竖屏和十六个技能位，九宫格改为左右镜像', () => {
  const shell = functionSource('renderShell');
  const battle = functionSource('renderBattlefield');
  const grid = functionSource('gridForTeam');
  assert.match(simulator, /const CLIENT_UI_SPEC_VERSION = '3\.19'/);
  assert.match(simulator, /const CLIENT_VIEWPORT = Object\.freeze\(\{id: '390x844', width: 390, height: 844/);
  assert.doesNotMatch(simulator, /360x800|430x932/);
  assert.match(shell, /data-action="toggle-client-preview"/);
  assert.doesNotMatch(shell, /data-control="client-viewport"|<select[^>]*手机客户端预览尺寸/);
  assert.match(shell, /combat-client-preview-tools[\s\S]*data-action="toggle-run"[\s\S]*data-action="reset"[\s\S]*data-action="exit-client-preview"[\s\S]*data-action="toggle-client-martial-auto"[\s\S]*data-role="client-actor-bar"/);
  assert.doesNotMatch(shell, /combat-client-viewport-fixed|390 × 844/);
  assert.doesNotMatch(shell, /combat-client-preview-bar|手机客户端预览设置|基准动效/);
  assert.match(shell, /combat-client-action-dock/);
  const dock = functionSource('renderClientActionDock');
  assert.match(dock, /slice\(0, 16\)/);
  assert.match(dock, /16 - actions\.length/);
  assert.match(dock, /\[data-role="client-actor-bar"\]/);
  assert.doesNotMatch(dock, /combat-client-command-head|client-preview-basic|当前操作者|当前目标|战斗预览/);
  assert.match(styles, /\.client-preview-active \.combat-layout\s*\{[^}]*width:\s*var\(--client-preview-width\);[^}]*height:\s*var\(--client-preview-height\);/s);
  assert.match(styles, /\.client-preview-active \.combat-arena-panel\s*\{[^}]*grid-template-rows:\s*minmax\(0,\s*3fr\) minmax\(0,\s*1fr\) minmax\(0,\s*1fr\);/s);
  assert.ok(battle.indexOf("gridForTeam('ally')") < battle.indexOf("gridForTeam('enemy')"));
  assert.match(battle, /我方前阵 →　交战方向　← 敌方前阵/);
  assert.match(grid, /class="combat-team-zone" data-team="\$\{team\}"/);
  assert.match(grid, /formationDisplayPositions\(team\)/);
  assert.match(styles, /\.combat-battlefield-content\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\) 52px minmax\(0,\s*1fr\);/s);
  assert.match(styles, /\.client-preview-active \.combat-battlefield-content\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\) 48px minmax\(0,\s*1fr\);/s);
  assert.match(styles, /\.client-preview-active \.combat-battlefield\s*\{[^}]*background:\s*#000;/s);
  assert.doesNotMatch(styles, /\.client-preview-active \.combat-battlefield\s*\{[^}]*linear-gradient\(to bottom/s);
  assert.match(styles, /\.client-preview-active \.combat-slot\.empty\s*\{[^}]*--formation-corner:\s*rgb\(255 255 255 \/ 9%\);[^}]*border-color:\s*transparent;[^}]*linear-gradient\(var\(--formation-corner\)/s);
  assert.match(styles, /\.client-preview-active \.combat-slot:not\(\.empty\)\s*\{[^}]*border-color:\s*transparent;[^}]*background:\s*transparent;/s);
  assert.match(styles, /\.client-preview-active \.combat-facing-client\s*\{\s*display:\s*none;/s);
  assert.match(styles, /\.client-preview-active \.combat-scoreboard\s*\{\s*display:\s*none;/);
  assert.match(styles, /\.client-preview-active \.combat-grid\s*\{[^}]*grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\);[^}]*grid-template-rows:\s*repeat\(3,/s);
  assert.match(styles, /\.combat-slot:not\(\.empty\)::after\s*\{[^}]*radial-gradient\(ellipse,[^}]*filter:\s*blur\(2px\);/s);
  assert.doesNotMatch(styles, /--client-(?:enemy|ally)-perspective-angle|perspective\(520px\)/);
  assert.match(styles, /\.combat-slot\[data-team="enemy"\]\[data-slot\^="back_"\]\s*\{\s*opacity:\s*\.86;\s*\}/s);
  assert.match(styles, /\.combat-slot\[data-team="enemy"\]\[data-slot\^="middle_"\]\s*\{\s*opacity:\s*\.94;\s*\}/s);
  assert.match(styles, /\.client-preview-active \.combat-unit-card\s*\{[^}]*border:\s*1px solid var\(--formation-card-border\);[^}]*background:\s*var\(--formation-card-background\);/s);
  assert.doesNotMatch(styles, /formation-card-cut|formation-card-tilt/);
  assert.doesNotMatch(styles, /\.client-preview-active \.combat-unit-card::before/);
  assert.match(styles, /\.client-preview-active \.combat-client-action-dock\s*\{[^}]*grid-template-columns:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\);[^}]*grid-template-rows:\s*repeat\(4,\s*minmax\(0,\s*1fr\)\);/s);
  assert.match(styles, /\.combat-unit-card\.client-targeted[\s\S]*outline:[\s\S]*box-shadow:/);
  assert.match(styles, /\.client-preview-active \.combat-client-preview-tools\s*\{[^}]*position:\s*fixed;[^}]*right:\s*24px;[^}]*bottom:\s*24px;/s);
});

test('手机总览条只按现有普攻进度排列，演出时保持攻击者在终点', () => {
  const railItems = new Function(`${functionSource('clientActionRailItems')}\nreturn clientActionRailItems;`)();
  const unit = (id, team, progress, state = 'standing') => ({
    config: {id, name: id, team}, runtime: {mainProgress: progress, state}
  });
  const units = [unit('ally_a', 'ally', .2), unit('enemy_a', 'enemy', .7),
    unit('ally_downed', 'ally', .9, 'downed'), unit('enemy_dead', 'enemy', .5, 'dead'),
    unit('enemy_escaped', 'enemy', .6, 'escaped')];
  const progress = items => Object.fromEntries(items.map(item => [item.id, item.percent]));
  assert.deepEqual(progress(railItems(units, null)), {ally_a: 20, enemy_a: 70});
  assert.deepEqual(progress(railItems(units, {source: 'skill', actorId: 'ally_a'})),
    {ally_a: 20, enemy_a: 70}, '独立技能不能把圆点推到终点');
  assert.deepEqual(progress(railItems(units, {source: 'basic_main', actorId: 'ally_a'})),
    {ally_a: 100, enemy_a: 70}, '普攻演出期间攻击者显示在终点');
  assert.equal(units[0].runtime.mainProgress, .2, '总览条不能改写引擎进度');
  units[2].runtime.state = 'standing';
  assert.equal(progress(railItems(units, null)).ally_downed, 90,
    '倒地角色救回后应重新出现在总览条');

  const crowded = railItems(Array.from({length: 18}, (_, index) =>
    unit(`unit_${index}`, index < 9 ? 'ally' : 'enemy', 0)), null);
  assert.equal(crowded.length, 18);
  assert.ok(crowded.every(item => item.ratio === 0),
    '相同进度的圆点保留同一水平位置，不再人为散开');
  assert.ok(crowded.every(item => !('offsetX' in item) && !('offsetY' in item)),
    '同队重叠应直接显示，不再生成错位坐标');

  assert.match(functionSource('renderShell'), /combat-client-action-rail[\s\S]*data-role="client-action-track"/);
  assert.match(functionSource('paintClientActionRail'), /state\.engine\.units[\s\S]*state\.engine\.getPresentation\(\)/);
  assert.match(functionSource('paintClientActionRail'), /--client-rail-tail[\s\S]*triggerClientActionRailStrike|triggerClientActionRailStrike[\s\S]*--client-rail-tail/);
  assert.match(functionSource('triggerClientActionRailStrike'), /is-striking[\s\S]*setTimeout/);
  const actingItems = railItems([
    {config: {id: 'self_unit', name: '自己', team: 'ally', isSelf: true}, runtime: {mainProgress: .4, state: 'standing'}},
    {config: {id: 'enemy_unit', name: '山匪', team: 'enemy', isSelf: false}, runtime: {mainProgress: .6, state: 'standing'}}
  ], {source: 'basic_main', actorId: 'self_unit'});
  assert.equal(actingItems.find(item => item.id === 'self_unit')?.isSelf, true);
  assert.equal(actingItems.find(item => item.id === 'self_unit')?.acting, true);
  assert.equal(actingItems.find(item => item.id === 'enemy_unit')?.acting, false);
  assert.match(styles, /\.combat-client-action-rail\s*\{\s*display:\s*none;/);
  assert.match(styles, /\.client-preview-active \.combat-client-action-rail\s*\{[^}]*position:\s*absolute;[^}]*display:\s*grid;/s);
  assert.match(styles, /\.client-preview-active \.combat-client-action-dot\[data-self="true"\]/);
  assert.match(styles, /@keyframes combat-client-rail-ring-bloom[\s\S]*\.client-preview-active \.combat-client-action-track\.is-striking::after/);
  assert.match(styles, /\.client-preview-active \.combat-client-action-rail-readout\.is-idle/);
});

test('手机战斗文字按权威逐段逐目标结果显示，区分闪避、招架、护盾与有效伤害', () => {
  const shell = functionSource('renderShell');
  const format = new Function(`${functionSource('clientCombatLogEntry')}\nreturn clientCombatLogEntry;`)();
  const lookup = id => ({config: {name: id === 'ally' ? '青衣剑客' : '山匪', team: id === 'ally' ? 'ally' : 'enemy'}});
  const textOf = event => format(event, lookup)?.fragments.map(fragment => fragment.text).join('') || '';
  const damage = {
    type: 'damage', actorId: 'ally', targetId: 'enemy', actionName: '青锋剑',
    segmentIndex: 1, segmentCount: 2, hit: {success: true}, parry: {success: false}, crit: {success: false},
    damage: {hpDamage: 12.4, shieldAbsorbed: 0}
  };
  assert.match(textOf(damage), /青衣剑客以青锋剑（第2击）攻击山匪，命中，造成12\.4点气血伤害/);
  assert.match(textOf({...damage, hit: {success: false}}), /攻击被闪避/);
  assert.doesNotMatch(textOf({...damage, hit: {success: false}}), /造成12\.4/);
  assert.match(textOf({...damage, parry: {success: true}, damage: {hpDamage: 3, shieldAbsorbed: 4}}), /命中，但遭到招架，仍造成3点气血伤害，护盾吸收4点伤害/);
  assert.match(textOf({...damage, damage: {hpDamage: 0, shieldAbsorbed: 9}}), /命中，护盾吸收9点伤害/);
  assert.doesNotMatch(textOf({...damage, damage: {hpDamage: 0, shieldAbsorbed: 9}}), /造成0点/);
  assert.match(textOf({type: 'heal', actorId: 'ally', targetId: 'enemy', actionName: '回春术', effectiveAmount: 7}), /恢复7点气血/);
  assert.match(textOf({type: 'shield', actorId: 'ally', targetId: 'enemy', actionName: '护体', effectiveAmount: 6}), /提供6点护盾/);
  assert.match(textOf({type: 'downed', targetId: 'enemy'}), /山匪倒地了/);
  assert.match(textOf({type: 'death', targetId: 'enemy'}), /山匪死亡了/);
  assert.match(textOf({type: 'battle_end', winner: 'ally', message: '我方胜利'}), /我方胜利/);
  assert.equal(format({type: 'action_start'}, lookup), null);
  assert.ok(shell.indexOf('combat-battlefield-shell') < shell.indexOf('combat-client-battle-log'));
  assert.ok(shell.indexOf('combat-client-battle-log') < shell.indexOf('combat-client-action-dock'));
  assert.match(styles, /\.client-preview-active \.combat-client-battle-log\s*\{[^}]*width:\s*100%;[^}]*overflow-y:\s*auto;/s);
  assert.match(functionSource('renderClientCombatLog'), /state\.engine\?\.events[\s\S]*nearBottom[\s\S]*anchorId/);
  assert.match(functionSource('render'), /renderClientCombatLog\(\)/);
  assert.match(functionSource('animationFrame'), /state\.engine\.advance\(delta \* state\.speed[^\n]*\);\s*renderClientCombatLog\(\)/);
});

test('战场场景图层使用独立控制器并在编辑后即时保存', () => {
  const init = functionSource('init');
  const {POSITIONS} = require(path.join(assets, 'combat-engine.js'));
  const normalizeScene = new Function('POSITIONS', `${functionSource('normalizeCombatScene')}\nreturn normalizeCombatScene;`)(POSITIONS);
  const scene = normalizeScene({layers: [
    {id: 'sky', assetId: 'sky_svg', name: '天空', x: 5, scaleX: 0, fit: 'contain'},
    {id: 'sky', assetId: 'duplicate'},
    {id: 'bad id', assetId: 'invalid'}
  ]});
  assert.equal(scene.layers.length, 1);
  assert.equal(scene.layers[0].x, 2);
  assert.equal(scene.layers[0].scaleX, .05);
  assert.equal(scene.layers[0].fit, 'contain');
  assert.equal(scene.formationAnchors, undefined);
  const anchors = Object.fromEntries(POSITIONS.map((position, index) => [position, {x: .2, y: .2 + index * .04}]));
  anchors.front_left.x = 1;
  assert.equal(normalizeScene({layers: [], formationAnchors: anchors}).formationAnchors.front_left.x, .48);
  delete anchors.back_right;
  assert.equal(normalizeScene({layers: [], formationAnchors: anchors}).formationAnchors, undefined);
  assert.match(functionSource('normalizePlanningContainer'), /scene:\s*normalizeCombatScene\(input\.scene\)/);
  assert.match(simulator, /planning:\s*\{schemaVersion: 1, activeScenarioId: '', scenarios: \[\], scene: \{layers: \[\]\}\}/);
  assert.match(init, /MudCombatSceneLayers\?\.create\(/);
  assert.match(init, /getScene:\s*\(\) => state\.planning\.scene/);
  assert.match(init, /saveScene:\s*\(scene, persist = true\) => \{[\s\S]*state\.planning\.scene = scene;[\s\S]*if \(persist\) savePlanningNow\(false\);/);
  assert.match(init, /sceneLayerController\?\.dispose\(\)/);
  assert.match(functionSource('refreshFromStore'), /sceneLayerController\?\.refresh\(\)/);
  assert.match(functionSource('setClientPreview'), /applyClientPreview\(true\);[\s\S]*sceneLayerController\?\.refresh\(\)/);
});

test('手机客户端武学自动释放总开关控制主角全部招式', () => {
  const toggle = functionSource('toggleClientMartialAuto');
  const paint = functionSource('paintClientMartialAutoToggle');
  const shell = functionSource('renderShell');
  assert.match(shell, /combat-client-preview-control-row[\s\S]*combat-client-martial-auto/);
  assert.match(toggle, /enabledActions\.every\(action => action\.auto\)/);
  assert.match(toggle, /action\.auto = nextEnabled/);
  assert.match(toggle, /nextLoadout\.moveOverrides\[moveKey\]/);
  assert.match(toggle, /state\.engine\.updateUnit\(actor\.config\.id, patch\)/);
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
  assert.match(functionSource('init'), /window\.__mudCombatPreview\s*=\s*Object\.freeze\(\{get:\s*clientPreviewState,\s*set:\s*setClientPreview,\s*setSpeed:\s*setClientPlaybackSpeed\}\)/);
  assert.match(html, /combatPreview:window\.__mudCombatPreview\?\.get\?\.\(\)/);
  assert.match(html, /payload\.type==='setCombatPreview'/);
  assert.match(html, /payload\.viewport==='390x844'/);
  assert.doesNotMatch(html, /360x800|430x932/);
  assert.match(html, /window\.__mudCombatPreview\.set\(\{enabled:payload\.enabled,viewport:payload\.viewport\}\)/);
  assert.match(html, /payload\.type==='setCombatPlaybackSpeed'/);
  assert.match(html, /window\.__mudCombatPreview\.setSpeed\(payload\.speed\)/);
  assert.doesNotMatch(html, /setCombatPerspective/);
});

test('物品资料库筛选支持同类多选、逐项取消和图标库入口样式', () => {
  assert.match(itemSimulator, /const WEAPON_CATEGORY_OPTIONS = \['拳套','枪','棍','鞭','暗器','剑','刀'\]/);
  assert.match(itemSimulator, /let filters = \{text:'',quality:\[\],slot:\[\],level:\[\],weaponCategory:\[\]\}/);
  assert.match(itemSimulator, /data-filter-option/);
  assert.match(itemSimulator, /可多选/);
  assert.match(itemSimulator, /hasWeaponSlotSelection/);
  assert.match(itemSimulator, /filterValues\('weaponCategory'\)\.includes\(item\.weaponCategory\)/);
  assert.match(itemSimulator, /weaponCategoryEditor/);
  assert.match(itemSimulator, /data-filter-value/);
  assert.match(itemSimulator, /取消\$\{label\}筛选/);
  assert.match(itemStyles, /\.item-filter-menu/);
  assert.match(itemStyles, /\.item-filter-weapon-category \{ grid-column:1 \/ -1; \}/);
  assert.match(itemStyles, /\.item-filter-option input \{ width:auto/);
  assert.match(itemStyles, /\.item-icon-library-button \{ background: #4aa3ff/);
  assert.match(itemStyles, /\.item-icon-library-button[^}]*padding: 9px 14px/);
  assert.match(itemStyles, /\.item-icon-library-dialog \{ inset: 92px 20px auto auto; width: min\(560px, calc\(100vw - 40px\)\)/);
  assert.match(html, /<script src="pinyin-pro\.js"><\/script>/);
  assert.match(packageJson.build.extraResources.map(item => item.from).join('|'), /assets\/pinyin-pro\.js/);
  assert.match(itemSimulator, /function itemSearchIndex\(item\)/);
  assert.match(itemSimulator, /pattern:'first'/);
  assert.match(itemSimulator, /搜索名称、ID或拼音首字母/);
  assert.match(itemSimulator, /editor-live-metrics[\s\S]*editor-head is-sticky/);
  assert.match(itemSimulator, /editor-hero-card[\s\S]*editor-hero-icon[\s\S]*editor-hero-row1[\s\S]*editor-hero-row2/);
  assert.match(itemSimulator, /attr-pair-grid[\s\S]*combat-mod-grid[\s\S]*combat-fields-3col[\s\S]*editor-meta-drawer/);
  assert.match(itemStyles, /\.editor-hero-card/);
  assert.match(itemSimulator, /QUALITY_VALUE_MULTIPLIERS = \{白:1,绿:1\.2,蓝:1\.4,紫:1\.6,金:2\}/);
  assert.match(itemSimulator, /function qualityRange\(min,max,quality,enabledQualities\)/);
  assert.match(itemSimulator, /equipmentMode==='random'/);
  assert.match(itemSimulator, /data-random-quality-weight/);
  assert.match(itemSimulator, /data-random-attr-mode/);
  assert.match(itemSimulator, /actualOptionalChance/);
  assert.match(itemSimulator, /当前数值范围/);
  assert.match(itemSimulator, /最多概率词条/);
  assert.match(itemSimulator, /function randomInstance/);
  assert.match(itemSimulator, /function selectItemPreview\(itemId,\{force=true/);
  assert.match(itemSimulator, /重新生成实例/);
  assert.match(itemSimulator, /data-template-quality/);
  assert.match(itemSimulator, /template-quality-button/);
  assert.match(itemSimulator, /disabled'\}\s*aria-pressed/);
  assert.match(itemSimulator, /item-row-random-badge/);
  assert.match(itemSimulator, /dblclick/);
  assert.match(itemSimulator, /equippedInstances/);
  assert.match(itemSimulator, /查看模板/);
  assert.match(itemSimulator, /item-workspace \$\{viewMode==='edit'\?'is-editing':''\}/);
  assert.match(itemSimulator, /data-field="setId"[^>]*>.*?<\/select><\/label>/);
  assert.match(itemSimulator, /character-slot-item/);
  assert.match(itemSimulator, /character-slot-remove/);
  assert.match(itemSimulator, /const isWeapon=isWeaponSlot\(item\.slot\)/);
  assert.match(itemSimulator, /const iconObjectUrlCache = new Map\(\)/);
  assert.match(itemSimulator, /createObjectURL/);
  assert.match(itemSimulator, /function bindItemRowInteractions\(\)/);
  assert.match(itemSimulator, /itemClickTimer=setTimeout\(\(\)=>selectItemPreview\(row\.dataset\.itemId\),120\)/);
  assert.match(itemSimulator, /root\.addEventListener\('dblclick'/);
  assert.match(itemStyles, /\.random-quality-grid/);
  assert.match(itemStyles, /\.random-attribute-row/);
  assert.match(itemStyles, /\.template-attribute-row/);
  assert.match(itemStyles, /\.template-quality-buttons/);
  assert.match(itemStyles, /\.template-quality-button/);
  assert.match(itemStyles, /\.item-additional-group \.item-stat b \{ color:#c05cff; \}/);
  assert.match(itemStyles, /\.item-row-random-badge/);
  assert.match(itemStyles, /item-workspace\.is-editing/);
  assert.match(itemStyles, /grid-template-areas: "library editor role"/);
  assert.match(itemStyles, /grid-area:role/);
  assert.match(itemStyles, /character-slot-remove/);
  assert.match(html, /equippedInstances:raw\.equippedInstances/);
});

test('手机客户端使用统一战斗速度并移除透视调节', () => {
  const shell = functionSource('renderShell');
  const events = functionSource('bindEvents');
  const previewState = functionSource('clientPreviewState');
  assert.match(shell, /data-control="client-speed"/);
  assert.doesNotMatch(shell, /client-perspective|透视调节/);
  assert.doesNotMatch(simulator, /CLIENT_PERSPECTIVE|clientPerspective|setClientPerspective/);
  assert.doesNotMatch(styles, /combat-client-perspective|--client-(?:enemy|ally)-perspective-angle/);
  assert.match(events, /data-control="speed"\], \[data-control="client-speed"[\s\S]*setPlaybackSpeed\(input\.value\)/);
  assert.match(functionSource('setPlaybackSpeed'), /state\.speed = next;[\s\S]*\[data-control="speed"\], \[data-control="client-speed"/);
  assert.match(previewState, /speed:\s*state\.speed/);
  assert.match(functionSource('animationFrame'), /state\.engine\.advance\(delta \* state\.speed/);
});

test('手机客户端预览保留自动普攻表现并随当前安装包携带规范', () => {
  assert.match(effects, /const DEFAULT_EFFECT_ID = 'impact-rhythm'/);
  const preview = functionSource('setClientPreview');
  assert.doesNotMatch(preview, /activate\('impact-rhythm'/);
  assert.doesNotMatch(preview, /clientPreviousEffectMode/);
  assert.match(functionSource('previewClientBasicAttack'), /state\.effectRuntime\?\.dispatch\(/);
  assert.match(packageJson.version, /^\d+\.\d+\.\d+$/);
  assert.ok(html.includes('版本 ' + packageJson.version));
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
  assert.match(styles, /\.client-preview-active \.combat-client-stats-handle\s*\{[^}]*top:\s*80%;[^}]*left:\s*-29px;[^}]*pointer-events:\s*auto;/s);
  assert.match(styles, /\.client-preview-active \.combat-client-stats-metrics\s*\{[^}]*grid-template-columns:\s*repeat\(3,/s);
  assert.match(styles, /\.combat-client-stat-bar > i\s*\{[^}]*background:\s*#32945a;/s);
  assert.match(styles, /\.combat-client-stat-team\.enemy \.combat-client-stat-bar > i\s*\{\s*background:\s*#c94747;/);
});

test('手机客户端阵线标签只在开场短暂滑出，策划标尺不在实战画面常驻', () => {
  const attach = functionSource('attachEngine');
  const frontline = functionSource('syncClientFrontlineCue');
  const paintCue = functionSource('paintClientFormationCue');
  const paintBreak = functionSource('paintClientFormationBreak');
  const rowBounds = functionSource('formationRowBounds');
  const previewAction = functionSource('previewClientAction');
  assert.equal(numericConstant('CLIENT_FORMATION_INTRO_MS'), 1900);
  assert.equal(numericConstant('CLIENT_FORMATION_CUE_MS'), 1900);
  assert.match(attach, /event\.type === 'battle_start'\) showClientFormationIntro\(\)/);
  assert.match(frontline, /已破 · \$\{FORMATION_ROW_LABELS\[current\]\}暴露/);
  assert.match(frontline, /kind: 'break'/);
  assert.match(frontline, /brokenRowIndex: previous/);
  assert.match(paintCue, /getBoundingClientRect\(\)\.top - lower\.getBoundingClientRect\(\)\.top/);
  assert.match(paintCue, /--formation-entry-x/);
  assert.match(rowBounds, /centerX:\s*\(left \+ right\) \/ 2/);
  assert.match(paintBreak, /--formation-break-x/);
  assert.match(paintBreak, /--formation-travel-x/);
  assert.match(paintBreak, /--formation-travel-20/);
  assert.match(simulator, /data-role="client-formation-break-layer"/);
  assert.match(simulator, /viewBox="0 0 180 1000"/);
  assert.match(simulator, /combat-formation-ward ward-top/);
  assert.match(simulator, /combat-formation-ward ward-bottom/);
  assert.match(simulator, /combat-formation-crack crack-core/);
  assert.match(simulator, /combat-formation-shard shard-12/);
  assert.match(previewAction, /presentClientFormationActionCue\(actor, action, executionId, primary\.config\.id\)/);
  assert.match(styles, /\.client-preview-active\.client-formation-intro \.combat-row-labels[\s\S]*combat-client-row-intro 1900ms/);
  assert.match(styles, /@keyframes combat-client-row-intro[\s\S]*--formation-intro-exit/);
  assert.match(styles, /@keyframes combat-formation-crack-draw/);
  assert.match(styles, /@keyframes combat-formation-shard-flight/);
  assert.match(styles, /@keyframes combat-formation-surge/);
  assert.match(styles, /@keyframes combat-formation-line-exposed/);
  assert.doesNotMatch(styles, /--formation-travel-y/);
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

test('手机客户端单位卡片只保留一根紧凑行动条，目标名不挤占进度', () => {
  assert.match(styles, /\.client-preview-active \.combat-unit-card\s*\{[^}]*grid-template-rows:\s*auto auto auto auto minmax\(14px, auto\);[^}]*align-content:\s*center;[^}]*gap:\s*1px;/s);
  assert.match(styles, /\.client-preview-active \.combat-slot:not\(\.empty\)\s*\{[^}]*display:\s*flex;[^}]*align-items:\s*center;/s);
  assert.match(styles, /\.client-preview-active \.combat-unit-card\s*\{[^}]*height:\s*auto;[^}]*min-height:\s*64px;/s);
  assert.match(styles, /\.client-preview-active \.combat-attack-timer\s*\{[^}]*grid-template-columns:\s*16px minmax\(0,\s*1fr\);[^}]*gap:\s*2px;/s);
  assert.match(styles, /\.client-preview-active \.combat-meter\.attack\s*\{\s*height:\s*3px;/);
  assert.match(styles, /\.client-preview-active \.combat-attack-target\s*\{[^}]*position:\s*absolute;[^}]*width:\s*1px;[^}]*clip:\s*rect\(0,\s*0,\s*0,\s*0\);/s);
  assert.match(styles, /\.client-preview-active \.combat-card-name\s*\{[^}]*font-size:\s*9px;/s);
  assert.doesNotMatch(simulator, /combat-attack-timer-placeholder/);
  assert.doesNotMatch(styles, /combat-attack-timer-placeholder/);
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
  [basic, action].forEach(source => {
    assert.doesNotMatch(source, /toast\(`(?:正在预演|预演普攻)/);
  });
  assert.match(action, /if \(!primary\) return toast\('当前没有可用于预演的目标'/);
});

test('顶部导航按战斗模拟→纸娃娃系统→物品模拟→公式与参数→地图策划排序，默认进战斗模拟，右侧检查器将场景图层排在第一位', () => {
  const combatPos = html.indexOf('data-app-page="combat"');
  const paperdollPos = html.indexOf('data-app-page="paperdoll2"');
  const itemsPos = html.indexOf('data-app-page="items"');
  const formulasPos = html.indexOf('data-app-page="formulas"');
  const mapPos = html.indexOf('data-app-page="map"');
  assert.ok(combatPos > 0 && combatPos < paperdollPos && paperdollPos < itemsPos && itemsPos < formulasPos && formulasPos < mapPos);
  assert.match(html, /class="app-page-button active"[^>]*data-app-page="combat"/);
  assert.match(html, /id="combat-simulation-page" class="app-page active"/);
  const shell = functionSource('renderShell');
  const sceneTab = shell.indexOf('data-tab="scene"');
  const statsTab = shell.indexOf('data-tab="stats"');
  const logTab = shell.indexOf('data-tab="log"');
  const batchTab = shell.indexOf('data-tab="batch"');
  assert.ok(sceneTab > 0 && sceneTab < statsTab && statsTab < logTab && logTab < batchTab);
  assert.match(shell, /combat-inspector-scene-pane/);
  assert.match(styles, /\.combat-inspector-tabs\s*\{[^}]*repeat\(4,\s*1fr\)/);
});

test('手机客户端预览伤害飘字采用细体白字普伤 + 23px鲜红半粗正体暴击（极细黑边/无暴击标签/无闪光/保留1.5px微震屏）且不影响桌面端', () => {
  assert.equal(numericConstant('MOBILE_CRIT_FLOAT_MS'), 960);
  assert.equal(numericConstant('MOBILE_CRIT_SHAKE_MS'), 130);
  const spawn = functionSource('spawnCombatFloat');
  assert.doesNotMatch(spawn, /combat-crit-badge/);
  assert.doesNotMatch(spawn, /combat-crit-burst/);
  assert.match(spawn, /num\.className = 'combat-crit-num'/);
  assert.match(spawn, /tag\.textContent = '招架'/);
  assert.doesNotMatch(spawn, /-\$\{formattedValue\}!/);
  assert.match(spawn, /triggerMobileCritShake\(geometry\.stage\)/);
  assert.match(spawn, /event\.animationName\.startsWith\('combat-float-rise'\)/);
  assert.match(functionSource('presentDamageResult'), /state\.clientPreview && !event\.crit\?\.success && event\.parry\?\.success/);
  assert.match(styles, /\.client-preview-active \.combat-float\.damage[\s\S]*?font-weight:\s*500;[\s\S]*?color:\s*#f5f5f5;/);
  assert.match(styles, /\.client-preview-active \.combat-crit-num\s*\{[^}]*font-size:\s*23px;[^}]*font-weight:\s*600;[^}]*font-style:\s*normal;[^}]*color:\s*#ff3b30;[^}]*text-shadow:[^}]*-0\.6px 0 0/s);
  assert.match(styles, /\.client-preview-active \.combat-float\.crit \.combat-float-motion[\s\S]*animation:\s*combat-float-rise-crit\s+960ms/);
  assert.match(styles, /@keyframes combat-mobile-crit-shake\s*\{[\s\S]*?translate:\s*-1\.5px\s+0\.9px;[\s\S]*?translate:\s*1\.5px\s+-1\.05px;/);
});

test('公式实战工作台具备双栏吸顶、真分式算式、滑块联算、五轴悬停读数与压力预设', () => {
  assert.match(formulaSimulator, /SANDBOX_PRESSURE_PRESETS\s*=\s*\[/);
  assert.match(formulaSimulator, /data-formula-slider=/);
  assert.match(formulaSimulator, /data-undo-param=/);
  assert.match(formulaSimulator, /fs-frac-bar/);
  assert.match(formulaSimulator, /levelNegativeDivisor/);
  assert.match(formulaSimulator, /data-sandbox-axis="critScale"/);
  assert.match(formulaSimulator, /data-sandbox-axis="attackScale"/);
  assert.match(formulaSimulator, /data-curve-tooltip=/);
  assert.match(formulaSimulator, /data-formula-action="reset-confirm"/);
  assert.match(formulaStyles, /\.fs-workbench\s*\{[^}]*grid-template-columns:\s*366px\s+minmax\(0,\s*1fr\);/s);
  assert.match(formulaStyles, /\.fs-frac\s*\{[^}]*flex-direction:\s*column;/s);
  assert.match(formulaStyles, /\.fs-param-controls \.fs-param-slider\s*\{[^}]*width:\s*100%;/s);
});

test('战斗模拟更换主/副武器、导入配装、全卸与随机武器均自动配套完整纸娃娃 PRO 动作', () => {
  // Structural wiring across all entry points and live stage sync
  assert.match(functionSource('applyEquipSlotChange'), /syncPaperdollPatchForWeaponChange\(unit, nextMainHand, nextOffHand\)/);
  assert.match(functionSource('importItemSimulatorEquipment'), /syncPaperdollPatchForWeaponChange\(unit, patch\.mainHand, patch\.offHand\)/);
  assert.match(functionSource('clearAllEquipment'), /syncPaperdollPatchForWeaponChange\(unit, patch\.mainHand, patch\.offHand\)/);
  assert.match(functionSource('applyRandomEquipment'), /syncPaperdollPatchForWeaponChange\(unit, nextMainHand, nextOffHand/);
  assert.match(functionSource('autofillPaperdollForCurrentWeapon'), /resolveEffectiveCombatHand\(unit\.config\.mainHand, unit\.config\.offHand\)/);
  assert.match(functionSource('loadPaperdollActions'), /pendingWeaponPaperdollSyncIds/);

  const battleJs = fs.readFileSync(path.join(__dirname, '../assets/paperdoll2/paperdoll2-battle.js'), 'utf8');
  assert.match(battleJs, /const bindingChanged = !prevBinding \|\| BINDING_KEYS\.some/);
  assert.match(battleJs, /if \(bindingChanged\) actor\.signature = ''/);

  // Behavioral check by instantiating the pure helpers from combat-simulator.js
  const helpersCode = [
    'const clamp = (v, min, max) => Math.max(min, Math.min(max, v));',
    'const number = (v, fb = 0) => { const n = Number(v); return Number.isFinite(n) ? n : fb; };',
    'const clone = v => JSON.parse(JSON.stringify(v));',
    'const window = { MudCombatEquipment: { ENGINE_TO_WEAPON_CATEGORY: { fist: "拳脚", sword: "剑", spear: "枪", dart: "暗器", blade: "刀" }, bareFistHand: () => ({ enabled: true, weaponType: "fist", sourceItemId: "" }) } };',
    'const state = { paperdollActions: actionsList, pendingWeaponPaperdollSyncIds: new Set() };',
    functionSource('pickRandom'),
    functionSource('buildPaperdollBindingForWeaponCategory'),
    functionSource('resolveEffectiveCombatHand'),
    functionSource('computeTargetSegmentCountForHand'),
    functionSource('doesPaperdollMatchWeaponCategory'),
    functionSource('syncPaperdollPatchForWeaponChange'),
    'return { buildPaperdollBindingForWeaponCategory, resolveEffectiveCombatHand, doesPaperdollMatchWeaponCategory, syncPaperdollPatchForWeaponChange };'
  ].join('\n');

  const actionsList = [
    { id: 'sw_stance', category: 'stance', weaponCategories: ['sword'] },
    { id: 'sw_start', category: 'active', activeRole: 'startup', weaponCategories: ['sword'] },
    { id: 'sw_s1', category: 'active', activeRole: 'strike', weaponCategories: ['sword'] },
    { id: 'sw_s2', category: 'active', activeRole: 'strike', weaponCategories: ['sword'] },
    { id: 'sw_rec', category: 'active', activeRole: 'recovery', weaponCategories: ['sword'] },
    { id: 'sw_hit', category: 'hit', reactionRegion: 'torso', weaponCategories: ['sword'] },
    { id: 'sw_dodge', category: 'dodge', weaponCategories: ['sword'] },
    { id: 'sw_parry', category: 'parry', weaponCategories: ['sword'] },
    { id: 'sw_down', category: 'downed', weaponCategories: ['sword'] },
    { id: 'sw_dead', category: 'dead', weaponCategories: ['sword'] },
    // Dart intentionally lacks downed / dead / controlled and hitHead / hitLower
    { id: 'dt_stance', category: 'stance', weaponCategories: ['dart'] },
    { id: 'dt_start', category: 'active', activeRole: 'startup', weaponCategories: ['dart'] },
    { id: 'dt_s1', category: 'active', activeRole: 'strike', weaponCategories: ['dart'] },
    { id: 'dt_rec', category: 'active', activeRole: 'recovery', weaponCategories: ['dart'] },
    { id: 'dt_hit', category: 'hit', reactionRegion: 'torso', weaponCategories: ['dart'] },
    { id: 'dt_dodge', category: 'dodge', weaponCategories: ['dart'] },
    { id: 'dt_parry', category: 'parry', weaponCategories: ['dart'] },
    // Fist fallback + spear controlled
    { id: 'fi_stance', category: 'stance', weaponCategories: ['fist'] },
    { id: 'fi_s1', category: 'active', activeRole: 'strike', weaponCategories: ['fist'] },
    { id: 'fi_hit', category: 'hit', reactionRegion: 'torso', weaponCategories: ['fist'] },
    { id: 'fi_dodge', category: 'dodge', weaponCategories: ['fist'] },
    { id: 'fi_parry', category: 'parry', weaponCategories: ['fist'] },
    { id: 'fi_down', category: 'downed', weaponCategories: ['fist'] },
    { id: 'fi_dead', category: 'dead', weaponCategories: ['fist'] },
    { id: 'sp_ctrl', category: 'controlled', weaponCategories: ['spear'] }
  ];

  const helpers = new Function('actionsList', helpersCode)(actionsList);

  // 1. Dart auto-fills missing hitHead/hitLower from dart torso, and downed/dead/controlled from fallback pools
  const dartAuto = helpers.buildPaperdollBindingForWeaponCategory('dart', actionsList, 2);
  assert.equal(dartAuto.paperdoll.stance, 'dt_stance');
  assert.equal(dartAuto.paperdoll.attackMode, 'composed');
  assert.equal(dartAuto.basicSegments.length, 2);
  assert.equal(dartAuto.paperdoll.hitHead, 'dt_hit');
  assert.equal(dartAuto.paperdoll.hitTorso, 'dt_hit');
  assert.equal(dartAuto.paperdoll.hitLower, 'dt_hit');
  assert.equal(dartAuto.paperdoll.downed, 'fi_down', 'missing dart downed falls back to fist');
  assert.equal(dartAuto.paperdoll.dead, 'fi_dead', 'missing dart dead falls back to fist');
  assert.equal(dartAuto.paperdoll.controlled, 'sp_ctrl', 'missing dart/fist controlled falls back to any controlled');

  // 2. Equipping offWeapon when mainWeapon is empty switches paperdoll to offWeapon category
  const bareUnit = {
    config: {
      id: 'u1',
      mainHand: { enabled: true, weaponType: 'fist', sourceItemId: '' },
      offHand: { enabled: false, weaponType: 'fist', sourceItemId: '' },
      paperdoll: helpers.buildPaperdollBindingForWeaponCategory('fist', actionsList, 1).paperdoll,
      basicSegments: [{ power: 1, markerId: '', clipId: 'fi_s1' }]
    }
  };
  const offDart = { enabled: true, weaponType: 'dart', sourceItemId: 'item_dart_1', attackSegments: { mode: 'fixed', fixedCount: 1 } };
  const offSync = helpers.syncPaperdollPatchForWeaponChange(bareUnit, bareUnit.config.mainHand, offDart);
  assert.equal(offSync.changed, true);
  assert.equal(offSync.paperdoll.stance, 'dt_stance');
  assert.match(offSync.note, /暗器.*副武器/);

  // 3. Same weapon category with mismatched paperdoll still repairs to matching weapon actions
  const mismatchedUnit = {
    config: {
      id: 'u2',
      mainHand: { enabled: true, weaponType: 'sword', sourceItemId: 'item_sw_1' },
      offHand: { enabled: false, weaponType: 'fist', sourceItemId: '' },
      paperdoll: { ...dartAuto.paperdoll }, // mismatched: dart actions while holding sword
      basicSegments: [{ power: 1, markerId: '', clipId: 'dt_s1' }]
    }
  };
  const nextSword = { enabled: true, weaponType: 'sword', sourceItemId: 'item_sw_2', attackSegments: { mode: 'fixed', fixedCount: 2 } };
  const repairSync = helpers.syncPaperdollPatchForWeaponChange(mismatchedUnit, nextSword, mismatchedUnit.config.offHand);
  assert.equal(repairSync.changed, true);
  assert.equal(repairSync.paperdoll.stance, 'sw_stance');
  assert.equal(repairSync.basicSegments.length, 2);

  // 4. Same weapon category + already matching sword actions + different segment count updates segments cleanly
  const matchingSwordUnit = {
    config: {
      id: 'u3',
      mainHand: { enabled: true, weaponType: 'sword', sourceItemId: 'item_sw_1', attackSegments: { mode: 'fixed', fixedCount: 1 } },
      offHand: { enabled: false, weaponType: 'fist', sourceItemId: '' },
      paperdoll: repairSync.paperdoll,
      basicSegments: [{ power: 1, markerId: '', clipId: 'sw_s1' }]
    }
  };
  const threeHitSword = { enabled: true, weaponType: 'sword', sourceItemId: 'item_sw_3', attackSegments: { mode: 'fixed', fixedCount: 3 } };
  const segSync = helpers.syncPaperdollPatchForWeaponChange(matchingSwordUnit, threeHitSword, matchingSwordUnit.config.offHand);
  assert.equal(segSync.changed, true);
  assert.equal(segSync.paperdoll, null, 'keeps user-chosen matching sword actions');
  assert.equal(segSync.basicSegments.length, 3);
  assert.equal(segSync.basicSegments[0].clipId, 'sw_s1', 'preserves existing first segment');
});

test('调试模式支持未开战真实施法结算、不锁死战局、全员满血满蓝与清空状态', () => {
  const {BattleSimulation, defaultScenario} = require(path.join(assets, 'combat-engine.js'));
  const scenario = defaultScenario();
  const ally = scenario.units.find(u => u.team === 'ally');
  const enemy = scenario.units.find(u => u.team === 'enemy');
  ally.maxHp = 1000;
  ally.maxMp = 100;
  ally.externalAttack = 500;
  ally.hit = 5000;
  ally.actions = [{
    id: 'debug_skill_1',
    name: '调试剑诀',
    kind: 'damage',
    enabled: true,
    auto: true,
    triggerMode: 'on_bar',
    cooldown: 12,
    mpCost: 80,
    power: 2.0,
    fixedValue: 120,
    ignoreDistance: true
  }];
  enemy.maxHp = 200;
  enemy.externalDefense = 10;
  enemy.dodge = 0;

  const engine = new BattleSimulation(scenario, {
    presentationPlanner: () => ({
      attackDurationMs: 400,
      impacts: [{atMs: 200, segmentIndex: 0, power: 1, clipId: 'debug_clip', markerId: 'm1', hitRegion: 'torso'}],
      segments: [{power: 1, clipId: 'debug_clip', markerId: 'm1'}],
      effectClips: []
    })
  });
  assert.equal(engine.status, 'setup');
  const actor = engine.getUnit(ally.id);
  const target = engine.getUnit(enemy.id);
  const hpBefore = target.runtime.hp;

  // Even at 0 MP and with on_bar + 12s CD, debug cast fires immediately while battle is NOT started
  actor.runtime.mp = 0;
  const res = engine.triggerDebugSkill(actor.config.id, 'debug_skill_1', target.config.id);
  assert.equal(res.ok, true);
  assert.equal(res.mode, 'debug_triggered');
  assert.equal(engine.hasActiveDebugAction(), true);

  // Advance debug presentation without starting battle
  let guard = 0;
  while (engine.hasActiveDebugAction() && guard < 20) {
    engine.advanceDebugActions(0.2);
    guard += 1;
  }
  assert.equal(engine.hasActiveDebugAction(), false);
  assert.equal(engine.time, 0, 'battle clock does not advance in setup debug cast');
  assert.equal(target.runtime.mainProgress, 0, 'enemy action bar does not advance in setup debug cast');
  assert.ok(target.runtime.hp < hpBefore, 'target took real HP damage in debug mode');
  assert.equal(engine.status, 'setup', 'debug cast while setup does not lock battle as finished');

  // Test repeated lethal hits -> downed -> dead, still not locking battle as finished
  for (let i = 0; i < 4; i++) {
    const r = engine.triggerDebugSkill(actor.config.id, 'debug_skill_1', target.config.id);
    if (!r.ok) break;
    while (engine.hasActiveDebugAction()) engine.advanceDebugActions(0.2);
  }
  assert.equal(engine.status, 'setup', 'even after target death in setup debug mode, battle is not locked as finished');

  // Restore all units revives dead/downed units and refills HP/MP
  engine.debugRestoreAllUnits();
  assert.equal(target.runtime.state, 'standing');
  assert.equal(target.runtime.hp, target.effective.maxHp);
  assert.equal(actor.runtime.mp, actor.effective.maxMp);

  // Clear statuses empties runtime statuses
  target.runtime.statuses.push({id: 'test_buff', name: '测试状态', stacks: 1});
  engine.debugClearAllStatuses();
  assert.equal(target.runtime.statuses.length, 0);

  // UI shell wiring check
  const shell = functionSource('renderShell');
  assert.match(shell, /data-action="exit-client-preview"[\s\S]*data-action="toggle-client-debug"/);
  assert.match(shell, /data-role="client-debug-bar"[\s\S]*data-action="debug-restore-all"[\s\S]*data-action="debug-clear-statuses"/);
});
