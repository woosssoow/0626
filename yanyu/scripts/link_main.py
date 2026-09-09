"""Index main stages and condition-backed external interactions.

An attachment is supported by a stage condition, an explicit script call, or a
matching current NPC/item. Numeric neighbours alone never create a game edge.
"""
from __future__ import annotations
import bisect
import json
import re
from collections import defaultdict, Counter
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
MAIN_RE=re.compile(r'src/app/story/(\d+)\.lua$')

def walk(x,path=''):
    if isinstance(x,dict):
        yield path,x
        for k,v in x.items():yield from walk(v,path+'/'+k)

def sequence(x):
    return [(k,x[k]) for k in sorted((k for k in x if k.isdigit()),key=int)] if isinstance(x,dict) else []

def constraints(x,ids):
    """Return conservative attachment anchors, retaining original conditions."""
    result=set()
    for _,v in walk(x):
        if v.get('type')==10:
            q=v.get('task')
            if isinstance(q,dict):
                a,b=q.get('1'),q.get('2')
                if isinstance(a,(int,float)) and isinstance(b,(int,float)):
                    candidates=ids[bisect.bisect_left(ids,a):bisect.bisect_right(ids,b)]
                    if len(candidates)<=30:result.update(candidates)
                    elif a in ids:result.add(a) # broad availability range: activation anchor only
            elif isinstance(q,(int,float)) and q in ids:
                result.add(q) # scalar means >=; anchor at its activation stage.
        s=v.get('json')
        if isinstance(s,str):
            for m in re.finditer(r'GetMainTaskID\s*\(\s*\)\s*(==|>=|<=|>|<)\s*(\d+)',s):
                if int(m[2]) in ids and m[1] in ('==','>='):result.add(int(m[2]))
    return result

def targets(x):
    return {int(v['2']) for _,v in walk(x) if v.get('1')=='open' and str(v.get('2')).isdigit()}

def task_truth(c,step):
    if not isinstance(c,dict):return None
    if c.get('type')==10:
        q=c.get('task')
        if isinstance(q,dict):
            a,b=q.get('1'),q.get('2')
            return a<=step<=b if isinstance(a,(int,float)) and isinstance(b,(int,float)) else None
        if isinstance(q,(int,float)):return step>=q
    if c.get('type')==47:
        s=c.get('json','').strip()
        m=re.fullmatch(r'GetMainTaskID\s*\(\s*\)\s*(==|>=|<=|>|<|~=)\s*(\d+)',s)
        if m:
            b=int(m[2]);return {'==':step==b,'>=':step>=b,'<=':step<=b,'>':step>b,'<':step<b,'~=':step!=b}[m[1]]
    if c.get('type') in (20,21):
        vals=[task_truth(v,step) for _,v in sequence(c.get('conds',{}))]
        if c['type']==20:
            if False in vals:return False
            if vals and all(v is True for v in vals):return True
        else:
            if True in vals:return True
            if vals and all(v is False for v in vals):return False
    return None

def prune_task(x,step):
    if not isinstance(x,dict):return x
    if x.get('answer') and task_truth(x.get('cond'),step) is False:return None
    out={}
    for k,v in x.items():
        if k in ('imp_yes','imp_no'):
            truth=task_truth(x.get('cond'),step)
            if (truth is False and k=='imp_yes') or (truth is True and k=='imp_no'):continue
        y=prune_task(v,step)
        if y is not None:out[k]=y
    return out

def units(source,data):
    """Split menu options and top-level event commands without losing source paths."""
    blocks=[('',data)] if any(isinstance(v,dict) and isinstance(v.get('1'),str) for _,v in sequence(data)) else sequence(data)
    for bk,block in blocks:
        for ck,cmd in sequence(block):
            if not isinstance(cmd,dict):continue
            if cmd.get('1')=='sel' and isinstance(cmd.get('2'),dict):
                payload=cmd['2']
                for ok,option in sequence(payload):
                    if ok=='1':continue
                    yield dict(source=source,block=bk,command=ck,option=ok,raw={'1':'sel','2':{'1':payload.get('1',{}),ok:option}})
            else:yield dict(source=source,block=bk,command=ck,raw=cmd)

def catalog(tables):
    mains={int(m[1]):d for p,d in tables.items() if (m:=MAIN_RE.fullmatch(p))}
    ids=sorted(mains)
    attached=defaultdict(list);unanchored=[];allunits=[]
    for source,data in tables.items():
        if not source.startswith('src/app/story/') or MAIN_RE.fullmatch(source):continue
        root_anchors=constraints({'cond':data.get('cond')},ids)
        source_units=list(units(source,data))
        all_anchors=constraints(data,ids)
        filename=source.rsplit('/',1)[-1]
        themed='/event/' in source and not filename.startswith(('give_','search_','general_','update_','item_')) and len(all_anchors)<=30
        for u in source_units:
            anchors=constraints(u['raw'],ids)|root_anchors
            u['rootCondition']=data.get('cond')
            outs=targets(u['raw'])
            if anchors or outs:
                u['anchors']=sorted(anchors);u['targets']=sorted(outs);allunits.append(u)
            for sid in anchors:
                attached[sid].append(dict(u,reason='主线阶段条件',confidence='explicit'))
            if outs and not anchors:unanchored.append(u)
        if themed and all_anchors:
            for sid in all_anchors:
                existing={(u['block'],u['command'],u.get('option')) for u in attached[sid] if u['source']==source}
                for u in source_units:
                    if (u['block'],u['command'],u.get('option')) not in existing:
                        attached[sid].append(dict(u,anchors=[sid],targets=sorted(targets(prune_task(u['raw'],sid))),reason='同一场景交互的段落与返回路径',confidence='context',rootCondition=data.get('cond')))
    # Giving scripts sometimes guard only on the item, not on the task number.
    # Match those pieces with the main task's explicit current NPC and give hint.
    for sid,d in mains.items():
        actor=d.get('id');hint=d.get('hint','')
        if isinstance(actor,int) and actor>10000:
            source=f'src/app/story/event/give_{actor}.lua'
            if source in tables and any(w in hint for w in ('给予','交给','交还','送给','交到','送交')):
                direct=targets(d)
                for u in units(source,tables[source]):
                    out=targets(u['raw']);anchors=constraints(u['raw'],ids)
                    if anchors and sid not in anchors:continue
                    if not out:continue
                    if out&direct or (not direct and any(t>sid for t in out)):
                        if not any(v['source']==source and v['block']==u['block'] and v['command']==u['command'] and v.get('option')==u.get('option') for v in attached[sid]):
                            attached[sid].append(dict(u,anchors=[sid],targets=sorted(out),reason='当前交物对象与任务跳转相符',confidence='context'))
    # Follow intra-script goto blocks; a stage guard often sits in block 1 while
    # the resulting open instruction is in block 2 or later.
    # Reviewed interactions without a task-id guard. These match the task's
    # named prop/location and the source's explicit completion, not adjacency.
    reviewed={1602070:[('event/d_shaolin_HuiJue',None)],1603040:[('event/item_2334',['1','2','3'])],1603060:[('event/item_2334',['4'])],1603073:[('event/hz_XuanWo',None)],5001060:[('event/item_2282',None)],9300390:[('event/nz_st',None)]}
    for sid,specs in reviewed.items():
        for name,blocks in specs:
            source='src/app/story/'+name+'.lua'
            for u in units(source,tables[source]):
                if blocks and u['block'] not in blocks:continue
                if not any(v['source']==source and v['block']==u['block'] and v['command']==u['command'] and v.get('option')==u.get('option') for v in attached[sid]):
                    attached[sid].append(dict(u,anchors=[sid],targets=sorted(targets(u['raw'])),reason='按任务提示中的物件或地点核对事件原文',confidence='context'))
    cache={}
    for sid,entries in list(attached.items()):
        existing={(u['source'],u['block'],u['command'],u.get('option')) for u in entries}
        cursor=0
        while cursor<len(entries):
            u=entries[cursor];cursor+=1
            for _,n in walk(prune_task(u['raw'],sid)):
                if n.get('1')!='goto':continue
                bk=str(n.get('2'));key=(u['source'],bk)
                if key not in cache:cache[key]=[v for v in units(u['source'],tables[u['source']]) if v['block']==bk]
                for v in cache[key]:
                    ident=(v['source'],v['block'],v['command'],v.get('option'))
                    if ident not in existing:
                        existing.add(ident)
                        entries.append(dict(v,anchors=[sid],targets=sorted(targets(prune_task(v['raw'],sid))),reason='同脚本 goto 段落衔接',confidence='explicit',rootCondition=tables[v['source']].get('cond')))
    return mains,attached,allunits,unanchored

def linked_targets(x,step,tables,seen=None):
    seen=set() if seen is None else seen
    x=prune_task(x,step)
    out=targets(x)
    for _,v in walk(x):
        if v.get('1')=='eventFile':
            source='src/app/story/event/'+str(v.get('2'))+'.lua'
            if source in tables and source not in seen:
                seen.add(source)
                out.update(linked_targets(tables[source],step,tables,seen))
    return out

def report(tables):
    main,attached,allunits,unanchored=catalog(tables)
    graph={i:linked_targets(d,i,tables)|{n for u in attached[i] for n in linked_targets(u['raw'],i,tables)} for i,d in main.items()}
    reached=set();todo=[10001]
    while todo:
        i=todo.pop()
        if i in reached:continue
        reached.add(i);todo.extend(graph.get(i,set())-reached)
    missing=sorted(set(main)-reached)
    print('Main',len(main),'attached stages',len(attached),'units',sum(map(len,attached.values())),'reachable',len(set(main)&reached),'unreached',len(missing))
    print('Unreached sample',[(i,main[i].get('name'),main[i].get('hint','')[:60]) for i in missing[:40]])
    print('Unanchored transitions',len(unanchored))
    # Inspect first graph cut, not arbitrary numeric adjacency.
    blocked=[i for i in sorted(reached&set(main)) if not graph.get(i) and i!=9303260]
    print('Reached dead ends',[(i,main[i].get('hint')) for i in blocked[:40]])
    print('Incoming to first missing',[(u['source'],u['block'],u['command'],u.get('option'),u['anchors'],u['targets']) for u in allunits if set(u['targets'])&set(missing[:10])][:35])
    return graph,missing

if __name__=='__main__':
    tables={r['source']:r['data'] for r in map(json.loads,(ROOT/'source/tables.jsonl').open())}
    report(tables)
