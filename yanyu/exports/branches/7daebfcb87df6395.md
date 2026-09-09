# 长白山聚龙泉

任务标识：`cbs_treasure_js` · 其他／待分类  
归属状态：触发地图待核  
触发地图：待确认  
图鉴／事件参考归档：长白山  
涉及地图：长白山

> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。
## 入口及前置条件

- 显式开启调用：状态条件：GetP('cbs_stone_statue') == 1；Lua 语句内调用：BranchOpen('cbs_treasure_js')（还需满足原代码条件）；来源 `src/app/story/event/book_cbs_story.lua/2/2/imp_yes/1`

## 阶段 0 · 长白山聚龙泉

原任务名：长白山聚龙泉  
原交互题：



来源：`src/app/story/branch/cbs_treasure_js_0.lua`

### 状态监听与完成检测

条件：状态条件：GetClockHour()>=23 or GetClockHour()<5

**满足后触发**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：cbs_treasure_js / 1


## 阶段 1 · 长白山聚龙泉

原任务名：长白山聚龙泉  
原交互题：



来源：`src/app/story/branch/cbs_treasure_js_1.lua`

### 状态监听与完成检测

条件：状态条件：GetClockHour()>=5 and GetClockHour()<23

**满足后触发**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ Lua 内支线跳转（条件见原文）：cbs_treasure_js / 0

### 关联交互 · cbs_treasure_cf.lua · 段 1

条件：状态条件：GetBranchStep('cbs_treasure_js')==1 and not NpcExist(32919,'cbs') and GetCoordinate() == 'cbs_28_25' and GetP('cbs_tiger_win')==0

**条件成立**

**旁白**：此地山间萤火点点，远处隐隐有野兽咆哮，与石像中所得笔记的描述别无二至...

**循声而望**

**旁白**：你仔细听辨别着声音的来源...2

> 提示：一只猛虎正在前方的林间虎视眈眈

事件：状态更新（原文可查）
