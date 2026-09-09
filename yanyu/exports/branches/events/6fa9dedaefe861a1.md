# src/app/story/event/update_20250325_1.lua

## 剧情段 1

条件：状态条件：NpcExist(39504,'hz') and GetBranchStep('hz_dkdmy')==-1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：NpcExist(32642,'lqz') and GetBranchStep('hz_QueLeyi')==-1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetBranchStep('cd_shuxiu')>=4 or GetBranchStep('cd_shuxiu')==-1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetWuGongChong(22300)>=1

**条件成立**

事件：状态更新（原文可查）

■ Lua 内支线关闭（条件见原文）：ywg_llg

条件：状态条件：GetBranchStep('ty_tengchongzhisi')==-1 and GetBranchStep('hs_xiaoman')==-1

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetBranchStep('hj_zx')==-1 or GetBranchStep('hj_zx')>=22

**条件成立**

事件：状态更新（原文可查）

条件：（状态条件：NpcExist( 36780, 'gs', 32, 25 )） 或 （状态条件：NpcExist( 36781, 'gs', 3, 3 )） 或 （状态条件：NpcExist( 36782, 'gs', 38, 12 )）

**条件成立**

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetBranchStep('cz_lyc')==-1

**条件成立**

事件：半佛玉佩 × -1

条件：状态条件：GetBranchStep('lixia2024')==-1

**条件成立**

事件：状态更新（原文可查）

## 补充文本字段（含状态表达式）

> 提示：SetPStr( 'thw_ptwz', '桃花坞')
