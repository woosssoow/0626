# MUD 策划工具：下一 AI 窗口工作说明

> 这份文档是给接手本项目的下一个 AI 窗口看的。先读完本文件，再开始修改、导入或删除数据。它描述的是当前仓库和当前应用的实际工作方式，不是泛化的示例。

文档版本：6.85.4  
更新时间：2026-10-19  
项目名称：MUD 策划工具（九州江湖策划编辑器）

## 1. 接手工作时先做什么

1. 确认工作目录是 `/Users/woosssoow/Project/mud`。
2. 先检查 Git 工作区：`git status --short`。工作区可能有用户尚未提交的修改，不能为了整理代码而回退、覆盖或批量暂存无关文件。
3. 读取本文件、`AI_COLLABORATION.md`，以及与当前任务有关的正式规则文档。正式规则以 `docs/*.md` 和用户明确确认的设定为准，截图只作为视觉参考。
4. 检查应用源码目录：`/Users/woosssoow/Project/mud/quest/jiuzhou-map-atlas-mac`。
5. 如果任务涉及持久化策划数据，优先通过本机 AI 协作 API 操作，再重新读取 API 状态核对；不要直接编辑 JSON。
6. 修改代码前先做针对性备份或创建命名检查点；批量导入、删除、覆盖、套装重构和图标批处理尤其要先 dry-run。
7. 修改完成后运行测试，启动或安装实际应用，检查对应页面和右上角版本号；只在源码测试通过而没有实际安装验证时，不能说工作已完成。

## 2. 项目位置和文件职责

源码根目录：

```text
/Users/woosssoow/Project/mud/quest/jiuzhou-map-atlas-mac
```

常用文件：

| 文件 | 用途 |
| --- | --- |
| `main.js` | Electron 主进程、AI HTTP 接口、备份、检查点、图标文件读写、窗口创建 |
| `preload.js` | 安全暴露给页面的 IPC 白名单，不允许页面直接访问 Node.js |
| `assets/jiuzhou-map-atlas.html` | 主界面结构、页面入口、各模块对话框 |
| `assets/item-simulator.js/css` | 物品模拟、装备模板/实例、筛选、装备槽和预览 |
| `assets/combat-simulator.js/css` | 战斗模拟、武器库、招式库、实时统计和手机客户端预览 |
| `assets/formula-simulator.js/css` | 战斗公式、参数、属性推导和等级成长曲线页面 |
| `assets/ai-collaboration.js/css` | AI 协作中心界面、历史记录、检查点和本文档入口 |
| `ai-api-contract.js` | v2 能力、资源、权限、操作和 schema 注册表 |
| `ai-audit-storage.js` | 审计摘要压缩、上限和敏感/大字段过滤 |
| `planning-storage.js` | 原子写入、JSON 回退读取、SHA-256 摘要 |
| `planning-backup.js` | 自动备份命名、每天最多 5 个、总数最多 30 个 |
| `AI_COLLABORATION.md` | AI API 简明协议和操作示例 |
| `AI_WORK_CONTEXT.md` | 本接手说明，供下一个 AI 窗口快速进入工作状态 |
| `test/*.test.js` | Node 内置测试，覆盖 API、数据、战斗、物品和 UI 契约 |

策划存档目录固定为：

```text
/Users/woosssoow/Project/mud/quest/策划编辑器存档
```

主要数据文件：

```text
jiuzhou-planning.json       当前策划存档
ai-audit.json               AI 操作摘要审计日志
checkpoints/                命名检查点和索引
icons/                      裁剪后的图标文件
icons/sources/              去重后的共享原图
```

## 3. 当前产品模块

顶部主模块依次包括：地图策划、战斗模拟、物品模拟、公式与参数。AI 协作中心不是一个策划模块，而是连接这些模块的受控操作入口。

### 地图策划

地图模块维护地图、房间、NPC、标记、路线和任务。地图 UI 的临时缩放、当前地图、当前房间、当前面板属于视图状态；NPC、任务、房间和路线的正式数据必须通过结构化操作保存。任务路线使用按玩家经过顺序排列的 `routeRooms` 房间键。

### 物品模拟

物品系统区分装备模板和装备实例：

- 模板保存名称、描述、品质规则、部位、武器形态、兵器类别、等级、绑定、耐久、属性范围、套装、图标和随机规则。
- 实例保存某次生成后的实际品质、词条和数值。
- 固定装备沿用模板中的固定属性；随机装备按模板规则和显式随机种子生成实例。
- 同一个模板使用同一个种子可以复现相同实例；重新生成会产生新的实例结果。
- `目标槽位`只有统一的武器槽位；单手、双手、主手、副手属于武器形态。
- 兵器类别固定为：拳套、枪、棍、鞭、暗器、剑、刀。
- 品质固定为：白、绿、蓝、紫、金。
- 属性可以直接增加四维、衍生属性、固定值或百分比；特殊效果和套装文字效果可用人工评分修正值表达。
- 装备评分显示系统计算值和人工修正；不允许用装备直接增加最终伤害倍率或最终减伤倍率。
- 随机装备的概率词条会按启用品质自动分段，品质同时影响价值、词条出现概率和词条数值区间。
- 随机生成的数值按规则四舍五入为整数。

图标不应把同一张原图重复保存。图标用 `iconId` 引用，原图用 `sourceId` 和内容指纹复用；裁剪、旋转、缩放、镜像后保存的是裁剪结果和变换参数。图标库中的重新裁剪应同步影响引用该图标的装备。

### 战斗模拟

战斗方案包含单位、武器、主动招式、公式和运行配置。运行态的逐条日志、统计快照、浮字、动效、手机客户端预览状态不写入正式战斗方案。

- 武器库有拳脚、刀、剑、棍、枪、鞭、暗器七类共 49 个测试预设。
- 招式库有 32 个测试预设：20 个伤害、6 个治疗/救治、6 个护盾。
- 武器秒伤是只读派生值，包含命中、招架期望和平均浮动，明确排除会心；范围总伤害不用于秒伤排序。
- “自己”是受保护的我方单位身份；规范化后每个方案最多一个“自己”。
- 手机预览固定为 `390x844` 竖屏，底部保持四行四列十六个技能位。战场内我方九宫格在左，从左到右为后、中、前阵；敌方在右，从左到右为前、中、后阵。双方左、中、右列均按屏幕上、中、下显示；阵面透视、动效、统计抽屉属于临时预览状态。

### 公式与参数

公式页按属性推导、普攻与距离、命中与防御判定、伤害与恢复、战斗修正、装备评分组织。公式详情支持修改可调参数、查看等级成长曲线和升级经验；公式草稿只有应用后才影响当前战斗模拟。

## 4. AI 协作连接方式

应用启动后在本机回环地址启动临时 v2 服务：

```text
主机：127.0.0.1
端口：每次启动随机
认证：Authorization: Bearer <token>
```

连接信息由应用写入：

```text
~/Library/Application Support/jiuzhou-map-atlas/ai-collaboration.json
```

令牌每次启动都会重新生成。AI 协作中心可以复制连接信息、重新生成令牌、撤销会话或临时开启 15 分钟局域网访问。默认不监听局域网；没有用户明确操作时，不要开启局域网。

读取连接信息后，先做健康检查：

```bash
curl -sS \
  -H "Authorization: Bearer $TOKEN" \
  "http://127.0.0.1:$PORT/v2/health"
```

健康检查通过后，按顺序读取：

```text
GET /v2/capabilities   当前可用资源、操作、接口和保证
GET /v2/schema         当前字段、枚举、必填项和约束
GET /v2/state          完整策划状态
GET /v2/state/:resource 单个资源状态
```

## 5. v2 API 能力清单

当前协议版本为 2。权限范围：

```text
read             读取策划数据
item.write       装备、套装、图标、模拟角色、装备状态
combat.write     战斗模拟、武器库、招式库
formula.write    战斗公式和参数
world.write      地图、房间、标记、路线
quest.write      NPC、任务、任务路线
backup.restore   审计、检查点、恢复
admin            会话和权限管理
```

资源包括：`planning`、`items`、`instances`、`sets`、`icons`、`iconSources`、`character`、`equipment`、`combatSimulation`、`formulaParameters`、`npcs`、`tasks`、`marks`、`routes`、`view`。

主要读取接口：

```text
GET /v2/capabilities
GET /v2/schema
GET /v2/state
GET /v2/state/:resource
GET /v2/items
GET /v2/items/:id
GET /v2/instances
GET /v2/instances/:id
GET /v2/sets
GET /v2/sets/:id
GET /v2/icons
GET /v2/icons/:id
GET /v2/icon-sources
GET /v2/audit
GET /v2/checkpoints
```

主要写入接口：

```text
POST /v2/operations
POST /v2/jobs
GET  /v2/jobs/:id
POST /v2/jobs/:id/cancel
POST /v2/checkpoints
DELETE /v2/checkpoints/:id
POST /v2/restore
```

## 6. 统一操作协议

所有新写入优先使用这个请求封装：

```json
{
  "requestId": "req_unique_001",
  "operationId": "batch_unique_001",
  "expectedRevision": 75,
  "dryRun": true,
  "atomic": true,
  "checkpointName": "导入前检查点",
  "operations": [
    {
      "type": "item.update",
      "id": "item_example",
      "patch": {"name": "示例装备"}
    }
  ]
}
```

字段规则：

- `requestId` 是幂等键；同一请求重试不能重复创建、删除或导入。
- `operationId` 是给人看的批次名称，可与 `requestId` 相同。
- `expectedRevision` 必须使用最近一次读取到的全局版本；版本变化时拒绝覆盖并返回 409。
- `dryRun: true` 只校验和返回差异，不写策划数据，不创建正式操作检查点。
- `atomic: true` 是默认行为，任何一条失败则整批回滚。
- 大批量操作使用 `/v2/jobs`，以便读取进度、错误行和取消状态。

成功响应通常包含：

```json
{
  "ok": true,
  "requestId": "req_unique_001",
  "operationId": "batch_unique_001",
  "dryRun": false,
  "atomic": true,
  "revision": 76,
  "changes": [],
  "warnings": [],
  "errors": [],
  "affectedIds": ["item_example"],
  "checkpointId": "checkpoint_xxx",
  "undoToken": "undo_checkpoint_xxx",
  "state": {}
}
```

注意：返回中的 `state` 可以很大，尤其是包含图标时。审计日志不会保存它；需要当前数据时重新调用 `/v2/state` 或资源接口。

推荐工作流：

```text
读取 revision
→ 读取 schema 和目标资源
→ 组织结构化操作
→ dryRun=true
→ 检查差异、警告、错误、重复和引用
→ 正式提交 atomic=true
→ 重新读取目标资源
→ 对比 affectedIds 和 revision
→ 向用户报告结果
```

## 7. 当前操作类型

装备和物品：

```text
item.create item.update item.delete item.duplicate item.reorder
item.bulkUpsert item.import item.generateInstance item.regenerateInstance
```

套装、角色和装备：

```text
set.create set.update set.delete
character.update equipment.equip equipment.unequip
```

图标：

```text
icon.create icon.update icon.delete icon.assign icon.remove
icon.crop icon.recrop
```

战斗和公式：

```text
replaceCombatSimulation replaceFormulaParameters
setCombatPreview setCombatPerspective
```

地图、任务和视图：

```text
replacePlanning upsertNpc deleteNpc setNpcRooms
upsertTask deleteTask upsertMark deleteMark upsertRoute deleteRoute
setView
```

新增人工功能时，必须同时注册等价结构化操作、schema、校验、dry-run、审计和撤销能力；不得要求 AI 依赖坐标、按钮位置或页面文案。

## 8. 物品 API 的常用规则

`GET /v2/items` 支持：

```text
text / q / search / searchText  名称、ID、描述、完整拼音、首字母
quality                       品质多选，逗号分隔
slot                          部位多选，逗号分隔
equipmentMode                 fixed 或 random
weaponCategory                拳套/枪/棍/鞭/暗器/剑/刀
levelMin / levelMax           等级范围
page / pageSize               分页
sort / order                  排序
```

装备 schema 的核心字段：

```text
id name desc quality equipmentMode slot levelReq bind
handType weaponCategory iconId setId value stats statPercents
nativeStats nativePercents specialAttributes specialEffects
scoreAdjustment combatProfile randomConfig
```

固定装备与随机装备的边界：

- 目标槽位、武器形态、兵器类别、等级、绑定、耐久和战斗参数属于模板固定字段。
- 随机装备的品质、权重和随机词条规则在模板中保存；实例保存实际品质和实际数值。
- 不要把一次随机实例的结果写回模板，除非用户明确要求修改模板。
- 生成随机实例时传入稳定 `seed`，并在结果中保存/报告实例 ID、模板 ID、品质和实际词条。
- 数值字段需要按照项目规则四舍五入，不能为了显示而修改模板范围。

导入装备时必须先确认：名称、描述、等级阶段取值、武器类别、部位、是否随机、绑定、战斗参数和属性字段。遇到表格中的品质、类型或阶段含义不明确时先问用户，不要自行增加新枚举。

## 9. 图标和文件数据安全

图标操作允许使用受校验的 PNG、JPEG、WebP、GIF data URL，单个资产不超过 25MB。图标文件由应用写入固定的 `策划编辑器存档/icons` 目录；AI 不获得任意路径写入能力。

图标来源去重规则：

1. 计算原图内容指纹。
2. 相同原图只保存一份到 `icons/sources/`。
3. 每个裁剪图标保存自己的裁剪结果和变换参数。
4. 多个装备通过 `iconId` 共享图标。
5. 删除仍有引用的图标会被拒绝；只有明确 `force: true` 才能清除引用后删除。

大批量图标导入必须分批 dry-run，核对装备 ID、图标 ID、sourceId、裁剪位置、旋转和镜像，再正式提交。不要在审计日志或聊天记录中复制完整图片 data URL。

## 10. 备份、检查点、审计和恢复

正式策划数据写入通过 `planning-storage.js` 的原子写入流程：临时文件写入、`fsync`、原子替换。保存前会创建自动备份，并执行：

- 自动备份总数最多 30 个。
- 每天最多 5 个自动备份。
- 超出上限时清理较早的自动备份。
- 当前存档损坏时，从最近有效备份恢复，并保留损坏文件供排查。

检查点分为：

- AI 批量写入前的自动检查点。
- 用户或 AI 命名检查点，不参加自动清理。
- 恢复前自动创建“恢复前自动备份”。

审计日志 `ai-audit.json` 只保存操作摘要、差异、版本、检查点、错误和影响 ID，最多保留 500 条；不保存完整 `state`、策划对象、图标 base64 或图片源。旧版大日志启动时会自动压缩迁移。旧日志如需排查，使用存档目录中的压缩遗留文件，不要直接让 AI 把它重新写回正式日志。

恢复流程：

```text
GET /v2/checkpoints
→ 选择检查点并核对 revision/name
→ POST /v2/restore 携带 checkpointId 和 expectedRevision
→ 应用先创建恢复前检查点
→ 恢复后 GET /v2/state 和目标资源核对
```

## 11. 权限边界

本机 AI 可以拥有所有策划功能权限，但权限不能扩展为系统权限。永远不开放：

- 任意 Shell 或命令执行。
- 任意 JavaScript 执行。
- 任意系统路径读写。
- 绕过校验直接修改 `jiuzhou-planning.json`。
- 绕过检查点直接删除策划数据。
- 在没有令牌的情况下调用 API。

AI 可以读取和修改的是应用注册的资源及其结构化字段。新功能必须沿用认证、revision、幂等、原子批量、检查点、审计、撤销和 schema 体系。

## 12. 测试和发布要求

源码测试：

```bash
cd /Users/woosssoow/Project/mud/quest/jiuzhou-map-atlas-mac
npm test
```

发布前必须确认：

0. **版本号规则（强制项目记忆）**：每次更新完成后版本号最后一位 `+1`；**最后一位为十进制（0～9，满 10 进位给中位）**，**前两位均为百进制（0～99，中位满 100 进位给首位）**，例如 `6.86.8 → 6.86.9 → 6.87.0`，`6.99.9 → 7.0.0`。每次更新完成后必须自动打包并重新覆盖安装到 `/Applications/MUD 策划工具.app`。
1. `npm test` 全部通过。
2. `package.json`、`package-lock.json` 根版本一致。
3. 页面右上角版本号与 package 版本一致。
4. `npm run dist` 成功生成 arm64 DMG。
5. 新文件已加入 electron-builder 的 `build.files` 或 `extraResources`。
6. 退出旧版应用后直接覆盖安装到 `/Applications/MUD 策划工具.app`；不要在 `/Applications` 或 `release-backups` 保留旧 `.app` 副本。
7. `dist` 与安装目录只保留当前最新版本；发布完成后清理旧 DMG、blockmap 和旧应用副本。
8. 重新启动应用，检查页面、AI 协作中心、API 健康检查和目标功能。
9. 批量或数据任务完成后重新读取并报告实际 revision、数量、重复、错误和备份结果。

## 13. 给下一个 AI 的沟通方式

开始工作时先告诉用户：已经确认项目目录、当前版本、工作区状态和准备使用的 API/测试路径。涉及不确定的世界观设定、字段含义、导入映射或删除范围，先提问；涉及常规代码修复、测试、备份和可逆检查，可以直接执行。

报告结果时至少说明：

- 改了哪些文件和功能。
- 是否修改了正式策划数据。
- 是否创建检查点或备份。
- dry-run、正式提交、测试和实际应用验证结果。
- 当前版本号和安装状态。
- 剩余风险或需要用户决定的内容。

最重要的原则是：先读取当前状态，使用结构化 API，先 dry-run 再写入，写入后重新读取核对；不把鼠标坐标、页面截图或未经确认的猜测当成数据事实。

## 14. 纸娃娃系统 PRO 骨骼动画（始于 6.85.0）

策划工具顶部的 `纸娃娃系统 PRO` 入口提供骨骼编辑和动作时间轴。正式存档为 `paperdoll2-library.json`；工作流程、字段与文件见 `PAPERDOLL_PRO_ORIGIN_SPEC.md` 和 `PAPERDOLL2_TIMELINE_SPEC.md`，API 见 `AI_COLLABORATION.md`。端点 `/v2/paperdoll2` 与 `/v2/paperdoll2/operations` 使用独立 revision、相同认证、原子批量、dry-run、历史检查点、审计与撤销。`paperdoll2` 路径、接口和存档名是稳定的内部标识，品牌改名不改变它们。存储层和 UI 使用 `paperdoll2/paperdoll2-core.js`、`paperdoll2-storage.js` 和 `paperdoll2/` 资源。发布需同时打包 core、editor、CSS 和 storage；打包后的主进程从 `process.resourcesPath` 读取专用 core（extraResources 不在 app.asar 内），执行 Node 全套测试及隔离 Electron 测试后，覆盖安装并核对实际版本。

6.85.1 视觉调整：头部使用纯黑实心圆，头部编辑点位于头外侧，也可直接拖动黑色头部；四肢用连续的深度灰度（近黑远浅灰）替代透明度叠加，前后遮挡保持不变。

6.85.2：八段骨骼增加可保存并插值的 `*Curve`（相对可见长度的有符号弧度）；旧姿势缺省按 0 迁移，新建姿势下臂／大腿带轻弧。`library.editor` 保存 `groundMode/groundY/showReference`，API 用 `editor.update`，地面自动贴可见脚底或锁定。默认体型参考仅为辅助绘制，使用同朝向／地面／比例，不参与姿势、命中或关键帧数据。读取旧存档只内存迁移，正常保存时落盘。

6.85.3：画布右下角增加缩小／百分比／放大／重置。`editor.update` 增加 `zoomPercent`（整数 25～400，默认 100）、`zoomOffsetX/Y`（宽／高比例，−20～20，默认 0），与姿势分开保存；滚轮以鼠标位置缩放、按钮以画布中心缩放，重置／适应画布清零偏移并恢复 100%。编辑点统一逆变换，拖动期间暂停缩放。UI、存储和 API 共用校验、dry-run、审计和撤销。发布后检查实际安装版本 6.85.3 及缩放后拖动、窄屏布局。

6.85.4：「显示参考」旁增加默认参考／已保存姿势两种来源及带分组路径的姿势选择。`editor.update` 新增 `referenceSource:default|pose`、`referencePoseId:有效姿势ID|null`；旧库默认 default/null，pose 来源不能指向组或无效节点。姿势参考使用已保存 snapshot 的朝向、动作、骨长、弧度和部件显隐，仅对齐当前腰胯水平位置与地面，不改变 draft／关键帧。显隐开关记住选择，删除参考或上级组时回退 default/null，撤销恢复。命名／移动／重存姿势同步到参考。发布检查真实安装 6.85.4、来源切换、重新打开恢复、删除／撤销和窄屏布局。
