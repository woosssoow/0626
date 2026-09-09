# src/app/story/event/ly_Enter_qyt.lua

## 剧情段 1

**旁白**：这是白马寺内的齐云塔，面前有一扇木制小门。

**进入**

条件：状态条件：GetBranchStep('ly_biaoju') >=0 and GetBranchStep('ly_biaoju') <99

**条件成立**

> 提示：你的镖车可通过不了这么小的门

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

事件：移动场景

**离开**

→ 结束本次交互；后续需按条件再次触发
