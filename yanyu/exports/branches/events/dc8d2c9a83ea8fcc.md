# src/app/story/event/lyg_Shenwater02.lua

## 剧情段 1

事件：状态更新（原文可查）

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

事件：状态更新（原文可查）

条件：状态条件：GetGongLi( GetSelectRoleId() ) == 100

**条件成立**

> 提示：〔动态值：sta_GetCharName( GetSelectRoleId() )〕并没有受伤呀！

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('treat_water')==1

**条件成立**

> 提示：你今天已经在神水池疗过伤了

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

**当前交谈对象**：你确定要给〔动态值：sta_GetCharName( GetSelectRoleId() )〕用这神水池的玄冰水疗伤吗？
【冰心诀：〔动态值：text_binxin〕  可疗伤点数：〔动态值：treat_3250〕】

**确定**

事件：移动场景

事件：状态更新（原文可查）

条件：状态条件：GetP('hurt_325')<=GetP('treat_325')

**条件成立**

**旁白**：你静心凝神，运转起冰心诀引导这玄冰水在体内运转疗伤...

**场景文字**
{
  "name": "治疗中...",
  "time": 10
}

事件：状态更新（原文可查）

事件：移动场景

> 提示：sta_GetCharName( GetSelectRoleId() )的伤势完全恢复了

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

**旁白**：你静心凝神，运转起冰心诀引导这玄冰水在体内运转疗伤...

**场景文字**
{
  "name": "治疗中...",
  "time": 10
}

事件：状态更新（原文可查）

事件：移动场景

> 提示：sta_GetCharName( GetSelectRoleId() )恢复了一些伤势

→ 结束本次交互；后续需按条件再次触发

**考虑一番**

→ 转到本脚本第 1 段

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · selectPerson/finish**

→ 结束本次交互；后续需按条件再次触发

## 补充文本字段（含状态表达式）

> 提示：SetPStr('text_binxin',GetSkillLevel(325)..'级') SetPStr('treat_3250',GetP('treat_325')*100)

> 提示：治疗中...
