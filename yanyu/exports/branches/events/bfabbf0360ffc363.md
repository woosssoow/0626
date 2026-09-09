# src/app/story/event/byj_out.lua

## 剧情段 1

条件：状态条件：GetBranchStep( 'byj_count' ) == 0 and NpcExist( 101, 'sfj_byj2', 2, 12)

**条件成立**

→ 结束本次交互；后续需按条件再次触发

**旁白**：是否打算离开并结束副本？

**确认离开**

条件：状态条件：GetBranchStep( 'byj_count' ) == 0

**条件成立**

**旁白**：碧游教的敌人尚未剿灭干净，确认要回去吗？

**确认离开**

**稍留片刻**

→ 结束本次交互；后续需按条件再次触发

■ 关闭支线（原指令 branchClose）：byj_count

事件：状态更新（原文可查）

条件：状态条件：GetP('glm_open')==1

**条件成立**

条件：状态条件：GetBranchStep('byj_bz')==-1 and GetBranchStep('byj_rd')==-2

**条件成立**

事件：状态更新（原文可查）

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 1001**

事件：状态更新（原文可查）

**原始分组 1002**

事件：状态更新（原文可查）

条件：状态条件：GetBranchStep('byj_bz')==-1 and GetP( 'glm_reward' ) == 1

**条件成立**

事件：状态更新（原文可查）

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 1001**

事件：状态更新（原文可查）

**原始分组 1002**

事件：状态更新（原文可查）

条件：状态条件：GetP( 'glm_reward' ) == 1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP( 'drop_byj_1' )==0 and GetP( 'drop_byj_2' )==0 and GetP( 'drop_byj_3' )==0 and GetP( 'drop_byj_4' )==0 and GetP( 'drop_byj_5' )==0 and GetP( 'drop_byj_6' )==0

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetP( 'drop_byj_7' )==0 and GetP( 'drop_byj_8' )==0 and GetP( 'drop_byj_9' )==0 and GetP( 'drop_byj_10' )==0 and GetP( 'drop_byj_11' )==0 and GetP( 'drop_byj_12' )==0  and GetP( 'drop_byj_13' )==0

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：byj_rd / 0

事件：移动场景

**稍留片刻**

→ 结束本次交互；后续需按条件再次触发
