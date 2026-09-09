# 庆典花车

任务标识：`bw_huache_automove` · 活动  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：未注明  
涉及地图：

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

尚未确认入口，保留全文等待核对。

## 阶段 0 · 跟随庆典花车共庆节日，获得节日礼品

原任务名：庆典花车  
原交互题：

跟随庆典花车共庆节日，获得节日礼品
跟随进度：progress_bwlimo%

来源：`src/app/story/branch/bw_huache_automove_0.lua`

### 状态监听与完成检测

条件：状态条件：IsHuaCheNear() <= 1 and GetP('progress_bwlimo') < 100 and GetP('moveout_bwlimo')==1

**满足后触发**

事件：状态更新（原文可查）

条件：状态条件：GetP('progress_bwlimo') >= 100 and GetP('moveout_bwlimo')==1

**条件成立**

条件：状态条件：GetP('limorewardbw_second') <1

**条件成立**

> 提示：花车上掉落了几个亮闪闪的东西

事件：状态更新（原文可查）

条件：事件执行分支 · seedkeyroll

**原始执行分组 · seedkeyroll/330**

事件：拳脚注解 × 1

**原始执行分组 · seedkeyroll/331**

事件：剑术注解 × 1

**原始执行分组 · seedkeyroll/332**

事件：刀术注解 × 1

**原始执行分组 · seedkeyroll/333**

事件：枪棍注解 × 1；白芍 × 5

**原始执行分组 · seedkeyroll/334**

事件：内功注解 × 1；鹿茸 × 1

**原始执行分组 · seedkeyroll/335**

事件：轻功注解 × 1；蚕丝 × 3；乌缕 × 3

**原始执行分组 · seedkeyroll/336**

事件：洗髓丹 × 1；蚕丝 × 3；乌缕 × 3

**原始执行分组 · seedkeyroll/337**

事件：大力丸 × 3；雪银 × 3；紫金 × 3

**原始执行分组 · seedkeyroll/338**

事件：灵虚丹 × 3；雪银 × 3；紫金 × 3

**原始执行分组 · seedkeyroll/339**

事件：真龙丹 × 3；绿炼石 × 10；蓝炼石 × 10

**原始执行分组 · seedkeyroll/340**

事件：明慧丹 × 3；绿炼石 × 10；蓝炼石 × 10

事件：状态更新（原文可查）

事件：事件指令 · setTime

→ 进入支线阶段：bw_huache_automove / 1

→ 结束本次交互；后续需按条件再次触发


## 阶段 1 · 开启剩余时间：wait

原任务名：周年花车  
原交互题：

开启剩余时间：wait

来源：`src/app/story/branch/bw_huache_automove_1.lua`

### 状态监听与完成检测

条件：条件 12（详见原文）

**满足后触发**

条件：状态条件：GetMap()=='activity_3' and (GetClockHour()>=19 or GetClockHour()<5)

**条件成立**

事件：事件指令 · setTime

事件：事件指令 · huache

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：bw_huache_automove / 0

**条件不成立**

→ 结束本次交互；后续需按条件再次触发
