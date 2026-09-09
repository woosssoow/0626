# 龙舟头饰

任务标识：`longzhou_cloth` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：调用点未写明额外条件，需结合所在交互；Lua 语句内调用：BranchOpen('longzhou_cloth')（还需满足原代码条件）；来源 `src/app/story/branch/duanwu_boat_t_0.lua/1/9`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；Lua 语句内调用：BranchOpenStep('longzhou_cloth',0)（还需满足原代码条件）；来源 `src/app/story/branch/duanwu_boat_t_0.lua/1/9`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；Lua 语句内调用：BranchOpen('longzhou_cloth')（还需满足原代码条件）；来源 `src/app/story/branch/duanwu_boat_x_0.lua/1/11`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；Lua 语句内调用：BranchOpenStep('longzhou_cloth',0)（还需满足原代码条件）；来源 `src/app/story/branch/duanwu_boat_x_0.lua/1/11`

## 阶段 0 · 龙舟头饰限时〔动态值：cloth_7138_zu〕

原任务名：龙舟头饰  
原交互题：

龙舟头饰限时〔动态值：cloth_7138_zu〕
剩余时间：wait

来源：`src/app/story/branch/longzhou_cloth_0.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：longzhou_cloth / 1


## 阶段 1 · 龙舟头饰判断

原任务名：龙舟头饰  
原交互题：

龙舟头饰判断

来源：`src/app/story/branch/longzhou_cloth_1.lua`

### 状态监听与完成检测

条件：状态条件：GetP('cloth_7362_zu')>=-10

**满足后触发**

条件：状态条件：GetP('cloth_7362_zu')<=0

**条件成立**

条件：状态条件：GetEquipId(101,11)==7362

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetEquipId(101,11)==7363

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：longzhou_cloth

条件：状态条件：GetP('cloth_7362_zu')>0

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：longzhou_cloth / 0
