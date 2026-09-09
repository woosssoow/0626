# 快快长大

任务标识：`emei_kkzd` · 普通支线  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：峨眉山  
涉及地图：成都 / 峨眉山 / 林间小道

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：状态条件：GetMap() ~= 'emei' and GetBranchStep('emei_kkzd') ==98 and GetP('xm_gz_failure') ==1；Lua 语句内调用：BranchOpenStep('emei_kkzd',0)（还需满足原代码条件）；来源 `src/app/story/branch/kkzd_sj_0.lua/jianshi/1/suc/6/2/imp_yes/3`
- 显式开启调用：状态条件：GetMap() ~= 'emei' and GetBranchStep('emei_kkzd') ==98 and GetP('xm_gz_failure') ==1；Lua 语句内调用：BranchOpenStep('emei_kkzd',0)（还需满足原代码条件）；来源 `src/app/story/branch/kkzd_sj_1.lua/jianshi/1/suc/6/2/imp_yes/3`
- 显式开启调用：状态条件：GetBranchStep('emei_kkzd') == -2 and GetP('emei_kkzd') == 1 and GetClockOld() >=3 and GetClockOld() <=9 and GetP('kkzd_kaiqi') == 1 and GetBranchStep('ly_chunjie2')<0；状态条件：GetP('kkzd_dt') ==1；Lua 语句内调用：BranchOpen('emei_kkzd')（还需满足原代码条件）；来源 `src/app/story/fun/36906_8.lua/1/2/2/3/1/2/imp_yes/4/2/2/9`
- 显式开启调用：状态条件：GetBranchStep('emei_kkzd') == -2 and GetP('emei_kkzd') == 1 and GetClockOld() >=3 and GetClockOld() <=9 and GetP('kkzd_kaiqi') == 1 and GetBranchStep('ly_chunjie2')<0；Lua 语句内调用：BranchOpen('emei_kkzd')（还需满足原代码条件）；来源 `src/app/story/fun/36906_8.lua/1/2/2/3/10/2/2/10`

## 游戏图鉴原文（含剧情剧透）

[快快长大]
峨眉山的小女孩小敏时常不回家，你受李婆婆之托前去调查。在一处山崖前，你知道了小敏的心事...


## 阶段 0 · 小敏每天卯时初会出门，悄悄跟上她

原任务名：李婆婆的委托  
原交互题：

小敏每天卯时初会出门，悄悄跟上她

来源：`src/app/story/branch/emei_kkzd_0.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · walk_event_emei.lua · 段 1

条件：（状态条件：NpcExist ( 36904,'emei',40,22)） 且 （位于emei（40,22）附近） 且 （状态条件：GetBranchStep('emei_kkzd') ==0 or GetBranchStep('emei_kkzd') ==99） 且 （状态条件：GetP('xm_gz_failure') ==0）

**条件成立**

**小敏**：呼，呼，上山山，上山山~

**旁白**：小敏张着小脑袋四处张望了一番，确定没有人跟着后，蹦蹦跳跳往山上走了。

**旁白**：你记起李婆婆的嘱咐，小敏这孩子心细，一靠近了就会被她发现，还是保持在离她三步的位置才好。

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 1

→ 结束本次交互；后续需按条件再次触发

### 关联交互 · 36904_8.lua · 段 1

条件：时间在白天（5 时至 19 时前）

**条件不成立**

条件：状态条件：GetBranchStep('emei_kkzd') == 0

**条件成立**

**小敏**：呼...呼...

**旁白**：小敏似乎睡着了...话说，〔称呼·102〕你怎么半夜还进别人家里呢？

> 提示：记得关门

→ 结束本次交互；后续需按条件再次触发


## 阶段 1 · 细细观察，悄悄跟上小敏，不要太近，也不要太远

原任务名：小敏想上山  
原交互题：

细细观察，悄悄跟上小敏，不要太近，也不要太远
剩余时间：wait

来源：`src/app/story/branch/emei_kkzd_1.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetMap() ~= 'emei'

**条件成立**

> 提示：跟踪失败了

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==1

**条件成立**

> 提示：小敏听到了你闹出的动静...

> 提示：她好像正要回头...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 97

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1）

**条件成立**

条件：（位于emei（42,22）附近） 或 （位于emei（40,20）附近） 或 （位于emei（41,19）附近）

**条件不成立**

> 提示：小敏好像要回头了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 96

条件：状态条件：GetBranchStep('emei_kkzd') ==1

**条件成立**

> 提示：小敏往北面去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 2

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件不成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==1

**条件成立**

> 提示：糟糕，离得太远了

> 提示：小敏快脱离你的视线了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 95

### 关联交互 · walk_event_emei.lua · 段 1

条件：（状态条件：GetBranchStep('emei_kkzd') ==1 or GetBranchStep('emei_kkzd') ==2 or GetBranchStep('emei_kkzd') ==3 or GetBranchStep('emei_kkzd') ==4 or GetBranchStep('emei_kkzd') ==5） 且 （状态条件：GetP('xm_gz_failure') ==0）

**条件成立**

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==4）

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBranchStep('emei_kkzd') ==1 or GetBranchStep('emei_kkzd') ==2 or GetBranchStep('emei_kkzd') ==3 or GetBranchStep('emei_kkzd') ==4 or GetBranchStep('emei_kkzd') ==5

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 97

**小敏**：是不是有人跟在我后面呀？

> 提示：小敏听到了你闹出的动静...

> 提示：她好像正要回头...

→ 结束本次交互；后续需按条件再次触发


## 阶段 2 · 细细观察，悄悄跟上小敏，不要太近，也不要太远

原任务名：小敏想上山  
原交互题：

细细观察，悄悄跟上小敏，不要太近，也不要太远
剩余时间：wait

来源：`src/app/story/branch/emei_kkzd_2.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetMap() ~= 'emei'

**条件成立**

> 提示：跟踪失败了

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==2

**条件成立**

> 提示：小敏听到了你闹出的动静...

> 提示：她好像正要回头...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 97

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1）

**条件成立**

条件：（位于emei（40,20）附近） 或 （位于emei（41,19）附近）

**条件不成立**

> 提示：小敏好像要回头了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 96

条件：状态条件：GetBranchStep('emei_kkzd') ==2

**条件成立**

> 提示：小敏往西面的树林去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 3

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件不成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==2

**条件成立**

> 提示：糟糕，离得太远了

> 提示：小敏快脱离你的视线了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 95

### 关联交互 · walk_event_emei.lua · 段 1

条件：（状态条件：GetBranchStep('emei_kkzd') ==1 or GetBranchStep('emei_kkzd') ==2 or GetBranchStep('emei_kkzd') ==3 or GetBranchStep('emei_kkzd') ==4 or GetBranchStep('emei_kkzd') ==5） 且 （状态条件：GetP('xm_gz_failure') ==0）

**条件成立**

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==4）

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBranchStep('emei_kkzd') ==1 or GetBranchStep('emei_kkzd') ==2 or GetBranchStep('emei_kkzd') ==3 or GetBranchStep('emei_kkzd') ==4 or GetBranchStep('emei_kkzd') ==5

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 97

**小敏**：是不是有人跟在我后面呀？

> 提示：小敏听到了你闹出的动静...

> 提示：她好像正要回头...

→ 结束本次交互；后续需按条件再次触发


## 阶段 3 · 细细观察，悄悄跟上小敏，不要太近，也不要太远

原任务名：小敏想上山  
原交互题：

细细观察，悄悄跟上小敏，不要太近，也不要太远
剩余时间：wait

来源：`src/app/story/branch/emei_kkzd_3.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetMap() ~= 'emei'

**条件成立**

> 提示：跟踪失败了

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==3

**条件成立**

> 提示：小敏听到了你闹出的动静...

> 提示：她好像正要回头...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 97

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1）

**条件成立**

条件：（位于emei（29,16）附近） 或 （位于emei（30,17）附近） 或 （位于emei（32,19）附近）

**条件不成立**

> 提示：小敏好像要回头了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 96

条件：状态条件：GetBranchStep('emei_kkzd') ==3

**条件成立**

> 提示：小敏往西北去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 4

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件不成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==3

**条件成立**

> 提示：糟糕，离得太远了

> 提示：小敏快脱离你的视线了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 95

### 关联交互 · walk_event_emei.lua · 段 1

条件：（状态条件：GetBranchStep('emei_kkzd') ==1 or GetBranchStep('emei_kkzd') ==2 or GetBranchStep('emei_kkzd') ==3 or GetBranchStep('emei_kkzd') ==4 or GetBranchStep('emei_kkzd') ==5） 且 （状态条件：GetP('xm_gz_failure') ==0）

**条件成立**

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==4）

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBranchStep('emei_kkzd') ==1 or GetBranchStep('emei_kkzd') ==2 or GetBranchStep('emei_kkzd') ==3 or GetBranchStep('emei_kkzd') ==4 or GetBranchStep('emei_kkzd') ==5

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 97

**小敏**：是不是有人跟在我后面呀？

> 提示：小敏听到了你闹出的动静...

> 提示：她好像正要回头...

→ 结束本次交互；后续需按条件再次触发


## 阶段 4 · 细细观察，悄悄跟上小敏，不要太近，也不要太远

原任务名：小敏想上山  
原交互题：

细细观察，悄悄跟上小敏，不要太近，也不要太远
剩余时间：wait

来源：`src/app/story/branch/emei_kkzd_4.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetMap() ~= 'emei'

**条件成立**

> 提示：跟踪失败了

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==4）

**条件成立**

> 提示：小敏没有发现草丛中的你

> 提示：小敏往西北去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 5

条件：状态条件：GetBranchStep('emei_kkzd') ==4

**条件成立**

> 提示：小敏听到了你闹出的动静...

> 提示：她好像正要回头...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 97

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1）

**条件成立**

> 提示：小敏好像要回头了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 96

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件不成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==4

**条件成立**

> 提示：糟糕，离得太远了

> 提示：小敏快脱离你的视线了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 95

### 关联交互 · walk_event_emei.lua · 段 1

条件：（状态条件：GetBranchStep('emei_kkzd') ==1 or GetBranchStep('emei_kkzd') ==2 or GetBranchStep('emei_kkzd') ==3 or GetBranchStep('emei_kkzd') ==4 or GetBranchStep('emei_kkzd') ==5） 且 （状态条件：GetP('xm_gz_failure') ==0）

**条件成立**

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==4）

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBranchStep('emei_kkzd') ==1 or GetBranchStep('emei_kkzd') ==2 or GetBranchStep('emei_kkzd') ==3 or GetBranchStep('emei_kkzd') ==4 or GetBranchStep('emei_kkzd') ==5

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 97

**小敏**：是不是有人跟在我后面呀？

> 提示：小敏听到了你闹出的动静...

> 提示：她好像正要回头...

→ 结束本次交互；后续需按条件再次触发


## 阶段 5 · 细细观察，悄悄跟上小敏，不要太近，也不要太远

原任务名：小敏想上山  
原交互题：

细细观察，悄悄跟上小敏，不要太近，也不要太远
剩余时间：wait

来源：`src/app/story/branch/emei_kkzd_5.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetMap() ~= 'emei'

**条件成立**

> 提示：跟踪失败了

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==5

**条件成立**

> 提示：小敏听到了你闹出的动静...

> 提示：她好像正要回头...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 97

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1）

**条件成立**

条件：位于emei（27,8）附近

**条件不成立**

> 提示：小敏好像要回头了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 96

条件：状态条件：GetBranchStep('emei_kkzd') ==5

**条件成立**

> 提示：小敏往金顶的崖底去了

> 提示：那里似乎就是她的目的地

事件：人物出现或移动

■ 关闭支线（原指令 branchClose）：kkzd_sj

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 6

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件不成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==5

**条件成立**

> 提示：糟糕，离得太远了

> 提示：小敏快脱离你的视线了...

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 95

### 关联交互 · walk_event_emei.lua · 段 1

条件：（状态条件：GetBranchStep('emei_kkzd') ==1 or GetBranchStep('emei_kkzd') ==2 or GetBranchStep('emei_kkzd') ==3 or GetBranchStep('emei_kkzd') ==4 or GetBranchStep('emei_kkzd') ==5） 且 （状态条件：GetP('xm_gz_failure') ==0）

**条件成立**

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==4）

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBranchStep('emei_kkzd') ==1 or GetBranchStep('emei_kkzd') ==2 or GetBranchStep('emei_kkzd') ==3 or GetBranchStep('emei_kkzd') ==4 or GetBranchStep('emei_kkzd') ==5

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 97

**小敏**：是不是有人跟在我后面呀？

> 提示：小敏听到了你闹出的动静...

> 提示：她好像正要回头...

→ 结束本次交互；后续需按条件再次触发


## 阶段 6 · 小敏停在了金顶崖底，去瞧瞧她要做什么

原任务名：高高的山崖  
原交互题：

小敏停在了金顶崖底，去瞧瞧她要做什么

来源：`src/app/story/branch/emei_kkzd_6.lua`

### 剧情段 1

事件：交互反馈

**旁白**：雄伟的金顶，高高的山崖，即便是躺下也看不清全貌。你循迹赶来，远远瞧见小敏立在崖底，瘦小的身体紧紧贴在岩石之上。

**小敏**：呼...呼，爬高高，爬高高。

**旁白**：小敏似乎是想要攀岩的样子。她将袖口高高卷起，咬了咬嘴巴打气，小拳头攥得死紧。她不停地在往衣服上抹汗，料是太紧张的缘故。

**小敏**：不怕！敏敏不怕！

事件：事件指令 · setTime

**旁白**：小敏在岩壁摸索了好一阵，终于鼓足了勇气。她将背绷得笔直，双脚离开地面，试图在石壁上攀爬。结果爬了没几步，她瘦弱的手臂便气力不支，栽倒下来。

**接住小敏**

**旁白**：眼看小敏就要落地，你施展轻功一跃而起，从身后接住了她。

**小敏**：呜呜，手上好痛，流血血了。刚刚是哪个在帮我？

**旁白**：小敏刚回头，发现帮她的人是你，立马就哇哇大哭，往后猛跑，把你搞得不知所措。

**小敏**：呜呜，〔动态值：sta_GetPStr('xiaomin')〕肯定和吴爷爷一样，是婆婆喊来带我回去的。小敏不想回去！

**旁白**：小敏似乎很想留在这个地方，哭得鼻涕都挂在嘴边。你虽然不知她留在此地的目的，但这个地方很危险，要是攀岩时出了什么事，那该如何是好？

**拿出猪肉包子** · 状态条件：GetP(3813)>=1

**旁白**：你告诉小敏，你和吴爷爷不一样，是来陪她玩的，不会带她回去。说着，你还拿出肉包子晃了晃。看见肉包子，小敏的泪珠嗖的一下消失了。她耸了耸发红的小鼻子，害怕又渴求地看向了你。

**小敏**：小敏相信〔动态值：sta_GetPStr('xiaomin')〕，〔动态值：sta_GetPStr('xiaomin')〕不会骗我！

**旁白**：小敏畏畏缩缩地接过包子，轻轻耸动着小鼻子。她不舍得很快吃完，只是小口小口咬着包子的面，咬了一会儿后露出肉馅，热乎乎的肉汁顺着面流到手指，她的眼睛变得直勾勾的，再也忍不住，大口大口地吃了起来。

**小敏**：嘻嘻，谢谢〔动态值：sta_GetPStr('xiaomin')〕，肉包子真好吃！

**旁白**：小敏开心地露出了几颗还没长齐的小虎牙。你留意到她的包子只吃了一半，这让你很是疑惑。

**小敏**：我要带回家去给婆婆吃。包子只有过年年的时候妈妈会回来做，平时婆婆吃不到。

**旁白**：说起妈妈，小敏揉了揉眼睛。她的衣服上有许多破洞，在抬手的时候你听到了一阵撕裂之声，破洞更大了。你有些心酸，轻轻将她拉到身前，检查她手臂上的伤口。

事件：猪肉包子 × -1

**轻声劝说**

**旁白**：你轻声安慰小敏，你和吴爷爷不一样，是来陪她玩的，不会带她回去。

**小敏**：真的吗？敏敏...敏敏相信〔动态值：sta_GetPStr('xiaomin')〕...

**旁白**：伤口血流的很多，小敏疼得揉了揉眼睛。她的衣服上有许多破洞，在抬手的时候你听到了一阵撕裂之声，破洞更大了。你轻轻将她拉到身前，检查她手臂上的伤口。

**未命名选项**

**旁白**：事情发生的太快，你刚跑到一半，小敏已重重地摔倒在地。

**小敏**：呜呜，痛！痛死了。

**旁白**：小敏受了伤，哇哇大哭。你见状赶紧上前查看她的伤势，

事件：状态更新（原文可查）

**小敏**：呜呜，手上好痛，流血血了。

**旁白**：小敏觉察到有人靠近，警惕地回了头。发现靠近的人是你，她哇哇大哭，往后猛跑，把你搞得不知所措。

**小敏**：呜呜，〔动态值：sta_GetPStr('xiaomin')〕肯定和吴爷爷一样，是婆婆喊来带我回去的。小敏不想回去！

**旁白**：小敏似乎很想留在这个地方，哭得鼻涕都挂在嘴边。你虽然不知她留在此地的目的，但这个地方很危险，要是攀岩时再出了什么事，那该如何是好？

**拿出猪肉包子** · 状态条件：GetP(3813)>=1

**旁白**：你告诉小敏，你和吴爷爷不一样，是来陪她玩的，不会带她回去。说着，你还拿出肉包子晃了晃。看见肉包子，小敏的泪珠嗖的一下消失了。她耸了耸发红的小鼻子，害怕又渴求地看向了你。

**小敏**：小敏相信〔动态值：sta_GetPStr('xiaomin')〕，〔动态值：sta_GetPStr('xiaomin')〕不会骗我！

**旁白**：小敏畏畏缩缩地接过包子，轻轻耸动着小鼻子。她不舍得很快吃完，只是小口小口咬着包子的面，咬了一会儿后露出肉馅，热乎乎的肉汁顺着面流到手指，她的眼睛变得直勾勾的，再也忍不住，大口大口地吃了起来。

**小敏**：嘻嘻，谢谢〔动态值：sta_GetPStr('xiaomin')〕，肉包子真好吃！

**旁白**：小敏开心地露出了几颗还没长齐的小虎牙。你留意到她的包子只吃了一半，这让你很是疑惑。

**小敏**：我要带回家去给婆婆吃。包子只有过年年的时候妈妈会回来做，平时婆婆吃不到。

**旁白**：说起妈妈，小敏揉了揉眼睛。她的衣服上有许多破洞，在抬手的时候你听到了一阵撕裂之声，破洞更大了。你有些心酸，轻轻将她拉到身前，检查她手臂上的伤口。

事件：猪肉包子 × -1

**轻声劝说**

**旁白**：你轻声安慰小敏，你和吴爷爷不一样，是来陪她玩的，不会带她回去。

**小敏**：真的吗？敏敏...敏敏相信〔动态值：sta_GetPStr('xiaomin')〕...

**旁白**：伤口血流的很多，小敏疼得揉了揉眼睛。她的衣服上有许多破洞，在抬手的时候你听到了一阵撕裂之声，破洞更大了。你轻轻将她拉到身前，检查她手臂上的伤口。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 7

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。


## 阶段 7 · 涂抹伤药

原任务名：高高的山崖  
原交互题：涂抹伤药

小敏受伤了，拿出伤药为小敏疗伤

来源：`src/app/story/branch/emei_kkzd_7.lua`

### 剧情段 1

条件：状态条件：GetP('xm_ss') == 1

**条件成立**

条件：状态条件：GetP(2612) >=2

**条件成立**

**旁白**：你用清水帮小敏洗掉伤口上的脏渍，并拿出跌打药涂抹起来。

**场景文字**
{
  "name": "涂抹伤药中",
  "time": 3
}

事件：跌打药 × -2

→ 转到本脚本第 2 段

条件：状态条件：GetP(2613) >=2

**条件成立**

**旁白**：你用清水帮小敏洗掉伤口上的脏渍，并拿出止血散涂抹起来。

**场景文字**
{
  "name": "涂抹伤药中",
  "time": 3
}

事件：止血散 × -2

→ 转到本脚本第 2 段

条件：状态条件：GetP(2614) >=2

**条件成立**

**旁白**：你用清水帮小敏洗掉伤口上的脏渍，并拿出金疮药涂抹起来。

**场景文字**
{
  "name": "涂抹伤药中",
  "time": 3
}

事件：金疮药 × -2

→ 转到本脚本第 2 段

**旁白**：你正打算为小敏清理伤口，可是猛地发现，小敏的伤太重了，包袱里仅存的伤药数目是不够的。

→ 结束本次交互；后续需按条件再次触发

**条件不成立**

条件：状态条件：GetP(2612) >=1

**条件成立**

**旁白**：你用清水帮小敏洗掉伤口上的脏渍，并拿出跌打药涂抹起来。

**场景文字**
{
  "name": "涂抹伤药中",
  "time": 3
}

事件：跌打药 × -1

→ 转到本脚本第 2 段

条件：状态条件：GetP(2613) >=1

**条件成立**

**旁白**：你用清水帮小敏洗掉伤口上的脏渍，并拿出止血散涂抹起来。

**场景文字**
{
  "name": "涂抹伤药中",
  "time": 3
}

事件：止血散 × -1

→ 转到本脚本第 2 段

条件：状态条件：GetP(2614) >=1

**条件成立**

**旁白**：你用清水帮小敏洗掉伤口上的脏渍，并拿出金疮药涂抹起来。

**场景文字**
{
  "name": "涂抹伤药中",
  "time": 3
}

事件：金疮药 × -1

→ 转到本脚本第 2 段

**旁白**：你正打算为小敏清理伤口，可是猛地发现，小敏的伤太重了，包袱里仅存的伤药数目是不够的。

→ 结束本次交互；后续需按条件再次触发

### 剧情段 2

> 提示：伤药抹好了

**小敏**：谢谢〔动态值：sta_GetPStr('xiaomin')〕，手手不痛了！

**旁白**：你耐心地为小敏涂抹好伤药，小敏欣喜地看着包扎手臂的白布，重新恢复了活力十足的样子。你这时问她，她为何要上山，还有攀岩作甚？小敏听后，先是犹豫了一番，随后冲你咧嘴一笑。

**小敏**：〔动态值：sta_GetPStr('xiaomin')〕，你要保密哦，小敏只对你一个人说。

**旁白**：小敏转过身去，指了指高高的山崖。眼睛因为刺眼眯在一起，但里面仍然迸发着期待的光彩。

**小敏**：上次我到金顶耍，路上碰见了一个背剑的大姐姐。她没有走山路，在石壁上左踩踩，右踩踩就上去了。

**小敏**：敏敏也想像她一样厉害。那个大姐姐说，我长大以后也可以这样。

**小敏**：敏敏问她怎么样才算长大，她说小敏啥时候能像她一样爬上山，就算长大了。

**小敏**：敏敏想快快长大，每天早上都来来这儿试一试，但是村里头的叔叔婶婶们不准我来，他们一看到我就想把我拉回来...

**旁白**：小敏说到这里，你不禁为之一笑，原来小敏之所以每天早上都来这儿爬山，皆在于一个江湖中人随口说的玩笑话。

**旁白**：小敏问她怎么样才能飞上岩壁，她说等小敏长大就可以了。小敏问她怎么样才算长大，她又说爬上岩壁就算长大了...小孩子天真无邪，牢牢记住了后半句话，认为爬上岩壁就长大了。

条件：状态条件：GetBranchStep('emei_20210322')==-1

**条件成立**

**旁白**：谁会这么损呢？你的脑中忽的想起了一个女子，同样是背着剑，去过金顶，不知道小敏遇到的是不是她。

**小敏**：谢谢〔动态值：sta_GetPStr('xiaomin')〕，敏敏要继续爬山山了。

**旁白**：伤口刚刚包扎好，小敏就又要去爬山，你急忙拉住她的小手，想告知她爬山不会长大的事情，但看见她懵懂期待的眼睛时，你一时语塞，不知道怎么说了。

**告知实情**

**旁白**：如果不告知实情，以后爬山出了岔子怎么办？你耐心地告诉了她爬山不会长大的事实，那个背剑的大姐姐是诓人的。

事件：事件指令 · lightning

事件：状态更新（原文可查）

**小敏**：我不信！敏敏不信！呜呜，敏敏爬了好多好多天，村里的叔叔婶婶都说敏敏长高高了，那个姐姐没有骗我！

**旁白**：小敏坐倒在地上，眼睛湿漉漉的，不停摇着小脑袋。你摸了摸小敏的头，告诉她敏敏之所以长高了，是因为敏敏每天都在吃饭饭。只有多吃饭饭，才能快快长大。

**小敏**：呜呜...〔动态值：sta_GetPStr('xiaomin')〕你说的是真的吗？多吃饭饭就能快快长大？

**旁白**：小敏哭得眼睛都红了，一直到你说吃饭能长大时才停下眼泪。她看了看你，又转头看了看高高的山崖，几番来转之后，最终拉住了你的手。

**小敏**：〔动态值：sta_GetPStr('xiaomin')〕给敏敏送过米粉吃，〔动态值：sta_GetPStr('xiaomin')〕对我好，敏敏信〔动态值：sta_GetPStr('xiaomin')〕的。

**小敏**：敏敏不爬山了，敏敏要多吃饭饭！

**讲小故事**

**旁白**：你突然想起了在蜀地一个流传很广的故事。你告诉小敏不能爬山，因为山腰住着一个浑身全是毛，长了两个脑袋的大妖怪，专门抓爬山的小孩子。小孩子要是被它抓住了，就再也见不到爹爹妈妈了。

事件：状态更新（原文可查）

> 提示：小敏有些害怕

**旁白**：小敏有些害怕，你看见有用，继续讲述着听来的故事。村子里的小孩子因为妖怪少了大半，到后面没人敢去悬崖边了。

**旁白**：妖怪很急，于是就变身成了一个背着剑的女子，她告诉小孩子，只要在山崖边攀爬就能快快长大，很多小孩子受了骗，被他给抓住了。

**小敏**：哇...〔动态值：sta_GetPStr('xiaomin')〕，这个妖怪好吓人，有没有办法打倒他啊？。

**旁白**：你告诉小敏当然有了。后来妖怪的妖力越变越强，已经可以自己出来抓小孩子了。眼看村里的小孩子越变越少，事情终于有了转机。有一个小孩子因为每天吃了很多饭，长得又高又大，妖怪拖不动，活活累死了，把肚子里的小孩子们全放出来了。

**小敏**：小敏明白了，只有多吃饭饭才能不被妖怪抓，小敏再也不爬山了，小敏要多吃饭饭！

事件：状态更新（原文可查）

**旁白**：小敏牵住你的手，嘻嘻一笑，露出了两颗还没长齐的小虎牙。

**小敏**：〔动态值：sta_GetPStr('xiaomin')〕，我们回去吃饭饭，今天小敏要吃好多好多，长高高！

**旁白**：小孩子的忧伤来的快，去得也快，很快就和着鸟鸣，消失在了静谧的山林之中。小敏蹦蹦跳跳地往回走了。

条件：状态条件：GetBranchStep('emei_20210322')==-1

**条件成立**

事件：阅历 2000

事件：人物离开

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 8

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：呜呜呜...好痛，手上流血血了。

### 补充文本字段（含状态表达式）

> 提示：涂抹伤药中


## 阶段 8 · 送小敏回家

原任务名：快快长大  
原交互题：

送小敏回家

来源：`src/app/story/branch/emei_kkzd_8.lua`

### 剧情段 1

**小敏**：婆婆，我回来了！

**李婆婆**：你这个娃儿，咋个把手弄伤了？

**旁白**：你一路护送，将小敏安全地送回了家。李婆婆看着小敏的手臂心疼不已，问她是怎么弄伤的，小敏摸着脑袋嘻嘻笑，但是没有把山上的事说出来。

**小敏**：婆婆，今天〔动态值：sta_GetPStr('xiaomin')〕来了，我们多弄点饭饭。我去地里头挑菜菜了！

**旁白**：小敏呼哧呼哧地往菜地去了。趁着这个间隙，你将山上的事告知给了李婆婆...2

> 提示：李婆婆有些生气

**李婆婆**：咳咳咳！爬山可以长大，这是哪个说的蠢话？这么小的娃儿，要是在山上出了啥子事情，那该怎么办！？

**旁白**：李婆婆十分生气，用拐杖猛戳地面，同时伴随着剧烈的咳嗽。你赶紧安慰李婆婆，小敏已经没有危险了，消消气。

**李婆婆**：诶...我这孙女儿，哪个人说的话她都信。要是她爹妈在，教教她就好了。

**旁白**：李婆婆叹息着，伤感地望了望远处的小敏。此时小敏正伏在地上，细心地掐着山戎草，汗水从她的额头流淌，她用袖子抹了抹，干劲丝毫不减。

**李婆婆**：这次多谢你了〔动态值：sta_GetPStr('emei_lpp')〕，今天就在我们这凑合一顿。你要是再不答应，老太婆这张脸就没得地放了。

**旁白**：李婆婆盛情难却，你只好答应了她。你走到灶房，帮她一起做饭。

事件：事件指令 · fadeOut

**小敏**：哇，〔动态值：sta_GetPStr('xiaomin')〕，你的包袱里有好多肉肉，比酒馆里面的肉肉还多！

**小敏**：拿碗碗，拿筷子。

**小敏**：柴火不够了，敏敏去搬。

事件：人物出现或移动

事件：状态更新（原文可查）

事件：事件指令 · fadeIn

事件：交互反馈

**旁白**：饭很快做好了，小敏拿着木勺为你们盛饭，很是乖巧。她看着满桌的饭菜眼睛都直了，但是你们不动筷子，她也不动，直到李婆婆为她夹菜，她才嘻嘻一笑，吭哧吭哧地吃了起来。

**李婆婆**：吃慢一点，莫呛着了。〔动态值：sta_GetPStr('emei_lpp')〕你也吃，菜冷了就不好吃了。

**旁白**：不知是不是在山上太累的缘故，小敏吃得很多，吃得很快，到后面小肚子变得圆滚滚的，把衣服都撑起来了。

**旁白**：她晃动着筷子，似乎有点吃不下了，眉毛都攒在一起，但是仍然不停往嘴巴里塞东西。

**李婆婆**：你这娃儿，吃这么多，莫把肚子吃坏了。

**小敏**：嘻嘻，今天有肉肉吃，小敏要多吃一点。〔动态值：sta_GetPStr('xiaomin')〕说过，多吃饭饭，这样就可以长大大了！

**旁白**：小敏胀着了，皱着眉毛一直揉肚子。你想起她在山上说的话，小敏似乎对长大特别的渴望。于是你夹了一片肉问她，为什么想快快长大啊。小敏半伏着腰，嘴巴靠在碗沿上，眼睛侧在一边，眨的很慢。

**小敏**：婆婆给敏敏说，爹爹妈妈不在家，是给敏敏挣钱钱去了。敏敏晓得钱钱是啥子，但是没有钱钱。

**小敏**：敏敏也想挣钱钱，但是村里的叔叔婶婶都说敏敏太小了，不能挣钱钱，只有等敏敏长大了才能挣。

**小敏**：所以敏敏想快点长大。如果小敏有了钱钱，爹爹妈妈就不用去成都，就可以留在家里面了...

**旁白**：小敏抱着碗往灶房刷碗去了，你看着她小小的背影莫名感到一阵心酸。爹娘不在身边，奶奶体弱，这个只有七岁的小女孩，不得不学会这个年纪本不该有的懂事与坚强。她不哭，不闹，唯一的祈求就是能够快快长大，让爹娘回到自己身边。

**李婆婆**：老太婆没有照顾好孙女儿，小敏是个可怜的娃娃。

**旁白**：你瞥见李婆婆抹了抹发红的眼睛，眼含泪光。

**李婆婆**：小敏她爷爷生前做买卖，欠了一屁股债。死了以后还要拖累年轻人还债，苦了三代人。我这把老骨头不但帮不上忙，还尽给他们找麻烦。

**旁白**：李婆婆嗫嚅不语，转头进了卧房。良久，她拄着拐杖，手持一封书信走了出来。

**李婆婆**：孙女儿想爹娘了，老太婆心里也难过。不让孙女儿见她爹娘一面，她的心结，怕是就解不开了。

**李婆婆**：〔动态值：sta_GetPStr('emei_lpp')〕，老太婆写了一封信，想麻烦你到我儿子张有福做工的地方，成都蜀锦坊走一趟，让他们两口子回村里见小敏一面。

**旁白**：李婆婆弯身向你请求，你赶紧将她扶起，应下了这件事。

**李婆婆**：真的麻烦你了〔动态值：sta_GetPStr('emei_lpp')〕，老太婆家里穷，没得啥拿得出手的谢礼，这一点碎银，你拿去买酒喝。

**收下谢礼**

事件：金钱 500

**李婆婆**：麻烦了〔动态值：sta_GetPStr('emei_lpp')〕，这份恩情，老太婆我记下了。

**不用**

**旁白**：成都峨眉不算太远，这件事只是小事一桩，你向李婆婆道了声谢，推辞了谢礼。

**李婆婆**：诶，都说走江湖的有侠义，真是如此啊。〔动态值：sta_GetPStr('emei_lpp')〕，这份恩情，老太婆我记下了。

事件：状态更新（原文可查）

> 提示：你的体力恢复了

事件：家书 × 1

事件：事件指令 · branchSign

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 9

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。


## 阶段 9 · 麻烦找个人

原任务名：快快长大  
原交互题：麻烦找个人

前往成都蜀锦坊给小敏爹娘送信

来源：`src/app/story/branch/emei_kkzd_9.lua`

### 剧情段 1

**旁白**：你一路来到成都蜀锦坊，向这里的掌柜白夫人说明了来意...2

**白夫人**：〔称呼·102〕你是来找有福的？有福正在坊里搬送染料呢。你稍等，奴家去叫他一声。

**旁白**：白夫人转身进了坊内。你百无聊赖，便四处环顾了一番。蜀锦坊外，客人们围站在大门口，人山人海。侧门运送染料的马车络绎不绝，看来这正是忙碌的时节。

> 提示：白夫人回来了

**白夫人**：有福已经在衣料架旁等着了，〔称呼·102〕你去寻他吧。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 10

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

**白夫人**：近来生意太红火了，人手根本不够啊。

**张有福**：大伙儿加把劲！白夫人说了，等忙问这个月，就给我们长工钱，两钱银子呢！


## 阶段 10 · 说明来意

原任务名：快快长大  
原交互题：说明来意

告知张有福来意

来源：`src/app/story/branch/emei_kkzd_10.lua`

### 剧情段 1

**旁白**：你一路来到蜀锦坊坊内，一眼就瞧见一个浑身都是染渍的精壮汉子。那汉子左右踱步，面带愁容，很是焦虑，连别人叫他姓名也不理睬。直到你的出现，他才回过了神，急忙朝你靠了过来。

**张有福**：〔称呼·102〕你是我娘拜托来的？难不成家里出了什么事了？

**旁白**：看来这人就是张有福了。你将信件交给他，让他放宽心，小敏和李婆婆都很安全。

**张有福**：呼...那就好，真是吓死我了。

**旁白**：听见了你的安慰，张有福这才收了一口气。他拆开信件，仔仔细细盯着上面的每一个字，忽的挠头一笑。

**张有福**：嘿，我不识字...我去叫我老婆子来看。

**旁白**：张有福急匆匆转了回去。不多时，一名衣着围裙的妇女走了过来。

事件：人物出现或移动

**张有福**：峨眉离成都这么远，真是辛苦〔称呼·102〕了。我这口子不识字，让〔称呼·102〕笑话了。

**旁白**：敏儿娘接过信件，一字一句地读了起来。读着读着，她夫妻二人已急的像是热锅上的蚂蚁。

**敏儿娘**：〔称呼·102〕你快告诉我，我女儿没出事吧？

**旁白**：张有福健硕的双腿正在止不住地发抖，敏儿娘更是泪如雨下。你将在山上的事一一告诉了他们，夫妻二人哽咽不语，泪下潸然。

**敏儿娘**：女儿吃苦，是我这个做娘的不对...

**张有福**：你也莫说这个，是我没用，还不清爹的债，连累一家受苦。

**旁白**：小敏出了这么一档子事，张有福夫妇都很自责。有一位在他们身后一直听着的绣娘，忍不住开口说道。

**绣娘**：有福哥，月舒姐，六七岁的娃娃没有爹爹妈妈陪，啥子事都干得出来。今天是爬悬崖，明天就可能离家出走。

**绣娘**：不是做妹妹的说你们，你们真该留在峨眉陪娃娃长大。

> 提示：敏儿娘哭得更厉害了

**敏儿娘**：姐妹啊，你的话我和你有福哥何尝不清楚，哪个当爹当娘的不想留在孩子身边？

**敏儿娘**：峨眉那地方不比成都，穷得叮当响，生意做不成，地头收成差。

**敏儿娘**：我嫁给你有福哥的时候，家里连块完整的布都没有，几天都吃不上一顿饱饭，还要拿出余粮换钱，好给婆婆治病，给死去的公公还债。

**敏儿娘**：女儿四岁的时候吃不饱饭，天天喊饿，靠喝水骗肚子。一件破破烂烂的衣服缝缝补补穿几年，冬天还赤着脚。

**敏儿娘**：脚扎破了抹不起伤药，脓水留了满床。患上风寒天天咳嗽，请不起大夫，人瘦的只剩骨头。呜呜...当妈的看到这些心都要碎了。

**旁白**：敏儿娘痛哭流涕，眼睛都红肿了，靠在丈夫怀里久久说不出话。张有福盯着母亲寄来泛黄的信封，一瞬间仿佛苍老了十岁。

**绣娘**：月舒姐，有福哥，是我不好，我不了解你们的苦衷...

**张有福**：没事，你也是为我们好。

**张有福**：我们是在女儿四岁时离开的，那时候想着，我们夫妻苦了一辈子，不能让女儿也跟着苦一辈子。

**张有福**：我们要让娃娃有钱读书，有钱学手艺，能够吃饱穿暖，再也不受委屈。

**张有福**：峨眉赚不到钱，我们就到成都。成都赚不到钱，我们就到中原，天南海北我们都要赚到钱！

**旁白**：起风了，池子里的染料熏得人怎么也睁不开眼睛。有福抹了抹脸，汗水从粗糙的额头蜿蜒直至脖颈，在脸上刻下一道道无情的伤痕。那是岁月留给他的衰老，那是为人父母的力量与坚毅。

**旁白**：有福拍了拍妻子的肩膀，两人一同起了身，向你弯腰行礼。

**张有福**：小敏的事不是小事，〔称呼·102〕，我们这就去收拾行李回去。诶，最近坊里忙，不知道白夫人会不会同意，得去和她说一声。

事件：人物出现或移动

事件：人物离开

事件：家书 × -1

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 11

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

**白夫人**：近来生意太红火了，人手根本不够啊。

**张有福**：大伙儿加把劲！白夫人说了，等忙问这个月，就给我们长工钱，两钱银子呢！


## 阶段 11 · 张有福夫妇想回家，但不知白夫人会不会同意

原任务名：快快长大  
原交互题：

张有福夫妇想回家，但不知白夫人会不会同意

来源：`src/app/story/branch/emei_kkzd_11.lua`

### 剧情段 1

**旁白**：你远远听见白夫人与张有福的争吵之声...2

**张有福**：夫人啊，看在我夫妇平日里为蜀锦坊做牛做马的份上，您就准了我们这次吧。

**白夫人**：有福啊，不是夫人不体谅你们。我也是当娘的，你们的苦衷我了解。

**白夫人**：只是店里的生意你们也看见了，要是走得开，我怎会不让你们走？

**白夫人**：一年到头没有几天好生意。再过两个月，再过两个月，夫人我定准你们的假，再忍忍。

**张有福**：......

**旁白**：白夫人苦口婆心地劝说张有福留下，张有福胀红了脸，拳头攥得死紧，不发一语。

**旁白**：白夫人看见有福的脸色，知道此番是说不通了，一声短叹，给他沏了壶茶。

**白夫人**：罢了，可怜天下父母心，夫人我就为你们破例一次。

**张有福**：多谢夫人！

**白夫人**：你不要谢的太早，有福，人情是人情，规矩是规矩，有些话，夫人得先和你说好。

**白夫人**：十天，十天之内必须回来。回不来，就休怪夫人我无情了。而且，这个月我只能算你们一半工钱。

**张有福**：是...是，那是自然。多谢夫人成全。

> 提示：有福苦涩地笑了笑

事件：人物出现或移动

**敏儿娘**：怎么样，夫人她同意了吗？

**张有福**：同意了，我们和〔称呼·102〕说一声，回峨眉吧。

事件：人物出现或移动

事件：人物离开

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 12

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

**白夫人**：近来生意太红火了，人手根本不够啊。

**张有福**：大伙儿加把劲！白夫人说了，等忙问这个月，就给我们长工钱，两钱银子呢！


## 阶段 12 · 张有福夫妇回峨眉了

原任务名：快快长大  
原交互题：

张有福夫妇回峨眉了

来源：`src/app/story/branch/emei_kkzd_12.lua`

### 剧情段 1

**旁白**：山路颠簸，你们辗转数日，终是到了峨眉。临近龙池村，有福夫妇又欣喜又期待，像是外乡人一般，四处环顾着村庄的一切。

事件：人物出现或移动

**旁白**：干农活的村民们见到有福夫妇，纷纷放下锄头，说笑起来。

**吴有为**：有福和月舒回来咯！

**张有福**：嘿嘿，吴大哥好久不见。

**李小花**：月舒姐，这次回来耍几天？有空姐妹几个搓几把牌耍。

**敏儿娘**：哈哈，不了不了，这次回来看娃娃，耍不成。

**旁白**：愈来愈多的村民们过来和有福夫妇寒暄，忽的，你看见一个光着脚，浑身都是泥巴的小家伙往你们的方向狂奔而来。

**旁白**：她一手拿着麦穗，一手擦着眼睛，瘦小的身影在人群中毫不起眼，但对于有福夫妇来说，她却是那么的温暖，那么的引人注目。

事件：人物出现或移动

**小敏**：呜呜呜，爹爹，妈妈！！！

**敏儿娘**：幺儿！

**小敏**：呜呜，敏敏好想你们，敏敏好想你们。

**旁白**：布匹汇聚在一起成了衣服，思念交织在一起，便成了滚烫的眼泪与眯成一条缝的笑容。

**旁白**：布匹汇聚在一起成了衣服，思念交织在一起，便成了滚烫的眼泪与眯成一条缝的笑容。小敏扑到爹娘的怀里哇哇大哭，半年的委屈与等待在这一刻倾泻而出。敏儿娘鼻子发酸，强撑着笑容为女儿擦拭眼泪。

**敏儿娘**：妈妈半年没有见到敏敏，敏敏长高了，长大了。

**张有福**：乖娃娃，想爹爹了没得？在屋头乖不乖，平时惹没惹你婆婆生气？

**小敏**：想，每天都想！小敏很乖，小敏没有惹婆婆生气。

**张有福**：走，我们回家去见婆婆。今天爹爹妈妈给你做好吃的，吃肉肉。

**小敏**：哈哈哈，太好了，有肉肉吃了！

> 提示：小敏拉住了你的手

**小敏**：〔动态值：sta_GetPStr('xiaomin')〕，你跟我们一起去吃肉肉好不好？

**敏儿娘**：对，〔称呼·102〕你对我们家有大恩，这一顿饭啊，我们是请定了。

**旁白**：众人哈哈大笑，你也不推辞，答应了这个邀约。

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 13

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

**白夫人**：近来生意太红火了，人手根本不够啊。

**张有福**：大伙儿加把劲！白夫人说了，等忙问这个月，就给我们长工钱，两钱银子呢！


## 阶段 13 · 和小敏一同回家

原任务名：快快长大  
原交互题：

和小敏一同回家

来源：`src/app/story/branch/emei_kkzd_13.lua`

### 剧情段 1

**张有福**：娘，我们回来了。

**李婆婆**：回来了？呵呵，回来就好。你看这娃娃，你们一回来就黏着她妈。孙女儿，快下来，让你妈妈好好走路。

**敏儿娘**：娘，最近身体还好吧？有福寄回来的药材，你一定要按时吃啊。

**李婆婆**：老太婆身子骨还硬朗，你们小两口不要为我费心。

**李婆婆**：这次我拜托〔称呼·102〕让你们回来，白夫人没说啥子吧？

**张有福**：没有...夫人她答应得很爽快。月舒，和我去灶房做饭。〔称呼·102〕，要麻烦你等一会儿了。

**小敏**：小敏也要帮忙！

**敏儿娘**：呵呵，我的乖女儿长大以后一定是一个大厨。

事件：事件指令 · fadeOut

事件：交互反馈

**旁白**：有福一家都进了灶房做饭，你在桌前等待，依稀能听见有福和李婆婆的窃窃私语和伤感的叹息声。

**敏儿娘**：今晚就走？娃娃可能受不了。

**张有福**：时限不够了，我们如果按时不到，掌柜的那边要翻脸。

**旁白**：小敏在灶房内兴奋的喊叫着，琳琅的饭菜牵动了她的味蕾，不时咽着唾沫。很快，饭上桌了，李婆婆擦了擦发红的眼睛，若无其事地说笑了起来。

事件：状态更新（原文可查）

事件：事件指令 · fadeIn

**小敏**：哇！好多菜菜啊，这个肉包子是小敏最喜欢吃的！

**敏儿娘**：来，好女儿多吃点。

**旁白**：有福夫妇并没有怎么动筷子，一直在不停地给小敏夹菜。小敏吃的开心极了，小肚子胀得都快看不到脚尖了。

条件：状态条件：GetP('xiaomin_choice1')>=1

**条件成立**

**小敏**：红烧肉太好吃了，和〔动态值：sta_GetPStr('xiaomin')〕给我的肉包子一样好吃！

**张有福**：好吃的话多吃一点，不够的话，爹再去给你做。

条件：状态条件：GetP('xiaomin_choice2')>=1

**条件成立**

**小敏**：妈妈，那天在山上，〔动态值：sta_GetPStr('xiaomin')〕给我讲了一个故事，悬崖上是不是真的住着大妖怪啊？

**旁白**：小敏说起那天的事，你有些不好意思，有福夫妇相视而笑。

**敏儿娘**：当然是真的。那只大妖怪啊，长得非常非常凶，专捉不听话，到悬崖边耍的小娃娃。

**小敏**：唔...〔动态值：sta_GetPStr('xiaomin')〕说的果然是真的，小敏再也不去了。小敏要听〔动态值：sta_GetPStr('xiaomin')〕的，多吃饭饭！

**敏儿娘**：好女儿，你要把这话牢牢记在心里，多吃饭饭。

**小敏**：嗯！小敏记住了！

**条件不成立**

**小敏**：妈妈，那天在山上，〔动态值：sta_GetPStr('xiaomin')〕给我说，爬山山不能长大，但是我还是想爬...

> 提示：敏儿娘把小敏抱在了怀中

**敏儿娘**：乖女儿，娘给你讲个故事，你想不想听？

**小敏**：想！

**敏儿娘**：从前啊，山腰住着一个浑身全是毛，长了两个脑袋的大妖怪，专门抓爬山的小孩子。小孩子被他抓住，就再也见不到爹爹妈妈了。

**小敏**：哇...妈妈，这个妖怪好吓人。

**敏儿娘**：对啊，这个妖怪可厉害了，村子里的小孩子因为它少了大半，到后面没人敢去悬崖边了。

**敏儿娘**：妖怪很急，于是就变身成了一个背着剑的女子，她告诉小孩子，只要在山崖边攀爬就能快快长大，很多小孩子受了骗，被他给抓住了。

**小敏**：那天那个大姐姐就是妖怪变的！妈妈，这个妖怪这么可恶，有没有办法打倒他啊？

**敏儿娘**：当然有了。后来妖怪的妖力越变越强，已经可以自己出来抓小孩子了。

**敏儿娘**：眼看村里的小孩子越变越少，事情终于有了转机。

**敏儿娘**：有一个小孩子因为每天吃了很多饭，长得又高又大，妖怪拖不动，活活累死了，把肚子里的小孩子们全放出来了。

**小敏**：小敏明白了，只有多吃饭饭才能不被妖怪抓，和那天〔动态值：sta_GetPStr('xiaomin')〕说的一样，真的要多吃饭饭！小敏再也不爬山了。

**敏儿娘**：好女儿，你要把这句话牢牢记在心里

**小敏**：嗯！小敏记住了！

**小敏**：妈妈，你们可不可以答应我一件事啊？

**旁白**：小敏用力握紧娘亲的手，脸上紧张兮兮的，似乎很怕娘亲拒绝。敏儿娘亲了一下女儿，让她尽管说。

**小敏**：你们这次回来可不可以不走了啊？小敏不想让你们走...

**敏儿娘**：乖女儿，你受委屈了...

**旁白**：有福一口饮干碗里的酒，敏儿娘嗫嚅着嘴唇，掩面痛哭，眼泪止不住的往下掉。小敏用手指擦拭母亲脸上的泪，急得自己也快流下泪了。

**小敏**：妈妈你不要哭啊！是小敏不好，小敏惹妈妈伤心了。

**敏儿娘**：乖女儿，不是你的错，妈妈答应你，妈妈就待在家陪你，不走了。

**旁白**：得到了娘亲肯定的答复，小敏高兴的上蹿下跳，不停在说：“我有爹爹妈妈了”。

**旁白**：这顿饭吃的很久，吃到后面天暗了，菜凉了，笑声停了，倦意来了，小敏靠在娘亲的怀里，沉沉地睡下了。

**小敏**：呼...呼...

**旁白**：小敏睡得很熟，有福夫妇看着女儿睡着的模样，笑着说起女儿和半年前的变化。说到情起处，敏儿娘摸着女儿的脸，簌簌流下泪来。

**敏儿娘**：有福哥，我们可不可以在家里面多呆几天？

**旁白**：相见时难别亦难，有福红着眼眶，亲了亲女儿的额头，向你行了礼，一言不发地向外走了。

**李婆婆**：诶...月舒，你们走吧，等这娃娃醒了，你们想走也走不成了。

**敏儿娘**：娘...

**旁白**：敏儿娘握着小敏的手迟迟没有松开。直到有福进来催促，她才不舍得撒开了手，将小敏轻轻放到了床上。

**张有福**：娘，我们走了。您在家里要注意身体，按时喝药。敏娃子还小，平时让您费心了。

**李婆婆**：娘的事你们不用担心，倒是你们，坊里活多，莫累坏了身子，有空多回来看看。

**张有福**：〔称呼·102〕，此番真是多谢你了。如果不是你发现得早，小敏说不定真会在崖底出现意外。

**旁白**：小敏一家向你道谢，你摆了摆手，表示不用。

**张有福**：月舒，我们走吧。娘，枕头下面我放了二十两银子，不够的话写信到成都给我们。

**旁白**：有福没有叫醒女儿的梦，轻轻关上了门。

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 14

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

**白夫人**：近来生意太红火了，人手根本不够啊。

**张有福**：大伙儿加把劲！白夫人说了，等忙问这个月，就给我们长工钱，两钱银子呢！


## 阶段 14 · 到村口送别有福夫妇

原任务名：快快长大  
原交互题：

到村口送别有福夫妇

来源：`src/app/story/branch/emei_kkzd_14.lua`

### 剧情段 1

**张有福**：〔称呼·102〕，就送到这吧，以后你来成都一定要来蜀锦坊，我请你喝酒。

**旁白**：有福夫妇向你辞别。他们打着灯笼，背着行李，脊背微微弯曲，离开了这片熟悉又陌生的土地。除了脚底沾着的泥土，他们如流星一般闪过，带走了女儿的一片伤心，却很快又还给了她。

**敏儿娘**：有福哥，我想到女儿醒来的样子就想哭...

**张有福**：走吧，等我们赚够了钱就回来，再也不离开她了。

**旁白**：有福夫妇的身影在视野中越变越小，眼看就要消失在茫茫的夜色。忽的，村口传来一声震天的犬吠，几道急促的脚步声汹汹涌来。

事件：人物出现或移动

**小敏**：爹爹，妈妈！

事件：状态更新（原文可查）

**敏儿娘**：幺儿！

**旁白**：所有人都没想到，小敏会在这个时候赶来。灯光在小女孩心碎的哭声中摇曳，小敏光着脚，摸着黑的狂奔，眼泪如决堤江河，冲碎了每个人的心防。

**旁白**：敏儿娘扔下行李，与奔来的女儿抱在一起。

**小敏**：呜呜，我不想让你们走！妈妈你答应了我不走的，呜呜，你们不要走！

**旁白**：小敏捶打着母亲的肩膀，干涩的嘴角流出血来。这一幕痛彻心扉，你只觉胸膛遭遇了巨石落下，久久说不出话。

**张有福**：女儿乖，爹爹妈妈要去成都给你赚钱钱。等赚够了钱，爹爹妈妈就回来陪你，再也不走了。

**敏儿娘**：乖娃娃，你要在家里快快乐乐地长大，长高高，长壮壮，好好照顾婆婆。

**小敏**：呜呜，小敏能吃苦，小敏能照顾婆婆，爹爹妈妈，你们再待几天好不好？

**旁白**：小敏死死牵着母亲的衣角不撒手。有福向你露出了乞求的眼神，你鼻子发酸，从身后拉走了小敏。小敏没有挣扎，因为她已经习惯了这样的痛楚。

**旁白**：有福拉着伤心欲绝的妻子走了。他们夫妇三步一回头，走得越远，小敏的哭声就越大。但随着时间的流逝，哭声与背影都逐渐消失在银白的月光中。

事件：人物离开

**旁白**：不远千里回家，匆匆一面却又要分别。这世间的拥抱太短，而离别总是太长。

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 15

### 当前阶段的其他 NPC 对白

**李婆婆**：诶，造孽的娃娃...是我这个婆婆没把你照顾好。

**小敏**：呼...呼（熟睡中）

**白夫人**：近来生意太红火了，人手根本不够啊。

**张有福**：大伙儿加把劲！白夫人说了，等忙问这个月，就给我们长工钱，两钱银子呢！

### 关联交互 · 36904_8.lua · 段 1

条件：状态条件：GetBranchStep('emei_kkzd') == 14

**条件成立**

**小敏**：呼...呼...

> 提示：小敏睡着了

→ 结束本次交互；后续需按条件再次触发


## 阶段 15 · 安慰

原任务名：快快长大  
原交互题：安慰

和小敏说说话

来源：`src/app/story/branch/emei_kkzd_15.lua`

### 剧情段 1

**旁白**：爹娘走了，小敏再也没有喊叫。她呆呆地坐在村口，望着脚印远去的方向，手臂环在膝盖，像是在拥抱夜晚的寒凉。

**小敏**：〔动态值：sta_GetPStr('xiaomin')〕，我口好干，想喝水。

**旁白**：小敏哭得太久了，导致嘴巴有些干裂出血。她接过水壶，咕噜咕噜地喝了起来。

**小敏**：〔动态值：sta_GetPStr('xiaomin')〕，你说爹爹妈妈什么时候能再回来一次啊？爹爹做的饭真好吃，妈妈的手手好暖和。

**旁白**：小敏擦干眼睛，强撑着笑容嘻嘻笑。你有些心酸，告诉她爹爹妈妈是出去给敏敏买肉包子了，很快就回来了。

**小敏**：嘻嘻，小敏最喜欢吃肉包子了。以后长大了小敏要当包子师傅，天天吃包子！

**小敏**：婆婆喜欢芹菜，小敏给她做芹菜包子。爹爹喜欢猪肉包子，小敏给他做猪肉包子。

**小敏**：妈妈喜欢吃...嗯...妈妈不喜欢吃包子，每次有包子，她都说她不喜欢吃包子，给敏敏吃了。

**小敏**：吴大叔喜欢韭菜饺子，村长婆婆喜欢白菜饺子，〔动态值：sta_GetPStr('xiaomin')〕，你喜欢吃什么包子呀？

**旁白**：峨眉的夜晚很冷，小敏被冻得直哆嗦。你握住她冰冷的小手帮她取暖，笑着对她说，只要是小敏做的包子，你都喜欢吃。

**小敏**：哈哈哈，小敏答应〔动态值：sta_GetPStr('xiaomin')〕，以后给〔动态值：sta_GetPStr('xiaomin')〕做包子吃。

**小敏**：只是小敏现在还不会做，要长大才行。呀...又是一件长大才能做的事，小敏要多吃饭饭，快快长大！

**旁白**：小敏乌黑的眼睛闪烁着明亮的光彩。她攥紧了小拳头，将自己的小愿望深深刻进了心里。

事件：人物出现或移动

**李婆婆**：咳咳咳，好孙女，你到哪去了？

**旁白**：不远处传来李婆婆焦急的喊叫声。李婆婆满头大汗，拄着手杖，迈着比平时大了好几倍的步子来到你们身前，见到小敏平安无恙之后才松了一口气。

**小敏**：嘻嘻，婆婆，我来村口送爹爹妈妈了。

**李婆婆**：你这个娃娃，趁婆婆不注意跑了出来，还不跟婆婆说，看回去咋个收拾你。

**旁白**：李婆婆牵住小敏，向你感激地道了谢。

**李婆婆**：多谢了〔动态值：sta_GetPStr('emei_lpp')〕，如果不是你陪在身边，这个娃娃指不定弄出什么岔子来。

**小敏**：婆婆婆婆，刚刚小敏答应了〔动态值：sta_GetPStr('xiaomin')〕一件事，长大以后要给你们做包子吃。

**旁白**：小敏兴奋地缠着婆婆说方才的事，李婆婆笑着地摸了摸孙女的头，让她记住和你的承诺。

**李婆婆**：好孙女，回去睡觉了，跟〔称呼·102〕行礼道别。

**旁白**：李婆婆要带小敏回去，小敏很不舍，但还是照着婆婆的话做了。

**小敏**：〔动态值：sta_GetPStr('xiaomin')〕，我要回去睡觉觉了，你平时要多来找我耍呀！我们耍捉迷藏，你一定抓不住我~

**旁白**：小敏亲了一下你的额头，与李婆婆一前一后往回去了。临别的一刹那，小敏红着眼睛，往成都的方向最后望了一眼。

事件：人物返回

**旁白**：你从这缕目光中感觉到了一股力量。这股力量会跨越千山万水，来到所爱之人的身上，凝为一种名为“思念”的平安符。在下一次相逢时，这道平安符会化作发自内心的笑容、热泪与拥抱。

**旁白**：小敏的背影愈来愈小了，眼看就要消散在茫茫的夜色中，这时灯火熄灭，月光闪耀，满地银白，你一阵恍惚，似乎看到了一幅画面。

**旁白**：那是一个温暖的春夜，全家人欢声笑语，齐聚一堂。

**旁白**：病愈的奶奶精神矍铄，外出归家的爹爹攒够了钱，志得意满地要添置家具。而小敏，她穿着暖和的新衣裳，笑嘻嘻地在灶房和娘亲一起捏包子，芹菜馅，猪肉馅，韭菜馅，应有尽有。

**旁白**：小敏留了一只包子给自己，那是一只很大的包子，香喷喷的，面皮松松软软，轻轻一摁就能留下一个手印。

**旁白**：小敏咯咯直笑，在家人的鼓励下咬了一大口，随后她长大了，足有金顶山崖一般高。她兴奋地将包子举到头顶，仰头看当中的馅料，里面塞满了猪肉与月光。

条件：状态条件：GetP('xiaomin_hg')<1

**条件成立**

事件：阅历 5000

条件：状态条件：GetP('xiaomin_hg')==1

**条件成立**

事件：阅历 6500

条件：状态条件：GetP('xiaomin_hg')==2

**条件成立**

事件：阅历 8000

条件：状态条件：GetP('xiaomin_hg')>=3

**条件成立**

事件：阅历 10000

事件：状态更新（原文可查）

> 提示：你获得了2点声望

■ 关闭支线（原指令 branchClose）：emei_kkzd

事件：事件指令 · branchUnHint

### 当前阶段的其他 NPC 对白

**李婆婆**：小敏那娃娃到哪去了？

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

**白夫人**：近来生意太红火了，人手根本不够啊。

**张有福**：大伙儿加把劲！白夫人说了，等忙问这个月，就给我们长工钱，两钱银子呢！


## 阶段 95 · 你离小敏太远了，快跟上她并藏起来

原任务名：小敏想上山  
原交互题：

你离小敏太远了，快跟上她并藏起来
剩余时间：wait

来源：`src/app/story/branch/emei_kkzd_95.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetMap() ~= 'emei'

**条件成立**

> 提示：跟踪失败了

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==95 and NpcExist ( 36904,'emei',29,12)）

**条件成立**

> 提示：小敏没有发现草丛中的你

> 提示：小敏往西北去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 5

条件：状态条件：GetBranchStep('emei_kkzd') ==95

**条件成立**

> 提示：小敏停下来了...

> 提示：似乎离得太近了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1）

**条件成立**

条件：状态条件：NpcExist ( 36904,'emei',43,20)

**条件成立**

条件：（位于emei（42,22）附近） 或 （位于emei（40,20）附近） 或 （位于emei（41,19）附近）

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==95

**条件成立**

> 提示：小敏往北面去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 2

条件：状态条件：NpcExist ( 36904,'emei',40,17) and GetBranchStep('emei_kkzd') ==95

**条件成立**

条件：（位于emei（40,20）附近） 或 （位于emei（41,19）附近）

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==95

**条件成立**

> 提示：小敏往西面的树林去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 3

条件：状态条件：NpcExist ( 36904,'emei',32,16) and GetBranchStep('emei_kkzd') ==95

**条件成立**

条件：（位于emei（29,16）附近） 或 （位于emei（30,17）附近） 或 （位于emei（32,19）附近）

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==95

**条件成立**

> 提示：小敏往西北去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 4

条件：状态条件：NpcExist ( 36904,'emei',29,12) and GetBranchStep('emei_kkzd') ==95

**条件成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：NpcExist ( 36904,'emei',24,8) and GetBranchStep('emei_kkzd') ==95

**条件成立**

条件：位于emei（27,8）附近

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==95

**条件成立**

> 提示：小敏往金顶的崖底去了

> 提示：那里似乎就是她的目的地

事件：人物出现或移动

■ 关闭支线（原指令 branchClose）：kkzd_sj

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 6

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件不成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==95

**条件成立**

> 提示：糟糕，离得太远了

> 提示：小敏跑远了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

### 关联交互 · walk_event_emei.lua · 段 1

条件：（状态条件：GetBranchStep('emei_kkzd') ==97 or GetBranchStep('emei_kkzd') ==96 or GetBranchStep('emei_kkzd') ==95） 且 （状态条件：GetP('xm_gz_failure') ==0）

**条件成立**

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==97 or GetBranchStep('emei_kkzd') ==96 or GetBranchStep('emei_kkzd') ==95）

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBranchStep('emei_kkzd') ==97 or GetBranchStep('emei_kkzd') ==96 or GetBranchStep('emei_kkzd') ==95

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

**小敏**：是哪个在我后面呀？

> 提示：小敏停下来了...

> 提示：似乎离得太近了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发


## 阶段 96 · 这个地方太空旷了，快找地方藏起来

原任务名：小敏想上山  
原交互题：

这个地方太空旷了，快找地方藏起来
剩余时间：wait

来源：`src/app/story/branch/emei_kkzd_96.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetMap() ~= 'emei'

**条件成立**

> 提示：跟踪失败了

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==96 and NpcExist ( 36904,'emei',29,12)）

**条件成立**

> 提示：小敏没有发现草丛中的你

> 提示：小敏往西北去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 5

条件：状态条件：GetBranchStep('emei_kkzd') ==96

**条件成立**

> 提示：小敏停下来了...

> 提示：似乎离得太近了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1）

**条件成立**

条件：状态条件：NpcExist ( 36904,'emei',43,20)

**条件成立**

条件：（位于emei（42,22）附近） 或 （位于emei（40,20）附近） 或 （位于emei（41,19）附近）

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==96

**条件成立**

> 提示：小敏往北面去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 2

条件：状态条件：NpcExist ( 36904,'emei',40,17) and GetBranchStep('emei_kkzd') ==96

**条件成立**

条件：（位于emei（40,20）附近） 或 （位于emei（41,19）附近）

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==96

**条件成立**

> 提示：小敏往西面的树林去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 3

条件：状态条件：NpcExist ( 36904,'emei',32,16) and GetBranchStep('emei_kkzd') ==96

**条件成立**

条件：（位于emei（29,16）附近） 或 （位于emei（30,17）附近） 或 （位于emei（32,19）附近）

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==96

**条件成立**

> 提示：小敏往西北去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 4

条件：状态条件：NpcExist ( 36904,'emei',29,12) and GetBranchStep('emei_kkzd') ==96

**条件成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：NpcExist ( 36904,'emei',24,8) and GetBranchStep('emei_kkzd') ==96

**条件成立**

条件：位于emei（27,8）附近

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==96

**条件成立**

> 提示：小敏往金顶的崖底去了

> 提示：那里似乎就是她的目的地

事件：人物出现或移动

■ 关闭支线（原指令 branchClose）：kkzd_sj

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 6

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件不成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==96

**条件成立**

> 提示：糟糕，离得太远了

> 提示：小敏跑远了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

### 关联交互 · walk_event_emei.lua · 段 1

条件：（状态条件：GetBranchStep('emei_kkzd') ==97 or GetBranchStep('emei_kkzd') ==96 or GetBranchStep('emei_kkzd') ==95） 且 （状态条件：GetP('xm_gz_failure') ==0）

**条件成立**

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==97 or GetBranchStep('emei_kkzd') ==96 or GetBranchStep('emei_kkzd') ==95）

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBranchStep('emei_kkzd') ==97 or GetBranchStep('emei_kkzd') ==96 or GetBranchStep('emei_kkzd') ==95

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

**小敏**：是哪个在我后面呀？

> 提示：小敏停下来了...

> 提示：似乎离得太近了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发


## 阶段 97 · 你离得太近了，快找地方藏起来

原任务名：小敏想上山  
原交互题：

你离得太近了，快找地方藏起来
剩余时间：wait

来源：`src/app/story/branch/emei_kkzd_97.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetMap() ~= 'emei'

**条件成立**

> 提示：跟踪失败了

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==97 and NpcExist ( 36904,'emei',29,12)）

**条件成立**

> 提示：小敏没有发现草丛中的你

> 提示：小敏往西北去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 5

条件：状态条件：GetBranchStep('emei_kkzd') ==97

**条件成立**

> 提示：小敏停下来了...

> 提示：似乎离得太近了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1）

**条件成立**

条件：状态条件：NpcExist ( 36904,'emei',43,20)

**条件成立**

条件：（位于emei（42,22）附近） 或 （位于emei（40,20）附近） 或 （位于emei（41,19）附近）

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==97

**条件成立**

> 提示：小敏往北面去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 2

条件：状态条件：NpcExist ( 36904,'emei',40,17) and GetBranchStep('emei_kkzd') ==97

**条件成立**

条件：（位于emei（40,20）附近） 或 （位于emei（41,19）附近）

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==97

**条件成立**

> 提示：小敏往西面的树林去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 3

条件：状态条件：NpcExist ( 36904,'emei',32,16) and GetBranchStep('emei_kkzd') ==97

**条件成立**

条件：（位于emei（29,16）附近） 或 （位于emei（30,17）附近） 或 （位于emei（32,19）附近）

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==97

**条件成立**

> 提示：小敏往西北去了

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 4

条件：状态条件：NpcExist ( 36904,'emei',29,12) and GetBranchStep('emei_kkzd') ==97

**条件成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：NpcExist ( 36904,'emei',24,8) and GetBranchStep('emei_kkzd') ==97

**条件成立**

条件：位于emei（27,8）附近

**条件不成立**

> 提示：小敏好像发现你了...

> 提示：这个地方似乎太空旷了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

条件：状态条件：GetBranchStep('emei_kkzd') ==97

**条件成立**

> 提示：小敏往金顶的崖底去了

> 提示：那里似乎就是她的目的地

事件：人物出现或移动

■ 关闭支线（原指令 branchClose）：kkzd_sj

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 6

条件：（状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+3） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+3 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+1 and GetCoordinateY(101)==GetCoordinateY(36904)-2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)-1） 或 （状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件不成立**

条件：状态条件：GetBranchStep('emei_kkzd') ==97

**条件成立**

> 提示：糟糕，离得太远了

> 提示：小敏跑远了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：人物出现或移动

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

### 关联交互 · walk_event_emei.lua · 段 1

条件：（状态条件：GetBranchStep('emei_kkzd') ==97 or GetBranchStep('emei_kkzd') ==96 or GetBranchStep('emei_kkzd') ==95） 且 （状态条件：GetP('xm_gz_failure') ==0）

**条件成立**

条件：（状态条件：GetCoordinateX(101)>= GetCoordinateX(36904)-1 and GetCoordinateX(101)<=GetCoordinateX(36904)+1 and GetCoordinateY(101)>=GetCoordinateY(36904)-1 and GetCoordinateY(101)<=GetCoordinateY(36904)+1） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)-2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904)+2 and GetCoordinateY(101)==GetCoordinateY(36904)） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)+2） 或 （状态条件：GetCoordinateX(101)== GetCoordinateX(36904) and GetCoordinateY(101)==GetCoordinateY(36904)-2）

**条件成立**

条件：（位于emei（28,13）附近） 且 （状态条件：GetP('step_kkzd') ==4） 且 （状态条件：GetBranchStep('emei_kkzd') ==97 or GetBranchStep('emei_kkzd') ==96 or GetBranchStep('emei_kkzd') ==95）

**条件成立**

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetBranchStep('emei_kkzd') ==97 or GetBranchStep('emei_kkzd') ==96 or GetBranchStep('emei_kkzd') ==95

**条件成立**

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 98

**小敏**：是哪个在我后面呀？

> 提示：小敏停下来了...

> 提示：似乎离得太近了...

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发


## 阶段 98 · 小敏停下来了，问询她要去哪

原任务名：小敏想上山  
原交互题：

小敏停下来了，问询她要去哪

来源：`src/app/story/branch/emei_kkzd_98.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · 36904_3.lua · 段 1

条件：玩家身份为男性

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

**旁白**：你的出现吓了小敏一跳，小敏慌慌张张的，小手紧握，不停地摇着脑袋。

**小敏**：没有没有，敏敏没有上山！敏敏只是走错路了...

**小敏**：〔动态值：sta_GetPStr('xiaomin')〕，我要回去了，你有空要找敏敏耍啊~

> 提示：小敏回家去了

**旁白**：小敏似乎有什么小秘密没有对你说。诶...还是明天再跟着她再来看看吧。

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 99

→ 结束本次交互；后续需按条件再次触发


## 阶段 99 · 小敏每天卯时初会出门，明天再来寻她

原任务名：李婆婆的委托  
原交互题：

小敏每天卯时初会出门，明天再来寻她

来源：`src/app/story/branch/emei_kkzd_99.lua`

### 当前阶段的其他 NPC 对白

**李婆婆**：诶...到底是老婆子照顾孙女儿，还是孙儿子照顾老婆子我哦...

**小敏**：小敏要快快长大，这样就能早点见到爹爹妈妈了。

### 状态监听与完成检测

条件：玩家等级条件：1000

**满足后触发**

> 提示：...

### 关联交互 · walk_event_emei.lua · 段 1

条件：（状态条件：NpcExist ( 36904,'emei',40,22)） 且 （位于emei（40,22）附近） 且 （状态条件：GetBranchStep('emei_kkzd') ==0 or GetBranchStep('emei_kkzd') ==99） 且 （状态条件：GetP('xm_gz_failure') ==0）

**条件成立**

**小敏**：呼，呼，上山山，上山山~

**旁白**：小敏张着小脑袋四处张望了一番，确定没有人跟着后，蹦蹦跳跳往山上走了。

**旁白**：你记起李婆婆的嘱咐，小敏这孩子心细，一靠近了就会被她发现，还是保持在离她三步的位置才好。

事件：人物出现或移动

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：emei_kkzd / 1

→ 结束本次交互；后续需按条件再次触发
