# src/app/story/event/lyg_Shenshuichi.lua

## 剧情段 1

**旁白**：神水池的玄冰水在你面前冒着彻骨的寒意，你想...

**蕴养倚天剑** · 状态条件：GetBranchStep('lyg_yitian_100')==7

条件：状态条件：GetP(3004)>=1000

**条件不成立**

**旁白**：你想起素尘师太的话，还是等自身真气充盈的时候，再来尝试蕴养倚天剑吧。
【需要拥有丹田真气1000】

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetEquipId(101,3)== 5951

**条件不成立**

> 提示：你并未装备倚天剑

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：IsEquipHaveSkin(5951)

**条件成立**

**旁白**：「倚天剑」上还有幻化效果，还请先去往铸剑山庄移除幻化后再来尝试蕴养吧。

→ 结束本次交互；后续需按条件再次触发

→ 穿插事件：src/app/story/event/lyg_yitianup100.lua · [事件全文](./d868371d73eeb5cf.md)

→ 结束本次交互；后续需按条件再次触发

**浅饮泉水** · 状态条件：GetBranchStep ('td_duanti') == 2

条件：状态条件：GetClockOld () ~= 7

**条件成立**

**旁白**：此时阴气仍是过重，还是等一日中阳气至盛之时再来吧！

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('gong_td') == 1

**条件成立**

**旁白**：你方才刚刚锻体过，还是稍微歇息一下吧。
【等待时间：sta_math.round( GetTimerRemain ('td_clock_gong')/60 )分钟】

→ 结束本次交互；后续需按条件再次触发

→ 穿插事件：src/app/story/event/td_drinklyg.lua · [事件全文](./21c3303a7ca4b902.md)

**打坐修炼**

**旁白**：你松了松筋骨热身，准备开始进入神水池打坐修炼了...

**悟拳修炼** · 状态条件：GetP('in_MenPai')==4 and NpcExist(31273,'lingyue',2,21)

→ 穿插事件：src/app/story/event/lyg_shenwater05.lua · [事件全文](./b00413f9f138d7e7.md)

→ 结束本次交互；后续需按条件再次触发

**阅历修炼** · 状态条件：GetP('DaZuo_LinYue')<4

→ 穿插事件：src/app/story/event/lyg_Shenwater01.lua · [事件全文](./377ddec8c6a1554b.md)

→ 结束本次交互；后续需按条件再次触发

**冰心诀修炼** · 状态条件：GetP('in_MenPai')==4

条件：状态条件：GetWuGongMaxChong(101,23240)<=0 and GetSkillLevel(325)>=270 and GetP('in_MenPai')==4 and GetRoleLevel(101)>=55 and GetBranchStep('lyg_wugong_bxj')==-2 and GetServerP ('limit_branch_bxj') ==0

**条件成立**

→ 穿插事件：src/app/story/event/chufa_lingyue_bxj.lua · [事件全文](./444505fda85763ec.md)

→ 穿插事件：src/app/story/event/lyg_Shenwater03.lua · [事件全文](./f66b39f88088fc51.md)

→ 结束本次交互；后续需按条件再次触发

**def**

→ 转到本脚本第 1 段

**打坐疗伤** · 状态条件：GetP('in_MenPai')==4

→ 穿插事件：src/app/story/event/lyg_Shenwater02.lua · [事件全文](./dc8d2c9a83ea8fcc.md)

**离开**

→ 结束本次交互；后续需按条件再次触发

**def**

→ 结束本次交互；后续需按条件再次触发
