# src/app/story/event/gs_wenjia_stop1.lua

## 剧情段 1

条件：状态条件：GetRoleLevel(101) < 25

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

战斗：温家护院

**战斗胜利**

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/general_win.lua · [事件全文](./83fc1ba2ff8d4057.md)

→ 结束本次交互；后续需按条件再次触发

**战斗失败**

事件：进入战败处理
