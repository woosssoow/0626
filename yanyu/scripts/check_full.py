"""Verify every main script and every indexed event against exact source paths."""
import json,re
from collections import Counter
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
D=json.loads((ROOT/'data/full-reader.json').read_text())
S=json.loads((ROOT/'data/sources.json').read_text())
M=json.loads((ROOT/'data/reader.json').read_text())

def walk(v):
    if isinstance(v,dict):
        yield v
        for x in v.values():yield from walk(x)
def nodes(ns):
    for n in ns:
        yield n
        if n.get('prompt'):yield n['prompt']
        yield from nodes(n.get('children',[]))
        for b in n.get('branches',[]):yield from nodes(b['children'])
def at(source,path):
    v=S[source]
    for k in path.split('/'):
        if k:v=v[k.replace('~1','/').replace('~0','~')]
    return v
def check(source,sections):
    rendered=[n for sec in sections for n in nodes(sec['children'])]
    for n in rendered:
        v=at(n['source'],n['path'])
        if n['kind']=='dialogue':assert v.get('2','')==n['text'],n
        if n['kind']=='message':assert (v.get('2') if isinstance(v,dict) else v)==n['text'],n
        if n['kind']=='next':assert v['1']=='open' and str(v['2'])==n['target']
        if n['kind']=='choice':
            for br in n['branches']:assert br['label'] in [x.get('answer','未命名选项') for x in v['2'].values() if isinstance(x,dict)]
    original=[]
    for x in walk(S[source]):
        if x.get('1')=='chat':original.append(x['2'].get('2',''))
        elif x.get('1')=='message':original.append(x['2'])
        elif x.get('1')=='sel':original.append(x['2'].get('1',{}).get('2',''))
    for field in ('dlg','dig'):original += [v.get('2','') for v in S[source].get(field,{}).values() if isinstance(v,dict)]
    got=Counter(n['text'] for n in rendered if n['kind'] in ('dialogue','message') and n['source']==source)
    assert not Counter(original)-got,(source,Counter(original)-got)
    return len(rendered),len(original)

checked=texts=0
for s in D['steps']:
    a,c=check(s['source'],s['sections']);checked+=a;texts+=c
for source,key in M['eventIndex'].items():
    js=(ROOT/'data/events'/f'{key}.js').read_text()
    event=json.loads(js.split('=',1)[1].rstrip(';\n').replace('<\\/','</'))
    a,c=check(source,event['sections']);checked+=a;texts+=c
steps={s['id']:s for s in D['steps']}
assert len(steps)==2312 and set(steps)=={re.search(r'/(\d+)\.lua$',p)[1] for p in S if re.fullmatch(r'src/app/story/\d+\.lua',p)}
assert sorted(i for c in M['chapters'] for i in c['steps'])==sorted(steps)
assert len({c['id'] for c in M['chapters']})==len(M['chapters'])
assert all((ROOT/c['export']).exists() for c in M['chapters'])
edges=lambda sid:{e['target'] for e in steps[sid]['edges']}
assert '1101010' in edges('10001')
assert {'1201012','1201013'}<=edges('1201011')
assert '1201010' in edges('1101120')
assert '1602050' in edges('1602020')
assert '1602070' in edges('1602060')
assert '1603050' in edges('1603040')
assert '1603070' in edges('1603060')
assert steps['9303260']['originalName']=='未完待续'
assert steps['9999999']['entryStatus']=='gate'
assert '随读笔记' not in (ROOT/'index.html').read_text()+(ROOT/'app.js').read_text()
for path in (ROOT/'exports').rglob('*.md'):
    for href in re.findall(r'\[展开事件全文\]\(([^)]+)\)',path.read_text()):assert (path.parent/href).exists(),(path,href)
validation=dict(mainScripts=len(steps),eventSources=len(M['eventIndex']),exactNodeSourceChecks=checked,originalDialogueAndPromptOccurrences=texts,status='passed',checks=['all_main_script_ids','all_main_and_event_dialogue_occurrences','exact_source_pointer_values','choice_labels','explicit_transition_values','chapter_membership','export_event_links','version_terminal','notes_feature_absent'])
(ROOT/'data/validation.json').write_text(json.dumps(validation,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(f'PASS: {len(steps)} main scripts, {len(M["eventIndex"])} complete event sources; {checked} exact node/source checks; {texts} original dialogue and prompt occurrences preserved; chapters, exports, main/event transitions and terminal verified.')
