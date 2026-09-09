# 军阵演练

任务标识：`htt_zhen` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：调用点未写明额外条件，需结合所在交互；Lua 语句内调用：BranchOpen('htt_zhen')（还需满足原代码条件）；来源 `src/app/story/branch/htt_nightevent_18.lua/jianshi/1/suc/2`

## 阶段 0 · 学会地宫的布阵之法

原任务名：军阵演练  
原交互题：

学会地宫的布阵之法

来源：`src/app/story/branch/htt_zhen_0.lua`

### 状态监听与完成检测

条件：状态条件：GetP('htt_zhen_skill_1') >= 100 and GetP('htt_zhen_skill_2') >= 100 and GetP('htt_zhen_skill_3') >= 100 and GetP('htt_zhen_skill_4') >= 100

**满足后触发**

> 提示：学会了军争阵布阵之法！

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：htt_zhen / 1


## 阶段 1 · 战斗演练军争阵

原任务名：军阵演练  
原交互题：

战斗演练军争阵
熟练度：
junzhen_max/100%

来源：`src/app/story/branch/htt_zhen_1.lua`

### 状态监听与完成检测

条件：状态条件：GetP('junzhen_max') >= 100

**满足后触发**

> 提示：你完全掌握了军争阵！

> 提示：军争阵的阵位效果开放！

事件：状态更新（原文可查）

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：htt_zhen
