# 门派任务-煅天炉

任务标识：`td_Task_Weaponwrack` · 日常／门派事务  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：落霞镇

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/fun/30690_3.lua/8/3`

## 阶段 0 · 前来帮忙

原任务名：门派任务-煅天炉  
原交互题：前来帮忙

去煅天炉帮着打下手

来源：`src/app/story/branch/td_Task_Weaponwrack_0.lua`

### 剧情段 1

条件：状态条件：GetP('work_Weaponwrack_TD')==1

**条件成立**

条件：状态条件：GetBranchStep('kl_hycl')>=0 or GetBranchStep('lxz_rescue') ~= -1

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

**铁臂鬼匠**：帮忙的人终于来了，先前locationreq_td让老夫为他煅制了一些兵器材料，你就帮老夫整理一下送过去吧。

事件：状态更新（原文可查）

**铁臂鬼匠**：把院子里的兵器材料收集一下，然后将之交给locationreq_td。差不多numberweapon_td件就够了。

事件：状态更新（原文可查）

条件：状态条件：GetP('boxcreated_td')==0

**条件成立**

事件：建立可取物品容器

事件：建立可取物品容器

事件：建立可取物品容器

事件：状态更新（原文可查）

**条件不成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 1001**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始分组 1002**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始分组 1003**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 进入支线阶段：td_Task_Weaponwrack / 1

事件：事件指令 · branchHint

事件：事件指令 · branchUnHint

■ 关闭支线（原指令 branchClose）：td_Task_Weaponwrack_JS

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**铁臂鬼匠**：是过来打下手的弟子吧？

### 补充文本字段（含状态表达式）

> 提示： local _var = {'落霞镇打铁匠','顶天殿主尹天殇','问刀小筑之主万浩宏','流霞山顶的薛镇海'}; SetPStr( 'locationreq_td', _var[JHRandom(1, 4)] ) 

> 提示： local _var = {'顶天殿主尹天殇','问刀小筑之主万浩宏','流霞山顶的薛镇海'}; SetPStr( 'locationreq_td', _var[JHRandom(1, 3)] ) 

> 提示：兵器架


## 阶段 1 · 在院子里找到兵器材料然后送到locationreq_td处，他需要numberweapon_td件

原任务名：门派任务-煅天炉  
原交互题：

在院子里找到兵器材料然后送到locationreq_td处，他需要numberweapon_td件
剩余时间：wait

来源：`src/app/story/branch/td_Task_Weaponwrack_1.lua`

### 当前阶段的其他 NPC 对白

**铁臂鬼匠**：在院子里找到兵器材料，然后送到locationreq_td处，他需要numberweapon_td件。

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

事件：事件指令 · resetRecvTime

■ 关闭支线（原指令 branchClose）：td_Task_Weaponwrack

> 提示：任务已拖延许久，回去复命吧

事件：状态更新（原文可查）

→ 开启关联支线：td_Task_End / 0

事件：事件指令 · branchHint

■ 关闭支线（原指令 branchClose）：td_Task_Weaponwrack_JS

→ 结束本次交互；后续需按条件再次触发
