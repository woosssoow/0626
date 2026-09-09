# src/app/story/event/emei_qlg_jump.lua

## 剧情段 1

事件：事件指令 · fadeOut

事件：移动场景

条件：状态条件：GetBranchStep('sl_qlg') == 12

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：sl_qlg2 / 13

事件：事件指令 · fadeIn

→ 结束本次交互；后续需按条件再次触发
