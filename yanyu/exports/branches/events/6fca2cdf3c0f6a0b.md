# src/app/story/event/give_40929.lua

## 剧情段 1

条件：（给予兔肉） 且 （状态条件：GetBranchStep ('jw_task_yeshou') == 0）

**条件成立**

**旁白**：毒蛇吞掉兔肉消失在密林之中...

事件：人物离开

事件：状态更新（原文可查）

■ 关闭支线（原指令 branchClose）：jw_task_yeshou

→ 开启关联支线：jw_task_end / 0

事件：事件指令 · branchHint

> 提示：回去找宗修复命吧

→ 结束本次交互；后续需按条件再次触发

→ 穿插事件：src/app/story/event/give_default.lua · [事件全文](./3bb9d6ca51568840.md)
