# src/app/story/event/general_search.lua

## 剧情段 1

条件：（位于南阳渡（30,19）附近） 或 （位于ly（13,20）附近） 或 （位于gs（20,15）附近） 或 （位于lxz（18,29）附近） 或 （位于taz（30,29）附近） 或 （位于fmz（8,25）附近） 或 （位于swz（15,21）附近） 或 （位于lingyue（20,11）附近） 或 （位于shaolin（14,10）附近） 或 （位于hz（30,13）附近） 或 （位于lqz（10,5）附近） 或 （位于qz（17,14）附近） 或 （位于cd（17,11）附近） 或 （位于yz（14,21）附近） 或 （位于ly（16,23）附近） 或 （位于hj_cz（24,18）附近） 或 （位于nz_dl（32,19）附近）

**条件成立**

条件：状态条件：GetP( '3252_'..GetCoordinate())==0

**条件成立**

> 提示：你从灶眼里掏出了一块木炭

事件：木炭 × 1

条件：状态条件：GetCoordinate() == 'nyz_30_19'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'ly_13_20'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'gs_20_15'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'lxz_18_29'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'taz_30_29'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'fmz_8_25'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'swz_15_21'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'lingyue_20_11'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'shaolin_14_10'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'hz_30_13'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'lqz_10_5'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'qz_17_14'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'cd_17_11'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'yz_14_21'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'ly_16_23'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'hj_cz_24_18'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'nz_dl_32_19'

**条件成立**

事件：事件指令 · setTime

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

> 提示：你在灶眼里掏了掏，结果啥也没有

→ 结束本次交互；后续需按条件再次触发

条件：（位于南阳渡（28,17）附近） 或 （位于南阳渡（14,6）附近） 或 （位于ly（10,18）附近） 或 （位于ly（3,6）附近） 或 （位于gs（17,11）附近） 或 （位于gs（32,23）附近） 或 （位于lxz（19,26）附近） 或 （位于lxz（29,35）附近） 或 （位于taz（31,29）附近） 或 （位于fmz（9,22）附近） 或 （位于fmz（5,2）附近） 或 （位于swz（11,23）附近） 或 （位于swz（22,27）附近） 或 （位于taiyi（13,34）附近） 或 （位于taiyi（2,26）附近） 或 （位于lingyue（17,1）附近） 或 （位于lingyue（26,4）附近） 或 （位于shaolin（19,32）附近） 或 （位于hz（31,13）附近） 或 （位于hz（14,32）附近） 或 （位于lqz（12,7）附近） 或 （位于lqz（11,19）附近） 或 （位于qz（16,11）附近） 或 （位于qz（17,1）附近） 或 （位于cd（15,11）附近） 或 （位于dh（11,15）附近） 或 （位于sfj（23,7）附近） 或 （位于yz（11,22）附近） 或 （位于nl（1,17）附近） 或 （位于nl（5,14）附近） 或 （位于dxs（22,25）附近） 或 （位于jilegu（38,2）附近） 或 （位于hj_cz（21,15）附近） 或 （位于hj_yz（4,19）附近） 或 （位于sb（20,16）附近） 或 （位于nz_dl（32,18）附近） 或 （位于jianwang（29,43）附近）

**条件成立**

→ 穿插事件：src/app/story/event/taz_wuganshu.lua · [事件全文](./8f95a7a2e0b21239.md)

条件：状态条件：GetP( '3251_'..GetCoordinate() )==0

**条件成立**

> 提示：你忍着粪臭味从墙角找到了一些硝石！

事件：硝石 × 1

条件：状态条件：GetCoordinate() == 'nyz_28_17'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'nyz_14_6'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'ly_10_18'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'ly_3_6'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'gs_17_11'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'gs_32_23'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'lxz_19_26'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'lxz_29_35'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'taz_31_29'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'fmz_9_22'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'fmz_5_2'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'swz_11_23'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'swz_22_27'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'taiyi_2_26'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'lingyue_17_1'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'hz_31_13'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'hz_14_32'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'lqz_12_7'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'lqz_11_19'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'lingyue_26_4'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'qz_16_11'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'qz_17_1'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'shaolin_19_32'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'cd_15_11'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'dh_11_15'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'sfj_23_7'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'yz_11_22'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'nl_1_17'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'nl_5_14'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'dxs_22_25'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'jilegu_38_2'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'hj_cz_21_15'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'hj_yz_4_19'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'sb_20_16'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'nz_dl_32_18'

**条件成立**

事件：事件指令 · setTime

条件：状态条件：GetCoordinate() == 'jianwang_29_43'

**条件成立**

事件：事件指令 · setTime

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

> 提示：这里除了粪臭味外什么也没发现

→ 结束本次交互；后续需按条件再次触发

条件：（位于cd（25,5）附近） 或 （位于ly（34,27）附近） 或 （位于qz（20,2）附近）

**条件成立**

条件：状态条件：GetP('egg_num_'..GetMap())==0

**条件成立**

> 提示：你在鸡窝中掏了掏，结果啥也没有

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

> 提示：你从鸡窝中掏出了sta_GetP('egg_num_'..GetMap())个鸡蛋

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

条件：（位于gs（7,17）附近） 或 （位于hz（31,3）附近） 或 （位于lqz（12,12）附近）

**条件成立**

条件：状态条件：GetP('activation_shrimp_'..GetMap()) == 0

**条件成立**

条件：状态条件：GetMap() == 'gs'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetMap() == 'hz'

**条件成立**

事件：状态更新（原文可查）

条件：状态条件：GetMap() == 'lqz'

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('num_shrimp_'..GetMap()) ~= 0

**条件成立**

> 提示：你捞起网兜，发现里面有sta_GetP('num_shrimp_'..GetMap())只河虾

事件：状态更新（原文可查）

条件：状态条件：GetMap() == 'lqz' and GetP('xsl_zjsz_open')==1 and GetBranchStep('lqz_shiyun') == -2 and GetRoleLevel(101)>=90 and GetServerP('limit_branch_9shiyun')==0

**条件成立**

**旁白**：网兜的下面还挂着一把剑，你顺手将剑拾了起来。

事件：锈剑 × 1

→ Lua 内支线跳转（条件见原文）：lqz_shiyun / 0

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

> 提示：你捞起网兜看了看，啥也没有

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetServerP('chunjie_jizi2021') >= 1 and GetP('jizi2021_search')==0

**条件成立**

条件：状态条件：GetDDays(20250128,'nowtime')==0 and GetP('get_wanneng')<=1

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 300**

事件：状态更新（原文可查）

**原始分组 400**

> 提示：没发现任何异常之处

**原始分组 5*GetP('a','temp')**

> 提示：你得到了一个万能字...

事件：万能字 × 1

条件：状态条件：GetP(3977) >= 1 and GetP(3978) >= 1 and GetP(3979) >= 1 and GetP(3980) >= 1 and GetP(3981) >= 1 and GetP(3982) >= 1 and GetP(3983) >= 1 and GetP(3984) >= 1

**条件成立**

事件：事件指令 · jizi

→ 结束本次交互；后续需按条件再次触发

条件：（位于lqz（5,5）附近） 或 （位于nl（11,4）附近） 或 （位于taz（33,28）附近） 或 （位于qc（3,2）附近）

**条件成立**

条件：（状态条件：GetRoleLevel(101) >= 20 and GetBranchStep('hz_cuzhi') == -1 and GetMap()=='taz'） 或 （状态条件：GetRoleLevel(101) >= 40 and GetBranchStep('hz_cuzhi') == -1 and GetMap()=='lqz'） 或 （状态条件：GetRoleLevel(101) >= 50 and GetBranchStep('hz_cuzhi') == -1 and GetMap()=='nl'） 或 （状态条件：GetRoleLevel(101) >= 70 and GetBranchStep('hz_cuzhi') == -1 and GetMap()=='qc'）

**条件成立**

→ 穿插事件：src/app/story/event/hz_ququ.lua · [事件全文](./3041880a53a945cb.md)

→ 结束本次交互；后续需按条件再次触发

## 剧情段 1000

条件：状态条件：GetP( 'addition_Adv_6' ) == 0

**条件成立**

事件：状态更新（原文可查）

条件：分组事件（原指令 roll，键值含义待核）

**原始分组 10**

事件：金钱变化

> 提示：你捡到了几文铜钱

**原始分组 1000**

> 提示：没发现任何异常之处
