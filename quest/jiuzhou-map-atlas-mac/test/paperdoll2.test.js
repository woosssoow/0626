const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs/promises'),os=require('node:os'),path=require('node:path');
const C=require('../assets/paperdoll2/paperdoll2-core');
const {Paperdoll2Storage}=require('../paperdoll2-storage');
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-7,`${a} != ${b}`);
const legacyPose=(patch={})=>({...C.base,luLen:62,llLen:60,ruLen:62,rlLen:60,ltLen:78,lsLen:75,rtLen:78,rsLen:75,...patch});
const legacyFootBottom=(pose,visibility={})=>{
 const feet=[];
 if(visibility.ls!==false)feet.push(pose.y+pose.ltLen*Math.sin(C.rad(pose.lt))+pose.lsLen*Math.sin(C.rad(pose.lt+pose.ls))+4.5);
 if(visibility.rs!==false)feet.push(pose.y+pose.rtLen*Math.sin(C.rad(pose.rt))+pose.rsLen*Math.sin(C.rad(pose.rt+pose.rs))+4.5);
 return feet.length?Math.max(...feet):null;
};
test('连续半圈转向保持骨骼三维长度，肩胯真正经过正面',()=>{
 const p={...C.base,torso:-72,head:14,ru:60,rl:-80},front=C.rig(p);
 for(let yaw=-90;yaw<=90;yaw+=5){const j=C.rig({...p,yaw}),a=C.rad(yaw);
  for(const id of Object.keys(j)){near(j[id].x-p.x,(front[id].x-p.x)*Math.cos(a)+front[id].z*Math.sin(a));near(j[id].z,front[id].z*Math.cos(a)-(front[id].x-p.x)*Math.sin(a));near(j[id].y,front[id].y);}
  for(const bone of C.boneKeys){const d=C.defs[bone];near(Math.hypot(j[d.b].x-j[d.a].x,j[d.b].y-j[d.a].y,j[d.b].z-j[d.a].z),p[bone+'Len']);}}
 near(front.rsh.x-front.lsh.x,2*C.bodyProfile.shoulderHalfWidth);assert.equal(C.interpolate({...p,yaw:90},{...p,yaw:-90},.5).yaw,0);assert.throws(()=>C.validatePose({...p,yaw:181}),/转向/);
});
test('新建姿势采用 Q 版默认比例，头部更大且四肢更短',()=>{
 const profile=C.bodyProfile,lib=C.defaultLibrary(),j=C.rig(C.base);
 assert.equal(lib.proportionVersion,2);
 assert.equal(profile.torsoLength,69);assert.equal(profile.headRadius,25);assert.equal(profile.headOffset,27);
 for(const bone of ['lu','ru'])assert.equal(C.base[bone+'Len'],40);
 for(const bone of ['ll','rl'])assert.equal(C.base[bone+'Len'],36);
 for(const bone of ['lt','rt'])assert.equal(C.base[bone+'Len'],50);
 for(const bone of ['ls','rs'])assert.equal(C.base[bone+'Len'],45);
 near(j.neck.y-j.hip.y,-69);near(j.head.y-j.neck.y,-profile.headOffset);
 near(profile.headOffset-profile.headRadius,2);
 for(const yaw of [-90,0,90])for(const head of [-35,0,35]){
  const turned=C.rig({...C.base,yaw,head});
  near(Math.hypot(turned.head.x-turned.neck.x,turned.head.y-turned.neck.y,turned.head.z-turned.neck.z),27);
 }
 assert.deepEqual(lib.draft.pose,C.base);assert.deepEqual(lib.timeline.frames[0].pose,C.base);
});
test('旧草稿、姿势、时间轴和动作各自迁移一次，并保持原脚底和锁定地面',()=>{
 const old=C.defaultLibrary();delete old.proportionVersion;
 old.draft.pose=legacyPose({x:13,y:21});
 old.nodes.push({id:'old_pose',type:'pose',name:'旧姿势',parentId:null,visible:true,snapshot:C.snapshot(legacyPose({y:-40,ruLen:93}))});
 old.nodes.push({id:'hidden_feet',type:'pose',name:'隐藏双脚',parentId:null,visible:true,snapshot:C.snapshot(legacyPose({y:77}),{...C.defaultVisibility(),ls:false,rs:false})});
 old.timeline.frames[0].pose=legacyPose({y:82,rtLen:100});
 old.timelineActions[0].timeline.frames[0].pose=legacyPose({y:-19,lsLen:99});
 old.editor.groundMode='locked';old.editor.groundY=legacyFootBottom(old.draft.pose,old.draft.visibility);
 const originals=[old.draft,...old.nodes.map(n=>n.snapshot),old.timeline.frames[0],old.timelineActions[0].timeline.frames[0]].map(C.copy),before=C.copy(old);
 const upgraded=C.upgradeLibrary(old),snapshots=[upgraded.draft,...upgraded.nodes.map(n=>n.snapshot),upgraded.timeline.frames[0],upgraded.timelineActions[0].timeline.frames[0]];
 assert.equal(upgraded.proportionVersion,2);assert.deepEqual(old,before);near(upgraded.editor.groundY,old.editor.groundY);near(C.groundY(upgraded),old.editor.groundY);
 for(let i=0;i<snapshots.length;i++){
  const original=originals[i],current=snapshots[i];
  for(const bone of C.boneKeys)near(current.pose[bone+'Len'],original.pose[bone+'Len']*C.base[bone+'Len']/legacyPose()[bone+'Len']);
  const oldFoot=legacyFootBottom(original.pose,original.visibility);
  if(oldFoot===null)near(current.pose.y,original.pose.y);
  else near(C.footBottom(current.pose,current.visibility),oldFoot);
 }
 C.validateLibrary(upgraded);assert.deepEqual(C.upgradeLibrary(upgraded),upgraded);
});
test('旧自由武器贴手迁移时跟随最终手腕，远处自由武器和骨绑定保留位置语义',()=>{
 const old=C.defaultLibrary();delete old.proportionVersion;
 const pose=legacyPose({x:17,y:28,yaw:0,rightArmPlane:0});old.draft.pose=pose;
 const upper=C.rad(pose.torso+pose.ru),lower=C.rad(pose.torso+pose.ru+pose.rl);
 const wrist={x:pose.x+22+pose.ruLen*Math.cos(upper)+pose.rlLen*Math.cos(lower),y:pose.y-83+pose.ruLen*Math.sin(upper)+pose.rlLen*Math.sin(lower)};
 const nearWeapon=C.normalizeAttachment({id:'near',assetId:'sword',binding:{mode:'free',socketId:null},transform:{x:wrist.x-pose.x+5,y:wrist.y-pose.y-3,rotation:17,scaleX:1.2,scaleY:.8}});
 const farWeapon=C.normalizeAttachment({id:'far',assetId:'sword',binding:{mode:'free',socketId:null},transform:{x:450,y:300,rotation:-12,scaleX:1,scaleY:1}});
 const boneWeapon=C.normalizeAttachment({id:'bone',assetId:'sword',binding:{mode:'bone',socketId:'rw'},transform:{x:8,y:-4,rotation:23,scaleX:1.4,scaleY:.9}});
 old.draft.attachments=[nearWeapon,farWeapon,boneWeapon];
 const originalWorld=old.draft.attachments.map(a=>C.attachmentWorldTransform(pose,a)),migrated=C.upgradeLibrary(old),newPose=migrated.draft.pose,newWrist=C.rig(newPose).rw;
 const transformed=migrated.draft.attachments.map(a=>C.attachmentWorldTransform(newPose,a));
 near(transformed[0].x,originalWorld[0].x+newWrist.x-wrist.x);near(transformed[0].y,originalWorld[0].y+newWrist.y-wrist.y);
 near(transformed[1].x,originalWorld[1].x);near(transformed[1].y,originalWorld[1].y);
 assert.deepEqual(migrated.draft.attachments[2].transform,boneWeapon.transform);
 for(let i=0;i<2;i++){near(transformed[i].rotation,originalWorld[i].rotation);near(transformed[i].scaleX,originalWorld[i].scaleX);near(transformed[i].scaleY,originalWorld[i].scaleY);}
 assert.deepEqual(C.upgradeLibrary(migrated).draft.attachments,migrated.draft.attachments);
});
test('所有侧身角度可编辑长度、角度和双向弯折，联动前后画面连续',()=>{
 for(const yaw of [-90,-45,0,45,90])for(const bone of C.boneKeys){const p={...C.base,yaw},before=C.rig(p),chain=C.chains[C.defs[bone].chain];C.alignChainToView(p,chain);const after=C.rig(p);
  for(const id of [chain.root,C.defs[chain.upper].b,chain.end]){near(before[id].x,after[id].x);near(before[id].y,after[id].y);}
  C.setDisplayLength(p,bone,110);near(C.displayLength(p,bone),110);C.setDisplayAngle(p,bone,-70);near(C.displayAngle(p,bone),-70);C.validatePose(p);
  for(const bend of [-100,100]){C.alignChainToView(p,chain);p[chain.lower]=bend;const target=C.rig(p)[chain.end];C.solveIK(p,chain,target);assert.equal(Math.sign(p[chain.lower]),Math.sign(bend));C.validatePose(p);}}
});
test('侧视节点拖拽锁定视图深度并保留三维骨长',()=>{
 for(const yaw of [-90,90])for(const chain of Object.values(C.chains)){
  const endPose={...C.base,yaw},endBefore=C.rig(endPose),endDepth=endBefore[chain.end].z,lengths=[endPose[chain.upper+'Len'],endPose[chain.lower+'Len']];
  C.solveIKView(endPose,chain,{x:endBefore[chain.end].x+10,y:endBefore[chain.end].y},endDepth);const endAfter=C.rig(endPose);
  near(endAfter[chain.end].x,endBefore[chain.end].x+10);near(endAfter[chain.end].y,endBefore[chain.end].y);near(endAfter[chain.end].z,endDepth);assert.deepEqual([endPose[chain.upper+'Len'],endPose[chain.lower+'Len']],lengths);C.validatePose(endPose);
  const middlePose={...C.base,yaw},middleBefore=C.rig(middlePose),middleId=C.defs[chain.upper].b,middleDepth=middleBefore[middleId].z;C.moveMiddleJointView(middlePose,chain,{x:middleBefore[middleId].x+10,y:middleBefore[middleId].y},C.copy(middlePose),middleDepth);const middleAfter=C.rig(middlePose);
  near(middleAfter[middleId].z,middleDepth);assert.deepEqual([middlePose[chain.upper+'Len'],middlePose[chain.lower+'Len']],[C.base[chain.upper+'Len'],C.base[chain.lower+'Len']]);C.validatePose(middlePose);
 }
});
test('嵌套分组、完整姿势、继承显隐、循环拒绝和删除引用清理',()=>{
 const original=C.defaultLibrary();let lib=C.applyOperations(original,[{type:'group.create',id:'g1',name:'战斗'},{type:'group.create',id:'g2',parentId:'g1',name:'拳法'},{type:'pose.save',id:'p1',parentId:'g2',name:'起手',snapshot:C.snapshot({...C.base,yaw:-90,ruLen:120},{...C.defaultVisibility(),ll:false})},{type:'draft.update',patch:{sourceId:'p1',parentId:'g2'}}]);
 assert.equal(original.nodes.length,0);assert.equal(C.pathName(lib,'p1'),'战斗 / 拳法 / 起手');assert.equal(lib.nodes[2].snapshot.pose.ruLen,120);assert.equal(lib.nodes[2].snapshot.visibility.ll,false);
 lib=C.applyOperations(lib,[{type:'node.visibility',id:'g1',visible:false}]);assert.equal(C.effectiveVisible(lib,'p1'),false);assert.equal(lib.nodes[2].visible,true);
 lib=C.applyOperations(lib,[{type:'library.visibility',visible:true}]);assert.ok(lib.nodes.every(n=>C.effectiveVisible(lib,n.id)));
 assert.throws(()=>C.applyOperations(lib,[{type:'node.move',id:'g1',parentId:'g2'}]),/循环/);assert.throws(()=>C.applyOperations(lib,[{type:'group.create',id:'g1',name:'重复'}]),/重复/);
 lib=C.applyOperations(lib,[{type:'node.delete',id:'g1'}]);assert.equal(lib.nodes.length,0);assert.equal(lib.draft.sourceId,null);assert.equal(lib.draft.parentId,null);
});
test('删除姿势丢弃对应草稿，保留其他姿势和独立草稿',()=>{
 const first=C.snapshot({...C.base,ru:72}),second=C.snapshot({...C.base,ru:48});
 const seeded=C.applyOperations(C.defaultLibrary(),[
  {type:'group.create',id:'group_a',name:'动作'},
  {type:'pose.save',id:'pose_a',parentId:'group_a',name:'起手',snapshot:first},
  {type:'pose.save',id:'pose_b',name:'待机',snapshot:second},
  {type:'draft.update',patch:{...C.copy(first),name:'起手',parentId:'group_a',sourceId:'pose_a'}}
 ]);
 const edited=C.copy(seeded);edited.draft.pose.ru=95;
 const removedCurrent=C.applyOperations(edited,[{type:'node.delete',id:'pose_a'}]);
 assert.deepEqual(removedCurrent.nodes.map(node=>node.id),['group_a','pose_b']);
 assert.deepEqual(removedCurrent.draft,{...C.copy(second),name:'待机',parentId:null,sourceId:'pose_b'});
 const afterSave=C.applyOperations(removedCurrent,[{type:'pose.save',id:removedCurrent.draft.sourceId,name:removedCurrent.draft.name,parentId:null,snapshot:C.snapshot(removedCurrent.draft.pose,removedCurrent.draft.visibility,removedCurrent.draft.attachments)}]);
 assert.ok(!afterSave.nodes.some(node=>node.id==='pose_a'),'保存替代姿势不会恢复已删除姿势');

 const removedGroup=C.applyOperations(edited,[{type:'node.delete',id:'group_a'}]);
 assert.deepEqual(removedGroup.nodes.map(node=>node.id),['pose_b']);
 assert.equal(removedGroup.draft.sourceId,'pose_b');
 assert.deepEqual(removedGroup.draft.pose,second.pose);

 const removedOther=C.applyOperations(edited,[{type:'node.delete',id:'pose_b'}]);
 assert.deepEqual(removedOther.draft,edited.draft,'删除非当前姿势不丢弃当前未保存草稿');
 assert.ok(!removedOther.nodes.some(node=>node.id==='pose_b'));

 const onlyCurrent=C.applyOperations(C.defaultLibrary(),[
  {type:'pose.save',id:'pose_only',name:'唯一姿势',snapshot:first},
  {type:'draft.update',patch:{...C.copy(first),name:'唯一姿势',parentId:null,sourceId:'pose_only'}}
 ]);
 const removedLast=C.applyOperations(onlyCurrent,[{type:'node.delete',id:'pose_only'}]);
 assert.deepEqual(removedLast.nodes,[]);
 assert.deepEqual(removedLast.draft,C.defaultLibrary().draft,'删除最后一条姿势后进入干净空白草稿');
});
test('删除当前姿势后重新载入保持删除，撤销才恢复',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-delete-'));
 t.after(()=>fs.rm(dir,{recursive:true,force:true}));
 const store=new Paperdoll2Storage(dir),pose=C.snapshot({...C.base,rl:48});
 const created=await store.execute({requestId:'create-pose-for-delete',expectedRevision:0,operations:[
  {type:'pose.save',id:'pose_delete',name:'待删姿势',snapshot:pose},
  {type:'draft.update',patch:{...C.copy(pose),name:'待删姿势',parentId:null,sourceId:'pose_delete'}}
 ]});
 const deleted=await store.execute({requestId:'delete-current-pose',expectedRevision:created.revision,operations:[{type:'node.delete',id:'pose_delete'}]});
 const reopened=await new Paperdoll2Storage(dir).load();
 assert.equal(reopened.library.nodes.length,0);
 assert.deepEqual(reopened.library.draft,C.defaultLibrary().draft);
 const undone=await store.execute({requestId:'undo-delete-current-pose',expectedRevision:deleted.revision,undoToken:deleted.undoToken});
 assert.equal(undone.library.nodes[0].id,'pose_delete');
 assert.equal(undone.library.draft.sourceId,'pose_delete');
});
test('插值保留长度显隐，异常数据与批量失败不会污染原库',()=>{
 const lib=C.defaultLibrary();lib.timeline.frames.push({t:1500,...C.snapshot({...C.base,yaw:90,rlLen:100})});const mid=C.frameAt(lib.timeline,750);near(mid.pose.yaw,45);near(mid.pose.rlLen,(C.base.rlLen+100)/2);
 assert.throws(()=>C.applyOperations(lib,[{type:'group.create',id:'ok',name:'有效'},{type:'node.move',id:'ok',parentId:'missing'}]),/引用/);assert.equal(lib.nodes.length,0);
 for(const patch of [{yaw:Infinity},{llLen:0},{yaw:181}])assert.throws(()=>C.validatePose({...C.base,...patch}));const bad=C.copy(lib);bad.timeline.frames[1].t=0;assert.throws(()=>C.validateLibrary(bad),/时间/);
});
test('2.0 时间轴使用归一化关键帧并连续插值，保留旧毫秒数据迁移',()=>{
 const timeline=C.defaultTimeline();timeline.frames.push({u:10000,...C.snapshot({...C.base,ru:40,rl:-80})});
 const middle=C.frameAtProgress(timeline,5000);assert.equal(middle.from.u,0);assert.equal(middle.to.u,10000);assert.ok(middle.pose.ru<140&&middle.pose.ru>40);assert.equal(middle.visibility.head,true);
 assert.equal(timeline.frames[0].poseId,null);assert.deepEqual(timeline.frames[0].position,{progress:0,lateral:0,vertical:0});
 const legacy={name:'旧动作',duration:1000,frames:[{t:0,...C.snapshot({...C.base,ru:140})},{t:500,...C.snapshot({...C.base,ru:80})},{t:1000,...C.snapshot({...C.base,ru:40})}]};const upgraded=C.upgradeTimeline(legacy);assert.deepEqual(upgraded.frames.map(frame=>frame.u),[0,5000,10000]);assert.equal(C.frameAt(legacy,500).pose.ru,80);
 assert.equal(C.easingProgress(0,{type:'linear'}),0);assert.equal(C.easingProgress(1,{type:'hold'}),1);assert.equal(C.easingProgress(.5,{type:'hold'}),0);
});
test('时间轴动作列表独立保存并把旧时间轴迁移为当前动作',()=>{
 const lib=C.defaultLibrary();assert.equal(lib.activeTimelineId,'timeline_default');assert.equal(lib.timelineActions.length,1);assert.equal(lib.timelineActions[0].timeline.name,'新动作');
 const legacy=C.copy(lib);delete legacy.activeTimelineId;delete legacy.timelineActions;legacy.timeline.name='旧动作';const upgraded=C.upgradeLibrary(legacy);assert.equal(upgraded.timelineActions.length,1);assert.equal(upgraded.activeTimelineId,'timeline_default');assert.equal(upgraded.timelineActions[0].name,'旧动作');assert.deepEqual(upgraded.timelineActions[0].timeline,upgraded.timeline);
 upgraded.timelineActions.unshift({id:'timeline_new',name:'新动作 2',category:'active',timeline:C.defaultTimeline()});upgraded.activeTimelineId='timeline_new';C.validateLibrary(upgraded);const replaced=C.applyOperations(lib,[{type:'library.replace',library:upgraded}]);assert.equal(replaced.timelineActions[0].id,'timeline_new');assert.equal(replaced.activeTimelineId,'timeline_new');
});
test('时间轴播放和运行时以最后关键帧结束，预览时长只保留编辑空间',()=>{
 const timeline=C.defaultTimeline();timeline.duration=2000;timeline.frames.push({u:4000,...C.snapshot({...C.base,ru:40}),poseId:'end'});
 assert.equal(C.lastKeyframeU(timeline),4000);near(C.lastKeyframeProgress(timeline),.4);near(C.lastKeyframeTime(timeline),800);near(C.lastKeyframeTime(timeline,1000),400);
 const before=C.evaluateTimeline(timeline,700,{actorAnchor:{x:0,y:0},targetAnchor:{x:100,y:0},bodyHeight:100});assert.equal(before.ended,false);assert.equal(before.u,3500);
 const after=C.evaluateTimeline(timeline,1900,{actorAnchor:{x:0,y:0},targetAnchor:{x:100,y:0},bodyHeight:100});assert.equal(after.ended,true);assert.equal(after.u,4000);assert.equal(after.endU,4000);near(after.endTime,800);assert.equal(after.poseId,'end');
 timeline.markers=[{id:'reachable',name:'可到达',kind:'impact',u:4000},{id:'padding',name:'编辑区',kind:'effect',u:9000}];assert.deepEqual(C.markersBetween(timeline,0,10000).map(marker=>marker.id),['reachable']);
});
test('关键帧姿势引用与位置点独立保存并连续插值',()=>{
 const timeline=C.defaultTimeline();timeline.frames[0].poseId='idle';timeline.frames[0].position={progress:0,lateral:0,vertical:0};timeline.frames.push({u:10000,...C.snapshot({...C.base,ru:40}),poseId:'strike',position:{progress:1,lateral:.2,vertical:-.1}});
 C.validateTimeline(timeline);const middle=C.frameAtProgress(timeline,5000);assert.equal(middle.poseId,null);near(middle.position.progress,.5);near(middle.position.lateral,.1);near(middle.position.vertical,-.05);
 const bad=C.copy(timeline);bad.frames[0].poseId='bad id';assert.throws(()=>C.validateTimeline(bad),/姿势引用/);const badPosition=C.copy(timeline);badPosition.frames[0].position.progress=11;assert.throws(()=>C.validateTimeline(badPosition),/位置点/);
});
test('旧关键帧的有效姿势编号直接跟随姿势库，悬空编号保留快照并清空引用',()=>{
 const source=C.snapshot({...C.base,ru:21}),weapon=C.normalizeAttachment({id:'action_sword',assetId:'sword'});
 const lib=C.applyOperations(C.defaultLibrary(),[{type:'pose.save',id:'pose_a',name:'起手',snapshot:source}]);
 lib.timeline.frames=[
  {u:0,...C.snapshot(source.pose,source.visibility,[weapon]),poseId:'pose_a',position:{progress:.2,lateral:.1,vertical:0},transition:C.normalizeTransition()},
  {u:5000,...C.snapshot({...source.pose,ru:55},source.visibility,[weapon]),poseId:'pose_a',poseLink:false,position:{progress:.5,lateral:0,vertical:0},transition:C.normalizeTransition()},
  {u:10000,...C.snapshot({...source.pose,ru:83},source.visibility),poseId:'deleted_pose',position:{progress:1,lateral:0,vertical:0},transition:C.normalizeTransition()}
 ];
 lib.timelineActions[0].timeline=C.copy(lib.timeline);
 const before=C.copy(lib),migrated=C.upgradeLibrary(lib);
 assert.deepEqual(lib,before,'迁移不修改传入的旧库');
 for(const timeline of [migrated.timeline,migrated.timelineActions[0].timeline]){
  assert.deepEqual(timeline.frames.map(frame=>frame.poseId),['pose_a','pose_a',null]);
  assert.ok(timeline.frames.every(frame=>!Object.hasOwn(frame,'poseLink')),'旧关联开关字段被移除');
  assert.deepEqual(timeline.frames.slice(0,2).map(frame=>frame.pose.ru),[21,21]);
  assert.equal(timeline.frames[2].pose.ru,83,'已删除源姿势的帧保持原骨骼');
  assert.deepEqual(timeline.frames[0].attachments,[],'引用帧武器与无武器的源姿势一致');
  assert.deepEqual(timeline.frames[1].attachments,[],'旧动作的武器快照也随源姿势清除');
  assert.equal(timeline.frames[1].position.progress,.5);
 }
 assert.deepEqual(C.upgradeLibrary(migrated),migrated,'重复读取不改变引用结果');
 const invalid=C.copy(lib);invalid.timeline.frames[0].poseId='bad id';
 assert.throws(()=>C.validateLibrary(C.upgradeLibrary(invalid)),/姿势引用/,'非法编号仍须被校验拒绝');
});
test('旧库未保存工作动作的独立骨骼帧保留草稿，已存动作仍跟随姿势库',()=>{
 const source=C.snapshot({...C.base,ru:21}),lib=C.applyOperations(C.defaultLibrary(),[{type:'pose.save',id:'pose_a',name:'起手',snapshot:source}]);
 const saved={u:0,...C.snapshot(source.pose),poseId:'pose_a',poseLink:true,position:{progress:.1,lateral:0,vertical:0},transition:C.normalizeTransition()};
 lib.timelineActions[0].timeline.frames=[C.copy(saved)];
 lib.timeline=C.copy(lib.timelineActions[0].timeline);
 lib.timeline.frames[0].pose.ru=55;
 lib.timeline.frames[0].poseLink=false;
 lib.timeline.frames[0].position.progress=.4;
 const before=C.copy(lib),upgraded=C.upgradeLibrary(lib);
 assert.deepEqual(lib,before,'升级不修改原有草稿');
 assert.equal(upgraded.timeline.frames[0].poseId,null,'独立工作帧清除旧姿势编号');
 assert.equal(upgraded.timeline.frames[0].pose.ru,55,'未保存的骨骼调整保留');
 assert.equal(upgraded.timeline.frames[0].position.progress,.4,'未保存的位置调整保留');
 assert.equal(upgraded.timelineActions[0].timeline.frames[0].poseId,'pose_a');
 assert.equal(upgraded.timelineActions[0].timeline.frames[0].pose.ru,21,'已存动作仍采用当前源姿势');
 assert.equal(upgraded.timelineActions[0].timeline.frames[0].position.progress,.1);
 assert.ok(!Object.hasOwn(upgraded.timeline.frames[0],'poseLink'));
 assert.deepEqual(C.upgradeLibrary(upgraded),upgraded,'重复读取不改变工作与已存差异');
});
test('旧工作动作已选择跟随姿势时不会误清除引用',()=>{
 const source=C.snapshot({...C.base,ru:72}),lib=C.applyOperations(C.defaultLibrary(),[{type:'pose.save',id:'pose_a',name:'起手',snapshot:source}]);
 const saved={u:0,...C.snapshot({...source.pose,ru:21}),poseId:'pose_a',poseLink:false,position:{progress:.1,lateral:0,vertical:0},transition:C.normalizeTransition()};
 lib.timelineActions[0].timeline.frames=[saved];
 lib.timeline=C.copy(lib.timelineActions[0].timeline);
 lib.timeline.frames[0].pose=C.copy(source.pose);
 lib.timeline.frames[0].poseLink=true;
 const upgraded=C.upgradeLibrary(lib);
 assert.equal(upgraded.timeline.frames[0].poseId,'pose_a');
 assert.equal(upgraded.timeline.frames[0].pose.ru,72);
 assert.equal(upgraded.timelineActions[0].timeline.frames[0].poseId,'pose_a');
 assert.equal(upgraded.timelineActions[0].timeline.frames[0].pose.ru,72);
 assert.deepEqual(C.upgradeLibrary(upgraded),upgraded);
});
test('保存姿势同步全部引用帧的骨骼与附件到工作时间轴和已存动作，保留独立帧和动作编排',()=>{
 const weapon=C.normalizeAttachment({id:'action_sword',assetId:'sword'}),effect=C.normalizeAttachment({id:'action_flash',assetId:'flash',kind:'effect'});
 const original=C.snapshot({...C.base,ru:21}),updated=C.snapshot({...C.base,ru:72},{...C.defaultVisibility(),ll:false},[effect]);
 let lib=C.applyOperations(C.defaultLibrary(),[{type:'pose.save',id:'pose_a',name:'起手',snapshot:original}]);
 lib.timeline.frames=[
  {u:0,...C.snapshot(original.pose,original.visibility,[weapon,effect]),poseId:'pose_a',position:{progress:.2,lateral:.1,vertical:-.1},transition:{type:'peak',peak:.3,strength:.8}},
  {u:5000,...C.snapshot({...original.pose,ru:44},original.visibility,[weapon]),poseId:'pose_a',poseLink:false,position:{progress:.6,lateral:0,vertical:0},transition:C.normalizeTransition()},
  {u:10000,...C.snapshot({...original.pose,ru:86},original.visibility,[effect]),poseId:null,position:{progress:1,lateral:0,vertical:0},transition:C.normalizeTransition()}
 ];
 lib.timelineActions[0].timeline=C.copy(lib.timeline);
 const before=C.copy(lib),after=C.applyOperations(lib,[{type:'pose.save',id:'pose_a',name:'新起手',snapshot:updated}]);
 assert.deepEqual(lib,before,'保存操作不修改传入库');
 for(const timeline of [after.timeline,after.timelineActions[0].timeline]){
  const [first,second,independent]=timeline.frames;
  for(const frame of [first,second]){assert.deepEqual(frame.pose,updated.pose);assert.deepEqual(frame.visibility,updated.visibility);}
  assert.deepEqual(first.attachments,[effect]);assert.deepEqual(second.attachments,[effect]);
  assert.deepEqual(first.position,before.timeline.frames[0].position);
  assert.deepEqual(first.transition,before.timeline.frames[0].transition);
  assert.equal(second.position.progress,.6);
  assert.equal(independent.pose.ru,86);assert.deepEqual(independent.attachments,[effect]);
  assert.ok(timeline.frames.every(frame=>!Object.hasOwn(frame,'poseLink')));
  assert.equal(C.frameAtProgress(timeline,0).pose.ru,72,'预览采样立即使用新骨骼');
 }
 assert.equal(after.nodes[0].name,'新起手');
 const deleted=C.applyOperations(after,[{type:'node.delete',id:'pose_a'}]);
 for(const timeline of [deleted.timeline,deleted.timelineActions[0].timeline]){
  assert.deepEqual(timeline.frames.map(frame=>frame.poseId),[null,null,null]);
  assert.equal(timeline.frames[0].pose.ru,72,'删除源姿势后保留最后的动作快照');
  assert.deepEqual(timeline.frames[0].attachments,[effect]);
 }
});
test('引用姿势的武器与特效由源姿势实时决定，独立帧保持原样',()=>{
 const weapon=C.normalizeAttachment({id:'sword',assetId:'sword_svg'}),staleWeapon=C.normalizeAttachment({...weapon,transform:{x:-58,y:-6,rotation:217,scaleX:.25,scaleY:.25}}),movedWeapon=C.normalizeAttachment({...weapon,transform:{x:21,y:-82,rotation:-8,scaleX:.26,scaleY:.25},zIndex:4}),oldEffect=C.normalizeAttachment({id:'old',assetId:'old_svg',kind:'effect'}),newEffect=C.normalizeAttachment({id:'new',assetId:'new_svg',kind:'effect'});
 let lib=C.applyOperations(C.defaultLibrary(),[
  {type:'pose.save',id:'hit',name:'受击',snapshot:C.snapshot({...C.base,ru:20},C.defaultVisibility(),[weapon,oldEffect])},
  {type:'pose.save',id:'idle',name:'待机',snapshot:C.snapshot({...C.base,ru:40},C.defaultVisibility(),[weapon])}
 ]);
 lib.timeline.frames=[
  {u:0,...C.snapshot(C.base,C.defaultVisibility(),[staleWeapon]),poseId:'hit',transition:C.normalizeTransition()},
  {u:5000,...C.snapshot(C.base,C.defaultVisibility(),[staleWeapon,oldEffect]),poseId:'idle',transition:C.normalizeTransition()},
  {u:10000,...C.snapshot(C.base,C.defaultVisibility(),[oldEffect]),poseId:null,transition:C.normalizeTransition()}
 ];
 lib.timelineActions[0].timeline=C.copy(lib.timeline);
 const migrated=C.upgradeLibrary(lib);
 for(const timeline of [migrated.timeline,migrated.timelineActions[0].timeline]){
  assert.deepEqual(timeline.frames[0].attachments,[weapon,oldEffect],'旧引用帧的武器位置与特效都以源姿势为准');
  assert.deepEqual(timeline.frames[1].attachments,[weapon],'旧动作末帧武器位置与特效也以源姿势为准');
  assert.deepEqual(timeline.frames[2].attachments,[oldEffect],'独立帧保留自己的特效');
 }
 const after=C.applyOperations(migrated,[{type:'pose.save',id:'hit',name:'受击',snapshot:C.snapshot({...C.base,ru:30},C.defaultVisibility(),[movedWeapon,newEffect])}]);
 for(const timeline of [after.timeline,after.timelineActions[0].timeline]){
  assert.deepEqual(timeline.frames[0].attachments,[movedWeapon,newEffect],'源姿势武器的移动、旋转、缩放和层级立即同步');
  assert.deepEqual(timeline.frames[1].attachments,[weapon]);
  assert.deepEqual(timeline.frames[2].attachments,[oldEffect]);
 }
 const movedEffect=C.normalizeAttachment({...newEffect,opacity:.4,transform:{x:24,y:18,rotation:35,scaleX:1.2,scaleY:.8}});
 const moved=C.applyOperations(after,[{type:'pose.save',id:'hit',name:'受击',snapshot:C.snapshot({...C.base,ru:30},C.defaultVisibility(),[movedWeapon,movedEffect])}]);
 for(const timeline of [moved.timeline,moved.timelineActions[0].timeline])assert.deepEqual(timeline.frames[0].attachments,[movedWeapon,movedEffect],'源特效位置与透明度更新到所有引用帧');
 const tampered=C.copy(moved);tampered.timeline.frames[0].attachments=[staleWeapon];tampered.timelineActions[0].timeline.frames[0].attachments=[staleWeapon];
 const replaced=C.applyOperations(moved,[{type:'library.replace',library:tampered}]);
 for(const timeline of [replaced.timeline,replaced.timelineActions[0].timeline])assert.deepEqual(timeline.frames[0].attachments,[movedWeapon,movedEffect],'库替换也不能覆盖引用帧的源姿势武器');
 const editedTimeline=C.copy(moved.timeline);editedTimeline.frames[0].attachments=[staleWeapon];
 const updatedTimeline=C.applyOperations(moved,[{type:'timeline.update',timeline:editedTimeline}]);
 assert.deepEqual(updatedTimeline.timeline.frames[0].attachments,[movedWeapon,movedEffect],'单独提交时间轴也不能改引用帧武器');
 const deleted=C.applyOperations(moved,[{type:'node.delete',id:'hit'}]);
 for(const timeline of [deleted.timeline,deleted.timelineActions[0].timeline]){
  assert.equal(timeline.frames[0].poseId,null);
  assert.deepEqual(timeline.frames[0].attachments,[movedWeapon,movedEffect],'源姿势删除后保留最新的武器和特效快照');
 }
 assert.deepEqual(C.upgradeLibrary(moved),moved,'已同步的特效重复读取不漂移');
});
test('时间轴速度峰值、根部位移和标记都按运行时上下文计算',()=>{
 const timeline=C.defaultTimeline();timeline.frames.push({u:10000,...C.snapshot({...C.base,ru:40}),transition:{type:'peak',peak:.2,strength:1}});timeline.rootMotion={mode:'target_relative',basis:'body_height',points:[{u:0,progress:0,lateral:0,vertical:0,transition:C.normalizeTransition()},{u:10000,progress:1,lateral:.1,vertical:-.05,transition:C.normalizeTransition()}]};timeline.markers=[{id:'impact',name:'命中',kind:'impact',u:6500,socket:'rl_end',payload:{}}];C.validateTimeline(timeline);
 assert.ok(C.easingProgress(.1,{type:'peak',peak:.2,strength:1})>C.easingProgress(.1,{type:'peak',peak:.8,strength:1}));
 const result=C.evaluateTimeline(timeline,900,{actorAnchor:{x:10,y:20},targetAnchor:{x:110,y:20},bodyHeight:100});assert.ok(result.rootMotion.progress>.5);assert.ok(result.rootPosition.x>60&&result.rootPosition.x<110);assert.ok(Number.isFinite(result.rootPosition.y)&&result.rootPosition.y!==20);assert.equal(result.markers.length,0);assert.deepEqual(C.markersBetween(timeline,5000,7000).map(marker=>marker.id),['impact']);
 const padded=C.defaultTimeline();padded.frames.push({u:4000,...C.snapshot({...C.base,ru:40})});padded.rootMotion={mode:'target_relative',basis:'body_height',points:[{u:0,progress:0,lateral:0,vertical:0,transition:C.normalizeTransition()},{u:9000,progress:1,lateral:0,vertical:0,transition:C.normalizeTransition()}]};assert.equal(C.rootMotionAt(padded,10000).u,4000);assert.ok(C.rootMotionAt(padded,10000).progress<1);
 assert.deepEqual(C.evaluateTimeline(timeline,1000,{actorAnchor:{x:10,y:20},targetAnchor:{x:110,y:20},bodyHeight:100},5000).markers.map(marker=>marker.id),['impact']);
});
test('规范化采样器复用单一时间轴对象并保持旧采样 API 结果一致',()=>{
 const timeline=C.defaultTimeline();timeline.duration=2400;timeline.frames.push({u:4200,...C.snapshot({...C.base,ru:40}),poseId:'end'});timeline.rootMotion={mode:'target_relative',basis:'body_height',points:[{u:0,progress:0,lateral:0,vertical:0,transition:C.normalizeTransition()},{u:4200,progress:.7,lateral:.1,vertical:-.02,transition:C.normalizeTransition()}]};timeline.markers=[{id:'impact',name:'命中',kind:'impact',u:3000,payload:{}}];
 const sampler=C.createTimelineSampler(timeline),normalized=sampler.timeline;
 assert.equal(normalized,C.normalizeTimeline(normalized));
 assert.equal(sampler.timeline,normalized);
 for(const time of [0,420,1008,2400]){
   assert.deepEqual(sampler.frameAt(time),C.frameAt(timeline,time));
   assert.deepEqual(sampler.rootMotionAt(C.normalizedTime(timeline,time)),C.rootMotionAt(timeline,C.normalizedTime(timeline,time)));
 }
 assert.deepEqual(sampler.frameAtProgress(4200),C.frameAtProgress(timeline,4200));
 assert.deepEqual(sampler.sampleFrameAtProgress(4200),C.frameAtProgress(timeline,4200));
 const evaluated=sampler.evaluateTimeline(720,{actorAnchor:{x:0,y:0},targetAnchor:{x:100,y:0},bodyHeight:100});
 assert.deepEqual(evaluated,C.evaluateTimeline(timeline,720,{actorAnchor:{x:0,y:0},targetAnchor:{x:100,y:0},bodyHeight:100}));
 const sampleContext={actorAnchor:{x:0,y:0},targetAnchor:{x:100,y:0},bodyHeight:100};
 assert.deepEqual(sampler.sample(720,sampleContext),evaluated);
 assert.deepEqual(sampler.sampleOnce(720,sampleContext),evaluated);
 assert.equal(sampler.lastSample.u,evaluated.u);
 assert.deepEqual(sampler.markersBetween(0,4000).map(marker=>marker.id),['impact']);
 assert.equal(sampler.lastKeyframeU(),4200);assert.equal(sampler.lastKeyframeTime(),1008);
 assert.equal(JSON.stringify(normalized).includes('paperdoll2NormalizedTimeline'),false);
 const replacement=C.defaultTimeline();replacement.frames.push({u:9000,...C.snapshot({...C.base,ru:20})});sampler.refresh(replacement);
 assert.deepEqual(sampler.timeline,C.normalizeTimeline(replacement));assert.equal(sampler.lastU,null);assert.equal(sampler.lastSample,null);
 assert.equal(sampler.frameAtProgress(9000).pose.ru,20);
});
test('时间轴位置参考点使用编辑器坐标保存，并与关键帧数据分离',()=>{
 const timeline=C.defaultTimeline();assert.equal(timeline.previewContext.anchors.actor.x,.12);assert.equal(timeline.previewContext.anchors.target.x,.88);assert.equal(timeline.previewContext.anchors.actor.locked,true);assert.equal(timeline.previewContext.anchors.target.locked,true);
 const migrated=C.upgradeTimeline({name:'旧动作',duration:1000,frames:[{t:0,...C.snapshot()}]});assert.equal(migrated.previewContext.presetId,'duel_melee');assert.equal(migrated.previewContext.anchors.actor.label,'我方 A');
 migrated.previewContext.anchors.actor.x=.4;migrated.previewContext.anchors.target.x=.8;const fixed=C.normalizePreviewContext(migrated.previewContext);assert.equal(fixed.anchors.actor.x,.12);assert.equal(fixed.anchors.target.x,.88);assert.equal(fixed.anchors.actor.locked,true);assert.equal(fixed.anchors.target.locked,true);C.validateTimeline(migrated);assert.equal(migrated.frames[0].u,0);assert.notEqual(migrated.previewContext.anchors.actor.x,migrated.frames[0].pose.x);
 const fixedContext=C.normalizePreviewContext({anchors:{actor:{x:-1,y:9},target:{x:2,y:-2}},guides:{grid:true,previousKeyframe:true}});assert.equal(fixedContext.anchors.actor.x,.12);assert.equal(fixedContext.anchors.target.x,.88);assert.equal(fixedContext.anchors.actor.y,.82);assert.equal(fixedContext.anchors.target.y,.82);assert.equal(fixedContext.guides.grid,true);assert.equal(fixedContext.guides.previousKeyframe,true);
});
test('参考动作预览设置兼容旧动作，并随动作保存而保留稳定引用',async t=>{
 const legacy=C.copy(C.defaultTimeline());delete legacy.previewContext.referenceActionId;delete legacy.previewContext.guides.referenceAction;
 const upgraded=C.upgradeTimeline(legacy);assert.equal(upgraded.previewContext.referenceActionId,null);assert.equal(upgraded.previewContext.guides.referenceAction,false);
 assert.equal(C.normalizePreviewContext({referenceActionId:'bad id',guides:{referenceAction:true}}).referenceActionId,null);
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-reference-action-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));
 const storage=new Paperdoll2Storage(dir),lib=C.defaultLibrary(),reference=C.defaultTimeline();reference.name='参考挥剑';
 lib.timelineActions.push({id:'reference_swing',name:reference.name,category:'active',timeline:reference});
 lib.timeline.previewContext=C.normalizePreviewContext({...lib.timeline.previewContext,referenceActionId:'reference_swing',guides:{...lib.timeline.previewContext.guides,referenceAction:true}});
 lib.timelineActions[0].timeline=C.copy(lib.timeline);C.validateLibrary(lib);
 const saved=await storage.execute({requestId:'save_reference_action_preview',expectedRevision:0,operations:[{type:'library.replace',library:lib}]});
 const reopened=(await new Paperdoll2Storage(dir).load()).library;
 assert.equal(saved.revision,1);assert.deepEqual(reopened.timeline.previewContext,lib.timeline.previewContext);
 assert.equal(reopened.timelineActions[0].timeline.previewContext.referenceActionId,'reference_swing');
 assert.equal(reopened.timelineActions[0].timeline.previewContext.guides.referenceAction,true);
 reopened.timelineActions.pop();C.validateLibrary(reopened);
});
test('时间轴拒绝重复关键帧、重复标记和越界根部位移',()=>{
 const timeline=C.defaultTimeline();timeline.frames.push({u:0,...C.snapshot()});assert.throws(()=>C.validateTimeline(timeline),/关键帧/);
 const marked=C.defaultTimeline();marked.markers=[{id:'same',name:'一',kind:'phase',u:100,payload:{}},{id:'same',name:'二',kind:'phase',u:200,payload:{}}];assert.throws(()=>C.validateTimeline(marked),/标记/);
 const motion=C.defaultTimeline();motion.rootMotion.points=[{u:0,progress:0,lateral:0,vertical:0},{u:10001,progress:0,lateral:0,vertical:0}];assert.throws(()=>C.validateTimeline(motion),/位移/);
});
test('保存重开、预演、幂等、冲突、撤销和磁盘校验共享事务',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));const storage=new Paperdoll2Storage(dir);
 const body={requestId:'create',expectedRevision:0,operations:[{type:'group.create',id:'g',name:'动作'}]};const preview=await storage.execute({...body,dryRun:true});assert.equal(preview.revision,0);assert.equal((await storage.load()).library.nodes.length,0);
 const saved=await storage.execute(body);assert.equal(saved.revision,1);assert.equal((await new Paperdoll2Storage(dir).load()).library.nodes[0].name,'动作');assert.equal((await storage.execute(body)).idempotent,true);
 await assert.rejects(()=>storage.execute({...body,operations:[{type:'node.delete',id:'g'}]}),/不同操作/);await assert.rejects(()=>storage.execute({...body,requestId:'stale'}),/已被更新/);
 const restored=await storage.execute({requestId:'undo',expectedRevision:1,undoToken:saved.undoToken});assert.equal(restored.revision,2);assert.equal(restored.library.nodes.length,0);
 const disk=JSON.parse(await fs.readFile(storage.target,'utf8'));assert.equal(disk.audit.length,2);assert.equal(disk.audit[0].types[0],'group.create');await fs.writeFile(storage.target,'{broken');await assert.rejects(()=>storage.load(),/原文件已保留/);
});
test('storage.load 将旧比例一次性落盘，保存原文件副本并更新版本',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-proportion-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));
 const storage=new Paperdoll2Storage(dir),old=C.defaultLibrary();delete old.proportionVersion;
 old.draft.pose=legacyPose({x:17,y:34});old.timeline.frames[0].pose=legacyPose({y:56});old.timelineActions[0].timeline.frames[0].pose=legacyPose({y:-17});
 old.editor.groundMode='locked';old.editor.groundY=legacyFootBottom(old.draft.pose,old.draft.visibility);
 const raw=JSON.stringify({schemaVersion:1,revision:8,library:old,requests:[],audit:[]});await fs.writeFile(storage.target,raw);
 const loaded=await storage.load();assert.equal(loaded.revision,9);assert.equal(loaded.library.proportionVersion,2);
 near(loaded.library.editor.groundY,old.editor.groundY);near(C.footBottom(loaded.library.draft.pose),legacyFootBottom(old.draft.pose));
 const diskText=await fs.readFile(storage.target,'utf8'),disk=JSON.parse(diskText);assert.equal(disk.revision,9);assert.equal(disk.library.proportionVersion,2);assert.equal(disk.audit.at(-1).source,'migration');
 const files=await fs.readdir(storage.historyDirectory),backups=files.filter(name=>name.startsWith('proportion-v1-'));assert.equal(backups.length,1);assert.equal(await fs.readFile(path.join(storage.historyDirectory,backups[0]),'utf8'),raw);
 const reopened=await new Paperdoll2Storage(dir).load();assert.equal(reopened.revision,9);assert.deepEqual(reopened.library,loaded.library);assert.equal(await fs.readFile(storage.target,'utf8'),diskText);assert.deepEqual(await fs.readdir(storage.historyDirectory),files);
});
test('storage.load 将旧攻击点持久转换为近战并保留动作绑定编号',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-attack-type-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));
 const storage=new Paperdoll2Storage(dir),old=C.defaultLibrary();
 old.timeline.frames.push({...C.copy(old.timeline.frames[0]),id:'frame_1',u:5000});
 old.timeline.markers=[
  {id:'legacy_point',name:'攻击点',kind:'impact',u:5000,frameId:'frame_1',payload:{pointOnly:true,point:{space:'actor_local',x:.3,y:-.5}}},
  {id:'legacy_marker',name:'普通时间标记',kind:'impact',u:3000,payload:{}}
 ];
 old.timelineActions[0].timeline=C.copy(old.timeline);
 const original=JSON.stringify({schemaVersion:1,revision:8,library:old,requests:[],audit:[]});await fs.writeFile(storage.target,original);
 const loaded=await storage.load(),disk=JSON.parse(await fs.readFile(storage.target,'utf8'));
 assert.equal(loaded.revision,9);assert.equal(disk.audit.at(-1).source,'migration');
 for(const timeline of [disk.library.timeline,disk.library.timelineActions[0].timeline]){
  const point=timeline.markers.find(marker=>marker.id==='legacy_point');
  assert.equal(point.frameId,'frame_1');assert.equal(point.payload.attackType,'melee');assert.equal(point.payload.hitRegion,'torso');
  assert.deepEqual(point.payload.point,{space:'actor_local',x:.3,y:-.5});
  assert.equal(timeline.markers.find(marker=>marker.id==='legacy_marker').payload.attackType,undefined);
 }
 const backups=(await fs.readdir(storage.historyDirectory)).filter(name=>name.startsWith('attack-points-regions-v1-'));
 assert.equal(backups.length,1);assert.equal(await fs.readFile(path.join(storage.historyDirectory,backups[0]),'utf8'),original);
 assert.equal((await new Paperdoll2Storage(dir).load()).revision,9);
});
test('纸娃娃系统 PRO 使用独立目录、文件名和历史目录，不触碰策划存档',async t=>{
 const root=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-isolation-'));t.after(()=>fs.rm(root,{recursive:true,force:true}));
 const planning=path.join(root,'jiuzhou-planning.json'),modern=path.join(root,'paperdoll2');
 const planningPayload=JSON.stringify({npcs:[],marks:[],routes:[]});await fs.writeFile(planning,planningPayload);
 const storage=new Paperdoll2Storage(modern);
 assert.equal(storage.target,path.join(modern,'paperdoll2-library.json'));
 assert.equal(storage.historyDirectory,path.join(modern,'history'));
 await storage.execute({requestId:'isolated',expectedRevision:0,operations:[{type:'group.create',id:'pro',name:'PRO'}]});
 assert.equal(await fs.readFile(planning,'utf8'),planningPayload);
 assert.deepEqual((await storage.load()).library.nodes.map(node=>node.id),['pro']);
 assert.equal((await fs.readdir(modern)).includes('history'),true);
});
test('并发写入仅一个预期版本成功，当日历史备份保留十份',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-race-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));const storage=new Paperdoll2Storage(dir);
 const results=await Promise.allSettled([1,2].map(i=>storage.execute({requestId:'parallel'+i,expectedRevision:0,operations:[{type:'group.create',id:'g'+i,name:'组'+i}]})));assert.equal(results.filter(r=>r.status==='fulfilled').length,1);
 for(let i=1;i<15;i++)await storage.execute({requestId:'next'+i,expectedRevision:i,operations:[{type:'library.visibility',visible:i%2===0}]});assert.equal((await fs.readdir(path.join(dir,'history'))).length,10);
});
test('打包后骨骼模块从 extraResources 加载，避免 app.asar 路径缺失',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-package-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));
 await fs.mkdir(path.join(dir,'paperdoll2'),{recursive:true});
 await fs.copyFile(path.join(__dirname,'../assets/paperdoll2/paperdoll2-core.js'),path.join(dir,'paperdoll2','paperdoll2-core.js'));
 const vm=require('node:vm'),{createRequire}=require('node:module'),source=await fs.readFile(path.join(__dirname,'../paperdoll2-storage.js'),'utf8');
 const moduleValue={exports:{}};vm.runInNewContext(source,{require:createRequire(path.join(__dirname,'../paperdoll2-storage.js')),process:{resourcesPath:dir},__dirname:'/missing-app-asar',module:moduleValue});
 const store=new moduleValue.exports.Paperdoll2Storage(path.join(dir,'data'));assert.equal((await store.load()).library.schemaVersion,1);
});
test('弧度保持关节端点和三维幅度，编辑保留原骨骼平面',()=>{
 for(const yaw of [-90,-45,0,45,90])for(const bone of C.boneKeys){const p={...C.base,yaw,[bone+'Curve']:.12},j=C.rig(p),g=C.curveGeometry(p,bone,j);
  assert.deepEqual(g.a,j[C.defs[bone].a]);assert.deepEqual(g.b,j[C.defs[bone].b]);near(Math.hypot(g.mid.x-(g.a.x+g.b.x)/2,g.mid.y-(g.a.y+g.b.y)/2,g.mid.z-(g.a.z+g.b.z)/2),p[bone+'Len']*.12);
  C.alignChainToView(p,C.chains[C.defs[bone].chain]);const aligned=C.curveGeometry(p,bone);for(const part of ['a','b','mid','control']){near(aligned[part].x,g[part].x);near(aligned[part].y,g[part].y);}
  C.setDisplayLength(p,bone,100);const longer=C.curveGeometry(p,bone);near(Math.hypot(longer.mid.x-(longer.a.x+longer.b.x)/2,longer.mid.y-(longer.a.y+longer.b.y)/2),longer.curveLength*.12);
 }
 const a={...C.base,rlCurve:-.2},b={...C.base,rlCurve:.2};near(C.interpolate(a,b,.5).rlCurve,0);assert.throws(()=>C.validatePose({...a,rlCurve:.31}),/范围/);
});
test('躯干长度和弧度影响整条躯干，零弧度仍为原直线',()=>{
 assert.equal(C.base.torsoLen,C.bodyProfile.torsoLength);assert.equal(C.base.torsoCurve,0);assert.equal(C.base.torsoCurvePlane,0);
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
 for(const yaw of [-90,-45,0,45,90]){
  const straight={...C.base,yaw,torso:-63,torsoPlane:42,torsoLen:87,torsoCurve:0},j=C.rig(straight),g=C.curveGeometry(straight,'torso',j);
  assert.deepEqual(g.a,j.hip);assert.deepEqual(g.b,j.neck);near(distance(j.hip,j.neck),87);
  for(const key of ['mid','control']){near(g[key].x,(j.hip.x+j.neck.x)/2);near(g[key].y,(j.hip.y+j.neck.y)/2);near(g[key].z,(j.hip.z+j.neck.z)/2);}
  const curved={...straight,torsoCurve:.2},curvedJoints=C.rig(curved),arc=C.curveGeometry(curved,'torso',curvedJoints);
  assert.deepEqual(curvedJoints,j,'躯干弧度不移动关节和四肢');near(distance(arc.mid,{x:(arc.a.x+arc.b.x)/2,y:(arc.a.y+arc.b.y)/2,z:(arc.a.z+arc.b.z)/2}),87*.2);
  const longer=C.rig({...curved,torsoLen:112});near(distance(longer.hip,longer.neck),112);
 }
 const pose={...C.base,torsoPlane:0,yaw:0};C.setDisplayLength(pose,'torso',100);near(C.displayLength(pose,'torso'),100);
 C.setDisplayAngle(pose,'torso',-55);near(C.displayAngle(pose,'torso'),-55);C.validatePose(pose);
 const halfway=C.interpolate({...C.base,torsoLen:69,torsoCurve:-.2},{...C.base,torsoLen:109,torsoCurve:.2},.5);
 near(halfway.torsoLen,89);near(halfway.torsoCurve,0);
 assert.throws(()=>C.validatePose({...C.base,torsoCurve:.31}),/范围/);
 assert.throws(()=>C.validatePose({...C.base,torsoLen:0}),/范围/);
});
test('躯干弧度首次在当前朝向可见，转向时按三维骨架镜像并在正面收窄',()=>{
 const middle=g=>({x:(g.a.x+g.b.x)/2,y:(g.a.y+g.b.y)/2});
 const bow=g=>Math.hypot(g.mid.x-middle(g).x,g.mid.y-middle(g).y);
 const front=C.curveGeometry({...C.base,torsoCurve:.2},'torso');assert.ok(bow(front)>10,'默认正面编辑能够看见躯干曲线');
 const old=C.defaultLibrary(),oldPose={...C.base,yaw:90};delete oldPose.torsoCurvePlane;delete oldPose.torsoCurve;delete oldPose.torsoLen;
 old.nodes.push({id:'side',type:'pose',name:'旧侧身姿势',parentId:null,visible:true,snapshot:C.snapshot(oldPose)});
 const saved=C.upgradeLibrary(old).nodes[0].snapshot.pose;assert.equal(saved.torsoCurvePlane,90);assert.equal(saved.torsoCurve,0);
 saved.torsoCurve=.2;const right=C.curveGeometry(saved,'torso'),frontTurn=C.curveGeometry({...saved,yaw:0},'torso'),left=C.curveGeometry({...saved,yaw:-90},'torso');
 assert.ok(bow(right)>10,'旧侧身姿势第一次增加弧度时可见');assert.ok(bow(frontTurn)<bow(right)*.1,'转到正面时侧向弧度收窄');
 near(left.mid.x,2*saved.x-right.mid.x);near(left.mid.y,right.mid.y);near(left.control.x,2*saved.x-right.control.x);near(left.control.y,right.control.y);
});
test('整段转身的曲线控制点和采样点严格随同一三维骨架旋转，返回原朝向无漂移',()=>{
 const pose={...C.base,x:12,y:-7,yaw:90,torso:-67,lu:147,ll:-115,ru:39,rl:78,lt:31,ls:76,rt:117,rs:33,luCurve:.3,llCurve:.11,ruCurve:-.1,rlCurve:.17,ltCurve:-.11,lsCurve:-.2,rtCurve:-.08,rsCurve:-.03,leftArmPlane:90,rightArmPlane:90,leftLegPlane:90,rightLegPlane:90,torsoPlane:90,headPlane:90};
 const original=C.copy(pose),start=Object.fromEntries(C.boneKeys.map(b=>[b,C.curveGeometry(pose,b)]));
 for(let yaw=90;yaw>=-90;yaw-=5){const p={...pose,yaw},delta=C.rad(yaw-90),c=Math.cos(delta),s=Math.sin(delta);
  for(const bone of C.boneKeys){const first=start[bone],current=C.curveGeometry(p,bone);for(const part of ['a','b','mid','control']){const a=first[part],b=current[part];near(b.x-p.x,(a.x-p.x)*c+a.z*s);near(b.y,a.y);near(b.z,a.z*c-(a.x-p.x)*s);}
   for(const t of [0,.25,.5,.75,1]){const point=g=>({x:(1-t)**2*g.a.x+2*(1-t)*t*g.control.x+t*t*g.b.x,y:(1-t)**2*g.a.y+2*(1-t)*t*g.control.y+t*t*g.b.y,z:(1-t)**2*g.a.z+2*(1-t)*t*g.control.z+t*t*g.b.z}),a=point(first),b=point(current);near(b.x-p.x,(a.x-p.x)*c+a.z*s);near(b.y,a.y);near(b.z,a.z*c-(a.x-p.x)*s);}
  }
 }
 assert.deepEqual(pose,original);
});
test('左右 90 度转向只旋转骨架，关节弯曲和骨段弧度保持镜像',()=>{
 const p={...C.base,x:17,y:8,yaw:90,luCurve:.18,llCurve:-.14,ruCurve:-.1,rlCurve:.2,ltCurve:.12,lsCurve:-.16,rtCurve:-.08,rsCurve:.11};
 const right=C.rig(p),left=C.rig({...p,yaw:-90});
 for(const id of Object.keys(right)){near(left[id].x,2*p.x-right[id].x);near(left[id].y,right[id].y);}
 for(const bone of C.boneKeys){const r=C.curveGeometry(p,bone,right),l=C.curveGeometry({...p,yaw:-90},bone,left);
   near(l.mid.x,2*p.x-r.mid.x);near(l.mid.y,r.mid.y);near(l.control.x,2*p.x-r.control.x);near(l.control.y,r.control.y);
   const d=C.defs[bone],bend=(j)=>{const u=j[d.a],v=j[d.b];return Math.hypot(v.x-u.x,v.y-u.y);};assert.ok(bend(right)>0&&bend(left)>0);
 }
});
test('自动地面取最低可见脚端外沿，抬起的长腿不影响地面',()=>{
 const p={...C.base,lt:-90,ls:0,ltLen:180,lsLen:180,rt:90,rs:0,rtLen:70,rsLen:65,y:12};
 near(C.footBottom(p),12+70+65+4.5);near(C.footBottom(p,{rs:false}),12-360+4.5);near(C.footBottom(p,{ls:false,rs:false},123),123);
 const lib=C.defaultLibrary();lib.draft.pose=p;const auto=C.groundY(lib);let locked=C.applyOperations(lib,[{type:'editor.update',patch:{groundMode:'locked',showReference:true}}]);near(locked.editor.groundY,auto);
 locked.draft.pose.y+=90;near(C.groundY(locked),auto);locked=C.applyOperations(locked,[{type:'editor.update',patch:{groundMode:'auto'}}]);near(C.groundY(locked),auto+90);
});
test('默认体型保持固定骨长、同朝向和同地面，参考设置不修改姿势',()=>{
 const lib=C.defaultLibrary();lib.draft.pose={...C.base,x:25,y:30,yaw:-65,lsLen:150,rsLen:120};const before=C.copy(lib.draft),floor=C.groundY(lib);
 const reference=C.referencePose(lib.draft.pose,floor);near(reference.x,25);near(reference.yaw,-65);near(C.footBottom(reference),floor);for(const bone of C.boneKeys)assert.equal(reference[bone+'Len'],C.base[bone+'Len']);
 const changed=C.applyOperations(lib,[{type:'editor.update',patch:{showReference:true}}]);assert.deepEqual(changed.draft,before);assert.deepEqual(changed.timeline,lib.timeline);
 assert.throws(()=>C.applyOperations(lib,[{type:'editor.update',patch:{groundMode:'invalid'}}]),/参考/);assert.throws(()=>C.applyOperations(lib,[{type:'editor.update',patch:{groundY:Infinity}}]),/参考/);
});
test('已保存姿势参考保留原动作朝向、尺寸弧度和部件显隐，仅对齐位置及脚底',()=>{
 const saved={...C.base,x:-120,y:55,yaw:-73,torso:-68,rlLen:118,rtLen:126,llCurve:.13},visibility={...C.defaultVisibility(),ll:false,ls:false};
 let lib=C.applyOperations(C.defaultLibrary(),[{type:'pose.save',id:'ref',name:'参考起手',snapshot:C.snapshot(saved,visibility)},{type:'draft.update',patch:{pose:{...C.base,x:31,y:20,yaw:66}}}]);
 const original=C.copy(lib);lib=C.applyOperations(lib,[{type:'editor.update',patch:{referenceSource:'pose',referencePoseId:'ref',showReference:true}}]);
 const result=C.referenceSnapshot(lib),floor=C.groundY(lib);assert.equal(result.source,'pose');assert.equal(result.sourceId,'ref');assert.equal(result.name,'参考起手');assert.deepEqual(result.visibility,visibility);
 for(const k of Object.keys(saved))if(k!=='x'&&k!=='y')assert.equal(result.pose[k],saved[k],k);near(result.pose.x,31);near(C.footBottom(result.pose,result.visibility),floor);
 assert.deepEqual(lib.draft,original.draft);assert.deepEqual(lib.nodes,original.nodes);assert.deepEqual(lib.timeline,original.timeline);
 result.pose.yaw=0;result.visibility.head=false;assert.equal(lib.nodes[0].snapshot.pose.yaw,-73);assert.equal(lib.nodes[0].snapshot.visibility.head,true);
 const hidden=C.applyOperations(lib,[{type:'node.visibility',id:'ref',visible:false}]);assert.equal(C.referenceSnapshot(hidden).sourceId,'ref');
 for(const patch of [{referenceSource:'other'},{referenceSource:'pose',referencePoseId:null},{referencePoseId:'missing'}])assert.throws(()=>C.applyOperations(lib,[{type:'editor.update',patch}]),/参考/);
 const allHidden=C.copy(lib);allHidden.nodes[0].snapshot.visibility.ls=false;allHidden.nodes[0].snapshot.visibility.rs=false;const noFeet=C.referenceSnapshot(allHidden);near(C.footBottom(noFeet.pose),floor);
 const reset=C.applyOperations(lib,[{type:'editor.update',patch:{referenceSource:'default'}}]);near(C.referenceSnapshot(reset).pose.yaw,lib.draft.pose.yaw);assert.equal(reset.editor.referencePoseId,'ref','switching source remembers last pose');
});
test('参考姿势嵌套删除回退，结构化选择支持旧库迁移、预演、保存重开和撤销',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-reference-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));const store=new Paperdoll2Storage(dir);
 const old=C.applyOperations(C.defaultLibrary(),[{type:'group.create',id:'g',name:'动作'},{type:'group.create',id:'child',name:'拳法',parentId:'g'},{type:'pose.save',id:'ref',name:'起手',parentId:'child',snapshot:C.snapshot({...C.base,yaw:-90})}]);
 delete old.editor.referenceSource;delete old.editor.referencePoseId;const raw=JSON.stringify({schemaVersion:1,revision:3,library:old,requests:[],audit:[]});await fs.writeFile(store.target,raw);
 const loaded=await store.load();assert.equal(loaded.library.editor.referenceSource,'default');assert.equal(loaded.library.editor.referencePoseId,null);assert.equal(await fs.readFile(store.target,'utf8'),raw);
 assert.throws(()=>C.applyOperations(loaded.library,[{type:'editor.update',patch:{referenceSource:'pose',referencePoseId:'g'}}]),/参考/);
 const request={requestId:'reference-select',expectedRevision:3,operations:[{type:'editor.update',patch:{referenceSource:'pose',referencePoseId:'ref',showReference:true}}]};
 await store.execute({...request,dryRun:true});assert.equal(await fs.readFile(store.target,'utf8'),raw);await store.execute(request);
 const reopened=await new Paperdoll2Storage(dir).load();assert.equal(reopened.library.editor.referenceSource,'pose');assert.equal(C.referenceSnapshot(reopened.library).sourceId,'ref');assert.equal(C.pathName(reopened.library,'ref'),'动作 / 拳法 / 起手');
 const deleted=await store.execute({requestId:'reference-delete',expectedRevision:4,operations:[{type:'node.delete',id:'g'}]});assert.equal(deleted.library.editor.referenceSource,'default');assert.equal(deleted.library.editor.referencePoseId,null);assert.equal(deleted.library.editor.showReference,true);
 const restored=await store.execute({requestId:'reference-undo',expectedRevision:5,undoToken:deleted.undoToken});assert.equal(restored.library.editor.referenceSource,'pose');assert.equal(restored.library.editor.referencePoseId,'ref');assert.deepEqual(restored.library.draft,reopened.library.draft);
 const resaved=C.applyOperations(restored.library,[{type:'pose.save',id:'ref',parentId:'child',name:'新起手',snapshot:C.snapshot({...C.base,yaw:37,rlCurve:.12})}]);assert.equal(C.referenceSnapshot(resaved).pose.yaw,37);assert.equal(C.referenceSnapshot(resaved).name,'新起手');
});
test('缩放辅助设置独立于姿势，旧编辑器设置默认 100%，非法缩放原子拒绝',()=>{
 const lib=C.defaultLibrary(),old=C.copy(lib);for(const key of ['zoomPercent','zoomOffsetX','zoomOffsetY'])delete old.editor[key];
 const upgraded=C.upgradeLibrary(old);assert.equal(upgraded.editor.zoomPercent,100);assert.equal(upgraded.editor.zoomOffsetX,0);assert.equal(upgraded.editor.zoomOffsetY,0);assert.deepEqual(upgraded.draft,old.draft);
 const changed=C.applyOperations(lib,[{type:'editor.update',patch:{zoomPercent:175,zoomOffsetX:.2,zoomOffsetY:-.1}}]);assert.deepEqual(changed.draft,lib.draft);assert.deepEqual(changed.timeline,lib.timeline);assert.equal(changed.editor.zoomPercent,175);
 for(const patch of [{zoomPercent:24},{zoomPercent:401},{zoomPercent:NaN},{zoomPercent:125.5},{zoomOffsetX:Infinity},{zoomOffsetY:21}])assert.throws(()=>C.applyOperations(lib,[{type:'editor.update',patch}]),/缩放/);
 assert.equal(lib.editor.zoomPercent,100);
});
test('旧库读取迁移为直线，不写磁盘；弧度和辅助开关可保存、重开与撤销',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-migrate-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));const store=new Paperdoll2Storage(dir),old=C.defaultLibrary();delete old.editor;
 const strip=p=>{for(const bone of C.boneKeys)delete p[bone+'Curve'];delete p.torsoLen;delete p.torsoCurve;delete p.torsoCurvePlane;};strip(old.draft.pose);for(const f of old.timeline.frames)strip(f.pose);for(const action of old.timelineActions)for(const f of action.timeline.frames)strip(f.pose);
 old.nodes.push({id:'old',type:'pose',name:'旧姿势',parentId:null,visible:true,snapshot:C.copy(old.timeline.frames[0])});delete old.nodes[0].snapshot.t;old.nodes[0].snapshot.pose.yaw=90;
 const oldNeck=C.rig(old.nodes[0].snapshot.pose).neck;
 const raw=JSON.stringify({schemaVersion:1,revision:7,library:old,requests:[],audit:[]});await fs.writeFile(store.target,raw);
 const loaded=await store.load();for(const bone of C.boneKeys)assert.equal(loaded.library.nodes[0].snapshot.pose[bone+'Curve'],0);assert.equal(loaded.library.editor.showReference,false);assert.equal(await fs.readFile(store.target,'utf8'),raw);
 const oldSnapshots=[loaded.library.draft,loaded.library.nodes[0].snapshot,...loaded.library.timeline.frames,...loaded.library.timelineActions.flatMap(action=>action.timeline.frames)];
 for(const snap of oldSnapshots){assert.equal(snap.pose.torsoLen,C.bodyProfile.torsoLength);assert.equal(snap.pose.torsoCurve,0);assert.equal(snap.pose.torsoCurvePlane,snap.pose.yaw);const arc=C.curveGeometry(snap.pose,'torso');near(arc.mid.x,(arc.a.x+arc.b.x)/2);near(arc.mid.y,(arc.a.y+arc.b.y)/2);near(arc.mid.z,(arc.a.z+arc.b.z)/2);}
 const newNeck=C.rig(loaded.library.nodes[0].snapshot.pose).neck;near(newNeck.x,oldNeck.x);near(newNeck.y,oldNeck.y);near(newNeck.z,oldNeck.z);
 const pose={...loaded.library.draft.pose,llCurve:.15,ltCurve:-.1,torsoLen:92,torsoCurve:.16};const operations=[{type:'draft.update',patch:{pose}},{type:'editor.update',patch:{showReference:true,groundMode:'locked',zoomPercent:175,zoomOffsetX:.15,zoomOffsetY:-.2}}];
 await store.execute({requestId:'zoom-preview',expectedRevision:7,dryRun:true,operations});assert.equal(await fs.readFile(store.target,'utf8'),raw,'dry run leaves legacy file unchanged');
 const saved=await store.execute({requestId:'curve-save',expectedRevision:7,operations});
 const reopened=await new Paperdoll2Storage(dir).load();assert.equal(reopened.library.draft.pose.llCurve,.15);assert.equal(reopened.library.draft.pose.torsoLen,92);assert.equal(reopened.library.draft.pose.torsoCurve,.16);assert.equal(reopened.library.editor.showReference,true);assert.equal(reopened.library.editor.groundMode,'locked');
 assert.equal(reopened.library.editor.zoomPercent,175);assert.equal(reopened.library.editor.zoomOffsetX,.15);assert.equal(reopened.library.editor.zoomOffsetY,-.2);
 const restored=await store.execute({requestId:'curve-undo',expectedRevision:8,undoToken:saved.undoToken});assert.equal(restored.library.draft.pose.llCurve,0);assert.equal(restored.library.draft.pose.torsoLen,C.bodyProfile.torsoLength);assert.equal(restored.library.draft.pose.torsoCurve,0);assert.equal(restored.library.editor.showReference,false);assert.equal(restored.library.nodes[0].name,'旧姿势');
 assert.equal(restored.library.editor.zoomPercent,100);assert.equal(restored.library.editor.zoomOffsetX,0);
});

test('武器附件支持自由摆放、骨骼跟随、世界变换插值和绑定切换无跳点',()=>{
 const poseA={...C.base,x:0,y:0,yaw:0},poseB={...C.base,x:20,y:10,yaw:45};
 const freeA=C.normalizeAttachment({id:'sword',assetId:'iron_sword',name:'铁剑',binding:{mode:'free',socketId:null},transform:{x:10,y:20,rotation:10,scaleX:1,scaleY:1},zIndex:20});
 const freeB=C.normalizeAttachment({...freeA,transform:{x:110,y:60,rotation:370,scaleX:2,scaleY:.5},visible:false});
 const freeTimeline={...C.defaultTimeline(),frames:[{u:0,...C.snapshot(poseA,C.defaultVisibility(),[freeA]),transition:{type:'linear',peak:.5,strength:1}},{u:10000,...C.snapshot(poseB,C.defaultVisibility(),[freeB]),transition:{type:'linear',peak:.5,strength:1}}]};
 C.validateTimeline(freeTimeline);const middle=C.evaluateTimeline(freeTimeline,freeTimeline.duration/2);assert.equal(middle.attachmentTransforms.length,1);near(middle.attachmentTransforms[0].world.x,70);near(middle.attachmentTransforms[0].world.y,45);near(middle.attachmentTransforms[0].world.rotation,10);near(middle.attachmentTransforms[0].world.scaleX,1.5);assert.equal(middle.attachmentTransforms[0].visible,true);assert.equal(C.evaluateTimeline(freeTimeline,freeTimeline.duration).attachmentTransforms[0].visible,false);
 const bone=C.normalizeAttachment({id:'follow',assetId:'iron_sword',name:'跟随剑',binding:{mode:'bone',socketId:'rw'},transform:{x:5,y:-2,rotation:12,scaleX:1,scaleY:1}}),boneWorld=C.attachmentWorldTransform(poseA,bone),roundTrip=C.attachmentLocalFromWorld(poseA,bone,boneWorld);near(roundTrip.x,bone.transform.x);near(roundTrip.y,bone.transform.y);near(roundTrip.rotation,bone.transform.rotation);
 const switchedStart=C.normalizeAttachment({...bone,id:'switch'}),switchedEnd=C.normalizeAttachment({...bone,id:'switch',binding:{mode:'free',socketId:null},transform:C.attachmentLocalFromWorld(poseB,{...bone,binding:{mode:'free',socketId:null}},boneWorld)});
 const switchTimeline={...C.defaultTimeline(),frames:[{u:0,...C.snapshot(poseA,C.defaultVisibility(),[switchedStart]),transition:{type:'linear',peak:.5,strength:1}},{u:10000,...C.snapshot(poseB,C.defaultVisibility(),[switchedEnd]),transition:{type:'linear',peak:.5,strength:1}}]};
 const atStart=C.evaluateTimeline(switchTimeline,0).attachmentTransforms[0].world,atEnd=C.evaluateTimeline(switchTimeline,switchTimeline.duration).attachmentTransforms[0].world,atMiddle=C.evaluateTimeline(switchTimeline,switchTimeline.duration/2).attachmentTransforms[0].world;near(atStart.x,boneWorld.x);near(atStart.y,boneWorld.y);near(atEnd.x,boneWorld.x);near(atEnd.y,boneWorld.y);near(atMiddle.x,boneWorld.x);near(atMiddle.y,boneWorld.y);
 const first=C.normalizeAttachment({id:'first',assetId:'iron_sword',name:'第一件',zIndex:5}),second=C.normalizeAttachment({id:'second',assetId:'iron_sword',name:'第二件',zIndex:5}),reordered={...C.defaultTimeline(),frames:[{u:0,...C.snapshot(poseA,C.defaultVisibility(),[first,second]),transition:{type:'linear',peak:.5,strength:1}},{u:10000,...C.snapshot(poseB,C.defaultVisibility(),[second,first]),transition:{type:'linear',peak:.5,strength:1}}]};assert.deepEqual(C.evaluateTimeline(reordered,500).attachmentTransforms.map(item=>item.id),['first','second']);assert.deepEqual(C.evaluateTimeline(reordered,reordered.duration).attachmentTransforms.map(item=>item.id),['second','first']);
 const invalid=C.copy(freeTimeline);invalid.frames[1].attachments[0].id=invalid.frames[1].attachments[0].id;invalid.frames[1].attachments.push(C.copy(invalid.frames[1].attachments[0]));assert.throws(()=>C.validateTimeline(invalid),/编号重复/);
});

test('特效附件随姿势与动作保存，整体透明度在关键帧间渐变',()=>{
 const oldWeapon=C.normalizeAttachment({id:'legacy_sword',assetId:'sword'});
 assert.equal(oldWeapon.kind,'weapon');assert.equal(oldWeapon.opacity,1);assert.equal(oldWeapon.gradient.enabled,false);
 const effectA=C.normalizeAttachment({id:'slash',assetId:'slash_svg',kind:'effect',name:'剑光',opacity:0,
  gradient:{enabled:true,start:{x:.15,y:.8},end:{x:.85,y:.2}},transform:{x:10,y:20,rotation:20,scaleX:1,scaleY:1}});
 const effectB=C.normalizeAttachment({...effectA,opacity:1,transform:{x:50,y:30,rotation:80,scaleX:2,scaleY:.5}});
 const lib=C.defaultLibrary();lib.draft.attachments=[effectA,oldWeapon];C.validateLibrary(lib);
 assert.deepEqual(C.snapshot(lib.draft.pose,lib.draft.visibility,lib.draft.attachments).attachments[0].gradient,effectA.gradient);
 const timeline={...C.defaultTimeline(),frames:[
  {u:0,...C.snapshot(C.base,C.defaultVisibility(),[effectA]),transition:{type:'linear',peak:.5,strength:1}},
  {u:10000,...C.snapshot(C.base,C.defaultVisibility(),[effectB]),transition:{type:'linear',peak:.5,strength:1}}]};
 C.validateTimeline(timeline);
 const mid=C.evaluateTimeline(timeline,timeline.duration/2);
 near(mid.attachments[0].opacity,.5);near(mid.attachmentTransforms[0].opacity,.5);
 near(mid.attachmentTransforms[0].world.rotation,50);
 assert.deepEqual(mid.attachmentTransforms[0].gradient,effectA.gradient);
 near(C.evaluateTimeline(timeline,0).attachmentTransforms[0].opacity,0);
 near(C.evaluateTimeline(timeline,timeline.duration).attachmentTransforms[0].opacity,1);
 const clamped=C.normalizeAttachment({kind:'effect',opacity:2,gradient:{enabled:true,start:{x:-1,y:2},end:{x:3,y:-1}}});
 assert.equal(clamped.opacity,1);assert.deepEqual(clamped.gradient,{enabled:true,start:{x:0,y:1},end:{x:1,y:0}});
});
test('特效出现瞬显、缺失时按实际区间渐隐，同素材不同实例持续显示',()=>{
 const effect=(id,assetId)=>C.normalizeAttachment({id,assetId,kind:'effect',opacity:1});
 const a=effect('hit_a','red'),b=effect('hit_b','blue'),sameB=effect('hit_b_other_pose','blue'),c=effect('hit_c','gold');
 const timeline={...C.defaultTimeline(),duration:1000,frames:[
  {u:0,...C.snapshot(C.base,C.defaultVisibility(),[a]),transition:{type:'hold',peak:.5,strength:1}},
  {u:2500,...C.snapshot(C.base),transition:{type:'linear',peak:.5,strength:1}},
  {u:5000,...C.snapshot(C.base,C.defaultVisibility(),[b]),transition:{type:'linear',peak:.5,strength:1}},
  {u:7500,...C.snapshot(C.base,C.defaultVisibility(),[sameB]),transition:{type:'linear',peak:.5,strength:1}},
  {u:10000,...C.snapshot(C.base,C.defaultVisibility(),[c]),transition:{type:'linear',peak:.5,strength:1}}
 ]};
 C.validateTimeline(timeline);
 const check=(u,assetId,opacity)=>{
  const frame=C.frameAtProgress(timeline,u),render=C.evaluateTimeline(timeline,u/10),states=frame.attachments.filter(item=>item.kind==='effect'&&item.visible),drawn=render.attachmentTransforms.filter(item=>item.kind==='effect'&&item.visible);
  assert.equal(states.length,assetId?1:0,`帧状态 ${u}`);assert.equal(drawn.length,states.length,`渲染状态 ${u}`);
  if(assetId){assert.equal(states[0].assetId,assetId);assert.equal(drawn[0].assetId,assetId);near(states[0].opacity,opacity);near(drawn[0].opacity,opacity);}
 };
 check(0,'red',1);check(1250,'red',.5);check(2500,null,0);
 check(3750,null,0);check(5000,'blue',1);check(6250,'blue',1);
 check(7500,'blue',1);check(8750,'blue',.5);check(10000,'gold',1);
});

test('武器 SVG 资源独立保存、清单记录枢轴并拒绝脚本和外部资源',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-assets-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));const store=new Paperdoll2Storage(dir);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40"><path d="M2 20h116" stroke="#fff"/></svg>';
 const saved=await store.saveAsset({id:'iron_sword',name:'铁剑',svg,pivot:{x:.08,y:.5}});assert.equal(saved.ok,true);assert.equal(saved.asset.pivot.x,.08);assert.equal((await store.listAssets())[0].name,'铁剑');const loaded=await store.loadAsset('iron_sword');assert.equal(loaded.svg,svg);assert.equal(loaded.pivot.y,.5);
 const illustratorSvg='<?xml version="1.0" encoding="utf-8"?>\r\n<!-- Generator: Adobe Illustrator 25.2.1, SVG Export Plug-In -->\r\n<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595.3 841.9"><path d="M0 0h10v10H0z"/></svg>\r\n<!-- exported asset -->';
 const illustrator=await store.saveAsset({id:'illustrator_sword',name:'Illustrator 长剑',svg:illustratorSvg});assert.equal(illustrator.ok,true);const illustratorLoaded=await store.loadAsset('illustrator_sword');assert.match(illustratorLoaded.svg,/<!-- Generator: Adobe Illustrator/);assert.deepEqual(illustratorLoaded.viewBox,[0,0,595.3,841.9]);
 const stableA=await store.saveAsset({name:'同内容',svg}),stableB=await store.saveAsset({name:'同内容改名',svg});assert.equal(stableA.asset.id,stableB.asset.id);assert.equal(stableA.asset.sha256,stableB.asset.sha256);assert.equal(stableA.reused,false);assert.equal(stableB.reused,true);assert.equal(stableB.asset.name,'同内容');
 const manifest=JSON.parse(await fs.readFile(path.join(dir,'assets','manifest.json'),'utf8'));assert.equal(manifest[0].fileName,'iron_sword.svg');assert.equal(manifest[0].pivot.x,.08);assert.equal(await fs.readFile(path.join(dir,'assets','iron_sword.svg'),'utf8'),svg);assert.equal((await store.load()).library.attachments,undefined);
 await assert.rejects(()=>store.saveAsset({id:'bad',svg:'<svg><script>alert(1)</script></svg>'}),/脚本/);await assert.rejects(()=>store.saveAsset({id:'bad2',svg:'<svg><image href="https://evil.example/x.svg"/></svg>'}),/外部资源/);await assert.rejects(()=>store.saveAsset({id:'bad3',svg:'<svg><image href="//evil.example/x.svg"/></svg>'}),/外部资源/);await assert.rejects(()=>store.saveAsset({id:'bad4',svg:'<svg><style>@import url(https://evil.example/x.css)</style></svg>'}),/外部资源/);await assert.rejects(()=>store.loadAsset('../escape'),/编号无效/);
 await store.deleteAsset('iron_sword');await store.deleteAsset('illustrator_sword');await store.deleteAsset(stableA.asset.id);assert.deepEqual(await store.listAssets(),[]);assert.equal(await fs.readFile(path.join(dir,'paperdoll2-library.json'),'utf8').catch(error=>error.code),'ENOENT');
});

test('重复导入保留武器素材名称和枢轴，改名持久化且不改变资源引用',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-rename-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));
 const store=new Paperdoll2Storage(dir),svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 0h10"/></svg>';
 const first=await store.saveAsset({name:'剑',svg,pivot:{x:.2,y:.7}});
 const file=path.join(dir,'assets',first.asset.id+'.svg'),before=await fs.stat(file);
 const repeated=await store.saveAsset({name:'另一个名字',svg,pivot:{x:.5,y:.5}});
 assert.equal(repeated.reused,true);assert.equal(repeated.asset.id,first.asset.id);assert.equal(repeated.asset.name,'剑');assert.deepEqual(repeated.asset.pivot,{x:.2,y:.7});assert.equal((await fs.stat(file)).mtimeMs,before.mtimeMs);
 const renamed=await store.renameAsset({id:first.asset.id,name:' 长剑 '});
 assert.equal(renamed.ok,true);assert.equal(renamed.asset.id,first.asset.id);assert.equal(renamed.asset.name,'长剑');
 assert.deepEqual((await store.loadAsset(first.asset.id)).pivot,{x:.2,y:.7});assert.equal((await store.loadAsset(first.asset.id)).name,'长剑');assert.equal((await store.listAssets())[0].name,'长剑');
 const afterRename=await store.saveAsset({name:'重复导入的新名',svg});assert.equal(afterRename.reused,true);assert.equal(afterRename.asset.name,'长剑');
 await assert.rejects(()=>store.renameAsset({id:first.asset.id,name:'  '}),/名称不能为空/);
 await assert.rejects(()=>store.renameAsset({id:'missing',name:'丢失'}),/不存在/);
 const secondSvg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M0 1h10"/></svg>';
 await assert.rejects(()=>store.saveAsset({name:'长剑',svg:secondSvg}),/名称已存在/);
 const second=await store.saveAsset({name:'刀',svg:secondSvg});
 await assert.rejects(()=>store.renameAsset({id:second.asset.id,name:'长剑'}),/名称已存在/);
 assert.equal((await store.listAssets()).length,2);
});

test('武器素材并发导入、改名与删除不会丢失清单更新',async t=>{
 const dir=await fs.mkdtemp(path.join(os.tmpdir(),'mud-paperdoll2-asset-race-'));t.after(()=>fs.rm(dir,{recursive:true,force:true}));
 const store=new Paperdoll2Storage(dir);
 const svg=i=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><path d="M${i} 0h10"/></svg>`;
 const created=await Promise.all(Array.from({length:12},(_,i)=>store.saveAsset({name:'素材 '+i,svg:svg(i)})));
 assert.equal(created.length,12);assert.equal((await store.listAssets()).length,12);
 const [renamed,deleted,added]=await Promise.all([
   store.renameAsset({id:created[0].asset.id,name:'重命名素材'}),
   store.deleteAsset(created[1].asset.id),
   store.saveAsset({name:'新素材',svg:svg(12)})
 ]);
 assert.equal(renamed.asset.name,'重命名素材');assert.equal(deleted.ok,true);assert.equal(added.reused,false);
 const listed=await store.listAssets(),names=new Set(listed.map(item=>item.name));
 assert.equal(listed.length,12);assert(names.has('重命名素材'));assert(names.has('新素材'));assert(!names.has('素材 1'));
 const conflict=await Promise.allSettled([store.saveAsset({name:'同名',svg:svg(13)}),store.saveAsset({name:'同名',svg:svg(14)})]);
 assert.deepEqual(conflict.map(item=>item.status),['fulfilled','rejected']);assert.match(conflict[1].reason.message,/名称已存在/);
 assert.equal((await store.listAssets()).length,13);
 const recovered=await store.renameAsset({id:added.asset.id,name:'队列恢复'});
 assert.equal(recovered.asset.name,'队列恢复');assert.equal((await store.loadAsset(added.asset.id)).name,'队列恢复');
});

test('武侠剪影共享渲染器生成倒梯形躯干、锥形四肢、远侧压暗与交叉隔离线',()=>{
 assert.equal(C.silhouetteProfile.bodyThick,1.1);
 assert.equal(C.silhouetteProfile.limbThick,1.25);
 assert.equal(C.silhouetteProfile.headScale,0.85);
 assert.equal(C.silhouetteProfile.shoulderFront,19.5);
 assert.equal(C.silhouetteProfile.waistFront,13);
 assert.equal(C.silhouetteProfile.depthDarken,0.18);
 assert.equal(C.silhouetteProfile.crossLineWidth,2.2);
 const makeNode=(tag,attrs={})=>{
  const node={tag,attrs:{...attrs},children:[],append(...kids){this.children.push(...kids);},setAttribute(k,v){this.attrs[k]=String(v);}};
  return node;
 };
 const walk=(list,fn)=>{for(const n of list){fn(n);if(n.children?.length)walk(n.children,fn);}};
 const pose={...C.base,yaw:90};
 const nodes=C.renderSilhouetteSvg(makeNode,{pose,visibility:C.defaultVisibility(),map:pt=>pt,scale:1,facing:1,idPrefix:'t1',includeDataAttrs:true});
 const bones=[],heads=[],clipIds=[];
 walk(nodes,n=>{
  if(n.attrs.class?.includes('paperdoll-battle-bone'))bones.push(n);
  if(n.attrs.class?.includes('paperdoll-battle-head'))heads.push(n);
  if(n.tag==='clipPath'||n.tag==='mask')clipIds.push(n.attrs.id);
 });
 assert.equal(bones.length,10,'8肢体+躯干+颈部共10个剪影填充形状');
 assert.equal(heads.length,1);
 near(Number(heads[0].attrs.r),C.bodyProfile.headRadius*0.85);
 assert.ok(clipIds.length>0&&clipIds.every(id=>id.startsWith('t1-')),'clipPath 与 mask ID 按前缀隔离');
 const leftArm=bones.find(n=>n.attrs['data-render-bone']==='lu');
 const rightArm=bones.find(n=>n.attrs['data-render-bone']==='ru');
 assert.equal(leftArm.attrs.fill,'#ffe14b','近侧手臂保持纯明黄');
 assert.notEqual(rightArm.attrs.fill,'#ffe14b','远侧手臂按 3D 深度压暗');
});
