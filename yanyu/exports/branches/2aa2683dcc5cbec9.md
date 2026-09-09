# 苍狼书信CD

任务标识：`cl_messagesent` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

尚未确认入口，保留全文等待核对。

## 阶段 0 · 苍狼书信CD

原任务名：苍狼书信CD  
原交互题：



来源：`src/app/story/branch/cl_messagesent_0.lua`

### 状态监听与完成检测

条件：（状态条件：GetP('num_clmessage') == 1） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), 1}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 2） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'), GetP('rewardnum_cl2')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 3） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'),  GetP('rewardnum_cl2')},{GetP('reward_cl3'),  GetP('rewardnum_cl3')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 4） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'), GetP('rewardnum_cl2')},{GetP('reward_cl3'), GetP('rewardnum_cl3')},{GetP('reward_cl4'), GetP('rewardnum_cl4')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 5） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'), GetP('rewardnum_cl2')},{GetP('reward_cl3'), GetP('rewardnum_cl3')},{GetP('reward_cl4'), GetP('rewardnum_cl4')},{GetP('reward_cl5'), GetP('rewardnum_cl5')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

### 补充文本字段（含状态表达式）

> 提示：苍狼新血

> 提示：狼卫大人，见信好，属下今日游历至〔动态值：linecl_w1〕，路遇〔动态值：linecl_w2〕，〔动态值：linecl_w3〕，〔动态值：linecl_w4〕，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。

### 关联交互 · update_20200727_1.lua · 段 1

条件：状态条件：GetBranchStep ('cl_messagesent') >= 0

**条件成立**

■ 关闭支线（原指令 branchClose）：cl_messagesent

事件：状态更新（原文可查）

**来信**
{
  "item": "{{3738, 1}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，前几日属下游历山水之间多有怠惰，未能按时给狼卫大人邮寄书信，在此陪个不是，些许小礼还请狼卫大人笑纳。"
}


## 阶段 1 · 苍狼书信CD

原任务名：苍狼书信CD  
原交互题：



来源：`src/app/story/branch/cl_messagesent_1.lua`

### 状态监听与完成检测

条件：（状态条件：GetP('num_clmessage') == 1） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), 1}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 2） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'), GetP('rewardnum_cl2')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 3） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'),  GetP('rewardnum_cl2')},{GetP('reward_cl3'),  GetP('rewardnum_cl3')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 4） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'), GetP('rewardnum_cl2')},{GetP('reward_cl3'), GetP('rewardnum_cl3')},{GetP('reward_cl4'), GetP('rewardnum_cl4')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 5） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'), GetP('rewardnum_cl2')},{GetP('reward_cl3'), GetP('rewardnum_cl3')},{GetP('reward_cl4'), GetP('rewardnum_cl4')},{GetP('reward_cl5'), GetP('rewardnum_cl5')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

### 补充文本字段（含状态表达式）

> 提示：苍狼新血

> 提示：狼卫大人，见信好，属下今日游历至〔动态值：linecl_w1〕，路遇〔动态值：linecl_w2〕，〔动态值：linecl_w3〕，〔动态值：linecl_w4〕，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。

### 关联交互 · update_20200727_1.lua · 段 1

条件：状态条件：GetBranchStep ('cl_messagesent') >= 0

**条件成立**

■ 关闭支线（原指令 branchClose）：cl_messagesent

事件：状态更新（原文可查）

**来信**
{
  "item": "{{3738, 1}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，前几日属下游历山水之间多有怠惰，未能按时给狼卫大人邮寄书信，在此陪个不是，些许小礼还请狼卫大人笑纳。"
}


## 阶段 2 · 苍狼书信CD

原任务名：苍狼书信CD  
原交互题：



来源：`src/app/story/branch/cl_messagesent_2.lua`

### 状态监听与完成检测

条件：（状态条件：GetP('num_clmessage') == 1） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), 1}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 2） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'), GetP('rewardnum_cl2')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 3） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'),  GetP('rewardnum_cl2')},{GetP('reward_cl3'),  GetP('rewardnum_cl3')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 4） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'), GetP('rewardnum_cl2')},{GetP('reward_cl3'), GetP('rewardnum_cl3')},{GetP('reward_cl4'), GetP('rewardnum_cl4')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

条件：（状态条件：GetP('num_clmessage') == 5） 且 （条件 12（详见原文））

**满足后触发**

**来信**
{
  "item": "{{GetP('reward_cl1'), GetP('rewardnum_cl1')},{GetP('reward_cl2'), GetP('rewardnum_cl2')},{GetP('reward_cl3'), GetP('rewardnum_cl3')},{GetP('reward_cl4'), GetP('rewardnum_cl4')},{GetP('reward_cl5'), GetP('rewardnum_cl5')}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，属下今日游历至#linecl_w1#，路遇#linecl_w2#，#linecl_w3#，#linecl_w4#，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。"
}

■ 关闭支线（原指令 branchClose）：cl_messagesent

### 补充文本字段（含状态表达式）

> 提示：苍狼新血

> 提示：狼卫大人，见信好，属下今日游历至〔动态值：linecl_w1〕，路遇〔动态值：linecl_w2〕，〔动态值：linecl_w3〕，〔动态值：linecl_w4〕，属下不日便将返还苍狼，路上得幸拾取珍贵宝贝，特此发信寄至狼卫大人，祝安好。

### 关联交互 · update_20200727_1.lua · 段 1

条件：状态条件：GetBranchStep ('cl_messagesent') >= 0

**条件成立**

■ 关闭支线（原指令 branchClose）：cl_messagesent

事件：状态更新（原文可查）

**来信**
{
  "item": "{{3738, 1}}",
  "json": "SetP('read_clmessage',0)",
  "sender": "苍狼新血",
  "title": "狼卫大人，见信好，前几日属下游历山水之间多有怠惰，未能按时给狼卫大人邮寄书信，在此陪个不是，些许小礼还请狼卫大人笑纳。"
}
