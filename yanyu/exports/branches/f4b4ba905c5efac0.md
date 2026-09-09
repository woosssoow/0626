# 春露秋霜

任务标识：`swz_LiRuoHai3` · 其他／待分类  
归属状态：已确认触发地图  
触发地图：双王镇  
图鉴／事件参考归档：双王镇  
涉及地图：双王镇

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 地图触发配置：条件 22（详见原文）；来源 `src/app/story/branchTrigger/swz.lua/2`

## 阶段 0 · 静待七日

原任务名：春露秋霜  
原交互题：

静待七日

来源：`src/app/story/branch/swz_LiRuoHai3_0.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

事件：事件指令 · resetRecvTime

→ 进入支线阶段：swz_LiRuoHai3 / 1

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


## 阶段 1 · 春露秋霜

原任务名：春露秋霜  
原交互题：



来源：`src/app/story/branch/swz_LiRuoHai3_1.lua`

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

→ 进入支线阶段：swz_LiRuoHai3 / 2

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

### 关联交互 · walk_event_ly.lua · 段 1

条件：（条件 22（详见原文）） 且 （条件 5（详见原文）） 且 （状态条件：GetFavour(10013)>=50）

**条件成立**

→ 穿插事件：src/app/story/event/swz_LiRuoHai3.lua · [事件全文](events/2e62e5ed3781ce97.md)

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · walk_event_nyz.lua · 段 1

条件：（条件 22（详见原文）） 且 （条件 5（详见原文）） 且 （状态条件：GetFavour(10013)>=50）

**条件成立**

→ 穿插事件：src/app/story/event/swz_LiRuoHai3.lua · [事件全文](events/2e62e5ed3781ce97.md)

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · walk_event_swz.lua · 段 1

条件：（条件 22（详见原文）） 且 （条件 5（详见原文）） 且 （状态条件：GetFavour(10013)>=50）

**条件成立**

→ 穿插事件：src/app/story/event/swz_LiRuoHai3.lua · [事件全文](events/2e62e5ed3781ce97.md)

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


## 阶段 2 · 置办所需之物，随后前往厉若海义父的坟墓祭奠

原任务名：春露秋霜  
原交互题：

置办所需之物，随后前往厉若海义父的坟墓祭奠
玉兰花：6608/1
肉包：3813/3
曲酒：3206/5
纸钱：3729/50

来源：`src/app/story/branch/swz_LiRuoHai3_2.lua`

### 状态监听与完成检测

条件：状态条件：GetP(3206) >= 5 and GetP(3813) >= 3 and GetP(3729) >= 50 and GetP(6608) >= 1

**满足后触发**

> 提示：东西都置办齐了，前往厉景天所葬之处吧！

→ 进入支线阶段：swz_LiRuoHai3 / 3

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


## 阶段 3 · 前往双王镇厉景天坟墓处进行祭拜

原任务名：春露秋霜  
原交互题：

前往双王镇厉景天坟墓处进行祭拜

来源：`src/app/story/branch/swz_LiRuoHai3_3.lua`

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

→ 进入支线阶段：swz_LiRuoHai3 / 4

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

### 关联交互 · swz_DiLao_fenmu.lua · 段 1

**坟冢**：这是一方新坟，墓碑上刻着「义父厉景天之墓」几个字。

**祭拜** · （条件 5（详见原文）） 且 （状态条件：GetBranchStep('swz_LiRuoHai3') == 3）

**旁白**：厉若海对着坟墓跪了下去...1

→ 转到本脚本第 2 段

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


## 阶段 4 · 有人来到了断刀门遗址，不知是敌是友，先找个地方躲起来再做打算

原任务名：疑云初起  
原交互题：

有人来到了断刀门遗址，不知是敌是友，先找个地方躲起来再做打算

来源：`src/app/story/branch/swz_LiRuoHai3_4.lua`

### 剧情段 1

事件：状态更新（原文可查）

事件：事件指令 · weather

事件：人物出现或移动

### 剧情段 2

**旁白**：你们刚藏身好，就见一伙黑衣人来到了厉景天坟前...

**厉若海**：这伙人鬼鬼祟祟，不肯以真面目示人，显然是有所隐藏。

**厉若海**：咱们先静观其变，先听听他们究竟是什么来头。

**旁白**：于是你屏气凝神，侧耳倾听，果然一些对话便隐隐约约飘入了你的耳朵...

事件：状态更新（原文可查）

**黑衣人**：这坟上还有祭祀之物，显然是有人来过。

**黑衣人**：过些功夫，上山去那废墟之处再走一遭，看看四下有无那小子的踪迹！

**黑衣人**：诺。

**黑衣人**：诺！

**黑衣人**：哼，倘若再办不成此事，你们也当知晓，薛香主已没有多少耐心了！

事件：状态更新（原文可查）

**厉若海**：看来，这帮人是冲着我来的！

**厉若海**：既然如此，我们就乘其不备先下手为强罢！

→ 进入支线阶段：swz_LiRuoHai3 / 5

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


## 阶段 5 · 趁机擒住这伙来历不明的黑衣人

原任务名：疑云初起  
原交互题：

趁机擒住这伙来历不明的黑衣人

来源：`src/app/story/branch/swz_LiRuoHai3_5.lua`

### 剧情段 1

条件：条件 5（详见原文）

**条件不成立**

事件：状态更新（原文可查）

**旁白**：如今厉若海并不在队伍中，还是等他回来了再过去吧！

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('swz_LRH3' ) == 1

**条件成立**

**黑衣人**：方才侥幸让你逃走了，想不到你竟还敢回来！

→ 转到本脚本第 2 段

**黑衣人**：你！你是？！

**先发制人**

**厉若海**：当然是取你性命之人！

→ 转到本脚本第 2 段

### 剧情段 2

战斗：黑衣人

**战斗中**

条件：战斗第 1 回合，时点 3（原脚本值）

**条件成立**

条件：状态条件：GetStand(10013) >0

**条件不成立**

事件：事件指令 · b_addPartner

条件：（战斗第 1 回合，时点 3（原脚本值）） 且 （状态条件：GetP('swz_LRH3' ) == 0）

**条件成立**

事件：状态更新（原文可查）

**黑衣人**：不管你是谁？

**黑衣人**：既然来了，就不用走了！

条件：战斗第 None 回合，时点 4（原脚本值）

**条件成立**

**黑衣人**：咳..咳...

**黑衣人**：你...你为何不杀了我

事件：事件指令 · finishFight

**战斗胜利**

事件：人物出现或移动

→ 进入支线阶段：swz_LiRuoHai3 / 6

**战斗失败**

事件：进入战败处理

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


## 阶段 6 · 盘问

原任务名：疑云初起  
原交互题：盘问

盘问受伤倒地的黑衣人

来源：`src/app/story/branch/swz_LiRuoHai3_6.lua`

### 剧情段 1

**黑衣人**：要杀要剐，动刀便是！

**厉若海**：哼，我倒敬你是条汉子。

**厉若海**：若肯道出你口中那位“薛香主”的下落，我自会放你一条生路！

**黑衣人**：生路？哈哈...咳...咳...

### 剧情段 2

**黑衣人**：你还是一刀杀了我罢！

**不识抬举**

**黑衣人**：我早已身中血精冥蛊之毒，倘使三日之内得不到解药，便会全身溃烂而死。

**黑衣人**：与其到时遭受那万虫噬心之苦，不如你立时给我一刀来的痛快！

事件：状态更新（原文可查）

→ 转到本脚本第 2 段

**血精冥蛊** · 状态条件：GetP('a','temp') >= 1

**黑衣人**：你只消知道，冥蛊解药掌握在主人手中，众位兄弟只有赴汤蹈火，才能得到主人恩赐的圣药！

**黑衣人**：可如今我辜负了主人嘱托，只有...只有以死谢罪。

事件：状态更新（原文可查）

→ 转到本脚本第 2 段

**主人行踪** · 状态条件：GetP('b','temp') >= 1

**黑衣人**：哼，问多少遍都是一样的，我是不会告诉你的！

事件：状态更新（原文可查）

→ 转到本脚本第 2 段

**助其解蛊** · 状态条件：GetP('c','temp') >= 1

**厉若海**：倘若我们能助你除去蛊毒，又如何？

**黑衣人**：呵呵，莫要说笑了，这是我门内密术，你...你又怎会通晓祛蛊之法。

**厉若海**：你可是想明白了？

**旁白**：黑衣人盯着你和厉若海，冷笑了几声...1

**黑衣人**：不过，既然横竖都是死，信你一回那也无妨。倘使你能助我摆脱这冥蛊之毒，我自当知无不言。

**应下此事**

**黑衣人**：外伤内伤一并复发，我此刻是半步也走不了啦！劳你背我去一处偏僻之地先养养伤罢。

**黑衣人**：不过自然不能留在双王镇中，如有人寻来，我必死无疑。

事件：人物离开

> 提示：厉若海背起了黑衣人

**黑衣人**：轻...轻点...

**厉若海**：哼，少废话！

→ 开启关联支线：swz_LiRuoHai4 / 0

事件：事件指令 · branchHint

**再作考虑**

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**黑衣人**：...咳...咳咳...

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
