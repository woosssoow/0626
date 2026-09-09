# 狙杀-拘魂阁任务

任务标识：`day_JuHunGe` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/event/fight_JuHunGe.lua/1/2/2/2/3/2/win/3`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/fun/30942_2.lua/2/2/2/imp_yes/2`
- 显式开启调用：条件不成立：状态条件：GetRoleLevel(101) >= 100 and  GetP('lv_JuHunGe') ==5；来源 `src/app/story/fun/30942_2.lua/3/2/2/imp_yes/3/2/imp_no/1`
- 显式开启调用：状态条件：GetRoleLevel(101) >= 100 and  GetP('lv_JuHunGe') ==5；来源 `src/app/story/fun/30942_2.lua/3/2/2/imp_yes/3/2/imp_yes/1`

## 阶段 0 · 前往〔动态值：sta_GetOtherLocDesp('killer_JuHunGe')〕一带刺杀名叫sta_GetOtherNick('killer_JuHunGe')的江湖中人

原任务名：刺杀-拘魂阁任务  
原交互题：

前往〔动态值：sta_GetOtherLocDesp('killer_JuHunGe')〕一带刺杀名叫sta_GetOtherNick('killer_JuHunGe')的江湖中人
剩余时间：wait

来源：`src/app/story/branch/day_JuHunGe_0.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

事件：事件指令 · resetRecvTime

事件：事件指令 · clearPlayer

> 提示：超出时限，拘魂阁已收回暗杀任务

事件：状态更新（原文可查）

事件：事件指令 · setTime

条件：状态条件：GetOtherNick('killer_JuHunGe') == ' '

**满足后触发**

事件：事件指令 · resetRecvTime

事件：事件指令 · clearPlayer

> 提示：目标已转移，拘魂阁已收回暗杀任务

事件：状态更新（原文可查）

### 补充文本字段（含状态表达式）

> 提示：SetP('state_JuHunGe', 0 )  Message(' 可以接取新的拘魂任务了 ')


## 阶段 1 · 狙杀一名叫sta_GetOtherNick('killer_JuHunGe2')的江湖中人，此人将会在一炷香之后出现在loc_jhg一带

原任务名：狙杀-拘魂阁任务  
原交互题：

狙杀一名叫sta_GetOtherNick('killer_JuHunGe2')的江湖中人，此人将会在一炷香之后出现在loc_jhg一带
出现时间：wait

来源：`src/app/story/branch/day_JuHunGe_1.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

事件：事件指令 · resetRecvTime

条件：状态条件：GetPStr('loc_jhg') == '洛阳北门'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '南阳渡口'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '落霞镇破庙'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '华山村落'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '泰山斗母宫'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '姑苏寒山寺'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '杭州灵隐寺'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '衡山废弃村落'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '凤鸣集老君山'

**条件成立**

事件：状态更新（原文可查）

> 提示：目标已出现在loc_jhg一带，速速将其狙杀

→ 进入支线阶段：day_JuHunGe / 2

### 补充文本字段（含状态表达式）

> 提示：GetPStr('loc_jhg') == '凤鸣集老君山' 

> 提示：GetPStr('loc_jhg') == '洛阳北门' 

> 提示：GetPStr('loc_jhg') == '南阳渡口' 

> 提示：GetPStr('loc_jhg') == '落霞镇破庙' 

> 提示：GetPStr('loc_jhg') == '华山村落' 

> 提示：GetPStr('loc_jhg') == '泰山斗母宫' 

> 提示：GetPStr('loc_jhg') == '姑苏寒山寺' 

> 提示：GetPStr('loc_jhg') == '杭州灵隐寺' 

> 提示：GetPStr('loc_jhg') == '衡山废弃村落' 


## 阶段 2 · 名叫sta_GetOtherNick('killer_JuHunGe2')的江湖中人已出现在loc_jhg，迅速将其狙杀

原任务名：狙杀-拘魂阁任务  
原交互题：

名叫sta_GetOtherNick('killer_JuHunGe2')的江湖中人已出现在loc_jhg，迅速将其狙杀
剩余时间：wait

来源：`src/app/story/branch/day_JuHunGe_2.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

事件：事件指令 · resetRecvTime

事件：事件指令 · clearPlayer

> 提示：目标已离开，任务失败

事件：状态更新（原文可查）

事件：事件指令 · setTime

条件：状态条件：GetOtherNick('killer_JuHunGe2') == ' '

**满足后触发**

事件：事件指令 · resetRecvTime

事件：事件指令 · clearPlayer

> 提示：目标已转移，拘魂阁已收回暗杀任务

事件：状态更新（原文可查）

### 补充文本字段（含状态表达式）

> 提示：SetP('state_JuHunGe', 0 )  Message(' 可以接取新的拘魂任务了 ')


## 阶段 3 · 狙杀一名叫sta_GetOtherNick('killer_JuHunGe2')的江湖中人，此人出现在loc_jhg一带

原任务名：狙杀-拘魂阁任务  
原交互题：

狙杀一名叫sta_GetOtherNick('killer_JuHunGe2')的江湖中人，此人出现在loc_jhg一带

来源：`src/app/story/branch/day_JuHunGe_3.lua`

### 状态监听与完成检测

条件：状态条件：GetRoleLevel(101) >= 100 and  GetP('lv_JuHunGe') ==5

**满足后触发**

事件：事件指令 · resetRecvTime

条件：状态条件：GetPStr('loc_jhg') == '洛阳北门'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '南阳渡口'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '落霞镇破庙'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '华山村落'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '泰山斗母宫'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '姑苏寒山寺'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '杭州灵隐寺'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '衡山废弃村落'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetPStr('loc_jhg') == '凤鸣集老君山'

**条件成立**

事件：状态更新（原文可查）

> 提示：目标已出现在loc_jhg一带，速速将其狙杀

→ 进入支线阶段：day_JuHunGe / 4

### 补充文本字段（含状态表达式）

> 提示：GetPStr('loc_jhg') == '凤鸣集老君山' 

> 提示：GetPStr('loc_jhg') == '洛阳北门' 

> 提示：GetPStr('loc_jhg') == '南阳渡口' 

> 提示：GetPStr('loc_jhg') == '落霞镇破庙' 

> 提示：GetPStr('loc_jhg') == '华山村落' 

> 提示：GetPStr('loc_jhg') == '泰山斗母宫' 

> 提示：GetPStr('loc_jhg') == '姑苏寒山寺' 

> 提示：GetPStr('loc_jhg') == '杭州灵隐寺' 

> 提示：GetPStr('loc_jhg') == '衡山废弃村落' 


## 阶段 4 · 名叫sta_GetOtherNick('killer_JuHunGe2')的江湖中人出现在loc_jhg，迅速将其狙杀

原任务名：狙杀-拘魂阁任务  
原交互题：

名叫sta_GetOtherNick('killer_JuHunGe2')的江湖中人出现在loc_jhg，迅速将其狙杀
剩余时间：wait

来源：`src/app/story/branch/day_JuHunGe_4.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

事件：事件指令 · resetRecvTime

事件：事件指令 · clearPlayer

> 提示：目标已离开，任务失败

事件：状态更新（原文可查）

事件：事件指令 · setTime

条件：状态条件：GetOtherNick('killer_JuHunGe2') == ' '

**满足后触发**

事件：事件指令 · resetRecvTime

事件：事件指令 · clearPlayer

> 提示：目标已转移，拘魂阁已收回暗杀任务

事件：状态更新（原文可查）

### 补充文本字段（含状态表达式）

> 提示：SetP('state_JuHunGe', 0 )  Message(' 可以接取新的拘魂任务了 ')


## 阶段 100 · 目标已被击杀，回总部向公孙堂主交差

原任务名：拘魂阁任务  
原交互题：

目标已被击杀，回总部向公孙堂主交差

来源：`src/app/story/branch/day_JuHunGe_100.lua`

### 状态监听与完成检测

条件：玩家等级条件：200

**满足后触发**

### 关联交互 · walk_event_swz.lua · 段 1

条件：（状态条件：GetBranchStep('jhg_jyc') == 2 and GetBranchStep('day_JuHunGe') == 100） 且 （条件 5（详见原文））

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 1000**

→ 结束本次交互；后续需按条件再次触发

**原始分组 4000**

→ 穿插事件：src/app/story/event/swz_jyc.lua · [事件全文](events/37b64898a83f812d.md)

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 30942_3.lua · 段 1

**公孙雪柳**：不错，望你日后继续尽心为阁主效力。

条件：状态条件：GetP('state_JuHunGe') == 1

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('state_JuHunGe') == 2

**条件成立**

条件：状态条件：GetRoleLevel(101) >= 100

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

■ 关闭支线（原指令 branchClose）：day_JuHunGe

事件：状态更新（原文可查）

> 提示：你获得了sta_GetP('gx_JuHunGe_temp')拘魂阁贡献
