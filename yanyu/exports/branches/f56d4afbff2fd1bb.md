# 清辉寒影镜

任务标识：`lingyue_mirror` · 门派  
归属状态：已确认触发地图  
触发地图：明月山  
图鉴／事件参考归档：明月山  
涉及地图：明月山

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：（主线达到 1804010 或之后） 且 （状态条件：GetP(6622) >= 1 and GetBranchStep('lingyue_mirror')==-2） 且 （位于lingyue（1,21）附近）；Lua 语句内调用：BranchOpen('lingyue_mirror')（还需满足原代码条件）；来源 `src/app/story/event/general_diaoyu.lua/1/56/2/3/2/imp_yes/4`

## 游戏图鉴原文（含剧情剧透）

某日于神水池钓鱼后得一枚破旧的铜镜，前往铸剑山庄求助，消耗材料修复后，获得「清辉寒影镜」。


## 阶段 0 · 破旧铜镜

原任务名：破旧铜镜  
原交互题：破旧铜镜

将神水池的破旧铜镜交给慕晚烟

来源：`src/app/story/branch/lingyue_mirror_0.lua`

### 剧情段 1

**旁白**：你想起自己包中存着的那面来历不明的铜镜，掏出来递了过去...2

**慕晚烟**：咦，这镜子...莫不是我丢失的那块？...

**慕晚烟**：老身原本以为再也见不到这枚铜镜了，想不到你竟将它找回来了！

**慕晚烟**：哈哈哈，你这小辈，还当真是与我有缘！

**慕晚烟**：既然此镜已在神水池里呆了多年，又被你寻得，也算是冥冥中的天意，我便不讨要回去了。

**慕晚烟**：来，准备份笔墨，我给这镜子提个字，你再去想办法修理一番，想来便能用了。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lingyue_mirror / 1

### 当前阶段的其他 NPC 对白

**慕晚烟**：〔称呼·103〕是来此地陪老身解闷的么？

### 关联交互 · give_31200.lua · 段 1

条件：（状态条件：GetBranchStep('lingyue_mirror')==0） 且 （给予破旧的铜镜）

**条件成立**

事件：退回交付物品

**周清澜**：咦，这枚铜镜？〔动态值：LinYueCH〕是从何处得来的？

**神水池**

**周清澜**：本座看着似是有些眼熟，不过门派中向来有诸多弟子有贴身携带镜子的习惯，大概是谁不小心掉在神水池了。

**周清澜**：〔动态值：LinYueCH〕就先自己收着吧，兴许哪天就遇到丢了此物之人了。

> 提示：掌门将铜镜还给了你...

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


## 阶段 1 · 送上笔墨

原任务名：破旧铜镜  
原交互题：送上笔墨

准备一份文房四宝给慕晚烟前辈

来源：`src/app/story/branch/lingyue_mirror_1.lua`

### 剧情段 1

条件：状态条件：GetP(2110)>=1

**条件成立**

**旁白**：你将一份文房四宝和破旧的铜镜交给了对方...

**慕晚烟**：好，那老朽就为你提上几个字吧。

**慕晚烟**：铸剑山庄的欧老先生当年与老朽关系不错，相信铸剑山庄的小辈见这题字了，也是会给上几分薄面的。

**旁白**：只见晚烟前辈大笔一挥，便以遒劲之力在铜镜的背面题下了「清辉寒影」四个大字。

**慕晚烟**：好了，拿去吧。修好以后，希望它也能给你派上点用场。

> 提示：慕晚烟将铜镜递给了你

事件：文房四宝 × -1

→ Lua 内支线跳转（条件见原文）：lingyue_mirror / 2

**条件不成立**

**慕晚烟**：老身需要的是一份文房四宝，〔称呼·103〕你身上似乎并没有啊。

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**慕晚烟**：来，准备份笔墨，老身给这镜子提个字，你再去修理一番，想来便能用了。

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


## 阶段 2 · 修复铜镜

原任务名：破旧铜镜  
原交互题：修复铜镜

将破损的铜镜带去铸剑山庄修复

来源：`src/app/story/branch/lingyue_mirror_2.lua`

### 剧情段 1

**旁白**：你向欧潭林叽里呱啦地说明了自己的来意...

**欧潭林**：这面铜镜...是慕老前辈曾经用过之物？

**欧潭林**：清辉寒影...确实是前辈的字迹...这材质虽旧，看着确实不凡。

**旁白**：欧潭林接过铜镜，翻来覆去仔细检查了好一会儿，才开口道

**欧潭林**：此镜沉于水中多年，外表早已锈蚀殆尽，要完全修理好，恐怕有不小的难度。

**欧潭林**：不说别的，光是要耗费的材料，都可以用来重新打造一把装备了！

**所需材料**

**欧潭林**：据在下估算，若要修好此镜，至少需要紫金180，雪银100，冰蚕丝10，月光石3，寒丝玉竹1才够。

**欧潭林**：〔称呼·102〕若是打定了主意要将此镜复原，那便去将这些材料都找来吧。

**欧潭林**：若是不愿耗费这份心力，那就将这枚铜镜卖给在下吧，在下以四十两纹银的价格收了！

**修复铜镜**

**欧潭林**：〔称呼·102〕决定好要修复此镜了么，那在下就在庄内等着您去将材料找来了。

事件：破旧的铜镜 × -1

→ Lua 内支线跳转（条件见原文）：lingyue_mirror / 3

**卖出铜镜**

**欧潭林**：好，这里是四十两白银，就交给〔称呼·102〕了！

> 提示：你将铜镜卖掉了

事件：金钱 40000；破旧的铜镜 × -1

### 当前阶段的其他 NPC 对白

**慕晚烟**：拿去吧，再去找铸剑山庄修理一番这铜镜，想来便能用了。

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


## 阶段 3 · 递交材料

原任务名：破旧铜镜  
原交互题：递交材料

搜集材料修复铜镜
紫金:〔动态值：3025〕/180
雪银:〔动态值：3024〕/100
月光石:〔动态值：2004〕/3
冰蚕丝:〔动态值：2006〕/10
寒丝玉竹:〔动态值：2022〕/1

来源：`src/app/story/branch/lingyue_mirror_3.lua`

### 剧情段 1

条件：状态条件：GetP(3025)>=180 and GetP(3024)>=100 and GetP(2006)>=10 and GetP(2004)>=3 and GetP(2022)>=1

**条件成立**

**旁白**：你将材料尽数交给了欧潭林...

**欧潭林**：好，〔称呼·102〕带来的这些材料应该是够了，只需稍等一些时日，在下就能将这铜镜给修好了。

> 提示：欧潭林开始忙碌起来...

事件：紫金 × -180；雪银 × -100；冰蚕丝 × -10；月光石 × -3；寒丝玉竹 × -1

→ Lua 内支线跳转（条件见原文）：lingyue_mirror / 4

**条件不成立**

**欧潭林**：〔称呼·102〕还没有将材料收集齐呢！

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**慕晚烟**：拿去吧，再去找铸剑山庄修理一番这铜镜，想来便能用了。

**欧潭林**：〔称呼·102〕只需要将材料带来，在下就有把握能帮您修理好！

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


## 阶段 4 · 等待欧潭林将破旧的铜镜修复好

原任务名：修复铜镜  
原交互题：

等待欧潭林将破旧的铜镜修复好
剩余时间：wait

来源：`src/app/story/branch/lingyue_mirror_4.lua`

### 当前阶段的其他 NPC 对白

**欧潭林**：〔称呼·102〕只需稍等一些时日，在下便能帮您将这面镜子修好了！

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

> 提示：收到欧潭林的飞鸽传书

**来信**
{
  "json": "Message('去铸剑山庄找欧潭林')",
  "sender": "欧潭林",
  "title": "女侠，您的铜镜已经修好，可来山庄取走。"
}

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：lingyue_mirror / 5

### 补充文本字段（含状态表达式）

> 提示：Message('去铸剑山庄找欧潭林')

> 提示：欧潭林

> 提示：女侠，您的铜镜已经修好，可来山庄取走。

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


## 阶段 5 · 取回铜镜

原任务名：修复铜镜  
原交互题：取回铜镜

铜镜已经修好，前往铸剑山庄取回

来源：`src/app/story/branch/lingyue_mirror_5.lua`

### 剧情段 1

**欧潭林**：这镜子，可以说是在下修得最久的一件宝物了。

**欧潭林**：既要尽可能地将原本细节还原，又要保证它在战斗中威力的发挥，可是费了在下不少心思。

**欧潭林**：想来当初前辈也是找了江湖上的巧匠才打制出来的这面兵器，〔称呼·102〕收好了！也莫要辜负了它的宝贵啊！

事件：物品 5965 × 5

### 当前阶段的其他 NPC 对白

**欧潭林**：〔称呼·102〕您的铜镜已经修复好了！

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
