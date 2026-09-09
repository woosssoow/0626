# 门派任务

任务标识：`lyg_Task_End` · 日常／门派事务  
归属状态：已确认触发地图  
触发地图：玄素阁  
图鉴／事件参考归档：未注明  
涉及地图：玄素阁

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/branch/lyg_Task_Cooking_0.lua/jianshi/2/suc/2`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/branch/lyg_Task_Monkey_0.lua/jianshi/2/suc/2`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/branch/lyg_Task_Shiwen2_0.lua/3/3`
- 显式开启调用：（状态条件：GetBranchStep('lyg_task_write')==0 and GetP('in_MenPai')==4 and GetP('task_Type_lyg')==11） 且 （位于lingyue_xsg_2（1,1）附近）；来源 `src/app/story/event/general_desk.lua/1/1/2/4/6`
- 显式开启调用：（状态条件：GetBranchStep('lyg_task_write')==0 and GetP('in_MenPai')==4 and GetP('task_Type_lyg')==11） 且 （位于lingyue_xsg_2（1,1）附近）；来源 `src/app/story/event/general_desk_read.lua/1/3/2/6/6`
- 显式开启调用：（状态条件：GetP('diplo_num')==1） 且 （给予礼盒）；来源 `src/app/story/event/give_30560.lua/1/2/2/imp_yes/6`
- 显式开启调用：（状态条件：GetP('diplo_num')==3） 且 （给予礼盒）；来源 `src/app/story/event/give_30670.lua/1/2/2/imp_yes/6`
- 显式开启调用：（状态条件：GetP('diplo_num')==3） 且 （给予礼盒） 且 （主线处于 8005060—8102030）；来源 `src/app/story/event/give_30671.lua/1/2/2/imp_yes/5`
- 显式开启调用：（状态条件：GetP('diplo_num')==4） 且 （给予礼盒）；来源 `src/app/story/event/give_30962.lua/1/1/2/imp_yes/5`
- 显式开启调用：（状态条件：GetP('task_Type_lyg')==2） 且 （状态条件：GetP('cook_type')==1） 且 （给予物品 {'1': 3071, '2': 3072, '3': 3073, '4': 3074, '5': 3075, '6': 3076}）；状态条件：GetP(GetSelectItemId())>=GetP('a','temp')；来源 `src/app/story/event/give_31208.lua/1/1/2/imp_yes/2/2/imp_yes/5`
- 显式开启调用：（状态条件：GetP('task_Type_lyg')==2） 且 （状态条件：GetP('cook_type')==2） 且 （给予莲藕）；状态条件：GetP(GetSelectItemId())>=GetP('a','temp')；来源 `src/app/story/event/give_31208.lua/1/2/2/imp_yes/2/2/imp_yes/5`
- 显式开启调用：（状态条件：GetP('task_Type_lyg')==5 and GetP('give_chahua')==0） 且 （给予盆景）；来源 `src/app/story/event/give_31211.lua/1/2/2/imp_yes/9`
- 显式开启调用：（状态条件：GetP('diplo_num')==2） 且 （给予礼盒）；来源 `src/app/story/event/give_31402.lua/1/2/2/imp_yes/7`
- 显式开启调用：（状态条件：GetP('lyg_repair_check')>=1） 且 （状态条件：GetP('lyg_repair_end')==0）；来源 `src/app/story/event/lyg_Deng1.lua/2/1/2/imp_yes/3`
- 显式开启调用：（状态条件：GetP('lyg_repair_close')==0） 且 （状态条件：GetP('lyg_repair_type')==1）；来源 `src/app/story/event/lyg_ShuAn.lua/1/1/2/2/9`
- 显式开启调用：（状态条件：GetP('lyg_repair_type')==3） 且 （状态条件：GetP('lyg_repair_danhui')==3）；来源 `src/app/story/event/lyg_Weapon.lua/1/4/2/imp_yes/4`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/event/lyg_muren.lua/3/3`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/event/lyg_task_enemy.lua/2/2/2/win/6`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/event/lyg_task_qc.lua/1/1/2/2/7`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/fun/31215_9.lua/2/2/2/win/6`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/fun/31282_1.lua/2/8`
- 显式开启调用：调用点未写明额外条件，需结合所在交互；来源 `src/app/story/fun/31283_1.lua/2/8`

## 阶段 0 · 回清晖殿找赵月芙交差

原任务名：门派任务  
原交互题：

回清晖殿找赵月芙交差

来源：`src/app/story/branch/lyg_Task_End_0.lua`

### 剧情段 1
