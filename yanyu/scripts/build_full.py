"""Full, source-backed reader. Static text only; never executes game scripts."""
from __future__ import annotations
import hashlib
import json
import re
from collections import defaultdict, Counter
from pathlib import Path
import build_reader as b
import link_main as link

ROOT=b.ROOT
b.EVENT_REFERENCES=True
T=b.TABLES
MAP=T['src/app/excel/map.lua']
CURATED={i:(title,place) for i,title,place in b.CURATION}

def dump(path,data,assignment=None):
    path.parent.mkdir(parents=True,exist_ok=True)
    text=json.dumps(data,ensure_ascii=False,separators=(',',':'))
    if assignment:text=assignment+'='+text.replace('</',r'<\/')+';\n'
    path.write_text(text,encoding='utf-8')

def key(source):return hashlib.sha256(source.encode()).hexdigest()[:16]

def resolve_cast(nodes,source,actor=None):
    m=re.search(r'/(?:give_)?(\d+)(?:_\d+)?\.lua$',source)
    npc=int(m[1]) if m and ('/fun/' in source or '/give_' in source) else actor
    for n in b.nodes_walk(nodes):
        if n.get('speaker')=='当前交谈对象' and npc:n['speaker']=b.person(npc)

def sections(raw,source,step):
    result=[]
    blocks=[('',raw)] if any(isinstance(v,dict) and isinstance(v.get('1'),str) for _,v in b.seq(raw)) else b.seq(raw)
    for k,v in blocks:
        result.append(dict(title='剧情段 '+(k or '顺序指令'),kind='main',source=source,block=k,children=b.commands(v,source,'/'+k if k else '',step)))
    for field,label in [('dlg','当前阶段的其他 NPC 对白'),('dig','补充对白（原字段 dig）')]:
        if raw.get(field):result.append(dict(title=label,kind='ambient',source=source,children=[b.dialogue(v,source,'/'+field+'/'+k) for k,v in b.seq(raw[field])]))
    if raw.get('jianshi'):
        children=[]
        for k,j in b.seq(raw['jianshi']):
            children.append(b.mk('condition',source,'/jianshi/'+k,text=b.condition(j.get('cond')),rawCondition=j.get('cond'),branches=[dict(label='满足后触发',children=b.commands(j.get('suc',{}),source,'/jianshi/'+k+'/suc',step))]))
        result.append(dict(title='状态监听与完成检测',kind='monitor',source=source,children=children))
    # Rare malformed/engine-specific callback containers must never cause a
    # dialogue occurrence to disappear. Preserve each remaining source path,
    # explicitly separated from the interpreted execution tree.
    present={(n['source'],n['path']) for sec in result for n in b.nodes_walk(sec['children']) if n['kind'] in ('dialogue','message')}
    fallback=[]
    def source_commands(x,p=''):
        if isinstance(x,dict):
            yield p,x
            for k,v in x.items():yield from source_commands(v,p+'/'+b.pointer(k))
    for p,v in source_commands(raw):
        if v.get('1')=='chat' and (source,p+'/2') not in present:
            fallback.append(b.dialogue(v.get('2',{}),source,p+'/2'))
        elif v.get('1')=='sel' and isinstance(v.get('2'),dict) and (source,p+'/2/1') not in present:
            fallback.append(b.dialogue(v['2'].get('1',{}),source,p+'/2/1'))
        elif v.get('1')=='message' and (source,p) not in present:
            fallback.append(b.mk('message',source,p,text=str(v.get('2',''))))
    if fallback:result.append(dict(title='补充执行路径（原结构待核）',kind='auxiliary',source=source,unresolvedStructure=True,children=fallback))
    # Preserve text inside uncommon engine fields too. They are explicit source
    # fields, not invented dialogue or unlabelled summaries.
    represented={n.get('text') for s in result for n in b.nodes_walk(s['children']) if isinstance(n.get('text'),str)}
    represented.update(n['label'] for s in result for n in b.nodes_walk(s['children']) for n in n.get('branches',[]) if isinstance(n.get('label'),str))
    extra=[]
    def leaves(x,p=''):
        if isinstance(x,dict):
            for k,v in x.items():yield from leaves(v,p+'/'+b.pointer(k))
        elif isinstance(x,str):yield p,x
    for p,text in leaves(raw):
        if not re.search('[\u3400-\u9fff]',text) or text in represented:continue
        if p in ('/hint','/name','/title'):continue
        # Media operations contain labels/assets rather than narrative; no media
        # is copied. Other unusual text remains independently source-addressable.
        parent=raw
        for part in p.split('/')[1:-1]:parent=parent.get(part.replace('~1','/').replace('~0','~'),{}) if isinstance(parent,dict) else {}
        if isinstance(parent,dict) and isinstance(parent.get('1'),str) and parent['1'] in b.PRESENTATION:continue
        extra.append(b.mk('message',source,p,text=text));represented.add(text)
    if extra:result.append(dict(title='补充文本字段（含状态表达式）',kind='auxiliary',source=source,children=extra))
    for s in result:resolve_cast(s['children'],source,raw.get('id'))
    return result

def main():
    mains,attachments,units,unanchored=link.catalog(T)
    steps=[];used=set();raw_by_source={};graph={};event_cache={}
    def transition_edges(raw,sid):
        return link.linked_targets(raw,sid,T)
    for sid,raw in sorted(mains.items()):
        source=f'src/app/story/{sid}.lua';used.add(source)
        sec=sections(raw,source,sid)
        grouped={}
        for u in attachments[sid]:
            if link.task_truth(u.get('rootCondition'),sid) is False:continue
            ident=(u['source'],u['block']);g=grouped.setdefault(ident,dict(title=('交物事件' if '/give_' in u['source'] else '打听与交谈' if '/fun/' in u['source'] else '场景 / 关联事件')+' · '+u['source'].rsplit('/',1)[-1]+' · 段 '+u['block'],kind='event',source=u['source'],block=u['block'],children=[],commands={},reasons=set(),confidence='explicit'))
            g['reasons'].add(u['reason'])
            if u['confidence']=='context':g['confidence']='context'
            pruned=link.prune_task(u['raw'],sid)
            if u['command'] in g['commands'] and pruned.get('1')=='sel':g['commands'][u['command']]['2'].update(pruned['2'])
            else:g['commands'][u['command']]=pruned
            used.add(u['source'])
        for g in grouped.values():
            g['reason']='；'.join(sorted(g.pop('reasons')))
            g['children']=b.commands(g.pop('commands'),g['source'],'/'+g['block'],sid)
            resolve_cast(g['children'],g['source'],raw.get('id'))
        sec+=list(grouped.values())
        allnodes=[n for s in sec for n in b.nodes_walk(s['children'])]
        hint=raw.get('hint','');name=raw.get('name','未命名节点')
        short=b.readable(hint).split('\n')[0]
        title=CURATED[sid][0] if sid in CURATED else (b.readable(raw.get('title') or raw.get('titile') or short or name))
        if len(title)>24:title=title[:23]+'…'
        locations=[]
        for d in b.walk(raw.get('mapHint',{})):
            m=d.get('map')
            if isinstance(m,str):locations.append(MAP.get('map_'+m,{}).get('name',m))
        location=CURATED[sid][1] if sid in CURATED else ' / '.join(dict.fromkeys(locations)) or '地点见任务提示与场景条件'
        edges=[];seen=set()
        for s in sec:
            for e in b.edge_walk(s['children'],'' if s['kind']=='main' else s['title'],'monitor' if s['kind']=='monitor' else 'event' if s['kind']=='event' else 'normal'):
                ident=(e['target'],e['source'],e['path'])
                if ident not in seen:seen.add(ident);edges.append(e)
        # Explicit nested event calls may contain the actual task completion.
        for n in allnodes:
            if n['kind']=='eventRef' and n['targetSource'] in T:
                for target in transition_edges(T[n['targetSource']],sid):
                    ident=(str(target),n['targetSource'],'')
                    if ident not in seen:
                        seen.add(ident);edges.append(dict(target=str(target),label='穿插事件内的条件跳转 · '+n['label'],kind='event',source=n['targetSource'],path=''))
        graph[sid]={int(e['target']) for e in edges}
        narrative=[n for n in allnodes if n['kind'] in ('dialogue','message','textEvent')]
        steps.append(dict(id=str(sid),title=title,location=location,originalName=name,originalTitle=raw.get('title',raw.get('titile','')),hint=hint,actor=b.person(raw.get('id')) if isinstance(raw.get('id'),int) and raw['id']>10000 else '',source=source,sections=sec,edges=edges,npcs=sorted({n['speaker'] for n in allnodes if n['kind']=='dialogue' and n['speaker']!='旁白'}),textCount=len(narrative),branchCount=sum(n['kind'] in ('choice','condition','battle') for n in allnodes),searchText='\n'.join([str(sid),name,title,hint]+[str(n.get('text','')) for n in narrative]+[str(n.get('speaker','')) for n in narrative])))
    # All referenced event files are separately browsable, including every
    # paragraph and goto target; no depth limit or silently truncated recursion.
    pending=list(used)
    while pending:
        source=pending.pop()
        for _,v in link.walk(T[source]):
            if v.get('1')=='eventFile':
                target='src/app/story/event/'+str(v.get('2'))+'.lua'
                if target in T and target not in used:used.add(target);pending.append(target)
    library={p:dict(source=p,key=key(p),sections=sections(T[p],p,0),raw=T[p]) for p in used if not link.MAIN_RE.fullmatch(p)}
    byid={s['id']:s for s in steps}
    incoming=defaultdict(list)
    for s in steps:
        for e in s['edges']:
            incoming[e['target']].append(dict(source=s['id'],label=e['label'],kind=e['kind']))
    for s in steps:
        s['incoming']=incoming[s['id']]
        s['entryStatus']='start' if s['id']=='10001' else 'gate' if s['id']=='9999999' else 'linked' if any(e['source']!='9999999' for e in s['incoming']) else 'unconfirmed'
    # Reading volumes follow script families, with long families split at an
    # original quest-name boundary. This is an index, never a fabricated edge.
    groups=defaultdict(list)
    for s in steps:groups['11' if s['id']=='10001' else s['id'][:2]].append(s)
    chapters=[]
    for prefix,group in groups.items():
        parts=[];part=[]
        for s in group:
            if part and len(part)>=55 and (s['originalName']!=part[-1]['originalName'] or len(part)>=80):parts.append(part);part=[]
            part.append(s)
        if part:parts.append(part)
        for j,part in enumerate(parts):
            number=str(len(chapters)+1).zfill(2)
            cid='wyc' if prefix=='11' else 'nyz' if prefix=='12' else 'chapter-'+number
            names=list(dict.fromkeys(s['originalName'] for s in part))
            title='版本开放校验（系统附录）' if prefix=='99' else names[0]+((' · '+str(j+1)) if len(parts)>1 else '')
            c=dict(id=cid,number=number,title=title,subtitle=' → '.join(names[:2]) if len(names)<3 else names[0]+' → '+names[-1],scope='系统附录' if prefix=='99' else '完整文本',summary=' / '.join(names),places=list(dict.fromkeys(s['location'] for s in part if not s['location'].startswith('地点见')))[:4],start=part[0]['id'],end=part[-1]['id'],steps=[s['id'] for s in part],export=f'exports/{number}.md')
            for order,s in enumerate(part,1):s.update(chapter=cid,order=order)
            chapters.append(c)
    dest=ROOT/'data';search=[];unique_texts={};unknown=[]
    def count_source(p):
        for path,d in link.walk(T[p]):
            if d.get('1')=='chat' and isinstance(d.get('2'),dict):unique_texts[(p,path+'/2/2')]=d['2'].get('2','')
            if d.get('1')=='message':unique_texts[(p,path+'/2')]=d.get('2','')
            if d.get('1')=='sel' and isinstance(d.get('2'),dict):unique_texts[(p,path+'/2/1/2')]=d['2'].get('1',{}).get('2','')
        for field in ('dlg','dig'):
            for k,v in b.seq(T[p].get(field,{})):unique_texts[(p,'/'+field+'/'+k+'/2')]=v.get('2','') if isinstance(v,dict) else str(v)
    for p in sorted(used):count_source(p)
    for source,event in sorted(library.items()):
        dump(dest/'events'/f'{event["key"]}.js',event,f'window.YANYU_EVENTS[{json.dumps(event["key"])}]')
        lines=['# 关联事件：'+source,'','> 原脚本完整段落；具体发生条件以调用位置与本脚本条件为准。','']
        for sec in event['sections']:lines+=['## '+sec['title'],'']+markdown_nodes(sec['children'],library,True)
        ep=ROOT/'exports/events'/f'{event["key"]}.md';ep.parent.mkdir(parents=True,exist_ok=True);ep.write_text('\n'.join(lines),encoding='utf-8')
    for c in chapters:
        full=[byid[i] for i in c['steps']]
        dump(dest/'chapters'/f'{c["id"]}.js',dict(steps=full,raw={s['source']:T[s['source']] for s in full}),f'window.YANYU_CHAPTERS[{json.dumps(c["id"])}]')
        lines=['# '+c['number']+' '+c['title'],'',c['summary'],'','> 本文包含所有选项和条件分支，不是一条角色必经路线。阅读索引按脚本家族排列；实际推进以显式跳转为准。','']
        for s in full:
            lines+=['## '+str(s['order']).zfill(2)+' '+s['title'],'',f'任务：{s["id"]} · {s["originalName"]}  \n地点：{s["location"]}  \n来源：`{s["source"]}`','',b.readable(s['hint']),'']
            if s['entryStatus']=='unconfirmed':lines+=['> 入口待核：已保留全文，但未找到非系统校验脚本的显式前序。可能涉及场景触发、旧版本或特殊路线，不视为必经节点。','']
            for sec in s['sections']:
                lines+=['### '+sec['title'],'',f'来源：`{sec["source"]}`',sec.get('reason',''),'']+markdown_nodes(sec['children'],library)
            lines+=['### 后续任务','']+[f'- → {e["target"]}：'+e['label'] for e in s['edges'] if e['target'] in byid]+['']
            # Main search includes explicitly called event text, avoiding unrelated
            # generic system events. Follow once per source to prevent loops.
            event_text=[];todo=[n['targetSource'] for sec in s['sections'] for n in b.nodes_walk(sec['children']) if n['kind']=='eventRef' and not n.get('auxiliary')];seen=set()
            while todo:
                p=todo.pop()
                if p in seen or p not in library:continue
                seen.add(p)
                for sec in library[p]['sections']:
                    for n in b.nodes_walk(sec['children']):
                        if n['kind'] in ('dialogue','message','textEvent'):event_text.append(n.get('text',''))
                        if n['kind']=='eventRef' and not n.get('auxiliary'):todo.append(n['targetSource'])
            search.append(dict(id=s['id'],text=s['searchText']+'\n'+'\n'.join(event_text)))
        (ROOT/c['export']).write_text('\n'.join(lines),encoding='utf-8')
    metadata=[{k:v for k,v in s.items() if k not in ('sections','searchText')} for s in steps]
    stats=dict(steps=len(steps),storySteps=len(steps)-1,chapters=len(chapters)-1,sources=len(used),events=len(library),texts=len(unique_texts),branches=sum(s['branchCount'] for s in steps),unconfirmed=sum(s['entryStatus']=='unconfirmed' for s in steps))
    notes=['完整收录此 APK 的 2,312 个编号主脚本：2,311 个剧情/特殊节点，加 1 个版本开放校验系统附录。终点为 9303260「未完待续」，不代表未来版本剧情。','章节与步骤短标题是阅读索引；原任务名、提示、对白、选项和源字段均保留。实际顺序以条件及显式跳转为准，数字相邻不表示必经。','关联事件按主线条件、显式调用、同脚本 goto 和已核对的交物/物件场景收录；标为场景关联的段落仍须结合原条件阅读。','入口待核节点完整保留，但不冒充已确认主线环节。系统附录中的开放条件跳转也不作为正常前序。','动态称呼和状态表达式需要游戏运行环境才能求值；净读模式只清理格式，不编造变量值。','事件正文按需展开；循环事件不自动递归展开，可逐层查看完整段落。所有来源均来自离线恢复的文本数据，不加载地图、图片、动画或音视频。']
    data=dict(version='1.0.0',apkVersion='1.124.63191',chapters=chapters,steps=metadata,notes=notes,stats=stats,eventIndex={p:key(p) for p in library})
    dump(dest/'reader.json',data);dump(dest/'reader.js',data,'window.YANYU_DATA')
    dump(dest/'search.js',search,'window.YANYU_SEARCH')
    dump(dest/'sources.js',{},'window.YANYU_SOURCES')
    # Full machine-readable export is separate from the lazy initial page.
    dump(dest/'full-reader.json',dict(steps=steps,chapters=chapters))
    dump(dest/'sources.json',{p:T[p] for p in sorted(used)})
    report=dict(stats=stats,sourceSha256=hashlib.sha256((ROOT/'source/tables.jsonl').read_bytes()).hexdigest(),importedTables=len(T),importFailures=(ROOT/'source/rejected.txt').read_text().splitlines(),unconfirmedEntries=[s['id'] for s in steps if s['entryStatus']=='unconfirmed'],missingEventFiles=sorted({n['targetSource'] for s in steps for sec in s['sections'] for n in b.nodes_walk(sec['children']) if n['kind']=='eventRef' and n['targetSource'] not in T}),externalTransitions=sorted({e['target'] for s in steps for e in s['edges'] if e['target'] not in byid}),scope=notes)
    dump(dest/'audit.json',report)
    (ROOT/'exports/目录.md').write_text('# 烟雨江湖 · 全量主线案卷\n\n'+ '\n'.join(f'- [{c["number"]} {c["title"]}](./{c["number"]}.md) · {len(c["steps"])} 步' for c in chapters)+'\n\n'+ '\n\n'.join(notes),encoding='utf-8')
    # Keep the two original sample URLs working, now with their full volumes.
    for old,current in [('01-初出茅庐.md','01.md'),('02-初入南阳.md','02.md')]:
        (ROOT/'exports'/old).write_text((ROOT/'exports'/current).read_text(),encoding='utf-8')
    (ROOT/'exports/入口与缺口说明.md').write_text('# 入口与缺口说明\n\n以下节点全文已收录；未确认正常剧情前序，不推断为必经节点。\n\n'+'\n'.join('- '+s['id']+' · '+s['originalName']+' · '+b.readable(s['hint']).split('\n')[0] for s in steps if s['entryStatus']=='unconfirmed')+'\n\n未找到对应主脚本的跳转值：'+', '.join(report['externalTransitions'])+'\n\n未找到指定目录下的事件：'+', '.join(report['missingEventFiles'])+'\n\n同名 lqz_xumeng_20.lua 存在于 branch 目录，但没有据此擅自替换 event 目录调用。\n',encoding='utf-8')
    print(json.dumps(report,ensure_ascii=False,indent=2))

def markdown_nodes(nodes,library,in_event=False):
    lines=[]
    for n in nodes:
        if n['kind']=='eventRef':
            target=n['targetSource'];prefix='./' if in_event else 'events/'
            lines+=['',f'→ 穿插事件 `{target}` · '+(f'[展开事件全文]({prefix}{key(target)}.md)' if target in library else '指定路径未找到，保留原调用名称'),'']
        elif n['kind']=='textEvent':lines+=['**'+n['label']+'**',n['text'],'']
        else:
            flat=dict(n,branches=[],children=[])
            lines+=b.md_nodes([flat])
        for branch in n.get('branches',[]):lines+=['**'+b.readable(branch['label'])+'**'+(' · '+branch['condition'] if branch.get('condition') else ''),'']+markdown_nodes(branch['children'],library,in_event)
        lines+=markdown_nodes(n.get('children',[]),library,in_event)
    return lines

if __name__=='__main__':main()
