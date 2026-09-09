# 战斗动效 SDK 1.0

战斗动效系统只规定“战斗发生了什么”和资源生命周期，不规定画面必须经过哪些阶段。一个方案可以使用完整的路径、粒子和命中反馈，也可以只画落点、只改变卡片、挂载自己的 Canvas，或完全忽略某项能力。

手机客户端战斗 UI 规范 1.0 默认把 `impact-rhythm`（09 · 极简打击节奏）作为普通攻击基准。该默认值只是新环境的客户端表现基线，不改变注册表顺序，也不限制策划在桌面工具中切换其他方案做对照；现有本机偏好继续优先于默认值。

## 两套运行时的边界

战斗模拟器把普通攻击和主动武学分成两套互不覆盖的视觉运行时：

- `window.MudCombatEffects` 负责主攻手、副攻手、锁定目标提示和顶部“普攻动效”切换。本文件前半部分的“方案”均指这一类可切换的普攻方案。
- `window.MudCombatMartialEffects` 负责主动招式。每个招式通过自己的 `presentationId` 选择专属演出，不参加顶部方案切换；多个单位同时施展时，可以按不同 `executionId` 并行存在。

两套运行时共享只读战场锚点和基础结果呈现适配器，但分别创建带 `basic`、`martial` 所有者标记的表面并独立清理。切换普攻方案不得取消或改写已结算的主动武学；销毁任一运行时也不得清理另一方仍在使用的表面。战斗引擎是数值、目标和统计的唯一来源，视觉运行时不能反向写入气血、护盾、内力、冷却或策划存档。

## 注册一个方案

方案文件在 `combat-effects.js` 之后、`combat-simulator.js` 之前加载，通过公开注册表登记：

```js
window.MudCombatEffects.registerCombatEffect({
  id: 'my-effect',
  order: 13,
  apiVersion: '1.0',
  label: '13 · 我的动效',
  description: '显示在顶部选择器旁的简要说明。',
  preview: '预览短名',
  capabilities: ['attack', 'lock', 'result-delay'],
  targetCue: 'custom',
  create(context) {
    return {
      handle(event) {},
      frame(frameState) {},
      resize(viewState) {},
      pause() {},
      resume() {},
      destroy() {}
    };
  }
});
```

`id` 必须全局唯一，只能使用小写字母、数字和连字符。`order` 是顶部选择器的稳定排序值，显示名应使用同样的两位序号前缀；未填时排在已编号方案之后。API 版本不兼容或 ID 重复时，注册会明确失败，不会静默覆盖已有方案。除 `handle` 外，实例生命周期入口都可以省略；没有固定的“起手—飞行—命中”阶段。

## 语义事件

宿主目前发送三类只读事件，未来可以增加新类型而不改变已有字段：

| `kind` | 核心字段 | 用途 |
|---|---|---|
| `attack` | `id`、`actorId/actorName`、`targetId/targetName`、`hand`、`weaponType/weaponName`、`actionId/actionName`、`range`、`sourceStyle`、命中/会心/伤害结果 | 一次已经由引擎结算的攻击尝试 |
| `lock` | `id`、`actorId`、`targetId`、`sourceStyle` | 用户把锁定目标切换到不同单位时的一次提示 |
| `heal` | `id`、`actorId`、`targetId`、`amount`、`effectiveAmount` | 一次治疗结果 |

`hand` 为 `main`、`off` 或 `skill`。主、副手同时攻击同一目标时会收到两个不同 `id` 的事件，方案不应自行合并。`sourceStyle` 为 `self`、`ally` 或 `enemy`。事件与锚点都只能读取；动效不能修改引擎、单位配置、气血或统计。

## `context` 能力库

所有能力都是可选的。方案可以只调用需要的函数，也可以使用 `mountCustomSurface` 自己完成全部绘制。

### 场景与表面

- `scene.getAnchor(unitId)`：取得卡片中心、半径等战场逻辑坐标。
- `scene.getCardBounds(unitId)`：取得卡片在战场逻辑坐标中的矩形。
- `scene.getViewport()`：取得当前战场尺寸与几何版本。
- `scene.getZoom()`：取得战场缩放。
- `scene.createSurface({id, type, className, zIndex})`：创建受管的 `svg`、`dom` 或 `canvas` 表面。
- `scene.mountCustomSurface(spec)`：隔离的自定义表面逃生口，供完全不同的渲染器使用。
- `scene.invalidate()`：通知宿主几何需要重新读取。

### 绘制与动画

- `visual.svg/dom/path/sprite/particle/text/overlay(...)`：轻量节点工厂，不要求方案使用某种视觉语法。
- `motion.animate` / `motion.tween`：受管 Web Animations 动画。
- `motion.wait` / `motion.sequence` / `motion.parallel`：组合异步时间线。
- `motion.onFrame(callback)`：加入当前方案逐帧循环。
- `motion.timeout(callback, delay)`：受管计时器。

### 卡片、镜头与资源

- `card.flash/shake/dim/createGhost(...)`：可选卡片表现。
- `camera.focus/shake/vignette(...)`：镜头能力入口；宿主不支持时会安全返回空值。
- `assets.resolve(name)`：解析方案资产。
- `assets.weaponShape(weaponType)`：读取宿主提供的武器矢量形状。

### 时钟、随机与资源作用域

- `clock.realNow()`：不受战斗倍速影响的界面时间。
- `clock.battleNow()`：战斗模拟时间。
- `random.fromEvent(event.id)`：由事件 ID 派生的确定性随机函数，适合散点与粒子，便于复现和测试。
- `scope.track(resource, cleanup)`：托管任意外部资源。
- `scope.onDispose(callback)`：在切换、重置、换方案或退出时执行清理。

通过 SDK 创建的表面、节点根、动画、逐帧回调和计时器都会归入当前方案作用域。切换方案时执行顺序为：旧实例 `destroy` → 逆序释放作用域资源 → 清空宿主表面 → 创建新实例。方案不得把节点、计时器或监听器保存在作用域之外。

## 结果呈现与失败兜底

攻击画面可以决定伤害浮字和命中波纹何时出现：

```js
handle(event) {
  if (event.kind !== 'attack') return;
  // 绘制自己的表现……
  context.result.present(event, 280);
}
```

一次事件只会呈现一次结果，重复调用会被忽略。若方案抛错、没有处理事件，或没有调用 `result.present`，宿主会立即显示基础结果，不能因为视觉插件失败而丢失伤害、闪避、会心、吸收或治疗反馈。已经排定的战斗结果不因中途切换动效而取消；重置本场则会统一清理尚未呈现的旧结果。

## 注册主动武学演出

主动武学演出在 `combat-martial-effects.js` 的独立注册表中登记。它不使用普攻方案的 `order`、`capabilities` 或 `targetCue`，也不出现在顶部选择器：

```js
window.MudCombatMartialEffects.registerPerformance({
  id: 'martial-my-sword-art',
  apiVersion: '1.0',
  label: '我的剑招',
  motif: 'my-sword-motif',
  duration: 900,
  impactDelay: 420,
  telegraph(context, execution) {}, // 可选：读条起势
  play(context, execution) {
    // 绘制专属演出，并在正确时机呈现每个已结算结果。
    execution.outcomes.forEach((outcome, index) => {
      context.result.present(outcome, 420 + index * 60);
    });
  }
});
```

`id` 必须是全局唯一的小写字母、数字和连字符组合，并和动作的 `presentationId` 稳定对应。`apiVersion` 当前必须为 `1.0`，`play(context, execution)` 必填；`telegraph`、`motif`、`duration` 与 `impactDelay` 都由演出自行决定。招式库目前登记三十二项专属演出，另有 `martial-custom` 通用兜底；未知 `presentationId` 不报废动作，而是自动选择该兜底。

### 主动武学执行与结果

宿主以一次招式施展为一个只读 `execution`：

- `executionId`：本次执行的唯一 ID；同一预设的不同实例、连续施展或不同施展者不会共用。
- `phase`：`cast` 表示读条起势，`resolve` 表示已完成结算的正式演出。
- `actorId`、`primaryTargetId`、`actionId/actionName`：施展者、主目标与动作实例。
- `presetId/presentationId`、`martialArtId/martialArtName`、`martialType/rootType`、`weaponUsage/roleTags`：只读来源和表现语义。
- `sourceStyle`：`self`、`ally` 或 `enemy`，供演出区分阵营视觉。
- `outcomes`：本次执行的全部目标结果；群攻、群疗与群体护盾使用同一 `executionId` 聚合，不能把每个目标误画成一次新的施展。

每个 `outcome` 都提供稳定 `id`、`type`、`actorId/targetId`、`actionId/actionName`、`targetIndex/targetCount` 和 `isPrimary`。类型专有字段为：

| `type` | 核心结果字段 | 呈现要求 |
|---|---|---|
| `damage` | `hit.success`、`crit.success`、`parry.success`、`damage.hpDamage`、`damage.shieldAbsorbed` | 闪避、会心、招架、护盾吸收与气血伤害均来自引擎结算，演出不得重掷 |
| `heal` | `amount`、`effectiveAmount`、`rescue` | 浮字只使用实际生效量；救治可恢复倒地状态，但由引擎而非演出执行 |
| `shield` | `amount`、`effectiveAmount` | `amount` 保留理论提供量供调试，浮字与累计统计只使用护盾上限内的实际生效量 `effectiveAmount`；演出不得自行改写上限或叠加规则 |

`preview: true` 或结果上的 `requiresResult: false` 表示只播放画面，不产生真实浮字与卡片结算反馈。预演不得修改战斗数据。

### 武学演出上下文、清理与兜底

武学 `context` 只开放当前运行时实际支持的能力：`scene.anchor/bounds/viewport/zoom/surface`，`visual.svg/dom/path/circle/line/polygon/text`，`motion.animate/timeout`，`card.flash/shake`，`result.present` 和确定性 `random.hash`。新演出只能依赖这些公开入口，不能读取运行时私有对象或借用普攻方案的作用域。

每个 `executionId` 拥有独立作用域；由上下文创建的表面、DOM/SVG 节点、动画和计时器都会随执行完成或取消而释放。运行时同时保留的执行数有明确上限；超过上限时先结束最早的执行并补呈尚未呈现的结果。`cancel(executionId, false)` 用于读条中断，`reset()`、`destroy()` 和退出页面会释放全部武学资源，`resize()` 只同步武学表面几何，`pause()/resume()` 管理当前武学动画。

每个结果 ID 只能通过 `context.result.present` 呈现一次。演出没有安排某项结果时，运行时按 `impactDelay` 和目标顺序自动安排；演出抛错、未知演出、并发淘汰或执行生命周期结束时，尚未呈现的正式结果全部走宿主基础反馈。兜底只负责补呈，不重复计算也不重新选取目标。

## 新增方案的维护步骤

1. 新建独立方案文件，只依赖 `window.MudCombatEffects` 的公开 API。
2. 在 HTML 中把方案脚本放在 `combat-effects.js` 与 `combat-simulator.js` 之间。
3. 在 `package.json > build.extraResources` 中加入方案文件，保证安装包携带。
4. 增加注册、生命周期清理、结果兜底、主副手同目标、缩放与重置测试。
5. 在真实安装版中检查顶部枚举、战斗中切换、暂停/恢复、缩放、快速结算和重置无残留。

现有 `combat-effect-presets.js` 提供 01–06 的路径/关系型参考，其中 04 残影突进使用主体身影、分层残影、兵器锋影与落点冲击组成完整身法演出。`combat-effect-cinematics.js` 提供 07–10 的客户端演出型参考：人物剪影小剧场、武器水墨意象、极简卡片打击节奏与招式题字分镜。它们都不是 SDK 的固定模板。后续方案可以使用完全不同的 DOM 结构、Canvas 绘制、镜头语言或目标提示方式，只要遵守只读战斗数据、API 版本与受管清理三项边界。

新增主动武学演出时，应在招式预设中声明稳定 `presentationId`，在 `combat-martial-effects.js` 中注册同名演出，并增加未知演出兜底、多目标同执行、伤害/治疗/护盾结果时机、预演无数据改动、读条中断、并发上限、暂停恢复、缩放、重置与销毁无残留测试。招式库预设应用后是独立快照，因此演出只能依赖执行事件携带的语义字段，不能回查库中可能已更新的数值作为结算依据。
