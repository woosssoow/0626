# src/app/story/event/lxz_weaponbox.lua

## 剧情段 1

**旁白**：天刀门用于装箱武器的盒子，需要装入特定的武器种类。
【所需武器种类:〔动态值：request_td〕】

**放入武器**

事件：事件指令 · selectItem

条件：状态条件：GetSelectItemId()==0

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetPStr('request_td') == '刀胚'

**条件成立**

→ 转到本脚本第 2 段

条件：状态条件：GetPStr('request_td') == '枪头'

**条件成立**

→ 转到本脚本第 3 段

条件：状态条件：GetPStr('request_td') == '剑胚'

**条件成立**

→ 转到本脚本第 4 段

条件：状态条件：GetPStr('request_td') == '枪杆'

**条件成立**

→ 转到本脚本第 5 段

**离开**

→ 结束本次交互；后续需按条件再次触发

## 剧情段 2

条件：状态条件：GetSelectItemId()==0

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：给予物品 {'1': 6203, '2': 6204, '3': 6206}

**条件成立**

> 提示：〔动态值：sta_GetItemName(GetSelectItemId())〕并不是需要的武器种类

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP( GetSelectItemId()) < GetP('numberweapon_td')

**条件成立**

> 提示：身上没有足够的sta_GetItemName(GetSelectItemId())

→ 结束本次交互；后续需按条件再次触发

**场景文字**
{
  "name": "小心装箱中...",
  "time": 3
}

**旁白**：你将〔动态值：sta_GetItemName(GetSelectItemId())〕放入了箱子，箱子刚好装满了。

**铁臂鬼匠**：好了，装好了就歇会吧，老夫喊人把这个箱子封起来送走。〔动态值：101〕你直接去总管那汇报就好。

事件：状态更新（原文可查）

→ 转到本脚本第 6 段

## 剧情段 3

条件：状态条件：GetSelectItemId()==0

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：给予物品 {'1': 6203, '2': 6205, '3': 6206}

**条件成立**

> 提示：〔动态值：sta_GetItemName(GetSelectItemId())〕并不是需要的武器种类

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP( GetSelectItemId()) < GetP('numberweapon_td')

**条件成立**

> 提示：身上没有足够的sta_GetItemName(GetSelectItemId())

→ 结束本次交互；后续需按条件再次触发

**场景文字**
{
  "name": "小心装箱中...",
  "time": 3
}

**旁白**：你将〔动态值：sta_GetItemName(GetSelectItemId())〕放入了箱子，箱子刚好装满了。

**铁臂鬼匠**：好了，装好了就歇会吧，老夫喊人把这个箱子封起来送走。〔动态值：101〕你直接去总管那汇报就好。

事件：状态更新（原文可查）

→ 转到本脚本第 6 段

## 剧情段 4

条件：状态条件：GetSelectItemId()==0

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：给予物品 {'1': 6203, '2': 6204, '3': 6205}

**条件成立**

> 提示：〔动态值：sta_GetItemName(GetSelectItemId())〕并不是需要的武器种类

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP( GetSelectItemId()) < GetP('numberweapon_td')

**条件成立**

> 提示：身上没有足够的sta_GetItemName(GetSelectItemId())

→ 结束本次交互；后续需按条件再次触发

**场景文字**
{
  "name": "小心装箱中...",
  "time": 3
}

**旁白**：你将〔动态值：sta_GetItemName(GetSelectItemId())〕放入了箱子，箱子刚好装满了。

**铁臂鬼匠**：好了，装好了就歇会吧，老夫喊人把这个箱子封起来。〔动态值：101〕你直接去总管那汇报就好。

事件：状态更新（原文可查）

→ 转到本脚本第 6 段

## 剧情段 5

条件：状态条件：GetSelectItemId()==0

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：给予物品 {'1': 6204, '2': 6205, '3': 6206}

**条件成立**

> 提示：〔动态值：sta_GetItemName(GetSelectItemId())〕并不是需要的武器种类

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP( GetSelectItemId()) < GetP('numberweapon_td')

**条件成立**

> 提示：身上没有足够的sta_GetItemName(GetSelectItemId())

→ 结束本次交互；后续需按条件再次触发

**场景文字**
{
  "name": "小心装箱中...",
  "time": 3
}

**旁白**：你将〔动态值：sta_GetItemName(GetSelectItemId())〕放入了箱子，箱子刚好装满了。

**铁臂鬼匠**：好了，装好了就歇会吧，老夫喊人把这个箱子封起来送走。〔动态值：101〕你直接去总管那汇报就好。

事件：状态更新（原文可查）

→ 转到本脚本第 6 段

## 剧情段 6

事件：状态更新（原文可查）

> 提示：任务完成，回总管那汇报吧

事件：事件指令 · branchClear

→ 开启关联支线：td_Task_End / 0

事件：事件指令 · branchHint

■ 关闭支线（原指令 branchClose）：td_Task_Weaponwrack_JS

→ 结束本次交互；后续需按条件再次触发

## 补充文本字段（含状态表达式）

> 提示：GetPStr('request_td') == '刀胚' 

> 提示：GetPStr('request_td') == '枪头' 

> 提示：GetPStr('request_td') == '剑胚' 

> 提示：GetPStr('request_td') == '枪杆' 

> 提示：小心装箱中...
