# src/app/story/event/walk_event_nyz.lua

## 剧情段 1

条件：（主线处于 1601040） 且 （位于南阳渡（5,11）附近）

**条件成立**

→ 穿插事件：src/app/story/event/fight_Xumi.lua · [事件全文](./b66bd3913c3b2cff.md)

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetP('CurrentCargo')>0） 且 （位于南阳渡（17,16）附近）

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 300 - GetP('encounter_td')**

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**原始分组 GetP('encounter_td') - 8**

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/enemy_BiaoJu.lua · [事件全文](./8d217db0fd7e5c75.md)

→ 结束本次交互；后续需按条件再次触发

条件：（条件 22（详见原文）） 且 （条件 5（详见原文）） 且 （状态条件：GetFavour(10013)>=50）

**条件成立**

→ 穿插事件：src/app/story/event/swz_LiRuoHai3.lua · [事件全文](./2e62e5ed3781ce97.md)

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：NpcExist(30270)

**条件成立**

→ 穿插事件：src/app/story/event/nyz_zhuihuashi.lua · [事件全文](./5c0cb748cbe91cce.md)

→ 结束本次交互；后续需按条件再次触发

条件：（位于南阳渡（17,4）附近） 且 （状态条件：GetBranchStep('nyz_xiaer')== 1 and GetP('nyz_lggf')==0）

**条件成立**

→ 穿插事件：src/app/story/event/nyz_gf.lua · [事件全文](./65f2e4ef2c7d17f3.md)

→ 结束本次交互；后续需按条件再次触发

条件：（位于南阳渡（17,4）附近） 且 （状态条件：(GetClockOld() > 11 or GetClockOld() <= 3) and GetBranchStep('nyz_xiaer')== 8 and GetP('nyz_ymzx')==0）

**条件成立**

→ 穿插事件：src/app/story/event/nyz_zx.lua · [事件全文](./07db71c989accc86.md)

→ 结束本次交互；后续需按条件再次触发

条件：（位于南阳渡（17,4）附近） 且 （状态条件：(GetClockOld() >= 11 or GetClockOld() <= 3) and GetBranchStep('nyz_xiaer')== 38 and GetP('nyz_ymzx')==0）

**条件成立**

→ 穿插事件：src/app/story/event/nyz_zx_2.lua · [事件全文](./c0d1491a05f3e69c.md)

→ 结束本次交互；后续需按条件再次触发

条件：（位于南阳渡（42,33）附近） 且 （状态条件：GetBranchStep('ly_mrliupen')== 7） 且 （状态条件：(GetClockOld() == 5)）

**条件成立**

**旁白**：辰时，你行至泥巴村，听到了一阵琅琅读书声。

**旁白**：放眼看过去，数名幼童围坐着一名眉清目秀的青年，他身穿劲装，盘腿而坐，手捧书籍，脚边放有一根青竹削成的长兵。

**神秘青年**：硕鼠硕鼠，无食我黍。

**小男孩**：硕鼠硕鼠，无食我黍。

**神秘青年**：三岁贯女，莫我肯顾。

**小男孩**：三岁贯女，莫我肯顾。

事件：交互反馈

**旁白**：青年一句读来，声调铿锵，孩童跟读，洋洋盈耳，你仿若置身于书院之中，得见先生讲学。

**小男孩**：先生先生，我家里真的有大老鼠钻米缸怎么办？

**神秘青年**：哦？

**旁白**：青年应着小男孩的话，往你的方向瞥了一眼。他先是一愣，随即向你微微一笑。有小男孩见先生走神，便扯着他的衣角。

**小男孩**：我真的看到了大老鼠！

**神秘青年**：既然有大老鼠，自然是要捉的，可否说说你们看到的老鼠是何种模样吗？

**旁白**：青年不再看你，低垂着眉眼与孩童们平视，继续讲学。

**旁白**：你于是站在一旁等待下课。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ly_mrliupen / 8

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetServerP ('activity_qingming_2022') == 1 and GetP('qm_zhangxuanqing')==0

**条件成立**

条件：玩家等级条件：10

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：qingming2023_nyz / 0

→ Lua 内支线跳转（条件见原文）：qingming2023_nyz / 0

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetBranchStep ('jjb_yunbiao_js')>= 0 and GetBranchStep ('jjb_yunbiao_js')< 99） 且 （状态条件：IsCarNear() <= 8） 且 （（位于南阳渡（14,5）附近） 或 （位于南阳渡（14,10）附近） 或 （位于南阳渡（38,30）附近） 或 （位于南阳渡（31,1）附近））

**条件成立**

→ 穿插事件：src/app/story/event/fight_jjbbj.lua · [事件全文](./1e9cd1fd12da72b0.md)

→ 结束本次交互；后续需按条件再次触发

## 剧情段 2

条件：状态条件：GetActiveBB()==136 and AnimalExist(1000,GetMap(),GetCoordinateX(),GetCoordinateY())

**条件成立**

> 提示：奥莉围困住了一只小鹿

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetActiveBB()==136 and (AnimalExist(1002,GetMap(),GetCoordinateX(),GetCoordinateY()) or AnimalExist(1003,GetMap(),GetCoordinateX(),GetCoordinateY()))

**条件成立**

> 提示：奥莉围困住了一只兔子

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：NpcExist( 30231 )

**条件成立**

→ 穿插事件：src/app/story/event/nyz_enemy.lua · [事件全文](./722f0f7ebefad48b.md)

→ 结束本次交互；后续需按条件再次触发

条件：（位于南阳渡（14,5）附近） 且 （位于南阳渡（14,10）附近） 且 （位于南阳渡（38,30）附近） 且 （位于南阳渡（31,1）附近）

**条件成立**

条件：（状态条件：GetBranchStep('ly_biaoju') >=0 and GetBranchStep('ly_biaoju') <99） 且 （状态条件：IsCarNear() <= 8）

**条件成立**

→ 穿插事件：src/app/story/event/fight_Biaoju.lua · [事件全文](./adae553f1a174a77.md)

→ 结束本次交互；后续需按条件再次触发

→ 穿插事件：src/app/story/event/general_Adventure.lua · [事件全文](./416e7fc718748acb.md)
