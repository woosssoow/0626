# src/app/story/event/lsm_BiGuanShi.lua

## 剧情段 1

条件：状态条件：GetP('lv_LiuShanMen')>=3

**条件不成立**

> 提示：银牌名捕以上才可使用

**练功木人**：这是机门专门打造的练功用木人，全方位模拟人体要害与软硬程度，能够反馈给使用者更好的体验。desc_BiGuanShi

**观察** · 状态条件：GetP('work_LianGong') == 1

**旁白**：〔动态值：desc_BiGuanShi〕silentstart
时间已经过去了sta_math.round( GetP('continue_BiGuanShi')/60 )分钟。

→ 转到本脚本第 1 段

**练功** · 状态条件：GetP('work_LianGong') == 0

条件：状态条件：GetP( 'day_EnterBiGuanShi' ) > 0

**条件成立**

> 提示：每日只得使用一次

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

条件：状态条件：GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

> 提示：此人受了内伤，不宜进行剧烈运动

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng3')>0

**条件成立**

> 提示：此人有要事在身，不宜长时间逗留练功

→ 转到本脚本第 1 段

条件：状态条件：GetSelectRoleId()==10011 and GetBranchStep('hua_ChengYuanFeng4')>0

**条件成立**

> 提示：此人有要事在身，不宜长时间逗留练功

→ 转到本脚本第 1 段

条件：状态条件：GetP( 'getMZ_BiGuanShi_'..GetSelectRoleId() ) >=100

**条件成立**

**旁白**：〔动态值：sta_GetCharName( GetSelectRoleId())〕已练功获得过100点命中了，是否继续？

**继续**

**离开**

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

条件：状态条件：GetP('person_BiGuanShi') == 1

**条件成立**

> 提示：你气沉丹田，随即出手如电，练起功来...

事件：状态更新（原文可查）

**条件不成立**

> 提示：〔动态值：sta_GetCharName( GetP('person_BiGuanShi') )〕气沉丹田，随即出手如电，练起功来...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetP('person_BiGuanShi') )〕离开了队伍...

**原始执行分组 · selectPerson/finish**

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

**停止练功** · 状态条件：GetP('work_LianGong') == 1

条件：状态条件：GetP('person_BiGuanShi') == 1

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

条件：状态条件：GetP('person_BiGuanShi') == 1

**条件成立**

> 提示：你缓缓收功，停止了练功...

条件：状态条件：GetP('continue_BiGuanShi') / GetP('time_BiGuanShi') >= 0.9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：〔动态值：sta_GetPStr('name_temp')〕缓缓收功，停止了练功...

事件：状态更新（原文可查）

条件：状态条件：GetP( 'getMZ_BiGuanShi_'..GetP('person_BiGuanShi') ) < 100

**条件成立**

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 300 - GetP('continue_BiGuanShi')**

**原始分组 GetP('continue_BiGuanShi') - 120**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetPStr( 'name_temp' )〕的命中获得了提升

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

**离开** · 状态条件：GetP('person_BiGuanShi') ~= 1

→ 结束本次交互；后续需按条件再次触发

## 补充文本字段（含状态表达式）

> 提示：'练功木人'

> 提示：SetPStr('desc_BiGuanShi','目前'..GetCharName( GetP('person_BiGuanShi') )..'正在练功，浑身是汗...')

> 提示：SetPStr('desc_BiGuanShi','你正在练功，浑身是汗...')

> 提示：SetPStr('name_temp', '你' )
