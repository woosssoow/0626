# src/app/story/event/give_30684.lua

## 剧情段 1

条件：（状态条件：GetP('work_Weaponwrack_TD') ==2） 且 （状态条件：GetPStr( 'locationreq_td')=='顶天殿主尹天殇'）

**条件成立**

条件：状态条件：GetSelectItemId() == 6203

**条件成立**

事件：退回交付物品

条件：状态条件：GetP( GetSelectItemId()) < GetP('numberweapon_td')

**条件成立**

**尹天殇**：数量不对，我需要numberweapon_td件！

→ 结束本次交互；后续需按条件再次触发

**尹天殇**：哈哈，这次送过来的可真快啊！

事件：状态更新（原文可查）

事件：状态更新（原文可查）

> 提示：任务完成，回总管那汇报吧

■ 关闭支线（原指令 branchClose）：td_Task_Weaponwrack

■ 关闭支线（原指令 branchClose）：td_Task_Weaponwrack_JS

→ 开启关联支线：td_Task_End / 0

事件：事件指令 · branchHint

→ 结束本次交互；后续需按条件再次触发

→ 穿插事件：src/app/story/event/give_default.lua · [事件全文](./3bb9d6ca51568840.md)

## 补充文本字段（含状态表达式）

> 提示：GetPStr( 'locationreq_td')=='顶天殿主尹天殇'
