# Ⅱ

任务标识：`lyg_wugong_tamoon2` · 门派  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：明月山  
涉及地图：明月山

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：（主线达到 1803040 或之后） 且 （状态条件：GetBranchStep('lyg_wugong_tamoon')==-1 and GetBranchStep('lyg_wugong_tamoon2')==-2 and GetClockHour()>=7 and GetClockHour()<=17 and GetP('in_MenPai')==4） 且 （状态条件：GetWuGongMaxChong(101,21470)>=7 or GetWuGongMaxChong(101,21480)>=7）；Lua 语句内调用：BranchOpen('lyg_wugong_tamoon2')（还需满足原代码条件）；来源 `src/app/story/event/cd_lygzp_start.lua/1/1/2/imp_yes/11/2/2/6`

## 游戏图鉴原文（含剧情剧透）

某日于成都再遇月烟，得知自从斩龙岛一别，她们的调查进度迟迟没有进展。屡次碰壁之后，月烟打算从最初的源头入手：芷兰掌门最后一次携倚天剑出现乃是与魔教的那场大战。
从八卦门掌门与叶神机的口中，你们得知了些许此剑当年被所谓的名门正派”夺走的线索：芷兰掌门被数十人围攻夺走宝剑，最终亦失足掉落了悬崖。这柄剑最终是被华山派的一名大弟子夺走，带回了华山之中。
在华山的一处密地，你寻回倚天剑，并在斩断倚天后获得了全部的武学套路。重铸的宝剑也最终被带回门派，封存了起来。


## 阶段 0 · 倚天剑下落

原任务名：倚天迷踪  
原交互题：倚天剑下落

前去与同门的师姐妹会合

来源：`src/app/story/branch/lyg_wugong_tamoon2_0.lua`

### 剧情段 1

**月烟**：唉，不瞒师妹，自从斩龙岛一别，我们的调查进度可谓是迟迟没有进展...

**月烟**：江湖之大，想要找到一柄失踪了多年的宝剑，何其困难！

**月烟**：屡次碰壁之后，我便打算从最初的源头入手：芷兰掌门最后一次携倚天剑出现乃是与魔教的那场大战。

**月烟**：我与月箩一起去那扇子崖底跑了一圈，发现崖底尸骨已被人立了碑，其中就有八卦门的署名，便想来成都碰碰运气。

**月烟**：刚打听到八卦门的位置，正想前去拜访呢，刚好〔动态值：LinYueCH〕来了，那就去酒铺买壶剑南烧春作礼随我们一同前去吧！

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 1

### 当前阶段的其他 NPC 对白

**月箩**：〔动态值：LinYueCH〕师姐，成都可好玩了！

**月烟**：〔动态值：LinYueCH〕师妹，许久未见，你都成掌门弟子了！

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 1 · 替月烟买一壶剑南烧春作为拜访之礼

原任务名：倚天迷踪  
原交互题：

替月烟买一壶剑南烧春作为拜访之礼

来源：`src/app/story/branch/lyg_wugong_tamoon2_1.lua`

### 当前阶段的其他 NPC 对白

**月箩**：〔动态值：LinYueCH〕师姐，成都可好玩了！

**月烟**：〔动态值：LinYueCH〕师妹，如今我囊中羞涩，就拜托你去买壶剑南烧春来了。

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · give_31241.lua · 段 1

条件：（给予剑南烧春） 且 （状态条件：GetBranchStep('lyg_wugong_tamoon2')==1）

**条件成立**

**旁白**：月烟接过你递上去的酒，仔细闻了闻~

**月烟**：原来这就是蜀中大名鼎鼎的剑南烧春啊！

**月烟**：若不是还有事情未完，真想好好地喝上几天几夜！

**月烟**：事不宜迟，我们走吧！

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 2

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 2 · 送上美酒

原任务名：倚天迷踪  
原交互题：送上美酒

随同门师姐妹一起去拜访八卦掌门

来源：`src/app/story/branch/lyg_wugong_tamoon2_2.lua`

### 剧情段 1

事件：状态更新（原文可查）

**董三川**：哎哟，这不是老夫最爱的剑南烧春吗？几位〔称呼·102〕带厚礼前来，有何要事呀？

**倚天剑**

**月烟**：前辈，我派的四代掌门携倚天剑在与魔教一战失踪后，就再也没有音讯，听闻八卦门当年也参与了此战，可曾知道些什么线索么？

**董三川**：魔教啊...

**董三川**：说起来，家父当年确实曾参与过这场大战，致使我八卦门元气大伤...

**董三川**：若说线索的话...

**董三川**：有一年秋夜，家父在院中醉酒，说了不少心中的烦闷话...

**董三川**：说什么人活一世，管你是大侠还是百姓，魔教还是正道，利益面前，谁也不比谁高贵。

**董三川**：似乎是当时玉玦的消息一出，全武林哗然，一部分人野心勃勃打算夺玉，另一部分见抢夺无望，便打起了别人身上宝物的注意。

**董三川**：我派的伏羲刀，贵派倚天剑，皆是被这些所谓的“名门正派”给抢夺了去。

**董三川**：可惜父亲在世时便不愿多说这段往事，如今西去多年，恐怕在下也帮不上几位什么忙了...

**董三川**：对了，听说泰安有位叫叶神机的前辈是当年一战的亲历者，前阵子不知被哪位英雄从崖底救了出来，几位不妨去拜访这位老前辈看看。

**月烟**：多谢前辈！这些讯息，比起我这么久的奔波所获，已经十分有用了！

**旁白**：只见月烟转过头看向你...

**月烟**：〔动态值：LinYueCH〕师妹，这次我们离开门派已经太久，是时候先回去休整一番了。

**月烟**：泰安路途遥远，此又近明月山，所以我打算先带月箩回门派休息些时日，倚天剑的事情，就先拜托〔动态值：LinYueCH〕了！

**没问题**

**月烟**：那就劳烦〔动态值：LinYueCH〕师妹多上心了，我先带月箩回去了！

**月箩**：师姐再见！

> 提示：月烟与月箩离开了

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 3

**索要报酬**

**月烟**：这...〔动态值：LinYueCH〕师妹也手头不宽裕么？

**月箩**：〔动态值：LinYueCH〕师姐！月烟师姐的盘缠已经快用完啦！

**月箩**：这是我原本留着买冰糖葫芦的钱！送给你！

**月箩**：我们先回门派啦！再见~

事件：金钱 200

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 3

### 当前阶段的其他 NPC 对白

**月箩**：这里就是八卦门了呀，真气派！

**月烟**：前辈，冒昧拜访，想向您请教些陈年旧事。

**董三川**：〔称呼·102〕许久不见啊！

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 3 · 倚天剑

原任务名：倚天迷踪  
原交互题：倚天剑

前往泰安镇拜访叶神机询问有关倚天剑的线索

来源：`src/app/story/branch/lyg_wugong_tamoon2_3.lua`

### 剧情段 1

**旁白**：你将来意叽里呱啦地向对方说了一遍...

**叶神机**：倚天剑啊，老夫记得，周芷兰掌门携带此剑，当年在江湖上那可是人人都艳羡的对象。

**叶神机**：死在剑下的魔教头目不计其数，到最后几乎任何人在江湖上看到了这柄剑，都要退让三分。

**叶神机**：可惜啊...当时在扇子崖顶，一些心怀不轨之徒见夺取玉玦无望，便将主意打到了倚天剑上...

**叶神机**：芷兰掌门被数十人围攻夺走宝剑，最终亦失足掉落了悬崖。

**叶神机**：若老夫没有记错，这柄剑最终是被华山派的一名大弟子夺走，带回了华山之中。

**叶神机**：也许是天道轮回，孽力反噬罢，华山派的其余高手竟在争夺玉玦途中全部覆灭了，也当真是令人唏嘘不已。

**叶神机**：听说这名大弟子在华山躲藏了多年，也再不敢重出江湖，最后被仇家从华山的最高峰上打落了悬崖...

**叶神机**：〔称呼·102〕若是要寻此剑，兴许可以从华山入手，去那找找。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 4

### 当前阶段的其他 NPC 对白

**叶神机**：小友，好久不见啊！

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 4 · 在华山地区寻找倚天剑的下落

原任务名：倚天迷踪  
原交互题：

在华山地区寻找倚天剑的下落

来源：`src/app/story/branch/lyg_wugong_tamoon2_4.lua`

### 当前阶段的其他 NPC 对白

**叶神机**：听说那名夺剑的华山弟子在山中躲藏了多年，最后被仇家从华山的最高峰上打落了悬崖...

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · general_dig.lua · 段 11

条件：（位于hua_hole_1（11,16）附近） 且 （状态条件：GetP('lyg_huahole_enter')==0 and GetP(6615)>=1） 且 （状态条件：GetBranchStep('lyg_wugong_tamoon2') == 4）

**条件成立**

事件：状态更新（原文可查）

> 提示：你凿出了一个洞口！

→ 结束本次交互；后续需按条件再次触发

条件：（位于hua（2,10）附近） 且 （状态条件：GetP(6615)==0） 且 （状态条件：GetBranchStep('lyg_wugong_tamoon2') == 4）

**条件成立**

> 提示：你挖出了一张破碎的地图

事件：破碎的地图 × 1

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · search_event_hua.lua · 段 1

条件：（位于hua（2,10）附近） 且 （状态条件：GetP(6615)==0） 且 （状态条件：GetBranchStep('lyg_wugong_tamoon2') == 4）

**条件成立**

**旁白**：你发觉这片废墟之下似乎有些异样...

**旁白**：好像是有什么东西被埋在地下...

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · search_event_hua_hole_1.lua · 段 1

条件：（位于hua_hole_1（11,16）附近） 且 （状态条件：GetP('lyg_huahole_enter')==0 and GetP(6615)>=1） 且 （状态条件：GetBranchStep('lyg_wugong_tamoon2') == 4）

**条件成立**

**旁白**：你发现此处的石壁似乎有些异样，敲了敲，好像是中空的...

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 5 · 将倚天剑带回门派交给掌门

原任务名：倚天秘闻  
原交互题：

将倚天剑带回门派交给掌门

来源：`src/app/story/branch/lyg_wugong_tamoon2_5.lua`

### 当前阶段的其他 NPC 对白

**周清澜**：听说〔动态值：LinYueCH〕将倚天剑找回来了？！

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · general_win.lua · 段 1

条件：（状态条件：GetBranchStep('lyg_wugong_tamoon2')==5） 且 （状态条件：GetWeaponId() ==5951）

**条件成立**

**旁白**：你突然听见“咔嚓”一声...

**旁白**：低头一看，你不禁大惊失色...

**旁白**：手中这柄年代久远的倚天剑竟从中间齐齐地断裂了！！

事件：倚天断剑 × 1

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 12

### 关联交互 · give_31200.lua · 段 1

条件：（状态条件：GetBranchStep('lyg_wugong_tamoon2')==5） 且 （给予物品 5951）

**条件成立**

事件：退回交付物品

**周清澜**：果然是倚天剑！

**周清澜**：〔动态值：LinYueCH〕这次又为本派立了一个大功！

**旁白**：掌门爱不释手地抚摸着这柄宝剑...

事件：金钱 800；阅历 2000

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 7

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 6 · 请求传授

原任务名：倚天秘闻  
原交互题：请求传授

请求掌门传授泠月镇派武学的下卷口诀

来源：`src/app/story/branch/lyg_wugong_tamoon2_6.lua`

### 剧情段 1

**状态文字**
{
  "1": "贡献",
  "2": "GetP('gx_LinYue')"
}

**周清澜**：此功法口诀可以说是本门的至宝，不过〔动态值：LinYueCH〕将宝剑寻回，实属立了大功，因此只要肯花费10000贡献，这下卷口诀本座就教授于你了。

**确定**

条件：状态条件：GetP('gx_LinYue')>=10000

**条件成立**

**周清澜**：好，那这段口诀，本座就教给你了！要时刻谨记泠月弟子身份，习武莫做恶事！

**旁白**：只见掌门翻开一张羊皮纸，开始在你耳边轻声念起上面的口诀来...2

条件：状态条件：GetWuGongMaxChong(101,21480)>=7

**条件成立**

事件：金钱 800；阅历 3000

■ Lua 内支线关闭（条件见原文）：lyg_wugong_tamoon2

> 提示：你掌握了天暮残月掌的全部口诀

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetWuGongMaxChong(101,21470)>=7

**条件成立**

事件：金钱 800；阅历 3000

> 提示：你掌握了舞殇剑诀的全部口诀

**条件不成立**

> 提示：参悟失败，请联系客服

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

> 提示：你的门派贡献还不够

→ 结束本次交互；后续需按条件再次触发

**离开**

**周清澜**：那〔动态值：LinYueCH〕就再考虑考虑吧！

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**周清澜**：真想不到原来这镇派武学的下卷竟藏在倚天剑中！

### 补充文本字段（含状态表达式）

> 提示：贡献

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 7 · 倚天剑

原任务名：倚天秘闻  
原交互题：倚天剑

掌门似乎还有话想对你说

来源：`src/app/story/branch/lyg_wugong_tamoon2_7.lua`

### 剧情段 1

条件：（状态条件：GetP('lyg_kill_yitian')==1） 或 （状态条件：GetP('lyg_from_yitian','temp')>=1）

**条件成立**

→ 转到本脚本第 2 段

条件：状态条件：GetP('lyg_kill_yitian')>=2

**条件成立**

→ 转到本脚本第 3 段

**周清澜**：〔动态值：LinYueCH〕可知，本门的这柄倚天剑是何来历？

**峨嵋夺来**

**周清澜**：我泠月的创派师祖虽出自峨嵋，但那时峨嵋的倚天剑已近乎是块废铁了。

**周清澜**：炎月师祖自创功法后，便一直寻访各地，期望能有巧匠打造出一把媲美倚天剑的神兵。

**周清澜**：不过炎月师祖直到最后仙逝也没有实现这个愿望，也算是个遗憾了。

→ 转到本脚本第 1 段

**门派锻造**

**周清澜**：本门弟子多擅长纺织刺绣，对于铸炼兵器大多一窍不通。

**周清澜**：潜心钻研多年，如今也只能勉强打造些护甲头冠而已。

**周清澜**：对于铸造武器，还是心有余而力不足啊。

→ 转到本脚本第 1 段

**弟子不知**

**周清澜**：这柄倚天剑，乃是汐月宫主花了重金，委托一名神秘名匠所打造。

**周清澜**：取名倚天，亦是想借此完成炎月师祖的遗愿。

**周清澜**：不过在宝剑快要铸成时，汐月宫主竟遭了枕边人背叛，将自己关在密室足足几个月。

**周清澜**：从密室出来后，汐月宫主便出了趟远门，回来时带着柄已经铸造完的宝剑，就是这倚天剑了。

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

### 剧情段 2

条件：状态条件：GetP('hua_read_yitian')==1

**条件成立**

**旁白**：你忽然想起在寻得倚天剑的地方有一个石柱，上面写着「斩红尘，断恩怨，倚舞殇，天暮残」这么一句话。

**周清澜**：哦？此事当真？

**条件不成立**

**周清澜**：直到第四代掌门周芷兰似乎从魔教口中知晓了某些有关第二代掌门汐月宫主的秘闻，在暗中开始调查。

**周清澜**：结果竟在与魔教的对抗中不知所踪了，只留下了「斩红尘，断恩怨，倚舞殇，天暮残」这么一句话。

### 剧情段 3

**周清澜**：这其中难道是有什么玄机...不知〔动态值：LinYueCH〕对此有何见地？

**输入提示**
斩红尘 断恩怨 倚舞殇 天暮残

条件：状态条件：GetInput()==''

**条件成立**

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetInput()=='斩断倚天'

**条件成立**

**周清澜**：斩断倚天？！

**周清澜**：难道说，汐月宫主也仿照峨嵋，将什么秘宝线索藏在了剑中？！

> 提示：掌门显然十分激动

**周清澜**：〔动态值：LinYueCH〕，你带着倚天剑，速速去一趟铸剑山庄，看看这其中是否真如你所言一般？

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 8

**条件不成立**

**旁白**：掌门细细沉吟了一阵...

**周清澜**：〔动态值：sta_GetInputSafe()〕？本座感觉似乎还差了点什么...

**周清澜**：还是再细细研究看看吧...

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**周清澜**：〔动态值：LinYueCH〕既已将倚天剑寻回，本座心中积压的一些事情，也可以述说一二了。

### 补充文本字段（含状态表达式）

> 提示：GetInput()=='斩断倚天'

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 8 · 将倚天剑带去求助铸剑山庄欧谭林，破解其中秘密

原任务名：倚天秘闻  
原交互题：

将倚天剑带去求助铸剑山庄欧谭林，破解其中秘密

来源：`src/app/story/branch/lyg_wugong_tamoon2_8.lua`

### 当前阶段的其他 NPC 对白

**周清澜**：若真如猜测这般，那这剑中究竟会藏着些什么呢？

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · give_32109.lua · 段 1

条件：（状态条件：GetBranchStep('lyg_wugong_tamoon2')==8） 且 （给予物品 5951）

**条件成立**

**欧潭林**：倚天剑？

**旁白**：你告知了自己的来意，并说明希望对方能帮忙看看这倚天剑中是否藏有什么玄机...

**欧潭林**：这柄剑乃是罕见的紫金陨铁所打造，若是斩断实在是暴殄天物...

**欧潭林**：待在下花费些时日研究一番，若有了进展，一定立马通知〔称呼·102〕！

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 9

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 9 · 等待欧谭林找出倚天剑的秘密

原任务名：倚天秘闻  
原交互题：

等待欧谭林找出倚天剑的秘密
剩余时间：wait

来源：`src/app/story/branch/lyg_wugong_tamoon2_9.lua`

### 当前阶段的其他 NPC 对白

**欧潭林**：在下一旦有了消息便飞鸽传书给〔称呼·102〕！

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

事件：状态更新（原文可查）

> 提示：收到欧谭林的飞鸽传书

**来信**
{
  "json": "Message('回铸剑山庄找欧谭林')",
  "sender": "欧谭林",
  "title": "\n    女侠！\n    在下终于发现这柄剑中藏有什么秘密了！"
}

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 10

### 补充文本字段（含状态表达式）

> 提示：Message('回铸剑山庄找欧谭林')

> 提示：欧谭林

> 提示：
    女侠！
    在下终于发现这柄剑中藏有什么秘密了！

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 10 · 倚天秘闻

原任务名：倚天秘闻  
原交互题：倚天秘闻

回铸剑山庄找欧谭林

来源：`src/app/story/branch/lyg_wugong_tamoon2_10.lua`

### 剧情段 1

**欧潭林**：在下在庄中翻阅了数本古书典籍，又仔细研究了这柄剑的构造和材料，总算发现这柄剑中可能会藏有什么玄机了！

**旁白**：欧潭林看上去十分兴奋，见你到来，立马在你耳边滔滔不绝起来...

**欧潭林**：这柄宝剑可能是中空的！〔称呼·102〕所说的玄机，可能就是藏在剑中的什么宝物！

**欧潭林**：因此才有了什么“斩断倚天”的说法，不过若真的斩断，这柄宝剑就再也不能使用了！

**欧潭林**：这段日子以来，在下仔仔细细地研究了此剑的构造与材料，终于在剑柄处发现了一个细小的豁口，似乎可以通过插入某种钥匙来将剑柄分离！

**欧潭林**：既然此剑是贵派的至宝，那相信这钥匙定然也是贵派所有！

**欧潭林**：〔称呼·102〕不妨带回去交由贵派掌门处理吧！

事件：物品 5951 × 5

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 11

### 当前阶段的其他 NPC 对白

**欧潭林**：〔称呼·102〕，在下终于知道能将这柄宝剑斩断的办法了！

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 11 · 递交宝剑

原任务名：倚天迷踪  
原交互题：递交宝剑

将倚天剑回门派并将欧谭林的发现告知掌门

来源：`src/app/story/branch/lyg_wugong_tamoon2_11.lua`

### 剧情段 1

条件：状态条件：GetWeaponId(101)==5951

**条件成立**

> 提示：倚天剑还被你戴在身上呢！

→ 结束本次交互；后续需按条件再次触发

事件：事件指令 · selectItem

条件：状态条件：GetSelectItemId ()==0

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectItemId ()==5951

**条件成立**

**旁白**：你将剑交给掌门，并将欧谭林的发现完完整整地告诉了掌门...

**周清澜**：原来如此！

**周清澜**：本座自担任掌门以来，便一直不解历代传下来的一枚新月针有何作用，既不能用作武器亦不能当作饰物。

**周清澜**：原来，竟是开启倚天剑的钥匙么！

> 提示：掌门似恍然大悟

**旁白**：只见掌门不知从哪里掏出来一枚新月状的弯针，对准倚天剑柄处的小孔插了进去微微旋转...

**旁白**：只听见“咔嚓”一声...2

**旁白**：剑柄松动，里面果然是空心的！

**旁白**：只见掌门小心翼翼地摆弄着，从里面掏出了一张眼熟的羊皮纸...2

**周清澜**：果然！

> 提示：掌门声音因兴奋而微微颤抖

**周清澜**：这剑中藏着的正是我泠月镇派功法的下卷口诀！

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lyg_wugong_tamoon2 / 6

事件：状态更新（原文可查）

**条件不成立**

**周清澜**：本座要的是倚天剑，〔动态值：LinYueCH〕给我这个作甚？

> 提示：需要递交掌门倚天剑

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**周清澜**：如何？〔动态值：LinYueCH〕可有什么收获？

**欧潭林**：在下发现在此剑的剑柄处有一个细小的豁口，似乎可以通过插入某种钥匙来将剑柄分离！

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 12 · 查看被你弄断的倚天断剑有何玄机

原任务名：倚天迷踪  
原交互题：

查看被你弄断的倚天断剑有何玄机

来源：`src/app/story/branch/lyg_wugong_tamoon2_12.lua`

### 当前阶段的其他 NPC 对白

**蛇**：〔动态值：LinYueCH〕可是已将倚天断剑寻回来了？

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 13 · 将倚天断剑带回门派交给掌门

原任务名：倚天迷踪  
原交互题：

将倚天断剑带回门派交给掌门

来源：`src/app/story/branch/lyg_wugong_tamoon2_13.lua`

### 当前阶段的其他 NPC 对白

**蛇**：〔动态值：LinYueCH〕可是已将倚天断剑寻回来了？

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · give_31200.lua · 段 1

条件：（状态条件：GetBranchStep('lyg_wugong_tamoon2')==13） 且 （给予倚天断剑）

**条件成立**

**旁白**：掌门接过断剑，看上去十分生气...

**周清澜**：混账东西！这就是你带回来的宝剑？！

**周清澜**：剑身上有不少打斗的痕迹，是不是被你弄断的？！

**旁白**：掌门厉声呵斥，随即又疲倦地挥了挥手...

**周清澜**：罢了罢了，就算是断剑，也是我派曾经的神兵倚天...

**周清澜**：本座也只能再想办法寻找能人巧匠重铸此剑了...

事件：金钱 800；阅历 2000

■ Lua 内支线关闭（条件见原文）：lyg_wugong_tamoon2

> 提示：你被扣除了10000点贡献

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发


## 阶段 14 · 将倚天断剑带回门派交给掌门

原任务名：倚天迷踪  
原交互题：

将倚天断剑带回门派交给掌门

来源：`src/app/story/branch/lyg_wugong_tamoon2_14.lua`

### 当前阶段的其他 NPC 对白

**蛇**：〔动态值：LinYueCH〕可是已将倚天断剑寻回来了？

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · 31200_8.lua · 段 1

**周清澜**：〔动态值：LinYueCH〕找本座可是要打听何事？

**退出泠月** · 状态条件：GetP('in_MenPai') == 4

**周清澜**：〔动态值：LinYueCH〕可是想好要与我泠月宫恩断义绝了？
（退出后短期内将无法再次加入泠月且贡献将全部清零）

**确定离开**

条件：状态条件：(GetBranchStep('lyg_eq100_up')>=0 and GetBranchStep('lyg_eq100_up')<11) or GetBranchStep('lyg_eq100_up')>12 or (GetBranchStep('lingyue_wandaoshou')>=0 and GetBranchStep('lingyue_wandaoshou')~=7) or GetP('task_Type_lyg')>0 or GetBranchStep('lyg_NeiGongY')>=0 or GetBranchStep('lyg_wugong_tamoon')>=0 or GetBranchStep('lyg_wugong_tamoon2')>=0 or GetBranchStep('lingyue_jiayi')>=0 or GetBranchStep('lingyue_jiayi2')>=0 or GetBranchStep('lyg_wugong_bxj')>=0 or GetBranchStep('lingyue_mirror')>=0 or GetBranchStep('lyg_cloth_diewen')>=0 or GetBranchStep('lyg_yitian_100')>=0

**条件成立**

**周清澜**：〔动态值：LinYueCH〕身上还有本门相关的任务没有完成，先去处理了再来找本座谈离开的事情吧！

→ 结束本次交互；后续需按条件再次触发

**周清澜**：〔动态值：LinYueCH〕既然已经做好了决定，那便走罢，江湖之大，想来是缘尽于此了。

条件：状态条件：GetBranchStep('lyg_eq100_up')>0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetGlobal( 'world_teamA_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamB_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGlobal( 'world_teamC_LYG' ) == GetMyAcc()

**条件成立**

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你脱离泠月宫失败...

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：事件执行分支 · toSetGlobal

**原始执行分组 · toSetGlobal/imp_no**

> 提示：由于网络原因，你没有被记录在泠月叛教名册上...

**原始执行分组 · toSetGlobal/imp_yes**

> 提示：你已被记在泠月叛教名册上公告全派...

> 提示：你脱离了泠月宫

**开个玩笑**

**周清澜**：下次可不能随意开这种玩笑了！

→ 结束本次交互；后续需按条件再次触发
