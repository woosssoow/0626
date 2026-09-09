# src/app/story/event/walk_event_qc.lua

## 剧情段 1

条件：状态条件：HasCityBuff(101,31010)

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetBranchStep('ywg_lidao') == 4

**条件成立**

条件：状态条件：GetP('step_qc') == 20

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetCoordinateX() > 23

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetCoordinateX() < 23

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetCoordinateX() == 23

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetCoordinateY() > 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetCoordinateY() < 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetCoordinateX() == 23 and GetCoordinateY() == 1

**条件成立**

事件：状态更新（原文可查）

> 提示：阵阵幽香自des_qc_lidaodes_dc_lidao处传来

**条件不成立**

事件：状态更新（原文可查）

条件：（状态条件：GetBranchStep('jhg_jyczx')==11） 且 （位于qc（17,1）附近）

**条件成立**

→ 穿插事件：src/app/story/event/jhg_jyczxhouzi.lua · [事件全文](./7353917349c6247c.md)

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：NpcExist( 40094 )

**条件成立**

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/fight_qwy.lua · [事件全文](./487c056babc5ccb3.md)

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：NpcExist( 40095 )

**条件成立**

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/fight_qwy.lua · [事件全文](./487c056babc5ccb3.md)

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：NpcExist( 40097 )

**条件成立**

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/fight_qwy.lua · [事件全文](./487c056babc5ccb3.md)

→ 结束本次交互；后续需按条件再次触发

条件：（位于qc（2,19）附近） 且 （条件 45（详见原文）） 且 （状态条件：GetBranchStep('lxz_wx') == -1 and GetP('lxz_wx_qc') == 0 and (GetClockOld() >= 10 and GetClockOld() < 11)）

**条件成立**

事件：状态更新（原文可查）

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 80**

→ 结束本次交互；后续需按条件再次触发

**原始分组 GetP('qcwx_cf')**

→ 穿插事件：src/app/story/event/lxz_wx_qc.lua · [事件全文](./24461589f907fe36.md)

→ 结束本次交互；后续需按条件再次触发

条件：（位于qc（18,13）附近） 且 （状态条件：GetBranchStep('dxs_sangzhu') == 16）

**条件成立**

> 提示：附近传来打斗的声音

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：dxs_sangzhu / 17

→ 结束本次交互；后续需按条件再次触发

## 剧情段 2

条件：状态条件：NpcExist( 32950 )

**条件成立**

→ 穿插事件：src/app/story/event/qc_enemy.lua · [事件全文](./260daed9e633c282.md)

→ 结束本次交互；后续需按条件再次触发

条件：（位于qc（10,4）附近）

**条件成立**

条件：（状态条件：GetBranchStep('ly_biaoju') >=0 and GetBranchStep('ly_biaoju') <99） 且 （状态条件：IsCarNear() <= 8）

**条件成立**

→ 穿插事件：src/app/story/event/fight_Biaoju.lua · [事件全文](./adae553f1a174a77.md)

→ 结束本次交互；后续需按条件再次触发

→ 穿插事件：src/app/story/event/general_Adventure.lua · [事件全文](./416e7fc718748acb.md)

## 补充文本字段（含状态表达式）

> 提示：SetPStr('des_qc_lidao','西')

> 提示：SetPStr('des_qc_lidao','东')

> 提示：SetPStr('des_qc_lidao','正')

> 提示：SetPStr('des_dc_lidao','北')

> 提示：SetPStr('des_dc_lidao','南')

> 提示：SetPStr('des_qc_lidao','你') SetPStr('des_dc_lidao','脚下')
