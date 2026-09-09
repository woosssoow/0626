# src/app/story/event/hsn_hole2_shelf1.lua

## 剧情段 1

条件：状态条件：GetBranchStep('cd_xmjs') >= 36

**条件成立**

**书架**：这是一个书架，其上摆放着一些书籍。

**《药经》**

→ 穿插事件：src/app/story/event/book_yj.lua · [事件全文](./d6f0929bae0e5caa.md)

→ 转到本脚本第 1 段

**青色账簿**

→ 穿插事件：src/app/story/event/book_zb.lua · [事件全文](./653344be4aaf4001.md)

→ 转到本脚本第 1 段

**破旧手札**

→ 穿插事件：src/app/story/event/book_jxsz1.lua · [事件全文](./4f52185bb1b466cd.md)

→ 转到本脚本第 1 段

**def**

→ 结束本次交互；后续需按条件再次触发

## 补充文本字段（含状态表达式）

> 提示：'书架'
