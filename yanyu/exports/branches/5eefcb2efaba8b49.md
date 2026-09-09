# 帮会参观

任务标识：`faction_visit` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：状态条件：GetBHMapIn() == 3；状态条件：GetBranchStep('faction_visit') == -2 or GetBranchStep('faction_visit') == -1 or GetBranchStep('faction_visit') == 0；来源 `src/app/story/event/faction_jump.lua/1/5/2/imp_yes/2/2/imp_yes/9`

## 阶段 0 · 1

原任务名：帮会参观  
原交互题：1

你正在参观帮会

来源：`src/app/story/branch/faction_visit_0.lua`

### 当前阶段的其他 NPC 对白

**章总管**：欢迎远道而来的〔称呼·102〕，随便看，随便逛，在下事务繁忙就不奉陪了。

**樊执事**：〔称呼·102〕看起来有膀子力气，要不要来我们帮会锻炼锻炼啊？每天都很轻松的，一点都不累。

**虞司库**：来来来，看看我们帮的宝贝，一应俱全，量大质优。入帮即可享受，〔称呼·102〕还没动心么？

**邹大匠**：营造可是门大学问，〔称呼·102〕多去看看我们帮的建筑，那里面都是在下的心血。

**晁军师**：〔称呼·102〕虽然是客，但可不能坏了规矩，不然我手下的人可不是好惹的。

**徐使节**：〔称呼·102〕若是逛够了，想要回洛阳的话，直接过来找在下便是。

### 状态监听与完成检测

条件：玩家等级条件：200

**满足后触发**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：faction_visit / 1

### 关联交互 · faction_jump.lua · 段 1

条件：状态条件：GetBHMapIn() == -1

**条件成立**

条件：状态条件：GetBranchStep('faction_visit') == 0

**条件成立**

■ 关闭支线（原指令 branchClose）：faction_visit

> 提示：帮会地图数据错误

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBHMapIn() == 0

**条件成立**

条件：位于ly（15,18）附近

**条件成立**

> 提示：你往密室中走去

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

条件：位于ly_faction（10,13）附近

**条件成立**

> 提示：你从密室走了出来

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

条件：位于南阳渡（25,0）附近

**条件成立**

条件：状态条件：GetBHState()<=0 or GetBHState()>4

**条件成立**

> 提示：网络错误请重新尝试

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBHState()>=1 and GetBHState()<=3

**条件成立**

> 提示：尚未加入帮会

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBHState()==4

**条件成立**

条件：事件执行分支 · getBHMapData

**原始执行分组 · getBHMapData/imp_fail**

> 提示：网络状况不佳，请稍后再试...

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · getBHMapData/imp_no**

> 提示：暂时无法进入帮会地图

→ 结束本次交互；后续需按条件再次触发

**原始执行分组 · getBHMapData/imp_yes**

条件：状态条件：GetBranchStep('faction_visit') == 0

**条件成立**

■ 关闭支线（原指令 branchClose）：faction_visit

→ 穿插事件：src/app/story/event/faction_player.lua · [事件全文](events/f9586e0626285148.md)

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBHMapIn() == 1

**条件成立**

条件：状态条件：GetBranchStep('faction_visit') == 0

**条件成立**

■ 关闭支线（原指令 branchClose）：faction_visit

条件：位于faction01（17,37）附近

**条件成立**

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：状态更新（原文可查）

事件：移动场景

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBHMapIn() == 2

**条件成立**

事件：事件指令 · fadeOut

**旁白**：你突然被人套头打了一闷棍，然后就给五花大绑起来。

**旁白**：他们不容你反应，扛起你便往山门外走去。

事件：移动场景

> 提示：你被送出了帮会领地

条件：状态条件：GetBranchStep('faction_visit') == 0

**条件成立**

■ 关闭支线（原指令 branchClose）：faction_visit

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBHMapIn() == 3

**条件成立**

条件：位于faction01（17,37）附近

**条件成立**

> 提示：访客请从会客厅离开

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBranchStep('faction_visit') == -2 or GetBranchStep('faction_visit') == -1 or GetBranchStep('faction_visit') == 0

**条件成立**

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：事件指令 · clearPlayer

事件：状态更新（原文可查）

→ 开启关联支线：faction_visit / 0

> 提示：欢迎来我帮参观

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBHMapIn() == 4

**条件成立**

事件：事件指令 · fadeOut

> 提示：你所访问的帮会已解散

事件：移动场景

> 提示：你被送出了帮会领地

条件：状态条件：GetBranchStep('faction_visit') == 0

**条件成立**

■ 关闭支线（原指令 branchClose）：faction_visit

→ 结束本次交互；后续需按条件再次触发
