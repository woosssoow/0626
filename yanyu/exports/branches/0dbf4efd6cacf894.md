# fkaklsjs

任务标识：`lft_js` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：雷峰塔地宫

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：状态条件：GetP('lft_first') ==0；Lua 语句内调用：BranchOpenStep('lft_js',0)（还需满足原代码条件）；来源 `src/app/story/event/lft_jump.lua/1/11/2/imp_yes/4`
- 显式开启调用：状态条件：GetP('lft_sc') ==0；Lua 语句内调用：BranchOpenStep('lft_js',0)（还需满足原代码条件）；来源 `src/app/story/fun/36177_8.lua/1/1/2/2/4/2/imp_yes/2`

## 阶段 0 · *****

原任务名：fkaklsjs  
原交互题：

*****

来源：`src/app/story/branch/lft_js_0.lua`

### 当前阶段的其他 NPC 对白

**慧无禅师**：解脱之道，就在其中...禅师，你到底什么意思？

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetBranchStep('hz_lft')<0 and GetClockHour()>=15 and GetClockHour()<17

**条件成立**

条件：状态条件：NpcExist (36173,'hz_lft_2',4,3)

**条件不成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：NpcExist (36173,'hz_lft_3',3,1)

**条件不成立**

事件：状态更新（原文可查）

条件：（状态条件：GetClockHour()>=19 or GetClockHour()<5） 且 （状态条件：GetP('lft_window')==1）

**条件成立**

条件：状态条件：GetP('lft_dz')==2 and GetP('lft_eyes')==2004

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 1


## 阶段 1 · *****

原任务名：fkaklsjs  
原交互题：

*****

来源：`src/app/story/branch/lft_js_1.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetBranchStep('hz_lft')<0 and GetClockHour()>=15 and GetClockHour()<17

**条件成立**

条件：状态条件：NpcExist (36173,'hz_lft_2',4,3)

**条件不成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：NpcExist (36173,'hz_lft_3',3,1)

**条件不成立**

事件：状态更新（原文可查）

条件：（状态条件：GetClockHour()>=19 or GetClockHour()<5） 且 （状态条件：GetP('lft_window')==1）

**条件成立**

条件：状态条件：GetP('lft_dz')==2 and GetP('lft_eyes')==2004

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 0


## 阶段 3 · *****

原任务名：fkaklsjs  
原交互题：

*****

来源：`src/app/story/branch/lft_js_3.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：NpcExist ( 36201,'hz_lft_5',4,3) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：NpcExist ( 36201,'hz_lft_5',5,3) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：NpcExist ( 36201,'hz_lft_5',6,3) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：NpcExist ( 36201,'hz_lft_5',6,2) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

条件：状态条件：GetP('lft_success') ==1

**条件成立**

> 提示：武僧打走了有迷药的粥

事件：状态更新（原文可查）

**条件不成立**

> 提示：武僧从粥桶里打了几碗粥

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：NpcExist ( 36201,'hz_lft_5',6,1) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：NpcExist ( 36201,'hz_lft_5',5,1) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：NpcExist ( 36201,'hz_lft_5',4,1) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：NpcExist ( 36201,'hz_lft_5',3,1) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：NpcExist ( 36201,'hz_lft_5',2,1) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：NpcExist ( 36201,'hz_lft_5',2,2) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：NpcExist ( 36201,'hz_lft_5',2,3) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==3

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 4

条件：状态条件：GetP('lft_zt')==0

**条件成立**

> 提示：巡视的武僧回到了原地

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 5

条件：状态条件：GetP('lft_success')==2

**条件成立**

> 提示：武僧将有迷药的粥发给了众人

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 6


## 阶段 4 · *****

原任务名：fkaklsjs  
原交互题：

*****

来源：`src/app/story/branch/lft_js_4.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：NpcExist ( 36201,'hz_lft_5',4,3) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：NpcExist ( 36201,'hz_lft_5',5,3) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：NpcExist ( 36201,'hz_lft_5',6,3) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：NpcExist ( 36201,'hz_lft_5',6,2) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

条件：状态条件：GetP('lft_success') ==1

**条件成立**

> 提示：武僧打走了有迷药的粥

事件：状态更新（原文可查）

**条件不成立**

> 提示：武僧从粥桶里打了几碗粥

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：NpcExist ( 36201,'hz_lft_5',6,1) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：NpcExist ( 36201,'hz_lft_5',5,1) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：NpcExist ( 36201,'hz_lft_5',4,1) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：NpcExist ( 36201,'hz_lft_5',3,1) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：NpcExist ( 36201,'hz_lft_5',2,1) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：NpcExist ( 36201,'hz_lft_5',2,2) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：NpcExist ( 36201,'hz_lft_5',2,3) and GetBranchStep('hz_lft') ==18 and GetP('lft_failure') <3 and GetBranchStep('lft_js') ==4

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 3

条件：状态条件：GetP('lft_zt')==0

**条件成立**

> 提示：巡视的武僧回到了原地

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 5

条件：状态条件：GetP('lft_success')==2

**条件成立**

> 提示：武僧将有迷药的粥发给了众人

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 6


## 阶段 5 · XXX

原任务名：XXX  
原交互题：

XXX

来源：`src/app/story/branch/lft_js_5.lua`

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...


## 阶段 6 · XXX

原任务名：XXX  
原交互题：

XXX

来源：`src/app/story/branch/lft_js_6.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

> 提示：武僧们忽然大呼小叫

> 提示：武僧们一一晕倒了！

> 提示：乞丐闯入了地宫！

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：hz_lft / 19

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lft_js / 5
