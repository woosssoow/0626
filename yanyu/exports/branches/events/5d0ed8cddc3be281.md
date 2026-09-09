# src/app/story/event/home_horse01.lua

## 剧情段 1

条件：状态条件：GetServerP('fn_jiayuan') ==1

**条件不成立**

> 提示：功能暂未开放

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：IsMaster()== 1

**条件不成立**

> 提示：你非家宅主人

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('horse_at_home01') == 0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('horse_at_home01') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('horse_at_home01') == 2

**条件成立**

事件：状态更新（原文可查）

**栓马桩**：这是马厩中用来栓马的石桩，此时sta_GetPStr('dec_horse_at_home01')，sta_GetPStr('dec_home_youli_zt01')。

**派遣游历** · 状态条件：GetP('horse_at_home01') == 0

条件：状态条件：GetP('home_majiu_day') >= 4

**条件成立**

> 提示：今日游历已达上限

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('home_majiu_day') == 0

**条件成立**

**旁白**：今日第一次外出游历，需带上2两银子盘缠费。

**没问题**

条件：状态条件：GetP(3001) >= 2000

**条件成立**

→ 转到本脚本第 2 段

**条件不成立**

> 提示：需要2两银子用作盘缠

→ 结束本次交互；后续需按条件再次触发

**考虑一下**

→ 转到本脚本第 1 段

条件：状态条件：GetP('home_majiu_day') == 1

**条件成立**

**旁白**：今日第二次外出游历，需带上4两银子盘缠费。

**没问题**

条件：状态条件：GetP(3001) >= 4000

**条件成立**

→ 转到本脚本第 2 段

**条件不成立**

> 提示：需要4两银子用作盘缠

→ 结束本次交互；后续需按条件再次触发

**考虑一下**

→ 转到本脚本第 1 段

条件：状态条件：GetP('home_majiu_day') == 2

**条件成立**

**旁白**：今日第三次外出游历，第三次需带上20元宝购置游历文书，才可随心所欲前往各处。

**没问题**

→ 转到本脚本第 2 段

**考虑一下**

→ 转到本脚本第 1 段

条件：状态条件：GetP('home_majiu_day') == 3

**条件成立**

**旁白**：今日第四次外出游历，第四次需带上100元宝购置游历文书，才可随心所欲前往各处。

**没问题**

→ 转到本脚本第 2 段

**考虑一下**

→ 转到本脚本第 1 段

**游历归来** · 状态条件：GetP('horse_at_home01') == 2

**旁白**：马厩之中，sta_GetPStr('home_youli_name01')驾马外出游历刚刚归来，正拿着扫帚打扫身上尘土。见你过来，丢下扫帚微笑颔首示意，想要一吐经历。

**所见所闻**

**旁白**：你询向sta_GetPStr('home_youli_name01')一路所见所闻，你二人坐在马厩干草堆上，听sta_GetPStr('home_youli_name01')娓娓道来...1

条件：状态条件：GetP('home_youli_id01')== 10011

**条件成立**

**陈元封**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**陈元封**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**陈元封**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**陈元封**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**陈元封**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**陈元封**：对了，别看老陈出门这么久，可没忘了大伙。这些都是我在游历中寻到的。就交给〔称呼·102〕保管吧！

条件：状态条件：GetP('home_youli_id01')== 10012

**条件成立**

**苏念雪**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**苏念雪**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**苏念雪**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**苏念雪**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**苏念雪**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**苏念雪**：对了游历时，找到了不少好东西呐，肯定是送给最亲爱的〔称呼·102〕啊！

条件：状态条件：GetP('home_youli_id01')== 10013

**条件成立**

**厉若海**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**厉若海**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**厉若海**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**厉若海**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**厉若海**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**厉若海**：这次出门带了些小物件回来，你收下。

条件：状态条件：GetP('home_youli_id01')== 10014

**条件成立**

**田鹏**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**田鹏**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**田鹏**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**田鹏**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**田鹏**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**田鹏**：对了，游历途中收集了不少物件，都交给〔称呼·102〕保管吧。

条件：状态条件：GetP('home_youli_id01')== 10015

**条件成立**

**柳如意**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**柳如意**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**柳如意**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**柳如意**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**柳如意**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**柳如意**：出门在外也没忘记你们，找到了不少好东西呐，收下吧。

条件：状态条件：GetP('home_youli_id01')== 10024

**条件成立**

**陶渊溢**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**陶渊溢**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**陶渊溢**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**陶渊溢**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**陶渊溢**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**陶渊溢**：读万卷书行万里路，本次游历受益匪浅，感觉江山精彩，江湖更精彩啊...带回一些小物件赠予你，〔称呼·102〕收好。

条件：状态条件：GetP('home_youli_id01')== 10025

**条件成立**

**钟无月**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**钟无月**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**钟无月**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**钟无月**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**钟无月**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**钟无月**：对了，这些是战利品，送给你了。东西收下了，保证下次还得派我出去游历，外面太好玩了。

条件：状态条件：GetP('home_youli_id01')== 10026

**条件成立**

**旁白**：姜逸尘蹲下身子抱着膝盖，摸索着拾起了木棍，胡乱的画着什么，你竟然看懂了...

**旁白**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**旁白**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**旁白**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**旁白**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**旁白**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**旁白**：姜逸尘满头大汗丢下木棍，小心翼翼地摸索出几件东西，将此番游历收获递给了你。

条件：状态条件：GetP('home_youli_id01')== 10027

**条件成立**

**孟翔**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**孟翔**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**孟翔**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**孟翔**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**孟翔**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**孟翔**：对了，这是找到的宝贝，〔称呼·102〕请收下。

条件：状态条件：GetP('home_youli_id01')== 10028

**条件成立**

**拜妮娜**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**拜妮娜**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**拜妮娜**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**拜妮娜**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**拜妮娜**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**拜妮娜**：出去耍耍不错，就是有些人总是色眯眯的看我，索性便都杀了。这些是他们身上搜出来的。

条件：状态条件：GetP('home_youli_id01')== 10029

**条件成立**

**月蓉**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**月蓉**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**月蓉**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**月蓉**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**月蓉**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**月蓉**：回来时，有只仙鹤叼我绫罗，索性擒住卖了。换了些小玩意带给你。

条件：状态条件：GetP('home_youli_id01')== 10030

**条件成立**

**李一尘**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**李一尘**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**李一尘**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**李一尘**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**李一尘**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**李一尘**：近家时，和人拼酒赢了些小物件，你收下吧。这喝酒还能赢东西，真不错啊...

条件：状态条件：GetP('home_youli_id01')== 10031

**条件成立**

**商昊乾**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**商昊乾**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**商昊乾**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**商昊乾**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**商昊乾**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**商昊乾**：对了，路过商家堡，顺了点家里东西带给你，收下吧。

条件：状态条件：GetP('home_youli_id01')== 10032

**条件成立**

**秦无双**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**秦无双**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**秦无双**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**秦无双**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**秦无双**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**秦无双**：归途中和人比试赢了些物件，〔称呼·102〕收下吧。

条件：状态条件：GetP('home_youli_id01')== 10033

**条件成立**

**拓拔浚**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**拓拔浚**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**拓拔浚**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**拓拔浚**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**拓拔浚**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**拓拔浚**：归来时有几个人想抓我去挖矿，被我打的嗷嗷叫！这些东西是从他们身上搜下来的。

条件：状态条件：GetP('home_youli_id01')== 10034

**条件成立**

**凌烟**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**凌烟**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**凌烟**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**凌烟**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**凌烟**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**凌烟**：临家时，杀了一些土匪，抢了一些东西，我留着没什么用，都给你吧。

条件：状态条件：GetP('home_youli_id01')== 10037

**条件成立**

**夜无幽**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**夜无幽**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**夜无幽**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**夜无幽**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**夜无幽**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**夜无幽**：哦对了，一些女人送我了不少物件，我不稀罕，你留着吧。

条件：状态条件：GetP('home_youli_id01')== 10038

**条件成立**

**杨延轩**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**杨延轩**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**杨延轩**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**杨延轩**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**杨延轩**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**杨延轩**：归来途中与人比试赢来了些小东西，由〔称呼·102〕保管吧。

条件：状态条件：GetP('home_youli_id01')== 10039

**条件成立**

**沙孤兰**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**沙孤兰**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**沙孤兰**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**沙孤兰**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**沙孤兰**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**沙孤兰**：对了，从欺辱良家妇女的贼人身上搜来了一些物件，我不喜欢，你收着吧。

条件：状态条件：GetP('home_youli_id01')== 10040

**条件成立**

**丁小飞**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**丁小飞**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**丁小飞**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**丁小飞**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**丁小飞**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**丁小飞**：下次可不出去了，顺了点东西，被一伙人追了三天三夜，给你了〔称呼·102〕，这些东西我是不敢拿了。

条件：状态条件：GetP('home_youli_id01')== 10041

**条件成立**

**桃花**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**桃花**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**桃花**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**桃花**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**桃花**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**桃花**：诺，寻到了一些稀罕物，交予你保管吧。

条件：状态条件：GetP('home_youli_id01')== 10042

**条件成立**

**巫灵儿**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**巫灵儿**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**巫灵儿**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**巫灵儿**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**巫灵儿**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**巫灵儿**：归来时，几个坏家伙心机不纯，我用蛊把他们都放倒了，这些东西是他们给我的补偿，〔称呼·102〕收下吧。

条件：状态条件：GetP('home_youli_id01')== 10044

**条件成立**

**火工老僧**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**火工老僧**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**火工老僧**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**火工老僧**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**火工老僧**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**火工老僧**：对了，老僧拜访老东家，获赠了一些物件，赠予〔称呼·102〕吧。

条件：状态条件：GetP('home_youli_id01')== 10045

**条件成立**

**丐武圣**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**丐武圣**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**丐武圣**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**丐武圣**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**丐武圣**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**丐武圣**：嘿嘿，老乞丐这一路可是收获满满啊，不光没饿到，还乞讨到了一些稀罕物件，〔称呼·102〕收着，没了我再去讨！

条件：状态条件：GetP('home_youli_id01')== 10046

**条件成立**

**萧佩吟**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**萧佩吟**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**萧佩吟**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**萧佩吟**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**萧佩吟**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**萧佩吟**：归来途中，与人音斗得了些馈赠，〔称呼·102〕替我保管吧。

条件：状态条件：GetP('home_youli_id01')== 10047

**条件成立**

**净**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**净**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**净**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**净**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**净**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**净**：归来时与人比试剑术，得了些彩头，你收着。

条件：状态条件：GetP('home_youli_id01')== 10048

**条件成立**

**杜月寒**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**杜月寒**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**杜月寒**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**杜月寒**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**杜月寒**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**杜月寒**：对了，有几个大酒鬼非要和我摇骰子，那他们是我对手吗？直接赢了一些小东西献给〔称呼·102〕。

条件：状态条件：GetP('home_youli_id01')== 10050

**条件成立**

**薛龙城**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**薛龙城**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**薛龙城**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**薛龙城**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**薛龙城**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**薛龙城**：哼，归来途中，有人找麻烦，直接杀了。这些是他们求饶时献上的物件，送你吧。

条件：状态条件：GetP('home_youli_id01')== 10052

**条件成立**

**南知意**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事哦。

**南知意**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**南知意**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**南知意**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**南知意**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**南知意**：出去耍了一圈很开心，还顺路拜访了几位和爹爹要好的白胡子爷爷。

条件：状态条件：GetP('home_youli_id01')== 10053

**条件成立**

**小孟**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**小孟**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**小孟**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**小孟**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**小孟**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**小孟**：下次我们一起出门吧，在下再也不想独自一人了。

条件：状态条件：GetP('home_youli_id01')== 10055

**条件成立**

**白鹭**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**白鹭**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**白鹭**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**白鹭**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**白鹭**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**白鹭**：对了，归来途中碰到几个商队，捞了点好处，都给你吧。

条件：状态条件：GetP('home_youli_id01')== 10056

**条件成立**

**司徒宇**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**司徒宇**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**司徒宇**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**司徒宇**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**司徒宇**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**司徒宇**：想不到除了雪山外，还有如此好风光，游历...真是一件令人增长见识的好事。

条件：状态条件：GetP('home_youli_id01')== 10057

**条件成立**

**于小雪**：我跟你讲吼，游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**于小雪**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**于小雪**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**于小雪**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**于小雪**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**于小雪**：想不到现在的世界是如此摸样，真期待下一次游历。

条件：状态条件：GetP('home_youli_id01')== 10058

**条件成立**

**李大吉**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**李大吉**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**李大吉**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**李大吉**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**李大吉**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**李大吉**：中原之地不同家乡，风光各异。期待下一次游历。

条件：状态条件：GetP('home_youli_id01')== 10059

**条件成立**

**央蛮**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**央蛮**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**央蛮**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**央蛮**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**央蛮**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**央蛮**：中原之地不同家乡，风光各异。期待下一次游历。

条件：状态条件：GetP('home_youli_id01')== 10060

**条件成立**

**步惊云**：游历至〔动态值：sta_GetPStr('place_youli_home01')〕附近时发现了一件趣事。

**步惊云**：〔动态值：sta_GetPStr('encounter_youli_home01')〕。

**步惊云**：〔动态值：sta_GetPStr('result_youli_home01')〕。

**步惊云**：〔动态值：sta_GetPStr('sinian_youli_home01')〕。

**步惊云**：〔动态值：sta_GetPStr('xiuwei_youli_home01')〕。

**步惊云**：既然来此，便想在多了解了解此地。

**稍后倾听**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP('home_youli_id01') == 10011 or GetP('home_youli_id01')== 10012 or GetP('home_youli_id01')== 10013  or GetP('home_youli_id01')== 10014 or GetP('home_youli_id01')== 10015 or GetP('home_youli_id01')== 10024  or GetP('home_youli_id01')== 10025  or GetP('home_youli_id01')== 10026 or GetP('home_youli_id01')== 10027  or GetP('home_youli_id01')== 10037  or GetP('home_youli_id01')== 10039  or GetP('home_youli_id01')== 10040  or GetP('home_youli_id01')== 10047

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetP('home_youli_id01') )〕回归队伍

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**观察**

条件：状态条件：GetP('horse_at_home01') == 1

**条件成立**

**旁白**：马儿不在马厩之中，sta_GetPStr('home_youli_name01')驾马外出游历中，大概sta_math.round( GetTimerRemain('travel_time_home01')/60 )分钟归来。

→ 转到本脚本第 1 段

**条件不成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 1000**

**旁白**：枣红色的皮肤，棕红色的马鬃，棕红色的马脸上有着三道乳白色纹路。是叫它小红？还是叫它白三更贴切一点呐？

**原始分组 1000 **

**旁白**：马儿瘫坐在干草垫上，把拴马桩都拉的有些倾斜，而它努力的用马嘴够着自己的后蹄，时不时的舔上一口。

**原始分组 1000  **

**旁白**：你看着马儿，马儿歪着头看着你，马眼滴溜溜的乱转，你不知它在想什么，它不知你在想什么。

**原始分组 1000   **

**旁白**：微风吹来，马鬃飞扬，你突然想起一首歌：让我们红尘作伴活的潇潇洒洒，策马奔腾共享人世繁华。

→ 转到本脚本第 1 段

**离开**

→ 结束本次交互；后续需按条件再次触发

## 剧情段 2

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

→ 穿插事件：src/app/story/event/travel_speak.lua · [事件全文](./b4c51f47d1898cdd.md)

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

条件：状态条件：GetP('aa1','temp') == 1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 GetP('aa1_8101','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('aa1_8102','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('aa1_8141','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('aa1_8143','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('aa1_8145','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('aa1_8181','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('bb1','temp')  == 1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 GetP('bb1_8162','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('bb1_8163','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('bb1_8164','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('bb1_8165','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('bb1_8166','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('bb1_8197','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('bb1_8198','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('bb1_8199','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('cc1','temp') == 1

**条件成立**

条件：事件执行分支 · seedkeyroll

**原始执行分组 · seedkeyroll/GetP('cc1_2607','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('cc1_2625','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('cc1_2644','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('cc1_3048','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('cc1_3051','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('cc1_3053','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('dd1','temp') == 1

**条件成立**

条件：事件执行分支 · seedkeyroll

**原始执行分组 · seedkeyroll/GetP('dd1_2000','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('dd1_2002','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('dd1_2004','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('dd1_8126','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('dd1_8127','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('dd1_8128','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('dd1_8268','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('zz1','temp') == 1

**条件成立**

条件：事件执行分支 · seedkeyroll

**原始执行分组 · seedkeyroll/GetP('zz1_8270','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('zz1_8271','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始执行分组 · seedkeyroll/GetP('zz1_8272','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('zz1_drawing01','temp') == 8270

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('zz1_drawing01','temp') == 8271

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('zz1_drawing01','temp') == 8272

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('ee1','temp')  == 1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 GetP('ee1_3201','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ee1_3202','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ee1_3204','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ee1_3206','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ee1_3207','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ee1_3208','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('ff1','temp')  == 1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 GetP('ff1_3905','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ff1_3909','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ff1_3912','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ff1_3919','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ff1_3928','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ff1_3933','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ff1_3934','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ff1_3935','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('gg1','temp')  == 1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 GetP('gg1_2001','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('gg1_3021','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('gg1_3022','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('gg1_3023','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('gg1_3024','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('gg1_3027','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('gg1_3028','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('kk1','temp')  == 1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 GetP('kk1_3575','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('kk1_3576','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('kk1_3577','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('kk1_3578','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('kk1_3579','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('kk1_3583','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('kk1_3589','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('ll1','temp')  == 1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 GetP('ll1_3071','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ll1_3072','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ll1_3073','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ll1_3074','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ll1_3075','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ll1_3076','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ll1_3077','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('ll1_3080','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('mm1','temp')  == 1

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 GetP('mm1_3011','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('mm1_3012','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('mm1_3013','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('mm1_3014','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('mm1_3015','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('mm1_3016','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('mm1_3017','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

**原始分组 GetP('mm1_3018','temp')**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 2

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 3

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 4

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('home_youli_lv','temp') == 5

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 100**

事件：状态更新（原文可查）

**原始分组 101**

事件：状态更新（原文可查）

**原始分组 102**

事件：状态更新（原文可查）

**原始分组 103**

事件：状态更新（原文可查）

**原始分组 104**

事件：状态更新（原文可查）

**原始分组 105**

事件：状态更新（原文可查）

**原始分组 106**

事件：状态更新（原文可查）

**原始分组 107**

事件：状态更新（原文可查）

**原始分组 108**

事件：状态更新（原文可查）

**原始分组 109**

事件：状态更新（原文可查）

**原始分组 110**

事件：状态更新（原文可查）

**原始分组 111**

事件：状态更新（原文可查）

**原始分组 112**

事件：状态更新（原文可查）

**原始分组 113**

事件：状态更新（原文可查）

**原始分组 114**

事件：状态更新（原文可查）

**原始分组 115**

事件：状态更新（原文可查）

**原始分组 116**

事件：状态更新（原文可查）

**原始分组 117**

事件：状态更新（原文可查）

**原始分组 118**

事件：状态更新（原文可查）

**原始分组 119**

事件：状态更新（原文可查）

**原始分组 120**

事件：状态更新（原文可查）

**原始分组 121**

事件：状态更新（原文可查）

**原始分组 122**

事件：状态更新（原文可查）

**原始分组 123**

事件：状态更新（原文可查）

**原始分组 124**

事件：状态更新（原文可查）

**原始分组 125**

事件：状态更新（原文可查）

**原始分组 126**

事件：状态更新（原文可查）

**原始分组 127**

事件：状态更新（原文可查）

**原始分组 128**

事件：状态更新（原文可查）

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 100**

事件：状态更新（原文可查）

**原始分组 101**

事件：状态更新（原文可查）

**原始分组 102**

事件：状态更新（原文可查）

**原始分组 103**

事件：状态更新（原文可查）

**原始分组 104**

事件：状态更新（原文可查）

**原始分组 105**

事件：状态更新（原文可查）

**原始分组 106**

事件：状态更新（原文可查）

**原始分组 107**

事件：状态更新（原文可查）

**原始分组 108**

事件：状态更新（原文可查）

**原始分组 109**

事件：状态更新（原文可查）

**原始分组 110**

事件：状态更新（原文可查）

**原始分组 111**

事件：状态更新（原文可查）

**原始分组 112**

事件：状态更新（原文可查）

**原始分组 113**

事件：状态更新（原文可查）

**原始分组 114**

事件：状态更新（原文可查）

**原始分组 115**

事件：状态更新（原文可查）

**原始分组 116**

事件：状态更新（原文可查）

**原始分组 117**

事件：状态更新（原文可查）

**原始分组 118**

事件：状态更新（原文可查）

**原始分组 119**

事件：状态更新（原文可查）

**原始分组 120**

事件：状态更新（原文可查）

**原始分组 121**

事件：状态更新（原文可查）

**原始分组 122**

事件：状态更新（原文可查）

**原始分组 123**

事件：状态更新（原文可查）

**原始分组 124**

事件：状态更新（原文可查）

**原始分组 125**

事件：状态更新（原文可查）

**原始分组 126**

事件：状态更新（原文可查）

**原始分组 127**

事件：状态更新（原文可查）

**原始分组 128**

事件：状态更新（原文可查）

**原始分组 129**

事件：状态更新（原文可查）

**原始分组 130**

事件：状态更新（原文可查）

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 100**

事件：状态更新（原文可查）

**原始分组 101**

事件：状态更新（原文可查）

**原始分组 102**

事件：状态更新（原文可查）

**原始分组 103**

事件：状态更新（原文可查）

**原始分组 104**

事件：状态更新（原文可查）

**原始分组 105**

事件：状态更新（原文可查）

**原始分组 106**

事件：状态更新（原文可查）

**原始分组 107**

事件：状态更新（原文可查）

**原始分组 108**

事件：状态更新（原文可查）

**原始分组 109**

事件：状态更新（原文可查）

**原始分组 110**

事件：状态更新（原文可查）

**原始分组 111**

事件：状态更新（原文可查）

**原始分组 112**

事件：状态更新（原文可查）

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 100**

事件：状态更新（原文可查）

**原始分组 101**

事件：状态更新（原文可查）

**原始分组 102**

事件：状态更新（原文可查）

**原始分组 103**

事件：状态更新（原文可查）

**原始分组 104**

事件：状态更新（原文可查）

**原始分组 105**

事件：状态更新（原文可查）

**原始分组 106**

事件：状态更新（原文可查）

**原始分组 107**

事件：状态更新（原文可查）

**原始分组 108**

事件：状态更新（原文可查）

**原始分组 109**

事件：状态更新（原文可查）

**原始分组 110**

事件：状态更新（原文可查）

**原始分组 111**

事件：状态更新（原文可查）

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 150**

事件：状态更新（原文可查）

**原始分组 150 **

事件：状态更新（原文可查）

**原始分组 700**

条件：状态条件：GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01')) >= GetCurHomeLv()*15+10

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetWXXW ( GetP('home_youli_id01'), 1 ) == 1500  or  GetWXXW ( GetP('home_youli_id01'), 2 ) == 1500 or GetWXXW ( GetP('home_youli_id01'), 3 ) == 1500  or GetWXXW ( GetP('home_youli_id01'), 4 ) == 1500

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetWXXW ( GetP('home_youli_id01'), 1 ) < 50 or GetWXXW ( GetP('home_youli_id01'), 2 ) < 50 or GetWXXW ( GetP('home_youli_id01'), 3 )< 50 or GetWXXW ( GetP('home_youli_id01'), 4 )< 50

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetWXXW ( GetP('home_youli_id01'), 1 ) ~= 1500 and  GetWXXW ( GetP('home_youli_id01'), 1 ) >= 50 and GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01')) < GetCurHomeLv()*15+10  and  GetWeaponType(GetP('home_youli_id01')) == 1

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetWXXW ( GetP('home_youli_id01'), 2 ) ~= 1500 and  GetWXXW ( GetP('home_youli_id01'), 2 ) >= 50  and GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01'))< GetCurHomeLv()*15+10  and  GetWeaponType(GetP('home_youli_id01')) == 2

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetWXXW ( GetP('home_youli_id01'), 3 ) ~= 1500 and  GetWXXW ( GetP('home_youli_id01'), 3 ) >= 50 and GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01'))< GetCurHomeLv()*15+10  and  GetWeaponType(GetP('home_youli_id01')) == 3

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetWXXW ( GetP('home_youli_id01'), 4 ) ~= 1500 and  GetWXXW ( GetP('home_youli_id01'), 4 ) >= 50 and GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01')) < GetCurHomeLv()*15+10  and  GetWeaponType(GetP('home_youli_id01')) == 4

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetWXXW ( GetP('home_youli_id01'), 1 ) ~= 1500  and GetP('home_youli_max_xiuwei_'..GetP('home_youli_id01'))< GetCurHomeLv()*15+10  and  GetWeaponType(GetP('home_youli_id01')) == 0

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetP('home_youli_id01') )〕离开队伍驾马游历江湖...

事件：事件指令 · setTime

→ 结束本次交互；后续需按条件再次触发

## 补充文本字段（含状态表达式）

> 提示：SetPStr('dec_horse_at_home01', '马儿打着响鼻，暗戳戳的观察着你')SetPStr('dec_home_youli_zt01', '一人一马相视无语')

> 提示：SetPStr('dec_horse_at_home01', '拴马桩上没有栓马')SetPStr('dec_home_youli_zt01' , '应该是伙伴骑着马儿外出游历了')

> 提示：SetPStr('dec_horse_at_home01', '马儿吃着草料，歪着嘴咀嚼着')SetPStr('dec_home_youli_zt01' , '伙伴正在一旁用小扫帚打扫着身上尘土')

> 提示：'栓马桩'

> 提示：SetPStr('dec_home_youli_lv', '屈指可数，经验浅薄')

> 提示：SetPStr('dec_home_youli_lv', '有些经历，足以应付一般事件')

> 提示：SetPStr('dec_home_youli_lv', '经验充沛，或许能收集更多好东西')

> 提示：SetPStr('dec_home_youli_lv', '十分老道，能发现很多藏匿的好物件')

> 提示：SetPStr('dec_home_youli_lv', '如鱼虾入水般自在，定能收获颇丰')

> 提示：每日第1次刷新游历

> 提示：每日第2次刷新游历

> 提示：SetPStr('place_youli_home01','青城山飞泉沟')

> 提示：SetPStr('place_youli_home01','青城山千龙谷附近')

> 提示：SetPStr('place_youli_home01','衡山黑风岭')

> 提示：SetPStr('place_youli_home01','衡山回雁峰')

> 提示：SetPStr('place_youli_home01','恒山迷林')

> 提示：SetPStr('place_youli_home01','恒山三宵村')

> 提示：SetPStr('place_youli_home01','南岭九嶷山')

> 提示：SetPStr('place_youli_home01','南岭舂陵废墟')

> 提示：SetPStr('place_youli_home01','塞北塔格牧场')

> 提示：SetPStr('place_youli_home01','塞北龙城遗址')

> 提示：SetPStr('place_youli_home01','十方集沂漠石窟')

> 提示：SetPStr('place_youli_home01','十方集莎车绿洲')

> 提示：SetPStr('place_youli_home01','昆仑玉珠峰')

> 提示：SetPStr('place_youli_home01','昆仑四灵台')

> 提示：SetPStr('place_youli_home01','峨眉金顶')

> 提示：SetPStr('place_youli_home01','峨眉洗象池')

> 提示：SetPStr('place_youli_home01','华山紫气台')

> 提示：SetPStr('place_youli_home01','华山苍龙岭')

> 提示：SetPStr('place_youli_home01','祁连山古战场')

> 提示：SetPStr('place_youli_home01','祁连山醉龙潭')

> 提示：SetPStr('place_youli_home01','天山博格达峰')

> 提示：SetPStr('place_youli_home01','天山托木尔峰')

> 提示：SetPStr('place_youli_home01','塞北白马牧场')

> 提示：SetPStr('place_youli_home01','泉州近海渔村')

> 提示：SetPStr('place_youli_home01','南阳渡')

> 提示：SetPStr('place_youli_home01','龙泉镇桃花林')

> 提示：SetPStr('place_youli_home01','屋山雅女湖')

> 提示：SetPStr('place_youli_home01','双王镇断刀门遗址')

> 提示：SetPStr('place_youli_home01','长白山天池')

> 提示：SetPStr('encounter_youli_home01','遭遇恶匪拦路劫财，谨记路见不平一声吼，我嗷一嗓子恶匪便望风而逃，连草鞋都跑丢了')

> 提示：SetPStr('encounter_youli_home01','路遇一无名刀客，胡子拉碴，邋邋遢遢，一路相谈甚欢结伴而行三日之后才得知是女儿身')

> 提示：SetPStr('encounter_youli_home01','卷入一桩无头秘案，多日下来协助官府调查线索，最终齐力抓住了犯人，果然和我猜想的一样')

> 提示：SetPStr('encounter_youli_home01','看到一迷路泥猴，身上脏兮兮的，头上却有着三根向后长的汗毛，趁我不备偷走了我身上的五根香蕉，恼怒之下我给它阉了')

> 提示：SetPStr('encounter_youli_home01','遇见几位看起来面善的老农，随手花三文钱买了一颗苹果，却发现是一文钱一颗的梨')

> 提示：SetPStr('encounter_youli_home01','路遇花圃，本想采花带给你们，又怕破坏这一片宁静，被来迟的花农追着赶出花田，可能是我长相不凶，他并不害怕')

> 提示：SetPStr('encounter_youli_home01','一处人间仙境，泉水叮咚，风轻云淡，消汗洗脸后却发现上游几个农家子在小河边尿尿，还好刚才洗脸的时候没喝下去')

> 提示：SetPStr('encounter_youli_home01','遇见了两颗参天古树，挺直入云，好似要冲破天际一般，尝试着爬上分叉看看风景，奈何轻功不到家，滑下来吃了一嘴泥')

> 提示：SetPStr('encounter_youli_home01','遇两个小孩争论，一个说：太阳刚升起时离人近，中午时离人远，另一个说的我没听便走了，因小时候没上过私塾听不懂')

> 提示：SetPStr('encounter_youli_home01','救下了差点被淫贼凌辱的官家小姐，送她回家的路上这女子衣服总是系不好，眼睛水汪汪，还说自己没力气往我身上靠，应该是被淫贼吓坏了')

> 提示：SetPStr('encounter_youli_home01','看见了待宰的老黄牛流泪给老乡下跪求饶，本想感叹一下万物有灵，可惜晚饭在老乡家吃的土豆烧牛肉，没脸感叹了')

> 提示：SetPStr('encounter_youli_home01','帮助了一个小镖局击退山匪，老镖头六十好几，哭着握着我的手说把押送的货送我，转头一溜烟的和镖局的人跑没了，我...这是劫了个镖吗？')

> 提示：SetPStr('encounter_youli_home01','途经荒山废寺留宿时，结识一自称小倩的白衣姑娘，我二人秉烛夜谈，晨起之后发现这位姑娘不辞而别，却给我留下了一根盂兰花簪')

> 提示：SetPStr('encounter_youli_home01','遇到了鼎鼎大名的关东大侠偷食农人鸡子，看来江湖传言关东大侠为人正派行侠仗义之事应不符实啊')

> 提示：SetPStr('encounter_youli_home01','不知怎么撞见了官府车队，浩浩荡荡一长串，随行奴婢侍卫不下百人，好不气派，我足足看了半个时辰才知道是某位王爷的扈从车队')

> 提示：SetPStr('encounter_youli_home01','偶遇一刚入江湖游历的少年，誓言要当天下第一刀客，说要去落霞镇拜入天刀门下，我赶紧拦住了他，陈述利害，废了不少口舌。')

> 提示：SetPStr('encounter_youli_home01','碰见了一伙白马游侠行侠仗义，义救百姓于凶狠盗贼手中。这些游侠行事颇有古风，沿途也听到了不少百姓对其赞叹。')

> 提示：SetPStr('encounter_youli_home01','天突降暴雨，我紧躲于附近茶摊避雨，却碰见一位手持双锤的猛汉，暴躁的踏出茶摊举锤子骂天，随后‘咔嚓’一声，被雷劈死了。')

> 提示：SetPStr('encounter_youli_home01','偶遇一仙风道骨的老者垂钓，我端详其未挂鱼饵，离水面三尺。本想离去，此人却嘲讽一笑，我气不过一脚将其踢入水中。')

> 提示：SetPStr('encounter_youli_home01','碰见了一戴草帽的少年独身行走江湖，一番攀谈之后才知此人是泉州巨鲸帮帮主陆飞最小的弟子，此人性格开朗，目标远大，值得尊重。')

> 提示：SetPStr('encounter_youli_home01','途经一个荒野小村，发现村中无青壮，只留孤寡老者和稚童留守。受到热情招待后，第二天把全村的稻子都割了。')

> 提示：SetPStr('encounter_youli_home01','撞见了一场江湖搏斗，看了好一会才弄明白，原来是关于一碗豆腐脑甜口咸口的争论。我义不容辞选择帮助了甜口的。')

> 提示：SetPStr('encounter_youli_home01','撞见了一伙恶人欺负食铁兽，本想上去阻止此恶行，却看见食铁兽倒拔翠竹子，猛锤胸口，将那几个恶贼抡飞了，根本不需要我帮助。')

> 提示：SetPStr('encounter_youli_home01','遇见了以为好心的农户一家请我喝蘑菇汤，此汤鲜美，蘑菇口感软韧肥美。只不过之后几天看见人都是三个脑袋，周围五颜六色闪着光芒。')

> 提示：SetPStr('encounter_youli_home01','碰见了山路飙马车，俩马车一开始并驾齐驱，枣红色马儿更加强壮，逐渐拉开距离，随后黄马利用惯性转弯，压着水渠过弯赢得了此番比试。')

> 提示：SetPStr('encounter_youli_home01','碰见了附近山匪聚集一处推举领头人，本来想混顿好吃的，最后竟是我当上了这二十里山头的山大王，慌的我只吃了一根鸡腿便逃走了')

> 提示：SetPStr('encounter_youli_home01','撞见了江湖中行踪最为神秘的行脚商，我尾随其三天三夜，最后还是跟丢了在一个无名山脚之下。')

> 提示：SetPStr('encounter_youli_home01','途经一茶摊，旅途劳累点了一杯凉茶润喉，碰见一美艳丰润女子总是对着我这个方向眨眼睛，就是脑袋不好使，总是把茶水洒到衣襟上。')

> 提示：SetPStr('encounter_youli_home01','无意中找到了一个神秘洞穴，内壁有明显的人为凿刻痕迹，我深入其中果然找到了一个精美宝箱，里面确只有一串糖葫芦，气得我直接吃了。')

> 提示：SetPStr('encounter_youli_home01','瞧见了一位道长布道施粥，我在脸上摸了一把泥巴，将衣服弄皱，混了三碗菜粥，吃的肚子热乎乎的。')

> 提示：SetPStr('encounter_youli_home01','途径树林，被山中野猴子抢走了给你带的礼物，追了两天两夜才将这群猴子按住，夺回了礼物。')

> 提示：SetPStr('result_youli_home01','结果真是耐人寻味')

> 提示：SetPStr('result_youli_home01','场面好生有趣')

> 提示：SetPStr('result_youli_home01','个中曲折三言两语还是真说不清')

> 提示：SetPStr('result_youli_home01','真是从未见过如此光景')

> 提示：SetPStr('result_youli_home01','回头想来，倍感趣味')

> 提示：SetPStr('result_youli_home01','后来离开此地继续行程')

> 提示：SetPStr('result_youli_home01','也算明白了，一人走江湖还是要多加小心')

> 提示：SetPStr('result_youli_home01','这走江湖还真是什么事都能碰上呐')

> 提示：SetPStr('result_youli_home01','我可真了不起')

> 提示：SetPStr('result_youli_home01','结果在我意料之中')

> 提示：SetPStr('result_youli_home01','真希望你也能看到这一幕')

> 提示：SetPStr('result_youli_home01','总觉得这场面在何处见过')

> 提示：SetPStr('result_youli_home01','此事细细品来还颇有意外之点，待我回去我们慢慢细说')

> 提示：SetPStr('sinian_youli_home01','归途时一直在想，离开了几日，心中越发很想念你们，所以尽快归来了')

> 提示：SetPStr('sinian_youli_home01','出门在外时不知你们这几日在做什么，每一夜月亮好圆时都会感到惋惜，你们在身边就好了')

> 提示：SetPStr('sinian_youli_home01','几日游历下来，独身一人才感悟到原来生命并没有什么意义，但是活着的话就可能会遇见有意思的事')

> 提示：SetPStr('sinian_youli_home01','本来我是还想再往更北一点的地方游历，江湖上的人说那边四季常寒如冬，但太远了，会离你们太远的。所以下次我们一起去更北的地方看看吧')

> 提示：SetPStr('sinian_youli_home01','离开你们出门游历之后，才发觉自己竟然找不到北，看来还是需要你这个舵手。下次我们一起出去吧')

> 提示：SetPStr('sinian_youli_home01','几日游历下来，我原以为江湖人都受得了寂寞。现在方明白我们自从在一起闯荡江湖后，我便受不住寂寞了')

> 提示：SetPStr('sinian_youli_home01','几日游历后，想的最多的就是大伙一起肩并肩的日子，那真是令人开心啊')

> 提示：SetPStr('sinian_youli_home01','本来想写封夜信，告诸位安好的，但那一夜抬头望繁星明月，顿感孤静寂寥，便连夜赶路回来了')

> 提示：SetPStr('sinian_youli_home01','归途时，我已把沿途不错的风景和美食都记下了，有时间我们一起重走一遍，吃吃喝喝一下')

> 提示：SetPStr('sinian_youli_home01','游历最后几日一路向北，看不见尽头何在。心渐生恐惧，星夜兼程赶回来，看见你们才安下心来')

> 提示：SetPStr('sinian_youli_home01','对了刚出门前几天，我本打算给你们写信报平安的，但书信之时下雨了，滴滴答答，弄湿了纸张，模糊了字迹，便打消了念头')

> 提示：SetPStr('sinian_youli_home01','出来几日后，发现很不习惯一人吃饭，所以瘦了许多，大伙得请我好好吃一顿才可')

> 提示：SetPStr('xiuwei_youli_home01','此番游历还碰见了一个奇怪的老头，草鞋落于桥下我好心帮他拾起。他却又将鞋子丢下去，如此两次，我便没了耐性，置他不管。')

> 提示：SetPStr('xiuwei_youli_home01','此番游历归途碰见了一个蓬头垢面的老乞丐，捏着几十本‘武学秘籍’说要以十文钱一本卖给我，想骗我？我一本没买')

> 提示：SetPStr('xiuwei_youli_home01','此番游历，没碰见什么奇人异士，可能是常出远门，阅历多了，总感觉这些人没可学之处了')

> 提示：SetPStr('xiuwei_youli_home01','此番游历，去拜访几十年前江湖中鼎鼎大名的侠客，厚颜讨教几招，老侠客评我说此途已登峰造极，无可再精进半分可能了')

> 提示：SetPStr('xiuwei_youli_home01','此番游历，虽碰见了不少能人异士，但因自身修为有限，未能从讨教比斗中领悟一二')

> 提示：SetPStr('xiuwei_youli_home01','此番游历，无意中闯入地下角斗场，为了赚点盘缠，便报名参加了几场拳斗。几场下来得到了磨炼，拳法修为上有1点提升')

> 提示：SetPStr('xiuwei_youli_home01','此番游历，偶遇一绿藻头刀客，他左右手各持长刀，嘴叼一把紫色长刀，冲入匪阵转起道道刀光旋风，我观摩好一会，刀法修为上有1点提升')

> 提示：SetPStr('xiuwei_youli_home01','此番游历，偶遇一老道士，虽邋里邋遢醉醺醺，但耍起剑法来远超江湖中的剑法大家。我观摩好一会，剑法修为上有1点提升')

> 提示：SetPStr('xiuwei_youli_home01','此番游历，偶遇神秘枪客于竹林中舞枪如龙，交谈之下得知此人是王白石枪法师父，与其切磋，长兵修为上有1点提升')

> 提示：SetPStr('xiuwei_youli_home01','此番游历，碰见山中大虫为祸一方，便撸胳膊挽袖子，将大虫活活打死，拳法修为上有1点提升')

> 提示：Message('伙伴游历归来，此刻正在马厩中休憩')SetP('horse_at_home01',2) 
