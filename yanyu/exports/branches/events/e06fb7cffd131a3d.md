# src/app/story/event/nl_maze_jing.lua

## 剧情段 1

条件：状态条件：GetMap() =='nl_maze_1'

**条件成立**

事件：状态更新（原文可查）

→ 转到本脚本第 2 段

条件：状态条件：GetMap() =='nl_maze_2' and ( GetP( 'nl_maze_init1' ) == 0 or GetP( 'nl_maze_init2' ) == 0 )

**条件成立**

> 提示：机关已重置

→ 转到本脚本第 2 段

条件：位于nl_maze_2（9,19）附近

**条件成立**

→ 转到本脚本第 10 段

条件：位于nl_maze_2（7,6）附近

**条件成立**

→ 转到本脚本第 20 段

→ 转到本脚本第 2 段

## 剧情段 2

条件：状态条件：GetP( 'nl_maze_init1' ) == 0

**条件成立**

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('n','temp') < 20

**条件满足时执行（循环次数由游戏状态决定）**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('n','temp') == 6

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP('n','temp') == 14

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP('n','temp')==16

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP('n','temp')==10 or GetP('n','temp')==15 or GetP('n','temp')==18

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_init2' ) == 0

**条件成立**

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('n','temp') < 42

**条件满足时执行（循环次数由游戏状态决定）**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('n','temp') == 10 or GetP('n','temp') == 30

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP('n','temp') == 2 or GetP('n','temp') == 19 or GetP('n','temp') == 21

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP('n','temp')==5

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP('n','temp')==34

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP('n','temp')==6 or GetP('n','temp')==8 or GetP('n','temp')==9 or GetP('n','temp')==18 or GetP('n','temp')==25 or GetP('n','temp')==28 or GetP('n','temp')==40

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

## 剧情段 10

条件：状态条件：GetCoordinateX(101)==12 and GetCoordinateY(101)==23

**条件成立**

**旁白**：这是一个燃烧着的铜灯，灯光朝西。
铜灯前面有几根金属杆，似乎可以控制房内的机关移动。

**移动机关**

事件：状态更新（原文可查）

→ 转到本脚本第 11 段

**重置机关**

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

**离开**

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetCoordinateX(101)==12 and GetCoordinateY(101)==19

**条件成立**

**旁白**：这是一个铜质的天球仪，天球仪中央的铜球四周均有一个圆孔，似乎刚好能将光线注入其中。

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

## 剧情段 11

条件：事件执行分支 · openClickctrl

**原始执行分组 · openClickctrl/click_finish**

条件：状态条件：GetClickX()==-1 or GetClickY()==-1

**条件成立**

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 0 or GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 5 or GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 6

**条件成立**

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==1017 or GetP('hit_now','temp')==1018

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 4 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 4 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 4 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==1011 or GetP('hit_now','temp')==1012

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 4 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 4 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 4 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==1015

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==1005 or GetP('hit_now','temp')==1013

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 4 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 4 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 4 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==1010 or GetP('hit_now','temp')==1016

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 4 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 4 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 4 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==1009

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 4 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 4 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 4 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==1006 or GetP('hit_now','temp')==1014

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 4 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 4 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 4 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 1

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 2

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 3

**条件成立**

条件：状态条件：GetP('hit_now','temp') == 1020

**条件成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 4

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 7

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('n','temp') < 20

**条件满足时执行（循环次数由游戏状态决定）**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'.. GetP('in','temp') ) == 8 or GetP( 'nl_maze_jing_'.. GetP('in','temp') ) == 9

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 转到本脚本第 40 段

## 剧情段 20

条件：状态条件：GetCoordinateX(101)==7 and GetCoordinateY(101)==12

**条件成立**

**旁白**：这是一个燃烧着的铜灯，灯光朝北。
铜灯前面有几根金属杆，似乎可以控制房内的机关移动。

**移动机关**

事件：状态更新（原文可查）

→ 转到本脚本第 21 段

**重置机关**

事件：状态更新（原文可查）

→ 转到本脚本第 1 段

**离开**

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

条件：状态条件：GetCoordinateX(101)==12 and GetCoordinateY(101)==12

**条件成立**

**旁白**：这是一个铜质的天球仪，天球仪中央的铜球四周均有一个圆孔，似乎刚好能将光线注入其中。

→ 结束本次交互；后续需按条件再次触发

→ 结束本次交互；后续需按条件再次触发

## 剧情段 21

条件：事件执行分支 · openClickctrl

**原始执行分组 · openClickctrl/click_finish**

条件：状态条件：GetClickX()==-1 or GetClickY()==-1

**条件成立**

事件：状态更新（原文可查）

→ 结束本次交互；后续需按条件再次触发

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 0 or GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 5 or GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 6

**条件成立**

→ 转到本脚本第 21 段

条件：状态条件：GetP('hit_now','temp')==2030

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==2013 or GetP('hit_now','temp')==2033 or GetP('hit_now','temp')==2034

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==2003 or GetP('hit_now','temp')==2026

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==2007 or GetP('hit_now','temp')==2017 or GetP('hit_now','temp')==2021 or GetP('hit_now','temp')==2027

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==2002 or GetP('hit_now','temp')==2005 or GetP('hit_now','temp')==2009

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==2008 or GetP('hit_now','temp')==2012 or GetP('hit_now','temp')==2016 or GetP('hit_now','temp')==2028 or GetP('hit_now','temp')==2040

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==2011 or GetP('hit_now','temp')==2015 or GetP('hit_now','temp')==2025 or GetP('hit_now','temp')==2039

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==2006 or GetP('hit_now','temp')==2010 or GetP('hit_now','temp')==2018 or GetP('hit_now','temp')==2022

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 1 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP('hit_now','temp')==2019 or GetP('hit_now','temp')==2024

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') - 6 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 0 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 8 or GetP( 'nl_maze_jing_'..( GetP('hit_now','temp') + 6 ) ) == 9

**条件成立**

事件：状态更新（原文可查）

**条件不成立**

> 提示：机关无法移动

→ 转到本脚本第 11 段

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 1

**条件成立**

条件：状态条件：GetP('hit_now','temp') == 2037

**条件成立**

> 提示：机关无法移动

→ 转到本脚本第 21 段

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 2

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 3

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 4

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('hit_now','temp') ) == 7

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('n','temp') < 42

**条件满足时执行（循环次数由游戏状态决定）**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP( 'nl_maze_jing_'.. GetP('in','temp') ) == 8 or GetP( 'nl_maze_jing_'.. GetP('in','temp') ) == 9

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 转到本脚本第 40 段

## 剧情段 40

条件：状态条件：GetP( 'jing_path_now','temp' ) == 20

**条件成立**

→ 转到本脚本第 70 段

条件：状态条件：GetP( 'jing_path_now','temp' ) == 37

**条件成立**

→ 转到本脚本第 50 段

事件：状态更新（原文可查）

条件：状态条件：GetP('jing_direction_now','temp')==1 and GetP('jing_direction_before','temp')==2 and GetP('jing_path_now','temp')>GetP('jing_path_before','temp') and math.ceil(GetP('jing_path_now','temp')/GetP('jing_path_row','temp'))==math.ceil(GetP('jing_path_before','temp')/GetP('jing_path_row','temp'))

**条件成立**

→ 转到本脚本第 50 段

条件：状态条件：GetP('jing_direction_now','temp')==1 and GetP('jing_direction_before','temp')==4 and GetP('jing_path_now','temp')>GetP('jing_path_before','temp') and math.ceil(GetP('jing_path_now','temp')/GetP('jing_path_row','temp'))==math.ceil(GetP('jing_path_before','temp')/GetP('jing_path_row','temp'))

**条件成立**

→ 转到本脚本第 50 段

条件：状态条件：GetP('jing_direction_now','temp')==4 and GetP('jing_direction_before','temp')==1 and GetP('jing_path_now','temp')<GetP('jing_path_before','temp') and math.ceil(GetP('jing_path_now','temp')/GetP('jing_path_row','temp'))==math.ceil(GetP('jing_path_before','temp')/GetP('jing_path_row','temp'))

**条件成立**

→ 转到本脚本第 50 段

条件：状态条件：GetP('jing_direction_now','temp')==4 and GetP('jing_direction_before','temp')==3 and GetP('jing_path_now','temp')<GetP('jing_path_before','temp') and math.ceil(GetP('jing_path_now','temp')/GetP('jing_path_row','temp'))==math.ceil(GetP('jing_path_before','temp')/GetP('jing_path_row','temp'))

**条件成立**

→ 转到本脚本第 50 段

条件：状态条件：GetP('jing_direction_now','temp')==2 and GetP('jing_direction_before','temp')==1 and GetP('jing_path_now','temp')<GetP('jing_path_before','temp') and math.ceil(GetP('jing_path_now','temp')/GetP('jing_path_row','temp'))==math.ceil(GetP('jing_path_before','temp')/GetP('jing_path_row','temp'))

**条件成立**

→ 转到本脚本第 60 段

条件：状态条件：GetP('jing_direction_now','temp')==2 and GetP('jing_direction_before','temp')==3 and GetP('jing_path_now','temp')<GetP('jing_path_before','temp') and math.ceil(GetP('jing_path_now','temp')/GetP('jing_path_row','temp'))==math.ceil(GetP('jing_path_before','temp')/GetP('jing_path_row','temp'))

**条件成立**

→ 转到本脚本第 60 段

条件：状态条件：GetP('jing_direction_now','temp')==3 and GetP('jing_direction_before','temp')==2 and GetP('jing_path_now','temp')>GetP('jing_path_before','temp') and math.ceil(GetP('jing_path_now','temp')/GetP('jing_path_row','temp'))==math.ceil(GetP('jing_path_before','temp')/GetP('jing_path_row','temp'))

**条件成立**

→ 转到本脚本第 60 段

条件：状态条件：GetP('jing_direction_now','temp')==3 and GetP('jing_direction_before','temp')==4 and GetP('jing_path_now','temp')>GetP('jing_path_before','temp') and math.ceil(GetP('jing_path_now','temp')/GetP('jing_path_row','temp'))==math.ceil(GetP('jing_path_before','temp')/GetP('jing_path_row','temp'))

**条件成立**

→ 转到本脚本第 60 段

条件：状态条件：GetP('jing_direction_now','temp')==3 and GetP('jing_direction_before','temp')==1 and GetP('jing_path_now','temp')<GetP('jing_path_before','temp')

**条件成立**

→ 转到本脚本第 70 段

条件：状态条件：GetP('jing_direction_now','temp')==3 and GetP('jing_direction_before','temp')==4 and GetP('jing_path_now','temp')<GetP('jing_path_before','temp')

**条件成立**

→ 转到本脚本第 70 段

条件：状态条件：GetP('jing_direction_now','temp')==1 and GetP('jing_direction_before','temp')==2 and GetP('jing_path_now','temp')>GetP('jing_path_before','temp')

**条件成立**

→ 转到本脚本第 70 段

条件：状态条件：GetP('jing_direction_now','temp')==1 and GetP('jing_direction_before','temp')==3 and GetP('jing_path_now','temp')>GetP('jing_path_before','temp')

**条件成立**

→ 转到本脚本第 70 段

条件：状态条件：GetP('jing_direction_now','temp')==4 and GetP('jing_direction_before','temp')==2 and GetP('jing_path_now','temp')>GetP('jing_path_before','temp')

**条件成立**

→ 转到本脚本第 80 段

条件：状态条件：GetP('jing_direction_now','temp')==4 and GetP('jing_direction_before','temp')==3 and GetP('jing_path_now','temp')>GetP('jing_path_before','temp')

**条件成立**

→ 转到本脚本第 80 段

条件：状态条件：GetP('jing_direction_now','temp')==2 and GetP('jing_direction_before','temp')==1 and GetP('jing_path_now','temp')<GetP('jing_path_before','temp')

**条件成立**

→ 转到本脚本第 80 段

条件：状态条件：GetP('jing_direction_now','temp')==2 and GetP('jing_direction_before','temp')==4 and GetP('jing_path_now','temp')<GetP('jing_path_before','temp')

**条件成立**

→ 转到本脚本第 80 段

→ 转到本脚本第 99 段

## 剧情段 50

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_next_start','temp') >= GetP('jing_next_border','temp')

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP('nl_maze_jing_'..GetP('jing_next_start','temp') + GetP('jing_act_now','temp')) >=1 and GetP('nl_maze_jing_'..GetP('jing_next_start','temp') + GetP('jing_act_now','temp'))<=7

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('jing_next_find','temp') == 0

**条件成立**

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_path_now','temp') > GetP('jing_path_next','temp')

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')-GetP('jing_path_row','temp')) ) == 0

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')-GetP('jing_path_row','temp')) ) == 8

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_path_now','temp') > GetP('jing_path_next','temp') + GetP('jing_path_row','temp')

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')-GetP('jing_path_row','temp')) ) == 0

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')-GetP('jing_path_row','temp')) ) == 8

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('jing_path_now','temp') == GetP( 'jing_path_end','temp' ) and ( (GetP( 'nl_maze_jing1' )==0 and GetP('jing_path_end','temp') == 4) or (GetP( 'nl_maze_jing2' )==0 and GetP('jing_path_end','temp') == 42) )

**条件成立**

→ 转到本脚本第 90 段

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('jing_path_now','temp') + GetP('jing_act_now','temp') ) == 7

**条件成立**

→ 转到本脚本第 99 段

→ 转到本脚本第 40 段

## 剧情段 60

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_next_start','temp') <= GetP('jing_next_border','temp')

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP('nl_maze_jing_'..GetP('jing_next_start','temp') + GetP('jing_act_now','temp')) >=1 and GetP('nl_maze_jing_'..GetP('jing_next_start','temp') + GetP('jing_act_now','temp'))<=7

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('jing_next_find','temp') == 0

**条件成立**

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_path_now','temp') < GetP('jing_path_next','temp')

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')+GetP('jing_path_row','temp')) ) == 0

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')+GetP('jing_path_row','temp')) ) == 8

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_path_now','temp') < GetP('jing_path_next','temp') - GetP('jing_path_row','temp')

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')+GetP('jing_path_row','temp')) ) == 0

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')+GetP('jing_path_row','temp')) ) == 8

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('jing_path_now','temp') == GetP( 'jing_path_end','temp' ) and ( (GetP( 'nl_maze_jing1' )==0 and GetP('jing_path_end','temp') == 4) or (GetP( 'nl_maze_jing2' )==0 and GetP('jing_path_end','temp') == 42) )

**条件成立**

→ 转到本脚本第 90 段

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('jing_path_now','temp') + GetP('jing_act_now','temp') ) == 7

**条件成立**

→ 转到本脚本第 99 段

→ 转到本脚本第 40 段

## 剧情段 70

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_next_start','temp') >= GetP('jing_next_border','temp')

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP('nl_maze_jing_'..GetP('jing_next_start','temp') + GetP('jing_act_now','temp')) >=1 and GetP('nl_maze_jing_'..GetP('jing_next_start','temp') + GetP('jing_act_now','temp'))<=7

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('jing_next_find','temp') == 0

**条件成立**

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_path_now','temp') > GetP('jing_path_next','temp')

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')-1) ) == 0

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')-1) ) == 8

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_path_now','temp') > GetP('jing_path_next','temp') + 1

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')-1) ) == 0

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')-1) ) == 8

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('jing_path_now','temp') == GetP( 'jing_path_end','temp' ) and ( (GetP( 'nl_maze_jing1' )==0 and GetP('jing_path_end','temp') == 4) or (GetP( 'nl_maze_jing2' )==0 and GetP('jing_path_end','temp') == 42) )

**条件成立**

→ 转到本脚本第 90 段

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('jing_path_now','temp') + GetP('jing_act_now','temp') ) == 7

**条件成立**

→ 转到本脚本第 99 段

→ 转到本脚本第 40 段

## 剧情段 80

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_next_start','temp') <= GetP('jing_next_border','temp')

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP('nl_maze_jing_'..GetP('jing_next_start','temp') + GetP('jing_act_now','temp')) >=1 and GetP('nl_maze_jing_'..GetP('jing_next_start','temp') + GetP('jing_act_now','temp'))<=7

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('jing_next_find','temp') == 0

**条件成立**

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_path_now','temp') < GetP('jing_path_next','temp')

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')+1) ) == 0

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')+1) ) == 8

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

→ 转到本脚本第 99 段

事件：状态更新（原文可查）

条件：循环检查：状态条件：GetP('jing_path_now','temp') < GetP('jing_path_next','temp') - 1

**条件满足时执行（循环次数由游戏状态决定）**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')+1) ) == 0

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

**条件不成立**

条件：状态条件：GetP( 'nl_maze_jing_'..( GetP('jing_path_now','temp') + GetP('jing_act_now','temp')+1) ) == 8

**条件成立**

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

事件：状态更新（原文可查）

条件：状态条件：GetP('jing_path_now','temp') == GetP( 'jing_path_end','temp' ) and ( (GetP( 'nl_maze_jing1' )==0 and GetP('jing_path_end','temp') == 4) or (GetP( 'nl_maze_jing2' )==0 and GetP('jing_path_end','temp') == 42) )

**条件成立**

→ 转到本脚本第 90 段

条件：状态条件：GetP( 'nl_maze_jing_'..GetP('jing_path_now','temp') + GetP('jing_act_now','temp') ) == 7

**条件成立**

→ 转到本脚本第 99 段

→ 转到本脚本第 40 段

## 剧情段 90

条件：状态条件：GetP('jing_path_end','temp') == 4

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing1' ) == 0

**条件成立**

事件：状态更新（原文可查）

> 提示：天球仪已点亮

事件：状态更新（原文可查）

> 提示：石门已开启

→ 转到本脚本第 11 段

→ 转到本脚本第 11 段

条件：状态条件：GetP('jing_path_end','temp') == 42

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing2' ) == 0

**条件成立**

事件：状态更新（原文可查）

> 提示：天球仪已点亮

事件：状态更新（原文可查）

> 提示：石门已开启

→ 转到本脚本第 21 段

→ 转到本脚本第 21 段

→ 结束本次交互；后续需按条件再次触发

## 剧情段 99

条件：位于nl_maze_2（12,23）附近

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing1' ) == 1 and GetP('jing_path_now','temp') ~= GetP( 'jing_path_end','temp' )

**条件成立**

事件：状态更新（原文可查）

> 提示：天球仪已熄灭

事件：状态更新（原文可查）

> 提示：石门已关闭

→ 转到本脚本第 11 段

→ 转到本脚本第 11 段

条件：位于nl_maze_2（7,12）附近

**条件成立**

条件：状态条件：GetP( 'nl_maze_jing2' ) == 1 and GetP('jing_path_now','temp') ~= GetP( 'jing_path_end','temp' )

**条件成立**

事件：状态更新（原文可查）

> 提示：天球仪已熄灭

事件：状态更新（原文可查）

> 提示：石门已关闭

→ 转到本脚本第 21 段

→ 转到本脚本第 21 段

## 补充文本字段（含状态表达式）

> 提示：SetP('nl_maze_jing_1020',3) SetP('nl_maze_jing_1004',6) SetTmxObjs( 'nl_maze_2' , '1004&天球仪&pic_qjd_jingend1.png&nl_maze_jing&0|1019&yes&pic_qjd_jingheng.png&yes&0|1020&铜灯&pic_qjd_jingfirst3.png&nl_maze_jing&0|9001&no&pic_door6_close.png&yes&0' )

> 提示：SetP('nl_maze_jing_2037',1) SetP('nl_maze_jing_2042',6) SetTmxObjs( 'nl_maze_2' , '2042&天球仪&pic_qjd_jingend1.png&nl_maze_jing&0|2031&yes&pic_qjd_jingshu.png&yes&0|2037&铜灯&pic_qjd_jingfirst1.png&nl_maze_jing&0|9002&no&pic_door6_close.png&yes&0' )

> 提示：SetTmxObj('nl_maze_2',GetP('jing_act_now','temp') + GetP( 'jing_path_end','temp' ),'天球仪','pic_qjd_jingend2.png','nl_maze_jing',4)

> 提示：SetTmxObj('nl_maze_2',GetP('jing_act_now','temp') + GetP( 'jing_path_end','temp' ),'天球仪','pic_qjd_jingend1.png','nl_maze_jing',0)
