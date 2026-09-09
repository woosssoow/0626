# 【周年】一日客服

任务标识：`activity_NN` · 活动  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：调用点未写明额外条件，需结合所在交互；Lua 语句内调用：BranchOpen('activity_NN')（还需满足原代码条件）；来源 `src/app/story/fun/33933_8.lua/2/8`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；Lua 语句内调用：BranchOpenStep('activity_NN',0)（还需满足原代码条件）；来源 `src/app/story/fun/33933_8.lua/2/8`

## 阶段 0 · 帮NN代班一日，处理各种突发状况

原任务名：【周年】一日客服  
原交互题：

帮NN代班一日，处理各种突发状况
事件：〔动态值：lanjingdao_count_NN〕/1

来源：`src/app/story/branch/activity_NN_0.lua`

### 状态监听与完成检测

条件：状态条件：GetP('lanjingdao_count_NN') == 1

**满足后触发**

> 提示：NN回来了！

事件：状态更新（原文可查）

→ 进入支线阶段：activity_NN / 1

### 关联交互 · lanjing_refresh.lua · 段 1

条件：状态条件：GetServerP('zhounian_lanjing_shop') == 0 and (GetBranchStep('activity_photo') >=0 or GetBranchStep('activity_NN') >=0 or GetBranchStep('activity_NN_branch1') >=0 or GetBranchStep('activity_NN_branch2') >=0 or GetBranchStep('activity_NN_branch3') >=0 or GetBranchStep('activity_NN_branch4') >=0 or GetBranchStep('activity_guardian') >=0)

**条件成立**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：activity_photo

■ Lua 内支线关闭（条件见原文）：activity_NN

■ Lua 内支线关闭（条件见原文）：activity_NN_branch1

■ Lua 内支线关闭（条件见原文）：activity_NN_branch2

■ Lua 内支线关闭（条件见原文）：activity_NN_branch3

■ Lua 内支线关闭（条件见原文）：activity_NN_branch4

■ Lua 内支线关闭（条件见原文）：activity_guardian

### 关联交互 · lanjingdao_guitai.lua · 段 1

**旁白**：这是一张干净的台面，上面堆着小山高的簿子，墙上还挂着一块小黑板，划了不少正字，左边是好评，右边是差评。

**接待游客** · （状态条件：GetP( 'activity_NN_branch' ) == 0） 且 （状态条件：GetBranchStep( 'activity_NN' ) == 0）

条件：状态条件：GetP('activity_NN_start') == 0

**条件成立**

**旁白**：你坐到柜台后，发现面前摆着一本薄薄的册子，于是好奇地翻开簿子，只见写着：「客服守则」。

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 转到本脚本第 2 段


## 阶段 1 · 交谈

原任务名：【周年】一日客服  
原交互题：交谈

NN休假归来，结算奖励

来源：`src/app/story/branch/activity_NN_1.lua`

### 剧情段 1

**NN**：睡了一天，头终于不痛了！

**旁白**：NN恢复了往日的活力，元气满满地朝你比了个耶。

**NN**：真是辛苦你帮忙啦！让我瞧瞧完成得怎么样了！

**旁白**：NN查看起了留言板...1

条件：状态条件：GetP( '33933_start' ) == 1

**条件成立**

条件：事件执行分支 · addYanYuQian

**原始执行分组 · addYanYuQian/imp_fail**

事件：状态更新（原文可查）

> 提示：当前网络状况不佳，请检查网络后重新领取

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · addYanYuQian/imp_no**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：activity_NN

> 提示：你完成了一日客服活动！

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · addYanYuQian/imp_yes**

**NN**：看在你帮忙的份上，这十五枚蓝鲸币就作为感谢的奖励送给你吧！

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：activity_NN

> 提示：你完成了一日客服活动！

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP( '33933_start' ) == 2

**条件成立**

条件：事件执行分支 · addYanYuQian

**原始执行分组 · addYanYuQian/imp_fail**

事件：状态更新（原文可查）

> 提示：当前网络状况不佳，请检查网络后重新领取

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · addYanYuQian/imp_no**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：activity_NN

> 提示：你完成了一日客服活动！

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · addYanYuQian/imp_yes**

**NN**：看在你帮忙的份上，这十五枚蓝鲸币就作为感谢的奖励送给你吧！

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：activity_NN

> 提示：你完成了一日客服活动！

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP( '33933_start' ) == 3

**条件成立**

条件：事件执行分支 · addYanYuQian

**原始执行分组 · addYanYuQian/imp_fail**

事件：状态更新（原文可查）

> 提示：当前网络状况不佳，请检查网络后重新领取

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · addYanYuQian/imp_no**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：activity_NN

> 提示：你完成了一日客服活动！

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · addYanYuQian/imp_yes**

**NN**：看在你帮忙的份上，这十五枚蓝鲸币就作为感谢的奖励送给你吧！

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：activity_NN

> 提示：你完成了一日客服活动！

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetP( '33933_start' ) == 4

**条件成立**

条件：事件执行分支 · addYanYuQian

**原始执行分组 · addYanYuQian/imp_fail**

事件：状态更新（原文可查）

> 提示：当前网络状况不佳，请检查网络后重新领取

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · addYanYuQian/imp_no**

**NN**：看在你帮忙的份上，这十五枚蓝鲸币就作为感谢的奖励送给你吧！

条件：状态条件：GetP('activity_NN_good') == 4

**条件成立**

**NN**：对了，多亏你耐心解答，客服区的好评直线上升，看来这个月有小鸡腿了！这是额外的小礼物，送给你！

**收下**

**NN**：这是我在家做的小点心，龙须酥，很好吃！

事件：龙须酥 × 1

**推脱**

**NN**：哎呀，客气什么，拿着！

事件：龙须酥 × 1

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：activity_NN

> 提示：你完成了一日客服活动！

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · addYanYuQian/imp_yes**

**NN**：看在你帮忙的份上，这十五枚蓝鲸币就作为感谢的奖励送给你吧！

条件：状态条件：GetP('activity_NN_good') == 4

**条件成立**

**NN**：对了，多亏你耐心解答，客服区的好评直线上升，看来这个月有小鸡腿了！这是额外的小礼物，送给你！

**收下**

**NN**：这是我在家做的小点心，龙须酥，很好吃！

事件：龙须酥 × 1

**推脱**

**NN**：哎呀，客气什么，拿着！

事件：龙须酥 × 1

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：activity_NN

> 提示：你完成了一日客服活动！

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

### 当前阶段的其他 NPC 对白

**NN**：我回来啦~

### 补充文本字段（含状态表达式）

> 提示：一日客服奖励1

> 提示：您已领取过此次奖励，回档不可重复获得烟雨钱！

> 提示：一日客服奖励2

> 提示：一日客服奖励3

> 提示：一日客服奖励4

### 关联交互 · lanjing_refresh.lua · 段 1

条件：状态条件：GetServerP('zhounian_lanjing_shop') == 0 and (GetBranchStep('activity_photo') >=0 or GetBranchStep('activity_NN') >=0 or GetBranchStep('activity_NN_branch1') >=0 or GetBranchStep('activity_NN_branch2') >=0 or GetBranchStep('activity_NN_branch3') >=0 or GetBranchStep('activity_NN_branch4') >=0 or GetBranchStep('activity_guardian') >=0)

**条件成立**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：activity_photo

■ Lua 内支线关闭（条件见原文）：activity_NN

■ Lua 内支线关闭（条件见原文）：activity_NN_branch1

■ Lua 内支线关闭（条件见原文）：activity_NN_branch2

■ Lua 内支线关闭（条件见原文）：activity_NN_branch3

■ Lua 内支线关闭（条件见原文）：activity_NN_branch4

■ Lua 内支线关闭（条件见原文）：activity_guardian
