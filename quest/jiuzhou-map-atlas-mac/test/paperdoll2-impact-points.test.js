'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');
const C=require('../assets/paperdoll2/paperdoll2-core');

const impact=(id,u,frameId,point)=>({id,name:id,kind:'impact',u,frameId,payload:{point:{space:'actor_local',...point}}});
const near=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`${actual} != ${expected}`);

test('old timelines stay byte-stable on read and receive deterministic frame ids when linked',()=>{
  const old=C.defaultTimeline();
  old.frames[0].id=undefined;
  old.frames.push({u:5000,...C.snapshot(C.base)});
  const before=JSON.stringify(old),first=C.upgradeTimeline(old),second=C.upgradeTimeline(old);
  assert.equal(JSON.stringify(old),before);
  assert.equal(JSON.stringify(first),JSON.stringify(second));
  assert.deepEqual(first.frames.map(frame=>frame.id),[undefined,undefined]);
  C.ensureTimelineFrameIds(first);
  C.ensureTimelineFrameIds(second);
  assert.deepEqual(first.frames.map(frame=>frame.id),['frame_0','frame_1']);
  assert.equal(JSON.stringify(first),JSON.stringify(second));
  assert.equal(JSON.stringify(C.upgradeTimeline(first)),JSON.stringify(first));
});

test('impact marker validates a linked frame and actor-local point while old markers remain valid',()=>{
  const timeline=C.defaultTimeline();
  timeline.frames.push({id:'strike',u:5000,...C.snapshot(C.base)});
  timeline.markers=[impact('one',5000,'strike',{x:.2,y:-.3}),{id:'legacy',name:'旧命中',kind:'impact',u:3000,payload:{}}];
  C.validateTimeline(timeline);
  const badPoint=C.copy(timeline);badPoint.markers[0].payload.point.x=Infinity;
  assert.throws(()=>C.validateTimeline(badPoint),/攻击点局部坐标/);
  const badFrame=C.copy(timeline);badFrame.markers[0].frameId='missing';
  assert.throws(()=>C.validateTimeline(badFrame),/攻击点关联/);
  const badTime=C.copy(timeline);badTime.markers[0].u=4000;
  assert.throws(()=>C.validateTimeline(badTime),/攻击点关联/);
  const ranged=C.copy(timeline);ranged.markers[0].payload.attackType='ranged';
  C.validateTimeline(ranged);
  assert.equal(C.attackPointType(ranged.markers[0]),'ranged');
  assert.equal(C.attackPointType(timeline.markers[0]),'melee');
  assert.equal(C.attackPointRegion(timeline.markers[0]),'torso');
  const badType=C.copy(ranged);badType.markers[0].payload.attackType='magic';
  assert.throws(()=>C.validateTimeline(badType),/攻击点类型/);
  const unpointedType=C.copy(timeline);unpointedType.markers[1].payload.attackType='ranged';
  assert.throws(()=>C.validateTimeline(unpointedType),/攻击点类型/);
});

test('old saved attack points become explicit melee without changing marker identity or position',()=>{
  const library=C.defaultLibrary();
  for(const timeline of [library.timeline,library.timelineActions[0].timeline]){
    timeline.frames.push({id:'strike',u:5000,...C.snapshot(C.base)});
    timeline.markers=[impact('old_hit',5000,'strike',{x:.42,y:-.31}),
      {id:'old_event',name:'旧时间标记',kind:'impact',u:3000,payload:{}}];
  }
  const original=JSON.stringify(library),upgraded=C.upgradeLibrary(library);
  assert.equal(JSON.stringify(library),original,'upgrade does not rewrite the source object');
  for(const timeline of [upgraded.timeline,upgraded.timelineActions[0].timeline]){
    const oldHit=timeline.markers.find(marker=>marker.id==='old_hit');
    assert.deepEqual(oldHit.payload,{point:{space:'actor_local',x:.42,y:-.31},attackType:'melee',hitRegion:'torso'});
    assert.equal(oldHit.frameId,'strike');
    assert.equal(oldHit.u,5000);
    assert.deepEqual(timeline.markers.find(marker=>marker.id==='old_event').payload,{},'old point-free impact markers stay unchanged');
    C.validateTimeline(timeline);
  }
});

test('linked impact markers follow a frame move and leave with a deleted frame',()=>{
  const timeline=C.defaultTimeline();
  timeline.frames.push({id:'strike',u:5000,...C.snapshot(C.base)});
  timeline.frames.push({id:'finish',u:8000,...C.snapshot(C.base)});
  timeline.markers=[impact('first',5000,'strike',{x:.1,y:0}),impact('second',5000,'strike',{x:.2,y:0}),{id:'legacy',name:'旧命中',kind:'impact',u:5000,payload:{}}];
  const moved=C.moveTimelineFrame(timeline,'strike',6000);
  assert.equal(timeline.frames[1].u,5000);
  assert.deepEqual(moved.markers.map(marker=>[marker.id,marker.u]),[['legacy',5000],['first',6000],['second',6000]]);
  assert.deepEqual(C.impactEventsBetween(moved,5000,6000).map(marker=>marker.id),['first','second']);
  const removed=C.removeTimelineFrame(moved,'strike');
  assert.deepEqual(removed.markers.map(marker=>marker.id),['legacy']);
  assert.deepEqual(removed.frames.map(frame=>frame.id),['frame_0','finish']);
});

test('0% and last-frame impacts fire once, editor padding stays outside playback',()=>{
  const timeline=C.defaultTimeline();
  timeline.frames.push({id:'finish',u:5000,...C.snapshot(C.base)});
  timeline.markers=[impact('start',0,'frame_0',{x:.2,y:-.3}),impact('finish',5000,'finish',{x:.2,y:-.3}),{id:'padding',name:'编辑留白',kind:'impact',u:9000,payload:{}}];
  const context={actorAnchor:{x:10,y:100},targetAnchor:{x:110,y:100},bodyHeight:100,actorFacing:1};
  assert.deepEqual(C.impactEventsBetween(timeline,-1,0,context).map(marker=>marker.id),['start']);
  assert.deepEqual(C.impactEventsBetween(timeline,0,5000,context).map(marker=>marker.id),['finish']);
  assert.deepEqual(C.impactEventsBetween(timeline,5000,10000,context).map(marker=>marker.id),[]);
  near(C.impactPointAt(timeline,timeline.markers[0],context).x,30);
  near(C.impactPointAt(timeline,timeline.markers[0],context).y,70);
  near(C.impactPointAt(timeline,timeline.markers[0],{...context,actorFacing:-1}).x,-10);
});

test('impact origin uses root motion instead of keyframe position when enabled',()=>{
  const timeline=C.defaultTimeline();
  timeline.frames[0].position={progress:0,lateral:0,vertical:0};
  timeline.frames.push({id:'strike',u:5000,...C.snapshot(C.base),position:{progress:.9,lateral:0,vertical:0}});
  timeline.rootMotion={mode:'target_relative',basis:'body_height',points:[{u:0,progress:0,lateral:0,vertical:0,transition:{type:'linear',peak:.5,strength:1}},{u:5000,progress:.5,lateral:0,vertical:.1,transition:{type:'linear',peak:.5,strength:1}}]};
  const marker=impact('hit',5000,'strike',{x:.2,y:-.3});timeline.markers=[marker];
  const point=C.impactPointAt(timeline,marker,{actorAnchor:{x:10,y:100},targetAnchor:{x:110,y:100},bodyHeight:100,actorFacing:1});
  near(point.x,80);near(point.y,80);
});
