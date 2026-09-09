# src/app/story/event/give_34058.lua

## 剧情段 1

条件：（状态条件：GetBranchStep('hz_QueLeyi')==0） 且 （给予跌打药） 且 （状态条件：GetP('give_que2')==0）

**条件成立**

**曲老**：〔称呼·102〕是替鹊大夫送来伤药的么？

**曲老**：多谢！辛苦跑这一趟了！

事件：阅历 1000；曲酒 × 1

→ 结束本次交互；后续需按条件再次触发

→ 穿插事件：src/app/story/event/give_default.lua · [事件全文](./3bb9d6ca51568840.md)
