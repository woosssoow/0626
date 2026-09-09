# src/app/story/event/walk_event_canglang.lua

## 剧情段 1

条件：（状态条件：GetP('in_MenPai') == 5） 且 （状态条件：GetP('refresh_wz_cl') == 0）

**条件成立**

条件：状态条件：NpcExist(35046,'canglang') and GetBranchStep('cl_branch_mafei')< 4

**条件不成立**

事件：状态更新（原文可查）

事件：人物返回

→ 结束本次交互；后续需按条件再次触发

条件：（位于canglang（16,27）附近） 且 （状态条件：GetP('graduate_cl')>=18） 且 （状态条件：GetBranchStep('cl_dragonspear')< 2） 且 （状态条件：GetP('dragon_cl')==11）

**条件成立**

→ 进入支线阶段：cl_dragonspear / 2

事件：事件指令 · branchUnHint

→ 结束本次交互；后续需按条件再次触发

条件：（位于canglang（15,6）附近） 且 （状态条件：GetBranchStep('cl_dragonspear') == -1 and GetBranchStep('cl_thunderspear') == -2） 且 （状态条件：GetP('in_MenPai') == 5） 且 （状态条件：GetWuGongChong(101,21670) > 9）

**条件成立**

**旁白**：刚走入啸狼营便听见从内传来的习武之声，向内望去，却看到是淳于善独自一人在舞弄着枪法。

**旁白**：看所演练的招式似乎是盘龙枪中的几式枪法，但随你静观细看，你似乎发现淳于善练岔了路子...1

→ 开启关联支线：cl_thunderspear / 0

事件：事件指令 · branchUnHint

→ 结束本次交互；后续需按条件再次触发

条件：（位于canglang（21,6）附近） 且 （状态条件：GetBranchStep('cl_branch_armor') == 3）

**条件成立**

**旁白**：你告诉方先生此处便是苍狼精舍，他微微点头之后四处观察了一番后对你微微一笑，随后双眸看着你，似是有话与你说道。

事件：人物出现或移动

→ 进入支线阶段：cl_branch_armor / 4

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetBranchStep('cl_branch_armor') == -1） 且 （状态条件：GetWuGongChong( 101, 21660 ) >= 8） 且 （状态条件：GetP('in_MenPai') == 5 and GetP('cl_wolfspear_porp') == 0 and GetP('Class_Canglang')>=4） 且 （状态条件：GetServerP('limit_branch_3wolfspear')== 0）

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：cl_wolfspear / 0

事件：状态更新（原文可查）

事件：事件指令 · branchUnHint

条件：状态条件：GetActiveBB()==136 and (AnimalExist(1001,GetMap(),GetCoordinateX(),GetCoordinateY()) or AnimalExist(1002,GetMap(),GetCoordinateX(),GetCoordinateY()))

**条件成立**

> 提示：奥莉围困住了一只沙狐

→ 结束本次交互；后续需按条件再次触发

条件：（条件 45（详见原文）） 且 （状态条件：GetP( 'adventure_baohe' ) == 0）

**条件成立**

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/general_adventure_map.lua · [事件全文](./c774d28d8a78e96d.md)
