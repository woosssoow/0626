"""Full corpus/source verification, independent of browser rendering."""
import json,re
from collections import Counter
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
T={r['source']:r['data'] for r in map(json.loads,(ROOT/'source/tables.jsonl').open())}
INDEX=json.loads((ROOT/'data/branches/index.json').read_text())
def walk(x):
    if isinstance(x,dict):
        yield x
        for v in x.values():yield from walk(v)
def nodes(ns):
    for n in ns:
        yield n
        if n.get('prompt'):yield n['prompt']
        yield from nodes(n.get('children',[]))
        for br in n.get('branches',[]):yield from nodes(br['children'])
def at(source,path):
    x=T[source]
    for k in path.split('/'):
        if k:x=x[k.replace('~1','/').replace('~0','~')]
    return x
checked=texts=0
def check(source,sections):
    global checked,texts
    ns=[n for s in sections for n in nodes(s['children'])]
    for n in ns:
        raw=at(n['source'],n['path']);checked+=1
        if n['kind']=='dialogue':assert str(raw.get('2',''))==n['text'],n
        elif n['kind']=='message':assert str(raw.get('2') if isinstance(raw,dict) else raw)==n['text'],n
        elif n['kind']=='branchNext':
            if n.get('luaCall'):assert raw['1']=='jhLua' and n['luaCall'] in raw['2'],n
            else:
                assert raw['1'] in ('branchOpenStep','branchOpen'),n
                target=raw['2'];expected=target.get('step') if isinstance(target,dict) else 0 if raw['1']=='branchOpen' else target
                assert n['step']==expected,n
        elif n['kind']=='next':assert str(raw['2'])==n['target'],n
    original=[]
    for v in walk(T[source]):
        if v.get('1')=='chat':original.append(str(v['2'].get('2','')))
        elif v.get('1')=='sel':original.append(str(v['2'].get('1',{}).get('2','')))
        elif v.get('1')=='message':original.append(str(v['2']))
    for field in ('dlg','dig'):original.extend(str(v.get('2','')) for v in T[source].get(field,{}).values() if isinstance(v,dict))
    got=Counter(n['text'] for n in ns if n['source']==source and n['kind'] in ('dialogue','message'))
    assert not Counter(original)-got,(source,Counter(original)-got)
    present={(n['source'],n['path']) for n in ns if n['kind'] in ('dialogue','message')}
    def paths(x,p=''):
        if isinstance(x,dict):
            yield p,x
            for k,v in x.items():yield from paths(v,p+'/'+k.replace('~','~0').replace('/','~1'))
    for p,v in paths(T[source]):
        target=p+'/2' if v.get('1')=='chat' else p+'/2/1' if v.get('1')=='sel' else p if v.get('1')=='message' else None
        if target is not None:assert (source,target) in present,(source,target,'source occurrence not rendered')
    texts+=len(original)

actual=set();quests={q['id']:q for q in INDEX['quests']}
assert len(quests)==len(INDEX['quests'])
for q in INDEX['quests']:
    payload=json.loads((ROOT/'data/branches/quests'/f'{q["key"]}.json').read_text())
    assert len(payload['stages'])==q['stepCount']
    for s in payload['stages']:
        assert s['source'] not in actual,s['source'];actual.add(s['source']);check(s['source'],s['sections'])
        assert T[s['source']]==payload['raw'][s['source']]
        for edge in s['edges']:assert at(edge['source'],edge['path'])['1'] in ('branchOpenStep','branchOpen','open','jhLua')
    assert set(q['originMaps'])=={m for t in payload['triggers'] if t['confirmed'] for m in t['maps']}
    assert all(at(t['source'],t['path']) is not None for t in payload['triggers'])
    assert (ROOT/q['export']).exists()
expected={p for p in T if p.startswith('src/app/story/branch/')}
assert actual==expected,(expected-actual,actual-expected)
assert len(actual)==9377
for p,k in INDEX['sourceIndex'].items():
    obj=json.loads((ROOT/'data/branches/sources'/f'{k}.json').read_text())
    assert obj['raw']==T[p]
    if '/story/' in p and '/branchTrigger/' not in p:check(p,obj['sections'])
bridge=quests['wyc_Bridge'];soup=quests['nyz_QiGai'];assert 'wyc' in bridge['originMaps'] and 'nyz' in soup['originMaps']
assert 'nyz' in quests['fmz_SuNianxue2']['originMaps'] # filename prefix is NOT its trigger map
assert quests['fmz_SuNianxue2']['id']=='fmz_SuNianxue2'
assert 'xy_shiban10' in quests # anomalous filename must not disappear
for file in (ROOT/'exports/branches').rglob('*.md'):
    for href in re.findall(r'\[事件全文\]\(([^)]+)\)',file.read_text()):assert (file.parent/href).exists(),(file,href)
report=dict(status='passed',questGroups=len(quests),stages=len(actual),sharedSources=len(INDEX['sourceIndex']),exactSourceChecks=checked,originalTextOccurrences=texts,checks=['all_branch_files_once','all_stage_dialogues','all_shared_source_dialogues','exact_source_paths','explicit_transitions','trigger_evidence','cross_map_identity','exports'])
(ROOT/'data/branches/validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps(report,ensure_ascii=False,indent=2))
