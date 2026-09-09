"""Map-indexed side stories. Group by script identity, never by title alone.

Confirmed trigger maps, game-journal classifications and incidental locations
remain separate. All source stages are retained, including anomalous filenames.
"""
import json,re,hashlib
from collections import defaultdict,Counter
from pathlib import Path
import build_full as f
import build_reader as b
import link_main as l

ROOT=f.ROOT;T=f.T;MAP=T['src/app/excel/map.lua'];BOOK=T['src/app/excel/task_branch.lua']
PREFIX='src/app/story/branch/'
REF=re.compile(r'''GetBranchStep\s*\(\s*['"]([^'"]+)['"]\s*\)\s*(==|>=|<=|~=|>|<)\s*(-?\d+)''')
def map_name(k):return MAP.get('map_'+str(k),{}).get('name',str(k))
def valid_map(k):return isinstance(k,str) and 'map_'+k in MAP
def source_group(source):
    name=source[len(PREFIX):-4];m=re.fullmatch(r'(.+)_(-?\d+)',name)
    return (m[1],int(m[2])) if m else (name,None)
def maps_in(x):
    return {v[k] for _,v in l.walk(x) for k in ('map','mapId') if valid_map(v.get(k))}
def source_map(p):
    name=p.rsplit('/',1)[-1][:-4]
    if '/branchTrigger/' in p:return name if valid_map(name) else None
    m=re.fullmatch(r'(?:walk|search)_event_(.+)',name)
    return m[1] if m and valid_map(m[1]) else None
def refs(x):
    out=[]
    for _,v in l.walk(x):
        if v.get('type')==22 and isinstance(v.get('branch'),str):
            st=v.get('step');out.append((v['branch'],'==',st)) if isinstance(st,int) else None
        if isinstance(v.get('json'),str):out.extend((m[1],m[2],int(m[3])) for m in REF.finditer(v['json']))
    return out
def required_maps(c):
    if not isinstance(c,dict):return set()
    if c.get('type')==30 and c.get('in',1)==1 and valid_map(c.get('map')):return {c['map']}
    if c.get('type') in (20,21):
        parts=[required_maps(v) for _,v in b.seq(c.get('conds',{}))]
        if not parts:return set()
        return set.union(*parts) if c['type']==20 else set.intersection(*parts)
    return set()
def commands_context(x,path='',conditions=()):
    if not isinstance(x,dict):return
    if isinstance(x.get('1'),str):yield path,x,conditions
    for k,v in x.items():
        more=conditions
        if k in ('imp_yes','imp_no') and x.get('cond'):
            more=conditions+((k,x['cond']),)
        elif k.isdigit() and x.get('answer') and x.get('cond'):more=conditions+(('选项条件',x['cond']),)
        yield from commands_context(v,path+'/'+b.pointer(k),more)
def json_source(source):return dict(source=source,key=f.key(source),raw=T[source],sections=f.sections(T[source],source,0) if '/story/' in source and '/branchTrigger/' not in source else [])

def main():
    groups=defaultdict(dict);source_to={}
    for p in T:
        if p.startswith(PREFIX):
            q,stage=source_group(p);groups[q][stage]=p;source_to[p]=(q,stage)
    definitions=defaultdict(list);book_ids=defaultdict(set)
    for did,d in BOOK.items():
        req=d.get('finish_req',{})
        if req.get('1') in (2,3) and req.get('2') in groups:
            definitions[req['2']].append(dict(d,source='src/app/excel/task_branch.lua',path='/'+did,matchBasis='支线标识' if req['1']==2 else '同名状态条件（图鉴参考）'));book_ids[did].add(req['2'])
    series=defaultdict(set);inherited_types=defaultdict(set)
    for did,d in BOOK.items():
        members=set(book_ids[did])
        for _,sub in b.seq(d.get('subtask',{})):members.update(book_ids[str(sub)])
        for q in members:
            series[q].update(members-{q})
            if d.get('type') not in (None,99):inherited_types[q].add(d['type'])
    triggers=defaultdict(list);attached=defaultdict(list);used={'src/app/excel/task_branch.lua'};missing=set()
    for p,d in T.items():
        if '/story/branchTrigger/' in p:
            for k,row in b.seq(d):
                q=row.get('id')
                if q in groups:
                    mk=source_map(p)
                    triggers[q].append(dict(source=p,path='/'+k,kind='地图触发配置',maps=[mk] if mk else [],confirmed=bool(mk),condition=b.condition(row.get('cond')),rawCondition=row.get('cond'),stage=0))
                    used.add(p)
        if '/story/' not in p:continue
        current=source_to.get(p,(None,None))[0]
        for path,cmd,conds in commands_context(d):
            calls=[dict(quest=cmd.get('2'),op='BranchOpen',step=0)] if cmd.get('1')=='branchOpen' else list(b.lua_branch_calls(cmd.get('2'))) if cmd.get('1')=='jhLua' else []
            for call in calls:
                q=call['quest']
                if q not in groups or q==current or call['op']=='BranchClose' or call['step']!=0:continue
                cm=set()
                for label,c in conds:
                    if label!='imp_no':cm.update(required_maps(c))
                sm=source_map(p)
                # JHTmxMap.onEnter constructs walk_event_ + m_mapId (bytecode
                # root/50, instructions 26-32), so walking events carry a map.
                if sm and p.rsplit('/',1)[-1].startswith('walk_event_'):cm.add(sm)
                explanation='；'.join(('条件不成立：' if label=='imp_no' else '')+b.condition(c) for label,c in conds) or '调用点未写明额外条件，需结合所在交互'
                if call.get('call'):explanation+='；Lua 语句内调用：'+call['call']+'（还需满足原代码条件）'
                triggers[q].append(dict(source=p,path=path,kind='地图行走事件开启' if sm and p.rsplit('/',1)[-1].startswith('walk_event_') else '显式开启调用',maps=sorted(cm),confirmed=bool(cm),referenceMaps=[sm] if sm else sorted(maps_in(d.get('mapHint',{}))),condition=explanation,parentQuest=current,parentMain=re.search(r'/story/(\d+)\.lua$',p)[1] if re.search(r'/story/(\d+)\.lua$',p) else None,stage=0))
                used.add(p)
        # Attach active-stage pieces from event/NPC scripts. Finished/unreceived
        # prerequisites are not mistaken for content of the prerequisite quest.
        if '/event/' not in p and '/fun/' not in p:continue
        for unit in l.units(p,d):
            anchors=set(refs(unit['raw'])+refs({'cond':d.get('cond')}))
            for q,op,n in anchors:
                if q not in groups or n<0:continue
                candidates=[i for i in groups[q] if i is not None and {'==':i==n,'>=':i>=n,'<=':i<=n,'>':i>n,'<':i<n,'~=':False}[op]]
                if len(candidates)>30:candidates=[n] if n in groups[q] else []
                for st in candidates:
                    attached[q,st].append(unit);used.add(p)
    dest=ROOT/'data/branches';exports=ROOT/'exports/branches';exports.mkdir(parents=True,exist_ok=True)
    index=[];full_search=[];all_steps={};text_count=0;nodes_count=0;external_count=0
    for q,stages in sorted(groups.items()):
        ordered=sorted(stages,key=lambda s:-1 if s is None else s)
        defs=definitions[q];first=T[stages[ordered[0]]]
        names=[T[stages[s]].get('name','') for s in ordered if T[stages[s]].get('name')]
        title=(defs[0]['name'].split('·',1)[-1] if defs else Counter(names).most_common(1)[0][0] if names else q)
        title=title[1:-1] if title.startswith('[') and title.endswith(']') else re.sub(r'^\[支线\]\s*','',title)
        official_maps=sorted({d['type2'] for d in defs if valid_map(d.get('type2'))})
        origin=sorted({m for t in triggers[q] if t['confirmed'] for m in t['maps']})
        reference_reasons=defaultdict(list)
        for m in official_maps:reference_reasons[m].append('游戏图鉴地图归类')
        for m in {m for t in triggers[q] for m in t.get('referenceMaps',[])}:reference_reasons[m].append('开启调用的场景上下文')
        prefixes=[m[4:] for m in MAP if q.startswith(m[4:]+'_')]
        if prefixes:reference_reasons[max(prefixes,key=len)].append('脚本地图前缀，仅作查找参考，不证明起点')
        reference=sorted(reference_reasons)
        involved=set(origin)|set(reference)
        types={d.get('type') for d in defs}|inherited_types[q];kind='普通支线' if types & {4,5,6,7,8,9,10,11} else '伙伴' if 2 in types else '门派' if 12 in types else '副本' if 13 in types else '其他／待分类'
        if re.search(r'^(activity|acthw|qingming20|duanwu20|chongyang20|zhounian)|周年|庆典|拜年',q+' '+title,re.I):kind='活动'
        elif re.search(r'daily|_Task_|task_day',q):kind='日常／门派事务'
        elif re.search(r'^(partner_|talent_)',q):kind='伙伴'
        steps=[];search_parts=[q,title]+[d.get('desc','') for d in defs];step_meta=[]
        for st in ordered:
            source=stages[st];raw=T[source];sec=f.sections(raw,source,0);used.add(source)
            for k in ('mapHint','maphint','mapHint_1','mapHint_2','mapHint_3'):involved.update(maps_in(raw.get(k,{})))
            involved.update(maps_in(raw))
            matched=defaultdict(dict)
            for u in attached[q,st]:
                commands=matched[u['source'],u['block']]
                if u['command'] in commands and u['raw'].get('1')=='sel':commands[u['command']]['2'].update(u['raw']['2'])
                else:commands[u['command']]=json.loads(json.dumps(u['raw']))
            for (src,bk),cmds in matched.items():
                children=b.commands(cmds,src,'/'+bk,0);f.resolve_cast(children,src,raw.get('id'))
                sec.append(dict(title='关联交互 · '+src.rsplit('/',1)[-1]+' · 段 '+(bk or '顺序'),kind='event',source=src,block=bk,reason='该交互含本支线阶段条件；其他状态条件仍须同时满足',children=children))
                external_count+=1
            ns=[n for s in sec for n in b.nodes_walk(s['children'])];edges=[]
            for n in ns:
                if n['kind']=='branchNext':
                    tq=n.get('quest') or q;ts=n.get('step');target=groups.get(tq,{}).get(ts)
                    edges.append(dict(quest=tq,step=ts,label=n['label'],source=n['source'],path=n['path'],exists=bool(target)))
                elif n['kind']=='next':edges.append(dict(main=n['target'],label='进入主线',source=n['source'],path=n['path'],exists=True))
            for n in ns:
                if n['kind']=='branchNext' and not n.get('quest'):n['quest']=q
                if n['kind']=='branchEnd' and not isinstance(n.get('quest'),str):n['quest']=q
            narrative=[n for n in ns if n['kind'] in ('dialogue','message','textEvent')]
            text_count+=len(narrative);nodes_count+=len(ns)
            search_parts.extend(n.get('text','') for n in narrative);search_parts.extend([raw.get('hint',''),raw.get('title','')])
            loc=set()
            for k in ('mapHint','maphint','mapHint_1','mapHint_2','mapHint_3'):loc.update(maps_in(raw.get(k,{})))
            hint=str(raw.get('hint',''));short=b.readable(raw.get('title') or (hint.split('\n')[0] if hint not in ('XXX','0','1','') else '') or raw.get('name') or '原脚本节点')
            item=dict(id=str(st) if st is not None else 'raw',title=short,source=source,name=raw.get('name',''),hint=hint,originalTitle=raw.get('title',''),maps=sorted(loc),actor=b.person(raw.get('id')) if isinstance(raw.get('id'),int) and raw['id']>0 else '',sections=sec,edges=edges,ends=[dict(quest=n.get('quest'),source=n['source'],path=n['path']) for n in ns if n['kind']=='branchEnd'],npcs=sorted({n['speaker'] for n in ns if n['kind']=='dialogue' and n['speaker']!='旁白'}))
            full_search.append(dict(id=q,stage=item['id'],text='\n'.join(map(str,[q,title,short,hint]+[n.get('text','') for n in narrative]+item['npcs']))))
            steps.append(item);step_meta.append({k:v for k,v in item.items() if k not in ('sections','npcs','hint')});all_steps[source]=(q,item['id'])
        status='已确认触发地图' if len(origin)==1 else '多地图入口' if len(origin)>1 else '触发地图待核'
        meta=dict(id=q,key=f.key(q),title=title,names=list(dict.fromkeys(names)),kind=kind,originMaps=origin,referenceMaps=reference,referenceReasons=dict(reference_reasons),involvedMaps=sorted(involved),originStatus=status,stepCount=len(steps),start=steps[0]['id'],steps=step_meta,triggerCount=len(triggers[q]),related=sorted(series[q]),export='exports/branches/'+f.key(q)+'.md')
        payload=dict(**meta,stages=steps,triggers=triggers[q],journal=defs,raw={p:T[p] for p in stages.values()})
        f.dump(dest/'quests'/f'{meta["key"]}.js',payload,f'window.YANYU_BRANCH_QUESTS[{json.dumps(q)}]')
        f.dump(dest/'quests'/f'{meta["key"]}.json',payload)
        index.append({k:v for k,v in meta.items() if k!='steps'})
        if defs:full_search.append(dict(id=q,stage=meta['start'],text='\n'.join([q,title]+[d.get('desc','') for d in defs]),journal=True))
        lines=['# '+title,'',f'任务标识：`{q}` · {kind}  \n归属状态：{status}  \n触发地图：'+(' / '.join(map(map_name,origin)) or '待确认')+'  \n图鉴／事件参考归档：'+(' / '.join(map(map_name,reference)) or '未注明')+'  \n涉及地图：'+' / '.join(map(map_name,sorted(involved))),'','> 按原阶段编号提供阅读索引，不将相邻编号伪造为剧情跳转；完整保留所有条件与选项。','## 入口及前置条件','']
        lines += [f'- {t["kind"]}：{t["condition"]}；来源 `{t["source"]}{t["path"]}`' for t in triggers[q]] or ['尚未确认入口，保留全文等待核对。']
        for d in defs:lines+=['','## 游戏图鉴原文（含剧情剧透）','',b.readable(d['desc']),'']
        for s in steps:
            lines+=['','## 阶段 '+s['id']+' · '+s['title'],'','原任务名：'+str(s['name'])+'  \n原交互题：'+str(s['originalTitle']),'',b.readable(s['hint']),'',f'来源：`{s["source"]}`','']
            for section in s['sections']:lines+=['### '+section['title'],'']+md(section['children'],q)
        (ROOT/meta['export']).write_text('\n'.join(lines),encoding='utf-8')
    # Follow explicit event references transitively. Generic actions are retained
    # in the library rather than duplicated at every call site.
    todo=list(used)
    while todo:
        p=todo.pop()
        for _,cmd in l.walk(T[p]):
            if cmd.get('1')=='eventFile':
                target='src/app/story/event/'+str(cmd.get('2'))+'.lua'
                if target not in T:missing.add(target)
                elif target not in used:used.add(target);todo.append(target)
    shared={}
    for p in sorted(used):
        if p.startswith(PREFIX):continue
        event=json_source(p);shared[p]=event['key']
        f.dump(dest/'sources'/f'{event["key"]}.js',event,f'window.YANYU_BRANCH_SOURCES[{json.dumps(event["key"])}]')
        f.dump(dest/'sources'/f'{event["key"]}.json',event)
    # Preserve complete event texts in downloadable, linked files too.
    for p,key in shared.items():
        lines=['# '+p,'']
        for section in json_source(p)['sections']:lines+=['## '+section['title'],'']+md(section['children'],None,True)
        ep=exports/'events'/f'{key}.md';ep.parent.mkdir(exist_ok=True);ep.write_text('\n'.join(lines),encoding='utf-8')
    map_ids=sorted({m for q in index for m in q['originMaps']+q['referenceMaps']+q['involvedMaps']},key=lambda m:(['wyc','nyz','ly','lxz','taz'].index(m) if m in ['wyc','nyz','ly','lxz','taz'] else 99,map_name(m)))
    maps=[dict(id=m,name=map_name(m),origin=sum(m in q['originMaps'] for q in index),reference=sum(m in q['referenceMaps'] and m not in q['originMaps'] for q in index),involved=sum(m in q['involvedMaps'] and m not in q['originMaps'] and m not in q['referenceMaps'] for q in index)) for m in map_ids]
    stats=dict(quests=len(index),stages=sum(q['stepCount'] for q in index),maps=len(maps),confirmedOrigins=sum(bool(q['originMaps']) for q in index),pendingOrigins=sum(not q['originMaps'] for q in index),multiOrigin=sum(len(q['originMaps'])>1 for q in index),linkedInteractions=external_count,sharedSources=len(shared),renderedTexts=text_count)
    notes=['全部 branch 目录阶段脚本均收录，按任务标识合并；组数不是已确认独立剧情数量。','地图触发配置或开启调用的明确位置条件用于确认起点。图鉴归档、事件文件地图和途经位置仅作参考，不冒充触发地图。','阶段序号是阅读索引；流程图只绘制明确支线跳转，尚未恢复的隐式推进不以数字相邻补造。','活动、日常和旧版本节点保留在案，不代表当前服务器仍可触发。动态条件和文本保留原值。','图鉴原文默认折叠，含完整剧透；任务正文不以摘要替代。']
    data=dict(version='1.0.0',quests=index,maps=maps,sourceIndex=shared,stageIndex=all_steps,stats=stats,notes=notes)
    f.dump(dest/'index.json',data);f.dump(dest/'index.js',data,'window.YANYU_BRANCH_DATA')
    f.dump(dest/'search.js',full_search,'window.YANYU_BRANCH_SEARCH')
    f.dump(dest/'audit.json',dict(stats=stats,missingEventFiles=sorted(missing),sourceSha256=hashlib.sha256((ROOT/'source/tables.jsonl').read_bytes()).hexdigest(),pendingOrigins=[q['id'] for q in index if not q['originMaps']],anomalousSources=[p for p in source_to if source_to[p][1] is None],notes=notes))
    (exports/'目录.md').write_text('# 支线案卷目录\n\n'+'\n'.join(f'- [{q["title"]}]({q["key"]}.md) · {q["stepCount"]} 阶段 · {q["originStatus"]}' for q in index),encoding='utf-8')
    print(json.dumps(stats,ensure_ascii=False,indent=2))

def md(nodes,quest,event=False):
    lines=[]
    for n in nodes:
        k=n['kind']
        if k=='branchNext':lines+=['→ '+n['label']+'：'+str(n.get('quest') or quest or '当前支线')+' / '+str(n.get('step')),'']
        elif k=='branchEnd':lines+=['■ '+n['label']+'：'+str(n.get('quest') or quest or '当前支线'),'']
        elif k=='eventRef':lines+=['→ 穿插事件：'+n['targetSource']+(' · [事件全文]('+('./' if event else 'events/')+f.key(n['targetSource'])+'.md)' if n['targetSource'] in T else ' · 包内未找到指定路径，保留原调用'),'']
        elif k=='textEvent':lines += ['**'+n['label']+'**',n['text'],'']
        else:lines+=b.md_nodes([dict(n,branches=[],children=[])])
        for br in n.get('branches',[]):lines+=['**'+b.readable(br['label'])+'**'+(' · '+br['condition'] if br.get('condition') else ''),'']+md(br['children'],quest,event)
        lines+=md(n.get('children',[]),quest,event)
    return lines

if __name__=='__main__':main()
