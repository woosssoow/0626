# src/app/story/event/walk_event_lingyue.lua

## 剧情段 1

条件：（状态条件：GetP('task_Type_lyg')==3） 且 （状态条件：NpcExist(31215)）

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 1000**

**采花贼**：哟，这不是个泠月宫的小娘子嘛~江湖传言泠月女子个个绝色无双，果真不俗呐~

**原始分组 1001**

**旁白**：你的面前出现了一个看似衣冠楚楚的翩翩公子，然而长相实在让人不敢恭维...

**原始分组 1002**

**采花贼**：好个小美人儿~今晚跟本公子一起回去如何呀？

**原始分组 1003**

> 提示：你发现了采花贼的行踪！

**旁白**：你的面前出现了一个五短身材的中年胖子...

**采花贼**：哇，小...小美人儿...(流口水...)

**原始分组 1004**

**采花贼**：呀，还没进泠月宫就碰到这么个小美人儿，老天待我还真是不薄！

条件：状态条件：NpcExist(31213)

**条件成立**

**卖茶女**：奴，奴家只是个山脚卖茶水的，爷您就放过奴家吧！

→ 穿插事件：src/app/story/event/lyg_task_enemy.lua · [事件全文](./a159a207bdf40b02.md)

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('in_MenPai')==4 and GetBranchStep('lyg_eq100_up')==-1 and GetBranchStep('lyg_yitian_100_js')==-2 and  GetBranchStep('lyg_yitian_100')==-2 and GetServerP('limit_branch25_7ytj')==0

**条件成立**

条件：状态条件：GetP('lyg_qu100_end')==1

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_yitian_100_js / 1

**条件不成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_yitian_100_js / 0

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('lyg_hole4_first')==0

**条件成立**

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('in_MenPai')==4 and GetBranchStep('lyg_yitian_100_js')==3 and  GetBranchStep('lyg_yitian_100')==-2

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_yitian_100 / 0

→ 结束本次交互；后续需按条件再次触发

## 剧情段 2

条件：状态条件：GetActiveBB()==136 and AnimalExist(1002,GetMap(),GetCoordinateX(),GetCoordinateY())

**条件成立**

> 提示：奥莉围困住了一只兔子

→ 结束本次交互；后续需按条件再次触发

条件：（位于lingyue（31,20）附近） 且 （位于lingyue（15,0）附近） 且 （位于lingyue（0,7）附近）

**条件成立**

条件：（状态条件：GetBranchStep('ly_biaoju') >=0 and GetBranchStep('ly_biaoju') <99） 且 （状态条件：IsCarNear() <= 8）

**条件成立**

→ 穿插事件：src/app/story/event/fight_Biaoju.lua · [事件全文](./adae553f1a174a77.md)

→ 结束本次交互；后续需按条件再次触发

→ 穿插事件：src/app/story/event/general_Adventure.lua · [事件全文](./416e7fc718748acb.md)

## 补充文本字段（含状态表达式）

> 提示：SetPStr('desc_hole4_yt','，桌上放着一柄宝剑，正是你此前协助门中所寻回的倚天剑') AddP('lyg_hole4_first',1)
