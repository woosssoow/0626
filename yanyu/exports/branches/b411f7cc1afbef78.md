# 断刀诀Ⅱ

任务标识：`swz_LiRuoHai2` · 伙伴  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：双王镇  
涉及地图：双王镇

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：（条件 22（详见原文）） 且 （给予烧刀子）；来源 `src/app/story/event/give_10013.lua/1/3/2/imp_yes/22`

## 游戏图鉴原文（含剧情剧透）

在双王镇停留时，厉若海望着残垣断壁，似有所感，约你子时带上烧刀子共饮。几轮烈酒入喉后，他终于敞开心扉，道出这片废墟为昔日断刀门遗址。三个月前，一场大火将这里付之一炬，只有厉若海侥幸活了下来。当日，他正好奉二当家薛文浩之命，携密信奔赴毓秀山庄贺庄主处，却不想回来后家破人亡。他发誓找出真凶，但没有丝毫进展。

你们决定从密信入手，发现信中提及的“断刀密室”似是关键。返回双王镇后，你们循暗道深入，终在密室角落发现一具寸寸碎裂、几近化尘的白骨——正是厉若海义父、断刀门门主厉景天的尸体。

你们共同为厉景天收敛骸骨，使其得以安息。而在整理遗骸时，一枚断刀诀残页从白骨间滑落。经厉若海学习后，觉醒了断刀诀Ⅱ的天赋。



## 阶段 0 · xxx

原任务名：若海往故  
原交互题：xxx

待子时过后，再次前往废墟找厉若海

来源：`src/app/story/branch/swz_LiRuoHai2_0.lua`

### 剧情段 1

■ 关闭支线（原指令 branchClose）：swz_LiRuoHai

**旁白**：厉若海正站在废墟中间，见到你过来了，他将头转了过来...

**厉若海**：自忘忧村认识以来，〔动态值：101〕对若海有几分的认识？

**不甚熟悉**

**厉若海**：若海天性孤僻，那便是性格使然，不怪你如此。

**旁白**：厉若海沉默了一会儿...1

**熟悉至极** · 状态条件：GetP('play_LiuShanMen')==1

**旁白**：你心中想到这关系何止是熟悉呐，简直跨越时空了，想当初在玩六扇门一的时候你们就穿一条裤裆的。

**旁白**：不过厉若海显然有些摸不着头脑为何你会这么说。

**厉若海**：不论若海看来有多冰冷，心也是肉长的，〔动态值：101〕总该能明白这个道理。

**厉若海**：有一件事埋在若海心底已久，本以为不会再向任何人提起了。

**厉若海**：直到三天前又回到了此处的一瞬间，若海再也..强撑不下去了..

### 剧情段 2

**厉若海**：事情究竟怎样，如今便一一告诉你罢。

**废墟**

**厉若海**：山顶上的废墟，原是断刀门所在。

**厉若海**：三个月前，一场大火将这里付之一炬，只有厉若海侥幸活了下来。

事件：状态更新（原文可查）

→ 转到本脚本第 2 段

**断刀门** · 状态条件：GetP('a', 'temp')==1

→ 转到本脚本第 3 段

**大火** · 状态条件：GetP('a', 'temp')==1

**厉若海**：当日，厉若海奉断刀门二当家薛文浩之命，要将一封密信送往毓秀山庄贺庄主手中。

**厉若海**：返回之时，门内已燃起通天巨火，门内之人都倒在了血泊与火海中。

事件：状态更新（原文可查）

→ 转到本脚本第 2 段

**密信** · 状态条件：GetP('b', 'temp')==1

**厉若海**：信内说了什么，厉若海不得而知，只看到扉页上确是义父的笔迹。

**厉若海**：薛文浩说信中记载了甚为紧要之事，要厉若海一路快马加鞭，不得耽误。

事件：状态更新（原文可查）

→ 转到本脚本第 2 段

**不听了** · 状态条件：GetP('c', 'temp')==1

**厉若海**：一切的经过就是这样。

**厉若海**：厉若海发誓找出真凶，但却没有丝毫进展。

→ 转到本脚本第 4 段

### 剧情段 3

**厉若海**：断刀门虽不甚大，却也有六、七十年的历史，内门流传的至宝乃是一路唤作“断刀刀法”武学秘籍。

**门主**

**厉若海**：门主厉景天，也是厉若海的义父。

**厉若海**：义父他为人仗义，虽在刀法上的成就不高，但在门内极有威望，厉若海发誓要找出真凶，为义父报仇。

→ 转到本脚本第 3 段

**厉若海**

**厉若海**：若海自幼失亲，一人流离江湖，幸得义父收留，才得存活。

**厉若海**：若海跟了义父姓，于断刀门出生入死，想来这些，也难报答这份恩情。

→ 转到本脚本第 3 段

**薛文浩**

**厉若海**：薛文浩武功高强，经过几番波折，与义父结缘。义父赏识他，让他做了断刀门的二门主。

**厉若海**：说不上为什么，厉若海总觉得无法信任他，与他在门内也少有交集。

→ 转到本脚本第 3 段

**断刀诀**

**厉若海**：断刀诀并非刀法，而是一部教人如何使刀的法门。

**厉若海**：只有断刀门的历任门主，才有资格修炼。

→ 转到本脚本第 3 段

**返回**

→ 转到本脚本第 2 段

### 剧情段 4

**厉若海**：此次故地重游，想必也是天意。〔动态值：101〕是否愿意助若海一起调查这起灭门惨案，以慰我义父在天之灵！

**愿意**

**旁白**：厉若海脸上露出了少有的微笑...

**厉若海**：如此便好，以你我之力定可以将事情调查清楚，替我义父报仇。

→ 进入支线阶段：swz_LiRuoHai2 / 1

**拒绝**

**旁白**：拒接请求将无法再接取厉若海相关任务，确定要拒绝吗？

**确定拒绝**

**厉若海**：既然如此，若海也不强求。

**返回**

→ 转到本脚本第 4 段

### 关联交互 · home_horse01.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name01')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id01'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_horse02.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name02')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id02'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id02'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_putuan.lua · 段 1

**角色 {'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 0", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：#a10000#sta_GetPStr('home_guaiji_zt')#。", '3': 1}}}}}（待确认）**：{'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 1", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：sta_GetPStr('home_guaiji_zt')。sta_GetPStr('des_home_jingmo_time')。", '3': 1}}}}}

**静默修炼** · 状态条件：IsMaster()== 1

条件：状态条件：GetP('home_putuan_jingmo')== 1

**条件成立**

**旁白**：sta_GetPStr('home_guaiji_zt')...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('home_guaiji_day')== 1

**条件成立**

> 提示：已无力再助其他伙伴进行静默修炼

→ 结束本次交互；后续需按条件再次触发

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId()) < 80

**条件成立**

> 提示：此人受了内伤，无法安定心神

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()== 10026

**条件成立**

**旁白**：姜逸尘下意识的歪头，努力想分辨你想表达的意思，你怔住随即苦笑，小姜似乎一直处于静默状态中。

> 提示：姜逸尘不适合静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**旁白**：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕同你对视一眼，稍微舒展筋骨，坐于此蒲团之上。

**旁白**：你双手运劲，将真气鼓入双掌之中，缓缓推入〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕身体内，助其修炼...1

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕气沉丹田，随即出手如电，练起功来...

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕在此静默修炼...

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 30320_1.lua · 段 6

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 6 段

事件：状态更新（原文可查）

条件：状态条件：GetP('rate_BiaoChe')==1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到南阳渡张家的张玄清手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往南阳渡布庄的陈三娘手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往嵩山少林的玄慈方丈手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往落霞镇天刀门的谢毅手上，一路多加小心。

**原始分组 10004**

**万青山**：好的，正好这里有辆镖车要送往泰山脚下泰安镇上的林有雄手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==2

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到姑苏紫金庵的慧因师太手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往太乙山上的程灵素道长手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往双王镇上铃音阁的徐婉儿手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==3

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到敦煌牧月酒馆的掌柜手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往杭州楼外楼的余掌柜手上，一路多加小心。

**原始分组 10002**

**万青山**：那好吧，正好这里有辆镖车要送往衡山派的莫无极手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往凤鸣集武馆的叶琦蔷手上，一路多加小心。

**原始分组 10004**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泉州郑家的郑文德手上，一路多加小心。

**原始分组 10005**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泠月宫的赵月芙手上，一路多加小心。

**原始分组 10006**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往成都八卦门的董三川手上，一路多加小心。

**原始分组 10007**

事件：状态更新（原文可查）

**万青山**：那好吧，正好这里有辆镖车要送往龙泉镇铸剑山庄的欧谭林手上，还请阁下一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 0

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 40015_1.lua · 段 99

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

**陆飞**：好的，这趟活计记得低调行事，一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 2

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段


## 阶段 1 · xxx

原任务名：断刀之殇  
原交互题：xxx

与厉若海商量从何处着手调查灭门惨案

来源：`src/app/story/branch/swz_LiRuoHai2_1.lua`

### 剧情段 1

**厉若海**：〔动态值：101〕认为，此事我们该从何处下手？

**卜卦演算**

**厉若海**：通过算卦找出真凶？

**厉若海**：哼，未免太儿戏了。

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

**通报官府**

**厉若海**：指望那些唯利是图的狗官？

**厉若海**：你不要再开玩笑了。

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

**守株待兔**

**厉若海**：眼下，凶手是谁尚未可知。

**厉若海**：守什么株？又待什么兔？

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

**调查密信** · 状态条件：GetP('a', 'temp')==1 and GetP('b', 'temp')==1 and GetP('c', 'temp')==1

**厉若海**：密信？

**厉若海**：灭门惨案确是发生在送信期间...我竟遗忘了这一层干系！

条件：（状态条件：GetServerP ('limit_atask_story')==0 and GetMainTaskID()>=2004060） 或 （状态条件：GetServerP ('limit_atask_story')>0 and GetMainTaskID()==9999999 and GetP('gt_task_num')>=2004060） 或 （状态条件：GetServerP ('limit_atask_story')>0 and GetMainTaskID()<9999999 and GetMainTaskID()>=2004060）

**条件成立**

**厉若海**：离开忘忧村之时，那贺庄主曾经交给我一封信，说其中藏着秘密。

**厉若海**：我研读许久，却始终不得其解，〔称呼·102〕愿意帮我看看吗？

事件：密信 × 1

> 提示：厉若海交给你一封信

事件：人物离开

条件：状态条件：GetP('10013_leave') == 1

**条件成立**

事件：状态更新（原文可查）

> 提示：厉若海重新回到了队伍中

→ 进入支线阶段：swz_LiRuoHai2 / 3

→ 结束本次交互；后续需按条件再次触发

**厉若海**：既然信是送给毓秀山庄贺庄主的，那么我们就赶紧启程前往毓秀山庄，向贺庄主一问便知！

事件：人物离开

条件：状态条件：GetP('10013_leave') == 1

**条件成立**

事件：状态更新（原文可查）

> 提示：厉若海重新回到了队伍中

→ 进入支线阶段：swz_LiRuoHai2 / 2

### 当前阶段的其他 NPC 对白

**厉若海**：...（沉默）

### 关联交互 · home_horse01.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name01')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id01'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_horse02.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name02')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id02'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id02'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_putuan.lua · 段 1

**角色 {'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 0", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：#a10000#sta_GetPStr('home_guaiji_zt')#。", '3': 1}}}}}（待确认）**：{'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 1", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：sta_GetPStr('home_guaiji_zt')。sta_GetPStr('des_home_jingmo_time')。", '3': 1}}}}}

**静默修炼** · 状态条件：IsMaster()== 1

条件：状态条件：GetP('home_putuan_jingmo')== 1

**条件成立**

**旁白**：sta_GetPStr('home_guaiji_zt')...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('home_guaiji_day')== 1

**条件成立**

> 提示：已无力再助其他伙伴进行静默修炼

→ 结束本次交互；后续需按条件再次触发

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId()) < 80

**条件成立**

> 提示：此人受了内伤，无法安定心神

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()== 10026

**条件成立**

**旁白**：姜逸尘下意识的歪头，努力想分辨你想表达的意思，你怔住随即苦笑，小姜似乎一直处于静默状态中。

> 提示：姜逸尘不适合静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**旁白**：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕同你对视一眼，稍微舒展筋骨，坐于此蒲团之上。

**旁白**：你双手运劲，将真气鼓入双掌之中，缓缓推入〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕身体内，助其修炼...1

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕气沉丹田，随即出手如电，练起功来...

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕在此静默修炼...

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 30320_1.lua · 段 6

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 6 段

事件：状态更新（原文可查）

条件：状态条件：GetP('rate_BiaoChe')==1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到南阳渡张家的张玄清手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往南阳渡布庄的陈三娘手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往嵩山少林的玄慈方丈手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往落霞镇天刀门的谢毅手上，一路多加小心。

**原始分组 10004**

**万青山**：好的，正好这里有辆镖车要送往泰山脚下泰安镇上的林有雄手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==2

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到姑苏紫金庵的慧因师太手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往太乙山上的程灵素道长手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往双王镇上铃音阁的徐婉儿手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==3

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到敦煌牧月酒馆的掌柜手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往杭州楼外楼的余掌柜手上，一路多加小心。

**原始分组 10002**

**万青山**：那好吧，正好这里有辆镖车要送往衡山派的莫无极手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往凤鸣集武馆的叶琦蔷手上，一路多加小心。

**原始分组 10004**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泉州郑家的郑文德手上，一路多加小心。

**原始分组 10005**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泠月宫的赵月芙手上，一路多加小心。

**原始分组 10006**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往成都八卦门的董三川手上，一路多加小心。

**原始分组 10007**

事件：状态更新（原文可查）

**万青山**：那好吧，正好这里有辆镖车要送往龙泉镇铸剑山庄的欧谭林手上，还请阁下一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 0

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 40015_1.lua · 段 99

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

**陆飞**：好的，这趟活计记得低调行事，一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 2

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段


## 阶段 2 · 密信

原任务名：断刀之殇  
原交互题：密信

前往忘忧村向贺庄主打听密信之事

来源：`src/app/story/branch/swz_LiRuoHai2_2.lua`

### 剧情段 1

条件：条件 5（详见原文）

**条件不成立**

**旁白**：厉若海如今都不在队伍当中，还是等他归队之后再来询问比较好。

→ 结束本次交互；后续需按条件再次触发

**旁白**：厉若海将事情的前因后果简单向贺庄主讲述了一遍...1

**贺庄主**：贺某跟断刀厉门主有几分交情，当初万万想不到会发生此事，这才将若海收留在府上，直至遇到了〔称呼·102〕。

**贺庄主**：从你们推断而来，想来这封信确是解开谜团的关键所在。

**贺庄主**：贺某这就让丫鬟去将这封信给拿来。

事件：事件指令 · fadeOut

事件：事件指令 · text

事件：事件指令 · fadeIn

**贺庄主**：书信已经找到了。

### 剧情段 2

**贺庄主**：你们过来看看，这其中可有什么蹊跷？

**看信**

**旁白**：你拿出信笺仔细观看着其中的字句。

**角色 {'1': 'img', '2': {'d': False, 'mode': 2, 'name': 'pic_letter_Li1', 't': 0, 'x': 0, 'y': 0, 'z': 1}}（待确认）**：{'1': 'img', '2': {'d': False, 'mode': 2, 'name': 'pic_letter_Li1_a1', 't': 0, 'x': 80, 'y': 182, 'z': 2}}

**def**

事件：交互反馈

**厉若海**：这...

**厉若海**：若海愚钝，看不出甚么端倪。

**贺庄主**：信中书写的，不过是寻常的问候罢了，有甚么必要快马加鞭，夤夜送来呢？

**厉若海**：啊！贺伯伯所言甚是！可若海看来看去，这都只是一封普通的信而已呐！

**厉若海**：〔称呼·102〕，要不你来看一下这封信有何玄机吧！

> 提示：厉若海给了你一封密信

事件：密信 × 1

→ 进入支线阶段：swz_LiRuoHai2 / 3

### 补充文本字段（含状态表达式）

> 提示：一炷香过后...

### 关联交互 · home_horse01.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name01')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id01'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_horse02.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name02')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id02'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id02'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_putuan.lua · 段 1

**角色 {'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 0", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：#a10000#sta_GetPStr('home_guaiji_zt')#。", '3': 1}}}}}（待确认）**：{'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 1", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：sta_GetPStr('home_guaiji_zt')。sta_GetPStr('des_home_jingmo_time')。", '3': 1}}}}}

**静默修炼** · 状态条件：IsMaster()== 1

条件：状态条件：GetP('home_putuan_jingmo')== 1

**条件成立**

**旁白**：sta_GetPStr('home_guaiji_zt')...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('home_guaiji_day')== 1

**条件成立**

> 提示：已无力再助其他伙伴进行静默修炼

→ 结束本次交互；后续需按条件再次触发

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId()) < 80

**条件成立**

> 提示：此人受了内伤，无法安定心神

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()== 10026

**条件成立**

**旁白**：姜逸尘下意识的歪头，努力想分辨你想表达的意思，你怔住随即苦笑，小姜似乎一直处于静默状态中。

> 提示：姜逸尘不适合静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**旁白**：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕同你对视一眼，稍微舒展筋骨，坐于此蒲团之上。

**旁白**：你双手运劲，将真气鼓入双掌之中，缓缓推入〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕身体内，助其修炼...1

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕气沉丹田，随即出手如电，练起功来...

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕在此静默修炼...

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 30320_1.lua · 段 6

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 6 段

事件：状态更新（原文可查）

条件：状态条件：GetP('rate_BiaoChe')==1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到南阳渡张家的张玄清手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往南阳渡布庄的陈三娘手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往嵩山少林的玄慈方丈手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往落霞镇天刀门的谢毅手上，一路多加小心。

**原始分组 10004**

**万青山**：好的，正好这里有辆镖车要送往泰山脚下泰安镇上的林有雄手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==2

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到姑苏紫金庵的慧因师太手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往太乙山上的程灵素道长手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往双王镇上铃音阁的徐婉儿手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==3

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到敦煌牧月酒馆的掌柜手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往杭州楼外楼的余掌柜手上，一路多加小心。

**原始分组 10002**

**万青山**：那好吧，正好这里有辆镖车要送往衡山派的莫无极手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往凤鸣集武馆的叶琦蔷手上，一路多加小心。

**原始分组 10004**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泉州郑家的郑文德手上，一路多加小心。

**原始分组 10005**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泠月宫的赵月芙手上，一路多加小心。

**原始分组 10006**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往成都八卦门的董三川手上，一路多加小心。

**原始分组 10007**

事件：状态更新（原文可查）

**万青山**：那好吧，正好这里有辆镖车要送往龙泉镇铸剑山庄的欧谭林手上，还请阁下一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 0

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 40015_1.lua · 段 99

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

**陆飞**：好的，这趟活计记得低调行事，一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 2

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段


## 阶段 3 · 仔细阅读下厉若海交给你的密信，找出其中的玄机

原任务名：断刀之殇  
原交互题：

仔细阅读下厉若海交给你的密信，找出其中的玄机

来源：`src/app/story/branch/swz_LiRuoHai2_3.lua`

### 当前阶段的其他 NPC 对白

**贺庄主**：〔称呼·102〕仔细看一下那封信，没准你能够找到个中玄机。

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

→ 进入支线阶段：swz_LiRuoHai2 / 4

### 关联交互 · home_horse01.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name01')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id01'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_horse02.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name02')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id02'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id02'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_putuan.lua · 段 1

**角色 {'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 0", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：#a10000#sta_GetPStr('home_guaiji_zt')#。", '3': 1}}}}}（待确认）**：{'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 1", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：sta_GetPStr('home_guaiji_zt')。sta_GetPStr('des_home_jingmo_time')。", '3': 1}}}}}

**静默修炼** · 状态条件：IsMaster()== 1

条件：状态条件：GetP('home_putuan_jingmo')== 1

**条件成立**

**旁白**：sta_GetPStr('home_guaiji_zt')...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('home_guaiji_day')== 1

**条件成立**

> 提示：已无力再助其他伙伴进行静默修炼

→ 结束本次交互；后续需按条件再次触发

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId()) < 80

**条件成立**

> 提示：此人受了内伤，无法安定心神

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()== 10026

**条件成立**

**旁白**：姜逸尘下意识的歪头，努力想分辨你想表达的意思，你怔住随即苦笑，小姜似乎一直处于静默状态中。

> 提示：姜逸尘不适合静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**旁白**：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕同你对视一眼，稍微舒展筋骨，坐于此蒲团之上。

**旁白**：你双手运劲，将真气鼓入双掌之中，缓缓推入〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕身体内，助其修炼...1

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕气沉丹田，随即出手如电，练起功来...

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕在此静默修炼...

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 30320_1.lua · 段 6

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 6 段

事件：状态更新（原文可查）

条件：状态条件：GetP('rate_BiaoChe')==1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到南阳渡张家的张玄清手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往南阳渡布庄的陈三娘手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往嵩山少林的玄慈方丈手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往落霞镇天刀门的谢毅手上，一路多加小心。

**原始分组 10004**

**万青山**：好的，正好这里有辆镖车要送往泰山脚下泰安镇上的林有雄手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==2

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到姑苏紫金庵的慧因师太手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往太乙山上的程灵素道长手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往双王镇上铃音阁的徐婉儿手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==3

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到敦煌牧月酒馆的掌柜手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往杭州楼外楼的余掌柜手上，一路多加小心。

**原始分组 10002**

**万青山**：那好吧，正好这里有辆镖车要送往衡山派的莫无极手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往凤鸣集武馆的叶琦蔷手上，一路多加小心。

**原始分组 10004**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泉州郑家的郑文德手上，一路多加小心。

**原始分组 10005**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泠月宫的赵月芙手上，一路多加小心。

**原始分组 10006**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往成都八卦门的董三川手上，一路多加小心。

**原始分组 10007**

事件：状态更新（原文可查）

**万青山**：那好吧，正好这里有辆镖车要送往龙泉镇铸剑山庄的欧谭林手上，还请阁下一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 0

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 40015_1.lua · 段 99

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

**陆飞**：好的，这趟活计记得低调行事，一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 2

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段


## 阶段 4 · 返回断刀门废墟，找出书信中所提的密室

原任务名：断刀之殇  
原交互题：

返回断刀门废墟，找出书信中所提的密室

来源：`src/app/story/branch/swz_LiRuoHai2_4.lua`

### 当前阶段的其他 NPC 对白

**贺庄主**：〔称呼·102〕心思缜密，看来这处“密室”正是解开一些的关键所在。

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

→ 进入支线阶段：swz_LiRuoHai2 / 5

### 关联交互 · home_horse01.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name01')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id01'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_horse02.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name02')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id02'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id02'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_putuan.lua · 段 1

**角色 {'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 0", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：#a10000#sta_GetPStr('home_guaiji_zt')#。", '3': 1}}}}}（待确认）**：{'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 1", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：sta_GetPStr('home_guaiji_zt')。sta_GetPStr('des_home_jingmo_time')。", '3': 1}}}}}

**静默修炼** · 状态条件：IsMaster()== 1

条件：状态条件：GetP('home_putuan_jingmo')== 1

**条件成立**

**旁白**：sta_GetPStr('home_guaiji_zt')...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('home_guaiji_day')== 1

**条件成立**

> 提示：已无力再助其他伙伴进行静默修炼

→ 结束本次交互；后续需按条件再次触发

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId()) < 80

**条件成立**

> 提示：此人受了内伤，无法安定心神

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()== 10026

**条件成立**

**旁白**：姜逸尘下意识的歪头，努力想分辨你想表达的意思，你怔住随即苦笑，小姜似乎一直处于静默状态中。

> 提示：姜逸尘不适合静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**旁白**：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕同你对视一眼，稍微舒展筋骨，坐于此蒲团之上。

**旁白**：你双手运劲，将真气鼓入双掌之中，缓缓推入〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕身体内，助其修炼...1

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕气沉丹田，随即出手如电，练起功来...

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕在此静默修炼...

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · search_event_swz.lua · 段 1

条件：（位于swz（1,15）附近） 且 （状态条件：GetBranchStep('swz_LiRuoHai2') == 4）

**条件成立**

**旁白**：你被嵌在墙上的一块凸起的石头吸引了注意，仔细观察了一番，发现它竟然是固定在墙上的。

**旁白**：你尝试着转了一下...1

**旁白**：突然，只听得几声响动，房间角落的地板处竟然裂开了一个入口，你竟然发现了一个暗道。

→ 进入支线阶段：swz_LiRuoHai2 / 5

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 30320_1.lua · 段 6

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 6 段

事件：状态更新（原文可查）

条件：状态条件：GetP('rate_BiaoChe')==1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到南阳渡张家的张玄清手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往南阳渡布庄的陈三娘手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往嵩山少林的玄慈方丈手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往落霞镇天刀门的谢毅手上，一路多加小心。

**原始分组 10004**

**万青山**：好的，正好这里有辆镖车要送往泰山脚下泰安镇上的林有雄手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==2

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到姑苏紫金庵的慧因师太手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往太乙山上的程灵素道长手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往双王镇上铃音阁的徐婉儿手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==3

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到敦煌牧月酒馆的掌柜手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往杭州楼外楼的余掌柜手上，一路多加小心。

**原始分组 10002**

**万青山**：那好吧，正好这里有辆镖车要送往衡山派的莫无极手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往凤鸣集武馆的叶琦蔷手上，一路多加小心。

**原始分组 10004**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泉州郑家的郑文德手上，一路多加小心。

**原始分组 10005**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泠月宫的赵月芙手上，一路多加小心。

**原始分组 10006**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往成都八卦门的董三川手上，一路多加小心。

**原始分组 10007**

事件：状态更新（原文可查）

**万青山**：那好吧，正好这里有辆镖车要送往龙泉镇铸剑山庄的欧谭林手上，还请阁下一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 0

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 40015_1.lua · 段 99

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

**陆飞**：好的，这趟活计记得低调行事，一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 2

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段


## 阶段 5 · 进入断刀门大殿的暗道一探究竟

原任务名：断刀之殇  
原交互题：

进入断刀门大殿的暗道一探究竟

来源：`src/app/story/branch/swz_LiRuoHai2_5.lua`

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

→ 进入支线阶段：swz_LiRuoHai2 / 6

### 关联交互 · home_horse01.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name01')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id01'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_horse02.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name02')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id02'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id02'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_putuan.lua · 段 1

**角色 {'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 0", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：#a10000#sta_GetPStr('home_guaiji_zt')#。", '3': 1}}}}}（待确认）**：{'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 1", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：sta_GetPStr('home_guaiji_zt')。sta_GetPStr('des_home_jingmo_time')。", '3': 1}}}}}

**静默修炼** · 状态条件：IsMaster()== 1

条件：状态条件：GetP('home_putuan_jingmo')== 1

**条件成立**

**旁白**：sta_GetPStr('home_guaiji_zt')...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('home_guaiji_day')== 1

**条件成立**

> 提示：已无力再助其他伙伴进行静默修炼

→ 结束本次交互；后续需按条件再次触发

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId()) < 80

**条件成立**

> 提示：此人受了内伤，无法安定心神

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()== 10026

**条件成立**

**旁白**：姜逸尘下意识的歪头，努力想分辨你想表达的意思，你怔住随即苦笑，小姜似乎一直处于静默状态中。

> 提示：姜逸尘不适合静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**旁白**：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕同你对视一眼，稍微舒展筋骨，坐于此蒲团之上。

**旁白**：你双手运劲，将真气鼓入双掌之中，缓缓推入〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕身体内，助其修炼...1

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕气沉丹田，随即出手如电，练起功来...

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕在此静默修炼...

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 30320_1.lua · 段 6

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 6 段

事件：状态更新（原文可查）

条件：状态条件：GetP('rate_BiaoChe')==1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到南阳渡张家的张玄清手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往南阳渡布庄的陈三娘手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往嵩山少林的玄慈方丈手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往落霞镇天刀门的谢毅手上，一路多加小心。

**原始分组 10004**

**万青山**：好的，正好这里有辆镖车要送往泰山脚下泰安镇上的林有雄手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==2

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到姑苏紫金庵的慧因师太手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往太乙山上的程灵素道长手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往双王镇上铃音阁的徐婉儿手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==3

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到敦煌牧月酒馆的掌柜手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往杭州楼外楼的余掌柜手上，一路多加小心。

**原始分组 10002**

**万青山**：那好吧，正好这里有辆镖车要送往衡山派的莫无极手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往凤鸣集武馆的叶琦蔷手上，一路多加小心。

**原始分组 10004**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泉州郑家的郑文德手上，一路多加小心。

**原始分组 10005**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泠月宫的赵月芙手上，一路多加小心。

**原始分组 10006**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往成都八卦门的董三川手上，一路多加小心。

**原始分组 10007**

事件：状态更新（原文可查）

**万青山**：那好吧，正好这里有辆镖车要送往龙泉镇铸剑山庄的欧谭林手上，还请阁下一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 0

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 40015_1.lua · 段 99

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

**陆飞**：好的，这趟活计记得低调行事，一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 2

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段


## 阶段 6 · 在断刀门遗址外找块空地，挖个坑将厉景天的遗骨埋了

原任务名：断刀之殇  
原交互题：

在断刀门遗址外找块空地，挖个坑将厉景天的遗骨埋了

来源：`src/app/story/branch/swz_LiRuoHai2_6.lua`

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

### 关联交互 · general_dig.lua · 段 9

条件：（位于swz（2,27）附近） 且 （状态条件：GetBranchStep('swz_LiRuoHai2') == 6）

**条件成立**

条件：条件 5（详见原文）

**条件成立**

事件：事件指令 · fadeOut

事件：状态更新（原文可查）

事件：事件指令 · text

事件：事件指令 · fadeIn

**厉若海**：义父您就在此安息吧！

**厉若海**：请义父放心，孩儿就算掘地三尺，也定要将凶手找出来为您报仇！

**旁白**：厉若海突然转头看向了你...

**厉若海**：如今要为义父报仇，就只剩下一个线索了。

**厉若海**：当初我回到断刀门，发现门中所有人的遗体都在，却唯独少了二门主薛文浩。

**厉若海**：这一切的疑问，或许只有找到他之后才能解开。

**厉若海**：日后在江湖上行走，还望〔称呼·102〕多留心一番。我们这就离开吧！

■ 关闭支线（原指令 branchClose）：swz_LiRuoHai2

**条件不成立**

**旁白**：你挖了一个坑，不过厉若海不在旁边，还是等他归队了再来埋葬他的义父吧！

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · home_horse01.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name01')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id01'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_horse02.lua · 段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 0 and GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 59 and GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 149 and GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 299 and GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

**旁白**：sta_GetPStr('home_youli_name02')独身游历江湖sta_GetPStr('dec_home_youli_lv')；已游历获得修为sta_GetP('home_youli_max_xiuwei_'..GetP('home_youli_id02'))点：确定派遣其外出游历吗？

伙伴将离开四个小时，游历结束后马厩中归队。

**确定派遣**

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

> 提示：你掏出了2两银子

事件：碎银 × -2000

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

> 提示：你掏出了4两银子

事件：碎银 × -4000

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要20元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了20元宝

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

条件：事件执行分支 · gold

**原始执行分组 · gold/imp_fail**

> 提示：网络不稳定，稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_no**

> 提示：需要100元宝购置游历文书

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · gold/imp_yes**

事件：状态更新（原文可查）

> 提示：你掏出了100元宝

事件：状态更新（原文可查）

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](events/b4c51f47d1898cdd.md)

**旁白**：〔动态值：sta_GetCharName( GetP('home_youli_id02'))〕对你微微点头，单手压住竹编斗笠，扬鞭勒马，绝尘而去...1

**取消派遣**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetSelectRoleId()==10011

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10012

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10013

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10014

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10015

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10024

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10025

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10026

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10027

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10028

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10029

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10030

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10031

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10032

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10033

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10034

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10037

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10038

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10039

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10040

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10041

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10042

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10044

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10045

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10046

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10047

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10048

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10050

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10052

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10053

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10055

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10056

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10057

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10058

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10059

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetSelectRoleId()==10060

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >=0  and  GetP('home_majiu_lv') < 59

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 59  and  GetP('home_majiu_lv') < 149

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 149  and  GetP('home_majiu_lv') < 299

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv')>= 299  and  GetP('home_majiu_lv') < 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('home_majiu_lv') >= 599

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · home_putuan.lua · 段 1

**角色 {'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 0", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：#a10000#sta_GetPStr('home_guaiji_zt')#。", '3': 1}}}}}（待确认）**：{'1': 'if', '2': {'cond': {'json': "GetP('home_putuan_jingmo') == 1", 'type': 47}, 'imp_yes': {'1': {'1': 'chat', '2': {'1': "'蒲团'", '2': "这是一团由软山藤所编制的蒲团，可盘坐此处调节心神，静心凝气。此刻蒲团上：sta_GetPStr('home_guaiji_zt')。sta_GetPStr('des_home_jingmo_time')。", '3': 1}}}}}

**静默修炼** · 状态条件：IsMaster()== 1

条件：状态条件：GetP('home_putuan_jingmo')== 1

**条件成立**

**旁白**：sta_GetPStr('home_guaiji_zt')...

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('home_guaiji_day')== 1

**条件成立**

> 提示：已无力再助其他伙伴进行静默修炼

→ 结束本次交互；后续需按条件再次触发

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 转到本脚本第 1 段

条件：状态条件：GetGongLi( GetSelectRoleId()) < 80

**条件成立**

> 提示：此人受了内伤，无法安定心神

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()== 10026

**条件成立**

**旁白**：姜逸尘下意识的歪头，努力想分辨你想表达的意思，你怔住随即苦笑，小姜似乎一直处于静默状态中。

> 提示：姜逸尘不适合静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('taz_lry')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能外出游历

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe')>=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能静默修炼

→ 转到本脚本第 1 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**旁白**：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕同你对视一眼，稍微舒展筋骨，坐于此蒲团之上。

**旁白**：你双手运劲，将真气鼓入双掌之中，缓缓推入〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕身体内，助其修炼...1

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕气沉丹田，随即出手如电，练起功来...

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetP('home_dazuo_id01') )〕在此静默修炼...

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 30320_1.lua · 段 6

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 6 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 6 段

事件：状态更新（原文可查）

条件：状态条件：GetP('rate_BiaoChe')==1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到南阳渡张家的张玄清手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往南阳渡布庄的陈三娘手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往嵩山少林的玄慈方丈手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往落霞镇天刀门的谢毅手上，一路多加小心。

**原始分组 10004**

**万青山**：好的，正好这里有辆镖车要送往泰山脚下泰安镇上的林有雄手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==2

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到姑苏紫金庵的慧因师太手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往太乙山上的程灵素道长手上，一路多加小心。

**原始分组 10002**

**万青山**：好的，正好这里有辆镖车要送往双王镇上铃音阁的徐婉儿手上，一路多加小心。

条件：状态条件：GetP('rate_BiaoChe')==3

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10000**

**万青山**：好的，正好这里有辆镖车要送到敦煌牧月酒馆的掌柜手上，一路多加小心。

**原始分组 10001**

**万青山**：好的，正好这里有辆镖车要送往杭州楼外楼的余掌柜手上，一路多加小心。

**原始分组 10002**

**万青山**：那好吧，正好这里有辆镖车要送往衡山派的莫无极手上，一路多加小心。

**原始分组 10003**

**万青山**：好的，正好这里有辆镖车要送往凤鸣集武馆的叶琦蔷手上，一路多加小心。

**原始分组 10004**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泉州郑家的郑文德手上，一路多加小心。

**原始分组 10005**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往泠月宫的赵月芙手上，一路多加小心。

**原始分组 10006**

事件：状态更新（原文可查）

**万青山**：好的，正好这里有辆镖车要送往成都八卦门的董三川手上，一路多加小心。

**原始分组 10007**

事件：状态更新（原文可查）

**万青山**：那好吧，正好这里有辆镖车要送往龙泉镇铸剑山庄的欧谭林手上，还请阁下一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 0

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段

### 关联交互 · 40015_1.lua · 段 99

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetStand ( GetSelectRoleId()) > 0

**条件成立**

> 提示：需先将此伙伴下阵

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>=0

**条件成立**

> 提示：陈元封有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyc')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10026 and GetBranchStep('jhg_jyczx')>=0

**条件成立**

> 提示：姜逸尘有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai2')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai3')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai4')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10013 and GetBranchStep('swz_LiRuoHai5')>=0

**条件成立**

> 提示：厉若海有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue2')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue3')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxue4')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10012 and GetBranchStep('fmz_SuNianxueJS')>=0

**条件成立**

> 提示：苏念雪有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10014 and GetBranchStep('sl_tianpenghouxu')>=0

**条件成立**

> 提示：田鹏有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_secback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10015 and GetBranchStep('ywg_thirback')>=0

**条件成立**

> 提示：柳如意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10024 and GetBranchStep('lxz_branch_wuzhe') >=0

**条件成立**

> 提示：陶渊溢有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zwy')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10025 and GetBranchStep('talent_zhongwuyue')>=0

**条件成立**

> 提示：钟无月有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10027 and GetBranchStep('10027_talent_up')>=0

**条件成立**

> 提示：孟翔有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10033 and GetBranchStep('sb_tuoba2')>=0

**条件成立**

> 提示：拓拔浚有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_branch2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_join')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step1')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10050 and GetBranchStep('partner_10050_step2')>=0

**条件成立**

> 提示：薛龙城有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10028 and GetBranchStep('cd_baininashengji')>=0

**条件成立**

> 提示：拜尼娜有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10029 and GetBranchStep('swz_yuerong')>=0

**条件成立**

> 提示：月蓉有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetSelectRoleId()==10052 and GetBranchStep('hz_xiaoshimei')>=0

**条件成立**

> 提示：南知意有要事在身，此刻不能运镖

→ 转到本脚本第 99 段

条件：状态条件：GetRoleLevel(GetSelectRoleId())-GetP('partner_biaolv_need')<0

**条件成立**

> 提示：伙伴等级不够，无法协助运镖！

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

**陆飞**：好的，这趟活计记得低调行事，一路多加小心。

→ 进入支线阶段：ly_biaoju_partner / 2

事件：事件指令 · branchHint

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName(GetSelectRoleId())〕护送着镖车离开了

**原始执行分组 · selectPerson/finish**

→ 转到本脚本第 1 段
