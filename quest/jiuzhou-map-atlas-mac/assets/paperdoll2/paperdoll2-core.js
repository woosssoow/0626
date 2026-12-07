(function (global, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else global.Paperdoll2Core = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';
  const rad = a => a * Math.PI / 180, deg = a => a * 180 / Math.PI;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const shortest = (a, b) => ((b - a + 180) % 360 + 360) % 360 - 180;
  const add = (a,b) => ({x:a.x+b.x,y:a.y+b.y,z:(a.z||0)+(b.z||0)});
  const copy = value => JSON.parse(JSON.stringify(value));
  // The marker is deliberately non-enumerable so it never enters JSON saves or
  // affects the schema. A sampler may observe in-place edits; refresh() resets
  // its segment hints when a caller replaces the timeline object.
  const normalizedTimelineMarker = typeof Symbol === 'function' ? Symbol('paperdoll2NormalizedTimeline') : '__paperdoll2NormalizedTimeline';
  const isNormalizedTimeline = value => Boolean(value && value[normalizedTimelineMarker] === true);
  const markNormalizedTimeline = value => {
    try { Object.defineProperty(value, normalizedTimelineMarker, {value:true, enumerable:false, configurable:false}); }
    catch (_) { value[normalizedTimelineMarker] = true; }
    return value;
  };
  const labels={torso:'躯干',lu:'左上臂',ll:'左下臂',ru:'右上臂',rl:'右下臂',lt:'左大腿',ls:'左小腿',rt:'右大腿',rs:'右小腿'};
  const defs={lu:{a:'lsh',b:'le',chain:'leftArm'},ll:{a:'le',b:'lw',chain:'leftArm'},ru:{a:'rsh',b:'re',chain:'rightArm'},rl:{a:'re',b:'rw',chain:'rightArm'},lt:{a:'lh',b:'lk',chain:'leftLeg'},ls:{a:'lk',b:'la',chain:'leftLeg'},rt:{a:'rh',b:'rk',chain:'rightLeg'},rs:{a:'rk',b:'ra',chain:'rightLeg'}};
  const chains={leftArm:{upper:'lu',lower:'ll',root:'lsh',end:'lw',side:'left',plane:'leftArmPlane'},rightArm:{upper:'ru',lower:'rl',root:'rsh',end:'rw',side:'right',plane:'rightArmPlane'},leftLeg:{upper:'lt',lower:'ls',root:'lh',end:'la',side:'left',plane:'leftLegPlane'},rightLeg:{upper:'rt',lower:'rs',root:'rh',end:'ra',side:'right',plane:'rightLegPlane'}};
  const handleDefs={head:{label:'头部',kind:'head'},neck:{label:'颈部与躯干',kind:'torso'},hip:{label:'腰胯与整体位置',kind:'root'},le:{label:'左肘',kind:'upper',bone:'lu'},lw:{label:'左手腕',kind:'end',bone:'ll'},re:{label:'右肘',kind:'upper',bone:'ru'},rw:{label:'右手腕',kind:'end',bone:'rl'},lk:{label:'左膝',kind:'upper',bone:'lt'},la:{label:'左脚踝',kind:'end',bone:'ls'},rk:{label:'右膝',kind:'upper',bone:'rt'},ra:{label:'右脚踝',kind:'end',bone:'rs'}};
  const boneKeys=Object.keys(defs),planeKeys=Object.values(chains).map(c=>c.plane).concat(['torsoPlane','torsoCurvePlane','headPlane']),angleKeys=['torso','head'].concat(boneKeys,planeKeys);
  const TIMELINE_BASIS=10000;
  const MAX_TIMELINE_ACTIONS=5000;
  const MAX_TIMELINE_GROUPS=500;
  const TIMELINE_LIMITS={maxFrames:200,maxMarkers:500,maxMotionPoints:200,maxEffectClips:200,maxEffectFrames:200,maxProceduralEffects:64};
  const TIMELINE_ID_PATTERN=/^[A-Za-z0-9_-]{1,100}$/;
  const TIMELINE_ACTION_CATEGORIES=Object.freeze(['active','hit','dodge','parry','downed','dead','controlled','stance']);
  const ACTION_WEAPON_CATEGORIES=Object.freeze(['fist','sword','blade','spear','staff','whip','dart']);
  const ACTION_WEAPON_CATEGORY_LABELS=Object.freeze({fist:'拳套/空手',sword:'剑',blade:'刀',spear:'枪',staff:'棍',whip:'鞭',dart:'暗器'});
  const ACTION_WEAPON_CATEGORY_SHORT_LABELS=Object.freeze({fist:'拳套',sword:'剑',blade:'刀',spear:'枪',staff:'棍',whip:'鞭',dart:'暗器'});
  const ACTION_WEAPON_CATEGORY_ALIASES=Object.freeze({
    fist:'fist',拳套:'fist',空手:'fist',拳脚:'fist',
    sword:'sword',剑:'sword',长剑:'sword',
    blade:'blade',刀:'blade',
    spear:'spear',枪:'spear',长枪:'spear',
    staff:'staff',棍:'staff',长棍:'staff',
    whip:'whip',鞭:'whip',
    dart:'dart',暗器:'dart'
  });
  function normalizeActionWeaponCategories(value){
    if(!Array.isArray(value))return [];
    const set=new Set();
    for(const raw of value){
      const mapped=ACTION_WEAPON_CATEGORY_ALIASES[String(raw||'').trim()];
      if(mapped)set.add(mapped);
    }
    return ACTION_WEAPON_CATEGORIES.filter(cat=>set.has(cat));
  }
  const ACTIVE_TIMELINE_ROLES=Object.freeze(['full','startup','strike','recovery']);
  const ACTIVE_TIMELINE_ROLE_LABELS=Object.freeze({full:'完整动作（单段）',startup:'起手（前摇）',strike:'攻击（出招）',recovery:'收招（后摇）'});
  const ACTIVE_TIMELINE_DEFAULT_DURATIONS=Object.freeze({full:1500,startup:150,strike:500,recovery:150});
  const DEFAULT_ACTIVE_TIMELINE_ROLE='full';
  const STRIKE_ANCHOR_MODES=Object.freeze(['melee','ranged']);
  const TIMELINE_MIN_DURATION=50;
  const activeTimelineRole=action=>action?.category==='active'&&ACTIVE_TIMELINE_ROLES.includes(action.activeRole)?action.activeRole:DEFAULT_ACTIVE_TIMELINE_ROLE;
  const isReusableActiveRole=role=>['startup','strike','recovery'].includes(role);
  const allowsAttackPoints=action=>action?.category==='active'&&!['startup','recovery'].includes(activeTimelineRole(action));
  const defaultDurationForAction=(category,activeRole=DEFAULT_ACTIVE_TIMELINE_ROLE)=>category==='hit'?HIT_REACTION_DURATION:(category==='active'?(ACTIVE_TIMELINE_DEFAULT_DURATIONS[activeRole]||1500):1500);
  const isTimelineEffectVisible=clip=>clip?.visible!==false;
  const HIT_REACTION_PROFILE='hit_standard_v1';
  const HIT_REGIONS=Object.freeze(['head','torso','lower']);
  const HIT_REGION_LABELS=Object.freeze({head:'头部',torso:'躯干',lower:'下盘'});
  const DEFAULT_HIT_REGION='torso';
  const REACTION_REGION_CATEGORIES=Object.freeze(['hit','dodge','parry']);
  const OPTIONAL_REACTION_REGION_CATEGORIES=Object.freeze(['dodge','parry']);
  const actionReactionRegion=action=>action?.category==='hit'
    ? (HIT_REGIONS.includes(action.reactionRegion)?action.reactionRegion:DEFAULT_HIT_REGION)
    : (OPTIONAL_REACTION_REGION_CATEGORIES.includes(action?.category)&&HIT_REGIONS.includes(action.reactionRegion)?action.reactionRegion:null);
  const HIT_REACTION_DURATION=300;
  const HIT_REACTION_FRAMES=Object.freeze([
    Object.freeze({key:'start',label:'开始',ms:0,u:0}),
    Object.freeze({key:'peak',label:'受击峰值',ms:65,u:2167}),
    Object.freeze({key:'recover',label:'恢复起点',ms:130,u:4333}),
    Object.freeze({key:'end',label:'结束',ms:300,u:10000})
  ]);
  // Old libraries may still contain a reaction action. Keep it readable until
  // its author explicitly chooses the appropriate response category.
  const LEGACY_TIMELINE_ACTION_CATEGORY='reaction';
  const defaultPreviewContext=()=>({
    presetId:'duel_melee',
    referenceActionId:null,
    anchors:{
      actor:{id:'actor_a',label:'我方 A',side:'ally',x:.20,y:.82,facing:1,visible:true,locked:true},
      target:{id:'target_b',label:'敌方 B',side:'enemy',x:.80,y:.82,facing:-1,visible:true,locked:true}
    },
    guides:{ground:true,distance:true,path:true,grid:false,formation:false,previousKeyframe:false,referenceAction:false}
  });
  const PROPORTION_VERSION=2;
  const bodyProfile=Object.freeze({torsoLength:69,shoulderHeight:60,shoulderHalfWidth:20,hipHalfWidth:15,headOffset:27,headRadius:25,
    luLen:40,llLen:36,ruLen:40,rlLen:36,ltLen:50,lsLen:45,rtLen:50,rsLen:45});
  const silhouetteProfile=Object.freeze({
    bodyThick:1.10,limbThick:1.25,headScale:0.85,
    shoulderFront:19.5,waistFront:13.0,hipFront:15.5,
    taper:1.00,depthDarken:0.18,crossLineWidth:2.2,
    crossNearTorso:true,crossTorsoFar:true,shadowOpacity:0.46
  });
  const legacyBodyProfile=Object.freeze({torsoLength:92,shoulderHeight:83,shoulderHalfWidth:22,hipHalfWidth:13,headOffset:30,headRadius:19,
    luLen:62,llLen:60,ruLen:62,rlLen:60,ltLen:78,lsLen:75,rtLen:78,rsLen:75});
  const base={x:0,y:0,yaw:0,torso:-90,torsoLen:bodyProfile.torsoLength,torsoCurve:0,torsoCurvePlane:0,head:0,lu:220,ll:-40,ru:140,rl:40,lt:106,ls:-22,rt:74,rs:22,
    luLen:bodyProfile.luLen,llLen:bodyProfile.llLen,ruLen:bodyProfile.ruLen,rlLen:bodyProfile.rlLen,
    ltLen:bodyProfile.ltLen,lsLen:bodyProfile.lsLen,rtLen:bodyProfile.rtLen,rsLen:bodyProfile.rsLen,
    leftArmPlane:-40,rightArmPlane:40,leftLegPlane:-20,rightLegPlane:20,torsoPlane:90,headPlane:90};
  for(const bone of boneKeys)base[bone+'Curve']=({ll:.04,rl:-.04,lt:.035,rt:-.035})[bone]||0;
  function projection(p,chainId){const chain=chains[chainId];return Math.cos(rad(p[chain.plane]-p.yaw));}
  function safeProjection(p,chainId){const k=projection(p,chainId);return Math.abs(k)<.00001?(k<0?-.00001:.00001):k;}
  function parentAngle(p,bone){if(bone==='lu'||bone==='ru')return p.torso;if(bone==='ll')return p.torso+p.lu;if(bone==='rl')return p.torso+p.ru;if(bone==='ls')return p.lt;if(bone==='rs')return p.rt;return 0;}
  function globalAngle(p,bone){return parentAngle(p,bone)+p[bone];}
  function vector(p,bone){const a=rad(globalAngle(p,bone)),l=bone==='torso'?(p.torsoLen??bodyProfile.torsoLength):p[bone+'Len'],plane=rad((bone==='torso'?p.torsoPlane:p[chains[defs[bone].chain].plane])-p.yaw);return {x:Math.cos(a)*l*Math.cos(plane),y:Math.sin(a)*l,z:Math.cos(a)*l*Math.sin(plane)};}
  function displayLength(p,bone){const v=vector(p,bone);return Math.hypot(v.x,v.y);}
  function rigWithProfile(p,profile){
    const yaw=rad(p.yaw),c=Math.cos(yaw),s=Math.sin(yaw);
    const project=a=>({x:p.x+a.x*c+a.z*s,y:p.y+a.y,z:a.z*c-a.x*s});
    const torsoPlane=rad(p.torsoPlane),torsoAngle=rad(p.torso),torsoLength=p.torsoLen??profile.torsoLength,tpCos=Math.cos(torsoPlane),tpSin=Math.sin(torsoPlane),taCos=Math.cos(torsoAngle),taSin=Math.sin(torsoAngle);
    const neckLocal={x:taCos*torsoLength*tpCos,y:taSin*torsoLength,z:taCos*torsoLength*tpSin};
    const shoulderRatio=profile.shoulderHeight/profile.torsoLength,shoulder={x:neckLocal.x*shoulderRatio,y:neckLocal.y*shoulderRatio,z:neckLocal.z*shoulderRatio};
    // Rotate the resting lateral axis (1,0,0) in torsoPlane along with the
    // torso pitch so shoulders and hips stay perpendicular during horizontal
    // dives, cartwheels and inversions while remaining bitwise identical when
    // torsoPlane is 90 deg (sagittal plane).
    const sideAxis={x:tpSin*tpSin-taSin*tpCos*tpCos,y:tpCos*taCos,z:-tpSin*tpCos*(1+taSin)};
    const shw=profile.shoulderHalfWidth,hhw=profile.hipHalfWidth;
    const headAngle=rad(p.torso+p.head),headPlane=rad(p.headPlane),headLocal={x:neckLocal.x+Math.cos(headAngle)*profile.headOffset*Math.cos(headPlane),y:neckLocal.y+Math.sin(headAngle)*profile.headOffset,z:neckLocal.z+Math.cos(headAngle)*profile.headOffset*Math.sin(headPlane)};
    const j={hip:project({x:0,y:0,z:0}),neck:project(neckLocal),head:project(headLocal),
      lsh:project({x:shoulder.x-sideAxis.x*shw,y:shoulder.y-sideAxis.y*shw,z:shoulder.z-sideAxis.z*shw}),
      rsh:project({x:shoulder.x+sideAxis.x*shw,y:shoulder.y+sideAxis.y*shw,z:shoulder.z+sideAxis.z*shw}),
      lh:project({x:-sideAxis.x*hhw,y:-sideAxis.y*hhw,z:-sideAxis.z*hhw}),
      rh:project({x:sideAxis.x*hhw,y:sideAxis.y*hhw,z:sideAxis.z*hhw})};
    for(const bone of boneKeys){const d=defs[bone];j[d.b]=add(j[d.a],vector(p,bone));}return j;
  }
  function rig(p){return rigWithProfile(p,bodyProfile);}
  function curveGeometry(p,bone,j=rig(p)) {
    if(bone==='torso'){
      const a=j.hip,b=j.neck,dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy),boneLength=p.torsoLen??bodyProfile.torsoLength,axis=vector(p,'torso'),axisLength=Math.max(1e-8,Math.hypot(axis.x,axis.y,axis.z)),direction={x:axis.x/axisLength,y:axis.y/axisLength,z:axis.z/axisLength},curvePlane=(p.torsoCurve??0)?(p.torsoCurvePlane??p.yaw):p.yaw,plane=rad(curvePlane-p.yaw),guide={x:Math.cos(plane),y:0,z:Math.sin(plane)},dot=guide.x*direction.x+guide.z*direction.z;
      let worldNormal={x:guide.x-dot*direction.x,y:-dot*direction.y,z:guide.z-dot*direction.z},normalLength=Math.hypot(worldNormal.x,worldNormal.y,worldNormal.z);
      if(normalLength<1e-8){worldNormal={x:-direction.y,y:direction.x,z:0};normalLength=Math.hypot(worldNormal.x,worldNormal.y)||1;}
      worldNormal={x:worldNormal.x/normalLength,y:worldNormal.y/normalLength,z:worldNormal.z/normalLength};
      const projectedLength=Math.hypot(worldNormal.x,worldNormal.y),normal=projectedLength>1e-8?{x:worldNormal.x/projectedLength,y:worldNormal.y/projectedLength}:{x:-dy/Math.max(length,1e-8),y:dx/Math.max(length,1e-8)},offset=boneLength*(p.torsoCurve??0),center={x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:(a.z+b.z)/2};
      const mid={x:center.x+worldNormal.x*offset,y:center.y+worldNormal.y*offset,z:center.z+worldNormal.z*offset},control={x:center.x+worldNormal.x*2*offset,y:center.y+worldNormal.y*2*offset,z:center.z+worldNormal.z*2*offset};
      return {a,b,mid,control,normal,worldNormal,length,curveLength:boneLength*projectedLength};
    }
    const d=defs[bone],a=j[d.a],b=j[d.b],dx=b.x-a.x,dy=b.y-a.y,length=Math.hypot(dx,dy);
    // The quadratic bow is part of the 3D bone, before yaw projection.
    // Its normal and amplitude must rotate with the same fixed skeleton.
    const angle=rad(globalAngle(p,bone)),plane=rad(p[chains[d.chain].plane]-p.yaw);
    const worldNormal={x:-Math.sin(angle)*Math.cos(plane),y:Math.cos(angle),z:-Math.sin(angle)*Math.sin(plane)};
    const projectedLength=Math.hypot(worldNormal.x,worldNormal.y);
    const normal=projectedLength>1e-8?{x:worldNormal.x/projectedLength,y:worldNormal.y/projectedLength}:{x:-dy/Math.max(length,1e-8),y:dx/Math.max(length,1e-8)};
    const offset=p[bone+'Len']*(p[bone+'Curve']??0),center={x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:(a.z+b.z)/2};
    const mid={x:center.x+worldNormal.x*offset,y:center.y+worldNormal.y*offset,z:center.z+worldNormal.z*offset};
    const control={x:center.x+worldNormal.x*2*offset,y:center.y+worldNormal.y*2*offset,z:center.z+worldNormal.z*2*offset};
    return {a,b,mid,control,normal,worldNormal,length,curveLength:p[bone+'Len']*projectedLength};
  }
  function footBottomWithProfile(p,visibility={},fallback=165,profile=bodyProfile) {
    const j=rigWithProfile(p,profile),bottom=[];
    if(visibility.ls!==false)bottom.push(j.la.y+4.5);
    if(visibility.rs!==false)bottom.push(j.ra.y+4.5);
    return bottom.length?Math.max(...bottom):fallback;
  }
  function footBottom(p,visibility={},fallback=165) {return footBottomWithProfile(p,visibility,fallback,bodyProfile);}
  function groundY(lib,p=lib.draft.pose) {
    return lib.editor.groundMode==='locked'?lib.editor.groundY:footBottom(p,lib.draft.visibility,lib.editor.groundY);
  }
  function referencePose(p,floorY) {
    const reference={...base,x:p.x,y:0,yaw:p.yaw};
    reference.y=floorY-footBottom(reference);return reference;
  }
  function referenceSnapshot(lib,p=lib.draft.pose,floorY=groundY(lib,p)) {
    const node=lib.editor.referenceSource==='pose'?lib.nodes.find(n=>n.id===lib.editor.referencePoseId&&n.type==='pose'):null;
    if(!node)return {...snapshot(referencePose(p,floorY)),source:'default',sourceId:null,name:'默认参考'};
    const value=copy(node.snapshot);value.pose.x=p.x;
    value.pose.y+=floorY-footBottom(value.pose,value.visibility,footBottom(value.pose));
    return {...value,source:'pose',sourceId:node.id,name:node.name};
  }
  function displayAngle(p,bone){const v=vector(p,bone),theta=deg(Math.atan2(v.y,v.x));let parent=0;if(bone==='lu'||bone==='ru'){const j=rig(p);parent=deg(Math.atan2(j.neck.y-j.hip.y,j.neck.x-j.hip.x));}else if(bone==='ll'||bone==='rl'||bone==='ls'||bone==='rs'){const chain=chains[defs[bone].chain],u=vector(p,chain.upper);parent=deg(Math.atan2(u.y,u.x));}return shortest(0,theta-parent);}
  function alignTorsoToView(p){
    if(Math.abs(Math.cos(rad(p.torsoPlane-p.yaw)))>=.0001)return;
    const prevTorso=p.torso,v=vector(p,'torso'),visibleLength=Math.hypot(v.x,v.y);
    p.torsoPlane=p.yaw;
    if(visibleLength>=12){
      const nextTorso=deg(Math.atan2(v.y,v.x)),delta=shortest(nextTorso,prevTorso);
      p.torsoLen=visibleLength;p.torso=nextTorso;
      p.lu+=delta;p.ru+=delta;p.head+=delta;
    }else if(visibleLength>.0001){
      const nextTorso=deg(Math.atan2(v.y,v.x)),delta=shortest(nextTorso,prevTorso);
      p.torso=nextTorso;
      p.lu+=delta;p.ru+=delta;p.head+=delta;
    }
  }
  function alignChainToView(p,chain){
    // Keep the authored plane whenever it can be edited through its inverse
    // projection. Only an edge-on plane needs a new editable view plane.
    if(Math.abs(projection(p,defs[chain.upper].chain))>=.0001)return;
    const u=vector(p,chain.upper),v=vector(p,chain.lower),uLen=Math.hypot(u.x,u.y),vLen=Math.hypot(v.x,v.y);
    const origUpper=Math.max(12,Number(p[chain.upper+'Len'])||35),origLower=Math.max(12,Number(p[chain.lower+'Len'])||35);
    const a=uLen>=.001?deg(Math.atan2(u.y,u.x)):globalAngle(p,chain.upper);
    const b=vLen>=.001?deg(Math.atan2(v.y,v.x)):globalAngle(p,chain.lower);
    p[chain.plane]=p.yaw;
    // Preserve true 3D bone lengths when a limb is severely foreshortened (< 12px)
    // so edge-on limbs never collapse into a 0.001px dot.
    p[chain.upper+'Len']=uLen>=12?uLen:(uLen>=1?Math.max(12,uLen):origUpper);
    p[chain.lower+'Len']=vLen>=12?vLen:(vLen>=1?Math.max(12,vLen):origLower);
    p[chain.upper]=a-parentAngle(p,chain.upper);p[chain.lower]=shortest(0,b-a);
  }
  function setDisplayAngle(p,bone,value){if(bone==='torso'){alignTorsoToView(p);const screenAngle=rad(value),k=Math.cos(rad(p.torsoPlane-p.yaw));p.torso=deg(Math.atan2(Math.sin(screenAngle),Math.cos(screenAngle)/(Math.abs(k)<.00001?(k<0?-.00001:.00001):k)));return;}const chain=chains[defs[bone].chain];alignChainToView(p,chain);let parent=0;if(bone===chain.upper&&(bone==='lu'||bone==='ru')){const j=rig(p);parent=deg(Math.atan2(j.neck.y-j.hip.y,j.neck.x-j.hip.x));}else if(bone===chain.lower){const v=vector(p,chain.upper);parent=deg(Math.atan2(v.y,v.x));}const screenAngle=rad(parent+value),angle=deg(Math.atan2(Math.sin(screenAngle),Math.cos(screenAngle)/safeProjection(p,defs[bone].chain)));p[bone]=angle-parentAngle(p,bone);}
  function setDisplayLength(p,bone,value){if(bone==='torso'){const a=rad(p.torso),k=Math.cos(rad(p.torsoPlane-p.yaw)),unit=Math.max(.1,Math.hypot(Math.cos(a)*k,Math.sin(a)));p.torsoLen=clamp(value,12,190)/unit;return;}const a=rad(globalAngle(p,bone)),k=projection(p,defs[bone].chain),unit=Math.max(.1,Math.hypot(Math.cos(a)*k,Math.sin(a)));p[bone+'Len']=clamp(value,12,190)/unit;}
  function setCurve(p,bone,value){const next=clamp(value,-.3,.3);if(bone==='torso'&&!(p.torsoCurve??0)&&next)p.torsoCurvePlane=p.yaw;p[bone+'Curve']=next;}
  function solveIK(p,chain,target){const j=rig(p),origin=j[chain.root],k=safeProjection(p,defs[chain.upper].chain),dx=(target.x-origin.x)/k,dy=target.y-origin.y,l1=p[chain.upper+'Len'],l2=p[chain.lower+'Len'];const d=clamp(Math.hypot(dx,dy),Math.abs(l1-l2)+.0001,l1+l2-.0001),bend=shortest(0,p[chain.lower])<0?-1:1,theta=Math.atan2(dy,dx),alpha=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),upper=deg(theta-bend*alpha)-parentAngle(p,chain.upper);p[chain.upper]+=shortest(p[chain.upper],upper);p[chain.lower]=bend*deg(Math.acos(clamp((d*d-l1*l1-l2*l2)/(2*l1*l2),-1,1)));}
  function moveMiddleJoint(p,chain,target,referencePose){
    const j=rig(p),origin=j[chain.root],k=safeProjection(p,defs[chain.upper].chain),dx=(target.x-origin.x)/k,dy=target.y-origin.y;if(Math.hypot(dx,dy)<.001)return;
    const upper=deg(Math.atan2(dy,dx))-parentAngle(p,chain.upper);p[chain.upper]+=shortest(p[chain.upper],upper);
    const moved=rig(p)[defs[chain.upper].b],reference=rig(referencePose)[chain.end],vx=(reference.x-moved.x)/k,vy=reference.y-moved.y;
    if(Math.hypot(vx,vy)>.001){const lower=deg(Math.atan2(vy,vx))-globalAngle(p,chain.upper);p[chain.lower]=shortest(0,lower);}
  }
  function depthLockedTarget(origin,target,depth,l1,l2,fallback){
    let dx=Number(target?.x)-origin.x,dy=Number(target?.y)-origin.y;
    const fallbackX=Number(fallback?.x)-origin.x,fallbackY=Number(fallback?.y)-origin.y;
    let planar=Math.hypot(dx,dy);if(planar<.000001){dx=fallbackX;dy=fallbackY;planar=Math.hypot(dx,dy)||1;}
    let dz=(Number.isFinite(Number(depth))?Number(depth):Number(fallback?.z))-origin.z;
    const maxReach=Math.max(.0001,l1+l2-.0001),minReach=Math.max(.0001,Math.abs(l1-l2)+.0001);
    if(Math.abs(dz)>maxReach)dz=clamp(dz,-maxReach,maxReach);
    // Keep the limb's 3D depth strictly locked while the cursor stays inside
    // the current depth slice, and smoothly relax |dz| along the sphere of
    // radius maxReach only when the user pulls farther out on screen.
    const desiredPlanar=Math.min(planar,maxReach);
    const maxAllowedDz=Math.sqrt(Math.max(0,maxReach*maxReach-desiredPlanar*desiredPlanar));
    if(Math.abs(dz)>maxAllowedDz)dz=Math.sign(dz)*maxAllowedDz;
    const minPlanar=Math.sqrt(Math.max(0,minReach*minReach-dz*dz)),maxPlanar=Math.sqrt(Math.max(0,maxReach*maxReach-dz*dz));
    const radius=clamp(planar,minPlanar,Math.max(minPlanar,maxPlanar)),scale=radius/planar;
    return {x:origin.x+dx*scale,y:origin.y+dy*scale,z:origin.z+dz};
  }
  function chainPlaneBranch(p,chain,D,l1,l2,bend,basePhi){
    const d=Math.max(.000001,Math.hypot(D.x,D.y,D.z)),alpha=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1)),beta=Math.acos(clamp((d*d-l1*l1-l2*l2)/(2*l1*l2),-1,1));let best=null;
    for(const add of [0,Math.PI]){
      const phi=basePhi+add,radial=D.x*Math.cos(phi)+D.z*Math.sin(phi),theta=Math.atan2(D.y,radial),upperGlobal=deg(theta-bend*alpha),candidate={plane:p.yaw+deg(phi),upper:upperGlobal-parentAngle(p,chain.upper),lower:bend*deg(beta)},score=Math.abs(shortest(p[chain.plane],candidate.plane))+Math.abs(shortest(p[chain.upper],candidate.upper))+Math.abs(shortest(p[chain.lower],candidate.lower));
      if(!best||score<best.score)best={...candidate,score};
    }
    return best;
  }
  function solveIKView(p,chain,target,depth){
    const before=rig(p),origin=before[chain.root],fallback=before[chain.end],l1=p[chain.upper+'Len'],l2=p[chain.lower+'Len'],T=depthLockedTarget(origin,target,depth,l1,l2,fallback),D={x:T.x-origin.x,y:T.y-origin.y,z:T.z-origin.z},bend=shortest(0,p[chain.lower])<0?-1:1,horizontal=Math.hypot(D.x,D.z),basePhi=horizontal>.000001?Math.atan2(D.z,D.x):rad(p[chain.plane]-p.yaw),branch=chainPlaneBranch(p,chain,D,l1,l2,bend,basePhi);
    p[chain.plane]+=shortest(p[chain.plane],branch.plane);p[chain.upper]+=shortest(p[chain.upper],branch.upper);p[chain.lower]=branch.lower;
  }
  function moveMiddleJointView(p,chain,target,referencePose,depth){
    const before=rig(p),origin=before[chain.root],middle=before[defs[chain.upper].b],reference=(referencePose?rig(referencePose):before)[chain.end],l1=p[chain.upper+'Len'];let dx=Number(target?.x)-origin.x,dy=Number(target?.y)-origin.y,dz=(Number.isFinite(Number(depth))?Number(depth):middle.z)-origin.z,planar=Math.hypot(dx,dy);
    if(planar<.000001){dx=middle.x-origin.x;dy=middle.y-origin.y;planar=Math.hypot(dx,dy)||1;}
    const maxUpper=Math.max(.0001,l1-.0001);
    if(Math.abs(dz)>maxUpper)dz=clamp(dz,-maxUpper,maxUpper);
    if(Math.sqrt(Math.max(0,l1*l1-dz*dz))<Math.min(10,l1*.25)){
      const desiredPlanar=Math.min(planar,maxUpper);
      const maxDz=Math.sqrt(Math.max(0,l1*l1-desiredPlanar*desiredPlanar));
      if(Math.abs(dz)>maxDz)dz=Math.sign(dz)*maxDz;
    }
    const radius=Math.sqrt(Math.max(0,l1*l1-dz*dz)),scale=radius/planar,M={x:origin.x+dx*scale,y:origin.y+dy*scale,z:origin.z+dz},horizontal=Math.hypot(M.x-origin.x,M.z-origin.z),basePhi=horizontal>.000001?Math.atan2(M.z-origin.z,M.x-origin.x):rad(p[chain.plane]-p.yaw);let best=null;
    for(const add of [0,Math.PI]){
      const phi=basePhi+add,radial=(M.x-origin.x)*Math.cos(phi)+(M.z-origin.z)*Math.sin(phi),upperGlobal=deg(Math.atan2(M.y-origin.y,radial)),upperRad=rad(upperGlobal),plane=p.yaw+deg(phi),upper=upperGlobal-parentAngle(p,chain.upper),predicted={x:origin.x+Math.cos(upperRad)*l1*Math.cos(phi),y:origin.y+Math.sin(upperRad)*l1,z:origin.z+Math.cos(upperRad)*l1*Math.sin(phi)},endVector={x:reference.x-predicted.x,y:reference.y-predicted.y,z:reference.z-predicted.z},lowerGlobal=deg(Math.atan2(endVector.y,endVector.x*Math.cos(phi)+endVector.z*Math.sin(phi))),lower=shortest(0,lowerGlobal-upperGlobal),score=Math.abs(shortest(p[chain.plane],plane))+Math.abs(shortest(p[chain.upper],upper))+Math.abs(shortest(p[chain.lower],lower));
      if(!best||score<best.score)best={plane,upper,lower,score};
    }
    p[chain.plane]+=shortest(p[chain.plane],best.plane);p[chain.upper]+=shortest(p[chain.upper],best.upper);p[chain.lower]=best.lower;
  }
  function rotateChainFKView(p,chain,target,depth,snapStep=0){
    const before=rig(p),origin=before[chain.root],middle=before[defs[chain.upper].b],l1=p[chain.upper+'Len'];
    let dx=Number(target?.x)-origin.x,dy=Number(target?.y)-origin.y,planar=Math.hypot(dx,dy);
    if(planar<.000001){dx=middle.x-origin.x;dy=middle.y-origin.y;planar=Math.hypot(dx,dy)||1;}
    let screenDeg=deg(Math.atan2(dy,dx));
    if(Number.isFinite(snapStep)&&snapStep>0)screenDeg=Math.round(screenDeg/snapStep)*snapStep;
    const screenRad=rad(screenDeg),ux=Math.cos(screenRad),uy=Math.sin(screenRad);
    let dz=(Number.isFinite(Number(depth))?Number(depth):middle.z)-origin.z;
    const maxUpper=Math.max(.0001,l1-.0001);
    if(Math.abs(dz)>maxUpper)dz=clamp(dz,-maxUpper,maxUpper);
    if(Math.sqrt(Math.max(0,l1*l1-dz*dz))<Math.min(10,l1*.25)){
      const desiredPlanar=Math.min(Math.max(planar,Math.min(12,l1*.5)),maxUpper);
      const maxDz=Math.sqrt(Math.max(0,l1*l1-desiredPlanar*desiredPlanar));
      if(Math.abs(dz)>maxDz)dz=Math.sign(dz)*maxDz;
    }
    const radius=Math.sqrt(Math.max(0,l1*l1-dz*dz));
    const vx=ux*radius,vy=uy*radius,vz=dz;
    const horizontal=Math.hypot(vx,vz),basePhi=horizontal>.000001?Math.atan2(vz,vx):rad(p[chain.plane]-p.yaw);
    let best=null;
    for(const add of [0,Math.PI]){
      const phi=basePhi+add,radial=vx*Math.cos(phi)+vz*Math.sin(phi),upperGlobal=deg(Math.atan2(vy,radial)),plane=p.yaw+deg(phi),upper=upperGlobal-parentAngle(p,chain.upper);
      const score=Math.abs(shortest(p[chain.plane],plane))+Math.abs(shortest(p[chain.upper],upper));
      if(!best||score<best.score)best={plane,upper,score};
    }
    p[chain.plane]+=shortest(p[chain.plane],best.plane);
    p[chain.upper]+=shortest(p[chain.upper],best.upper);
  }
  const layerLabels = {head:'头部',torso:'躯干',...labels};
  // Attachments are deliberately separate from the body visibility map.  A
  // weapon can be freely placed, or it can follow any stable joint while
  // retaining a local offset.  The same shape is also useful for shields,
  // props and later visual effects, so the core calls them attachments.
  const attachmentSocketIds = ['head','neck','hip','lsh','rsh','le','re','lw','rw','lh','rh','lk','rk','la','ra'];
  const attachmentModes = ['free','bone'];
  const ATTACHMENT_DEPTH_LAYERS = Object.freeze(['behind_body','between_far_and_torso','between_torso_and_near','in_front_of_body','follow_socket']);
  const ATTACHMENT_DEPTH_LAYER_LABELS = Object.freeze({
    behind_body:'全人后',
    between_far_and_torso:'躯干后（远肢前）',
    between_torso_and_near:'躯干前（近肢后）',
    in_front_of_body:'全人前',
    follow_socket:'跟随绑点深度'
  });
  const SOCKET_CHAIN_MAP = Object.freeze({
    lsh:'leftArm',le:'leftArm',lw:'leftArm',
    rsh:'rightArm',re:'rightArm',rw:'rightArm',
    lh:'leftLeg',lk:'leftLeg',la:'leftLeg',
    rh:'rightLeg',rk:'rightLeg',ra:'rightLeg'
  });
  const attachmentIdPattern = /^[A-Za-z0-9_-]{1,100}$/;
  function finiteOr(value,fallback){return Number.isFinite(Number(value))?Number(value):fallback;}
  function normalizeScale(value,fallback=1){const n=finiteOr(value,fallback);if(Math.abs(n)<.01)return n<0?-.01:.01;return clamp(n,-100,100);}
  function normalizeAttachmentTransform(value){
    const source=value&&typeof value==='object'?value:{};
    return {x:clamp(finiteOr(source.x,0),-10000,10000),y:clamp(finiteOr(source.y,0),-10000,10000),
      rotation:clamp(finiteOr(source.rotation,0),-100000,100000),scaleX:normalizeScale(source.scaleX,1),scaleY:normalizeScale(source.scaleY,1)};
  }
  // The gradient line uses normalized asset viewBox coordinates. Its start is
  // opaque and its end is transparent; the instance transform rotates both.
  function normalizeAttachmentGradient(value){
    const source=value&&typeof value==='object'?value:{},start=source.start&&typeof source.start==='object'?source.start:{},end=source.end&&typeof source.end==='object'?source.end:{};
    const first={x:clamp(finiteOr(start.x,0),0,1),y:clamp(finiteOr(start.y,.5),0,1)},last={x:clamp(finiteOr(end.x,1),0,1),y:clamp(finiteOr(end.y,.5),0,1)};
    if(Math.hypot(last.x-first.x,last.y-first.y)<.0001)return {enabled:source.enabled===true,start:{x:0,y:.5},end:{x:1,y:.5}};
    return {enabled:source.enabled===true,start:first,end:last};
  }
  function normalizeAttachment(value,index=0){
    const source=value&&typeof value==='object'?value:{};
    const rawId=typeof source.id==='string'&&attachmentIdPattern.test(source.id)?source.id:'attachment_'+index;
    const assetId=typeof source.assetId==='string'&&attachmentIdPattern.test(source.assetId)?source.assetId:'missing_asset';
    const kind=source.kind==='effect'?'effect':'weapon';
    const binding=source.binding&&typeof source.binding==='object'?source.binding:{};
    const mode=attachmentModes.includes(binding.mode)?binding.mode:'free';
    const socketId=mode==='bone'&&attachmentSocketIds.includes(binding.socketId)?binding.socketId:null;
    const pinToSocket=mode==='bone'&&binding.pinToSocket===true;
    const pivot=source.pivot&&typeof source.pivot==='object'?source.pivot:{};
    const zIndex=clamp(Math.round(finiteOr(source.zIndex,0)),-1000,1000);
    let depthLayer=ATTACHMENT_DEPTH_LAYERS.includes(source.depthLayer)?source.depthLayer:(zIndex<0?'behind_body':'in_front_of_body');
    if(depthLayer==='follow_socket'&&mode!=='bone')depthLayer='in_front_of_body';
    const normalizedTransform=normalizeAttachmentTransform(source.transform);
    if(pinToSocket){normalizedTransform.x=0;normalizedTransform.y=0;}
    return {id:rawId,assetId,kind,name:validName(source.name)?source.name:(kind==='effect'?'特效附件':'武器附件'),visible:source.visible!==false,locked:source.locked===true,
      binding:{mode,socketId,...(pinToSocket?{pinToSocket:true}:{})},transform:normalizedTransform,
      pivot:{x:clamp(finiteOr(pivot.x,.5),0,1),y:clamp(finiteOr(pivot.y,.5),0,1)},
      depthLayer,zIndex,flipX:source.flipX===true,flipY:source.flipY===true,
      opacity:clamp(finiteOr(source.opacity,1),0,1),gradient:normalizeAttachmentGradient(source.gradient)};
  }
  function resolveAttachmentDepthSlot(pose,attachment,j=null){
    const item=normalizeAttachment(attachment);
    if(item.depthLayer!=='follow_socket')return item.depthLayer;
    const socketId=item.binding?.mode==='bone'?item.binding.socketId:null;
    if(!socketId)return 'in_front_of_body';
    const points=j||rig(pose);
    const chainId=SOCKET_CHAIN_MAP[socketId];
    if(!chainId)return item.zIndex<0?'between_far_and_torso':'between_torso_and_near';
    const chain=chains[chainId];
    const gu=curveGeometry(pose,chain.upper,points),gl=curveGeometry(pose,chain.lower,points);
    const chainZ=((gu.a.z+gu.b.z)/2+(gl.a.z+gl.b.z)/2)/2;
    return (chainZ-points.hip.z)<-1.5?'between_far_and_torso':'in_front_of_body';
  }
  function normalizeAttachments(value){
    const source=Array.isArray(value)?value:[],ids=new Set();return source.slice(0,200).map((item,index)=>{
      const attachment=normalizeAttachment(item,index);let id=attachment.id,suffix=1;while(ids.has(id))id=attachment.id+'_'+suffix++;attachment.id=id;ids.add(id);return attachment;
    });
  }
  // A referenced pose owns every attachment on its keyframe, including
  // weapon placement. Independent frames keep their own complete snapshots.
  function linkedAttachments(_frameAttachments,sourceAttachments){
    return normalizeAttachments(sourceAttachments);
  }
  function socketAngle(pose,j,socketId){
    const point=j[socketId];if(!point)return 0;
    const endpoint=Object.entries(defs).find(([,definition])=>definition.b===socketId);
    if(endpoint){const vectorValue=vector(pose,endpoint[0]);return deg(Math.atan2(vectorValue.y,vectorValue.x));}
    if(socketId==='head'){return deg(Math.atan2(j.head.y-j.neck.y,j.head.x-j.neck.x));}
    if(socketId==='neck'||socketId==='hip'||socketId==='lsh'||socketId==='rsh'||socketId==='lh'||socketId==='rh')return deg(Math.atan2(j.neck.y-j.hip.y,j.neck.x-j.hip.x));
    return 0;
  }
  function socketTransform(pose,socketId){
    const j=rig(pose),point=j[socketId];if(!point)return {x:pose.x||0,y:pose.y||0,rotation:0};
    return {x:point.x,y:point.y,rotation:socketAngle(pose,j,socketId)};
  }
  function attachmentWorldTransform(pose,value){
    const attachment=normalizeAttachment(value),t=attachment.transform;
    if(attachment.binding.mode!=='bone')return {x:(pose.x||0)+t.x,y:(pose.y||0)+t.y,rotation:t.rotation,scaleX:t.scaleX,scaleY:t.scaleY};
    const socket=socketTransform(pose,attachment.binding.socketId);
    if(attachment.binding.pinToSocket===true)return {x:socket.x,y:socket.y,rotation:socket.rotation+t.rotation,scaleX:t.scaleX,scaleY:t.scaleY};
    const angle=rad(socket.rotation),cos=Math.cos(angle),sin=Math.sin(angle);
    return {x:socket.x+t.x*cos-t.y*sin,y:socket.y+t.x*sin+t.y*cos,rotation:socket.rotation+t.rotation,scaleX:t.scaleX,scaleY:t.scaleY};
  }
  function attachmentLocalFromWorld(pose,value,world){
    const attachment=normalizeAttachment(value),source=world&&typeof world==='object'?world:{},scaleX=normalizeScale(source.scaleX,attachment.transform.scaleX),scaleY=normalizeScale(source.scaleY,attachment.transform.scaleY);
    if(attachment.binding.mode!=='bone')return normalizeAttachmentTransform({x:finiteOr(source.x,pose.x||0)-(pose.x||0),y:finiteOr(source.y,pose.y||0)-(pose.y||0),rotation:finiteOr(source.rotation,attachment.transform.rotation),scaleX,scaleY});
    const socket=socketTransform(pose,attachment.binding.socketId);
    if(attachment.binding.pinToSocket===true)return normalizeAttachmentTransform({x:0,y:0,rotation:finiteOr(source.rotation,socket.rotation)-socket.rotation,scaleX,scaleY});
    const angle=rad(socket.rotation),dx=finiteOr(source.x,socket.x)-socket.x,dy=finiteOr(source.y,socket.y)-socket.y;
    return normalizeAttachmentTransform({x:dx*Math.cos(angle)+dy*Math.sin(angle),y:-dx*Math.sin(angle)+dy*Math.cos(angle),rotation:finiteOr(source.rotation,socket.rotation)-socket.rotation,scaleX,scaleY});
  }
  const MIRROR_SOCKET_MAP=Object.freeze({lsh:'rsh',rsh:'lsh',le:'re',re:'le',lw:'rw',rw:'lw',lh:'rh',rh:'lh',lk:'rk',rk:'lk',la:'ra',ra:'la'});
  const MIRROR_BONE_MAP=Object.freeze({lu:'ru',ru:'lu',ll:'rl',rl:'ll',lt:'rt',rt:'lt',ls:'rs',rs:'ls'});
  function cleanZero(value){return Object.is(value,-0)||value===0?0:value;}
  function mirrorPose(value){
    const source=value&&typeof value==='object'?value:base;
    const p=copy(source);
    const yaw=finiteOr(source.yaw,0);
    const nextYaw=cleanZero(wrapYaw(-yaw));
    const torso=finiteOr(source.torso,base.torso);
    const torsoPlane=finiteOr(source.torsoPlane,base.torsoPlane);
    const torsoCurve=finiteOr(source.torsoCurve,0);
    const torsoCurvePlane=finiteOr(source.torsoCurvePlane,yaw);
    let nextTorsoCurve=cleanZero(torsoCurve);
    let nextTorsoCurvePlane=nextYaw;
    if(torsoCurve){
      const axis=vector(source,'torso');
      const axisLength=Math.max(1e-8,Math.hypot(axis.x,axis.y,axis.z));
      const direction={x:axis.x/axisLength,y:axis.y/axisLength,z:axis.z/axisLength};
      const plane=rad(torsoCurvePlane-yaw);
      const guide={x:Math.cos(plane),y:0,z:Math.sin(plane)};
      const dot=guide.x*direction.x+guide.z*direction.z;
      const normalLength=Math.hypot(guide.x-dot*direction.x,-dot*direction.y,guide.z-dot*direction.z);
      nextTorsoCurvePlane=cleanZero(shortest(0,180-torsoCurvePlane));
      if(normalLength<1e-8)nextTorsoCurve=cleanZero(-torsoCurve);
    }
    p.x=cleanZero(finiteOr(source.x,0));
    p.y=cleanZero(finiteOr(source.y,0));
    p.yaw=nextYaw;
    p.torso=cleanZero(shortest(0,180-torso));
    p.torsoLen=finiteOr(source.torsoLen,bodyProfile.torsoLength);
    p.torsoPlane=cleanZero(shortest(0,-torsoPlane));
    p.torsoCurve=nextTorsoCurve;
    p.torsoCurvePlane=nextTorsoCurvePlane;
    p.head=cleanZero(-finiteOr(source.head,0));
    p.headPlane=cleanZero(shortest(0,-finiteOr(source.headPlane,base.headPlane)));
    p.leftArmPlane=cleanZero(shortest(0,-finiteOr(source.rightArmPlane,base.rightArmPlane)));
    p.rightArmPlane=cleanZero(shortest(0,-finiteOr(source.leftArmPlane,base.leftArmPlane)));
    p.leftLegPlane=cleanZero(shortest(0,-finiteOr(source.rightLegPlane,base.rightLegPlane)));
    p.rightLegPlane=cleanZero(shortest(0,-finiteOr(source.leftLegPlane,base.leftLegPlane)));
    p.lu=cleanZero(shortest(0,-finiteOr(source.ru,base.ru)));
    p.ru=cleanZero(shortest(0,-finiteOr(source.lu,base.lu)));
    p.ll=cleanZero(-finiteOr(source.rl,base.rl));
    p.rl=cleanZero(-finiteOr(source.ll,base.ll));
    p.lt=cleanZero(shortest(0,180-finiteOr(source.rt,base.rt)));
    p.rt=cleanZero(shortest(0,180-finiteOr(source.lt,base.lt)));
    p.ls=cleanZero(-finiteOr(source.rs,base.rs));
    p.rs=cleanZero(-finiteOr(source.ls,base.ls));
    for(const [left,right] of [['lu','ru'],['ll','rl'],['lt','rt'],['ls','rs']]){
      p[left+'Len']=finiteOr(source[right+'Len'],base[right+'Len']);
      p[right+'Len']=finiteOr(source[left+'Len'],base[left+'Len']);
      p[left+'Curve']=cleanZero(-finiteOr(source[right+'Curve'],0));
      p[right+'Curve']=cleanZero(-finiteOr(source[left+'Curve'],0));
    }
    return p;
  }
  function mirrorVisibility(value){
    const source=value&&typeof value==='object'?value:defaultVisibility();
    const next=copy(source);
    for(const [left,right] of [['lu','ru'],['ll','rl'],['lt','rt'],['ls','rs']]){
      next[left]=source[right]!==false;
      next[right]=source[left]!==false;
    }
    if(next.torso===undefined)next.torso=true;
    if(next.head===undefined)next.head=true;
    return next;
  }
  function mirrorAttachment(oldPose,mirroredPose,value){
    const sourcePose=oldPose&&typeof oldPose==='object'?oldPose:base;
    const targetPose=mirroredPose&&typeof mirroredPose==='object'?mirroredPose:mirrorPose(sourcePose);
    const item=normalizeAttachment(value);
    const originX=finiteOr(sourcePose.x,0);
    const world=attachmentWorldTransform(sourcePose,item);
    const mirroredWorld={
      x:cleanZero(2*originX-world.x),
      y:cleanZero(world.y),
      rotation:cleanZero(shortest(0,-(world.rotation||0))),
      scaleX:world.scaleX,
      scaleY:world.scaleY
    };
    const next=copy(item);
    next.flipX=!item.flipX;
    if(next.binding?.mode==='bone'&&next.binding.socketId){
      next.binding.socketId=MIRROR_SOCKET_MAP[next.binding.socketId]||next.binding.socketId;
    }
    const local=attachmentLocalFromWorld(targetPose,next,mirroredWorld);
    local.x=cleanZero(local.x);
    local.y=cleanZero(local.y);
    local.rotation=cleanZero(shortest(0,local.rotation));
    next.transform=local;
    return normalizeAttachment(next);
  }
  function mirrorSnapshot(value){
    const source=value&&typeof value==='object'?value:snapshot();
    const oldPose=source.pose&&typeof source.pose==='object'?source.pose:base;
    const pose=mirrorPose(oldPose);
    const visibility=mirrorVisibility(source.visibility);
    const attachments=Array.isArray(source.attachments)
      ? normalizeAttachments(source.attachments.map(item=>mirrorAttachment(oldPose,pose,item)))
      : [];
    return {pose,visibility,attachments};
  }
  function attachmentPairs(fromValue,toValue,progress){
    const a=normalizeAttachments(fromValue),b=normalizeAttachments(toValue),matches=new Map(),used=new Set();
    const match=predicate=>a.forEach((start,index)=>{
      if(matches.has(index))return;
      const target=b.findIndex((end,j)=>!used.has(j)&&predicate(start,end));
      if(target>=0){matches.set(index,target);used.add(target);}
    });
    // Separate saved poses can give the same SVG different instance IDs.
    // Match exact instances first, then pair remaining effects by asset ID.
    match((start,end)=>start.id===end.id&&start.kind===end.kind&&(start.kind!=='effect'||start.assetId===end.assetId));
    match((start,end)=>start.kind==='effect'&&end.kind==='effect'&&start.assetId===end.assetId);
    const pairs=a.map((start,index)=>({start,end:matches.has(index)?b[matches.get(index)]:null,startIndex:index,endIndex:matches.get(index)??Infinity}));
    b.forEach((end,index)=>{if(!used.has(index))pairs.push({start:null,end,startIndex:Infinity,endIndex:index});});
    if(progress>=1)pairs.sort((left,right)=>left.endIndex-right.endIndex||left.startIndex-right.startIndex);
    return pairs;
  }
  function blendedAttachment(start,end,progress,fadeProgress){
    const effect=(start||end)?.kind==='effect',atEnd=effect?fadeProgress>=1:progress>=1;
    if(effect&&((!start&&!atEnd)||(!end&&atEnd)))return null;
    const source=atEnd?(end||start):(start||end);
    if(!source)return null;
    const value=copy(source);
    if(effect){
      if(start&&!end){value.visible=start.visible!==false;value.opacity=start.opacity*(1-fadeProgress);}
      else if(!start){value.visible=end.visible!==false;}
      else if(start.visible!==false&&end.visible===false){value.visible=!atEnd;value.opacity=start.opacity*(1-fadeProgress);}
      else if(start.visible===false&&end.visible!==false){value.visible=atEnd;value.opacity=atEnd?end.opacity:start.opacity;}
      else{value.visible=atEnd?end.visible!==false:start.visible!==false;value.opacity=start.opacity+(end.opacity-start.opacity)*progress;}
    }else{
      value.visible=atEnd?(end?.visible!==false):(start?.visible!==false);
      if(!start&&!atEnd)value.visible=false;
      if(start&&!end&&atEnd)value.visible=false;
      if(start&&end)value.opacity=start.opacity+(end.opacity-start.opacity)*progress;
    }
    if(start&&end){
      value.transform=normalizeAttachmentTransform({
        x:start.transform.x+(end.transform.x-start.transform.x)*progress,
        y:start.transform.y+(end.transform.y-start.transform.y)*progress,
        rotation:start.transform.rotation+shortest(start.transform.rotation,end.transform.rotation)*progress,
        scaleX:start.transform.scaleX+(end.transform.scaleX-start.transform.scaleX)*progress,
        scaleY:start.transform.scaleY+(end.transform.scaleY-start.transform.scaleY)*progress});
      if(value.binding?.mode==='bone'&&!(start.binding?.pinToSocket===true&&end.binding?.pinToSocket===true)){
        delete value.binding.pinToSocket;
      }
    }
    return value;
  }
  function interpolateAttachmentStates(fromValue,toValue,u,fadeU=u){
    const progress=clamp(u,0,1),fadeProgress=clamp(fadeU,0,1),result=[];
    for(const {start,end} of attachmentPairs(fromValue,toValue,fadeProgress)){
      const value=blendedAttachment(start,end,progress,fadeProgress);
      if(value)result.push(value);
    }
    return result;
  }
  // This is the render-facing interpolation. When both keyframes bind an
  // attachment to the same bone socket, evaluate its world transform on the
  // real-time interpolated pose so weapons stay glued to swinging limbs.
  // When bindings differ, interpolate endpoint world transforms so changing
  // bindings cannot make an attachment jump.
  function interpolateAttachments(fromPose,fromValue,toPose,toValue,u,fadeU=u,currentPose=null){
    const progress=clamp(u,0,1),fadeProgress=clamp(fadeU,0,1),result=[];
    let poseAtProgress=currentPose||null;
    for(const {start,end} of attachmentPairs(fromValue,toValue,fadeProgress)){
      const value=blendedAttachment(start,end,progress,fadeProgress);if(!value)continue;
      const sameBoneSocket=Boolean(start&&end&&start.binding.mode==='bone'&&end.binding.mode==='bone'&&start.binding.socketId&&start.binding.socketId===end.binding.socketId);
      if(sameBoneSocket){
        if(!poseAtProgress)poseAtProgress=interpolate(fromPose,toPose,progress);
        value.world=attachmentWorldTransform(poseAtProgress,value);
      }else{
        const startWorld=start?attachmentWorldTransform(fromPose,start):null,endWorld=end?attachmentWorldTransform(toPose,end):null,fromWorld=startWorld||endWorld,toWorld=endWorld||startWorld;
        value.world={x:fromWorld.x+(toWorld.x-fromWorld.x)*progress,y:fromWorld.y+(toWorld.y-fromWorld.y)*progress,
          rotation:fromWorld.rotation+shortest(fromWorld.rotation,toWorld.rotation)*progress,
          scaleX:fromWorld.scaleX+(toWorld.scaleX-fromWorld.scaleX)*progress,scaleY:fromWorld.scaleY+(toWorld.scaleY-fromWorld.scaleY)*progress};
      }
      result.push(value);
    }
    return result.sort((left,right)=>(left.zIndex||0)-(right.zIndex||0));
  }
  // Resolve the current attachment snapshot and render-facing world transforms
  // from one timeline segment. Keeping this as a pure function gives the
  // editor, playback preview and combat adapter one shared boundary.
  function evaluateAttachments(frame={},fromFrame=frame,toFrame=frame,progress=0,fadeProgress=progress){
    const current=frame&&typeof frame==='object'?frame:{},from=fromFrame&&typeof fromFrame==='object'?fromFrame:current,to=toFrame&&typeof toFrame==='object'?toFrame:current,p=clamp(Number.isFinite(Number(progress))?Number(progress):0,0,1),fade=clamp(Number.isFinite(Number(fadeProgress))?Number(fadeProgress):p,0,1),fromPose=from.pose||current.pose||base,toPose=to.pose||current.pose||fromPose,fromAttachments=from.attachments||current.attachments||[],toAttachments=to.attachments||current.attachments||fromAttachments;
    return {attachments:interpolateAttachmentStates(fromAttachments,toAttachments,p,fade),attachmentTransforms:interpolateAttachments(fromPose,fromAttachments,toPose,toAttachments,p,fade,current.pose||null)};
  }
  const defaultVisibility = () => Object.fromEntries(Object.keys(layerLabels).map(k => [k,true]));
  const snapshot = (pose = base, visibility = defaultVisibility(), attachments = []) => ({pose:copy(pose),visibility:copy(visibility),attachments:normalizeAttachments(attachments)});
  function defaultTimeline(){return {
    schemaVersion:2,name:'新动作',duration:1500,timeBasis:TIMELINE_BASIS,
    playback:{loop:'none',endPolicy:'hold',speed:1},
    frames:[{id:'frame_0',u:0,...snapshot(),poseId:null,position:{progress:0,lateral:0,vertical:0},transition:{type:'smooth',peak:.5,strength:1}}],
    rootMotion:{mode:'none',basis:'body_height',points:[{u:0,progress:0,lateral:0,vertical:0,transition:{type:'smooth',peak:.5,strength:1}}]},
    markers:[],effects:[],proceduralEffects:[],previewContext:defaultPreviewContext()
  };}
  function defaultTimelineAction(id='timeline_default',timeline=defaultTimeline()){
    const value=copy(timeline);return {id,name:value.name,parentId:null,category:null,timeline:value};
  }
  function hasHitReactionFrames(timeline){
    const frames=timeline?.frames||[];
    const systemFrames=frames.filter(frame=>frame.systemKey!==undefined);
    return systemFrames.length===HIT_REACTION_FRAMES.length&&HIT_REACTION_FRAMES.every(spec=>
      systemFrames.some(frame=>frame.systemKey===spec.key&&frame.u===spec.u));
  }
  function hitReactionSourceUs(timeline){
    const frames=timeline.frames||[];
    if(frames.length>=4)return [frames[0].u,frames[1].u,frames[2].u,frames[frames.length-1].u];
    if(frames.length===3){
      const recovery=Math.round(frames[1].u+(frames[2].u-frames[1].u)*(65/235));
      return [frames[0].u,frames[1].u,recovery,frames[2].u];
    }
    const first=frames[0]?.u||0,last=frames[frames.length-1]?.u??first,span=last-first;
    return [first,Math.round(first+span*65/300),Math.round(first+span*130/300),last];
  }
  function normalizeHitReactionTimeline(value){
    const timeline=upgradeTimeline(value);
    if(hasHitReactionFrames(timeline)){
      timeline.duration=HIT_REACTION_DURATION;
      timeline.playback={...timeline.playback,loop:'none',speed:1};
      return timeline;
    }
    const sourceUs=hitReactionSourceUs(timeline);
    const oldFrames=timeline.frames;
    timeline.frames=HIT_REACTION_FRAMES.map((spec,index)=>{
      const sampled=frameAtProgressNormalized(timeline,sourceUs[index]);
      return {id:'hit_'+spec.key,u:spec.u,systemKey:spec.key,
        ...snapshot(sampled.pose,sampled.visibility,sampled.attachments),poseId:sampled.poseId||null,
        position:normalizeKeyframePosition(sampled.position),transition:normalizeTransition(sampled.from?.transition)};
    });
    for(const marker of timeline.markers||[]){
      if(!marker.frameId)continue;
      const oldFrame=oldFrames.find(frame=>frame.id===marker.frameId);
      if(!oldFrame){delete marker.frameId;continue;}
      let nearest=0;
      for(let index=1;index<sourceUs.length;index++)if(Math.abs(oldFrame.u-sourceUs[index])<Math.abs(oldFrame.u-sourceUs[nearest]))nearest=index;
      marker.frameId=timeline.frames[nearest].id;marker.u=timeline.frames[nearest].u;
    }
    timeline.markers.sort((left,right)=>left.u-right.u);
    timeline.duration=HIT_REACTION_DURATION;
    timeline.playback={...timeline.playback,loop:'none',speed:1};
    return timeline;
  }
  function normalizeHitReactionAction(action){
    const next={...action,reactionProfile:HIT_REACTION_PROFILE,
      reactionRegion:HIT_REGIONS.includes(action?.reactionRegion)?action.reactionRegion:DEFAULT_HIT_REGION};
    next.timeline=normalizeHitReactionTimeline(action.timeline);
    return next;
  }
  function normalizeOptionalReactionAction(action){
    const next={...action,timeline:upgradeTimeline(action.timeline)};delete next.reactionProfile;
    if(HIT_REGIONS.includes(action?.reactionRegion))next.reactionRegion=action.reactionRegion;
    else delete next.reactionRegion;
    next.timeline.frames=next.timeline.frames.map(frame=>{const value={...frame};delete value.systemKey;return value;});
    return next;
  }
  function stripHitReactionAction(action){
    const next={...action,timeline:upgradeTimeline(action.timeline)};delete next.reactionProfile;
    delete next.reactionRegion;
    next.timeline.frames=next.timeline.frames.map(frame=>{const value={...frame};delete value.systemKey;return value;});
    return next;
  }
  function defaultLibrary() {
    const timeline=defaultTimeline();
    return {schemaVersion:1,proportionVersion:PROPORTION_VERSION,rootVisible:true,nodes:[],draft:{...snapshot(),name:'未命名姿势',parentId:null,sourceId:null},
      editor:{groundMode:'auto',groundY:footBottom(base),showReference:false,referenceSource:'default',referencePoseId:null,zoomPercent:100,zoomOffsetX:0,zoomOffsetY:0,allowFullYaw:false},
      timeline,activeTimelineId:'timeline_default',timelineGroups:[],timelineActions:[defaultTimelineAction('timeline_default',timeline)],
      timelineEffectCatalog:{groups:[],items:[]}};
  }
  function migrateLegacySnapshot(value) {
    if(!value?.pose||typeof value.pose!=='object')return;
    const pose=value.pose,oldPose=copy(pose);
    // Older profile data predates editable torso length. Ignore any synthetic
    // default carried by an in-memory fixture when measuring its old skeleton.
    delete oldPose.torsoLen;
    const oldRig=rigWithProfile(oldPose,legacyBodyProfile);
    for(const bone of boneKeys){const key=bone+'Len';if(Number.isFinite(pose[key]))pose[key]=Math.max(.00001,Number((pose[key]*bodyProfile[key]/legacyBodyProfile[key]).toFixed(8)));}
    pose.torsoLen=bodyProfile.torsoLength;
    // Preserve each frame's foot height, including intentional airborne frames.
    if(value.visibility?.ls!==false||value.visibility?.rs!==false){
      const oldFoot=footBottomWithProfile(oldPose,value.visibility,165,legacyBodyProfile),newFoot=footBottom(pose,value.visibility);
      if(Number.isFinite(oldFoot)&&Number.isFinite(newFoot))pose.y+=oldFoot-newFoot;
    }
    const newRig=rig(pose);
    // Free weapons near a wrist follow it; detached ones retain their world position.
    if(!Array.isArray(value.attachments))return;
    value.attachments.forEach((item,index)=>{
      if(!item||typeof item!=='object')return;
      const attachment=normalizeAttachment(item,index);
      if(attachment.binding.mode==='bone')return;
      const world=attachmentWorldTransform(oldPose,attachment),left=Math.hypot(world.x-oldRig.lw.x,world.y-oldRig.lw.y),right=Math.hypot(world.x-oldRig.rw.x,world.y-oldRig.rw.y);
      const hand=left<=right?'lw':'rw';
      const target=Math.min(left,right)<=40?{x:world.x+newRig[hand].x-oldRig[hand].x,y:world.y+newRig[hand].y-oldRig[hand].y}:world;
      item.transform={...attachment.transform,x:target.x-pose.x,y:target.y-pose.y};
    });
  }
  function migrateLegacyProportions(lib) {
    migrateLegacySnapshot(lib.draft);
    for(const node of lib.nodes||[])if(node?.type==='pose')migrateLegacySnapshot(node.snapshot);
    for(const frame of lib.timeline?.frames||[])migrateLegacySnapshot(frame);
    for(const action of lib.timelineActions||[])for(const frame of (action?.timeline||action)?.frames||[])migrateLegacySnapshot(frame);
    lib.proportionVersion=PROPORTION_VERSION;
  }
  // Migrate only stored snapshots before defaults can synthesize new-profile frames.
  function fillLibraryDefaults(lib) {
    const fill=s=>{if(s?.pose&&typeof s.pose==='object'){
      if(s.pose.torsoLen===undefined)s.pose.torsoLen=bodyProfile.torsoLength;
      if(s.pose.torsoCurve===undefined)s.pose.torsoCurve=0;
      if(s.pose.torsoCurvePlane===undefined)s.pose.torsoCurvePlane=s.pose.yaw;
      for(const bone of boneKeys)if(s.pose[bone+'Curve']===undefined)s.pose[bone+'Curve']=0;
    }if(s&&typeof s==='object')s.attachments=normalizeAttachments(s.attachments);};
    fill(lib.draft);for(const n of lib.nodes||[])if(n.type==='pose')fill(n.snapshot);
    const poses=new Map((lib.nodes||[]).filter(n=>n.type==='pose').map(n=>[n.id,n]));
    const sameValues=(left,right)=>Boolean(left&&right)&&Object.keys(left).length===Object.keys(right).length&&Object.keys(left).every(key=>left[key]===right[key]);
    // The working action can contain an autosaved, unsaved bone edit. Preserve
    // that draft as an independent frame before following source poses.
    const activeStored=(lib.timelineActions||[]).find(action=>action.id===lib.activeTimelineId);
    const storedFrames=new Map(((activeStored?.timeline||activeStored)?.frames||[]).map(frame=>[frame.u??frame.t,frame]));
    for(const frame of lib.timeline?.frames||[]){
      const stored=storedFrames.get(frame.u??frame.t);
      const source=poses.get(frame.poseId);
      if(!source||stored?.poseId!==frame.poseId||frame.poseLink===true)continue;
      const differsFromSaved=!sameValues(frame.pose,stored.pose)||!sameValues(frame.visibility,stored.visibility);
      const differsFromSource=!sameValues(frame.pose,source.snapshot.pose)||!sameValues(frame.visibility,source.snapshot.visibility);
      if(differsFromSaved&&differsFromSource)frame.poseId=null;
    }
    const fillFrame=frame=>{
      fill(frame);
      delete frame.poseLink;
      const source=poses.get(frame.poseId);
      // A valid poseId follows the saved pose and attachments. An orphan keeps its
      // last playable snapshot but is no longer presented as a live reference.
      if(source){frame.pose=copy(source.snapshot.pose);frame.visibility=copy(source.snapshot.visibility);frame.attachments=linkedAttachments(frame.attachments,source.snapshot.attachments);}
      else if(typeof frame.poseId==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(frame.poseId))frame.poseId=null;
    };
    const timeline=upgradeTimeline(lib.timeline);
    lib.timeline=timeline;for(const f of timeline.frames||[])fillFrame(f);
    if(lib.timelineGroups===undefined)lib.timelineGroups=[];
    if(lib.timelineEffectCatalog===undefined)lib.timelineEffectCatalog={groups:[],items:[]};
    if(lib.timelineEffectCatalog&&Array.isArray(lib.timelineEffectCatalog.groups)){
      for(const group of lib.timelineEffectCatalog.groups){
        if(group&&group.parentId===undefined)group.parentId=null;
      }
    }
    const rawActions=Array.isArray(lib.timelineActions)?lib.timelineActions:[];
    const actions=[],ids=new Set();
    rawActions.forEach((item,index)=>{
      const value=upgradeTimeline(item?.timeline||item),rawId=typeof item?.id==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(item.id)?item.id:'timeline_legacy_'+index;
      let id=rawId;let suffix=1;while(ids.has(id))id=rawId+'_'+suffix++;
      ids.add(id);for(const f of value.frames||[])fillFrame(f);
      const activeRole=item?.category==='active'&&ACTIVE_TIMELINE_ROLES.includes(item?.activeRole)?item.activeRole:undefined;
      const weaponCategories=normalizeActionWeaponCategories(item?.weaponCategories);
      let action={id,name:validName(item?.name)?item.name:value.name,parentId:item?.parentId===undefined?null:item.parentId,category:item?.category===undefined?null:item.category,...(activeRole!==undefined?{activeRole}:{}),...(item?.reactionRegion!==undefined?{reactionRegion:item.reactionRegion}:{}),...(weaponCategories.length?{weaponCategories}:{}),timeline:value};
      if(action.category==='hit')action=normalizeHitReactionAction(action);
      else if(OPTIONAL_REACTION_REGION_CATEGORIES.includes(action.category)){
        if(item?.reactionProfile!==undefined||action.reactionRegion!==undefined)action=normalizeOptionalReactionAction(action);
      }else if(item?.reactionProfile!==undefined||item?.reactionRegion!==undefined)action=stripHitReactionAction(action);
      actions.push(action);
    });
    if(!actions.length){actions.push(defaultTimelineAction('timeline_default',timeline));ids.add('timeline_default');}
    let active=typeof lib.activeTimelineId==='string'&&ids.has(lib.activeTimelineId)?lib.activeTimelineId:actions[0].id;
    if(!actions.some(action=>action.id===active)){active=actions[0].id;}
    const activeAction=actions.find(action=>action.id===active);
    if(activeAction?.category==='hit')lib.timeline=normalizeHitReactionTimeline(lib.timeline);
    lib.timelineActions=actions.slice(0,MAX_TIMELINE_ACTIONS);lib.activeTimelineId=active;
    if(lib.editor===undefined)lib.editor={groundMode:'auto',groundY:footBottom(lib.draft.pose,lib.draft.visibility),showReference:false};
    if(lib.editor&&typeof lib.editor==='object')for(const key of ['zoomPercent','zoomOffsetX','zoomOffsetY'])if(lib.editor[key]===undefined)lib.editor[key]=key==='zoomPercent'?100:0;
    if(lib.editor&&typeof lib.editor==='object'){
      if(lib.editor.referenceSource===undefined)lib.editor.referenceSource='default';
      if(lib.editor.referencePoseId===undefined)lib.editor.referencePoseId=null;
      if(lib.editor.allowFullYaw===undefined)lib.editor.allowFullYaw=false;
    }
    return lib;
  }
  function upgradeLibrary(value) {
    const lib=copy(value);
    if(lib?.proportionVersion===undefined||lib.proportionVersion===1)migrateLegacyProportions(lib);
    assert(lib?.proportionVersion===PROPORTION_VERSION,'火柴人体型版本无效');
    return fillLibraryDefaults(lib);
  }
  function assert(condition, message) { if (!condition) throw new Error(message); }
  function validatePose(p) {
    assert(p && typeof p === 'object', '缺少骨骼姿势');
    for (const k of Object.keys(base)) {
      if((k.endsWith('Curve')||k==='torsoLen'||k==='torsoCurvePlane')&&p[k]===undefined)continue;
      assert(typeof p[k] === 'number' && Number.isFinite(p[k]), '骨骼数值无效：'+k);
      const limit = k.endsWith('Curve') ? .3 : k.endsWith('Len') ? 1900 : (k==='x'||k==='y') ? 10000 : 100000;
      assert(Math.abs(p[k]) <= limit && (!k.endsWith('Len') || p[k] >= .00001), '骨骼数值超出范围：'+k);
    }
    assert(p.yaw >= -180 && p.yaw <= 180, '转向必须在 -180° 到 +180° 之间');
  }
  function validateSnapshot(s) {
    validatePose(s?.pose);
    assert(s.visibility && Object.keys(layerLabels).every(k=>typeof s.visibility[k]==='boolean'), '身体部件显隐数据不完整');
    assert(Array.isArray(s.attachments) && s.attachments.length<=200, '附件数量无效');
    const ids=new Set();for(const attachment of s.attachments){
      assert(attachment&&attachmentIdPattern.test(attachment.id)&&!ids.has(attachment.id),'附件编号重复或无效');ids.add(attachment.id);
      assert(attachmentIdPattern.test(attachment.assetId),'附件资源编号无效');
      assert(['weapon','effect'].includes(attachment.kind),'附件类型无效');
      assert(validName(attachment.name),'附件名称不能为空或超过 80 字');
      assert(typeof attachment.visible==='boolean'&&typeof attachment.flipX==='boolean'&&typeof attachment.flipY==='boolean','附件显隐或镜像状态无效');
      assert(typeof attachment.locked==='boolean','附件锁定状态无效');
      assert(attachment.binding&&attachmentModes.includes(attachment.binding.mode),'附件绑定模式无效');
      assert(attachment.binding.pinToSocket===undefined||typeof attachment.binding.pinToSocket==='boolean','附件贴紧挂点状态无效');
      if(attachment.binding.mode==='bone')assert(attachmentSocketIds.includes(attachment.binding.socketId),'附件骨骼挂点无效');
      else assert(attachment.binding.socketId===null&&!attachment.binding.pinToSocket,'自由附件不能包含骨骼挂点或贴紧状态');
      const transform=attachment.transform;assert(transform&&['x','y','rotation','scaleX','scaleY'].every(key=>Number.isFinite(transform[key])),'附件变换数据无效');
      assert(Math.abs(transform.x)<=10000&&Math.abs(transform.y)<=10000&&Math.abs(transform.rotation)<=100000&&Math.abs(transform.scaleX)>=.01&&Math.abs(transform.scaleX)<=100&&Math.abs(transform.scaleY)>=.01&&Math.abs(transform.scaleY)<=100,'附件变换超出范围');
      assert(attachment.pivot&&Number.isFinite(attachment.pivot.x)&&Number.isFinite(attachment.pivot.y)&&attachment.pivot.x>=0&&attachment.pivot.x<=1&&attachment.pivot.y>=0&&attachment.pivot.y<=1,'附件枢轴无效');
      assert(ATTACHMENT_DEPTH_LAYERS.includes(attachment.depthLayer),'附件遮挡层级无效');
      assert(attachment.depthLayer!=='follow_socket'||attachment.binding.mode==='bone','自由附件不能跟随绑点深度');
      assert(Number.isInteger(attachment.zIndex)&&attachment.zIndex>=-1000&&attachment.zIndex<=1000,'附件层级无效');
      assert(Number.isFinite(attachment.opacity)&&attachment.opacity>=0&&attachment.opacity<=1,'特效透明度无效');
      const gradient=attachment.gradient;
      assert(gradient&&typeof gradient.enabled==='boolean'&&['start','end'].every(key=>gradient[key]&&['x','y'].every(axis=>Number.isFinite(gradient[key][axis])&&gradient[key][axis]>=0&&gradient[key][axis]<=1)),'特效渐变方向无效');
    }
  }
  function validName(value) { return typeof value === 'string' && value.trim().length > 0 && value.length <= 80; }
  function validateLibrary(lib) {
    assert(lib?.schemaVersion===1 && lib.proportionVersion===PROPORTION_VERSION && Array.isArray(lib.nodes) && lib.nodes.length<=10000, '火柴人库格式或版本无效');
    assert(typeof lib.rootVisible==='boolean','缺少总显隐状态');
    assert(lib.editor&&['auto','locked'].includes(lib.editor.groundMode)&&Number.isFinite(lib.editor.groundY)&&Math.abs(lib.editor.groundY)<=20000&&typeof lib.editor.showReference==='boolean','参考线或默认体型参考设置无效');
    assert(Number.isInteger(lib.editor.zoomPercent)&&lib.editor.zoomPercent>=25&&lib.editor.zoomPercent<=400&&['zoomOffsetX','zoomOffsetY'].every(k=>Number.isFinite(lib.editor[k])&&Math.abs(lib.editor[k])<=20),'视图缩放设置无效（25%～400%）');
    const nodes = new Map();
    for (const n of lib.nodes) {
      assert(n && /^[A-Za-z0-9_-]{1,100}$/.test(n.id) && !nodes.has(n.id),'分组或姿势编号无效或重复');
      assert(['group','pose'].includes(n.type) && validName(n.name),'分组或姿势名称无效（1～80 字）');
      assert(typeof n.visible==='boolean' && (n.parentId===null || typeof n.parentId==='string'),'分组或姿势属性无效');
      if(n.type==='group') assert(typeof n.expanded==='boolean','缺少分组展开状态');
      else validateSnapshot(n.snapshot);
      nodes.set(n.id,n);
    }
    for (const n of lib.nodes) {
      let parent=n.parentId,seen=new Set([n.id]);
      while(parent!==null) {
        const p=nodes.get(parent);
        assert(p?.type==='group' && !seen.has(parent),'分组引用无效或出现循环嵌套');
        seen.add(parent); assert(seen.size<=(n.type==='group'?32:33),'分组最多支持 32 层'); parent=p.parentId;
      }
    }
    assert(typeof lib.editor.allowFullYaw==='boolean','360° 转向开关设置无效');
    assert(['default','pose'].includes(lib.editor.referenceSource),'参考来源无效');
    assert(lib.editor.referencePoseId===null||nodes.get(lib.editor.referencePoseId)?.type==='pose','参考姿势不存在');
    assert(lib.editor.referenceSource!=='pose'||nodes.get(lib.editor.referencePoseId)?.type==='pose','请选择已保存的参考姿势');
    validateSnapshot(lib.draft);
    assert(validName(lib.draft.name),'姿势名称不能为空或超过 80 字');
    assert(lib.draft.parentId===null || nodes.get(lib.draft.parentId)?.type==='group','保存分组不存在');
    assert(lib.draft.sourceId===null || nodes.get(lib.draft.sourceId)?.type==='pose','当前姿势引用不存在');
    validateTimeline(lib.timeline);
    assert(Array.isArray(lib.timelineGroups)&&lib.timelineGroups.length<=MAX_TIMELINE_GROUPS,'动作分组格式无效');
    const timelineGroupIds=new Set();
    for(const group of lib.timelineGroups){
      assert(group&&/^[A-Za-z0-9_-]{1,100}$/.test(group.id)&&!timelineGroupIds.has(group.id),'动作分组编号无效或重复');
      assert(validName(group.name)&&typeof group.expanded==='boolean','动作分组名称或展开状态无效');
      timelineGroupIds.add(group.id);
    }
    const effectCatalog=lib.timelineEffectCatalog;
    assert(effectCatalog&&Array.isArray(effectCatalog.groups)&&effectCatalog.groups.length<=200&&
      Array.isArray(effectCatalog.items)&&effectCatalog.items.length<=2000,'时间轴特效素材库格式无效');
    const effectGroups=new Map();for(const group of effectCatalog.groups){
      assert(group&&TIMELINE_ID_PATTERN.test(group.id)&&!effectGroups.has(group.id)&&validName(group.name)&&
        typeof group.expanded==='boolean'&&(group.parentId===undefined||group.parentId===null||typeof group.parentId==='string'),
        '时间轴特效素材分组无效');effectGroups.set(group.id,group);
    }
    for(const group of effectCatalog.groups){
      let parent=group.parentId??null,seen=new Set([group.id]);
      while(parent!==null){
        const p=effectGroups.get(parent);
        assert(p&&!seen.has(parent),'时间轴特效素材分组引用无效或出现循环嵌套');
        seen.add(parent);assert(seen.size<=32,'时间轴特效素材分组最多支持 32 层');parent=p.parentId??null;
      }
    }
    const effectAssetIds=new Set();for(const item of effectCatalog.items){
      assert(item&&TIMELINE_ID_PATTERN.test(item.assetId)&&!effectAssetIds.has(item.assetId)&&
        (item.groupId===null||effectGroups.has(item.groupId)),'时间轴特效素材归组无效');effectAssetIds.add(item.assetId);
    }
    assert(Array.isArray(lib.timelineActions)&&lib.timelineActions.length>=1&&lib.timelineActions.length<=MAX_TIMELINE_ACTIONS,'动作列表格式无效');
    const actionIds=new Set();
    for(const action of lib.timelineActions){
      assert(action&&/^[A-Za-z0-9_-]{1,100}$/.test(action.id)&&!actionIds.has(action.id)&&!timelineGroupIds.has(action.id),'动作编号无效或重复');
      assert(validName(action.name),'动作名称不能为空或超过 80 字');
      assert(action.parentId===undefined||action.parentId===null||timelineGroupIds.has(action.parentId),'动作分组引用无效');
      assert(action.category===null||action.category===LEGACY_TIMELINE_ACTION_CATEGORY||TIMELINE_ACTION_CATEGORIES.includes(action.category),'动作类别无效');
      if(action.activeRole!==undefined){
        assert(action.category==='active'&&ACTIVE_TIMELINE_ROLES.includes(action.activeRole),'主动动作类型无效');
      }
      if(action.category==='active'&&['startup','recovery'].includes(action.activeRole)){
        assert(!(action.timeline?.markers||[]).some(marker=>marker.kind==='impact'),'起手与收招片段不能包含攻击点');
      }
      if(action.category==='hit'){
        assert(action.reactionProfile===HIT_REACTION_PROFILE,'受击动作格式无效');
        assert(HIT_REGIONS.includes(action.reactionRegion),'受击动作部位无效');
        assert(action.timeline.duration===HIT_REACTION_DURATION&&action.timeline.playback.speed===1&&action.timeline.playback.loop==='none','受击动作固定为 300 ms、1 倍速且不循环');
        assert(hasHitReactionFrames(action.timeline),'受击动作缺少固定系统帧');
      }else if(OPTIONAL_REACTION_REGION_CATEGORIES.includes(action.category)){
        assert(action.reactionRegion===undefined||HIT_REGIONS.includes(action.reactionRegion),'闪避或招架动作部位无效');
      }else{
        assert(action.reactionRegion===undefined,'非受动反应动作不能设置部位');
      }
      if(action.weaponCategories!==undefined){
        assert(Array.isArray(action.weaponCategories)&&action.weaponCategories.every(cat=>ACTION_WEAPON_CATEGORIES.includes(cat))&&new Set(action.weaponCategories).size===action.weaponCategories.length,'动作适用武器类别无效');
      }
      validateTimeline(action.timeline);actionIds.add(action.id);
    }
    assert(typeof lib.activeTimelineId==='string'&&actionIds.has(lib.activeTimelineId),'当前动作不存在');
    return lib;
  }
  function effectiveVisible(lib,id) {
    if(!lib.rootVisible)return false;
    let n=lib.nodes.find(n=>n.id===id);
    while(n) {if(!n.visible)return false;n=lib.nodes.find(p=>p.id===n.parentId);}
    return true;
  }
  function descendants(lib,id) {
    const ids=new Set([id]);let changed=true;
    while(changed){changed=false;for(const n of lib.nodes)if(ids.has(n.parentId)&&!ids.has(n.id)){ids.add(n.id);changed=true;}}
    return ids;
  }
  function pathName(lib,id) {
    const parts=[];let n=lib.nodes.find(n=>n.id===id);
    while(n){parts.unshift(n.name);n=lib.nodes.find(p=>p.id===n.parentId);}
    return parts.join(' / ');
  }
  function wrapYaw(value) {
    if (!Number.isFinite(value)) return 0;
    if (value >= -180 && value <= 180) return value;
    const wrapped = ((value + 180) % 360 + 360) % 360 - 180;
    return wrapped === -180 && value > 0 ? 180 : wrapped;
  }
  function interpolate(a,b,u) {
    const p={},progress=clamp(u,0,1);
    for(const k of Object.keys(base)){
      const start=a[k]??(k==='torsoLen'?bodyProfile.torsoLength:k==='torsoCurvePlane'?a.yaw:0),end=b[k]??(k==='torsoLen'?bodyProfile.torsoLength:k==='torsoCurvePlane'?b.yaw:0);
      if(k==='yaw'){
        const delta=Math.abs(end-start)>180?shortest(start,end):(end-start);
        p.yaw=wrapYaw(start+delta*progress);
      }else{
        p[k]=start+(angleKeys.includes(k)?shortest(start,end):end-start)*progress;
      }
    }
    return p;
  }
  function normalizeTransition(value){
    const transition=value&&typeof value==='object'?value:{};
    const type=['linear','smooth','peak','hold'].includes(transition.type)?transition.type:'smooth';
    return {type,peak:clamp(Number.isFinite(transition.peak)?transition.peak:.5,.05,.95),strength:clamp(Number.isFinite(transition.strength)?transition.strength:1,0,1)};
  }
  function normalizeKeyframePosition(value){
    const source=value&&typeof value==='object'?value:{};
    return {progress:clamp(Number.isFinite(source.progress)?source.progress:0,-10,10),lateral:clamp(Number.isFinite(source.lateral)?source.lateral:0,-10,10),vertical:clamp(Number.isFinite(source.vertical)?source.vertical:0,-10,10)};
  }
  // Frame ids are stable while their u values move. Give old frames ids only
  // when authoring linked impacts, so merely reading old actions changes no JSON.
  function ensureTimelineFrameIds(timeline){
    const frames=Array.isArray(timeline?.frames)?timeline.frames:[],used=new Set(frames.map(frame=>frame?.id).filter(id=>typeof id==='string'&&TIMELINE_ID_PATTERN.test(id)));
    let next=0;
    for(const frame of frames){
      if(typeof frame.id==='string'&&TIMELINE_ID_PATTERN.test(frame.id))continue;
      let id;do{id='frame_'+next++;}while(used.has(id));
      frame.id=id;used.add(id);
    }
    return timeline;
  }
  function normalizePreviewContext(value){
    const source=value&&typeof value==='object'?value:{};
    const defaults=defaultPreviewContext(),rawAnchors=source.anchors&&typeof source.anchors==='object'?source.anchors:{};
    const anchor=(key,defaultValue)=>{
      const input=rawAnchors[key]&&typeof rawAnchors[key]==='object'?rawAnchors[key]:{};
      return {id:defaultValue.id,label:typeof input.label==='string'&&input.label.trim()?input.label.trim():defaultValue.label,side:defaultValue.side,
        x:defaultValue.x,y:defaultValue.y,
        facing:defaultValue.facing,visible:input.visible!==false,locked:true};
    };
    const guides=source.guides&&typeof source.guides==='object'?source.guides:{};
    return {presetId:['duel_melee','duel_mid','ranged','aoe'].includes(source.presetId)?source.presetId:defaults.presetId,
      referenceActionId:typeof source.referenceActionId==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(source.referenceActionId)?source.referenceActionId:null,
      ...(STRIKE_ANCHOR_MODES.includes(source.anchorMode)?{anchorMode:source.anchorMode}:{}),
      anchors:{actor:anchor('actor',defaults.anchors.actor),target:anchor('target',defaults.anchors.target)},
      guides:{ground:guides.ground!==false,distance:guides.distance!==false,path:guides.path!==false,grid:guides.grid===true,formation:guides.formation===true,previousKeyframe:guides.previousKeyframe===true,referenceAction:guides.referenceAction===true}};
  }
  function legacyUntypedAttackPoint(marker){
    const point=marker?.payload?.point;
    return marker?.kind==='impact'&&point?.space==='actor_local'&&Number.isFinite(point.x)&&Number.isFinite(point.y)&&marker.payload.attackType===undefined;
  }
  function attackPointType(marker){return marker?.payload?.attackType==='ranged'?'ranged':'melee';}
  function attackPointRegion(marker){
    const point=marker?.payload?.point;
    if(point?.space!=='actor_local'||attackPointType(marker)!=='melee')return null;
    return HIT_REGIONS.includes(marker?.payload?.hitRegion)?marker.payload.hitRegion:DEFAULT_HIT_REGION;
  }
  const TIMELINE_EFFECT_ANCHORS=Object.freeze(['actor','actor_fixed','target_fixed','target','path','enemy_formation']);
  const TIMELINE_EFFECT_ANCHOR_LABELS=Object.freeze({
    actor:'跟随施展者',
    actor_fixed:'施展绝对位',
    target_fixed:'目标绝对位',
    target:'目标定格点',
    path:'沿 A→B 路径',
    enemy_formation:'敌阵绝对位'
  });
  function normalizeTimelineEffectFrame(value={}){
    const source=value&&typeof value==='object'?value:{},raw=source.transform&&typeof source.transform==='object'?source.transform:{};
    return {u:Number.isInteger(source.u)?clamp(source.u,0,TIMELINE_BASIS):0,
      ...(TIMELINE_EFFECT_ANCHORS.includes(source.anchor)?{anchor:source.anchor}:{}),
      transform:{x:clamp(finiteOr(raw.x,0),-10,10),y:clamp(finiteOr(raw.y,0),-10,10),
        rotation:clamp(finiteOr(raw.rotation,0),-100000,100000),scaleX:normalizeScale(raw.scaleX),scaleY:normalizeScale(raw.scaleY),
        pathProgress:clamp(finiteOr(raw.pathProgress,0),0,1)},
      opacity:clamp(finiteOr(source.opacity,1),0,1),transition:source.transition==='linear'?'linear':'smooth'};
  }
  function normalizeTimelineEffectClip(value={},index=0){
    const source=value&&typeof value==='object'?value:{},condition=source.condition&&typeof source.condition==='object'?source.condition:{},
      rawExit=source.exit&&typeof source.exit==='object'?source.exit:null;
    return {id:typeof source.id==='string'&&TIMELINE_ID_PATTERN.test(source.id)?source.id:'effect_clip_'+index,
      name:validName(source.name)?source.name:'时间轴特效',
      assetId:typeof source.assetId==='string'&&TIMELINE_ID_PATTERN.test(source.assetId)?source.assetId:'missing_asset',
      visible:source.visible!==false,
      anchor:TIMELINE_EFFECT_ANCHORS.includes(source.anchor)?source.anchor:'actor',
      layer:source.layer==='behind'?'behind':'front',
      condition:{markerId:typeof condition.markerId==='string'&&TIMELINE_ID_PATTERN.test(condition.markerId)?condition.markerId:null,
        outcome:['hit','dodge','parry'].includes(condition.outcome)?condition.outcome:'always'},
      ...(rawExit?{exit:{mode:rawExit.mode==='shrink'?'shrink':'fade',start:clamp(finiteOr(rawExit.start,0),0,.95)}}:{}),
      frames:(Array.isArray(source.frames)?source.frames:[]).map(normalizeTimelineEffectFrame).sort((a,b)=>a.u-b.u)};
  }
  function shiftTimelineEffectClip(clip,deltaU,minAllowedU=0){
    const next=normalizeTimelineEffectClip(clip),frames=next.frames;
    if(!frames.length)return next;
    const minStart=clamp(Math.round(finiteOr(minAllowedU,0)),0,TIMELINE_BASIS);
    const firstU=frames[0].u,lastU=frames[frames.length-1].u;
    const shift=clamp(Math.round(finiteOr(deltaU,0)),minStart-firstU,TIMELINE_BASIS-lastU);
    if(!shift)return next;
    next.frames=frames.map(frame=>({...frame,u:clamp(frame.u+shift,0,TIMELINE_BASIS)}));
    return next;
  }
  function resizeTimelineEffectClip(clip,edge,targetU,minAllowedU=0){
    const next=normalizeTimelineEffectClip(clip),frames=next.frames;
    if(frames.length<2)return next;
    const minStart=clamp(Math.round(finiteOr(minAllowedU,0)),0,TIMELINE_BASIS);
    if(edge==='start'){
      const high=frames[1].u-1;
      frames[0].u=clamp(Math.round(finiteOr(targetU,frames[0].u)),Math.min(minStart,high),high);
    }else if(edge==='end'){
      const low=frames[frames.length-2].u+1;
      frames[frames.length-1].u=clamp(Math.round(finiteOr(targetU,frames[frames.length-1].u)),low,TIMELINE_BASIS);
    }
    return next;
  }
  function sampleTimelineEffect(clip,virtualU){
    const frames=clip?.frames||[];
    if(!frames.length||!Number.isFinite(virtualU)||virtualU<frames[0].u||virtualU>frames[frames.length-1].u)return null;
    let left=frames[0],right=frames[0];
    for(let i=1;i<frames.length;i++){right=frames[i];if(virtualU<=right.u)break;left=right;}
    const span=right.u-left.u,local=span>0?clamp((virtualU-left.u)/span,0,1):0,p=left.transition==='linear'?local:local*local*(3-2*local),
      a=left.transform,b=right.transform;
    const mix=key=>a[key]+(b[key]-a[key])*p,
      baseTransform={x:mix('x'),y:mix('y'),rotation:mix('rotation'),
        scaleX:mix('scaleX'),scaleY:mix('scaleY'),pathProgress:mix('pathProgress')},
      baseOpacity=left.opacity+(right.opacity-left.opacity)*p,
      exitMode=clip.exit?.mode==='fade'||clip.exit?.mode==='shrink'?clip.exit.mode:null,
      exitStart=frames[0].u+(frames[frames.length-1].u-frames[0].u)*clamp(finiteOr(clip.exit?.start,0),0,.95),
      exitFactor=exitMode?1-clamp((virtualU-exitStart)/(frames[frames.length-1].u-exitStart),0,1):1;
    return {id:clip.id,name:clip.name,assetId:clip.assetId,anchor:clip.anchor,layer:clip.layer,condition:clip.condition,
      u:virtualU,startU:frames[0].u,endU:frames[frames.length-1].u,progress:(virtualU-frames[0].u)/Math.max(1,frames[frames.length-1].u-frames[0].u),
      positionFrom:{anchor:left.anchor??clip.anchor,transform:{x:a.x,y:a.y,pathProgress:a.pathProgress}},
      positionTo:{anchor:right.anchor??clip.anchor,transform:{x:b.x,y:b.y,pathProgress:b.pathProgress}},positionMix:p,
      baseTransform,baseOpacity,
      transform:exitMode==='shrink'?{...baseTransform,scaleX:baseTransform.scaleX*exitFactor,scaleY:baseTransform.scaleY*exitFactor}:baseTransform,
      opacity:exitMode==='fade'?baseOpacity*exitFactor:baseOpacity};
  }
  function timelineEffectsAt(timeline,u){
    const tl=upgradeTimeline(timeline);
    return (tl.effects||[]).filter(isTimelineEffectVisible).map(clip=>sampleTimelineEffect(clip,u)).filter(Boolean);
  }
  function resolveTimelineEffectPosition(sample,context={}){
    if(!sample)return null;
    const actor=context.actorVisualAnchor||context.actorAnchor||{x:0,y:0},
      actorFixed=context.actorFixedAnchor||context.actorAnchor||actor,
      targetFixed=context.targetAnchor||context.targetVisualAnchor||actor,
      target=context.targetVisualAnchor||context.targetAnchor||actor,
      pathActor=context.pathActorAnchor||context.actorAnchor||actor,
      pathTarget=context.pathTargetAnchor||context.targetAnchor||target,
      enemyFormation=context.enemyFormationAnchor||targetFixed,
      height=Math.max(.0001,Number(context.bodyHeight)||165),
      targetHeight=Math.max(.0001,Number(context.targetBodyHeight)||height),
      enemyFormationHeight=Math.max(.0001,Number(context.enemyFormationAnchor?.bodyHeight)||targetHeight),
      facing=context.actorFacing===-1||context.facing===-1?-1:
        context.actorFacing===1||context.facing===1?1:(target.x<actor.x?-1:1),t=sample.transform||{};
    const targetFacing=context.targetFacing===-1?-1:context.targetFacing===1?1:facing;
    const point=position=>{
      const transform=position.transform||{},progress=clamp(finiteOr(transform.pathProgress,0),0,1),
        anchor=position.anchor||'actor';
      let origin=actor,localHeight=height,localFacing=facing;
      if(anchor==='actor_fixed'){
        origin=actorFixed;
      }else if(anchor==='target_fixed'){
        origin=targetFixed;localHeight=targetHeight;localFacing=facing;
      }else if(anchor==='target'){
        origin=target;localHeight=targetHeight;localFacing=targetFacing;
      }else if(anchor==='enemy_formation'){
        origin=enemyFormation;localHeight=enemyFormationHeight;localFacing=facing;
      }else if(anchor==='path'){
        origin={x:pathActor.x+(pathTarget.x-pathActor.x)*progress,y:pathActor.y+(pathTarget.y-pathActor.y)*progress};
      }
      return {x:origin.x+localFacing*finiteOr(transform.x,0)*localHeight,
        y:origin.y+finiteOr(transform.y,0)*localHeight};
    };
    let location;
    if(sample.positionFrom&&sample.positionTo){
      const from=point(sample.positionFrom),to=point(sample.positionTo),mix=clamp(finiteOr(sample.positionMix,0),0,1);
      location={x:from.x+(to.x-from.x)*mix,y:from.y+(to.y-from.y)*mix};
    }else location=point({anchor:sample.anchor,transform:t});
    return {x:location.x,y:location.y,
      rotation:facing*finiteOr(t.rotation,0),scaleX:facing*finiteOr(t.scaleX,1),scaleY:finiteOr(t.scaleY,1),
      opacity:clamp(finiteOr(sample.opacity,1),0,1)};
  }
  const PROCEDURAL_EFFECT_KINDS=Object.freeze(['afterimage','weapon_trail','limb_trail','motion_smear','speed_lines','ink_phase']);
  const PROCEDURAL_EFFECT_KIND_LABELS=Object.freeze({
    afterimage:'人物剪影残影',
    weapon_trail:'武器挥砍刀光',
    limb_trail:'空手肢体弧光',
    motion_smear:'极速拉丝涂抹',
    speed_lines:'破风速度线',
    ink_phase:'瞬移墨散闪现'
  });
  const PROCEDURAL_EFFECT_COLOR_SWATCHES=Object.freeze([
    {id:'cyan',label:'青霜',color:'#62d0ca',secondary:'#f0ffff'},
    {id:'ink',label:'水墨',color:'#202932',secondary:'#c7dce6'},
    {id:'crimson',label:'赤焰',color:'#e2523d',secondary:'#fff0c4'},
    {id:'gold',label:'流金',color:'#e6b34b',secondary:'#fff9df'},
    {id:'violet',label:'幽紫',color:'#9d6be8',secondary:'#f3e8ff'},
    {id:'ivory',label:'素白',color:'#d6e8f0',secondary:'#ffffff'},
    {id:'actor',label:'随角色',color:'actor',secondary:'#f4fbff'}
  ]);
  const PROCEDURAL_EFFECT_PRESETS=Object.freeze([
    {presetId:'afterimage_qingfeng',kind:'afterimage',name:'清风残影',desc:'青霜淡墨逐帧留影，轻功突进与绕后穿刺最搭',layer:'behind',tailMs:120,color:'#5ccbc5',secondaryColor:'#ebffff',opacity:.86,params:{count:4,spacingMs:34,style:'ink',includeWeapons:true,scaleDecay:.03}},
    {presetId:'afterimage_crimson',kind:'afterimage',name:'血影疾闪',desc:'赤红高亮轮廓描边残影，杀意凛然的高速连斩',layer:'behind',tailMs:110,color:'#e0493e',secondaryColor:'#ffd6cc',opacity:.9,params:{count:5,spacingMs:28,style:'outline',includeWeapons:true,scaleDecay:.02}},
    {presetId:'weapon_trail_qingfeng',kind:'weapon_trail',name:'水墨剑气',desc:'贴合武器刃尖与刃根的渐变剑气丝带，自带锋锐高光刃线',layer:'front',tailMs:120,color:'#63d3cd',secondaryColor:'#f5ffff',opacity:.92,params:{target:'all',lengthMs:135,widthScale:1.05,coreGlow:true}},
    {presetId:'weapon_trail_flame',kind:'weapon_trail',name:'赤焰刀光',desc:'炽烈金红弧形刀光，重劈与连砍极具压迫感',layer:'front',tailMs:125,color:'#e4543a',secondaryColor:'#fff1c2',opacity:.94,params:{target:'all',lengthMs:145,widthScale:1.15,coreGlow:true}},
    {presetId:'weapon_trail_ink',kind:'weapon_trail',name:'浓墨重锋',desc:'玄墨笔触重锋刀光，苍劲冷冽的国风水墨质感',layer:'front',tailMs:130,color:'#1e2730',secondaryColor:'#d9ebf2',opacity:.92,params:{target:'all',lengthMs:150,widthScale:1.2,coreGlow:true}},
    {presetId:'limb_trail_palm',kind:'limb_trail',name:'掌风弧影',desc:'追踪前手出掌轨迹，按速度自动粗细变化的内力流光',layer:'front',tailMs:105,color:'#65cfc8',secondaryColor:'#f2ffff',opacity:.9,params:{limb:'front_hand',lengthMs:125,width:1.05,coreGlow:true}},
    {presetId:'limb_trail_kick',kind:'limb_trail',name:'旋风腿影',desc:'追踪前脚凌空扫踢，流金气劲弧光凌厉舒展',layer:'front',tailMs:110,color:'#e6b34b',secondaryColor:'#fff9dc',opacity:.9,params:{limb:'front_foot',lengthMs:130,width:1.15,coreGlow:true}},
    {presetId:'motion_smear_flash',kind:'motion_smear',name:'一闪拉丝',desc:'沿冲刺方向拉出锐利水墨拖丝与极速重影，爆发力拉满',layer:'behind',tailMs:95,color:'#72d8d2',secondaryColor:'#ffffff',opacity:.88,params:{streaks:7,lengthScale:1.15,ghostEcho:true}},
    {presetId:'speed_lines_gust',kind:'speed_lines',name:'破风速度线',desc:'沿位移反方向错落流逝的梭形破空气流线',layer:'behind',tailMs:75,color:'#cde8f0',secondaryColor:'#ffffff',opacity:.82,params:{count:8,lengthScale:1.1,spread:1.0}},
    {presetId:'ink_phase_blink',kind:'ink_phase',name:'移形换影',desc:'段中化墨隐没并逸散墨点，临近终点帧凝形现身',layer:'front',tailMs:0,color:'#23303a',secondaryColor:'#72d6d0',opacity:.92,params:{minOpacity:.1,fadeOutAt:.24,fadeInAt:.78,particles:12}}
  ]);
  const HEX_OR_ACTOR_COLOR=/^(?:actor|#[0-9a-fA-F]{6}|#[0-9a-fA-F]{3})$/;
  function normalizeProceduralColor(value,fallback='#62d0ca'){
    const raw=typeof value==='string'?value.trim():'';
    return HEX_OR_ACTOR_COLOR.test(raw)?raw:fallback;
  }
  function normalizeProceduralParams(kind,raw={}){
    const p=raw&&typeof raw==='object'?raw:{};
    if(kind==='afterimage')return {
      count:clamp(Math.round(finiteOr(p.count,4)),2,10),
      spacingMs:clamp(Math.round(finiteOr(p.spacingMs,34)),10,160),
      style:['ink','outline','tint'].includes(p.style)?p.style:'ink',
      includeWeapons:p.includeWeapons!==false,
      scaleDecay:clamp(finiteOr(p.scaleDecay,.03),0,.15)
    };
    if(kind==='weapon_trail')return {
      target:['all','main','off'].includes(p.target)?p.target:'all',
      lengthMs:clamp(Math.round(finiteOr(p.lengthMs,135)),30,450),
      widthScale:clamp(finiteOr(p.widthScale,1.05),.3,2.5),
      coreGlow:p.coreGlow!==false
    };
    if(kind==='limb_trail')return {
      limb:['front_hand','back_hand','front_foot','back_foot','both_hands','both_feet'].includes(p.limb)?p.limb:'front_hand',
      lengthMs:clamp(Math.round(finiteOr(p.lengthMs,125)),30,450),
      width:clamp(finiteOr(p.width,1.05),.3,2.5),
      coreGlow:p.coreGlow!==false
    };
    if(kind==='motion_smear')return {
      streaks:clamp(Math.round(finiteOr(p.streaks,7)),3,14),
      lengthScale:clamp(finiteOr(p.lengthScale,1.15),.3,2.5),
      ghostEcho:p.ghostEcho!==false
    };
    if(kind==='speed_lines')return {
      count:clamp(Math.round(finiteOr(p.count,8)),3,18),
      lengthScale:clamp(finiteOr(p.lengthScale,1.1),.3,2.5),
      spread:clamp(finiteOr(p.spread,1),.4,2)
    };
    return {
      minOpacity:clamp(finiteOr(p.minOpacity,.1),0,.6),
      fadeOutAt:clamp(finiteOr(p.fadeOutAt,.24),.05,.48),
      fadeInAt:clamp(finiteOr(p.fadeInAt,.78),.52,.95),
      particles:clamp(Math.round(finiteOr(p.particles,12)),0,28)
    };
  }
  function normalizeProceduralEffectClip(value={},index=0){
    const source=value&&typeof value==='object'?value:{};
    const kind=PROCEDURAL_EFFECT_KINDS.includes(source.kind)?source.kind:'afterimage';
    const defaultLayer=(kind==='weapon_trail'||kind==='limb_trail'||kind==='ink_phase')?'front':'behind';
    const defaultTail=kind==='ink_phase'?0:(kind==='speed_lines'?75:115);
    const hasStartU=Number.isInteger(source.startU)&&source.startU>=0&&source.startU<=TIMELINE_BASIS;
    const hasEndU=Number.isInteger(source.endU)&&source.endU>=0&&source.endU<=TIMELINE_BASIS;
    const validFreeSpan=hasStartU&&hasEndU&&source.endU>source.startU;
    return {
      id:typeof source.id==='string'&&TIMELINE_ID_PATTERN.test(source.id)?source.id:'proc_fx_'+index,
      name:validName(source.name)?source.name:(PROCEDURAL_EFFECT_KIND_LABELS[kind]||'程序化特效'),
      kind,
      visible:source.visible!==false,
      layer:source.layer==='front'||source.layer==='behind'?source.layer:defaultLayer,
      ...(validFreeSpan?{startU:source.startU,endU:source.endU}:{}),
      fromFrameId:typeof source.fromFrameId==='string'&&TIMELINE_ID_PATTERN.test(source.fromFrameId)?source.fromFrameId:null,
      toFrameId:typeof source.toFrameId==='string'&&TIMELINE_ID_PATTERN.test(source.toFrameId)?source.toFrameId:null,
      tailMs:clamp(Math.round(finiteOr(source.tailMs,defaultTail)),0,500),
      color:normalizeProceduralColor(source.color,'#62d0ca'),
      secondaryColor:normalizeProceduralColor(source.secondaryColor,'#f0ffff'),
      opacity:clamp(finiteOr(source.opacity,.9),.05,1),
      params:normalizeProceduralParams(kind,source.params)
    };
  }
  function resolveProceduralEffectRange(timeline,clip){
    if(!clip)return null;
    const frames=timeline?.frames||[];
    if(Number.isInteger(clip.startU)&&Number.isInteger(clip.endU)&&clip.endU>clip.startU){
      const startU=clamp(clip.startU,0,TIMELINE_BASIS-1),endU=clamp(clip.endU,startU+1,TIMELINE_BASIS);
      const fromIndex=frames.findIndex(f=>f.u===startU),toIndex=frames.findIndex(f=>f.u===endU);
      return {startU,endU,free:true,fromIndex,toIndex,fromFrame:fromIndex>=0?frames[fromIndex]:null,toFrame:toIndex>=0?frames[toIndex]:null};
    }
    if(frames.length<2)return null;
    let fromIndex=clip.fromFrameId?frames.findIndex(f=>f.id===clip.fromFrameId):-1;
    let toIndex=clip.toFrameId?frames.findIndex(f=>f.id===clip.toFrameId):-1;
    if(fromIndex<0&&toIndex<0){fromIndex=0;toIndex=1;}
    else if(fromIndex<0){fromIndex=Math.max(0,toIndex-1);}
    else if(toIndex<0){toIndex=Math.min(frames.length-1,fromIndex+1);}
    if(fromIndex===toIndex){
      if(toIndex<frames.length-1)toIndex+=1;
      else if(fromIndex>0)fromIndex-=1;
      else return null;
    }
    if(fromIndex>toIndex){const tmp=fromIndex;fromIndex=toIndex;toIndex=tmp;}
    const fromFrame=frames[fromIndex],toFrame=frames[toIndex];
    if(!fromFrame||!toFrame||toFrame.u<=fromFrame.u)return null;
    return {startU:fromFrame.u,endU:toFrame.u,free:false,fromIndex,toIndex,fromFrame,toFrame};
  }
  function shiftProceduralEffectClip(timeline,clip,deltaU){
    const range=resolveProceduralEffectRange(timeline,clip);
    if(!range)return clip;
    const span=range.endU-range.startU;
    const nextStart=clamp(Math.round(range.startU+finiteOr(deltaU,0)),0,TIMELINE_BASIS-span);
    return normalizeProceduralEffectClip({...clip,startU:nextStart,endU:nextStart+span,fromFrameId:null,toFrameId:null});
  }
  function resizeProceduralEffectClip(timeline,clip,edge,targetU){
    const range=resolveProceduralEffectRange(timeline,clip);
    if(!range)return clip;
    const minSpan=10;
    let startU=range.startU,endU=range.endU;
    if(edge==='start'){
      startU=clamp(Math.round(finiteOr(targetU,startU)),0,Math.max(0,endU-minSpan));
    }else if(edge==='end'){
      endU=clamp(Math.round(finiteOr(targetU,endU)),Math.min(TIMELINE_BASIS,startU+minSpan),TIMELINE_BASIS);
    }
    return normalizeProceduralEffectClip({...clip,startU,endU,fromFrameId:null,toFrameId:null});
  }
  function resolveWeaponTrailPoints(asset,bounds=null){
    const vb=Array.isArray(asset?.viewBox)&&asset.viewBox.length===4?asset.viewBox:[0,0,100,100];
    const vw=Math.max(.0001,Number(vb[2])||100),vh=Math.max(.0001,Number(vb[3])||100);
    const pivot={x:clamp(finiteOr(asset?.pivot?.x,.5),0,1),y:clamp(finiteOr(asset?.pivot?.y,.5),0,1)};
    const hasConfigured=Boolean(asset?.trailStart&&asset?.trailEnd&&Number.isFinite(Number(asset.trailStart.x))&&Number.isFinite(Number(asset.trailStart.y))&&Number.isFinite(Number(asset.trailEnd.x))&&Number.isFinite(Number(asset.trailEnd.y)));
    if(hasConfigured){
      return {
        pivot,
        trailStart:{x:clamp(Number(asset.trailStart.x),0,1),y:clamp(Number(asset.trailStart.y),0,1)},
        trailEnd:{x:clamp(Number(asset.trailEnd.x),0,1),y:clamp(Number(asset.trailEnd.y),0,1)},
        configured:Boolean(asset.pointsConfigured)
      };
    }
    const bx=bounds&&Number.isFinite(bounds.x)?bounds.x:vb[0];
    const by=bounds&&Number.isFinite(bounds.y)?bounds.y:vb[1];
    const bw=bounds&&Number.isFinite(bounds.width)&&bounds.width>0?bounds.width:vw;
    const bh=bounds&&Number.isFinite(bounds.height)&&bounds.height>0?bounds.height:vh;
    const minX=clamp((bx-vb[0])/vw,0,1),maxX=clamp((bx+bw-vb[0])/vw,0,1);
    const minY=clamp((by-vb[1])/vh,0,1),maxY=clamp((by+bh-vb[1])/vh,0,1);
    const midX=(minX+maxX)/2,midY=(minY+maxY)/2;
    const aspect=Math.max(bw,bh)/Math.max(1,Math.min(bw,bh));
    const edgeMidpoints=[{x:maxX,y:midY},{x:minX,y:midY},{x:midX,y:minY},{x:midX,y:maxY}];
    const corners=[{x:maxX,y:minY},{x:minX,y:minY},{x:maxX,y:maxY},{x:minX,y:maxY}];
    const candidates=aspect>=1.45?edgeMidpoints:[...edgeMidpoints,...corners];
    let best=candidates[0],bestDist=-1;
    for(const pt of candidates){
      const d=Math.hypot((pt.x-pivot.x)*vw,(pt.y-pivot.y)*vh);
      if(d>bestDist){bestDist=d;best=pt;}
    }
    const trailStart={
      x:Number(clamp(pivot.x+(best.x-pivot.x)*.28,0,1).toFixed(4)),
      y:Number(clamp(pivot.y+(best.y-pivot.y)*.28,0,1).toFixed(4))
    };
    const trailEnd={x:Number(best.x.toFixed(4)),y:Number(best.y.toFixed(4))};
    return {pivot,trailStart,trailEnd,configured:false};
  }
  function upgradeTimeline(value){
    const needsAttackPointUpgrade=marker=>legacyUntypedAttackPoint(marker)||(
      marker?.kind==='impact'&&marker.payload?.point?.space==='actor_local'&&
      marker.payload.attackType!=='ranged'&&!HIT_REGIONS.includes(marker.payload.hitRegion));
    const legacyInvertedTargetFacing=value?.previewContext?.anchors?.target?.facing===1;
    const legacyInvertedActorFacing=value?.previewContext?.anchors?.actor?.facing===-1;
    if (isNormalizedTimeline(value)&&!legacyInvertedTargetFacing&&!legacyInvertedActorFacing&&!(value.markers||[]).some(needsAttackPointUpgrade)) return value;
    const source=value&&typeof value==='object'?copy(value):{};
    const duration=Number.isInteger(source.duration)?source.duration:1500;
    const timeBasis=TIMELINE_BASIS;
    const rawFrames=Array.isArray(source.frames)&&source.frames.length?source.frames:[{t:0,...snapshot()}];
    const frames=rawFrames.map((frame,index)=>{
      const oldTime=Number.isFinite(frame.t)?frame.t:null;
      const u=Number.isInteger(frame.u)?frame.u:Math.round(clamp(oldTime===null?0:oldTime,0,duration)/Math.max(1,duration)*timeBasis);
      const next={...frame,u};delete next.t;delete next.poseLink;next.transition=normalizeTransition(frame.transition);next.poseId=typeof frame.poseId==='string'&&frame.poseId?frame.poseId:null;next.position=normalizeKeyframePosition(frame.position);next.attachments=normalizeAttachments(frame.attachments);return next;
    }).sort((a,b)=>a.u-b.u);
    if(!frames.some(frame=>frame.u===0))frames.unshift({u:0,...snapshot(frames[0]?.pose||base,frames[0]?.visibility||defaultVisibility(),frames[0]?.attachments||[]),poseId:null,position:normalizeKeyframePosition(),transition:normalizeTransition()});
    const rootMotion=source.rootMotion&&typeof source.rootMotion==='object'?source.rootMotion:{};
    const points=Array.isArray(rootMotion.points)&&rootMotion.points.length?rootMotion.points.map(point=>({
      u:Number.isInteger(point.u)?clamp(point.u,0,timeBasis):0,
      progress:Number.isFinite(point.progress)?point.progress:0,
      lateral:Number.isFinite(point.lateral)?point.lateral:0,
      vertical:Number.isFinite(point.vertical)?point.vertical:0,
      transition:normalizeTransition(point.transition)
    })).sort((a,b)=>a.u-b.u):[{u:0,progress:0,lateral:0,vertical:0,transition:normalizeTransition()}];
    const framesById=new Map(frames.map(frame=>[frame.id,frame]));
    const markers=Array.isArray(source.markers)?source.markers.map((marker,index)=>{
      const next={id:typeof marker.id==='string'&&marker.id?marker.id:'marker_'+index,
        name:typeof marker.name==='string'&&marker.name.trim()?marker.name.trim():'时间标记',
        kind:['phase','commit','impact','recovery','effect','socket'].includes(marker.kind)?marker.kind:'phase',
        u:Number.isInteger(marker.u)?clamp(marker.u,0,timeBasis):0,
        socket:typeof marker.socket==='string'&&marker.socket?marker.socket:null,
        payload:marker.payload&&typeof marker.payload==='object'&&!Array.isArray(marker.payload)?copy(marker.payload):{}};
      if(legacyUntypedAttackPoint(next))next.payload.attackType='melee';
      if(next.kind==='impact'&&next.payload?.point?.space==='actor_local'){
        if(next.payload.attackType==='ranged')delete next.payload.hitRegion;
        else if(!HIT_REGIONS.includes(next.payload.hitRegion))next.payload.hitRegion=DEFAULT_HIT_REGION;
      }
      if(marker.frameId!==undefined){next.frameId=marker.frameId;if(next.kind==='impact'&&framesById.has(next.frameId))next.u=framesById.get(next.frameId).u;}
      return next;
    }).sort((a,b)=>a.u-b.u):[];
    const effects=Array.isArray(source.effects)?source.effects.map(normalizeTimelineEffectClip):[];
    const proceduralEffects=Array.isArray(source.proceduralEffects)?source.proceduralEffects.map(normalizeProceduralEffectClip):[];
    if(legacyInvertedTargetFacing){
      for(const clip of effects){
        for(const frame of (clip.frames||[])){
          const effAnchor=frame.anchor||clip.anchor;
          if(effAnchor==='target'&&frame.transform&&Number.isFinite(frame.transform.x)&&frame.transform.x!==0){
            frame.transform.x=clamp(-frame.transform.x,-10,10);
          }
        }
      }
    }
    const upgraded={
      schemaVersion:2,name:typeof source.name==='string'&&source.name.trim()?source.name:'新动作',
      duration:clamp(Math.round(duration),TIMELINE_MIN_DURATION,60000),timeBasis,
      playback:{loop:['none','loop'].includes(source.playback?.loop)?source.playback.loop:'none',endPolicy:['hold','return_to_start'].includes(source.playback?.endPolicy)?source.playback.endPolicy:'hold',speed:clamp(Number.isFinite(source.playback?.speed)?source.playback.speed:1,.05,8)},
      frames,rootMotion:{mode:['none','actor_relative','target_relative'].includes(rootMotion.mode)?rootMotion.mode:'none',basis:'body_height',points},markers,
      effects,proceduralEffects,previewContext:normalizePreviewContext(source.previewContext)
    };
    if(proceduralEffects.length)ensureTimelineFrameIds(upgraded);
    return markNormalizedTimeline(upgraded);
  }
  function validateTransition(transition){
    const value=normalizeTransition(transition);assert(transition===undefined||transition===null||typeof transition==='object','过渡曲线数据无效');
    assert(['linear','smooth','peak','hold'].includes(value.type),'过渡曲线类型无效');
    assert(Number.isFinite(value.peak)&&value.peak>=.05&&value.peak<=.95,'速度峰值位置必须在 5%～95%');
    assert(Number.isFinite(value.strength)&&value.strength>=0&&value.strength<=1,'速度曲线强度无效');
  }
  function validateTimeline(timeline){
    const tl=timeline;assert(tl&&tl.schemaVersion===2&&validName(tl.name),'时间轴格式或名称无效');
    assert(Number.isInteger(tl.duration)&&tl.duration>=TIMELINE_MIN_DURATION&&tl.duration<=60000,'动作预览时长须为 50～60000 ms');
    assert(tl.timeBasis===TIMELINE_BASIS,'时间轴归一化精度无效');
    assert(tl.playback&&['none','loop'].includes(tl.playback.loop)&&['hold','return_to_start'].includes(tl.playback.endPolicy)&&Number.isFinite(tl.playback.speed)&&tl.playback.speed>=.05&&tl.playback.speed<=8,'播放设置无效');
    assert(Array.isArray(tl.frames)&&tl.frames.length>=1&&tl.frames.length<=TIMELINE_LIMITS.maxFrames,'时间轴须有 1～200 个关键帧');
    const frameIds=new Map();let previous=-1;for(const frame of tl.frames){assert(Number.isInteger(frame.u)&&frame.u>=0&&frame.u<=TIMELINE_BASIS&&frame.u>previous,'关键帧时间百分比无效或重复');if(frame.id!==undefined){assert(typeof frame.id==='string'&&TIMELINE_ID_PATTERN.test(frame.id)&&!frameIds.has(frame.id),'关键帧编号重复或无效');frameIds.set(frame.id,frame);}if(frame.t!==undefined)assert(Number.isFinite(frame.t)&&Math.round(clamp(frame.t,0,tl.duration)/tl.duration*TIMELINE_BASIS)===frame.u,'关键帧旧时间与百分比不一致');assert(frame.poseId===undefined||frame.poseId===null||typeof frame.poseId==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(frame.poseId),'关键帧姿势引用无效');if(frame.position!==undefined){assert(frame.position&&typeof frame.position==='object','关键帧位置点无效');for(const key of ['progress','lateral','vertical'])assert(Number.isFinite(frame.position[key])&&Math.abs(frame.position[key])<=10,'关键帧位置点无效');}validateSnapshot(frame);validateTransition(frame.transition);previous=frame.u;}
    const motion=tl.rootMotion;assert(motion&&['none','actor_relative','target_relative'].includes(motion.mode)&&motion.basis==='body_height','根部位移设置无效');
    assert(Array.isArray(motion.points)&&motion.points.length>=1&&motion.points.length<=TIMELINE_LIMITS.maxMotionPoints,'根部位移点数量无效');
    previous=-1;for(const point of motion.points){assert(Number.isInteger(point.u)&&point.u>=0&&point.u<=TIMELINE_BASIS&&point.u>previous,'根部位移时间无效或重复');for(const key of ['progress','lateral','vertical'])assert(Number.isFinite(point[key])&&Math.abs(point[key])<=10,'根部位移数值无效');validateTransition(point.transition);previous=point.u;}
    assert(Array.isArray(tl.markers)&&tl.markers.length<=TIMELINE_LIMITS.maxMarkers,'时间标记数量无效');
    const markerIds=new Set();for(const marker of tl.markers){assert(marker&&typeof marker.id==='string'&&TIMELINE_ID_PATTERN.test(marker.id)&&!markerIds.has(marker.id),'时间标记编号重复或无效');markerIds.add(marker.id);assert(validName(marker.name)&&['phase','commit','impact','recovery','effect','socket'].includes(marker.kind)&&Number.isInteger(marker.u)&&marker.u>=0&&marker.u<=TIMELINE_BASIS,'时间标记数据无效');if(marker.kind==='impact'){
      if(marker.frameId!==undefined&&marker.frameId!==null){const frame=frameIds.get(marker.frameId);assert(frame&&frame.u===marker.u,'攻击点关联的关键帧不存在或时间不一致');}
      const point=marker.payload?.point;if(point!==undefined){assert(marker.frameId!==undefined&&marker.frameId!==null&&point&&typeof point==='object'&&!Array.isArray(point)&&point.space==='actor_local'&&Number.isFinite(point.x)&&Number.isFinite(point.y)&&Math.abs(point.x)<=10&&Math.abs(point.y)<=10,'攻击点局部坐标无效');}
      if(marker.payload?.attackType!==undefined)assert(point!==undefined&&['melee','ranged'].includes(marker.payload.attackType),'攻击点类型无效');
      if(marker.payload?.hitRegion!==undefined)assert(point!==undefined&&marker.payload?.attackType!=='ranged'&&HIT_REGIONS.includes(marker.payload.hitRegion),'攻击点部位无效');
    }}
    assert(Array.isArray(tl.effects)&&tl.effects.length<=TIMELINE_LIMITS.maxEffectClips,'特效轴实例数量无效');
    const effectIds=new Set();for(const clip of tl.effects){
      assert(clip&&TIMELINE_ID_PATTERN.test(clip.id)&&!effectIds.has(clip.id),'特效轴实例编号重复或无效');effectIds.add(clip.id);
      assert(validName(clip.name)&&TIMELINE_ID_PATTERN.test(clip.assetId),'特效轴实例名称或素材编号无效');
      assert(clip.visible===undefined||typeof clip.visible==='boolean','特效轴显隐状态无效');
      assert(TIMELINE_EFFECT_ANCHORS.includes(clip.anchor)&&['behind','front'].includes(clip.layer),'特效轴位置参照或层级无效');
      assert(clip.condition&&['always','hit','dodge','parry'].includes(clip.condition.outcome),'特效轴结果条件无效');
      assert(clip.condition.markerId===null||TIMELINE_ID_PATTERN.test(clip.condition.markerId),'特效轴关联攻击点编号无效');
      if(clip.condition.outcome!=='always')assert(clip.condition.markerId,'结果特效必须关联攻击点');
      if(clip.exit!==undefined)assert(clip.exit&&['fade','shrink'].includes(clip.exit.mode)&&Number.isFinite(clip.exit.start)&&clip.exit.start>=0&&clip.exit.start<=.95,'特效轴消失方式或开始位置无效');
      assert(Array.isArray(clip.frames)&&clip.frames.length>=2&&clip.frames.length<=TIMELINE_LIMITS.maxEffectFrames,'每个特效须有开始和结束关键帧');
      let previousEffectU=-1;for(const frame of clip.frames){
        assert(frame&&Number.isInteger(frame.u)&&frame.u>=0&&frame.u<=TIMELINE_BASIS&&frame.u>previousEffectU,'特效轴关键帧时间无效或重复');
        assert(frame.anchor===undefined||TIMELINE_EFFECT_ANCHORS.includes(frame.anchor),'特效轴关键帧位置参照无效');
        assert(frame.transform&&typeof frame.transform==='object'&&['x','y','rotation','scaleX','scaleY','pathProgress'].every(key=>Number.isFinite(frame.transform[key])),'特效轴变换数值无效');
        assert(Math.abs(frame.transform.x)<=10&&Math.abs(frame.transform.y)<=10&&Math.abs(frame.transform.rotation)<=100000&&
          Math.abs(frame.transform.scaleX)>=.01&&Math.abs(frame.transform.scaleX)<=100&&Math.abs(frame.transform.scaleY)>=.01&&Math.abs(frame.transform.scaleY)<=100&&
          frame.transform.pathProgress>=0&&frame.transform.pathProgress<=1,'特效轴变换超出范围');
        assert(Number.isFinite(frame.opacity)&&frame.opacity>=0&&frame.opacity<=1&&['linear','smooth'].includes(frame.transition),'特效轴透明度或过渡无效');
        previousEffectU=frame.u;
      }
      if(clip.condition.outcome!=='always'){
        const marker=tl.markers.find(item=>item.id===clip.condition.markerId&&item.kind==='impact'&&item.payload?.point?.space==='actor_local');
        assert(marker,'结果特效关联的攻击点不存在');
        assert(clip.frames[0].u>=marker.u,'条件特效不能早于关联攻击点');
      }
    }
    if(tl.proceduralEffects!==undefined){
      assert(Array.isArray(tl.proceduralEffects)&&tl.proceduralEffects.length<=TIMELINE_LIMITS.maxProceduralEffects,'程序化特效数量无效');
      const procIds=new Set();
      for(const clip of tl.proceduralEffects){
        assert(clip&&TIMELINE_ID_PATTERN.test(clip.id)&&!procIds.has(clip.id),'程序化特效编号重复或无效');procIds.add(clip.id);
        assert(validName(clip.name)&&PROCEDURAL_EFFECT_KINDS.includes(clip.kind),'程序化特效名称或类型无效');
        assert(clip.visible===undefined||typeof clip.visible==='boolean','程序化特效显隐状态无效');
        assert(['behind','front'].includes(clip.layer),'程序化特效层级无效');
        assert(clip.fromFrameId===null||clip.fromFrameId===undefined||TIMELINE_ID_PATTERN.test(clip.fromFrameId),'程序化特效起始帧编号无效');
        assert(clip.toFrameId===null||clip.toFrameId===undefined||TIMELINE_ID_PATTERN.test(clip.toFrameId),'程序化特效结束帧编号无效');
        if(clip.startU!==undefined||clip.endU!==undefined){
          assert(Number.isInteger(clip.startU)&&clip.startU>=0&&clip.startU<TIMELINE_BASIS&&Number.isInteger(clip.endU)&&clip.endU>clip.startU&&clip.endU<=TIMELINE_BASIS,'程序化特效起止时间无效');
        }
        assert(Number.isFinite(clip.tailMs)&&clip.tailMs>=0&&clip.tailMs<=500,'程序化特效余韵时长无效');
        assert(HEX_OR_ACTOR_COLOR.test(String(clip.color||'')),'程序化特效主色无效');
        assert(clip.secondaryColor===undefined||HEX_OR_ACTOR_COLOR.test(String(clip.secondaryColor||'')),'程序化特效高光色无效');
        assert(Number.isFinite(clip.opacity)&&clip.opacity>=.05&&clip.opacity<=1,'程序化特效透明度无效');
        assert(clip.params&&typeof clip.params==='object'&&!Array.isArray(clip.params),'程序化特效参数无效');
      }
    }
    const preview=normalizePreviewContext(tl.previewContext);for(const key of ['actor','target']){const anchor=preview.anchors[key];assert(anchor&&typeof anchor.id==='string'&&typeof anchor.label==='string'&&['ally','enemy'].includes(anchor.side)&&Number.isFinite(anchor.x)&&anchor.x>=0&&anchor.x<=1&&Number.isFinite(anchor.y)&&anchor.y>=.15&&anchor.y<=1&&[1,-1].includes(anchor.facing)&&typeof anchor.visible==='boolean'&&anchor.locked===true,'时间轴站位参考点无效');}assert(preview.anchors.actor.id!==preview.anchors.target.id,'时间轴站位参考点编号重复');assert(Math.abs(preview.anchors.actor.x-defaultPreviewContext().anchors.actor.x)<1e-9&&Math.abs(preview.anchors.target.x-defaultPreviewContext().anchors.target.x)<1e-9,'时间轴 A/B 位置必须使用固定参考点');
    return tl;
  }
  function smoothstep(u){const p=clamp(u,0,1);return p*p*(3-2*p);}
  function easingProgress(u,transition={}){
    const p=clamp(u,0,1),t=normalizeTransition(transition);if(t.type==='linear')return p;if(t.type==='hold')return p>=1?1:0;
    const curve=t.type==='peak'?(p<=t.peak?0.5*smoothstep(p/t.peak):0.5+0.5*smoothstep((p-t.peak)/(1-t.peak))):smoothstep(p);
    return p+(curve-p)*t.strength;
  }
  function normalizedTimeForTimeline(tl,value){if(value&&typeof value==='object'&&Number.isFinite(value.u))return clamp(value.u,0,TIMELINE_BASIS);const ms=Number(value);return clamp((Number.isFinite(ms)?ms:0)/Math.max(1,tl.duration)*TIMELINE_BASIS,0,TIMELINE_BASIS);}
  function normalizedTime(timeline,value){return normalizedTimeForTimeline(upgradeTimeline(timeline),value);}
  function timelineSegmentIndex(frames,phase,hint=0){
    if(frames.length<=1)return 0;
    const last=frames.length-1;
    if(phase<=frames[0].u)return 0;
    // At an exact keyframe keep the preceding segment (the historical
    // frameAt behavior). Only a phase strictly inside the hinted segment can
    // use the O(1) fast path; exact boundaries go through the canonical search
    // so the result does not depend on the previous sample's direction.
    if(phase>=frames[last].u)return phase===frames[last].u?last-1:last;
    if(Number.isInteger(hint)&&hint>=0&&hint<last&&phase>frames[hint].u&&phase<frames[hint+1].u)return hint;
    let low=0,high=last;
    // Find the first frame at or after phase, then use its preceding segment.
    while(low+1<high){const middle=(low+high)>>1;if(frames[middle].u<phase)low=middle;else high=middle;}
    return low;
  }
  // A clip may continue after the skeleton holds its last pose. Empty effect
  // tracks retain the historical bone-only end point exactly.
  function lastKeyframeUNormalized(tl){return Math.max(tl.frames.length?tl.frames[tl.frames.length-1].u:0,
    ...(tl.effects||[]).filter(isTimelineEffectVisible).map(clip=>clip.frames?.length?clip.frames[clip.frames.length-1].u:0));}
  function lastKeyframeU(timeline){return lastKeyframeUNormalized(upgradeTimeline(timeline));}
  function lastKeyframeProgress(timeline){return lastKeyframeU(timeline)/TIMELINE_BASIS;}
  function lastKeyframeTime(timeline,duration){const tl=upgradeTimeline(timeline);return lastKeyframeTimeNormalized(tl,duration);}
  function lastKeyframeTimeNormalized(tl,duration){const span=Number.isFinite(duration)?Math.max(0,Number(duration)):tl.duration;return span*lastKeyframeUNormalized(tl)/TIMELINE_BASIS;}
  // These edits return new timelines. Linked impact markers follow their frame,
  // while old free-running markers keep their original time for compatibility.
  function moveTimelineFrame(timeline,frameId,nextU){
    const next=copy(upgradeTimeline(timeline));ensureTimelineFrameIds(next);
    const frames=next.frames,index=frames.findIndex(frame=>frame.id===frameId);
    assert(index>=0,'关键帧不存在');
    assert(!frames[index].systemKey,'受击系统帧时间固定，不能移动');
    const low=index===0?0:frames[index-1].u+1,high=index===frames.length-1?TIMELINE_BASIS:frames[index+1].u-1;
    const u=index===0?0:clamp(Math.round(nextU),low,high);
    frames[index].u=u;
    for(const marker of next.markers)if(marker.kind==='impact'&&marker.frameId===frameId)marker.u=u;
    next.markers.sort((a,b)=>a.u-b.u);
    validateTimeline(next);return markNormalizedTimeline(next);
  }
  function removeTimelineFrame(timeline,frameId){
    const next=copy(upgradeTimeline(timeline));ensureTimelineFrameIds(next);
    const index=next.frames.findIndex(frame=>frame.id===frameId);
    assert(index>0,'起始关键帧不能删除或关键帧不存在');
    assert(!next.frames[index].systemKey,'受击系统帧不能删除');
    const removedMarkerIds=new Set(next.markers.filter(marker=>marker.kind==='impact'&&marker.frameId===frameId).map(marker=>marker.id));
    assert(!(next.effects||[]).some(clip=>clip.condition?.outcome!=='always'&&removedMarkerIds.has(clip.condition?.markerId)),
      '该关键帧攻击点被条件特效引用，请先调整特效绑定');
    next.frames.splice(index,1);
    next.markers=next.markers.filter(marker=>!(marker.kind==='impact'&&marker.frameId===frameId));
    if(Array.isArray(next.proceduralEffects)&&next.proceduralEffects.length){
      for(const clip of next.proceduralEffects){
        if(clip.fromFrameId!==frameId&&clip.toFrameId!==frameId)continue;
        if(next.frames.length<2){
          clip.fromFrameId=next.frames[0]?.id||null;
          clip.toFrameId=next.frames[0]?.id||null;
          continue;
        }
        let fromIdx=clip.fromFrameId===frameId?Math.max(0,index-1):next.frames.findIndex(f=>f.id===clip.fromFrameId);
        let toIdx=clip.toFrameId===frameId?Math.min(next.frames.length-1,index):next.frames.findIndex(f=>f.id===clip.toFrameId);
        if(fromIdx<0)fromIdx=0;
        if(toIdx<0)toIdx=Math.min(next.frames.length-1,fromIdx+1);
        if(fromIdx===toIdx){
          if(toIdx<next.frames.length-1)toIdx+=1;
          else if(fromIdx>0)fromIdx-=1;
        }
        if(fromIdx>toIdx){const tmp=fromIdx;fromIdx=toIdx;toIdx=tmp;}
        clip.fromFrameId=next.frames[fromIdx].id;
        clip.toFrameId=next.frames[toIdx].id;
      }
    }
    validateTimeline(next);return markNormalizedTimeline(next);
  }
  function frameAtProgressNormalized(tl,u,hint=0){
    const phase=clamp(Math.round(u),0,TIMELINE_BASIS),index=timelineSegmentIndex(tl.frames,phase,hint),a=tl.frames[index],b=tl.frames[Math.min(index+1,tl.frames.length-1)];
    const local=b.u===a.u?0:clamp((phase-a.u)/(b.u-a.u),0,1),progress=easingProgress(local,a.transition);
    const aPosition=normalizeKeyframePosition(a.position),bPosition=normalizeKeyframePosition(b.position);
    return {u:phase,pose:interpolate(a.pose,b.pose,progress),visibility:copy(local>=1?b.visibility:a.visibility),attachments:interpolateAttachmentStates(a.attachments,b.attachments,progress,local),poseId:local<=0?a.poseId:local>=1?b.poseId:null,position:{progress:aPosition.progress+(bPosition.progress-aPosition.progress)*progress,lateral:aPosition.lateral+(bPosition.lateral-aPosition.lateral)*progress,vertical:aPosition.vertical+(bPosition.vertical-aPosition.vertical)*progress},from:a,to:b,segmentProgress:local,progress};
  }
  function frameAtProgress(timeline,u){return frameAtProgressNormalized(upgradeTimeline(timeline),u);}
  function frameAt(timeline,time){const tl=upgradeTimeline(timeline);return frameAtProgressNormalized(tl,normalizedTimeForTimeline(tl,time));}
  function interpolateMotionPoints(a,b,u){const progress=easingProgress(u,a.transition);return {progress:a.progress+(b.progress-a.progress)*progress,lateral:a.lateral+(b.lateral-a.lateral)*progress,vertical:a.vertical+(b.vertical-a.vertical)*progress};}
  function rootMotionAtNormalized(tl,u,hint=0){
    // Root motion belongs to the playable bone range. Points kept in the
    // editor padding area remain available for authoring but cannot move the
    // preview past the last bone keyframe.
    const endU=tl.frames.length?tl.frames[tl.frames.length-1].u:0,phase=clamp(Math.round(u),0,endU),points=tl.rootMotion.points,index=timelineSegmentIndex(points,phase,hint),a=points[index],b=points[Math.min(index+1,points.length-1)];
    return {mode:tl.rootMotion.mode,basis:tl.rootMotion.basis,u:phase,...interpolateMotionPoints(a,b,b.u===a.u?0:(phase-a.u)/(b.u-a.u)),from:a,to:b};
  }
  function rootMotionAt(timeline,u){return rootMotionAtNormalized(upgradeTimeline(timeline),u);}
  function resolveRootMotion(motion,context={}){
    const start=context.actorAnchor||{x:0,y:0},end=context.targetAnchor||context.endAnchor||start,height=Math.max(.0001,Number(context.bodyHeight)||165),dx=end.x-start.x,dy=end.y-start.y,length=Math.hypot(dx,dy)||1,nx=-dy/length,ny=dx/length,forward=context.actorForward||{x:1,y:0},forwardLength=Math.hypot(forward.x||0,forward.y||0)||1,fx=forward.x/forwardLength,fy=forward.y/forwardLength;
    if(motion.mode==='none')return {x:start.x,y:start.y,progress:0,lateral:0,vertical:0};
    if(motion.mode==='actor_relative')return {x:start.x+fx*motion.progress*height+nx*motion.lateral*height,y:start.y+fy*motion.progress*height+ny*motion.lateral*height-motion.vertical*height,progress:motion.progress,lateral:motion.lateral,vertical:motion.vertical};
    return {x:start.x+dx*motion.progress+nx*motion.lateral*height,y:start.y+dy*motion.progress+ny*motion.lateral*height-motion.vertical*height,progress:motion.progress,lateral:motion.lateral,vertical:motion.vertical};
  }
  const KEYFRAME_OVERSHOOT_SPAN_RATIO=4.2;
  function resolveKeyframePosition(position,context={}){
    const start=context.actorAnchor||{x:0,y:0},end=context.targetAnchor||start,height=Math.max(.0001,Number(context.bodyHeight)||165),dx=end.x-start.x,dy=end.y-start.y,length=Math.hypot(dx,dy)||1,nx=-dy/length,ny=dx/length,value=normalizeKeyframePosition(position);
    let baseX,baseY;
    if(value.progress>1){
      const dir=Math.sign(dx)||(context.actorFacing===-1?-1:1);
      const span=Math.max(Math.abs(dx),height*KEYFRAME_OVERSHOOT_SPAN_RATIO);
      baseX=end.x+dir*(value.progress-1)*span;
      baseY=end.y;
    }else if(value.progress<0){
      const dir=Math.sign(dx)||(context.actorFacing===-1?-1:1);
      const span=Math.max(Math.abs(dx),height*KEYFRAME_OVERSHOOT_SPAN_RATIO);
      baseX=start.x+dir*value.progress*span;
      baseY=start.y;
    }else{
      baseX=start.x+dx*value.progress;
      baseY=start.y+dy*value.progress;
    }
    return {x:baseX+nx*value.lateral*height,y:baseY+ny*value.lateral*height-value.vertical*height};
  }
  function impactOriginAt(timeline,markerOrU,context={}){
    const tl=upgradeTimeline(timeline),endU=lastKeyframeUNormalized(tl),u=clamp(Math.round(typeof markerOrU==='number'?markerOrU:markerOrU?.u||0),0,endU),motion=rootMotionAtNormalized(tl,u);
    return motion.mode==='none'?resolveKeyframePosition(frameAtProgressNormalized(tl,u).position,context):resolveRootMotion(motion,context);
  }
  // actor_local x points forward and y points down on screen. Both are measured
  // in bodyHeight units from the actor's ground/render origin at this marker.
  function impactPointAt(timeline,marker,context={}){
    const point=marker?.kind==='impact'?marker.payload?.point:null;
    if(!point||point.space!=='actor_local'||!Number.isFinite(point.x)||!Number.isFinite(point.y))return null;
    const origin=impactOriginAt(timeline,marker,context),height=Math.max(.0001,Number(context.bodyHeight)||165),facing=context.actorFacing===-1||context.facing===-1?-1:context.actorFacing===1||context.facing===1?1:(context.targetAnchor?.x??1)<(context.actorAnchor?.x??0)?-1:1;
    return {x:origin.x+facing*point.x*height,y:origin.y+point.y*height};
  }
  function markersBetweenNormalized(tl,fromU,toU){const endU=lastKeyframeUNormalized(tl),includeZero=Number(fromU)<0,a=clamp(Math.round(fromU),0,endU),b=clamp(Math.round(toU),0,endU);return tl.markers.filter(marker=>b>=a?(marker.u>a||includeZero&&marker.u===0)&&marker.u<=b:marker.u<=a&&marker.u>b).map(copy);}
  function markersBetween(timeline,fromU,toU){return markersBetweenNormalized(upgradeTimeline(timeline),fromU,toU);}
  function impactEventsBetween(timeline,fromU,toU,context={}){
    const tl=upgradeTimeline(timeline);
    return markersBetweenNormalized(tl,fromU,toU).filter(marker=>marker.kind==='impact').map(marker=>({...marker,worldPoint:impactPointAt(tl,marker,context)}));
  }
  function evaluateTimelineNormalized(tl,time,context={},fromU=null){
    const requestedU=normalizedTimeForTimeline(tl,time),endU=lastKeyframeUNormalized(tl),u=Math.min(requestedU,endU),frame=frameAtProgressNormalized(tl,u),motion=rootMotionAtNormalized(tl,u);
    const markers=fromU===null?tl.markers.filter(marker=>marker.u===u).map(copy):markersBetweenNormalized(tl,fromU,u);
    const attachments=evaluateAttachments(frame,frame.from,frame.to,frame.progress,frame.segmentProgress);
    return {...frame,attachments:attachments.attachments,attachmentTransforms:attachments.attachmentTransforms,rootMotion:motion,rootPosition:resolveRootMotion(motion,context),markers,endU,endTime:lastKeyframeTimeNormalized(tl),ended:requestedU>=endU};
  }
  function evaluateTimeline(timeline,time,context={},fromU=null){return evaluateTimelineNormalized(upgradeTimeline(timeline),time,context,fromU);}
  function createTimelineSampler(timeline){
    // Keep one normalized timeline alive for the whole preview.  The editor can
    // mutate that object while dragging; refresh() is only needed when it
    // replaces the timeline object (for example after an operation batch).
    let tl=upgradeTimeline(timeline),frameHint=0,motionHint=0,lastU=null,lastSample=null;
    const reset=()=>{frameHint=0;motionHint=0;lastU=null;lastSample=null;};
    const sampleFrameAtProgress=u=>{const phase=clamp(Math.round(u),0,TIMELINE_BASIS);frameHint=timelineSegmentIndex(tl.frames,phase,frameHint);return frameAtProgressNormalized(tl,phase,frameHint);};
    const sampleFrameAt=time=>sampleFrameAtProgress(normalizedTimeForTimeline(tl,time));
    const sampleRootMotionAt=u=>{const phase=clamp(Math.round(u),0,TIMELINE_BASIS);motionHint=timelineSegmentIndex(tl.rootMotion.points,phase,motionHint);return rootMotionAtNormalized(tl,phase,motionHint);};
    const sampleMarkersBetween=(fromU,toU)=>markersBetweenNormalized(tl,fromU,toU);
    // A single call returns the frame, root motion, resolved root position and
    // event interval for one editor tick. Callers can pass the same result to
    // both the skeleton and timeline preview instead of sampling twice.
    const sampleEvaluate=(time,context={},fromU=null)=>{const result=evaluateTimelineNormalized(tl,time,context,fromU);lastU=result.u;lastSample=result;return result;};
    const sampler={
      get timeline(){return tl;},
      refresh(nextTimeline=tl){tl=upgradeTimeline(nextTimeline);reset();return sampler;},
      sampleFrameAtProgress,
      sampleFrameAt,
      sampleRootMotionAt,
      sampleMarkersBetween,
      sample:sampleEvaluate,
      sampleOnce:sampleEvaluate,
      // Keep the historical names available on the sampler.  frameAtProgress
      // consumes normalized u (0..10000); frameAt consumes milliseconds.
      frameAtProgress:sampleFrameAtProgress,
      frameAt:sampleFrameAt,
      rootMotionAt:sampleRootMotionAt,
      markersBetween:sampleMarkersBetween,
      evaluateTimeline:sampleEvaluate,
      lastKeyframeU:()=>lastKeyframeUNormalized(tl),
      lastKeyframeProgress:()=>lastKeyframeUNormalized(tl)/TIMELINE_BASIS,
      lastKeyframeTime:duration=>lastKeyframeTimeNormalized(tl,duration),
      get lastU(){return lastU;},
      get lastSample(){return lastSample;}
    };
    return sampler;
  }
  // Both the editor and the native/AI paths use these same atomic operations.
  function applyOperations(original,operations) {
    assert(Array.isArray(operations)&&operations.length>0&&operations.length<=1000,'操作须为 1～1000 条');
    let lib=upgradeLibrary(original);
    for(const op of operations) {
      assert(op && typeof op.type==='string','操作类型无效');
      const n=lib.nodes.find(n=>n.id===op.id);
      switch(op.type) {
        case 'library.replace': lib=copy(op.library);break;
        case 'group.create':
          lib.nodes.push({id:op.id,type:'group',name:op.name,parentId:op.parentId??null,visible:true,expanded:true});break;
        case 'pose.save': {
          assert(!n||n.type==='pose','姿势不能覆盖分组');
          const value={id:op.id,type:'pose',name:op.name,parentId:op.parentId??null,visible:n?.visible??true,snapshot:copy(op.snapshot)};
          if(n)Object.assign(n,value);else lib.nodes.push(value);
          const sync=timeline=>{for(const frame of timeline.frames||[])if(frame.poseId===op.id){
            frame.pose=copy(value.snapshot.pose);frame.visibility=copy(value.snapshot.visibility);frame.attachments=linkedAttachments(frame.attachments,value.snapshot.attachments);
          }};
          sync(lib.timeline);for(const action of lib.timelineActions)sync(action.timeline);
          break;
        }
        case 'node.rename':assert(n,'项目不存在');n.name=op.name;break;
        case 'node.move':assert(n,'项目不存在');n.parentId=op.parentId??null;
          lib.nodes.splice(lib.nodes.indexOf(n),1);lib.nodes.push(n);break;
        case 'node.reorder': {
          const target=lib.nodes.find(item=>item.id===op.targetId);
          assert(n&&target,'排序项目不存在');
          assert(op.placement==='before'||op.placement==='after','排序位置无效');
          assert(n.id!==target.id&&!descendants(lib,n.id).has(target.id),'不能将分组移到自身或子组中');
          n.parentId=target.parentId;
          lib.nodes.splice(lib.nodes.indexOf(n),1);
          lib.nodes.splice(lib.nodes.indexOf(target)+(op.placement==='after'?1:0),0,n);
          if(lib.draft.sourceId===n.id)lib.draft.parentId=n.parentId;
          break;
        }
        case 'node.expand':assert(n?.type==='group','分组不存在');n.expanded=op.expanded;break;
        case 'node.visibility':assert(n,'项目不存在');n.visible=op.visible;break;
        case 'library.visibility':lib.rootVisible=op.visible;for(const node of lib.nodes)node.visible=op.visible;break;
        case 'node.delete': {
          assert(n,'项目不存在');const ids=descendants(lib,n.id),deletedCurrentPose=ids.has(lib.draft.sourceId);lib.nodes=lib.nodes.filter(n=>!ids.has(n.id));
          const unlink=timeline=>{for(const frame of timeline.frames||[])if(ids.has(frame.poseId))frame.poseId=null;};
          unlink(lib.timeline);for(const action of lib.timelineActions)unlink(action.timeline);
          if(ids.has(lib.draft.parentId))lib.draft.parentId=null;
          if(deletedCurrentPose){
            const nextPose=lib.nodes.find(node=>node.type==='pose');
            lib.draft=nextPose?{...copy(nextPose.snapshot),name:nextPose.name,parentId:nextPose.parentId,sourceId:nextPose.id}:copy(defaultLibrary().draft);
          }
          if(ids.has(lib.editor.referencePoseId)){lib.editor.referencePoseId=null;lib.editor.referenceSource='default';}break;
        }
        case 'timeline.group.create':
          lib.timelineGroups.push({id:op.id,name:op.name,expanded:true});break;
        case 'timeline.group.rename': {
          const group=lib.timelineGroups.find(group=>group.id===op.id);assert(group,'动作分组不存在');group.name=op.name;break;
        }
        case 'timeline.group.expand': {
          const group=lib.timelineGroups.find(group=>group.id===op.id);assert(group,'动作分组不存在');group.expanded=op.expanded;break;
        }
        case 'timeline.group.delete': {
          const index=lib.timelineGroups.findIndex(group=>group.id===op.id);assert(index>=0,'动作分组不存在');
          lib.timelineGroups.splice(index,1);
          for(const action of lib.timelineActions)if(action.parentId===op.id)action.parentId=null;
          break;
        }
        case 'timeline.action.move': {
          const action=lib.timelineActions.find(action=>action.id===op.id);assert(action,'动作不存在');action.parentId=op.parentId??null;break;
        }
        case 'timeline.action.category': {
          const action=lib.timelineActions.find(action=>action.id===op.id);assert(action,'动作不存在');
          assert(TIMELINE_ACTION_CATEGORIES.includes(op.category),'请选择有效的动作类别');
          action.category=op.category;
          if(op.category==='active'){
            if(op.activeRole!==undefined){
              assert(ACTIVE_TIMELINE_ROLES.includes(op.activeRole),'请选择有效的主动动作类型');
              action.activeRole=op.activeRole;
            }
          }else{
            delete action.activeRole;
          }
          if(op.category==='hit')Object.assign(action,normalizeHitReactionAction(action));
          else if(OPTIONAL_REACTION_REGION_CATEGORIES.includes(op.category)){
            const normalized=normalizeOptionalReactionAction(action);
            delete action.reactionProfile;
            if(normalized.reactionRegion)action.reactionRegion=normalized.reactionRegion;else delete action.reactionRegion;
            action.timeline=normalized.timeline;
          }else{
            const stripped=stripHitReactionAction(action);
            delete action.reactionProfile;delete action.reactionRegion;action.timeline=stripped.timeline;
          }
          if(lib.activeTimelineId===action.id){
            if(op.preserveWorkingTimeline&&op.category!=='hit'){
              lib.timeline=upgradeTimeline(lib.timeline);
              lib.timeline.frames.forEach(frame=>delete frame.systemKey);
            }else if(op.preserveWorkingTimeline&&op.category==='hit'){
              const workingHit=normalizeHitReactionAction({...action,timeline:copy(lib.timeline)});
              lib.timeline=copy(workingHit.timeline);
            }else{
              lib.timeline=copy(action.timeline);
            }
          }
          break;
        }
        case 'timeline.action.activeRole': {
          const action=lib.timelineActions.find(action=>action.id===op.id);assert(action?.category==='active','主动动作不存在');
          assert(ACTIVE_TIMELINE_ROLES.includes(op.activeRole),'请选择有效的主动动作类型');
          if(['startup','recovery'].includes(op.activeRole)){
            const hasSavedImpact=(action.timeline?.markers||[]).some(marker=>marker.kind==='impact');
            const hasWorkingImpact=lib.activeTimelineId===action.id&&(lib.timeline?.markers||[]).some(marker=>marker.kind==='impact');
            assert(!hasSavedImpact&&!hasWorkingImpact,'起手与收招片段不能包含攻击点，请先删除攻击点');
          }
          action.activeRole=op.activeRole;
          break;
        }
        case 'timeline.action.hitRegion':
        case 'timeline.action.reactionRegion': {
          const action=lib.timelineActions.find(action=>action.id===op.id);
          assert(action&&REACTION_REGION_CATEGORIES.includes(action.category),'当前动作类别不支持设置部位');
          if(action.category==='hit'){
            assert(HIT_REGIONS.includes(op.region),'请选择有效的受击部位');
            action.reactionRegion=op.region;
          }else if(op.region===''||op.region===null||op.region===undefined||op.region==='any'){
            delete action.reactionRegion;
          }else{
            assert(HIT_REGIONS.includes(op.region),'请选择有效的对应部位');
            action.reactionRegion=op.region;
          }
          break;
        }
        case 'timeline.action.weaponCategories': {
          const action=lib.timelineActions.find(action=>action.id===op.id);assert(action,'动作不存在');
          assert(Array.isArray(op.weaponCategories),'适用武器类别必须为数组');
          for(const raw of op.weaponCategories){
            assert(Boolean(ACTION_WEAPON_CATEGORY_ALIASES[String(raw||'').trim()]),'请选择有效的武器类别');
          }
          const next=normalizeActionWeaponCategories(op.weaponCategories);
          if(next.length)action.weaponCategories=next;else delete action.weaponCategories;
          break;
        }
        case 'timeline.action.delete': {
          const index=lib.timelineActions.findIndex(action=>action.id===op.id);assert(index>=0,'动作不存在');
          assert(lib.timelineActions.length>1,'至少保留一个动作');
          lib.timelineActions.splice(index,1);
          const clearReference=timeline=>{const context=timeline?.previewContext;if(context?.referenceActionId!==op.id)return;
            context.referenceActionId=null;if(context.guides)context.guides.referenceAction=false;};
          clearReference(lib.timeline);
          for(const action of lib.timelineActions)clearReference(action.timeline);
          if(lib.activeTimelineId===op.id){
            lib.activeTimelineId=lib.timelineActions[0].id;
            lib.timeline=copy(lib.timelineActions[0].timeline);
          }
          break;
        }
        case 'draft.update':lib.draft={...lib.draft,...copy(op.patch)};break;
        case 'timeline.update':lib.timeline=copy(op.timeline);break;
        case 'editor.update': {
          const patch=copy(op.patch||{});
          if(patch.groundMode==='locked'&&lib.editor.groundMode!=='locked'&&patch.groundY===undefined)patch.groundY=footBottom(lib.draft.pose,lib.draft.visibility,lib.editor.groundY);
          lib.editor={...lib.editor,...patch};break;
        }
        default:throw new Error('未知火柴人操作：'+op.type);
      }
      lib=fillLibraryDefaults(lib);validateLibrary(lib);
    }
    return lib;
  }
  function shadeHexColor(hex,factor){
    const value=String(hex||'').trim();
    if(!/^#[0-9a-fA-F]{6}$/.test(value))return value||'#ffe14b';
    const num=parseInt(value.slice(1),16),r=(num>>16)&255,g=(num>>8)&255,b=num&255;
    const nr=clamp(Math.round(r*factor),0,255);
    const ng=clamp(Math.round(g*(factor<1?factor*.94:factor)),0,255);
    const nb=clamp(Math.round(b*(factor<1?factor*.80:factor)),0,255);
    return `rgb(${nr},${ng},${nb})`;
  }
  function taperedCapsulePath(A,C,B,r0,r1,bulge=0.05){
    const N=8,pts=[],left=[],right=[];
    let fallbackDx=B.x-A.x,fallbackDy=B.y-A.y;
    const fl=Math.hypot(fallbackDx,fallbackDy);
    if(fl<1e-4){fallbackDx=0;fallbackDy=1;}else{fallbackDx/=fl;fallbackDy/=fl;}
    for(let i=0;i<=N;i++){
      const t=i/N,mt=1-t;
      const px=mt*mt*A.x+2*mt*t*C.x+t*t*B.x;
      const py=mt*mt*A.y+2*mt*t*C.y+t*t*B.y;
      let dx=2*mt*(C.x-A.x)+2*t*(B.x-C.x);
      let dy=2*mt*(C.y-A.y)+2*t*(B.y-C.y);
      const dl=Math.hypot(dx,dy);
      if(dl<1e-4){dx=fallbackDx;dy=fallbackDy;}else{dx/=dl;dy/=dl;}
      const nx=-dy,ny=dx;
      const r=Math.max(.8,(r0+(r1-r0)*t)*(1+bulge*Math.sin(Math.PI*t)));
      pts.push({x:px,y:py,nx,ny,r});
      left.push({x:px+nx*r,y:py+ny*r});
      right.push({x:px-nx*r,y:py-ny*r});
    }
    const d=[`M ${left[0].x.toFixed(2)} ${left[0].y.toFixed(2)}`];
    for(let i=1;i<=N;i++)d.push(`L ${left[i].x.toFixed(2)} ${left[i].y.toFixed(2)}`);
    const end=pts[N],aEndL=Math.atan2(end.ny,end.nx);
    for(let k=1;k<=5;k++){const ang=aEndL-(k/6)*Math.PI;d.push(`L ${(end.x+Math.cos(ang)*end.r).toFixed(2)} ${(end.y+Math.sin(ang)*end.r).toFixed(2)}`);}
    for(let i=N;i>=0;i--)d.push(`L ${right[i].x.toFixed(2)} ${right[i].y.toFixed(2)}`);
    const start=pts[0],aStartR=Math.atan2(-start.ny,-start.nx);
    for(let k=1;k<=5;k++){const ang=aStartR-(k/6)*Math.PI;d.push(`L ${(start.x+Math.cos(ang)*start.r).toFixed(2)} ${(start.y+Math.sin(ang)*start.r).toFixed(2)}`);}
    d.push('Z');
    return d.join(' ');
  }
  function torsoSilhouettePath(p,j,map,scale,profile=silhouetteProfile,facing=1){
    const g=curveGeometry(p,'torso',j),A=map(g.a),C=map(g.control),B=map(g.b);
    const yawRad=rad(p.yaw),cosY=Math.abs(Math.cos(yawRad)),sinY=Math.abs(Math.sin(yawRad));
    const sinYaw=Math.sin(yawRad)*(facing||1);
    const bodyMul=profile.bodyThick??1.10;
    const shoulderFront=(profile.shoulderFront??19.5)*bodyMul;
    const waistFront=(profile.waistFront??13.0)*bodyMul;
    const hipFront=(profile.hipFront??15.5)*bodyMul;
    const wShoulder=Math.hypot(shoulderFront*cosY,shoulderFront*.60*sinY)*scale;
    const wWaist=Math.hypot(waistFront*cosY,waistFront*.80*sinY)*scale;
    const wHip=Math.hypot(hipFront*cosY,hipFront*.72*sinY)*scale;
    const wNeck=5.4*bodyMul*scale;
    const widthStops=[[0,wHip*.84],[.14,wHip],[.39,wWaist],[.64,wWaist*.35+wShoulder*.65],[.84,wShoulder],[.92,wShoulder*.86],[1,wNeck]];
    const sampleWidth=t=>{
      for(let i=0;i<widthStops.length-1;i++){
        const [t0,w0]=widthStops[i],[t1,w1]=widthStops[i+1];
        if(t<=t1){const u=(t-t0)/(t1-t0),s=u*u*(3-2*u);return w0+(w1-w0)*s;}
      }
      return wNeck;
    };
    const N=14,pts=[],left=[],right=[];
    for(let i=0;i<=N;i++){
      const t=i/N,mt=1-t;
      const px=mt*mt*A.x+2*mt*t*C.x+t*t*B.x;
      const py=mt*mt*A.y+2*mt*t*C.y+t*t*B.y;
      let dx=2*mt*(C.x-A.x)+2*t*(B.x-C.x);
      let dy=2*mt*(C.y-A.y)+2*t*(B.y-C.y);
      const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
      const nx=-dy,ny=dx,hw=sampleWidth(t);
      const chestShift=Math.sin(Math.PI*Math.pow(t,.85))*2.2*scale*sinYaw;
      const cx=px+nx*chestShift,cy=py+ny*chestShift;
      pts.push({x:cx,y:cy,nx,ny,hw});
      left.push({x:cx+nx*hw,y:cy+ny*hw});
      right.push({x:cx-nx*hw,y:cy-ny*hw});
    }
    const d=[`M ${left[0].x.toFixed(2)} ${left[0].y.toFixed(2)}`];
    for(let i=1;i<=N;i++)d.push(`L ${left[i].x.toFixed(2)} ${left[i].y.toFixed(2)}`);
    const top=pts[N],aTopL=Math.atan2(top.ny,top.nx);
    for(let k=1;k<=4;k++){const ang=aTopL-(k/5)*Math.PI;d.push(`L ${(top.x+Math.cos(ang)*top.hw).toFixed(2)} ${(top.y+Math.sin(ang)*top.hw*.7).toFixed(2)}`);}
    for(let i=N;i>=0;i--)d.push(`L ${right[i].x.toFixed(2)} ${right[i].y.toFixed(2)}`);
    const bot=pts[0],aBotR=Math.atan2(-bot.ny,-bot.nx);
    for(let k=1;k<=4;k++){const ang=aBotR-(k/5)*Math.PI;d.push(`L ${(bot.x+Math.cos(ang)*bot.hw).toFixed(2)} ${(bot.y+Math.sin(ang)*bot.hw*.72).toFixed(2)}`);}
    d.push('Z');
    return d.join(' ');
  }
  function renderSilhouetteSvg(make,{
    pose,visibility={},map,scale=1,facing=1,idPrefix='pd-sil',
    profile=silhouetteProfile,
    inkColor='#ffe14b',
    sideColors=false,
    palette=null,
    lineColor='rgba(22,16,6,0.88)',
    skipLines=false,
    boneClass='paperdoll-battle-bone',
    headClass='paperdoll-battle-head',
    headAttrs=null,
    includeDataAttrs=false,
    slotNodes=null
  }){
    const j=rig(pose),vis=visibility||{};
    const bodyMul=profile.bodyThick??1.10;
    const limbMul=bodyMul*(profile.limbThick??1.25);
    const headMul=profile.headScale??0.85;
    const taperFactor=profile.taper??1.0;
    const depthRatio=profile.depthDarken??0.18;
    const lerp=(u,v,t)=>u+(v-u)*t;
    const limbRadii={
      lu:[lerp(5.0,6.4,taperFactor)*limbMul,lerp(5.0,4.4,taperFactor)*limbMul],
      ru:[lerp(5.0,6.4,taperFactor)*limbMul,lerp(5.0,4.4,taperFactor)*limbMul],
      ll:[lerp(5.0,4.6,taperFactor)*limbMul,lerp(5.0,2.9,taperFactor)*limbMul],
      rl:[lerp(5.0,4.6,taperFactor)*limbMul,lerp(5.0,2.9,taperFactor)*limbMul],
      lt:[lerp(5.0,7.6,taperFactor)*limbMul,lerp(5.0,5.1,taperFactor)*limbMul],
      rt:[lerp(5.0,7.6,taperFactor)*limbMul,lerp(5.0,5.1,taperFactor)*limbMul],
      ls:[lerp(5.0,5.2,taperFactor)*limbMul,lerp(5.0,3.1,taperFactor)*limbMul],
      rs:[lerp(5.0,5.2,taperFactor)*limbMul,lerp(5.0,3.1,taperFactor)*limbMul]
    };
    const sideBase=side=>{
      if(palette)return palette[side]||palette.center||inkColor;
      if(sideColors)return side==='left'?'#2c88d9':side==='right'?'#e35d44':'#eab308';
      return inkColor;
    };
    const colorForZ=(z,side,isCenter)=>{
      const base=sideBase(side);
      if(isCenter||skipLines)return base;
      const dz=z-j.hip.z;
      if(dz>=-1.5)return base;
      const norm=clamp(dz/22,-1,0);
      return shadeHexColor(base,1+norm*(sideColors?depthRatio*.65:depthRatio));
    };
    const groups=[];
    for(const [upper,lower,side,kind]of [['lu','ll','left','arm'],['ru','rl','right','arm'],['lt','ls','left','leg'],['rt','rs','right','leg']]){
      const showUpper=vis[upper]!==false,showLower=vis[lower]!==false;
      if(!showUpper&&!showLower)continue;
      const gu=curveGeometry(pose,upper,j),gl=curveGeometry(pose,lower,j);
      const zs=[];
      if(showUpper)zs.push((gu.a.z+gu.b.z)/2);
      if(showLower)zs.push((gl.a.z+gl.b.z)/2);
      const chainZ=zs.reduce((sum,v)=>sum+v,0)/zs.length;
      const isFar=(chainZ-j.hip.z)<-1.5;
      const fill=colorForZ(chainZ,side,false);
      const [ur0,ur1]=limbRadii[upper],[lr0,lr1]=limbRadii[lower];
      const items=[];
      if(showUpper)items.push({tag:'path',bone:upper,side,segment:'upper',z:(gu.a.z+gu.b.z)/2,
        attrs:{d:taperedCapsulePath(map(gu.a),map(gu.control),map(gu.b),ur0*scale,ur1*scale,.05*taperFactor)},fill});
      if(showLower)items.push({tag:'path',bone:lower,side,segment:'lower',z:(gl.a.z+gl.b.z)/2,
        attrs:{d:taperedCapsulePath(map(gl.a),map(gl.control),map(gl.b),lr0*scale,lr1*scale,.05*taperFactor)},fill});
      groups.push({z:chainZ,kind,side,isFar,socketPt:showUpper?map(gu.a):null,socketRadius:ur0*scale,items});
    }
    const showTorso=vis.torso!==false,showHead=vis.head!==false;
    if(showTorso||showHead){
      const centerFill=colorForZ(j.hip.z,'center',true);
      const items=[];
      if(showTorso){
        items.push({tag:'path',bone:'torso',side:'center',segment:'torso',z:(j.hip.z+j.neck.z)/2,
          attrs:{d:torsoSilhouettePath(pose,j,map,scale,profile,facing)},fill:centerFill});
      }
      if(showHead){
        const neckA=map(j.neck),headB=map(j.head),neckMid={x:(neckA.x+headB.x)/2,y:(neckA.y+headB.y)/2};
        items.push({tag:'path',bone:'head',side:'center',segment:'neck',z:(j.neck.z+j.head.z)/2,
          attrs:{d:taperedCapsulePath(neckA,neckMid,headB,5.2*bodyMul*scale,4.4*bodyMul*scale,0)},fill:centerFill});
        const headPos=map(j.head);
        items.push({tag:'circle',bone:'head',side:'center',segment:'head',z:j.head.z,
          attrs:{cx:headPos.x,cy:headPos.y,r:bodyProfile.headRadius*headMul*scale},fill:centerFill});
      }
      groups.push({z:(j.hip.z+j.neck.z)/2,kind:'center',side:'center',isFar:false,socketPt:null,socketRadius:0,items});
    }
    const farGroups=groups.filter(g=>g.isFar).sort((a,b)=>a.z-b.z);
    const centerGrp=groups.find(g=>g.kind==='center')||null;
    const nearLimbs=groups.filter(g=>!g.isFar&&g.kind!=='center').sort((a,b)=>a.z-b.z);
    const ordered=[...farGroups,...(centerGrp?[centerGrp]:[]),...nearLimbs];
    const lineWidth=skipLines?0:Math.max(1.2,(profile.crossLineWidth??2.2)*2.2)*scale;
    const defs=make('defs');
    let hasDefs=false;
    const outNodes=[];
    const drawnUnder=[];
    const makeGeom=(item,extra)=>make(item.tag,{...item.attrs,...extra});
    ordered.forEach((grp,idx)=>{
      const g=make('g',{class:'paperdoll-silhouette-group'});
      if(!skipLines&&idx>0&&lineWidth>0){
        const torsoOnly=drawnUnder.filter(e=>e.kind==='center');
        const nonCenterUnder=drawnUnder.filter(e=>e.kind!=='center');
        let socketMaskId='';
        if(!grp.isFar&&grp.socketPt){
          socketMaskId=`${idPrefix}-sm-${idx}`;
          const mask=make('mask',{id:socketMaskId,maskUnits:'userSpaceOnUse',x:-4000,y:-4000,width:8000,height:8000});
          mask.append(make('rect',{x:-4000,y:-4000,width:8000,height:8000,fill:'#ffffff'}));
          mask.append(make('circle',{cx:grp.socketPt.x.toFixed(2),cy:grp.socketPt.y.toFixed(2),r:(grp.socketRadius*1.42).toFixed(2),fill:'#000000'}));
          defs.append(mask);hasDefs=true;
        }
        if(profile.crossNearTorso!==false&&torsoOnly.length&&grp.kind!=='center'){
          const tClipId=`${idPrefix}-tc-${idx}`;
          const tClip=make('clipPath',{id:tClipId});
          for(const entry of torsoOnly)tClip.append(makeGeom(entry.item,{}));
          defs.append(tClip);hasDefs=true;
          const torsoSep=make('g',{'clip-path':`url(#${tClipId})`,'pointer-events':'none'});
          for(const item of grp.items){
            const attrs={fill:'none',stroke:lineColor,'stroke-width':lineWidth,'stroke-linejoin':'round','stroke-linecap':'round','pointer-events':'none'};
            if(socketMaskId&&item.segment==='upper')attrs.mask=`url(#${socketMaskId})`;
            torsoSep.append(makeGeom(item,attrs));
          }
          g.append(torsoSep);
        }
        const shouldDrawLimbSep=grp.kind==='center'?profile.crossTorsoFar!==false:true;
        if(shouldDrawLimbSep&&nonCenterUnder.length){
          const fClipId=`${idPrefix}-fc-${idx}`;
          const fClip=make('clipPath',{id:fClipId});
          for(const entry of nonCenterUnder)fClip.append(makeGeom(entry.item,{}));
          defs.append(fClip);hasDefs=true;
          const limbSep=make('g',{'clip-path':`url(#${fClipId})`,'pointer-events':'none'});
          if(!grp.isFar&&grp.kind!=='center'&&centerGrp){
            const ntmId=`${idPrefix}-ntm-${idx}`;
            const mask=make('mask',{id:ntmId,maskUnits:'userSpaceOnUse',x:-4000,y:-4000,width:8000,height:8000});
            mask.append(make('rect',{x:-4000,y:-4000,width:8000,height:8000,fill:'#ffffff'}));
            for(const cItem of centerGrp.items)mask.append(makeGeom(cItem,{fill:'#000000',stroke:'none'}));
            defs.append(mask);hasDefs=true;
            limbSep.setAttribute('mask',`url(#${ntmId})`);
          }
          for(const item of grp.items){
            limbSep.append(makeGeom(item,{fill:'none',stroke:lineColor,'stroke-width':lineWidth,'stroke-linejoin':'round','stroke-linecap':'round','pointer-events':'none'}));
          }
          g.append(limbSep);
        }
      }
      for(const item of grp.items){
        const isHeadCircle=item.segment==='head';
        const sideClass=sideColors?` sf-side-${item.side}`:'';
        const cls=(isHeadCircle?headClass:boneClass)+sideClass+' sf-silhouette-shape';
        const extra={fill:item.fill,stroke:'none',class:cls};
        if(includeDataAttrs){
          if(!isHeadCircle)extra['data-render-bone']=item.bone;
          extra['data-limb-side']=item.side;
          extra['data-depth']=item.z;
        }
        if(isHeadCircle&&headAttrs)Object.assign(extra,headAttrs);
        g.append(makeGeom(item,extra));
        drawnUnder.push({item,kind:grp.kind,isFar:grp.isFar});
      }
      outNodes.push({band:grp.isFar?'far':grp.kind==='center'?'center':'near',node:g});
    });
    const farOut=outNodes.filter(e=>e.band==='far').map(e=>e.node);
    const centerOut=outNodes.filter(e=>e.band==='center').map(e=>e.node);
    const nearOut=outNodes.filter(e=>e.band==='near').map(e=>e.node);
    if(slotNodes&&typeof slotNodes==='object'){
      const assembled=[
        ...(slotNodes.behind_body||[]),
        ...farOut,
        ...(slotNodes.between_far_and_torso||[]),
        ...centerOut,
        ...(slotNodes.between_torso_and_near||[]),
        ...nearOut,
        ...(slotNodes.in_front_of_body||[])
      ];
      return hasDefs?[defs,...assembled]:assembled;
    }
    const plain=[...farOut,...centerOut,...nearOut];
    return hasDefs?[defs,...plain]:plain;
  }
  function groupAttachmentNodesByDepthSlot(pose,entries,getAttachment=item=>item.attachment,getNode=item=>item.node){
    const slots={behind_body:[],between_far_and_torso:[],between_torso_and_near:[],in_front_of_body:[]};
    if(!Array.isArray(entries)||!entries.length)return slots;
    const j=rig(pose);
    entries.map((entry,index)=>({entry,index,att:getAttachment(entry)}))
      .sort((a,b)=>((a.att?.zIndex||0)-(b.att?.zIndex||0))||(a.index-b.index))
      .forEach(({entry,att})=>{
        const slot=resolveAttachmentDepthSlot(pose,att,j);
        (slots[slot]||slots.in_front_of_body).push(getNode(entry));
      });
    return slots;
  }
  function hitRegionTargetPoint(pose=base,region=DEFAULT_HIT_REGION,joints=null){
    const source=pose&&typeof pose==='object'?pose:base;
    const r=joints||rig(source);
    const resolved=HIT_REGIONS.includes(region)?region:DEFAULT_HIT_REGION;
    if(resolved==='head'&&r.head)return {x:r.head.x,y:r.head.y};
    if(resolved==='lower'&&r.hip){
      const hasKnees=r.lk&&r.rk&&Number.isFinite(r.lk.x)&&Number.isFinite(r.rk.x);
      if(hasKnees)return {x:(r.hip.x+(r.lk.x+r.rk.x)/2)/2,y:(r.hip.y+(r.lk.y+r.rk.y)/2)/2};
      return {x:r.hip.x,y:r.hip.y};
    }
    const mid=curveGeometry(source,'torso',r).mid;
    return {x:mid.x,y:mid.y};
  }
  function hitRegionTargetOffsetRatio(pose=base,region=DEFAULT_HIT_REGION,facing=1,joints=null){
    const source=pose&&typeof pose==='object'?pose:base;
    const pt=hitRegionTargetPoint(source,region,joints);
    const sign=facing===-1?-1:1;
    const originX=Number.isFinite(source.x)?source.x:0;
    return sign*((pt.x-originX)/215);
  }
  return {base,bodyProfile,silhouetteProfile,labels,defs,chains,handleDefs,boneKeys,angleKeys,layerLabels,attachmentSocketIds,attachmentModes,ATTACHMENT_DEPTH_LAYERS,ATTACHMENT_DEPTH_LAYER_LABELS,TIMELINE_BASIS,MAX_TIMELINE_ACTIONS,MAX_TIMELINE_GROUPS,TIMELINE_LIMITS,TIMELINE_MIN_DURATION,TIMELINE_ACTION_CATEGORIES,ACTION_WEAPON_CATEGORIES,ACTION_WEAPON_CATEGORY_LABELS,ACTION_WEAPON_CATEGORY_SHORT_LABELS,normalizeActionWeaponCategories,ACTIVE_TIMELINE_ROLES,ACTIVE_TIMELINE_ROLE_LABELS,ACTIVE_TIMELINE_DEFAULT_DURATIONS,DEFAULT_ACTIVE_TIMELINE_ROLE,STRIKE_ANCHOR_MODES,activeTimelineRole,isReusableActiveRole,allowsAttackPoints,defaultDurationForAction,isTimelineEffectVisible,HIT_REACTION_PROFILE,HIT_REACTION_DURATION,HIT_REACTION_FRAMES,HIT_REGIONS,HIT_REGION_LABELS,DEFAULT_HIT_REGION,REACTION_REGION_CATEGORIES,OPTIONAL_REACTION_REGION_CATEGORIES,actionReactionRegion,hitRegionTargetPoint,hitRegionTargetOffsetRatio,clamp,shortest,rad,deg,copy,
    snapshot,defaultVisibility,defaultLibrary,upgradeLibrary,validatePose,validateLibrary,applyOperations,effectiveVisible,descendants,pathName,
    curveGeometry,footBottom,groundY,referencePose,referenceSnapshot,shadeHexColor,taperedCapsulePath,torsoSilhouettePath,renderSilhouetteSvg,resolveAttachmentDepthSlot,groupAttachmentNodesByDepthSlot,
    rig,vector,globalAngle,parentAngle,displayAngle,displayLength,alignChainToView,alignTorsoToView,setDisplayAngle,setDisplayLength,setCurve,solveIK,moveMiddleJoint,solveIKView,moveMiddleJointView,rotateChainFKView,
    MIRROR_SOCKET_MAP,MIRROR_BONE_MAP,mirrorPose,mirrorVisibility,mirrorAttachment,mirrorSnapshot,
    defaultTimeline,defaultPreviewContext,normalizePreviewContext,upgradeTimeline,normalizeTimeline:upgradeTimeline,normalizeHitReactionTimeline,normalizeHitReactionAction,hasHitReactionFrames,createTimelineSampler,prepareTimeline:createTimelineSampler,validateTimeline,normalizeTransition,normalizeKeyframePosition,ensureTimelineFrameIds,moveTimelineFrame,removeTimelineFrame,normalizeAttachmentTransform,normalizeAttachment,normalizeAttachments,linkedAttachments,attachmentWorldTransform,attachmentLocalFromWorld,socketTransform,interpolateAttachmentStates,interpolateAttachments,evaluateAttachments,easingProgress,normalizedTime,lastKeyframeU,lastKeyframeProgress,lastKeyframeTime,TIMELINE_EFFECT_ANCHORS,TIMELINE_EFFECT_ANCHOR_LABELS,normalizeTimelineEffectFrame,normalizeTimelineEffectClip,shiftTimelineEffectClip,resizeTimelineEffectClip,sampleTimelineEffect,timelineEffectsAt,resolveTimelineEffectPosition,PROCEDURAL_EFFECT_KINDS,PROCEDURAL_EFFECT_KIND_LABELS,PROCEDURAL_EFFECT_COLOR_SWATCHES,PROCEDURAL_EFFECT_PRESETS,normalizeProceduralEffectClip,resolveProceduralEffectRange,shiftProceduralEffectClip,resizeProceduralEffectClip,resolveWeaponTrailPoints,interpolate,frameAt,frameAtProgress,rootMotionAt,resolveRootMotion,resolveKeyframePosition,impactOriginAt,impactPointAt,attackPointType,attackPointRegion,markersBetween,impactEventsBetween,evaluateTimeline};
});
