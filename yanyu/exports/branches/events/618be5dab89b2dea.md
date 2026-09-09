# src/app/story/event/kgm_out.lua

## 剧情段 1

条件：状态条件：GetP('kgm_boss_3') == 0 and GetMap() == 'kgm_3'

**条件成立**

→ 结束本次交互；后续需按条件再次触发

**旁白**：是否打算离开并结束副本？

**离开**

条件：状态条件：GetBranchStep( 'kgm_count' ) == 0

**条件成立**

**旁白**：枯骨门仍待探索，任务尚未完成，确认要回去吗？

**确认离开**

**稍留片刻**

→ 结束本次交互；后续需按条件再次触发

■ 关闭支线（原指令 branchClose）：kgm_count

条件：状态条件：GetP('faction_dailytask') == 1 and GetP('faction_daily_fuben') == 0 and GetP('kgm_boss_1') == 1 and GetP('kgm_boss_2') ==1 and GetP('kgm_boss_3') == 1

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：移动场景

**稍留片刻**

→ 结束本次交互；后续需按条件再次触发
