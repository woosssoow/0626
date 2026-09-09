# src/app/story/event/sfj_heishi_out.lua

## 剧情段 1

条件：状态条件：GetBranchStep('sfj_shamohuli') >= 18

**条件成立**

→ 转到本脚本第 2 段

条件：状态条件：GetBranchStep('sfj_cuicui') >= 15

**条件成立**

→ 转到本脚本第 2 段

条件：状态条件：GetBranchStep('sfj_heishi') > 6

**条件成立**

→ 转到本脚本第 2 段

条件：状态条件：GetBranchStep('sfj_heishi') == -1

**条件成立**

→ 转到本脚本第 2 段

→ 结束本次交互；后续需按条件再次触发

## 剧情段 2

**旁白**：此处是十方集地下黑市的出口，确定要从这里出去吗？

**出去**

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

**离开**

→ 结束本次交互；后续需按条件再次触发
