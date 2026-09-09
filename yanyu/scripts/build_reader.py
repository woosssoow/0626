"""Build the curated opening sample from reconstructed APK tables.

Narrative text is never summarized or fabricated. Editorial titles/locations are
separate from original fields. Branch trees and explicit transitions are retained.
"""
from __future__ import annotations
import copy
import hashlib
import json
import re
from link_main import task_truth as full_task_truth
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TABLES = {r['source']: r['data'] for r in map(json.loads, (ROOT/'source/tables.jsonl').open())}
NPC = TABLES['src/app/excel/char_data.lua']
ITEM = TABLES['src/app/excel/item.lua']

def seq(t):
    return [(k,t[k]) for k in sorted((k for k in t if k.isdigit()),key=int)] if isinstance(t,dict) else []

def walk(t):
    if isinstance(t,dict):
        yield t
        for v in t.values(): yield from walk(v)

def readable(text):
    text=str(text).replace('\\n','\n')
    text=re.sub(r'#[0-9a-fA-F]{6}#','',text)
    text=re.sub(r'#(102|103|104)#',r'〔称呼·\1〕',text)
    text=re.sub(r'#([A-Za-z0-9_][^#\n]*)#',lambda m:'〔动态值：'+m[1]+'〕',text)
    return text.replace('#','')

def person(n):
    if n==0: return '旁白'
    if n==101: return '玩家'
    if n is None:return '未标注角色'
    if isinstance(n,str) and 'GetChatTo' in n:return '当前交谈对象'
    if isinstance(n,str) and ('Get' in n or '(' in n):return '动态角色：'+n
    if isinstance(n,str) and n.startswith("'"): return n.strip("'")
    return NPC.get(str(n),{}).get('name',f'角色 {n}（待确认）')

def item(n): return ITEM.get(str(n),{}).get('name',f'物品 {n}')

def condition(c):
    if not isinstance(c,dict): return '条件见原始数据'
    t=c.get('type')
    if t in (20,21): return (' 且 ' if t==20 else ' 或 ').join('（'+condition(v)+'）' for _,v in seq(c.get('conds',{})))
    if t==10:
        q=c.get('task'); a,b=(q.get('1'),q.get('2')) if isinstance(q,dict) else (q,q)
        if not isinstance(q,dict):return f'主线达到 {q} 或之后'
        return f'主线处于 {a}' if a==b else f'主线处于 {a}—{b}'
    if t==42:return '给予'+item(c.get('id'))
    if t==23:return '玩家身份为'+{1:'男性',2:'女性',3:'公公（原脚本分类）'}.get(c.get('sex'),str(c.get('sex')))
    if t==4:return f'{person(c.get("person"))}等级条件：{c.get("level")}'
    if t==30:return f'位于{ {"wyc":"忘忧村","nyz":"南阳渡"}.get(c.get("map"),c.get("map"))}（{c.get("x1")},{c.get("y1")}）附近'
    if t==80:return f'战斗第 {c.get("round")} 回合，时点 {c.get("time")}（原脚本值）'
    if t==47:
        s=c.get('json','').strip()
        known={
          "GetP(3022) < 10":'赤铜不足 10 个',
          "GetClockHour() >= 5 and GetClockHour() < 19":'时间在白天（5 时至 19 时前）',
          "GetP(3201) > 0 or GetP(3202) > 0":'身上已有烧刀子或米酒',
          "GetP('badwine_Chen') == 0":'此前没有给陈师傅米酒',
          "GetWeaponId( 101 ) == 0":'尚未装备兵器',
          "GetWXXW ( 101, 'ng' ) == 0":'尚未学习内功',
          "GetYiFuId (101) == 5200 or GetYiFuId (101) == 7300":'已换上指定衣裳',
        }
        if s in known:return known[s]
        m=re.fullmatch(r'GetItemType\( GetWeaponId \( 101 \) \) == (\d+)',s)
        if m:return '装备的兵器类型为'+{'1':'拳套','2':'刀','3':'剑','4':'棍'}.get(m[1],m[1])
        return '状态条件：'+s
    return '条件 '+str(t)+'（详见原文）'

# Manual editorial order, validated against explicit main/event transitions.
# This order is a reading index, never a claim that optional branches are required.
CURATION = [
 (10001,'拜访贺庄主','毓秀山庄·正厅'),
 (1101010,'换上新衣','毓秀山庄·厢房'),(1101011,'休息一晚','毓秀山庄·厢房'),
 (1101020,'清晨拜访','毓秀山庄·正厅'),(1101030,'求教陈师傅','毓秀山庄·练功房'),
 (1101040,'前往酒铺买酒','忘忧村·酒铺'),(1101041,'将酒交给陈师傅','毓秀山庄·练功房'),
 (1101042,'挑选兵器','毓秀山庄·兵器架'),(1101043,'装备兵器','毓秀山庄·练功房'),
 (1101050,'学习基础武功','毓秀山庄·练功房'),(1101060,'突破第二重','毓秀山庄·练功房'),
 (1101061,'再次请教','毓秀山庄·练功房'),(1101070,'听闻小环被掳','毓秀山庄·正厅'),
 (1101080,'进入山洞救人','忘忧村·村西山洞'),(1101081,'救出小环','忘忧村·村西山洞'),
 (1101082,'护送小环回家','忘忧村·西南民居'),(1101090,'回山庄报平安','毓秀山庄·正厅'),
 (1101100,'请张铁匠打兵器','忘忧村·打铁铺'),(1101101,'搜寻铁镐','忘忧村·打铁铺旁'),
 (1101102,'挖掘赤铜','忘忧村·矿坑'),(1101110,'交矿铸造兵器','忘忧村·打铁铺'),
 (1101120,'辞别贺庄主','毓秀山庄·正厅'),
 (1201010,'交信张玄清','南阳渡·张府'),(1201011,'寻找被拦的马车','南阳渡·北行道路'),
 (1201012,'再战毒龙帮众','南阳渡·北行道路'),(1201013,'从车夫处取得礼品','南阳渡·马车旁'),
 (1201014,'交还礼盒','南阳渡·张府'),(1201020,'张玄清的酬谢','南阳渡·张府'),
]
ATTACH = {
 1101010:[('wyc_DouGui','打开厢房柜子',None,False)],
 1101011:[('wyc_Bed1','使用雕花木床',None,False)],
 1101041:[('give_30020','交酒：烧刀子与米酒',['1','2'],False)],
 1101042:[('wyc_BingQiJia','在兵器架挑选武器',None,False)],
 1101082:[('wyc_YuDi','护送途中遭遇山贼',None,False),('wyc_Bed1','护送途中去睡觉的回应',None,True)],
 1101101:[('search_event_wyc','搜寻并取得铁镐',['2'],False)],
 1101110:[('give_30050','给予赤铜并铸造兵器',['1'],False)],
 1201010:[('give_30160','交付贺庄主的书信',['1'],False),('give_30010','把书信交回贺庄主',['1'],True)],
 1201014:[('give_30160','将礼盒交给张玄清',['2'],False)],
}
PRE_EVENTS={1101082:{'wyc_YuDi'}}
ACTION_NAMES={'getWuGong':'传授武功','getMember':'伙伴加入','getProp':'获得物品','money':'金钱变化','taskMake':'打开任务铸造','createDepot':'建立可取物品容器','openDepot':'打开物品容器','jump':'移动场景','setBorn':'设置返程地点','toDie':'进入战败处理','addNpc':'人物出现或移动','rmNpc':'人物离开','backNpc':'人物返回','b_addMp':'战斗内力变化','dot':'交互反馈','math':'数值处理','WangWu':'调用剧情处理'}
PRESENTATION={'face','yinXiao','jingGao','tmx','animation','music','delay'}
SOURCES_USED=set()
EVENT_REFERENCES=False

def task_truth(c,step):
    return full_task_truth(c,step)
    if not isinstance(c,dict):return None
    if c.get('type')==10:
        q=c.get('task');a,b=(q.get('1'),q.get('2')) if isinstance(q,dict) else (q,q)
        return a<=step<=b if isinstance(a,(int,float)) and isinstance(b,(int,float)) else None
    if c.get('type') in (20,21):
        vs=[task_truth(v,step) for _,v in seq(c.get('conds',{}))]
        if c['type']==20:
            if False in vs:return False
            if vs and all(v is True for v in vs):return True
        else:
            if True in vs:return True
            if vs and all(v is False for v in vs):return False
    return None

def prune(t,step):
    if not isinstance(t,dict):return copy.deepcopy(t)
    if t.get('1')=='if' and isinstance(t.get('2'),dict):
        payload=copy.deepcopy(t['2']); truth=task_truth(payload.get('cond'),step)
        if truth is True:payload.pop('imp_no',None)
        if truth is False:payload.pop('imp_yes',None)
        if not payload.get('imp_yes') and not payload.get('imp_no'):return None
        return {'1':'if','2':prune(payload,step)}
    if t.get('answer') and task_truth(t.get('cond'),step) is False:return None
    return {k:v2 for k,v in t.items() if (v2:=prune(v,step)) is not None}

def mk(kind,source,path,**kw):return dict(kind=kind,source=source,path=path,**kw)
def pointer(k):return str(k).replace('~','~0').replace('/','~1')
def lua_branch_calls(code):
    pattern=r'''\b(BranchOpenStep|BranchOpen|BranchClose)\s*\(\s*(?:['"]([^'"]+)['"]\s*(?:,\s*(-?\d+)\s*)?|(-?\d+)\s*)\)'''
    for m in re.finditer(pattern,str(code)):
        op,q,num,local=m.groups()
        if op=='BranchOpenStep' and num is None and local is None:continue
        yield dict(op=op,quest=q,step=int(num or local) if num is not None or local is not None else 0,call=m[0])

def dialogue(v,source,path):
    if not isinstance(v,dict):return mk('note',source,path,text=str(v))
    return mk('dialogue',source,path,speaker=person(v.get('1')),speakerId=v.get('1'),text=str(v.get('2','')))

def commands(block,source,path,step,depth=0):
    result=[]
    for k,c in seq(block):
        p=path.rstrip('/')+'/'+k
        if not isinstance(c,dict) or not isinstance(c.get('1'),str):
            if isinstance(c,dict) and any(isinstance(v,dict) for _,v in seq(c)):
                result.append(mk('condition',source,p,text='原始嵌套执行组 '+k+'（未标注指令类型）',branches=[dict(label='按原结构展开',children=commands(c,source,p,step,depth))]))
            else:result.append(mk('technical',source,p,label='原始结构',raw=c))
            continue
        op=c['1']; v=c.get('2')
        if op=='chat':result.append(dialogue(v,source,p+'/2'))
        elif op=='message':result.append(mk('message',source,p,text=str(v)))
        elif op=='open':result.append(mk('next',source,p,target=str(v),text='进入下一任务'))
        elif op=='branchOpenStep':
            result.append(mk('branchNext',source,p,quest=v.get('name') if isinstance(v,dict) else None,step=v.get('step') if isinstance(v,dict) else v,label='进入支线阶段'))
        elif op=='branchOpen':result.append(mk('branchNext',source,p,quest=str(v),step=0,label='开启关联支线'))
        elif op=='branchClose':result.append(mk('branchEnd',source,p,quest=v,label='关闭支线（原指令 branchClose）'))
        elif op=='goto':result.append(mk('goto',source,p,target=str(v),text='转到本脚本第 '+str(v)+' 段'))
        elif op=='stop':result.append(mk('stop',source,p,text='结束本次交互；后续需按条件再次触发'))
        elif op=='if':
            branches=[]
            for key,label in [('imp_yes','条件成立'),('imp_no','条件不成立')]:
                if v.get(key):branches.append(dict(label=label,children=commands(v[key],source,p+'/2/'+key,step,depth)))
            result.append(mk('condition',source,p,text=condition(v.get('cond')),rawCondition=v.get('cond'),branches=branches))
        elif op=='sel':
            prompt=dialogue(v.get('1',{}),source,p+'/2/1')
            choices=[]
            for ck,choice in seq(v):
                if ck=='1':continue
                choices.append(dict(label=choice.get('answer','未命名选项'),condition=condition(choice['cond']) if choice.get('cond') else '',children=commands(choice,source,p+'/2/'+ck,step,depth)))
            for ck,choice in v.items():
                if not ck.isdigit() and isinstance(choice,dict) and any(isinstance(x,dict) and isinstance(x.get('1'),str) for _,x in seq(choice)):
                    choices.append(dict(label='原始回调 · '+ck,condition='',children=commands(choice,source,p+'/2/'+pointer(ck),step,depth)))
            result.append(mk('choice',source,p,prompt=prompt,branches=choices))
        elif op=='fight':
            def npc_values(x):
                if isinstance(x,dict):
                    for nv in x.values():yield from npc_values(nv)
                elif isinstance(x,(int,float)) and x>0:yield x
            enemies=sorted({person(n) for n in npc_values(v.get('npc',{}))})
            branches=[]
            for key,label in [('json','战斗中'),('win','战斗胜利'),('lost','战斗失败')]:
                if v.get(key):branches.append(dict(label=label,children=commands(v[key],source,p+'/2/'+key,step,depth)))
            result.append(mk('battle',source,p,text='、'.join(enemies) or '战斗对象见原文',branches=branches))
        elif op=='eventFile':
            target='src/app/story/event/'+str(v)+'.lua'
            # Generic battle rewards are auxiliary, not a required narrative step.
            generic=str(v).startswith(('general_','seed_'))
            if EVENT_REFERENCES:
                result.append(mk('eventRef',source,p,label=str(v),targetSource=target,auxiliary=generic,unresolved=target not in TABLES))
                continue
            children=[]
            if target in TABLES and depth<3:
                SOURCES_USED.add(target)
                for bk,b in seq(TABLES[target]):children+=commands(b,target,'/'+bk,step,depth+1)
            result.append(mk('event',source,p,label=('通用结算 / 系统事件' if generic else '穿插事件')+' · '+str(v),targetSource=target,children=children,auxiliary=generic,unresolved=target not in TABLES or depth>=3))
        elif op=='while':
            result.append(mk('condition',source,p,text='循环检查：'+condition(v.get('cond')),rawCondition=v.get('cond'),branches=[dict(label='条件满足时执行（循环次数由游戏状态决定）',children=commands(v,source,p+'/2',step,depth))]))
        elif op=='roll':
            result.append(mk('condition',source,p,text='分组事件（原指令 roll，键值含义待核）',branches=[dict(label='原始分组 '+rk,children=commands(rv,source,p+'/2/'+pointer(rk),step,depth)) for rk,rv in v.items() if isinstance(rv,dict)]))
        elif op in ('sendLetter','loading','input','showParam'):
            result.append(mk('textEvent',source,p,label={'sendLetter':'来信','loading':'场景文字','input':'输入提示','showParam':'状态文字'}[op],text=v if isinstance(v,str) else json.dumps(v,ensure_ascii=False,indent=2)))
            if isinstance(v,dict):
                callbacks=[dict(label='原始回调 · '+ck,children=commands(cv,source,p+'/2/'+pointer(ck),step,depth)) for ck,cv in v.items() if isinstance(cv,dict) and any(isinstance(x,dict) and isinstance(x.get('1'),str) for _,x in seq(cv))]
                if callbacks:result.append(mk('condition',source,p,text='文本事件的执行回调',branches=callbacks))
        elif op=='jhLua':
            s=str(v)
            additions=[]
            for name,num in re.findall(r'(AddActivesExp|AddYue|AddMoney)\(\s*(-?\d+)\s*\)',s):
                additions.append({'AddActivesExp':'经验','AddYue':'阅历','AddMoney':'金钱'}[name]+' '+num)
            for num,count in re.findall(r'AddP\(\s*(\d+)\s*,\s*(-?\d+)\s*\)',s):additions.append(item(num)+' × '+count)
            label='；'.join(additions) if additions else ('退回交付物品' if 'MoveGiveBack' in s else '状态更新（原文可查）')
            result.append(mk('action',source,p,label=label,raw=v))
            for call in lua_branch_calls(s):
                kind='branchEnd' if call['op']=='BranchClose' else 'branchNext'
                result.append(mk(kind,source,p,quest=call['quest'],step=call['step'],luaCall=call['call'],label='Lua 内支线关闭（条件见原文）' if kind=='branchEnd' else 'Lua 内支线跳转（条件见原文）'))
        elif op in PRESENTATION:result.append(mk('technical',source,p,label='演出指令 · '+op,raw=v))
        else:
            branches=[]
            def nested_groups(value,at,label):
                if not isinstance(value,dict):return
                if any(isinstance(x,dict) and isinstance(x.get('1'),str) for _,x in seq(value)):
                    branches.append(dict(label='原始执行分组 · '+label,children=commands({k:v for k,v in seq(value)},source,at,step,depth)))
                    for nk,nv in value.items():
                        if not nk.isdigit():nested_groups(nv,at+'/'+pointer(nk),label+'/'+nk)
                    return
                for nk,nv in value.items():nested_groups(nv,at+'/'+pointer(nk),label+'/'+nk)
            nested_groups(v,p+'/2',op)
            if branches:result.append(mk('condition',source,p,text='事件执行分支 · '+op,branches=branches))
            else:result.append(mk('action',source,p,label=ACTION_NAMES.get(op,'事件指令 · '+op),raw=v))
    for extra in ('json','win','lost','imp_yes','imp_no','imp_fail','suc','cancel'):
        if isinstance(block,dict) and isinstance(block.get(extra),dict):
            result.append(mk('condition',source,path+'/'+pointer(extra),text='原始嵌套回调 · '+extra,branches=[dict(label=extra,children=commands(block[extra],source,path+'/'+pointer(extra),step,depth))]))
    return result

def nodes_walk(nodes,include_aux=True):
    for n in nodes:
        yield n
        if n.get('prompt'):yield n['prompt']
        if include_aux or not n.get('auxiliary'):yield from nodes_walk(n.get('children',[]),include_aux)
        for b in n.get('branches',[]):yield from nodes_walk(b['children'],include_aux)

def edge_walk(nodes,context='',kind='normal'):
    for n in nodes:
        k=n['kind']
        if k=='next':yield dict(target=n['target'],label=context or '继续任务',kind=kind,source=n['source'],path=n['path'])
        for b in n.get('branches',[]):
            label=(n.get('text','')+' · '+b['label']) if k=='condition' else b['label']
            yield from edge_walk(b['children'],' / '.join(filter(None,[context,label])),kind)
        yield from edge_walk(n.get('children',[]),context,kind)

def make_step(id,title,location):
    source=f'src/app/story/{id}.lua';raw=TABLES[source];SOURCES_USED.add(source)
    sections=[]
    def attach(name,label,keys,aux):
        src='src/app/story/event/'+name+'.lua';SOURCES_USED.add(src);d=TABLES[src]
        if keys:d={'1':{k:d['1'][k] for k in keys}}
        d=prune(d,id)
        children=[]
        for k,b in seq(d):children+=commands(b,src,'/'+k,id)
        return dict(title=label,kind='auxiliary' if aux else 'event',source=src,children=children)
    for spec in ATTACH.get(id,[]):
        if spec[0] in PRE_EVENTS.get(id,set()):sections.append(attach(*spec))
    for k,b in seq(raw):sections.append(dict(title='剧情段 '+k,kind='main',source=source,block=k,children=commands(b,source,'/'+k,id)))
    for spec in ATTACH.get(id,[]):
        if spec[0] not in PRE_EVENTS.get(id,set()):sections.append(attach(*spec))
    if raw.get('jianshi'):
        children=[]
        for k,j in seq(raw['jianshi']):
            children.append(mk('condition',source,'/jianshi/'+k,text=condition(j.get('cond')),rawCondition=j.get('cond'),branches=[dict(label='满足后触发',children=commands(j.get('suc',{}),source,'/jianshi/'+k+'/suc',id))]))
        sections.append(dict(title='状态监听与完成检测',kind='monitor',source=source,children=children))
    if raw.get('dlg'):
        sections.append(dict(title='当前阶段的其他 NPC 对白',kind='ambient',source=source,children=[dialogue(v,source,'/dlg/'+k) for k,v in seq(raw['dlg'])]))
    edges=[]
    for s in sections:
        for e in edge_walk(s['children'],'' if s['kind']=='main' else s['title'],'monitor' if s['kind']=='monitor' else 'event' if s['kind'] in ('event','auxiliary') else 'normal'):
            if s['kind']=='auxiliary':e['kind']='optional'
            edges.append(e)
    allnodes=[n for s in sections for n in nodes_walk(s['children'])]
    narrative=[n for n in allnodes if n['kind'] in ('dialogue','message')]
    story_nodes=[n for s in sections for n in nodes_walk(s['children'],False)]
    cast=sorted({n['speaker'] for n in story_nodes if n['kind']=='dialogue' and n['speaker']!='旁白'})
    return dict(id=str(id),title=title,location=location,originalName=raw.get('name',''),originalTitle=raw.get('title',''),hint=raw.get('hint',''),actor=person(raw.get('id')) if raw.get('id',0)>=10000 else '',source=source,sections=sections,edges=edges,npcs=cast,textCount=len(narrative),storyTextCount=sum(n['kind'] in ('dialogue','message') for n in story_nodes),branchCount=sum(n['kind'] in ('choice','condition','battle') for n in allnodes),searchText='\n'.join([title,location,str(id),raw.get('hint','')]+[n.get('text','') for n in narrative]+[str(n.get('speaker','')) for n in narrative]))

CHAPTERS=[
 dict(id='wyc',number='01',title='初出茅庐',subtitle='忘忧村 · 从拜师到辞行',scope='完整开篇样板',summary='拜访毓秀山庄，向陈师傅学武；营救并护送小环，完成铸造指引后携信辞行。',places=['毓秀山庄','忘忧村','村西山洞'],start='10001',end='1101120'),
 dict(id='nyz',number='02',title='初入南阳',subtitle='交信 · 马车风波 · 张府酬谢',scope='南阳开篇样板',summary='将贺庄主的信交给张玄清，接下寻找礼品马车的委托；处理毒龙帮拦路事件，取回礼盒并获得酬谢。',places=['南阳渡','张府','北行道路'],start='1201010',end='1201020'),
]

def md_nodes(nodes,depth=0):
    lines=[]; indent='  '*depth
    for n in nodes:
        k=n['kind']
        if k=='dialogue':lines += [f'{indent}**{n["speaker"]}**：{readable(n["text"])}','']
        elif k=='message':lines += [indent+'> 提示：'+readable(n['text']),'']
        elif k in ('next','goto','stop'):lines += [indent+'→ '+n['text']+('：'+n['target'] if k=='next' else ''),'']
        elif k=='choice':lines+=md_nodes([n['prompt']],depth)
        elif k in ('condition','battle'):lines += [indent+('条件：' if k=='condition' else '战斗：')+n['text'],'']
        elif k=='action':lines += [indent+'事件：'+n['label'],'']
        elif k=='event':lines += [indent+'穿插事件：'+n['label'],'']
        for b in n.get('branches',[]):
            lines += [indent+'**'+('选项：' if k=='choice' else '')+readable(b['label'])+'**'+(' · '+b['condition'] if b.get('condition') else ''),'']
            lines += md_nodes(b['children'],depth+1)
        lines+=md_nodes(n.get('children',[]),depth+1)
    return lines

def main():
    steps=[make_step(*v) for v in CURATION]
    for c in CHAPTERS:
        c['steps']=[s['id'] for s in steps if (int(s['id'])<1200000)==(c['id']=='wyc')]
        for i,sid in enumerate(c['steps'],1):
            s=next(s for s in steps if s['id']==sid);s.update(chapter=c['id'],order=i)
    for s in steps:
        s['incoming']=[dict(source=t['id'],label=e['label'],kind=e['kind']) for t in steps for e in t['edges'] if e['target']==s['id']]
    data=dict(version='0.1.0',apkVersion='1.124.63191',chapters=CHAPTERS,steps=steps,notes=['本版为阅读器样板：忘忧村完整开篇 + 南阳交信至张府酬谢，共 28 个任务节点；后续主线尚未纳入。','章节与步骤标题、地点是阅读整理信息，任务原名与原文均保留。编号是阅读索引，分支是否发生以条件和流程连线为准。','称呼及运行时变量没有擅自补写；净读模式仅清理颜色标记并显示动态文本占位符。','事件按任务条件选取；通用战斗结算与附加回应默认折叠。主脚本全部保留在来源数据中。'],stats=dict(steps=len(steps),sources=len(SOURCES_USED),texts=sum(s['textCount'] for s in steps),branches=sum(s['branchCount'] for s in steps)))
    dest=ROOT/'data';dest.mkdir(exist_ok=True)
    (dest/'reader.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
    (dest/'reader.js').write_text('window.YANYU_DATA='+json.dumps(data,ensure_ascii=False).replace('</',r'<\/')+';\n',encoding='utf-8')
    raw={p:TABLES[p] for p in sorted(SOURCES_USED)}
    (dest/'sources.js').write_text('window.YANYU_SOURCES='+json.dumps(raw,ensure_ascii=False).replace('</',r'<\/')+';\n',encoding='utf-8')
    (dest/'sources.json').write_text(json.dumps(raw,ensure_ascii=False,indent=2),encoding='utf-8')
    exports=ROOT/'exports';exports.mkdir(exist_ok=True)
    for c in CHAPTERS:
        lines=['# '+c['number']+' '+c['title'],'',c['scope']+'。'+c['summary'],'','> 步骤编号为阅读索引；分支按各自条件发生。所有对白均源自 APK，来源可查。','']
        for sid in c['steps']:
            s=next(s for s in steps if s['id']==sid)
            lines += ['## '+str(s['order']).zfill(2)+' '+s['title'],'',f'地点：{s["location"]}  \n来源：`{s["source"]}`','', '任务提示：'+readable(s['hint']),'']
            for section in s['sections']:
                lines+=['### '+section['title'],'',f'来源：`{section["source"]}`','']+md_nodes(section['children'])
        (exports/(c['number']+'-'+c['title']+'.md')).write_text('\n'.join(lines)+'\n',encoding='utf-8')
    report=dict(stats=data['stats'],sourceSha256=hashlib.sha256((ROOT/'source/tables.jsonl').read_bytes()).hexdigest(),importedTables=len(TABLES),importFailures=(ROOT/'source/rejected.txt').read_text().splitlines(),externalTransitions=[dict(step=s['id'],**e) for s in steps for e in s['edges'] if e['target'] not in {x['id'] for x in steps}],scope=data['notes'])
    (dest/'audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    print(json.dumps(report,ensure_ascii=False,indent=2))

if __name__=='__main__':
    from build_full import main as build_all
    build_all()
