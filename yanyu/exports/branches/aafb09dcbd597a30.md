# 妙手回春Ⅱ

任务标识：`ywg_secback` · 伙伴  
归属状态：已确认触发地图  
触发地图：洛阳  
图鉴／事件参考归档：药王谷  
涉及地图：凤鸣集 / 洛阳 / 地下拍卖场 / 药王谷

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：（状态条件：GetFavour(10015)>=50  and GetBranchStep('ywg_firstback')==-1 and GetBranchStep('ywg_secback')==-2  and GetClockHour()>=6 and GetClockHour()<=18） 且 （条件 5（详见原文）） 且 （位于ly（20,22）附近）；Lua 语句内调用：BranchOpen('ywg_secback')（还需满足原代码条件）；来源 `src/app/story/event/ly_ywgliustart3.lua/1/1/2/imp_yes/4/2/2/8`
- 显式开启调用：（状态条件：GetFavour(10015)>=50  and GetBranchStep('ywg_firstback')==-1 and GetBranchStep('ywg_secback')==-2  and GetClockHour()>=6 and GetClockHour()<=18） 且 （条件 5（详见原文）） 且 （位于ly（20,22）附近）；Lua 语句内调用：BranchOpen('ywg_secback')（还需满足原代码条件）；来源 `src/app/story/event/ly_ywgliustart3.lua/1/1/2/imp_yes/4/2/3/6`
- 显式开启调用：（状态条件：GetFavour(10015)>=50  and GetBranchStep('ywg_firstback')==-1 and GetBranchStep('ywg_secback')==-2  and GetClockHour()>=6 and GetClockHour()<=18） 且 （条件 5（详见原文）） 且 （位于ly（20,22）附近）；Lua 语句内调用：BranchOpen('ywg_secback')（还需满足原代码条件）；来源 `src/app/story/event/ly_ywgliustart3.lua/1/1/2/imp_yes/4/2/4/8`
- 显式开启调用：状态条件：GetP('ywg_twins')==0 and GetP('book_liuhongwen')==0 and GetBranchStep('ywg_secback')==-1；Lua 语句内调用：BranchOpen('ywg_secback')（还需满足原代码条件）；来源 `src/app/story/event/update_20190805_1.lua/1/1/2/imp_yes/1`
- 显式开启调用：状态条件：GetP('ywg_twins')>=1 and GetP('book_liuhongwen')==0 and GetP('ywg_news')<4 and GetBranchStep('ywg_secback')==-1；Lua 语句内调用：BranchOpen('ywg_secback')（还需满足原代码条件）；来源 `src/app/story/event/update_20190805_1.lua/1/2/2/imp_yes/1`
- 显式开启调用：状态条件：GetP('ywg_twins')>=1 and GetP('book_liuhongwen')==0 and GetP('ywg_news')>=4 and GetBranchStep('ywg_secback')==-1；Lua 语句内调用：BranchOpen('ywg_secback')（还需满足原代码条件）；来源 `src/app/story/event/update_20190805_1.lua/1/3/2/imp_yes/1`

## 游戏图鉴原文（含剧情剧透）

你再次送给柳如意一盒玫瑰胭脂，她忆及身世谜题，前往凤鸣集寻访抚养她的王大娘，得知了关于玉佩的线索。你们打算通过地下拍卖会购回剩下的半枚玉佩，却遭神秘蒙面人截胡。最终未能拿回玉佩，你们只得带着《百药论》先返回药王谷。



## 游戏图鉴原文（含剧情剧透）

你再次送给柳如意一盒玫瑰胭脂，她忆及身世谜题，前往凤鸣集寻访抚养她的王大娘，得知了关于玉佩的线索。你们打算通过地下拍卖会购回剩下的半枚玉佩，却遭神秘蒙面人截胡。最终未能拿回玉佩，你们只得带着《百药论》先返回药王谷。



## 游戏图鉴原文（含剧情剧透）

柳如意遭蒙面人劫走，对方留下恐吓信并索要珍贵药材。你奔波四方集齐药材，循线索救出柳如意，并重创蒙面人。她自称药王谷叛徒离道的徒弟，再遇她时，你出手相助解围，因此从奶娘口中得知她与柳如意竟是柳府遗弃的孪生小姐。为追查柳家旧事，你们前往洛阳旧宅，并从地窖中找到柳鸿文遗留的财物，揭开了尘封的柳家兴衰与柳如意身世。



## 阶段 0 · 去胭脂铺买一盒玫瑰胭脂送给柳如意

原任务名：故地重游  
原交互题：

去胭脂铺买一盒玫瑰胭脂送给柳如意

来源：`src/app/story/branch/ywg_secback_0.lua`

### 当前阶段的其他 NPC 对白

**柳如意**：许久没见到红萝掌柜了，这布庄看起来还是和以前一样热闹！

**红萝**：〔称呼·102〕如今看来和当时已不能同日而语啊！

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · give_10015.lua · 段 1

条件：（状态条件：GetBranchStep( 'ywg_secback' ) ==0） 且 （给予玫瑰胭脂）

**条件成立**

**旁白**：你将一盒玫瑰胭脂送给了柳如意，只见她接过胭脂轻轻闻了闻...

**柳如意**：想不到过了这么久，这胭脂的味道还是一点都没有变呢~~

**柳如意**：唉...说起来，其实我当初偷偷溜出药王谷，不单单是为了要闯荡江湖。

**柳如意**：八岁那年，我被师傅带了回药王谷，虽说师傅和师兄待我极好，就像亲人一样，但我心里，总隐隐有一个想法...

> 提示：柳如意神色一黯

**柳如意**：我想知道自己的家人究竟是谁，是否还在世上，当初又是为什么把我一个人丢下了...

**宽慰**

**柳如意**：安啦安啦~~本女侠可不是那么脆弱的人~~

**柳如意**：只不过这个问题确实困扰了我好久。

**柳如意**：八岁那年，师傅来凤鸣云水村行医，刚好遇到了我，就把我带回药王谷了。

**柳如意**：在这之前，一直是云水村的王大娘在照顾我。

**柳如意**：当初我偷偷从药王谷溜出来，就是想回凤鸣集看王大娘的，结果遇上了可恶的小偷，没了盘缠，而且还迷路了。

**柳如意**：还好后来遇到你了！不过这么多年了，也不知道王大娘现在过得怎么样了。

**柳如意**：〔动态值：101〕，陪我去凤鸣集看看王大娘吧，刚好也可以问问她当年的事情。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 1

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


## 阶段 1 · 陪柳如意回凤鸣集看望王大娘

原任务名：故地重游  
原交互题：

陪柳如意回凤鸣集看望王大娘

来源：`src/app/story/branch/ywg_secback_1.lua`

### 剧情段 1

**柳如意**：大娘~~如意回来看您了~~您最近过得还好吗？

**王大娘**：哎哟！是如意啊！

> 提示：王大娘开心地红了眼眶

**王大娘**：几年不见，你都长成大姑娘了~来，让大娘我好好地看看你！

**旁白**：久别重逢，两人显然都十分高兴，王大娘拉着柳如意在桌边坐下，两人似有说不尽话一般...

事件：事件指令 · fadeOut

事件：事件指令 · text

事件：事件指令 · fadeIn

**柳如意**：大娘大娘，您还记得我小时候的事情么？我是怎么来这云水村的呀？

**柳如意**：当时我还太小，只记得自己又冷又饿，好像一觉睡醒就到大娘家了，后来又跟师傅去了药王谷，再之前的事情，一点印象也没有。

**王大娘**：自然记得，那是一年冬天，我正要去村口井边打水，突然听见一阵哭声，之后就在小树林里发现你了，看着三四岁的样子，冻得直打哆嗦。

**王大娘**：看你那么可怜的样子，大娘我就把你抱回家了。

**柳如意**：除了这个，大娘还记得些什么吗？

**柳如意**：我这次回来，除了来看大娘您，就是希望能想办法知道自己的亲生父母究竟是谁...

**王大娘**：我想想......说起来，我倒是记起一件事。

**王大娘**：当初发现你时，你身上带着半截玉佩，看着怪宝贵的，结果我家那老头子偷偷拿去当赌资输给了地主老财家的家丁，气得我骂了他好几天。

**王大娘**：不过都这么多年了，也不知道玉佩还在不在那家丁身上了。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 2

事件：事件指令 · branchSign

### 当前阶段的其他 NPC 对白

**王大娘**：是〔称呼·102〕啊！许久不曾见到你了，最近过得可还好么？

### 补充文本字段（含状态表达式）

> 提示：几个时辰过后...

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


## 阶段 2 · 讨要玉佩

原任务名：故地重游  
原交互题：讨要玉佩

去地主老财家找回柳如意当年的玉佩

来源：`src/app/story/branch/ywg_secback_2.lua`

### 剧情段 1

**地主老财**：玉佩？什么玉佩？

**地主老财**：哼，本老爷这儿！向来的规矩都是只有进！没有出！滚滚滚！！

**旁白**：地主老财身上隐隐散发着一股淡淡的酒气，不耐烦地想把你赶出去。

事件：移动场景

> 提示：你被赶出了钱宅

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**家丁**：你们这样气势汹汹地闯进来想要干嘛？！

**地主老财**：你们来本老爷家里干嘛？

**王大娘**：当时如意身上只有一块玉佩，被我那见钱眼开的老头子拿去当赌资输给地主老财家的家丁了。

### 关联交互 · give_30969.lua · 段 1

条件：（状态条件：GetBranchStep('ywg_secback')==2 and GetP('zui_laoqian')<3） 且 （给予物品 {'1': 3201, '10': 3210, '11': 3211, '12': 3212, '13': 3213, '14': 3214, '15': 3215, '16': 3216, '17': 3217, '2': 3202, '3': 3203, '4': 3204, '5': 3205, '6': 3206, '7': 3207, '8': 3208, '9': 3209}）

**条件成立**

条件：状态条件：GetP('zui_laoqian')==0

**条件成立**

**地主老财**：想用美酒来贿赂本老爷？

**地主老财**：哈哈哈...

**地主老财**：我还真就吃你这套！

事件：状态更新（原文可查）

> 提示：地主老财接过你递来的美酒喝了起来

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('zui_laoqian')==1

**条件成立**

**地主老财**：你这〔称呼·103〕有点意思，不过别以为本老爷看不出你巴结的心思。

**地主老财**：本老爷可不会上你的当！

**旁白**：对方说着，又把你手中的酒坛接了过去...

事件：状态更新（原文可查）

> 提示：地主老财似乎有些微醺

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('zui_laoqian')==2

**条件成立**

**地主老财**：好酒~！

**地主老财**：本...本老爷我还能喝！...嗝...还能...喝！

> 提示：地主老财似乎已经醉了

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 18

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

### 关联交互 · search_event_fmz.lua · 段 1

条件：（位于fmz（19,28）附近） 且 （状态条件：GetBranchStep('ywg_secback')==2）

**条件成立**

**地主老财**：在本老爷家偷偷摸摸摸摸想干嘛呢？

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

### 关联交互 · 34013_8.lua · 段 1

**家丁**：你想打听什么？

**玉佩** · 状态条件：GetP('zui_laoqian')==0 and GetBranchStep('ywg_secback')==2

**家丁**：嗯？

**家丁**：这种陈年烂事，亏你们还记得起来。

**家丁**：就算是有，肯定不知道多少年前就被我孝敬给老爷了。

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


## 阶段 3 · 找江湖上消息灵通之人查验玉佩来历

原任务名：玉佩之谜  
原交互题：

找江湖上消息灵通之人查验玉佩来历

来源：`src/app/story/branch/ywg_secback_3.lua`

### 当前阶段的其他 NPC 对白

**王大娘**：知道如意现在过得不错，老婆子我就放心了。

**地主老财**：嗝...

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · give_30350.lua · 段 1

条件：（给予残缺的玉佩） 且 （状态条件：GetBranchStep('ywg_secback')==3）

**条件成立**

事件：退回交付物品

**旁白**：勾玉夫人接过这半块玉佩，仔细翻看着...

**勾玉夫人**：这块玉佩，好似有些眼熟~

**勾玉夫人**：若奴家没有记错，这枚玉佩应该是属于曾经的中原大豪柳鸿文夫妇所有。

**勾玉夫人**：想当年，他们在洛阳也算是人尽皆知的风云人物了，家大业大，洛阳城有三分之一的铺子都是他们所有，这玉佩，便是柳氏夫妇的定情信物。

**勾玉夫人**：不过后来不知发生了什么，柳家的铺子开始接二连三地倒闭，最后连洛阳的家宅都没保住。

**勾玉夫人**：知道扬威镖局么？它对面的那处宅子就是原先柳家的家宅。

**勾玉夫人**：奴家知道的就是这么多了，据说柳鸿文后来变卖了所有家产，混得很惨淡，也不知流落到哪里去了。

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · give_30981.lua · 段 1

条件：（状态条件：GetBranchStep('ywg_secback')==3） 且 （给予残缺的玉佩）

**条件成立**

事件：退回交付物品

**王大娘**：对，就是这枚玉佩，当初如意身上唯一带着的东西。

**王大娘**：不过我一老婆子，也没什么见识，看不出这玉佩究竟是什么来历。

**王大娘**：如意要想找到家人，还是去洛阳城这种大地方打听消息比较靠谱，只要别忘了还有个大娘我就好了。

**柳如意**：大娘~~没有您，如意能不能活到现在还不知道呢，怎么会忘了您呢~~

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

### 关联交互 · item_2136.lua · 段 1

条件：状态条件：GetBranchStep('ywg_secback')==3 and GetP('ywg_yupei')==0

**条件成立**

**柳如意**：这块玉佩就是我家人留给我唯一的东西了吗...

**旁白**：柳如意轻轻摩挲着这块玉佩，眼中神色不明。

**柳如意**：可是这么大个江湖，怎么才能找到跟这块玉佩相关之人呢...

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

### 关联交互 · 30935_8.lua · 段 1

**店小二**：客官找小的可是要打听什么？

**段家豪绅** · 状态条件：GetBranchStep('ywg_secback')==3

**店小二**：您说段家老爷呀？早八百年不在我们这小地方生活了，听说是举家搬到北边的大城市去了。

**店小二**：当年仗着家大业大，没少欺压我们这些当地的小老百姓，咱这些小的活得那是战战兢兢！

**店小二**：听说段家小姐长得那叫一个倾国倾城！结果，您猜怎么着，哈哈哈，嫁了个负心汉！

**店小二**：可真是大块人心，报应不爽！

**家宅**

**店小二**：段家的旧宅？哦！就是隔壁那户！

**店小二**：当年段家一搬走，那宅子就被咱双王镇的大户韩老爷接手了，韩老爷可比段家好上千万倍了...

→ 转到本脚本第 1 段

### 关联交互 · 34010_8.lua · 段 1

**韩老爷**：〔称呼·102〕可是想打听什么？

**段家豪绅** · 状态条件：GetBranchStep('ywg_secback')==3

**韩老爷**：几位找老夫打听段家做什么？老夫可是真金白银买下这宅子的！

> 提示：韩老爷显得有些警惕

**柳如意**：别误会，我们只是想找您打听一下，您知道段家人如今的下落么？

**韩老爷**：段家人？自从他们从双王镇搬走，老夫就不清楚他们的去向了...

**韩老爷**：对了！段家长女段芙歆几年前倒是回来过一次，看上去憔悴得很，老夫差点就认不出来了！

**韩老爷**：老夫收留了她几日，才知道她那洛阳城的丈夫柳鸿文生意失败，变卖了家产独自出逃，竟在龙泉被仇家给杀了！

**柳如意**：什么？！你是说...柳鸿文，他，他已经死了！？？

**韩老爷**：对，而且已经有过了这么多年头了，估计现在连尸骨都已经找不到喽。

**柳如意**：那段芙歆呢，您知道她现在流落在何处么？

> 提示：柳如意的声音有些微颤

**韩老爷**：这个老夫倒是不知，当年她回来，好似也是因为并不知晓段家已经搬走的消息，打算来投靠家人的。

**韩老爷**：对了，她还给老夫看了张画，询问老夫有没有见过有人带着画中玉佩的...

**柳如意**：玉佩？是这个玉佩么？（柳如意将自己的半块玉佩拿了出来）

**韩老爷**：（韩老爷接过玉佩）嗯？似乎就是这枚玉佩！

**韩老爷**：而且这半枚玉佩...老夫好像在哪见过...对了！（韩老爷一拍脑袋）这双王镇上有个地下拍卖会，老夫曾在那里见过！

**地下拍卖会**

**韩老爷**：（韩老爷压低了声音）不少城市都会有地下交易的场所，诸如洛阳的鬼市，杭州的黑市，双王背靠拘魂阁，自然也少不了这种地方！

**韩老爷**：你们若是想去瞧瞧，可以等入夜后找回雁客栈的小二打听进场。

事件：金钱 -1000

→ Lua 内支线跳转（条件见原文）：ywg_secback / 4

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


## 阶段 4 · 入夜后找客栈小二进入地下的交易场所，参与地下的拍卖会

原任务名：玉佩之谜  
原交互题：

入夜后找客栈小二进入地下的交易场所，参与地下的拍卖会

来源：`src/app/story/branch/ywg_secback_4.lua`

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

### 关联交互 · 30935_8.lua · 段 1

**店小二**：客官找小的可是要打听什么？

**地下拍卖会** · （状态条件：GetBranchStep('ywg_secback')==4 or GetBranchStep('ywg_secback')==5 or GetBranchStep('ywg_secback')==6） 且 （状态条件：GetClockHour()>=19 or GetClockHour()<5）

**旁白**：小二听到你问这句话，便开始朝你左看看右看看，然后附在你耳旁偷偷说了一句暗语。

**店小二**：抓一万来一万，一万一万又一万

**输入提示**
答出口令

条件：状态条件：GetInput()=='摸发财起发财，发财发财真发财' or GetInput()=='摸发财起发财发财发财真发财' or GetInput()=='摸發財起發財，發財發財真發財'

**条件成立**

**店小二**：哈哈哈，〔称呼·102〕果然是同道中人，来来这里是入口，快里面请！

**旁白**：这时，小二悄悄地将你带入了一个暗门之中。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 5

事件：移动场景

**条件不成立**

**店小二**：去去去，我们这是正经生意，从来不开什么地下拍卖会，一边玩去！

→ 结束本次交互；后续需按条件再次触发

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


## 阶段 5 · 参与双王镇的地下拍卖会找寻另一块玉佩

原任务名：玉佩之谜  
原交互题：

参与双王镇的地下拍卖会找寻另一块玉佩

来源：`src/app/story/branch/ywg_secback_5.lua`

### 剧情段 1

条件：状态条件：GetP('ywg_yupei')==3

**条件成立**

**旁白**：一进入地下拍卖场的大厅，扑面而来的便是鼎沸的人声...

**旁白**：身边人来人往，不时有人从门口进入...

**旁白**：几张铺着绸缎桌布的大理石圆桌上，已放好了几碟桂花糕和热茶，不少人已落座，等待着拍卖会的开启。

条件：状态条件：GetP('ywg_yupei')==4

**条件成立**

**拍卖师**：〔称呼·102〕可是已经带了足够银两来拍下这本药王谷的书册了？

**付钱（二十两）** · 状态条件：GetP(3001)>=20000

**拍卖师**：好，成交！

事件：金钱 -20000；百药论·上卷 × 1

事件：交互反馈

→ 转到本脚本第 1 段

**囊中羞涩**

**拍卖师**：这个...那〔称呼·102〕去凑凑银子再来吧。

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('ywg_yupei')==5

**条件成立**

**旁白**：拍卖会还在继续进行中，陆续有新的客人从正门口进入。

→ 转到本脚本第 2 段

**拍卖师**：哈哈，各位侠士远道而来，想必都已经做了充足的准备了...

**拍卖师**：现在时间也差不多了，那在下就宣布，本次拍卖会正式开始了！

**拍卖师**：这第一件宝贝，乃是本《百药论》，据说里面记载的都是曾经药王谷在江湖上留下过的独门心得！五两银子起价！

**叫价**

> 提示：你举手示意了一下

**拍卖师**：好！已经有位〔称呼·102〕出手了！各位还有要加价的吗？

**虞剃刀**：十两！

**南宫渊**：十五两！

**柳如意**：药王谷的东西，怎么会出现在这里的？！

> 提示：柳如意惊讶地叫了起来

**拍卖师**：货品的来历我们向来是不会追究的，这位女侠要加价么？

**柳如意**：我...二...二十两！

**拍卖师**：好！这位女侠出到了二十两的高价！还有哪位侠士要继续加的吗？

**旁白**：整个大厅寂静了一阵...2

**旁白**：看来并没有人继续加价了...

**拍卖师**：好！成交！

**付钱（二十两）** · 状态条件：GetP(3001)>=20000

事件：金钱 -20000；百药论·上卷 × 1

事件：交互反馈

→ 转到本脚本第 1 段

**囊中羞涩**

**拍卖师**：这个...〔称呼·102〕若是诚心想要，那就给您先留着，可以等凑够了银子再来。

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

### 剧情段 2

**旁白**：这次拍卖的藏品不少，一件件过去都没有出现所谓的玉佩，你不禁开始昏昏欲睡起来...

事件：事件指令 · fadeOut

事件：事件指令 · fadeIn

**旁白**：不知过了多久，你被柳如意晃醒了...

**柳如意**：〔动态值：101〕，醒醒！快看，好像就是那另外的半块玉佩！

### 剧情段 3

**拍卖师**：这枚玉佩虽然只剩一半，但曾经是一位富商大贾所有，价值连城，十两银子起价！有没有哪位侠士想要收入囊中的？

**叫价**

> 提示：你又举手示意了一下

**拍卖师**：好！这位〔称呼·102〕有意向，还有没有加价的？五两起步！

**蒙面人**：十五两。（角落里传来一个冷冷的女声）

**加价（五两）**

**旁白**：你示意要再加五两...

**拍卖师**：这位〔称呼·102〕加到了二十两！

**蒙面人**：五百两！

事件：交互反馈

**柳如意**：哼！这人好大的口气！气死我了！

**柳如意**：（柳如意一脸不甘心）算了，为这么半块玉佩花五百多两不值得，我们之后再想想别的办法。

**拍卖师**：哈哈哈，这位侠士真是相当阔气！看来是今日最大的一笔交易了！

> 提示：玉佩被蒙面人买下了

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 6

**加价（十两）**

**旁白**：你示意要再加十两...

**拍卖师**：这位〔称呼·102〕加到了二十五两！

**蒙面人**：五百两！

事件：交互反馈

**柳如意**：哼！这人好大的口气！气死我了！

**柳如意**：（柳如意一脸不甘心）算了，为这么半块玉佩花五百多两不值得，我们之后再想想别的办法。

**拍卖师**：哈哈哈，这位侠士真是相当阔气！看来是今日最大的一笔交易了！

> 提示：玉佩被蒙面人买下了

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 6

**加价（二十两）**

**旁白**：你示意要再加二十两...

**拍卖师**：这位〔称呼·102〕加到了三十五两！

**蒙面人**：五百两！

事件：交互反馈

**柳如意**：哼！这人好大的口气！气死我了！

**柳如意**：（柳如意一脸不甘心）算了，为这么半块玉佩花五百多两不值得，我们之后再想想别的办法。

**拍卖师**：哈哈哈，这位侠士真是相当阔气！看来是今日最大的一笔交易了！

> 提示：玉佩被蒙面人买下了

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 6

**放弃**

**拍卖师**：十五两！还有哪位侠士要加价的吗？

**旁白**：众人似乎都对这半枚玉佩兴致缺缺，没什么水花便让此人拿下了。

**柳如意**：〔动态值：101〕，你怎么回事？不是说好要帮我的吗？

> 提示：柳如意似乎有些不满

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 6

**旁观**

**蒙面人**：十五两。（角落里传来一个冷冷的女声）

**拍卖师**：十五两！还有哪位侠士要加价的吗？

**旁白**：众人似乎都对这半枚玉佩兴致缺缺，没什么水花便让此人拿下了。

**柳如意**：〔动态值：101〕，你怎么回事？不是说好要帮我的吗？

> 提示：柳如意似乎有些不满

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 6

### 当前阶段的其他 NPC 对白

**韩老爷**：回雁客栈会不定时举办些地下的交易活动，〔称呼·102〕可以去拍卖会上找找另一半玉佩。

**拍卖师**：欢迎各位侠士来参与此次的拍卖会！

**蒙面人**：...（对方冷冷地看了你一眼）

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

### 关联交互 · 30935_8.lua · 段 1

**店小二**：客官找小的可是要打听什么？

**地下拍卖会** · （状态条件：GetBranchStep('ywg_secback')==4 or GetBranchStep('ywg_secback')==5 or GetBranchStep('ywg_secback')==6） 且 （状态条件：GetClockHour()>=19 or GetClockHour()<5）

**旁白**：小二听到你问这句话，便开始朝你左看看右看看，然后附在你耳旁偷偷说了一句暗语。

**店小二**：抓一万来一万，一万一万又一万

**输入提示**
答出口令

条件：状态条件：GetInput()=='摸发财起发财，发财发财真发财' or GetInput()=='摸发财起发财发财发财真发财' or GetInput()=='摸發財起發財，發財發財真發財'

**条件成立**

**店小二**：哈哈哈，〔称呼·102〕果然是同道中人，来来这里是入口，快里面请！

**旁白**：这时，小二悄悄地将你带入了一个暗门之中。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 5

事件：移动场景

**条件不成立**

**店小二**：去去去，我们这是正经生意，从来不开什么地下拍卖会，一边玩去！

→ 结束本次交互；后续需按条件再次触发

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


## 阶段 6 · 与买下此块玉佩之人交涉

原任务名：玉佩之谜  
原交互题：

与买下此块玉佩之人交涉

来源：`src/app/story/branch/ywg_secback_6.lua`

### 剧情段 1

**蒙面人**：嗯？（对方冷冷地看了你一眼，似乎正打算离开）

**抢夺玉佩**

**旁白**：你暗运内息，打算出其不意出手抢夺玉佩...

**旁白**：有人握住了你的手，你突然像是被什么压制住了...

**虞剃刀**：这位〔称呼·102〕，地下拍卖场的规矩您还不懂么？敢在这里动手，您不想活着出去了？

**旁白**：就趁着这么会儿功夫，你们眼睁睁地看着买走了玉佩的人从大厅中离开了...

> 提示：你降低了一点声望

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 7

**攀谈试探**

**旁白**：你刚打算上前攀谈，只见对方一个闪身，便从大厅中快步离开了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 7

### 当前阶段的其他 NPC 对白

**韩老爷**：回雁客栈会不定时举办些地下的交易活动，〔称呼·102〕可以去拍卖会上找找另一半玉佩。

**蒙面人**：...（对方冷冷地看了你一眼）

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

### 关联交互 · 30935_8.lua · 段 1

**店小二**：客官找小的可是要打听什么？

**地下拍卖会** · （状态条件：GetBranchStep('ywg_secback')==4 or GetBranchStep('ywg_secback')==5 or GetBranchStep('ywg_secback')==6） 且 （状态条件：GetClockHour()>=19 or GetClockHour()<5）

**旁白**：小二听到你问这句话，便开始朝你左看看右看看，然后附在你耳旁偷偷说了一句暗语。

**店小二**：抓一万来一万，一万一万又一万

**输入提示**
答出口令

条件：状态条件：GetInput()=='摸发财起发财，发财发财真发财' or GetInput()=='摸发财起发财发财发财真发财' or GetInput()=='摸發財起發財，發財發財真發財'

**条件成立**

**店小二**：哈哈哈，〔称呼·102〕果然是同道中人，来来这里是入口，快里面请！

**旁白**：这时，小二悄悄地将你带入了一个暗门之中。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 5

事件：移动场景

**条件不成立**

**店小二**：去去去，我们这是正经生意，从来不开什么地下拍卖会，一边玩去！

→ 结束本次交互；后续需按条件再次触发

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


## 阶段 7 · 继续追去门口与买下玉佩之人交涉

原任务名：玉佩之谜  
原交互题：

继续追去门口与买下玉佩之人交涉

来源：`src/app/story/branch/ywg_secback_7.lua`

### 剧情段 1

**蒙面人**：几位跟着在下做什么？

**柳如意**：你为什么要买那半枚玉佩？

**蒙面人**：与你无关。

> 提示：对方有些不耐烦

**柳如意**：哼！当然与本姑娘有关！

**柳如意**：你这个人，真是奇怪，花那么多银子就为了买半块玉佩，也不说是为了什么。

**柳如意**：你看！（柳如意把自己这里的另半枚玉佩掏了出来）我有另外半枚玉佩，你拿走的另一半，原本应该就是我爹娘的！

**蒙面人**：这是你的玉佩？

**旁白**：当柳如意掏出另半枚玉佩时，对方的眼神突然阴冷了下来...

**柳如意**：自然是本姑娘的，要不然我们来这鬼地方做什么？

**蒙面人**：哼！

事件：事件指令 · fadeOut

事件：状态更新（原文可查）

事件：事件指令 · fadeIn

**旁白**：对方冷哼一声，你的眼前突然一花，便不见了他的踪影。

**柳如意**：这人！！！哼！本姑娘先不跟他计较！等我下次见到他，一定要好好问个清楚！！

**柳如意**：还好这次来这鬼地方总算有点收获，竟然买到本《百药论》，我们先回药王谷把书带给师傅后再做打算好了！

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 8

### 当前阶段的其他 NPC 对白

**韩老爷**：回雁客栈会不定时举办些地下的交易活动，〔称呼·102〕可以去拍卖会上找找另一半玉佩。

**蒙面人**：...（对方冷冷地看了你一眼）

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 8 · 递交书册

原任务名：玉佩之谜  
原交互题：递交书册

将拍卖会上买到的《百药论·上卷》带回药王谷交给药王

来源：`src/app/story/branch/ywg_secback_8.lua`

### 剧情段 1

**旁白**：你们将《百药论》带回来交给了药王...

**药王**：咦，这里面记载的都是历代药王关于草药药理的心得，向来都是只在药王谷传承下去的，你们是从何处得到的？

**地下拍卖场**

**药王**：这样啊...唉...看来应该是离道这逆徒离开药王谷后所为了...

**药王**：想不到离道竟恨我到如此地步，要将这些药王谷的宝贝流散到江湖中去，丝毫不念及过往的情分...

**药王**：也罢，如意，这些药理心得，为师就传授给你吧，若碰到江湖上有邪魔歪道用这些东西来害人，一定要好好教训他们以正我药王谷的声名！

**柳如意**：是！师傅！如意一定听您的话，维护好我们药王谷的名声~~要是有哪个坏蛋敢在江湖上造谣，看我不把他打成猪头！

**药王**：好，那为师就放心了。

**旁白**：只见药王低头轻声在柳如意的耳边叽里咕噜地说着什么要诀，柳如意边听边不住点头...2

**药王**：好了，大概就是这些了！你在江湖上也要注意安全！

**柳如意**：嗯！师傅~如意会照顾好自己的！

> 提示：柳如意的先天天赋提升了

事件：百药论·上卷 × -1

→ Lua 内支线跳转（条件见原文）：ywg_secback / 9

### 当前阶段的其他 NPC 对白

**家丁**：师妹，你回来了！

**药王**：如意回来了啊！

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 9 · 陪柳如意去思琴崖上的凉亭坐坐

原任务名：玉佩之谜  
原交互题：

陪柳如意去思琴崖上的凉亭坐坐

来源：`src/app/story/branch/ywg_secback_9.lua`

### 剧情段 1

条件：（位于ywg（9,5）附近） 且 （状态条件：GetP('ywg_yupei')<=5）

**条件成立**

事件：交互反馈

**旁白**：走出药王的小屋，柳如意情绪似乎有些低落...

**柳如意**：〔动态值：101〕,陪我去前面的凉亭坐坐吧！

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 9

→ 结束本次交互；后续需按条件再次触发

条件：（位于ywg（11,8）附近） 且 （状态条件：GetP('ywg_yupei')<=6）

**条件成立**

**旁白**：你们来到了崖边的草亭，柳如意与你并肩坐下...

**旁白**：耳畔是猎猎的风声，崖下是一片药王谷的景致...

**柳如意**：〔动态值：101〕，你说，我这样做，是不是太对不起师傅了？

**柳如意**：明明师傅和师兄都对我这么好，可是我却偷偷溜出谷，一直想着别的事情。

**柳如意**：师傅这次又把这么珍贵药理知识直接传授给我，甚至都没有和师兄商量，我却瞒着他...

**人之常情**

**旁白**：你宽慰对方不用想太多，而且现在线索又断了，一切顺其自然吧。

**柳如意**：嗯...

**柳如意**：真是奇怪，平常师兄总说我像个长不大的小孩，可是跟你在一起这么久，你一次都没说过呢。

**柳如意**：还是跟你们一起在谷外闯荡有趣，可以经历好多好玩的事情...

**旁白**：你们有一搭没一搭地在崖边聊着天，甚至渐渐忘了时间...

事件：事件指令 · fadeOut

**旁白**：这一天，你们在山顶上呆了很久...

**旁白**：风声，鸟声不时传来，山雾弥漫...好似未卜的前路一般...

事件：事件指令 · fadeIn

事件：阅历 2000；金钱 500

→ Lua 内支线跳转（条件见原文）：ywg_secback / 10

**放下执念**

**旁白**：你劝说柳如意放下执念，告诉生活还是要向前看的，不要太沉湎过去...

**柳如意**：哼~说起大道理来，你倒是一套一套的！

**柳如意**：本姑娘平时怎么不见你比别人聪明上多少了~~

**旁白**：柳如意经过你的一番宽慰，似是放松了不少，又开始在你耳边叽叽喳喳起来了...

事件：事件指令 · fadeOut

**旁白**：这一天，你们在山顶上呆了很久...

**旁白**：相顾无言，风声，鸟声不时传来，山雾弥漫...好似未卜的前路一般...

事件：事件指令 · fadeIn

事件：阅历 2000；金钱 500

→ Lua 内支线跳转（条件见原文）：ywg_secback / 10

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**家丁**：师妹，你回来了！

**药王**：如意回来了啊！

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 10 · 身世之谜

原任务名：身世之谜  
原交互题：



来源：`src/app/story/branch/ywg_secback_10.lua`

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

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

### 关联交互 · walk_event_hss.lua · 段 1

条件：（状态条件：GetFavour(10015)>=80 and GetBranchStep('ywg_secback')==10 and GetStand(10015)>=1） 且 （条件 5（详见原文）） 且 （位于hss（3,3）附近） 且 （状态条件：GetClockHour()>=19 or GetClockHour()<=5）

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 5**

→ 穿插事件：src/app/story/event/hss_liustart.lua · [事件全文](events/dec4216bc1c0ccda.md)

→ 结束本次交互；后续需按条件再次触发

**原始分组 5*GetP('rate_liustart')**

→ 穿插事件：src/app/story/event/hss_liustart.lua · [事件全文](events/dec4216bc1c0ccda.md)

→ 结束本次交互；后续需按条件再次触发

**原始分组 95**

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 11 · 如意被劫

原任务名：风波再起  
原交互题：如意被劫

将柳如意被劫走的消息带去药王谷

来源：`src/app/story/branch/ywg_secback_11.lua`

### 剧情段 1

**旁白**：你将柳如意被劫的事发经过叽里呱啦讲了一遍...1

**李长青**：什么？！！

**李长青**：小师妹竟被人从〔称呼·102〕的眼皮子底下劫走了？！

**李长青**：药王谷...奇珍异草...

**李长青**：难不成，是江湖上有人特意调查了师妹的身份，还觊觎上了谷中的奇珍百草？！

**李长青**：此事事关重大，〔称呼·102〕还是速速去告知师傅才好！

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 12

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 12 · 如意被劫

原任务名：风波再起  
原交互题：如意被劫

将柳如意被劫的消息告知药王

来源：`src/app/story/branch/ywg_secback_12.lua`

### 剧情段 1

条件：状态条件：GetP('ywg_savelry')>=1

**条件成立**

→ 转到本脚本第 2 段

**药王**：什么？！如意被劫走了？！咳咳咳咳....

**药王**：可有看清贼人的长相，是何来历？

**蒙面人**

**旁白**：你将上次与柳如意在地下拍卖场买下玉佩又遇到蒙面人的遭遇如实都告诉了药王...

**药王**：蒙面人？玉佩？？

**药王**：这么说，在此之前，你们就已经与此人有过恩怨了？

**药王**：如意这孩子...唉...怎么不早跟为师说呢！

> 提示：药王长叹一声

**药王**：照〔称呼·102〕这么说来，这蒙面人要么是蓄意报复，要么是受人指使，早盯上药王谷了！

**药王**：...难道又是离道那逆徒？！

事件：状态更新（原文可查）

> 提示：李长青气喘吁吁地跑了上来

**李长青**：师傅，谷外有人用飞刀送进来一封匿名信！

**李长青**：信里面说，若是想要见到如意，就备好灵芝、人参去交换！

**李长青**：每种药材都备齐了以后，放到落霞镇破庙正殿的功德箱里，才能知晓师妹的所在。

事件：状态更新（原文可查）

### 剧情段 2

**药王**：这...谷中一时也凑不齐这么多药材啊！（药王看上去又苍老了几分）

**搜刮谷中药材**

**药王**：看来也只能如此了...

**药王**：药王谷中的各间药室小屋中都有药材留存，老夫行动不便，〔称呼·102〕就自行去各个屋中搜寻来吧！

**药王**：若是凑不齐，只能拜托〔称呼·102〕去江湖各地找寻了！

条件：状态条件：GetDepotOccupy('ywg_4_4_YaoLu') <=4

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 13

**前往江湖找寻**

**旁白**：你告知药王，如意乃是跟着你闯荡江湖，被劫也是你自己没有保护好她，这些所需药材，就包在你身上了！

**药王**：好好好，如意结交了〔称呼·102〕这样一个如此有担当的好友，真真是一大幸事！

**药王**：老夫也不知能提供什么帮助，药王谷里面唯一能拿得出手的便是各类谷内的丹药丹方了，待此事结束后，老夫定会给〔称呼·102〕奉上谢礼的。

**药王**：这些劫匪所要挟的药材，就拜托〔称呼·102〕去各地寻来了！这笔钱就拿着去买药材用吧！

事件：金钱 1500；大力丸 × 1；灵虚丹 × 1

→ Lua 内支线跳转（条件见原文）：ywg_secback / 13

> 提示：药王对你的好感度增加了

**def**

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**药王**：咳咳咳咳...

**李长青**：此事事关重大，〔称呼·102〕还是速速去告知师傅才好！

### 补充文本字段（含状态表达式）

> 提示： BackNpc(34019) BranchOpenStep('ywg_secback',13) BranchHint('ywg_secback')  SetTmxObj('lxz',2510,'功德箱',nil,'lxz_gongdebox')

> 提示：AddP('favour_34018',10) AddMoney(1500) AddP(2617,1)  AddP(2618,1) BackNpc(34019) BranchOpenStep('ywg_secback',13) BranchHint('ywg_secback') SetTmxObj('lxz',2510,'功德箱',nil,'lxz_gongdebox')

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 13 · 将赎人药材放入落霞镇破庙功德箱换取如意消息

原任务名：风波再起  
原交互题：

将赎人药材放入落霞镇破庙功德箱换取如意消息
已放入:
灵芝:〔动态值：liu_box3052〕/30
人参:〔动态值：liu_box3051〕/30

来源：`src/app/story/branch/ywg_secback_13.lua`

### 当前阶段的其他 NPC 对白

**药王**：如意可千万不能有事啊！

**李长青**：师妹的事就拜托〔称呼·102〕多费心了！一定要平安啊...

### 状态监听与完成检测

条件：状态条件：GetDepotItemCount('lxz_GongDeXiang',3052)>=30 and GetDepotItemCount('lxz_GongDeXiang',3051)>=30 and GetP('lxz_shujin')==1

**满足后触发**

> 提示：咔嗒一声，功德箱的盖子似是锁上了

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 14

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

### 关联交互 · search_event_hua.lua · 段 1

条件：（位于hua（10,14）附近） 且 （状态条件：GetBranchStep('ywg_secback')==13 and GetP('liu_renzhi')==1）

**条件成立**

**旁白**：镇岳宫殿内的摆设十分大气，中间是一座巨大的天尊像，底下铺着几个蒲团，面前的桌上燃着三炷香，正冒着轻烟....

**旁白**：你突然听见天尊像后面似乎有什么微小的动静声传来...

**查探**

**场景文字**
{
  "name": "查探",
  "time": 3
}

**旁白**：你发现天尊像后面竟藏着一个人，定睛一看，竟就是柳如意！

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 14

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · search_event_lxz.lua · 段 1

条件：（位于lxz（29,22）附近） 且 （状态条件：GetBranchStep('ywg_secback')==13 and GetP('liu_renzhi')==0）

**条件成立**

**旁白**：孤零零的大殿里，除了倒塌的佛像和莫名出现的功德箱外，就什么东西也没有了...

**旁白**：你突然发现功德箱的背面似乎原本有刻着些什么字，不过已经被暴力涂抹掉了...

**仔细分辨**

**旁白**：你蹲下将眼睛凑到被涂掉的字迹前，努力辨认着...2

**旁白**：依稀能看出其中有一个是「岳」字，大概是原本哪间庙宇的名字，被刻在了上面的缘故吧...

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：（位于lxz（29,22）附近） 且 （状态条件：GetBranchStep('ywg_secback')==13 and GetP('liu_renzhi')==1）

**条件成立**

**旁白**：孤零零的大殿里，除了倒塌的佛像和莫名出现的功德箱外，就什么东西也没有了...

**旁白**：功德箱的背面，依稀能看出有个「岳」字，大概是原本哪间庙宇的名字，被刻在了上面的缘故...

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · search_event_ywg.lua · 段 1

条件：（状态条件：GetBranchStep('ywg_secback')==13 and GetP('favour_34018')<10 and GetP('ywg_liuser01')==0） 且 （位于ywg（6,5）附近）

**条件成立**

> 提示：你在墙角的草药框里发现了几株灵芝

事件：灵芝 × 3

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetBranchStep('ywg_secback')==13 and GetP('favour_34018')<10 and GetP('ywg_liuser02')==0） 且 （位于ywg（4,4）附近）

**条件成立**

> 提示：你在药王鼎的缝隙里找到了一颗丹药！

事件：造化丹 × 1

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetBranchStep('ywg_secback')==13 and GetP('favour_34018')<10 and GetP('ywg_liuser03')==0） 且 （位于ywg（3,4）附近）

**条件成立**

事件：奇草 × 1；洗髓丹 × 1

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetBranchStep('ywg_secback')==13 and GetP('favour_34018')<10 and GetP('ywg_liuser04')==0） 且 （位于ywg（9,4）附近）

**条件成立**

> 提示：你在药王的书架后面找到了一些药材！

事件：当归 × 4；鹿茸 × 1

→ 结束本次交互；后续需按条件再次触发

条件：（状态条件：GetBranchStep('ywg_secback')==13 and GetP('favour_34018')<10 and GetP('ywg_liuser05')==0） 且 （位于ywg（7,9）附近）

**条件成立**

事件：奇草 × 2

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 14 · 根据线索找到柳如意的下落

原任务名：风波再起  
原交互题：

根据线索找到柳如意的下落

来源：`src/app/story/branch/ywg_secback_14.lua`

### 剧情段 1

条件：状态条件：GetP('hss_fightLiu')>=1

**条件成立**

**旁白**：你刚靠近柳如意，蒙面人就不知从哪里跳了出来...

**蒙面人**：竟然还敢回来？！

→ 转到本脚本第 2 段

**旁白**：眼前的人似乎正是柳如意，灰头土脸的，身上被麻绳结结实实地捆了好几圈，眼睛和嘴巴都被黑布蒙得严严实实。

**扯下黑布**

**场景文字**
{
  "name": "扯下黑布",
  "time": 3
}

**柳如意**：〔动态值：101〕！呜呜呜~~

**柳如意**：呜呜呜~~就知道你一定会找到我的！

事件：状态更新（原文可查）

**旁白**：还未等你解开柳如意身上的绳索，突然有一人从暗中出现！

条件：状态条件：GetP('liu_renzhi')>=2

**条件成立**

**蒙面人**：哼，想不到你倒有几分本事，这么短的时间就被你找到了。

**果然是你**

**蒙面人**：是又如何？没有赎金就想带人走？未免也太异想天开了！

**柳如意**：〔动态值：201〕！

**蒙面人**：哼，既然你不仁，那就休怪我无义了！原本还打算把她完好地还给你，现在看来，没有必要了！

→ 转到本脚本第 2 段

**条件不成立**

**蒙面人**：哼，想不到你对这小妮子倒是挺上心，这么短的时间内就找到这儿来了。

**果然是你**

**蒙面人**：是又如何？

**蒙面人**：我不过是想用她来换点药材而已，又没有让她缺胳膊少腿的！

**柳如意**：哼，反正你这次逃不掉了！我要把你抓回药王谷去赔罪！

**蒙面人**：那就看你们有没有这个本事了！

→ 转到本脚本第 2 段

### 剧情段 2

战斗：人傀、蒙面人

**战斗中**

条件：（战斗第 None 回合，时点 1（原脚本值）） 且 （状态条件：GetP('add_kuilei','temp')<6）

**条件成立**

条件：战斗第 None 回合，时点 1（原脚本值）

**条件成立**

事件：事件指令 · b_playAni

**蒙面人**：御！

事件：事件指令 · b_playEffect

事件：事件指令 · b_setHp

事件：事件指令 · b_addBuff

事件：状态更新（原文可查）

条件：战斗第 None 回合，时点 1（原脚本值）

**条件成立**

事件：事件指令 · b_playAni

**蒙面人**：御！

事件：事件指令 · b_playEffect

事件：事件指令 · b_setHp

事件：事件指令 · b_addBuff

事件：状态更新（原文可查）

条件：战斗第 None 回合，时点 1（原脚本值）

**条件成立**

事件：事件指令 · b_playAni

**蒙面人**：御！

事件：事件指令 · b_playEffect

事件：事件指令 · b_setHp

事件：事件指令 · b_addBuff

事件：状态更新（原文可查）

条件：（战斗第 1 回合，时点 3（原脚本值）） 且 （状态条件：GetP('hss_fightLiu')==0 and GetP('liu_renzhi')<2）

**条件成立**

事件：事件指令 · b_addPartner

**柳如意**：这是？！人傀？！

**柳如意**：你竟会这种拿活人炼药的下作功法？！

**蒙面人**：哼，这些人原本活着就跟死了差不多

**蒙面人**：我不过是帮他们解脱罢了！

事件：状态更新（原文可查）

条件：战斗第 None 回合，时点 3（原脚本值）

**条件成立**

**蒙面人**：咳咳，你们等着！

事件：事件指令 · b_rmRole

> 提示：蒙面人逃脱了

事件：事件指令 · finishFight

条件：战斗第 None 回合，时点 4（原脚本值）

**条件成立**

**蒙面人**：咳咳，你们等着！

事件：事件指令 · b_rmRole

> 提示：蒙面人逃脱了

**战斗胜利**

条件：状态条件：GetP('liu_renzhi')>=2

**条件成立**

**旁白**：你转头望向一旁的柳如意，她被对方临跑前狠狠打了一掌，嘴角还挂着未干的血迹...

**柳如意**：咳咳咳...〔动态值：201〕，刚才那人说，你不顾我生死，拒交赎金，可是真的？（柳如意泪眼盈盈地望着你）

**确有此事**

**柳如意**：真的...？所以在你心里，我竟连几株草药的价值都比不上吗？

**柳如意**：你不是我最好的伙伴么？

**旁白**：见柳如意似有误会，你赶紧想将事情解释一遍，奈何她竟一副赌气的小模样，默默走到旁边去了...

**一派胡言**

**旁白**：见柳如意似有误会，你赶紧将事情从头到尾叽里呱啦解释了一遍...

**柳如意**：所以，你真的没交赎金，就直接凭着线索找过来了？

**柳如意**：哼，本姑娘还不如几棵破草药重要么？咳咳咳...

> 提示：柳如意回到了队伍中

> 提示：柳如意对你的好感度降低了

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 15

事件：状态更新（原文可查）

事件：事件指令 · branchSign

**条件不成立**

> 提示：柳如意回到了队伍中

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 15

事件：状态更新（原文可查）

事件：事件指令 · branchSign

**战斗失败**

事件：进入战败处理

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**药王**：如意可千万不能有事啊！

**李长青**：师妹的事就拜托〔称呼·102〕多费心了！一定要平安啊...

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

### 关联交互 · search_event_lxz.lua · 段 1

条件：（位于lxz（29,22）附近） 且 （状态条件：GetP('lxz_shujin')==2 and GetBranchStep('ywg_secback')==14）

**条件成立**

**旁白**：你在破庙的正殿里兜了几圈，终于在倒塌的佛像后面发现了一个大窟窿...

**躲进去**

> 提示：你躲进了佛像的大窟窿中...

事件：事件指令 · fadeOut

事件：交互反馈

**旁白**：这个破洞窟窿中满是灰尘，稍微呼几口气，便会被飞散在空中的尘土蒙上一脸。

**旁白**：你凝神屏息，开始守株待兔起来...

事件：交互反馈

**旁白**：约莫过了好几个时辰，你听到外面传来了悉悉索索的动静声...

**现身**

事件：状态更新（原文可查）

事件：事件指令 · fadeIn

**旁白**：你大喝一声，从佛像的窟窿中跳了出去...

**旁白**：只见破庙中空空荡荡，原本放着的破旧功德箱却已不见了踪影！

> 提示：再四下搜寻一下看看吧

→ 结束本次交互；后续需按条件再次触发

**离开**

→ 结束本次交互；后续需按条件再次触发

条件：（位于lxz（29,22）附近） 且 （状态条件：GetP('lxz_shujin')==3 and GetBranchStep('ywg_secback')==14）

**条件成立**

**旁白**：你发现原本放置功德箱的地方被人用木炭写上了潦草的几个字...

**旁白**：华山、镇岳宫！

> 提示：去镇岳宫查探一下情况吧！

事件：状态更新（原文可查）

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 15 · 交谈

原任务名：风波再起  
原交互题：交谈

蒙面人已被你打伤，顺着足迹找到她的下落

来源：`src/app/story/branch/ywg_secback_15.lua`

### 剧情段 1

**蒙面人**：...（眼前的蒙面人因受伤而有些虚弱地靠在树上，正愤恨地盯着你...）

**扯下蒙面巾**

**旁白**：你伸手，趁其不备嗖一下将蒙面巾扯了下来...

事件：状态更新（原文可查）

**柳如意**：咦？！你...你...！

**旁白**：扯下蒙面巾，你们二人俱是一惊，眼前之人年纪并不大，看着也就十七八岁的模样，但眉眼之间，竟与柳如意有七八分相似！

**朱小蝶**：呸！

**柳如意**：你是什么人？！为什么会与我长得如此相像？！对了，在地下拍卖场买走了那半块玉佩的人也是你！

**朱小蝶**：哼，我跟你才没有什么关系！！我师父离道含冤被赶出药王谷，这么多年...

**柳如意**：离道？离道那个大恶人是你师傅？！

**朱小蝶**：是又如何？

**柳如意**：你这害人的人傀之术，也是跟他学的？

**朱小蝶**：这些人傀，要么是将死之人，要么是大奸大恶之徒，与你们所谓的惩恶扬善有何区别？

**朱小蝶**：也只有药王谷的臭老头才揪着这点不肯放！

**柳如意**：你...！

事件：事件指令 · fadeOut

**旁白**：柳如意还想争辩些什么，面前之人突然暴起，朝另一个方向逃去！

**旁白**：电光石火间，你们交手数招...

事件：事件指令 · fadeIn

> 提示：面前已空无一人

**柳如意**：可恶！又被这人逃走了！

**柳如意**：〔动态值：101〕，多亏你这次来的及时，不然，还不知道会发生什么事呢！

**柳如意**：这次又被她溜了，我们就还是先回药王谷报平安吧，师傅现在肯定着急得很。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 16

### 当前阶段的其他 NPC 对白

**药王**：如意可千万不能有事啊！

**李长青**：师妹的事就拜托〔称呼·102〕多费心了！一定要平安啊...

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 16 · 交谈

原任务名：风波再起  
原交互题：交谈

带柳如意一起返回药王谷报平安

来源：`src/app/story/branch/ywg_secback_16.lua`

### 剧情段 1

**柳如意**：师傅~~！如意回来了，让您担心了！

**药王**：平安回来就好~平安回来就好~！

**药王**：知晓你被劫走的这段时日，为师真是吃也吃不好，觉也睡不踏实。如今你平安归来，为师也就放心了。

**药王**：sta_GetLastName(101)〔称呼·102〕都跟为师说了，劫走你的是你们曾遇到过的一个蒙面人，此人是何来头？

**柳如意**：师傅，如意正想问您呢，那人竟自称是离道的徒弟！

**药王**：哦？竟有此事？近来离道在江湖中出现的频率愈发多了起来，不是个好兆头啊...

**药王**：可惜为师直至今日，仍未查到这逆徒究竟藏身何处...

**药王**：对了，这里是一些药王谷的丹药，好好拿着，你出门在外应该也有些用处。

**柳如意**：嗯！师傅...徒儿知道了！

**旁白**：你望着药王看柳如意慈爱的眼神，内心也不自觉感到温暖了起来。

**旁白**：不过眼下既已知晓蒙面人的长相身份，又与那半枚玉佩息息相关，调查起来，总算是有了些方向...

> 提示：你获得了5点声望

事件：金钱 1100；阅历 8000；愈血丹 × 1；健气丸 × 2；凝碧丸 × 1

→ Lua 内支线跳转（条件见原文）：ywg_secback / 17

事件：事件指令 · branchSign

### 当前阶段的其他 NPC 对白

**药王**：平安回来就好！平安回来就好！

**李长青**：师妹！你回来了！没受伤吧？！快去师父那里报个平安！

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 17 · 交谈

原任务名：身世之谜  
原交互题：交谈

成都药店再遇当初蒙面人，她似乎遇上了麻烦，去帮她一把

来源：`src/app/story/branch/ywg_secback_17.lua`

### 剧情段 1

条件：状态条件：GetP('cd_lry_money')==1

**条件成立**

**葛药师**：这位〔称呼·102〕是想帮小蝶姑娘付清欠款么？一共是三两银子。

**帮忙付账**

条件：状态条件：GetP(3001)>=3000

**条件不成立**

> 提示：你身上没有足够的银两

→ 结束本次交互；后续需按条件再次触发

**旁白**：你摸了摸钱袋，掏出了三两银子递给了葛药师...

**朱小蝶**：你们...多谢了...

事件：金钱 -3000

→ Lua 内支线跳转（条件见原文）：ywg_secback / 19

→ 结束本次交互；后续需按条件再次触发

**离开**

→ 结束本次交互；后续需按条件再次触发

**葛药师**：姑娘，老朽开这药铺也不容易，真的经不起再这样的赊账了...

**朱小蝶**：葛大夫，您...您再通融几日，我娘这药，真的不能断了！

**旁白**：一进药铺，你发现正有人与葛药师交谈着，定睛一看，此人竟是你们曾交手数次的老熟人！

**葛药师**：姑娘，你已经赊了近三两银子了，老朽这铺子，一个月也就赚那么点辛苦钱...

**朱小蝶**：我...

**帮忙付账**

条件：状态条件：GetP(3001)>=3000

**条件成立**

**旁白**：你豪气地掏出了三两银子，交给了葛药师...

**葛药师**：咦，这位〔称呼·102〕是小蝶姑娘的朋友么？

**葛药师**：既然账目已经付清了，那这几包药小蝶姑娘就拿走吧。

**朱小蝶**：你们...

> 提示：对方显然十分惊讶

事件：金钱 -3000

→ Lua 内支线跳转（条件见原文）：ywg_secback / 19

**条件不成立**

> 提示：你身上并没有足够的银两

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**就地拿下**

**旁白**：你大喝一声，‘狗贼，拿命来！’便作势要冲上前去...

**葛药师**：哎哎哎！〔称呼·102〕这是作甚？

> 提示：葛药师上前拦住了你

**葛药师**：老朽这铺子可经不起〔称呼·102〕折腾！几位有什么恩怨坐下来慢慢说！

**葛药师**：这位姑娘还欠了老朽三两白银呢，你们还想多加些损坏铺子的赔款不成？

**柳如意**：我都听到了，不就是三两银子么？掌柜的，这钱我们先替她付了！

**掏钱**

条件：状态条件：GetP(3001)<3000

**条件成立**

> 提示：你身上并没有足够的银两

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**旁白**：你摸了摸钱袋，掏出了三两银子递给了对方...

**朱小蝶**：你们...多谢了...

事件：金钱 -3000

→ Lua 内支线跳转（条件见原文）：ywg_secback / 19

**拒绝**

**柳如意**：臭〔动态值：201〕，又拆我台！快拿三两银子出来啦！

**旁白**：柳如意作势要来抢夺你的钱袋，你被她磨得败下阵来，只得勉强同意了...

条件：状态条件：GetP(3001)<3000

**条件成立**

**旁白**：不过你摸了摸钱袋，突然发现自己身上并没有这么多银两...

> 提示：你身上并没有足够的银两

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**旁白**：你摸了摸钱袋，掏出了三两银子递给了对方...

**朱小蝶**：你们...多谢了...

事件：金钱 -3000

→ Lua 内支线跳转（条件见原文）：ywg_secback / 19

### 当前阶段的其他 NPC 对白

**朱小蝶**：你们...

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 18 · 在地主老财家找回柳如意当年的玉佩

原任务名：故地重游  
原交互题：

在地主老财家找回柳如意当年的玉佩

来源：`src/app/story/branch/ywg_secback_18.lua`

### 剧情段 1

条件：状态条件：GetP(2136)>=1

**条件成立**

**地主老财**：本老爷在镇子上那可是说一不二的~

**def**

→ 结束本次交互；后续需按条件再次触发

**旁白**：此时的地主老财浑身散发着酒气，大腹便便地摊坐在一张老爷椅上，嘴角还不时有口水流下来...

### 剧情段 2

**旁白**：你悄悄靠近，看着面前的的人一时不知该如何下手...

**掏钱袋**

**旁白**：你扯过地主老财腰间的绣花钱袋，打开翻找起来...2

条件：状态条件：GetP('dizhu_money')==1

**条件成立**

> 提示：钱袋里面已经空空如也

→ 转到本脚本第 2 段

事件：金钱 500

→ 转到本脚本第 2 段

**摸衣襟**

**旁白**：入手便是温热热的油腻之感，你忍着心里的不适摸索了半天...2

> 提示：你什么东西也没找到

→ 转到本脚本第 2 段

**脱鞋袜**

**旁白**：你费力地拔掉了地主老财脚上的鞋子...2

**旁白**：一股难以言喻的味道在空气里弥散开来...

条件：状态条件：GetP('dizhu_key')==0

**条件成立**

事件：钥匙 × 1

> 提示：鞋子里掉出了一把钥匙

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

**离开**

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**家丁**：你们这样气势汹汹地闯进来想要干嘛？！

**王大娘**：当时如意身上只有一块玉佩，被我那见钱眼开的老头子拿去当赌资输给地主老财家的家丁了。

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

### 关联交互 · search_event_fmz.lua · 段 1

条件：（位于fmz（19,28）附近） 且 （状态条件：GetP('zui_laoqian')==3 and GetBranchStep('ywg_secback')==18）

**条件成立**

**旁白**：你一通翻箱倒柜，终于在一个隐蔽的书架隔层里头找到了一个上锁的小铁箱！

事件：状态更新（原文可查）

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 19 · 询问身份

原任务名：身世之谜  
原交互题：询问身份

和朱小蝶交谈并了解对方的身份

来源：`src/app/story/branch/ywg_secback_19.lua`

### 剧情段 1

**朱小蝶**：我，我叫朱小蝶，前两次跟你们交手，确实是我不对，我可以跟你们道歉。

**朱小蝶**：但是上次从药王谷要来的药材，我确实是有急用。

**柳如意**：算啦~反正你上次也没有伤到我，而且，肯定是离道那个大坏蛋让你做的坏事对不对？

**朱小蝶**：才不是！不准你这么说我师傅！你们药王谷才不是什么好地方！

**旁白**：两人见面，没说几句话，气氛又开始剑拔弩张起来...

**劝说**

**旁白**：你看着两张红彤彤气鼓鼓的脸，赶紧上前叽里呱啦地劝了起来...

**朱小蝶**：哼，总之上次是我不对，因为知道你是药王谷弟子，我又急需奇珍异草，才出此下策。

**朱小蝶**：大不了，我之后赔银子给你就是了。

**柳如意**：草药？你在这里买这么多草药，是谁生病了么？

**朱小蝶**：我...

**朱小蝶**：上次用你跟药王谷换取药材，就是因为奶娘中了一种奇毒昏睡不醒...可是现在药已用了七七八八，却还是不见效...

**朱小蝶**：你不是药王谷的人么？要是，要是你能帮我救醒奶娘，你想问什么我都告诉你。

**柳如意**：没问题！我这位小伙伴可厉害了！我的医术也是有那么几下子的！

**朱小蝶**：真的吗？那...那能不能现在就过去？

**自然**

**朱小蝶**：太好了！那现在就快去吧！奶娘就在八卦门南边的家中，师傅说，还需要一副叫醒梦汤的药才行...

> 提示：朱小蝶开始跟着你

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 20

### 当前阶段的其他 NPC 对白

**朱小蝶**：多谢了。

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 20 · 喂药（醒梦汤）

原任务名：身世之谜  
原交互题：喂药（醒梦汤）

炼制醒梦汤去八卦门南边的家宅中救醒朱小蝶的奶娘

来源：`src/app/story/branch/ywg_secback_20.lua`

### 剧情段 1

事件：状态更新（原文可查）

**旁白**：妇人双目紧闭，似乎正在安睡一般...

**喂药（醒梦汤）**

条件：状态条件：GetP(2638)>=1

**条件成立**

**旁白**：你小心翼翼地把面前的老妇人扶起来，把药喂了下去...

事件：交互反馈

**银雁婆婆**：（妇人幽幽转醒了）小蝶！我...我这是怎么了？

**朱小蝶**：奶娘，你终于醒了呜呜...

**银雁婆婆**：咦？这位是？

**拿出玉佩**

**旁白**：你将那柳如意的半枚玉佩掏出来递了过去...

**银雁婆婆**：咦？！这玉佩...？！

**柳如意**：大娘，您知道这枚玉佩的来历么？这是我小时候身上唯一留下的东西。

**银雁婆婆**：这！这是我家老爷和夫人的玉佩！

**旁白**：老妇人又惊又喜，拉着柳如意上上下下地看着...

**银雁婆婆**：没错，没错！长得这么像，绝对错不了！

**柳如意**：您，您是我的亲人么？

> 提示：柳如意小心翼翼地问着

**银雁婆婆**：我是你和小蝶的奶娘...来来...坐下来，我慢慢跟你们说。

事件：醒梦汤 × -1；残缺的玉佩 × -1

→ Lua 内支线跳转（条件见原文）：ywg_secback / 21

**条件不成立**

> 提示：你身上并没有醒梦汤

→ 结束本次交互；后续需按条件再次触发

**离开**

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**朱小蝶**：你们要是能把奶娘救醒，我就把你想知道的事情都原原本本地告诉你们。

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

### 关联交互 · ywg_lock.lua · 段 1

条件：（状态条件：GetBranchStep('ywg_secback')==20 or GetBranchStep('hz_QueLeyi')==5） 且 （状态条件：NpcExist( 101, 'ywg', 4, 5 ) and NpcExist(34018, 'ywg', 4, 4)）

**条件成立**

事件：状态更新（原文可查）

**旁白**：药王正在炼药，还是不要去打扰为好。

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

### 关联交互 · 34018_8.lua · 段 1

**药王**：〔称呼·102〕想要打听什么？

**醒梦汤** · 状态条件：GetBranchStep('ywg_secback')==20 or GetBranchStep('hz_QueLeyi')==5

**药王**：醒梦汤是江湖上一味能够安定心神的汤药，服用后可以治疗癫狂、中风、惊痫等病症。

**药王**：炼制它需要甘草18株，当归6钱，虎骨5根才行

**请求炼制**

条件：状态条件：GetP(3042)>=18 and GetP(3044)>=6 and GetP(3065)>=5

**条件成立**

**药王**：好，那老夫这就去药室帮〔称呼·102〕炼制醒梦汤，只需一段时间便好。

> 提示：药王离开去往药室

事件：甘草 × -18；当归 × -6；虎骨 × -5

事件：事件指令 · setTime

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

**药王**：老夫看〔称呼·102〕身上并没有足够的药材啊！把药材找齐了再来找老夫吧！

→ 结束本次交互；后续需按条件再次触发

**离开**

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


## 阶段 21 · 柳家身世

原任务名：身世之谜  
原交互题：柳家身世

听银雁婆婆讲那过去的事情

来源：`src/app/story/branch/ywg_secback_21.lua`

### 剧情段 1

**银雁婆婆**：这一切都要从老爷和夫人在洛阳开始定居说起了...

**银雁婆婆**：早年时候，老爷柳鸿文走南闯北，攒下了不少银两，遇到夫人一见倾心之后，便决定长住在洛阳了。

**银雁婆婆**：后来夫人有喜，但直到生产当天，才发现竟是一对孪生胎！就是你和小蝶了。

**银雁婆婆**：唉，世人皆认为孪生胎是凶兆灾星的象征...后出生的如意自然就更被认为是不祥的预兆了。

**银雁婆婆**：先是夫人的身子在产后一直虚弱不见恢复，接着是老爷在洛阳的铺子接二连三出现问题。

**银雁婆婆**：当时不少与老爷私交甚好的掌柜都怕染上晦气，接二连三与我们断了来往，日子便越来越难过了。

**银雁婆婆**：有天夜里，夫人偷偷找上我，说老爷竟听信了那蔡半仙的鬼话，暗中买凶，要把你们两个娃娃偷偷带出去杀了！

**银雁婆婆**：夫人她身子虚，又急又气，府里头又全是老爷的人，就只能就近找到老身来帮忙。

**银雁婆婆**：老身带着你们两个娃娃逃到凤鸣地界时，已经山穷水尽了，只能狠心将夫人给的玉佩一分为二，分别放在你们身上，听天由命了。

**银雁婆婆**：后来也是老身运气好，又找到了小蝶，便隐姓埋名在青城山住下了。

**银雁婆婆**：若不是因为后来遇到了小蝶的师傅离道，估计我们就会在那个小村子里过一辈子了。

**朱小蝶**：奶娘，你说的这些，都是真的么？怎么跟师傅告诉我的一点也不一样...

**旁白**：朱小蝶有些愣怔...

**银雁婆婆**：唉，都是冤孽，冤孽啊！原本，你应该叫如心才对，柳如心，柳家的大小姐。夫人的掌上明珠呐。

**柳如意**：大娘，这些年我在药王谷生活，师傅就有说过，孪生胎是很正常的事情，才不是什么邪祟妖魔之说！

**柳如意**：这其中，肯定有什么猫腻！哼，本姑娘之后一定要把它查个水落石出！

**银雁婆婆**：总之知道如意你还活得好好的，老婆子我就放心了！

**银雁婆婆**：对了，还有这本书，叫什么《百药论》，也是小蝶他师傅留下的，好像也是你们那什么药王谷的东西，就交给你吧！

事件：阅历 4000；金钱 400；百药论·下卷 × 1；残缺的玉佩 × -1

→ Lua 内支线跳转（条件见原文）：ywg_secback / 22

事件：事件指令 · branchSign

### 当前阶段的其他 NPC 对白

**朱小蝶**：哼，奶娘喜欢你，我可不喜欢你！

**银雁婆婆**：真想不到我还能见到如意你啊！真是老爷夫人保佑哟！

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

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


## 阶段 22 · 去洛阳打听有关柳家当年落败的更多内情

原任务名：双生之祸  
原交互题：

去洛阳打听有关柳家当年落败的更多内情
已打听：ywg_news/4

来源：`src/app/story/branch/ywg_secback_22.lua`

### 当前阶段的其他 NPC 对白

**银雁婆婆**：唉，柳家，柳家...

### 状态监听与完成检测

条件：状态条件：GetP('ywg_news')==4

**满足后触发**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：ywg_secback / 23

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

### 关联交互 · 30390_8.lua · 段 1

**蔡半仙**：〔称呼·102〕找本半仙可是要打听何事？

**同胞之女** · 状态条件：GetBranchStep('ywg_secback')==22 and GetP('ywg_twins')>=1 and GetP('ywg_news1')==0

**蔡半仙**：男为阳，女为阴，若是双生之女，则阴气大盛，恐有大凶之兆啊！

**你放屁！**

**蔡半仙**：哼，本半仙这几十年的金字招牌岂是凭空吹出来的！

**柳如意**：就是你这个臭老头！胡乱编些什么怪力乱神之说，害得世人都以为我们柳家落败是气运所致！

**蔡半仙**：哼！本半仙一向料事如神，若没有本半仙，恐怕当年柳家早一个活口都留不下！

**此话何讲？**

**蔡半仙**：不过是个外强中干的大户人家，表面看着风生水起，其实当年柳家早就暗中被洛帮和其他大大小小的势力盯上了。

**蔡半仙**：若没有本半仙的配合，你以为柳家会只死了一个柳鸿文？

**蔡半仙**：还能轮得到现在来这里质问本半仙？

**蔡半仙**：破财消灾的道理懂吗，柳家散财，才使这灾祸不至于那么严重，不然只会更惨！

> 提示：蔡半仙振振有词

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 30420_8.lua · 段 1

**王老爷子**：〔称呼·102〕可想打听什么？

**柳家之祸** · 状态条件：GetBranchStep('ywg_secback')==22 and GetP('ywg_twins')>=1

条件：状态条件：GetP('ywg_news')==3

**条件成立**

**旁白**：你将城中打听到的消息叽里呱啦说了一遍，请求王老爷子能讲讲有关柳家的事情...

**王老爷子**：罢了，既然如此，老夫就告诉你们吧...

**王老爷子**：柳兄杀女，只是为了保护妻女故意放出去的假消息罢了...

**王老爷子**：若非如此，洛帮那群打手也不会就此罢手，柳夫人也不会成功让老仆带走你们了...

**王老爷子**：唉...柳兄聪明一世，唯一的错误就是不该救下了洛帮那个臭小子！更不该在做这一切的时候都不与柳夫人商议！

**柳如意**：这么说...我爹，其实是为了保护我和我娘才...

**王老爷子**：唉...既成之事老夫也不想再多说了...可怜柳兄一代风云人物，只落得被仇杀龙泉的下场...

**王老爷子**：对了，洛阳东北扬威镖局对面便是柳家旧宅，离开洛阳前，柳兄交给了我一把钥匙。

**王老爷子**：这钥匙能打开宅院靠北那间屋子东墙脚下的地窖，里面是他保下的一些钱财，本来说是要赠予老夫，老夫就物归原主，交给柳姑娘了。

事件：钥匙 × 1

→ Lua 内支线跳转（条件见原文）：ywg_secback / 23

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

条件：状态条件：GetP('ywg_news4')>=1

**条件成立**

**王老爷子**：〔称呼·102〕莫要再问了，过去之事，老夫不想再提了...

**条件不成立**

**王老爷子**：〔称呼·102〕问这做什么？本老爷什么也不知道。

**柳如意**：王老爷，我是柳家人，您知道些什么，拜托告知一二吧！

**王老爷子**：你...你是柳兄的女儿？！

**王老爷子**：不...此事已过去多年，就让它烂在过去吧...

事件：状态更新（原文可查）

> 提示：王老爷子似乎讳莫如深

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

### 关联交互 · 30490_8.lua · 段 1

**陈掌柜**：〔称呼·102〕可想打听什么？

**柳家之祸** · 状态条件：GetBranchStep('ywg_secback')==22 and GetP('ywg_twins')>=1 and GetP('ywg_news2')==0

**陈掌柜**：柳家？（陈掌柜压低了声音）这可是当年轰动洛阳城的一件大事！

**陈掌柜**：都说柳家早年有财神庇佑，撞了大运，赚得盆满钵满，直到柳家夫人诞下双生女，才开始霉运当头！

**陈掌柜**：不过这些都是市井流言罢了，真正的原因...（陈掌柜小心翼翼地四下张望了一下）..

**陈掌柜**：...其实是柳老爷被洛帮设了局，被迫欠下了大批赌债，还把妻儿都押出去了！

**陈掌柜**：在下知道这些，也是因为前几年洛帮大帮主离世，城里头渐渐不再受他们盘剥，才有人敢把这些事透露出来一二！

**陈掌柜**：对了，可别说出去这事是我告诉你的啊！

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 30540_8.lua · 段 1

**张霸天**：嗯？想找我打听什么？

**柳家之祸** · 状态条件：GetBranchStep('ywg_secback')==22 and GetP('ywg_twins')>=1 and GetP('ywg_news3')==0

**张霸天**：你还别说，这算是我们洛帮干过的一票大事！

**张霸天**：当年老帮主足智多谋，布局环环相扣，几乎神不知鬼不觉就吞掉了柳家的家财！

**张霸天**：那人逃到龙泉又怎样，还不是被老帮主手下一击毙命！

> 提示：张霸天得意非常

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 32010_8.lua · 段 1

**朱小蝶**：〔称呼·102〕找本姑娘是想要打听什么？

**奶娘**

**朱小蝶**：从我记事起，就只有奶娘一直照顾着我。

**朱小蝶**：她现在年纪大了行动不便，该换成我时常回来陪她了。

→ 转到本脚本第 1 段

**师傅**

**朱小蝶**：当年我和奶娘在青城山的小村落里染了瘟疫，是师傅将我从鬼门关拉了回来。

**朱小蝶**：师傅教我武功和人傀术，虽然他看上去有些可怕，但我觉得他肯定是有什么苦衷。

→ 转到本脚本第 1 段

**离开**

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 32012_8.lua · 段 1

**银雁婆婆**：〔称呼·102〕找老身是想要打听什么？

**虎毒食子** · 状态条件：GetBranchStep('ywg_secback')==22 and GetP('ywg_twins')==0

**银雁婆婆**：都说虎毒尚且不食子，老身直到现在也想不明白，当年老爷怎么就鬼迷了心窍，要找人毒害自己的亲生女儿呢！

**朱小蝶**：既然柳家的生意早年在洛阳做得风生水起，之前又说同胞姊妹的不祥之说站不住脚...

**柳如意**：那肯定是有人在暗中捣鬼！

**银雁婆婆**：唉，老身也想不明白，当年老爷怎么就怎么被那蔡半仙给迷了心窍，硬是听信他的鬼话买凶杀人呢！

**银雁婆婆**：生意越来越差那阵子，夫人还去请求当年跟柳家生意往来最多的古玩铺陈掌柜，王家王老爷子帮忙，结果还是无济于事...

**柳如意**：既然如此，看来我们有必要再去洛阳查查当初究竟发生了什么了！

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**朱小蝶**

**银雁婆婆**：小蝶这丫头，是我看着长大的，自从她十岁后，就没在我面前哭过了。

**银雁婆婆**：我一个老婆子也帮不上什么忙，只希望她能在江湖上多交些朋友吧。

→ 转到本脚本第 1 段

**柳如意**

**银雁婆婆**：知道如意现在还安好，老身也就放心了！

**银雁婆婆**：只是不知道夫人是否还在世，若是能再见到夫人，老身死也无憾了。

→ 转到本脚本第 1 段

**离开**

→ 结束本次交互；后续需按条件再次触发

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


## 阶段 23 · 去洛阳柳家旧宅地窖取走柳鸿文留下的钱财

原任务名：真相大白  
原交互题：

去洛阳柳家旧宅地窖取走柳鸿文留下的钱财

来源：`src/app/story/branch/ywg_secback_23.lua`

### 当前阶段的其他 NPC 对白

**银雁婆婆**：唉，柳家，柳家...

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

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

### 关联交互 · search_event_ly.lua · 段 1

条件：（位于ly（26,12）附近） 且 （状态条件：GetBranchStep('ywg_secback')==23）

**条件成立**

**旁白**：你在靠东墙的地下果然找到了一个上锁的地窖入口！

**进入**

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · search_event_ly_liujia.lua · 段 1

条件：位于ly_liujia（3,4）附近

**条件成立**

**旁白**：你在破旧的书架上发现了一本有些发霉的书册！

**翻看**

→ 穿插事件：src/app/story/event/book_liuhongwen.lua · [事件全文](events/a61aa85f61cead5d.md)

条件：状态条件：GetP('book_liuhongwen')==1 and GetBranchStep('ywg_secback')==23

**条件成立**

**柳如意**：原来...一切竟是如此么...

**柳如意**：爹爹当年，竟是为了骗过真正要杀我的人，才对外散布我们已经被他杀了的消息...

**柳如意**：我们柳家，在洛阳就这么消失的无影无踪了...

**柳如意**：还有娘，也不知还能不能在江湖上找到她的下落...

> 提示：柳如意怅然若失

**柳如意**：〔动态值：101〕，之后在江湖上行走，我们多留意留意吧，若是能因此找到娘亲，便太好了。

事件：阅历 4000；钥匙 × -1

■ Lua 内支线关闭（条件见原文）：ywg_secback

→ 结束本次交互；后续需按条件再次触发

**def**

条件：状态条件：GetP('book_liuhongwen')==1 and GetBranchStep('ywg_secback')==23

**条件成立**

**柳如意**：原来...一切竟是如此么...

**柳如意**：爹爹当年，竟是为了骗过真正要杀我的人，才对外散布我们已经被他杀了的消息...

**柳如意**：我们柳家，在洛阳就这么消失的无影无踪了...

**柳如意**：还有娘，也不知还能不能在江湖上找到她的下落...

> 提示：柳如意怅然若失

**柳如意**：〔动态值：101〕，之后在江湖上行走，我们多留意留意吧，若是能因此找到娘亲，便太好了。

事件：阅历 4000；钥匙 × -1

■ Lua 内支线关闭（条件见原文）：ywg_secback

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

### 关联交互 · 30477_8.lua · 段 1

**念云婆婆**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**念云婆婆**：他呀，哎哟，最早的跟着他老爹走南闯北做生意，赚了不少银两，就连扬威镖局，也沾了他家不少光呢！

**念云婆婆**：后来他在双王镇一带遇到了当地豪绅之女段芙歆一见钟情，便火速定亲在洛阳定居了。

**念云婆婆**：不过据说两人成亲没多久柳鸿文的生意就开始一落千丈了，后来更是连家产都变卖了也抵不了债。

**念云婆婆**：这人生的起起落落，真是变化无常呐。

→ 转到本脚本第 1 段

### 关联交互 · 30478_8.lua · 段 1

**王二柱**：〔称呼·102〕可想打听什么？

**柳鸿文** · 状态条件：GetBranchStep('ywg_secback')>=3

**王二柱**：对对对，这宅子以前的主人就叫柳鸿文，刚搬进来那会儿，我还在屋子里找到不少他署名的欠条呢！

**王二柱**：真不知道这位大老爷究竟干了什么，竟然能欠下这么多银两。

**王二柱**：至于其他的，我就不清楚了，〔称呼·102〕或许可以找城里头年长的人去问问。

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

### 关联交互 · 32010_8.lua · 段 1

**朱小蝶**：〔称呼·102〕找本姑娘是想要打听什么？

**奶娘**

**朱小蝶**：从我记事起，就只有奶娘一直照顾着我。

**朱小蝶**：她现在年纪大了行动不便，该换成我时常回来陪她了。

→ 转到本脚本第 1 段

**师傅**

**朱小蝶**：当年我和奶娘在青城山的小村落里染了瘟疫，是师傅将我从鬼门关拉了回来。

**朱小蝶**：师傅教我武功和人傀术，虽然他看上去有些可怕，但我觉得他肯定是有什么苦衷。

→ 转到本脚本第 1 段

**离开**

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 32012_8.lua · 段 1

**银雁婆婆**：〔称呼·102〕找老身是想要打听什么？

**虎毒食子** · 状态条件：GetBranchStep('ywg_secback')==22 and GetP('ywg_twins')==0

**银雁婆婆**：都说虎毒尚且不食子，老身直到现在也想不明白，当年老爷怎么就鬼迷了心窍，要找人毒害自己的亲生女儿呢！

**朱小蝶**：既然柳家的生意早年在洛阳做得风生水起，之前又说同胞姊妹的不祥之说站不住脚...

**柳如意**：那肯定是有人在暗中捣鬼！

**银雁婆婆**：唉，老身也想不明白，当年老爷怎么就怎么被那蔡半仙给迷了心窍，硬是听信他的鬼话买凶杀人呢！

**银雁婆婆**：生意越来越差那阵子，夫人还去请求当年跟柳家生意往来最多的古玩铺陈掌柜，王家王老爷子帮忙，结果还是无济于事...

**柳如意**：既然如此，看来我们有必要再去洛阳查查当初究竟发生了什么了！

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**朱小蝶**

**银雁婆婆**：小蝶这丫头，是我看着长大的，自从她十岁后，就没在我面前哭过了。

**银雁婆婆**：我一个老婆子也帮不上什么忙，只希望她能在江湖上多交些朋友吧。

→ 转到本脚本第 1 段

**柳如意**

**银雁婆婆**：知道如意现在还安好，老身也就放心了！

**银雁婆婆**：只是不知道夫人是否还在世，若是能再见到夫人，老身死也无憾了。

→ 转到本脚本第 1 段

**离开**

→ 结束本次交互；后续需按条件再次触发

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
