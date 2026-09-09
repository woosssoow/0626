# src/app/story/fun/30871_5.lua

## 剧情段 1

**华十三**：这位〔称呼·102〕莫要慌张，来和老夫说说是谁人求医，症状为何。

**落魄书生**

**旁白**：你便让开了身子，将昏迷着的书生扶到了郎中面前...

**华十三**：呀！这位朋友怎的浑身是伤，如此状况我也不敢下包票可以将他治好。

**华十三**：〔称呼·102〕可是愿意让我试一下么？

**还请施为**

**华十三**：那就请〔称呼·102〕等上片刻，我立马为这位朋友治疗。

事件：状态更新（原文可查）

事件：事件指令 · setTime

→ 开启关联支线：tht_heal / 0

→ 结束本次交互；后续需按条件再次触发

**另寻高明**

**华十三**：也罢，那还请〔称呼·102〕抓紧了。你的这位朋友若是不及时治疗，恐怕...

→ 结束本次交互；后续需按条件再次触发

**其他人**

→ 转到本脚本第 2 段

**离开**

→ 结束本次交互；后续需按条件再次触发

## 剧情段 2

条件：事件执行分支 · selectPerson

**原始执行分组 · selectPerson/default**

**旁白**：〔动态值：sta_GetCharName( GetChatTo() )〕伸出右手把了一下〔动态值：sta_GetCharName( GetSelectRoleId() )〕的脉...1

条件：状态条件：GetGongLi( GetSelectRoleId() ) == 100

**条件成立**

**华十三**：〔称呼·102〕是在开老夫的玩笑吗？〔动态值：sta_GetCharName( GetSelectRoleId() )〕根本就没得任何病！

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetGongLi( GetSelectRoleId() ) >= 80 and GetGongLi( GetSelectRoleId() ) < 100

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetGongLi( GetSelectRoleId() ) >= 50 and GetGongLi( GetSelectRoleId() ) < 80

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetGongLi( GetSelectRoleId() ) >= 20 and GetGongLi( GetSelectRoleId() ) < 50

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetGongLi( GetSelectRoleId() ) > 0 and GetGongLi( GetSelectRoleId() ) < 20

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**华十三**：这位〔称呼·102〕name_hurt，不过要是愿意给〔动态值：cost_hurt〕文诊金，老夫倒是可以帮忙医治一下如何？

**医治**

条件：状态条件：GetP( 3001 ) >= GetP( 'cost_hurt' )

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

**华十三**：〔称呼·102〕好像没带够铜钱吧？

→ 结束本次交互；后续需按条件再次触发

**华十三**：既然如此，那么就让老夫帮这位侠士医治一番吧！

**场景文字**
{
  "name": "治疗中...",
  "time": 5
}

事件：状态更新（原文可查）

> 提示：〔动态值：sta_GetCharName( GetSelectRoleId() )〕的伤势恢复了

→ 结束本次交互；后续需按条件再次触发

**考虑一番**

→ 转到本脚本第 1 段

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · selectPerson/finish**

→ 结束本次交互；后续需按条件再次触发

## 补充文本字段（含状态表达式）

> 提示：SetPStr( 'name_hurt', '只是受了些许皮外伤')

> 提示：SetPStr( 'name_hurt', '只是受了点轻伤')

> 提示：SetPStr( 'name_hurt', '受了比较重的内伤')

> 提示：SetPStr( 'name_hurt', '如今已经危在旦夕')

> 提示：治疗中...
