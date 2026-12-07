(() => {
  'use strict';

  const root = document.getElementById('formula-simulator-root');
  if (!root) return;

  const STATUS = {
    locked: {label:'已定稿', className:'locked'},
    suggested: {label:'首轮建议', className:'suggested'},
    pending: {label:'待定', className:'pending'}
  };
  const GROUPS = [
    {id:'attributes',name:'属性推导',description:'按「原生输入 → 等级成长 → 衍生输出」查看每个属性的来源和公式。',nodes:[
      {id:'level',stage:'input',name:'人物等级',status:'locked',formula:'人物等级 = 角色当前等级 L',inputs:'角色等级',outputs:'等级 L',details:'人物等级进入等级成长曲线，也会参与等级差、等级倍率等战斗判定。'},
      {id:'strength',stage:'input',name:'力道',status:'locked',formula:'力道 = 基础力道 + 装备固定值 + 装备百分比修正',inputs:'基础力道、装备 / Buff / 称号',outputs:'最终力道',details:'力道是原生属性，主要驱动外功攻击、外功防御；装备可以直接提供力道固定值或百分比。'},
      {id:'spirit',stage:'input',name:'气劲',status:'locked',formula:'气劲 = 基础气劲 + 装备固定值 + 装备百分比修正',inputs:'基础气劲、装备 / Buff / 称号',outputs:'最终气劲',details:'气劲是原生属性，主要驱动内功攻击、内功防御和内力上限；装备可以直接提供气劲固定值或百分比。'},
      {id:'constitution',stage:'input',name:'根骨',status:'locked',formula:'根骨 = 基础根骨 + 装备固定值 + 装备百分比修正',inputs:'基础根骨、装备 / Buff / 称号',outputs:'最终根骨',details:'根骨是原生属性，主要驱动外功防御、内功防御、气血上限和御心；装备可以直接提供根骨固定值或百分比。'},
      {id:'agility',stage:'input',name:'身法',status:'locked',formula:'身法 = 基础身法 + 装备固定值 + 装备百分比修正',inputs:'基础身法、装备 / Buff / 称号',outputs:'最终身法',details:'身法是原生属性，主要驱动命中、闪避、会心和招架；装备可以直接提供身法固定值或百分比。'},
      {id:'martial-routine',stage:'input',name:'当前套路',status:'locked',formula:'套路等级 + wai / nei / hit / crit / parry 系数（含门派 100%/75% 倍率）',inputs:'激发套路、武学等级、武器匹配',outputs:'套路武学核心',details:'当前武器匹配的激发套路提供外攻、内功、命中、会心和招架系数；没有合法激发时回落到七门套路根基之一（含基础枪法）。'},
      {id:'martial-internal',stage:'input',name:'当前内功',status:'locked',formula:'内功等级 + wai_def / nei_def / qi / neili / non_crit 系数（含门派倍率）',inputs:'激发内功、武学等级',outputs:'内功武学核心',details:'当前激发内功提供外功防御(wai_def)、内功防御(nei_def)、气血、内力和御心系数；没有合法激发时回落到基础内功。'},
      {id:'martial-lightness',stage:'input',name:'当前轻功',status:'locked',formula:'轻功等级 + hit / dodge / crit / parry 系数（含门派倍率）',inputs:'激发轻功、武学等级',outputs:'轻功武学核心',details:'当前激发轻功提供命中、闪避、会心和招架系数；没有合法激发时回落到基础轻功。'},
      {id:'growth',stage:'growth',name:'等级成长曲线',status:'locked',formula:'标准：0.1 × L ÷ (L + 85)；气血：0.4 × L ÷ (L + 15)',inputs:'人物等级 L',outputs:'标准成长率 / 气血成长率',details:'标准曲线用于除气血外的属性，渐近上限为 +10%；气血曲线渐近上限为 +40%，气血另有等级 × 50 固定值。',params:[['standardFactor','标准曲线系数',0.1,0.01],['standardHalf','标准曲线半衰常数',85,1],['qiFactor','气血曲线系数',0.4,0.01],['qiHalf','气血曲线半衰常数',15,1]]},
      {id:'wai-at',stage:'derived',name:'外功攻击',status:'locked',formula:'(20 + 当前套路 wai × 套路等级 ÷ 100 × 门派倍率) × (1 + 力道×0.5% + 10% + 标准成长率) + 武学被动层 + 装备层',inputs:'力道、当前套路 wai、套路等级、等级成长、武学被动、装备衍生属性',outputs:'最终外功攻击',details:'基础常数 20；力道按 0.5% 转为属性加成；当前套路的 wai 系数进入武学核心（离派按 75% 单次衰减，普攻与直伤不再二次乘 75%）。'},
      {id:'nei-at',stage:'derived',name:'内功攻击',status:'locked',formula:'(20 + 当前套路 nei × 套路等级 ÷ 100 × 门派倍率) × (1 + 气劲×0.6% + 10% + 标准成长率) + 武学被动层 + 装备层',inputs:'气劲、当前套路 nei、套路等级、等级成长、武学被动、装备衍生属性',outputs:'最终内功攻击',details:'基础常数 20；气劲按 0.6% 转为属性加成；当前套路的 nei 系数进入武学核心。'},
      {id:'wai-def',stage:'derived',name:'外功防御',status:'locked',formula:'(20 + 当前内功 wai_def × 内功等级 ÷ 100 × 门派倍率) × (1 + 力道×0.3% + 根骨×0.6% + 10% + 标准成长率) + 武学被动层 + 装备层',inputs:'力道、根骨、当前内功 wai_def、内功等级、等级成长',outputs:'最终外功防御',details:'基础常数 20；由力道和根骨共同驱动；当前内功的 wai_def 系数进入武学核心。'},
      {id:'nei-def',stage:'derived',name:'内功防御',status:'locked',formula:'(20 + 当前内功 nei_def × 内功等级 ÷ 100 × 门派倍率) × (1 + 根骨×0.6% + 气劲×0.3% + 10% + 标准成长率) + 武学被动层 + 装备层',inputs:'根骨、气劲、当前内功 nei_def、内功等级、等级成长',outputs:'最终内功防御',details:'基础常数 20；由根骨和气劲共同驱动；当前内功的 nei_def 系数进入武学核心。'},
      {id:'max-qi',stage:'derived',name:'气血上限',status:'locked',formula:'(300 + 当前内功 qi × 内功等级 ÷ 100 × 门派倍率) × (1 + 根骨×1.0% + 10% + 气血成长率) + L×50 + 武学被动层 + 装备层',inputs:'根骨、当前内功 qi、内功等级、人物等级、装备衍生属性',outputs:'最终气血上限',details:'基础常数 300；根骨按 1.0% 转为属性加成；使用气血成长曲线，并额外增加人物等级 × 50 的固定值。'},
      {id:'max-neili',stage:'derived',name:'内力上限',status:'locked',formula:'(100 + 当前内功 neili × 内功等级 ÷ 100 × 门派倍率) × (1 + 气劲×1.6% + 80% + 标准成长率) + 武学被动层 + 装备层',inputs:'气劲、当前内功 neili、内功等级、等级成长',outputs:'最终内力上限',details:'基础常数 100；气劲按 1.6% 转为属性加成；内力核心成长率为 +80%。'},
      {id:'hit',stage:'derived',name:'命中',status:'locked',formula:'(10 + 轻功 hit × 轻功等级 ÷ 100 × 轻功倍率 + 套路 hit × 套路等级 ÷ 100 × 套路倍率) × (1 + 身法×0.7% + 5% + 标准成长率) + 武学被动层 + 装备层',inputs:'身法、轻功 hit/等级、套路 hit/等级、等级成长',outputs:'最终命中',details:'基础常数 10；已定稿拆分双等级：轻功与套路各自乘以各自等级与门派倍率。'},
      {id:'dodge',stage:'derived',name:'闪避',status:'locked',formula:'(10 + 当前轻功 dodge × 轻功等级 ÷ 100 × 门派倍率) × (1 + 身法×0.6% − 10% + 标准成长率) + 武学被动层 + 装备层',inputs:'身法、轻功 dodge、轻功等级、等级成长',outputs:'最终闪避',details:'基础常数 10；闪避的核心成长率为 −10%，压低自然增长，主要依靠轻功和装备提升。'},
      {id:'crit-stat',stage:'derived',name:'会心',status:'locked',formula:'(10 + 轻功 crit × 轻功等级 ÷ 100 × 轻功倍率 + 套路 crit × 套路等级 ÷ 100 × 套路倍率) × (1 + 身法×0.5% − 5% + 标准成长率) + 武学被动层 + 装备层',inputs:'身法、轻功 crit/等级、套路 crit/等级、等级成长',outputs:'最终会心',details:'基础常数 10；已定稿拆分双等级：轻功与套路各自乘以各自等级与门派倍率；核心成长率为 −5%。'},
      {id:'anti-crit',stage:'derived',name:'御心',status:'locked',formula:'(10 + 当前内功 non_crit × 内功等级 ÷ 100 × 门派倍率) × (1 + 根骨×0.5% + 20% + 标准成长率) + 武学被动层 + 装备层',inputs:'根骨、内功 non_crit、内功等级、等级成长',outputs:'最终御心',details:'御心是会心的对抗属性；基础常数 10，由当前内功的 non_crit 系数和根骨共同驱动。'},
      {id:'parry-stat',stage:'derived',name:'招架',status:'locked',formula:'(10 + 轻功 parry × 轻功等级 ÷ 100 × 轻功倍率 + 套路 parry × 套路等级 ÷ 100 × 套路倍率) × (1 + 身法×0.6% + 5% + 标准成长率) + 武学被动层 + 装备层',inputs:'身法、轻功 parry/等级、套路 parry/等级、等级成长',outputs:'最终招架',details:'基础常数 10；已定稿拆分双等级：轻功与套路各自乘以各自等级与门派倍率。'}
    ]},
    {id:'weapon',name:'普攻与距离',description:'决定普攻什么时候发生、能打到谁以及越阵后的效果。',nodes:[
      {id:'interval',name:'实际普攻间隔',status:'locked',formula:'clamp(当前主要攻击武器基础间隔 ÷ (1 + 角色与装备最终攻速加成), 0.4, 8)',inputs:'主要攻击武器间隔、角色与装备攻速修正',outputs:'唯一行动条间隔',details:'主手有武器时读取主手间隔；主手空着且副手有武器时读取副手间隔；双槽空时使用拳脚。副武器自身间隔不产生第二条计时。攻速变化时保留已完成进度比例。',params:[['attackIntervalMin','普攻间隔下限',0.4,0.05],['attackIntervalMax','普攻间隔上限',8,0.1]]},
      {id:'distance',name:'战斗距离',status:'locked',formula:'1 + 攻击者相对纵深 + 目标相对纵深',inputs:'攻击者阵位、目标阵位、有效阵线',outputs:'距离 1～5',details:'距离决定目标能否被选择；左右列不参与基础距离。'},
      {id:'protection',name:'阵线保护',status:'locked',formula:'最终保护层 = max(0, 目标原始保护层 - 攻击者破阵层数)',inputs:'目标前方阵列、攻击者破阵层数',outputs:'100% / 75% / 50% 效果倍率',details:'已定稿：0 层为 100%，1 层为 75%，2 层为 50%；阵线保护只降低效果强度，不额外降低命中率。',params:[['protection1','1 层保护倍率',0.75,0.01],['protection2','2 层保护倍率',0.5,0.01]]},
      {id:'range',name:'攻击范围',status:'locked',formula:'招式指定 > 继承并修改武器 > 武器模板 > 默认单体',inputs:'武器、招式范围配置',outputs:'候选目标列表',details:'每个最终目标分别重新检查距离、保护、命中、会心和伤害。'}
    ]},
    {id:'damage',name:'伤害与恢复',description:'展示服务器统一结算顺序，以及当前战斗模拟使用的伤害、治疗和护盾公式。',nodes:[
      {id:'damage-order',name:'伤害结算顺序',status:'locked',formula:'命中 → 会心 → 招架 → 基础伤害 → 防御 → 随机 → 阵线 → 增减伤 → 护盾 → 扣血',inputs:'攻击、目标、状态快照',outputs:'最终伤害事件',details:'所有目标侧效果统一经过标准伤害入口，最终结果同时驱动气血、仇恨、贡献和战斗日志。'},
      {id:'raw-damage',name:'基础伤害',status:'suggested',formula:'(等级基础) × (我方外功攻击项×外功比例 + 我方内功攻击项×内功比例) × 等级倍率 × 1.5 × 招式倍率',inputs:'我方外功攻击、我方内功攻击、敌方外功防御、敌方内功防御、双方等级、招式',outputs:'会心和招架前伤害',details:'当前安全公式将我方外功和内功按招式比例加权；老案精确对照模式则把两项直接相加。',params:[['baseDamage','等级基础伤害',30,1],['baseDamagePerLevel','每级基础伤害',0.3,0.1],['externalDefenseConstant','敌方外防常数',80,1],['internalDefenseConstant','敌方内防常数',70,1],['fixedDamageMultiplier','固定伤害倍率',1.5,0.05],['levelPositiveDivisor','正等级差除数',200,1],['levelNegativeDivisor','负等级差除数',250,1],['levelFactorMin','等级倍率下限',0.1,0.05],['levelFactorMax','等级倍率上限',3,0.1]]},
      {id:'mitigation',name:'防御减伤',status:'suggested',formula:'我方外功攻击项 = 我方外功攻击 ÷ (敌方外功防御 + 80)；我方内功攻击项 = 我方内功攻击 ÷ (敌方内功防御 + 70)',inputs:'我方攻击、敌方防御、招式外内功比例',outputs:'攻防模块值',details:'防御目前折算在攻防模块中，之后再乘等级、招式、会心、招架、随机和阵线倍率。'},
      {id:'healing',name:'治疗 / 救治',status:'suggested',formula:'固定治疗值 + 目标气血上限×治疗百分比 + 施法方内功攻击×招式倍率',inputs:'固定治疗值、目标气血上限、施法方内功攻击',outputs:'实际恢复量',details:'普通治疗不能超过目标气血上限；救治目标倒地时走独立复起规则。'},
      {id:'shield',name:'护盾',status:'suggested',formula:'护盾值由效果块定义；总量 ≤ 气血上限 × 200%',inputs:'护盾效果、目标气血上限',outputs:'护盾剩余值',details:'护盾上限和吸收顺序已经明确，具体护盾数值公式由效果块或招式定义。'}
    ]},
    {id:'modifiers',name:'战斗修正',description:'规则型属性独立于 11 项衍生属性。',nodes:[
      {id:'return-mana',name:'普攻回内',status:'locked',formula:'每次普攻基础概率 5%，恢复内力上限 2%',inputs:'一次普攻、回内修正',outputs:'内力恢复',details:'每次真正发动的普攻只判定一次基础回内；动作中的多次视觉挥击不会重复判定。',params:[['returnManaChance','基础回内概率',0.05,0.01],['returnManaRatio','基础恢复比例',0.02,0.01]]},
      {id:'threat-heal-cooldown',name:'仇恨 / 治疗 / 冷却',status:'pending',formula:'规则修正字段，具体倍率和上下限待定',inputs:'行为、装备、Buff、状态',outputs:'仇恨、治疗、指定冷却',details:'这些字段进入运行时战斗修正层，不进入装备自动评分。',params:[['gcd','全局公共冷却',1,0.05],['tickSeconds','模拟时间步长',0.05,0.01],['maxDuration','单局最长时间',180,1],['maxEvents','单局最大事件数',100000,100]]}
    ]},
    {id:'scoring',name:'装备评分',description:'把可量化属性与人工修正合成为资料库评分。',nodes:[
      {id:'rating',name:'装备最终评分',status:'suggested',formula:'自动评分 + 评分修正值',inputs:'标准基准角色、装备属性、套装数值奖励',outputs:'装备评分',details:'四维、11 项衍生属性和结构化数值特殊效果进入自动评分；战斗修正和文字型特殊效果通过人工评分修正体现。'},
      {id:'rating-baseline',name:'评分基准角色',status:'suggested',formula:'LV40；四维 100；武学等级 100',inputs:'固定基准',outputs:'统一比较尺子',details:'仅用于比较装备，不是实际玩家角色。'}
    ]}
  ];

  const DEFAULT_PARAMS = {
    standardFactor:0.1,standardHalf:85,qiFactor:0.4,qiHalf:15,
    experienceLevelFactor:10,experienceBase:40,
    hitLevelRate:0.007,hitOffset:0.1,hitMin:0.05,hitMax:0.95,
    critLevelRate:0.001,critOffset:0.6,critMin:0,critMax:0.75,critMultiplier:1.8,
    parryLevelRate:0.05,parryScale:0.2,parryMin:0,parryMax:0.5,parryDamageMultiplier:0.2,
    baseDamage:30,baseDamagePerLevel:0.3,externalDefenseConstant:80,internalDefenseConstant:70,
    fixedDamageMultiplier:1.5,levelPositiveDivisor:200,levelNegativeDivisor:250,levelFactorMin:0.1,levelFactorMax:3,
    varianceMin:0.95,varianceMax:1.05,varianceSteps:11,
    protection0:1,protection1:0.75,protection2:0.5,
    minDamage:1,attackIntervalMin:0.4,attackIntervalMax:8,shieldMaxHpMultiplier:2,
    returnManaChance:0.05,returnManaRatio:0.02,energyReturnChance:0.05,energyReturnRatio:0.02,
    gcd:1,tickSeconds:0.05,maxDuration:180,maxEvents:100000
  };

  const SANDBOX_PARAM_GROUPS = [
    {id:'hit',short:'命中',title:'命中 / 闪避公式参数',items:[
      {key:'hitLevelRate',label:'命中等级系数',min:0,max:0.05,step:0.001,unit:'pctLvl',hint:'每高 1 级带来的命中比例修正；越大则等级压制越明显'},
      {key:'hitOffset',label:'命中常数',min:-0.3,max:0.5,step:0.01,unit:'pctSigned',hint:'命中基础偏移；同属性对抗时直接抬高或压低基础命中率'},
      {key:'hitMin',label:'命中下限',min:0,max:0.5,step:0.01,unit:'pct',hint:'最低保底命中率，避免高闪避目标完全打不中'},
      {key:'hitMax',label:'命中上限',min:0.5,max:1,step:0.01,unit:'pct',hint:'最高命中封顶，为闪避流留出保底闪避空间'}
    ]},
    {id:'crit',short:'会心',title:'会心 / 御心公式参数',items:[
      {key:'critLevelRate',label:'会心等级系数',min:0,max:0.05,step:0.001,unit:'pctLvl',hint:'每高 1 级带来的会心比例增幅'},
      {key:'critOffset',label:'会心扣减常数',min:0,max:0.9,step:0.01,unit:'pct',hint:'会心起跳门槛：对抗比高于此值才开始出暴击（越大越难暴）'},
      {key:'critMin',label:'会心下限',min:0,max:0.5,step:0.01,unit:'pct',hint:'最低保底会心率'},
      {key:'critMax',label:'会心上限',min:0.1,max:1,step:0.01,unit:'pct',hint:'会心率天花板，控制极限爆发频率'},
      {key:'critMultiplier',label:'会心伤害倍率',min:1,max:3.5,step:0.05,unit:'mult',hint:'触发会心时造成的最终伤害倍率'}
    ]},
    {id:'parry',short:'招架',title:'招架公式参数',items:[
      {key:'parryLevelRate',label:'招架等级系数',min:0,max:0.15,step:0.005,unit:'pctLvlNeg',hint:'等级差对招架的压制力度；攻方等级越高，守方越难招架'},
      {key:'parryScale',label:'招架概率系数',min:0,max:1,step:0.01,unit:'pct',hint:'招架对抗比整体缩放系数，直接控制招架触发频率'},
      {key:'parryMin',label:'招架下限',min:0,max:0.3,step:0.01,unit:'pct',hint:'最低保底招架率'},
      {key:'parryMax',label:'招架上限',min:0.1,max:0.9,step:0.01,unit:'pct',hint:'招架封顶上限，防止高招架肉盾无限减伤'},
      {key:'parryDamageMultiplier',label:'招架后伤害倍率',min:0,max:1,step:0.05,unit:'pctKeep',hint:'被招架后保留的伤害比例（0.2 即减伤 80%）'}
    ]},
    {id:'damage',short:'伤害防御',title:'基础伤害与防御参数',items:[
      {key:'baseDamage',label:'等级基础伤害',min:0,max:200,step:1,unit:'num',hint:'0 级基础伤害底数，决定前期伤害基线'},
      {key:'baseDamagePerLevel',label:'每级基础伤害',min:0,max:5,step:0.1,unit:'num',hint:'攻方每提升 1 级增加的基础伤害底数'},
      {key:'externalDefenseConstant',label:'敌方外防常数',min:10,max:400,step:5,unit:'num',hint:'越大则低外防目标越脆、高外防边际收益更平缓'},
      {key:'internalDefenseConstant',label:'敌方内防常数',min:10,max:400,step:5,unit:'num',hint:'越大则低内防目标越脆、高内防曲线更平滑'},
      {key:'fixedDamageMultiplier',label:'固定伤害倍率',min:0.2,max:4,step:0.05,unit:'mult',hint:'全局伤害总乘数，一键等比缩放所有攻击伤害'},
      {key:'levelPositiveDivisor',label:'正等级差除数',min:20,max:600,step:5,unit:'num',hint:'攻方等级更高时的除数；越小则碾压低级增伤越猛'},
      {key:'levelNegativeDivisor',label:'负等级差除数',min:20,max:600,step:5,unit:'num',hint:'攻方越级打怪时的除数；越小则越级惩罚越重'},
      {key:'levelFactorMin',label:'等级倍率下限',min:0.05,max:1,step:0.05,unit:'mult',hint:'越级挑战高阶目标时的最低伤害倍率保底'},
      {key:'levelFactorMax',label:'等级倍率上限',min:1,max:6,step:0.1,unit:'mult',hint:'等级碾压时的最高伤害倍率封顶'},
      {key:'protection1',label:'1 层阵线保护倍率',min:0.1,max:1,step:0.05,unit:'pct',hint:'目标前方有 1 排保护时保留的伤害比例'},
      {key:'protection2',label:'2 层阵线保护倍率',min:0.1,max:1,step:0.05,unit:'pct',hint:'目标前方有 2 排保护时保留的伤害比例'}
    ]}
  ];

  const PARAM_META_MAP = new Map(
    SANDBOX_PARAM_GROUPS.flatMap(g => g.items.map(item => [item.key, { ...item, groupId: g.id, groupShort: g.short }]))
  );

  const SANDBOX_PRESSURE_PRESETS = [
    {id:'equalLevel', label:'同级均势', desc:'拉平双方等级（等级差 = 0）', build:(baseA) => ({attacker:{}, target:{level: baseA.level}})},
    {id:'underLevel10', label:'越 10 级挑战', desc:'目标等级设为攻方 +10 级', build:(baseA) => ({attacker:{}, target:{level: clamp(baseA.level + 10, 1, 999)}})},
    {id:'tankDefense', label:'高防铁桶', desc:'目标外防与内防 ×2', build:(_baseA, baseD) => ({attacker:{}, target:{externalDefense: Math.round(baseD.externalDefense * 2), internalDefense: Math.round(baseD.internalDefense * 2)}})},
    {id:'evadeParry', label:'高闪高招架', desc:'目标闪避与招架 ×2', build:(_baseA, baseD) => ({attacker:{}, target:{dodge: Math.round(baseD.dodge * 2), parry: Math.round(baseD.parry * 2)}})},
    {id:'highCrit', label:'极限会心', desc:'攻击方会心 ×2', build:(baseA) => ({attacker:{crit: Math.round(baseA.crit * 2)}, target:{}})}
  ];

  // 正式经验表：docs/16-货币与成长资源系统.md §6.3。
  // 每项依次为 [当前等级, 达到本级累计经验, 升到下一级经验]。
  const LEVEL_EXPERIENCE = [
    [1,0,150],[2,150,180],[3,330,280],[4,610,320],[5,930,450],[6,1380,500],[7,1880,660],[8,2540,720],[9,3260,910],[10,4170,980],
    [11,5150,1200],[12,6350,1280],[13,7630,1530],[14,9160,1800],[15,10960,2090],[16,13050,2200],[17,15250,2520],[18,17770,2860],[19,20630,2990],[20,23620,3360],
    [21,26980,3750],[22,30730,4160],[23,34890,4590],[24,39480,5040],[25,44520,5800],[26,50320,6300],[27,56620,6820],[28,63440,7360],[29,70800,7920],[30,78720,8500],
    [31,87220,9450],[32,96670,10080],[33,106750,11100],[34,117850,12160],[35,130010,13260],[36,143270,14000],[37,157270,15170],[38,172440,16380],[39,188820,17200],[40,206020,18480],
    [41,224500,21150],[42,245650,23920],[43,269570,26320],[44,295890,29280],[45,325170,32340],[46,357510,35500],[47,393010,38760],[48,431770,41600],[49,473370,45050],[50,518420,48600],
    [51,567020,53350],[52,620370,58240],[53,678610,63270],[54,741880,68440],[55,810320,73750],[56,884070,79200],[57,963270,84790],[58,1048060,90520],[59,1138580,96390],[60,1234970,102400],
    [61,1337370,109850],[62,1447220,117480],[63,1564700,125290],[64,1689990,133280],[65,1823270,141450],[66,1964720,149800],[67,2114520,158330],[68,2272850,167040],[69,2439890,175930],[70,2615820,185000],
    [71,2800820,196500],[72,2997320,208240],[73,3205560,220220],[74,3425780,232440],[75,3658220,244900],[76,3903120,257600],[77,4160720,270540],[78,4431260,283720],[79,4714980,297140],[80,5012120,310800],
    [81,5322920,327250],[82,5650170,344000],[83,5994170,361050],[84,6355220,378400],[85,6733620,396050],[86,7129670,414000],[87,7543670,432250],[88,7975920,450800],[89,8426720,469650],[90,8896370,488800],
    [91,9385170,518700],[92,9903870,548160],[93,10452030,579090],[94,11031120,609560],[95,11640680,641520],[96,12282200,673000],[97,12955200,705990],[98,13661190,738480],[99,14399670,772500],[100,15172170,null]
  ];
  const EXPERIENCE_ANCHORS = [[1,3],[10,7],[20,14],[30,25],[40,42],[50,90],[60,160],[70,250],[80,370],[90,520],[99,750]];
  const PIPELINE_STEPS = [
    {id:'hit',label:'命中',status:'suggested',formula:'clamp(我方命中 ÷ (我方命中 + 敌方闪避) × (1 + (我方等级 − 敌方等级) × 0.007) + 0.1, 0.05, 0.95)',inputs:'我方命中、敌方闪避、我方等级、敌方等级',outputs:'命中 / 未命中',details:'先用我方命中与敌方闪避形成比例，再加入双方等级差和常数，最后套用安全上下限。',params:[['hitLevelRate','命中等级系数',0.007,0.001],['hitOffset','命中常数',0.1,0.01],['hitMin','命中下限',0.05,0.01],['hitMax','命中上限',0.95,0.01]]},
    {id:'crit',label:'会心',status:'suggested',formula:'clamp(我方会心 ÷ (我方会心 + 敌方御心) × (1 + (我方等级 − 敌方等级) × 0.001) − 0.6, 0, 0.75)',inputs:'我方会心、敌方御心、我方等级、敌方等级',outputs:'普通 / 会心',details:'会心只在命中后判定；会心成功后再乘会心伤害倍率。',params:[['critLevelRate','会心等级系数',0.001,0.001],['critOffset','会心扣减常数',0.6,0.01],['critMin','会心下限',0,0.01],['critMax','会心上限',0.75,0.01],['critMultiplier','会心伤害倍率',1.8,0.05]]},
    {id:'parry',label:'招架',status:'suggested',formula:'clamp(敌方招架 ÷ (敌方招架 + 我方命中) × (1 − (我方等级 − 敌方等级) × 0.05) × 0.2, 0, 0.5)',inputs:'敌方招架、我方命中、我方等级、敌方等级',outputs:'正常 / 招架减伤',details:'招架在命中后判定；成功时伤害乘招架后倍率。',params:[['parryLevelRate','招架等级系数',0.05,0.01],['parryScale','招架概率系数',0.2,0.01],['parryMin','招架下限',0,0.01],['parryMax','招架上限',0.5,0.01],['parryDamageMultiplier','招架后伤害倍率',0.2,0.05]]},
    {id:'raw-damage',label:'基础伤害',nodeId:'raw-damage'},
    {id:'mitigation',label:'防御',nodeId:'mitigation'},
    {id:'variance',label:'随机',status:'suggested',formula:'随机倍率 = 0.95 ～ 1.05',inputs:'随机种子、随机模式',outputs:'随机倍率',details:'当前安全公式在区间内连续取值；老案精确对照模式分成 11 个离散档位。',params:[['varianceMin','随机浮动下限',0.95,0.01],['varianceMax','随机浮动上限',1.05,0.01],['varianceSteps','老案离散步数',11,1]]},
    {id:'formation',label:'阵线',nodeId:'protection'},
    {id:'multipliers',label:'增减伤',status:'suggested',formula:'增减伤后 = 阵线后伤害 × 我方造成伤害倍率 × 敌方承受伤害倍率',inputs:'阵线后伤害、我方造成伤害倍率、敌方承受伤害倍率',outputs:'护盾前最终伤害',details:'增伤和减伤在护盾吸收前统一结算；它们不改变命中、会心和招架概率。'},
    {id:'shield',label:'护盾',nodeId:'shield'},
    {id:'hp',label:'扣血',status:'locked',formula:'实际扣血 = max(0, 护盾前最终伤害 − 护盾吸收值)',inputs:'护盾前最终伤害、目标当前护盾',outputs:'目标实际气血损失',details:'护盾先吸收伤害，剩余部分才扣除目标气血；倒地和死亡规则在结果提交后处理。'}
  ];
  const ATTRIBUTE_SECTIONS = [
    {id:'input',title:'一、原生输入',hint:'角色可以直接拥有或被装备修改的输入值',nodeIds:['level','strength','spirit','constitution','agility','martial-routine','martial-internal','martial-lightness']},
    {id:'growth',title:'二、成长规则',hint:'把人物等级转换为成长乘区',nodeIds:['growth']},
    {id:'derived',title:'三、衍生输出',hint:'由原生输入和成长规则计算出的 11 项战斗属性',nodeIds:['wai-at','nei-at','wai-def','nei-def','max-qi','max-neili','hit','dodge','crit-stat','anti-crit','parry-stat']}
  ];

  function loadSavedParams() {
    const stored = window.__mudFormulaStore?.get?.() || {};
    const combatPlanning = window.__mudCombatStore?.get?.() || {};
    const activeScenario = combatPlanning.scenarios?.find(item=>item.id===combatPlanning.activeScenarioId) || combatPlanning.scenarios?.[0];
    const activeFormula = activeScenario?.formula || {};
    const activeProtection = activeFormula.protectionMultipliers || [];
    const merged = {
      ...DEFAULT_PARAMS,
      ...activeFormula,
      ...(activeProtection[0]===undefined?{}:{protection0:activeProtection[0]}),
      ...(activeProtection[1]===undefined?{}:{protection1:activeProtection[1]}),
      ...(activeProtection[2]===undefined?{}:{protection2:activeProtection[2]}),
      ...(stored.params||{})
    };
    for (const obsolete of ['offhandBase','offhandCap','offhandMultiplierMax']) delete merged[obsolete];
    return merged;
  }

  let savedParams = loadSavedParams();
  let draftParams = {...savedParams};
  let viewMode = 'sandbox'; // 'sandbox' | 'docs'
  let groupId = 'attributes';
  let nodeId = 'level';
  let pipelineStepId = 'hit';
  let pipelinePlaying = true;
  let search = '';
  let growthLevel = 1;
  let sandboxScenarioId = '';
  let sandboxAttackerId = '';
  let sandboxTargetId = '';
  let sandboxActionKey = 'basic';
  let sandboxCurveAxis = 'levelDiff'; // 'levelDiff' | 'defenseScale' | 'evasionScale' | 'critScale' | 'attackScale'
  let sandboxParamTab = 'hit';
  let sandboxOverridesOpen = false;
  let sandboxOverrides = {attacker:{}, target:{}};
  let sandboxActivePreset = '';
  let sandboxDirtyListOpen = false;
  let confirmingReset = false;
  const curveMetaMap = new Map();

  const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const num = (v, fb = 0) => { const n = Number(v); return Number.isFinite(n) ? n : fb; };
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const pct = (v, digits = 1) => `${(num(v) * 100).toFixed(digits)}%`;
  const fmt = (v, digits = 2) => {
    const n = num(v);
    if (digits <= 0) return String(Math.round(n));
    if (Number.isInteger(n)) return String(n);
    return n.toFixed(digits).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '');
  };
  const formulaHtml = value => esc(value).replace(/\bclamp\b/g, '<span class="formula-term" tabindex="0" title="clamp：把计算结果限制在给定的下限和上限之间">clamp</span>');
  const allNodes = () => GROUPS.flatMap(group=>group.nodes.map(node=>({...node,groupId:group.id,groupName:group.name})));
  const currentGroup = () => GROUPS.find(group=>group.id===groupId) || GROUPS[0];
  const currentNode = () => allNodes().find(node=>node.id===nodeId) || currentGroup().nodes[0];
  const pipelineStep = () => PIPELINE_STEPS.find(step=>step.id===pipelineStepId) || PIPELINE_STEPS[0];
  const pipelineNode = () => {
    const step = pipelineStep();
    const base = step.nodeId ? allNodes().find(item=>item.id===step.nodeId) : null;
    return {...(base||{}),...step,name:base?.name||step.label,groupName:base?.groupName||'伤害结算顺序'};
  };

  function dirtyParamKeys() {
    const keys = new Set([...Object.keys(DEFAULT_PARAMS), ...Object.keys(savedParams), ...Object.keys(draftParams)]);
    const changed = [];
    for (const k of keys) {
      if (Math.abs(num(draftParams[k], DEFAULT_PARAMS[k]) - num(savedParams[k], DEFAULT_PARAMS[k])) > 1e-9) {
        changed.push(k);
      }
    }
    return changed;
  }

  function saveDraft() {
    const payload = {...draftParams};
    if (Number.isFinite(Number(payload.returnManaChance))) payload.energyReturnChance = Number(payload.returnManaChance);
    if (Number.isFinite(Number(payload.returnManaRatio))) payload.energyReturnRatio = Number(payload.returnManaRatio);
    window.__mudFormulaStore?.save?.({version:1, params:payload});
    savedParams = {...payload};
    draftParams = {...payload};
  }

  function paramsToEngineFormula(params) {
    return {
      profile: 'current_safe',
      hitLevelRate: num(params.hitLevelRate, DEFAULT_PARAMS.hitLevelRate),
      hitOffset: num(params.hitOffset, DEFAULT_PARAMS.hitOffset),
      hitMin: num(params.hitMin, DEFAULT_PARAMS.hitMin),
      hitMax: num(params.hitMax, DEFAULT_PARAMS.hitMax),
      critLevelRate: num(params.critLevelRate, DEFAULT_PARAMS.critLevelRate),
      critOffset: num(params.critOffset, DEFAULT_PARAMS.critOffset),
      critMin: num(params.critMin, DEFAULT_PARAMS.critMin),
      critMax: num(params.critMax, DEFAULT_PARAMS.critMax),
      critMultiplier: num(params.critMultiplier, DEFAULT_PARAMS.critMultiplier),
      parryLevelRate: num(params.parryLevelRate, DEFAULT_PARAMS.parryLevelRate),
      parryScale: num(params.parryScale, DEFAULT_PARAMS.parryScale),
      parryMin: num(params.parryMin, DEFAULT_PARAMS.parryMin),
      parryMax: num(params.parryMax, DEFAULT_PARAMS.parryMax),
      parryDamageMultiplier: num(params.parryDamageMultiplier, DEFAULT_PARAMS.parryDamageMultiplier),
      baseDamage: num(params.baseDamage, DEFAULT_PARAMS.baseDamage),
      baseDamagePerLevel: num(params.baseDamagePerLevel, DEFAULT_PARAMS.baseDamagePerLevel),
      externalDefenseConstant: Math.max(0.0001, num(params.externalDefenseConstant, DEFAULT_PARAMS.externalDefenseConstant)),
      internalDefenseConstant: Math.max(0.0001, num(params.internalDefenseConstant, DEFAULT_PARAMS.internalDefenseConstant)),
      fixedDamageMultiplier: num(params.fixedDamageMultiplier, DEFAULT_PARAMS.fixedDamageMultiplier),
      levelPositiveDivisor: Math.max(0.0001, num(params.levelPositiveDivisor, DEFAULT_PARAMS.levelPositiveDivisor)),
      levelNegativeDivisor: Math.max(0.0001, num(params.levelNegativeDivisor, DEFAULT_PARAMS.levelNegativeDivisor)),
      levelFactorMin: num(params.levelFactorMin, DEFAULT_PARAMS.levelFactorMin),
      levelFactorMax: num(params.levelFactorMax, DEFAULT_PARAMS.levelFactorMax),
      varianceMin: num(params.varianceMin, DEFAULT_PARAMS.varianceMin),
      varianceMax: num(params.varianceMax, DEFAULT_PARAMS.varianceMax),
      varianceSteps: Math.max(2, Math.round(num(params.varianceSteps, DEFAULT_PARAMS.varianceSteps))),
      protectionMultipliers: [
        num(params.protection0, 1),
        num(params.protection1, 0.75),
        num(params.protection2, 0.5)
      ],
      minDamage: Math.max(0, Math.round(num(params.minDamage, 1))),
      attackIntervalMin: num(params.attackIntervalMin, 0.4),
      attackIntervalMax: num(params.attackIntervalMax, 8),
      shieldMaxHpMultiplier: num(params.shieldMaxHpMultiplier, 2),
      energyReturnChance: num(params.returnManaChance ?? params.energyReturnChance, 0.05),
      energyReturnRatio: num(params.returnManaRatio ?? params.energyReturnRatio, 0.02),
      gcd: num(params.gcd, 1)
    };
  }

  function getSandboxContext() {
    window.__mudCombatFlushPending?.();
    const EngineApi = window.MudCombatEngine;
    const combatStore = window.__mudCombatStore?.get?.() || {};
    const rawScenarios = Array.isArray(combatStore.scenarios) && combatStore.scenarios.length
      ? combatStore.scenarios
      : (EngineApi?.defaultScenario ? [EngineApi.defaultScenario()] : []);
    if (!rawScenarios.length || !EngineApi?.BattleSimulation) return null;
    if (!sandboxScenarioId || !rawScenarios.some(s => s.id === sandboxScenarioId)) {
      sandboxScenarioId = combatStore.activeScenarioId && rawScenarios.some(s => s.id === combatStore.activeScenarioId)
        ? combatStore.activeScenarioId : rawScenarios[0].id;
    }
    const scenario = rawScenarios.find(s => s.id === sandboxScenarioId) || rawScenarios[0];
    const itemStoreData = window.__mudItemStore?.get?.() || null;
    const units = Array.isArray(scenario.units) ? scenario.units : [];
    if (!units.length) return null;

    if (!sandboxAttackerId || !units.some(u => u.id === sandboxAttackerId)) {
      sandboxAttackerId = (units.find(u => u.team === 'ally') || units[0]).id;
    }
    const attackerRaw = units.find(u => u.id === sandboxAttackerId) || units[0];
    const opposing = units.filter(u => u.team !== attackerRaw.team);
    const targetPool = opposing.length ? opposing : units.filter(u => u.id !== attackerRaw.id);
    if (!targetPool.length) return null;
    if (!sandboxTargetId || !targetPool.some(u => u.id === sandboxTargetId)) {
      sandboxTargetId = targetPool[0].id;
    }
    const actions = [
      {key:'basic', label:'主手普攻'},
      ...(attackerRaw.actions || []).filter(a => a.kind === 'damage').map(a => ({key:`action:${a.id}`, label:`招式 · ${a.name}`}))
    ];
    if (!actions.some(a => a.key === sandboxActionKey)) sandboxActionKey = 'basic';
    return {scenarios: rawScenarios, scenario, itemStoreData, units, attackerRaw, targetPool, actions};
  }

  function evaluateMatchup(ctx, params, extraMutator = null) {
    const EngineApi = window.MudCombatEngine;
    const Equipment = window.MudCombatEquipment;
    const scenarioClone = JSON.parse(JSON.stringify(ctx.scenario));
    scenarioClone.allowAllyOverflow = true;
    scenarioClone.formula = paramsToEngineFormula(params);
    const engine = new EngineApi.BattleSimulation(scenarioClone, {
      itemStoreData: ctx.itemStoreData,
      growthParams: params
    });
    const attacker = engine.getUnit(sandboxAttackerId);
    const target = engine.getUnit(sandboxTargetId);
    if (!attacker || !target) return null;

    const baseAttackerStats = { ...(attacker.effective || attacker.config), level: attacker.config.level };
    const baseTargetStats = { ...(target.effective || target.config), level: target.config.level };

    // Apply temporary sandbox overrides on effective stats + level
    const applyOverride = (unit, ov) => {
      if (!ov) return;
      if (Number.isFinite(Number(ov.level))) unit.config.level = clamp(Math.round(Number(ov.level)), 1, 999);
      for (const k of ['externalAttack','internalAttack','externalDefense','internalDefense','hit','dodge','crit','antiCrit','parry','maxHp']) {
        if (Number.isFinite(Number(ov[k]))) unit.effective[k] = Math.max(k === 'maxHp' ? 1 : 0, Number(ov[k]));
      }
    };
    applyOverride(attacker, sandboxOverrides.attacker);
    applyOverride(target, sandboxOverrides.target);
    if (typeof extraMutator === 'function') extraMutator(attacker, target, engine);

    let action, hand = null;
    if (sandboxActionKey.startsWith('action:')) {
      action = attacker.config.actions.find(a => a.id === sandboxActionKey.slice(7)) || engine.basicAction(attacker);
    } else {
      hand = engine.primaryBasicHand(attacker).hand;
      action = engine.basicAction(attacker);
    }
    const formula = engine.formula;
    const descriptor = {actor: attacker, action, targetId: target.config.id, source: hand ? 'basic_main' : 'skill', hand: hand ? 'main' : ''};
    const res = engine.calculateDamage(attacker, target, action, descriptor, 1, 'formula-sandbox');
    const p = res.probabilities;
    const d = res.damage;
    const hitChance = clamp(p.hit.applied, 0, 1);
    const dodgeChance = clamp(1 - hitChance, 0, 1);
    const critChance = action.canCrit ? clamp(p.crit.applied, 0, 1) : 0;
    const parryChance = action.canParry ? clamp(p.parry.applied, 0, 1) : 0;
    const meanVariance = (formula.varianceMin + formula.varianceMax) / 2;
    const baseChain = d.levelBase * d.moduleValue * d.levelFactorApplied * d.fixedMultiplier * d.actionMultiplier * d.targetMultiplier;
    const multCommon = meanVariance * d.formationMultiplier * d.outgoingMultiplier * d.incomingMultiplier;
    const normalDmg = Math.max(formula.minDamage, Math.round(baseChain * multCommon));
    const critDmg = Math.max(formula.minDamage, Math.round(baseChain * formula.critMultiplier * multCommon));
    const parryDmg = Math.max(formula.minDamage, Math.round(baseChain * formula.parryDamageMultiplier * multCommon));
    const expectedCritMult = 1 + critChance * (formula.critMultiplier - 1);
    const expectedParryMult = 1 + parryChance * (formula.parryDamageMultiplier - 1);
    const hitExpectedDmg = Math.max(formula.minDamage, Math.round(baseChain * expectedCritMult * expectedParryMult * multCommon));
    const singleStrikeExpected = hitChance * hitExpectedDmg;
    const expectedSegments = hand
      ? (hand.attackSegments && Equipment?.expectedAttackSegments
        ? Equipment.expectedAttackSegments(hand.attackSegments)
        : (attacker.config.basicSegments?.reduce((s, seg) => s + num(seg.power, 1), 0) || 1))
      : 1;
    const roundExpected = singleStrikeExpected * expectedSegments;
    const interval = hand ? engine.intervalFor(attacker) : Math.max(0.1, num(action.cooldown, 1));
    const dps = interval > 0 ? roundExpected / interval : 0;
    const targetMaxHp = target.effective?.maxHp ?? target.config.maxHp;
    const ttk = dps > 0 ? targetMaxHp / dps : Infinity;
    const clampState = (raw, lo, hi) => raw > hi + 1e-9 ? 'max' : raw < lo - 1e-9 ? 'min' : 'ok';

    return {
      attacker, target, action, hand, formula, res, p, d,
      baseAttackerStats, baseTargetStats, meanVariance,
      protectionLayers: res.protection?.finalLayers || 0,
      hitChance, dodgeChance, critChance, parryChance,
      hitClamp: clampState(p.hit.raw, formula.hitMin, formula.hitMax),
      critClamp: clampState(p.crit.raw, formula.critMin, formula.critMax),
      parryClamp: clampState(p.parry.raw, formula.parryMin, formula.parryMax),
      levelClamp: clampState(d.levelFactorRaw, formula.levelFactorMin, formula.levelFactorMax),
      baseChain, normalDmg, critDmg, parryDmg, hitExpectedDmg,
      singleStrikeExpected, expectedSegments, roundExpected, interval, dps, ttk, targetMaxHp
    };
  }

  function deltaBadge(curVal, draftVal, mode = 'number', inverseGood = false) {
    if (!Number.isFinite(num(curVal, NaN)) || !Number.isFinite(num(draftVal, NaN))) {
      return '<span class="fs-delta same">—</span>';
    }
    const diff = num(draftVal) - num(curVal);
    if (Math.abs(diff) < 1e-6) return '<span class="fs-delta same">未变</span>';
    const text = mode === 'percent'
      ? `${diff > 0 ? '+' : ''}${(diff * 100).toFixed(1)}%`
      : mode === 'seconds'
        ? `${diff > 0 ? '+' : ''}${fmt(diff, 1)}s`
        : `${diff > 0 ? '+' : ''}${fmt(diff, 1)}`;
    const favorable = inverseGood ? diff < 0 : diff > 0;
    return `<span class="fs-delta ${favorable ? 'up' : 'down'}">${text}</span>`;
  }

  function formatParamUnitBadge(meta, val) {
    if (!meta) return '';
    const v = num(val, 0);
    if (meta.unit === 'pct') return `= ${(v * 100).toFixed(1).replace(/\.0$/, '')}%`;
    if (meta.unit === 'pctSigned') return `= ${v >= 0 ? '+' : ''}${(v * 100).toFixed(1).replace(/\.0$/, '')}%`;
    if (meta.unit === 'pctLvl') return `每级 ${v >= 0 ? '+' : ''}${(v * 100).toFixed(2).replace(/0+$/, '').replace(/\.$/, '')}%`;
    if (meta.unit === 'pctLvlNeg') return `每级 −${(v * 100).toFixed(1).replace(/\.0$/, '')}%`;
    if (meta.unit === 'pctKeep') return `留伤 ${(v * 100).toFixed(0)}%`;
    if (meta.unit === 'mult') return `×${fmt(v, 2)}`;
    return '';
  }

  function buildCurveSvg(curveId, title, subtitle, samples, series, anchorX, xLabelFmt, yFmt, yMaxOverride = null) {
    const width = 620, height = 236, left = 52, right = 18, top = 18, bottom = 36;
    const plotW = width - left - right, plotH = height - top - bottom;
    const xs = samples.map(s => s.x);
    const minX = xs[0], maxX = xs[xs.length - 1];
    let maxY = yMaxOverride !== null ? yMaxOverride : Math.max(1, ...samples.flatMap(s => series.flatMap(sr => [num(s.saved?.[sr.key]), num(s.draft?.[sr.key])])));
    if (yMaxOverride === null) maxY *= 1.14;
    const toX = v => left + ((v - minX) / Math.max(1e-9, maxX - minX)) * plotW;
    const toY = v => top + plotH - (clamp(v, 0, maxY) / Math.max(1e-9, maxY)) * plotH;
    const grid = Array.from({length:5}, (_, i) => {
      const val = maxY * (i / 4);
      const y = toY(val);
      return `<line x1="${left}" y1="${y.toFixed(1)}" x2="${width - right}" y2="${y.toFixed(1)}" stroke="#29313a" stroke-width="1"></line>
        <text x="${left - 6}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#8998a3" font-size="10">${esc(yFmt(val))}</text>`;
    }).join('');
    const tickCount = 5;
    const xTicks = Array.from({length: tickCount}, (_, i) => {
      const val = minX + (maxX - minX) * (i / (tickCount - 1));
      const x = toX(val);
      return `<line x1="${x.toFixed(1)}" y1="${top + plotH}" x2="${x.toFixed(1)}" y2="${top + plotH + 4}" stroke="#596670"></line>
        <text x="${x.toFixed(1)}" y="${top + plotH + 17}" text-anchor="middle" fill="#8998a3" font-size="10">${esc(xLabelFmt(val))}</text>`;
    }).join('');
    const hasDiff = dirtyParamKeys().length > 0;
    const lines = series.map(sr => {
      const savedPts = samples.map(s => `${toX(s.x).toFixed(1)},${toY(num(s.saved?.[sr.key])).toFixed(1)}`).join(' ');
      const draftPts = samples.map(s => `${toX(s.x).toFixed(1)},${toY(num(s.draft?.[sr.key])).toFixed(1)}`).join(' ');
      return `${hasDiff ? `<polyline fill="none" stroke="${sr.color}" stroke-opacity="0.42" stroke-width="1.6" stroke-dasharray="4 3" points="${savedPts}"></polyline>` : ''}
        <polyline fill="none" stroke="${sr.color}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" points="${draftPts}"></polyline>`;
    }).join('');
    const ax = toX(clamp(anchorX, minX, maxX));
    const anchorSample = samples.reduce((best, s) => Math.abs(s.x - anchorX) < Math.abs(best.x - anchorX) ? s : best, samples[0]);
    const anchorDots = series.map(sr => {
      const val = num(anchorSample.draft?.[sr.key]);
      return `<circle cx="${toX(anchorSample.x).toFixed(1)}" cy="${toY(val).toFixed(1)}" r="3.6" fill="${sr.color}" stroke="#14181c" stroke-width="1.4"></circle>`;
    }).join('');
    const hoverDots = series.map((sr, i) => `<circle class="fs-hover-dot" data-series-idx="${i}" cx="${ax.toFixed(1)}" cy="${top}" r="4.8" fill="${sr.color}" stroke="#0d1117" stroke-width="1.8"></circle>`).join('');
    const legend = series.map(sr => `<span><i style="background:${sr.color}"></i>${esc(sr.label)}</span>`).join('');

    curveMetaMap.set(curveId, {
      curveId, width, height, left, right, top, plotW, plotH, minX, maxX, maxY,
      hasDiff, xLabelFmt, yFmt, series,
      points: samples.map(s => ({
        x: s.x,
        px: toX(s.x),
        values: series.map(sr => ({
          saved: num(s.saved?.[sr.key]),
          draft: num(s.draft?.[sr.key]),
          py: toY(num(s.draft?.[sr.key]))
        }))
      }))
    });

    return `<div class="fs-curve-card" data-curve-card="${curveId}">
      <div class="fs-curve-head">
        <div><strong>${esc(title)}</strong><small>${esc(subtitle)}${hasDiff ? ' · 虚线=已保存 / 实线=草稿' : ''}</small></div>
        <div class="fs-curve-legend">${legend}</div>
      </div>
      <div class="fs-curve-stage">
        <svg class="fs-curve-svg" data-curve-svg="${curveId}" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">
          ${grid}
          <line x1="${left}" y1="${top + plotH}" x2="${width - right}" y2="${top + plotH}" stroke="#596670"></line>
          <line x1="${ax.toFixed(1)}" y1="${top}" x2="${ax.toFixed(1)}" y2="${top + plotH}" stroke="#f0cf88" stroke-opacity="0.58" stroke-dasharray="3 3"></line>
          <text x="${Math.min(width - right - 26, Math.max(left + 26, ax)).toFixed(1)}" y="${top + 10}" text-anchor="middle" fill="#f0cf88" fill-opacity="0.82" font-size="9.5">当前</text>
          ${lines}
          ${anchorDots}
          <g class="fs-hover-layer" style="display:none">
            <line class="fs-hover-vline" x1="${ax.toFixed(1)}" y1="${top}" x2="${ax.toFixed(1)}" y2="${top + plotH}" stroke="#d8e6f2" stroke-opacity="0.72" stroke-width="1.2"></line>
            ${hoverDots}
          </g>
          ${xTicks}
          <rect class="fs-curve-hit" x="${left}" y="${top}" width="${plotW}" height="${plotH}" fill="transparent"></rect>
        </svg>
        <div class="fs-curve-tooltip" data-curve-tooltip="${curveId}" hidden></div>
      </div>
    </div>`;
  }

  function buildDirtyDraftBannerMarkup() {
    const dirty = dirtyParamKeys();
    if (!dirty.length) {
      sandboxDirtyListOpen = false;
      return '';
    }
    const itemsHtml = sandboxDirtyListOpen ? `<div class="fs-dirty-popover">${dirty.map(k => {
      const meta = PARAM_META_MAP.get(k);
      const lbl = meta?.label || k;
      const sav = num(savedParams[k], DEFAULT_PARAMS[k]);
      const cur = num(draftParams[k], DEFAULT_PARAMS[k]);
      return `<div class="fs-dirty-item">
        <button type="button" class="fs-dirty-item-jump" data-jump-param="${esc(k)}"><span>${esc(lbl)}</span><b>${fmt(sav,4)} → ${fmt(cur,4)}</b></button>
        <button type="button" class="fs-param-undo-mini" data-undo-param="${esc(k)}" title="复原此参数">↺</button>
      </div>`;
    }).join('')}</div>` : '';
    return `<div class="fs-draft-banner">
      <div class="fs-draft-left">
        <button type="button" class="fs-dirty-toggle" data-formula-action="toggle-dirty-list" aria-expanded="${sandboxDirtyListOpen?'true':'false'}">当前有 <b>${dirty.length}</b> 项未保存草稿 ${sandboxDirtyListOpen?'▴':'▾'}</button>
        <small>修改即时预览，保存后同步至战斗模拟</small>
      </div>
      <div class="fs-draft-actions">
        <button type="button" class="formula-save" data-formula-action="save">保存并同步到战斗模拟</button>
        <button type="button" data-formula-action="discard">放弃草稿</button>
      </div>
      ${itemsHtml}
    </div>`;
  }

  function buildStickyHudMarkup(savedEval, draftEval) {
    const dirty = dirtyParamKeys();
    const dirtyPopover = dirty.length && sandboxDirtyListOpen
      ? `<div class="fs-dirty-popover">${dirty.map(k => {
          const meta = PARAM_META_MAP.get(k);
          const lbl = meta?.label || k;
          const sav = num(savedParams[k], DEFAULT_PARAMS[k]);
          const cur = num(draftParams[k], DEFAULT_PARAMS[k]);
          return `<div class="fs-dirty-item">
            <button type="button" class="fs-dirty-item-jump" data-jump-param="${esc(k)}"><span>${esc(lbl)}</span><b>${fmt(sav,4)} → ${fmt(cur,4)}</b></button>
            <button type="button" class="fs-param-undo-mini" data-undo-param="${esc(k)}" title="复原此参数">↺</button>
          </div>`;
        }).join('')}</div>`
      : '';
    return `<div class="fs-sticky-hud${dirty.length ? ' is-dirty fs-draft-banner' : ''}">
      <div class="fs-sticky-main">
        <div class="fs-sticky-chips">
          <div class="fs-hud-chip is-hit"><small>命中</small><strong>${pct(draftEval.hitChance)}</strong>${deltaBadge(savedEval.hitChance, draftEval.hitChance, 'percent')}</div>
          <div class="fs-hud-chip is-crit"><small>会心</small><strong>${pct(draftEval.critChance)}</strong>${deltaBadge(savedEval.critChance, draftEval.critChance, 'percent')}</div>
          <div class="fs-hud-chip is-parry"><small>被招架</small><strong>${pct(draftEval.parryChance)}</strong>${deltaBadge(savedEval.parryChance, draftEval.parryChance, 'percent', true)}</div>
          <div class="fs-hud-chip is-dmg"><small>普伤 / 会心</small><strong>${draftEval.normalDmg} / ${draftEval.critDmg}</strong>${deltaBadge(savedEval.normalDmg, draftEval.normalDmg)}</div>
          <div class="fs-hud-chip is-dps"><small>预估 DPS</small><strong>${fmt(draftEval.dps,1)}/s</strong>${deltaBadge(savedEval.dps, draftEval.dps)}</div>
          <div class="fs-hud-chip is-ttk"><small>预计击杀</small><strong>${Number.isFinite(draftEval.ttk) ? `${fmt(draftEval.ttk,1)}s` : '∞'}</strong>${deltaBadge(savedEval.ttk, draftEval.ttk, 'seconds', true)}</div>
        </div>
        ${dirty.length ? `<div class="fs-sticky-actions">
          <button type="button" class="fs-sticky-dirty-pill" data-formula-action="toggle-dirty-list" aria-expanded="${sandboxDirtyListOpen?'true':'false'}" title="展开查看已修改参数清单">已改 ${dirty.length} 项 ${sandboxDirtyListOpen?'▴':'▾'}</button>
          <button type="button" class="formula-save fs-sticky-save" data-formula-action="save">保存同步</button>
          <button type="button" class="fs-sticky-discard" data-formula-action="discard">放弃</button>
        </div>` : `<div class="fs-sticky-status">已与战斗模拟同步</div>`}
      </div>
      ${dirtyPopover}
    </div>`;
  }

  function buildMetricsMarkup(savedEval, draftEval) {
    const clampTag = state => state === 'max' ? '<b class="fs-clamp-tag max">触上限</b>' : state === 'min' ? '<b class="fs-clamp-tag min">触下限</b>' : '';
    const probRows = [
      {label:'最终命中率', saved:savedEval.hitChance, draft:draftEval.hitChance, raw:draftEval.p.hit.raw, clamp:draftEval.hitClamp, color:'#55b7ff', inv:false},
      {label:'防守闪避率', saved:savedEval.dodgeChance, draft:draftEval.dodgeChance, raw:1 - draftEval.p.hit.raw, clamp:'ok', color:'#4ac6a8', inv:true},
      {label:'命中后会心率', saved:savedEval.critChance, draft:draftEval.critChance, raw:draftEval.p.crit.raw, clamp:draftEval.critClamp, color:'#f0b84c', inv:false},
      {label:'命中后被招架率', saved:savedEval.parryChance, draft:draftEval.parryChance, raw:draftEval.p.parry.raw, clamp:draftEval.parryClamp, color:'#a58cf0', inv:true}
    ];
    return `<section class="fs-metrics-grid">
      <div class="fs-panel">
        <div class="fs-panel-head"><h3>判定概率</h3><small>已保存 → 草稿（虚标=已保存）</small></div>
        ${probRows.map(row => {
          const savedPct = (clamp(row.saved, 0, 1) * 100).toFixed(1);
          const draftPct = (clamp(row.draft, 0, 1) * 100).toFixed(1);
          const moved = Math.abs(row.saved - row.draft) > 1e-4;
          return `<div class="fs-prob-row">
            <div class="fs-prob-label"><span>${row.label}</span>${clampTag(row.clamp)}<small>原值 ${pct(row.raw)}</small></div>
            <div class="fs-prob-bar">
              <i class="fs-prob-fill" style="width:${draftPct}%;background:${row.color}"></i>
              ${moved ? `<i class="fs-prob-saved-mark" style="left:${savedPct}%" title="已保存：${pct(row.saved)}"></i>` : ''}
            </div>
            <div class="fs-prob-val"><b>${pct(row.draft)}</b>${deltaBadge(row.saved, row.draft, 'percent', row.inv)}</div>
          </div>`;
        }).join('')}
      </div>

      <div class="fs-panel">
        <div class="fs-panel-head"><h3>伤害与输出节奏</h3><small>已保存 → 草稿</small></div>
        <div class="fs-kpi-grid">
          <div class="fs-kpi"><span>普伤 / 会心 / 招架</span><div class="fs-kpi-val"><b>${draftEval.normalDmg} / ${draftEval.critDmg} / ${draftEval.parryDmg}</b>${deltaBadge(savedEval.normalDmg, draftEval.normalDmg)}</div></div>
          <div class="fs-kpi"><span>单次命中期望</span><div class="fs-kpi-val"><b>${fmt(draftEval.hitExpectedDmg,1)}</b>${deltaBadge(savedEval.hitExpectedDmg, draftEval.hitExpectedDmg)}</div></div>
          <div class="fs-kpi"><span>单次出手期望（含未命中）</span><div class="fs-kpi-val"><b>${fmt(draftEval.singleStrikeExpected,1)}</b>${deltaBadge(savedEval.singleStrikeExpected, draftEval.singleStrikeExpected)}</div></div>
          <div class="fs-kpi"><span>单轮出手期望（×${fmt(draftEval.expectedSegments,2)}段）</span><div class="fs-kpi-val"><b>${fmt(draftEval.roundExpected,1)}</b>${deltaBadge(savedEval.roundExpected, draftEval.roundExpected)}</div></div>
          <div class="fs-kpi"><span>预估秒伤 DPS（间隔 ${fmt(draftEval.interval,2)}s）</span><div class="fs-kpi-val"><b>${fmt(draftEval.dps,1)}/s</b>${deltaBadge(savedEval.dps, draftEval.dps)}</div></div>
          <div class="fs-kpi"><span>预计击杀用时（血量 ${fmt(draftEval.targetMaxHp,0)}）</span><div class="fs-kpi-val"><b>${Number.isFinite(draftEval.ttk) ? `${fmt(draftEval.ttk,1)}s` : '∞'}</b>${deltaBadge(savedEval.ttk, draftEval.ttk, 'seconds', true)}</div></div>
        </div>
      </div>
    </section>`;
  }

  function buildEquationCardsMarkup(draftEval) {
    const aEff = draftEval.attacker.effective || draftEval.attacker.config;
    const dEff = draftEval.target.effective || draftEval.target.config;
    const f = draftEval.formula;
    const dirtySet = new Set(dirtyParamKeys());
    const clampTag = state => state === 'max' ? '<b class="fs-clamp-tag max">触上限</b>' : state === 'min' ? '<b class="fs-clamp-tag min">触下限</b>' : '';
    const tok = (kind, label, value, paramKey = '') => {
      const dirtyCls = paramKey && dirtySet.has(paramKey) ? ' is-dirty' : '';
      if (paramKey) {
        const meta = PARAM_META_MAP.get(paramKey);
        const tip = meta ? `${meta.label}：${meta.hint}（点击定位左侧滑块）` : `点击定位「${label}」参数`;
        return `<button type="button" class="fs-tok is-${kind}${dirtyCls}" data-jump-param="${paramKey}" title="${esc(tip)}"><small>${esc(label)}</small><b>${esc(value)}</b></button>`;
      }
      return `<span class="fs-tok is-${kind}"><small>${esc(label)}</small><b>${esc(value)}</b></span>`;
    };
    const op = sym => `<span class="fs-op">${sym}</span>`;
    const eqRes = html => `<span class="fs-eq-result-group">${html}</span>`;
    const frac = (numHtml, denHtml) => `<span class="fs-frac"><span class="fs-frac-num">${numHtml}</span><span class="fs-frac-bar" aria-hidden="true"></span><span class="fs-frac-den">${denHtml}</span></span>`;

    const baseLevelDiff = draftEval.attacker.config.level - draftEval.target.config.level;
    const hitDenom = aEff.hit + dEff.dodge;
    const hitRatio = hitDenom > 0 ? aEff.hit / hitDenom : 0.5;
    const critDenom = aEff.crit + dEff.antiCrit;
    const critRatio = critDenom > 0 ? aEff.crit / critDenom : 0.5;
    const parryDenom = dEff.parry + aEff.hit;
    const parryRatio = parryDenom > 0 ? dEff.parry / parryDenom : 0.5;
    const lvlDiffText = `${baseLevelDiff >= 0 ? '+' : ''}${baseLevelDiff}`;
    const extRatio = draftEval.d.externalRatio ?? 1;
    const intRatio = draftEval.d.internalRatio ?? 0;

    // Level divisor branch (positive vs negative level difference)
    const isPosLvl = baseLevelDiff >= 0;
    const lvlDivKey = isPosLvl ? 'levelPositiveDivisor' : 'levelNegativeDivisor';
    const lvlDivLabel = isPosLvl ? '正等级差除数' : '负等级差除数';
    const lvlDivVal = isPosLvl ? f.levelPositiveDivisor : f.levelNegativeDivisor;

    // Conditional extra multipliers so step 4 multiplies 100% accurately to normalDmg!
    const extraMults = [];
    if (Math.abs(draftEval.d.targetMultiplier - 1) > 1e-4) {
      extraMults.push(`${op('×')}${tok('neutral','多目标倍率',`×${fmt(draftEval.d.targetMultiplier,2)}`)}`);
    }
    if (Math.abs(draftEval.meanVariance - 1) > 1e-4) {
      extraMults.push(`${op('×')}${tok('neutral','随机均值',`×${fmt(draftEval.meanVariance,3)}`)}`);
    }
    if (Math.abs(draftEval.d.formationMultiplier - 1) > 1e-4) {
      const protKey = draftEval.protectionLayers >= 2 ? 'protection2' : 'protection1';
      extraMults.push(`${op('×')}${tok('param',`阵线${draftEval.protectionLayers}层保护`,`×${fmt(draftEval.d.formationMultiplier,2)}`,protKey)}`);
    }
    if (Math.abs(draftEval.d.outgoingMultiplier - 1) > 1e-4) {
      extraMults.push(`${op('×')}${tok('atk','攻方增伤',`×${fmt(draftEval.d.outgoingMultiplier,2)}`)}`);
    }
    if (Math.abs(draftEval.d.incomingMultiplier - 1) > 1e-4) {
      extraMults.push(`${op('×')}${tok('def','守方承伤',`×${fmt(draftEval.d.incomingMultiplier,2)}`)}`);
    }

    const segmentFooter = Math.abs(draftEval.expectedSegments - 1) > 1e-4
      ? `<div class="fs-eq-footnote">武器多段普攻：期望 <b>×${fmt(draftEval.expectedSegments,2)} 段</b> → 含命中/暴击/招架后单轮期望 <b>${fmt(draftEval.roundExpected,1)}</b></div>`
      : '';

    return `<section class="fs-panel fs-substitution-panel">
      <div class="fs-sub-head">
        <div><h3>当前角色实时推导算式</h3><small>分式直观呈现分子/分母压制关系；悬停或点击金色参数胶囊与左侧滑块双向联动</small></div>
        <div class="fs-tok-legend">
          <span><i class="is-atk"></i>攻方属性</span>
          <span><i class="is-def"></i>守方属性</span>
          <span><i class="is-param"></i>公式参数（可调）</span>
          <span><i class="is-res"></i>最终结论</span>
        </div>
      </div>
      <div class="fs-eq-grid">
        <article class="fs-eq-card is-hit">
          <div class="fs-eq-card-head">
            <strong>① 命中与闪避判定</strong>
            <span class="fs-eq-card-result">命中 <b>${pct(draftEval.hitChance)}</b> · 闪避 <b>${pct(draftEval.dodgeChance)}</b>${clampTag(draftEval.hitClamp)}</span>
          </div>
          <div class="fs-eq-steps">
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>1</i>属性对抗比</span><div class="fs-eq-expr">
              ${frac(tok('atk','攻方命中',fmt(aEff.hit,1)), `${tok('atk','攻方命中',fmt(aEff.hit,1))}${op('+')}${tok('def','守方闪避',fmt(dEff.dodge,1))}`)}${op('=')}${tok('mid','对抗比',pct(hitRatio))}
            </div></div>
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>2</i>等级与常数修正</span><div class="fs-eq-expr">
              ${tok('mid','对抗比',pct(hitRatio))}${op('×')}${op('(1 +')}${tok('neutral','等级差',lvlDiffText)}${op('×')}${tok('param','命中等级系数',fmt(f.hitLevelRate,4),'hitLevelRate')}${op(')')}${op('+')}${tok('param','命中常数',fmt(f.hitOffset,3),'hitOffset')}${eqRes(`${op('=')}${tok('mid','命中原值',pct(draftEval.p.hit.raw))}`)}
            </div></div>
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>3</i>安全边界钳制</span><div class="fs-eq-expr">
              ${tok('mid','命中原值',pct(draftEval.p.hit.raw))}${op('限制于')}${tok('param','命中下限',pct(f.hitMin,0),'hitMin')}${op('～')}${tok('param','命中上限',pct(f.hitMax,0),'hitMax')}${eqRes(`${op('→')}${tok('res','最终命中',pct(draftEval.hitChance))}${tok('res-alt','守方闪避',pct(draftEval.dodgeChance))}`)}
            </div></div>
          </div>
        </article>

        <article class="fs-eq-card is-crit">
          <div class="fs-eq-card-head">
            <strong>② 会心与御心判定</strong>
            <span class="fs-eq-card-result">会心 <b>${pct(draftEval.critChance)}</b> · 伤害 <b>×${fmt(f.critMultiplier,2)}</b>${clampTag(draftEval.critClamp)}</span>
          </div>
          <div class="fs-eq-steps">
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>1</i>属性对抗比</span><div class="fs-eq-expr">
              ${frac(tok('atk','攻方会心',fmt(aEff.crit,1)), `${tok('atk','攻方会心',fmt(aEff.crit,1))}${op('+')}${tok('def','守方御心',fmt(dEff.antiCrit,1))}`)}${op('=')}${tok('mid','对抗比',pct(critRatio))}
            </div></div>
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>2</i>等级修正与起跳扣减</span><div class="fs-eq-expr">
              ${tok('mid','对抗比',pct(critRatio))}${op('×')}${op('(1 +')}${tok('neutral','等级差',lvlDiffText)}${op('×')}${tok('param','会心等级系数',fmt(f.critLevelRate,4),'critLevelRate')}${op(')')}${op('−')}${tok('param','会心扣减常数',fmt(f.critOffset,3),'critOffset')}${eqRes(`${op('=')}${tok('mid','会心原值',pct(draftEval.p.crit.raw))}`)}
            </div></div>
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>3</i>边界与暴击倍率</span><div class="fs-eq-expr">
              ${tok('mid','会心原值',pct(draftEval.p.crit.raw))}${op('限制于')}${tok('param','会心下限',pct(f.critMin,0),'critMin')}${op('～')}${tok('param','会心上限',pct(f.critMax,0),'critMax')}${eqRes(`${op('→')}${tok('res','最终会心',pct(draftEval.critChance))}${tok('param','会心伤害倍率',`×${fmt(f.critMultiplier,2)}`,'critMultiplier')}`)}
            </div></div>
          </div>
        </article>

        <article class="fs-eq-card is-parry">
          <div class="fs-eq-card-head">
            <strong>③ 招架减伤判定</strong>
            <span class="fs-eq-card-result">招架 <b>${pct(draftEval.parryChance)}</b> · 留伤 <b>×${fmt(f.parryDamageMultiplier,2)}</b>${clampTag(draftEval.parryClamp)}</span>
          </div>
          <div class="fs-eq-steps">
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>1</i>属性对抗比</span><div class="fs-eq-expr">
              ${frac(tok('def','守方招架',fmt(dEff.parry,1)), `${tok('def','守方招架',fmt(dEff.parry,1))}${op('+')}${tok('atk','攻方命中',fmt(aEff.hit,1))}`)}${op('=')}${tok('mid','对抗比',pct(parryRatio))}
            </div></div>
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>2</i>等级压制与概率缩放</span><div class="fs-eq-expr">
              ${tok('mid','对抗比',pct(parryRatio))}${op('×')}${op('(1 −')}${tok('neutral','等级差',lvlDiffText)}${op('×')}${tok('param','招架等级系数',fmt(f.parryLevelRate,3),'parryLevelRate')}${op(')')}${op('×')}${tok('param','招架概率系数',fmt(f.parryScale,3),'parryScale')}${eqRes(`${op('=')}${tok('mid','招架原值',pct(draftEval.p.parry.raw))}`)}
            </div></div>
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>3</i>边界与减伤倍率</span><div class="fs-eq-expr">
              ${tok('mid','招架原值',pct(draftEval.p.parry.raw))}${op('限制于')}${tok('param','招架下限',pct(f.parryMin,0),'parryMin')}${op('～')}${tok('param','招架上限',pct(f.parryMax,0),'parryMax')}${eqRes(`${op('→')}${tok('res','最终招架',pct(draftEval.parryChance))}${tok('param','招架留伤倍率',`×${fmt(f.parryDamageMultiplier,2)}`,'parryDamageMultiplier')}`)}
            </div></div>
          </div>
        </article>

        <article class="fs-eq-card is-dmg">
          <div class="fs-eq-card-head">
            <strong>④ 基础伤害与完整倍率链</strong>
            <span class="fs-eq-card-result">普伤 <b>${draftEval.normalDmg}</b> · 会心 <b>${draftEval.critDmg}</b> · 招架 <b>${draftEval.parryDmg}</b></span>
          </div>
          <div class="fs-eq-steps">
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>1</i>等级基础 B</span><div class="fs-eq-expr">
              ${tok('param','等级基础伤害',fmt(f.baseDamage,1),'baseDamage')}${op('+')}${tok('atk','攻方等级',`LV${draftEval.attacker.config.level}`)}${op('×')}${tok('param','每级基础伤害',fmt(f.baseDamagePerLevel,2),'baseDamagePerLevel')}${op('=')}${tok('mid','等级基础 B',fmt(draftEval.d.levelBase,2))}
            </div></div>
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>2</i>攻防减伤模块</span><div class="fs-eq-expr">
              ${frac(tok('atk','攻方外攻',fmt(aEff.externalAttack,1)), `${tok('def','守方外防',fmt(dEff.externalDefense,1))}${op('+')}${tok('param','外防常数',fmt(f.externalDefenseConstant,0),'externalDefenseConstant')}`)}${op('×')}${tok('neutral','外功占比',pct(extRatio,0))}${intRatio > 0 ? `${op('+')}${frac(tok('atk','攻方内攻',fmt(aEff.internalAttack,1)), `${tok('def','守方内防',fmt(dEff.internalDefense,1))}${op('+')}${tok('param','内防常数',fmt(f.internalDefenseConstant,0),'internalDefenseConstant')}`)}${op('×')}${tok('neutral','内功占比',pct(intRatio,0))}` : ''}${op('=')}${tok('mid','攻防模块',fmt(draftEval.d.moduleValue,3))}
            </div></div>
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>3</i>等级差倍率${clampTag(draftEval.levelClamp)}</span><div class="fs-eq-expr">
              ${op('1 +')}${frac(tok('neutral','等级差',lvlDiffText), tok('param',lvlDivLabel,fmt(lvlDivVal,0),lvlDivKey))}${op('限制于')}${tok('param','下限',fmt(f.levelFactorMin,2),'levelFactorMin')}${op('～')}${tok('param','上限',fmt(f.levelFactorMax,2),'levelFactorMax')}${op('=')}${tok('mid','等级倍率',fmt(draftEval.d.levelFactorApplied,3))}
            </div></div>
            <div class="fs-eq-step"><span class="fs-eq-step-tag"><i>4</i>完整乘法链汇总</span><div class="fs-eq-expr">
              ${tok('mid','基础 B',fmt(draftEval.d.levelBase,1))}${op('×')}${tok('mid','攻防模块',fmt(draftEval.d.moduleValue,3))}${op('×')}${tok('mid','等级倍率',fmt(draftEval.d.levelFactorApplied,3))}${op('×')}${tok('param','固定倍率',fmt(f.fixedDamageMultiplier,2),'fixedDamageMultiplier')}${op('×')}${tok('neutral','招式倍率',fmt(draftEval.d.actionMultiplier,2))}${extraMults.join('')}${eqRes(`${op('→')}${tok('res','普伤',String(draftEval.normalDmg))}${tok('res-alt','会心',String(draftEval.critDmg))}`)}
            </div></div>
          </div>
          ${segmentFooter}
        </article>
      </div>
    </section>`;
  }

  function buildQuickParamsMarkup() {
    const activeParamGroup = SANDBOX_PARAM_GROUPS.find(g => g.id === sandboxParamTab) || SANDBOX_PARAM_GROUPS[0];
    const dirtySet = new Set(dirtyParamKeys());
    return `<aside class="fs-panel fs-quick-params">
      <div class="fs-quick-params-head">
        <div>
          <h3>实时试调公式参数</h3>
          <small>拖动滑块即时联算；输入后按回车或失焦生效</small>
        </div>
      </div>
      <div class="fs-param-tabs" role="tablist">
        ${SANDBOX_PARAM_GROUPS.map(g => {
          const groupDirty = g.items.some(it => dirtySet.has(it.key));
          return `<button type="button" class="${g.id===sandboxParamTab?'active':''}${groupDirty?' has-dirty':''}" data-sandbox-param-tab="${g.id}">${esc(g.short)}${groupDirty?'<i></i>':''}</button>`;
        }).join('')}
      </div>
      <div class="fs-param-list">
        ${activeParamGroup.items.map(meta => {
          const cur = num(draftParams[meta.key], DEFAULT_PARAMS[meta.key]);
          const sav = num(savedParams[meta.key], DEFAULT_PARAMS[meta.key]);
          const changed = Math.abs(cur - sav) > 1e-9;
          const sMin = Math.min(meta.min, cur);
          const sMax = Math.max(meta.max, cur);
          const unitTxt = formatParamUnitBadge(meta, cur);
          return `<div class="fs-param-card formula-param${changed?' is-dirty':''}" data-param-card="${meta.key}">
            <div class="fs-param-card-top">
              <div class="fs-param-name">
                <strong>${esc(meta.label)}</strong>
                ${unitTxt ? `<span class="fs-param-unit" data-param-unit="${meta.key}">${esc(unitTxt)}</span>` : ''}
              </div>
              <div class="fs-param-meta-right">
                <small data-param-orig="${meta.key}">${changed ? `原 ${fmt(sav,4)}` : ''}</small>
                <button type="button" class="fs-param-undo" data-undo-param="${meta.key}" title="复原为已保存值 (${fmt(sav,4)})"${changed?'':' hidden'}>↺</button>
              </div>
            </div>
            <div class="fs-param-controls">
              <input class="fs-param-slider" data-formula-slider="${meta.key}" type="range" min="${sMin}" max="${sMax}" step="${meta.step}" value="${esc(cur)}" aria-label="${esc(meta.label)}滑块">
              <input class="fs-param-number" data-formula-param="${meta.key}" type="number" step="${meta.step}" value="${esc(cur)}" aria-label="${esc(meta.label)}数值">
            </div>
            <p class="fs-param-hint">${esc(meta.hint)}</p>
          </div>`;
        }).join('')}
      </div>
    </aside>`;
  }

  function buildCurvesSectionMarkup(ctx, draftEval) {
    curveMetaMap.clear();
    const aEff = draftEval.attacker.effective || draftEval.attacker.config;
    const dEff = draftEval.target.effective || draftEval.target.config;
    const baseLevelDiff = draftEval.attacker.config.level - draftEval.target.config.level;
    let curvePoints = [], anchorX = 0, axisLabel = '', xFmt = v => String(v);
    if (sandboxCurveAxis === 'levelDiff') {
      axisLabel = '横轴：攻击方 − 防守方等级差（仅变等级差，属性不变）';
      anchorX = baseLevelDiff;
      xFmt = v => `${v > 0 ? '+' : ''}${Math.round(v)}级`;
      for (let diff = -20; diff <= 20; diff += 2) {
        const mut = (atk, def) => { def.config.level = clamp(atk.config.level - diff, 1, 999); };
        curvePoints.push({x: diff, saved: evaluateMatchup(ctx, savedParams, mut), draft: evaluateMatchup(ctx, draftParams, mut)});
      }
    } else if (sandboxCurveAxis === 'defenseScale') {
      axisLabel = '横轴：目标外防与内防倍率（相对当前目标）';
      anchorX = 1;
      xFmt = v => `${v.toFixed(1)}×`;
      for (let i = 0; i <= 15; i++) {
        const scale = 0.5 + i * 0.1;
        const mut = (_atk, def) => {
          def.effective.externalDefense = Math.max(0, dEff.externalDefense * scale);
          def.effective.internalDefense = Math.max(0, dEff.internalDefense * scale);
        };
        curvePoints.push({x: scale, saved: evaluateMatchup(ctx, savedParams, mut), draft: evaluateMatchup(ctx, draftParams, mut)});
      }
    } else if (sandboxCurveAxis === 'evasionScale') {
      axisLabel = '横轴：目标闪避与招架倍率（相对当前目标）';
      anchorX = 1;
      xFmt = v => `${v.toFixed(1)}×`;
      for (let i = 0; i <= 15; i++) {
        const scale = 0.5 + i * 0.1;
        const mut = (_atk, def) => {
          def.effective.dodge = Math.max(0, dEff.dodge * scale);
          def.effective.parry = Math.max(0, dEff.parry * scale);
        };
        curvePoints.push({x: scale, saved: evaluateMatchup(ctx, savedParams, mut), draft: evaluateMatchup(ctx, draftParams, mut)});
      }
    } else if (sandboxCurveAxis === 'critScale') {
      axisLabel = '横轴：攻方会心属性倍率（相对当前角色，观测暴击起跳与封顶）';
      anchorX = 1;
      xFmt = v => `${v.toFixed(1)}×`;
      for (let i = 0; i <= 20; i++) {
        const scale = 0.5 + i * 0.1;
        const mut = (atk) => {
          atk.effective.crit = Math.max(0, aEff.crit * scale);
        };
        curvePoints.push({x: scale, saved: evaluateMatchup(ctx, savedParams, mut), draft: evaluateMatchup(ctx, draftParams, mut)});
      }
    } else {
      axisLabel = '横轴：攻方外攻与内攻倍率（相对当前角色，观测破防收益）';
      anchorX = 1;
      xFmt = v => `${v.toFixed(1)}×`;
      for (let i = 0; i <= 20; i++) {
        const scale = 0.5 + i * 0.1;
        const mut = (atk) => {
          atk.effective.externalAttack = Math.max(0, aEff.externalAttack * scale);
          atk.effective.internalAttack = Math.max(0, aEff.internalAttack * scale);
        };
        curvePoints.push({x: scale, saved: evaluateMatchup(ctx, savedParams, mut), draft: evaluateMatchup(ctx, draftParams, mut)});
      }
    }

    const probCurve = buildCurveSvg(
      'prob', '概率灵敏度曲线', axisLabel, curvePoints,
      [
        {key:'hitChance', label:'命中率', color:'#55b7ff', fmt:v=>pct(v,1)},
        {key:'dodgeChance', label:'闪避率', color:'#4ac6a8', fmt:v=>pct(v,1)},
        {key:'critChance', label:'会心率', color:'#f0b84c', fmt:v=>pct(v,1)},
        {key:'parryChance', label:'招架率', color:'#a58cf0', fmt:v=>pct(v,1)}
      ],
      anchorX, xFmt, v => `${Math.round(v * 100)}%`, 1
    );
    const dmgCurve = buildCurveSvg(
      'dmg', '伤害与秒伤灵敏度曲线', axisLabel, curvePoints,
      [
        {key:'roundExpected', label:'单轮期望', color:'#ff8a65', fmt:v=>fmt(v,1)},
        {key:'dps', label:'预估 DPS', color:'#69db7c', fmt:v=>`${fmt(v,1)}/s`}
      ],
      anchorX, xFmt, v => fmt(v, 0), null
    );

    return `<section class="fs-panel fs-curves-section">
      <div class="fs-curves-toolbar">
        <div><h3>灵敏度折线图</h3><small>移动鼠标悬停读取任意点精确数值与草稿差值；金线标记当前角色位置</small></div>
        <div class="fs-axis-tabs" role="tablist">
          <button type="button" class="${sandboxCurveAxis==='levelDiff'?'active':''}" data-sandbox-axis="levelDiff">等级差</button>
          <button type="button" class="${sandboxCurveAxis==='defenseScale'?'active':''}" data-sandbox-axis="defenseScale">目标防御</button>
          <button type="button" class="${sandboxCurveAxis==='evasionScale'?'active':''}" data-sandbox-axis="evasionScale">闪避/招架</button>
          <button type="button" class="${sandboxCurveAxis==='critScale'?'active':''}" data-sandbox-axis="critScale">会心/御心</button>
          <button type="button" class="${sandboxCurveAxis==='attackScale'?'active':''}" data-sandbox-axis="attackScale">攻方攻击</button>
        </div>
      </div>
      <div class="fs-curves-grid">${probCurve}${dmgCurve}</div>
    </section>`;
  }

  function sandboxViewMarkup() {
    const ctx = getSandboxContext();
    if (!ctx) return '<div class="formula-empty">当前战斗模拟方案至少需要 1 名攻击方与 1 名防守方，请先在「战斗模拟」中添加单位。</div>';
    const savedEval = evaluateMatchup(ctx, savedParams);
    const draftEval = evaluateMatchup(ctx, draftParams);
    if (!savedEval || !draftEval) return '<div class="formula-empty">无法计算当前角色对位，请重新选择攻击方和防守方。</div>';

    const aEff = draftEval.attacker.effective || draftEval.attacker.config;
    const dEff = draftEval.target.effective || draftEval.target.config;
    const aEquipCount = draftEval.attacker.equipmentSummary?.equippedCount || 0;
    const dEquipCount = draftEval.target.equipmentSummary?.equippedCount || 0;
    const baseLevelDiff = draftEval.attacker.config.level - draftEval.target.config.level;
    const Equipment = window.MudCombatEquipment;
    const weaponBadge = draftEval.hand
      ? `${Equipment?.ENGINE_TO_WEAPON_CATEGORY?.[draftEval.hand.weaponType] || draftEval.hand.weaponType} · ${draftEval.hand.attackSegments ? Equipment.formatAttackSegmentsSummary(draftEval.hand.attackSegments) : `${fmt(draftEval.expectedSegments, 2)}段`}`
      : draftEval.action.name;

    const overrideFields = [
      ['level','等级'],['externalAttack','外攻'],['internalAttack','内攻'],
      ['externalDefense','外防'],['internalDefense','内防'],
      ['hit','命中'],['dodge','闪避'],['crit','会心'],['antiCrit','御心'],['parry','招架']
    ];
    const hasOverrides = Object.keys(sandboxOverrides.attacker).length > 0 || Object.keys(sandboxOverrides.target).length > 0;
    const statPill = (side, key, label, valText) => {
      const overridden = sandboxOverrides[side]?.[key] !== undefined;
      return `<span class="${overridden?'is-overridden':''}">${label} <b>${valText}</b>${overridden?'<i class="fs-ov-tag" title="临时试算覆写值">覆</i>':''}</span>`;
    };

    return `<div class="fs-sandbox">
      <div data-sandbox-region="sticky">${buildStickyHudMarkup(savedEval, draftEval)}</div>

      <section class="fs-selector-bar">
        <label><span>战斗方案</span><select data-sandbox-scenario>${ctx.scenarios.map(s => `<option value="${esc(s.id)}"${s.id===ctx.scenario.id?' selected':''}>${esc(s.name || s.id)}</option>`).join('')}</select></label>
        <label><span>攻击方</span><select data-sandbox-attacker>${ctx.units.map(u => `<option value="${esc(u.id)}"${u.id===sandboxAttackerId?' selected':''}>${u.team==='enemy'?'敌方':'我方'} · ${esc(u.name)} (LV${u.level})</option>`).join('')}</select></label>
        <button type="button" class="fs-swap-btn" data-formula-action="swap-pair" title="互换攻击方与防守方">⇄ 互换</button>
        <label><span>防守方</span><select data-sandbox-target>${ctx.targetPool.map(u => `<option value="${esc(u.id)}"${u.id===sandboxTargetId?' selected':''}>${u.team==='enemy'?'敌方':'我方'} · ${esc(u.name)} (LV${u.level})</option>`).join('')}</select></label>
        <label><span>攻击方式</span><select data-sandbox-action>${ctx.actions.map(a => `<option value="${esc(a.key)}"${a.key===sandboxActionKey?' selected':''}>${esc(a.label)}</option>`).join('')}</select></label>
      </section>

      <section class="fs-unit-compare">
        <div class="fs-unit-card is-atk">
          <div class="fs-unit-card-head"><strong>攻 · ${esc(draftEval.attacker.config.name)}</strong><span>LV${draftEval.attacker.config.level}${sandboxOverrides.attacker.level!==undefined?' (覆)':''} · 穿装 ${aEquipCount}/13 · ${esc(weaponBadge)}</span></div>
          <div class="fs-unit-stat-pills">
            ${statPill('attacker','externalAttack','外攻',fmt(aEff.externalAttack,1))}
            ${statPill('attacker','internalAttack','内攻',fmt(aEff.internalAttack,1))}
            ${statPill('attacker','hit','命中',fmt(aEff.hit,1))}
            ${statPill('attacker','crit','会心',fmt(aEff.crit,1))}
            ${statPill('attacker','maxHp','气血',fmt(aEff.maxHp,0))}
          </div>
        </div>
        <div class="fs-unit-card is-def">
          <div class="fs-unit-card-head"><strong>守 · ${esc(draftEval.target.config.name)}</strong><span>LV${draftEval.target.config.level}${sandboxOverrides.target.level!==undefined?' (覆)':''} · 穿装 ${dEquipCount}/13 · 等级差 ${baseLevelDiff >= 0 ? '+' : ''}${baseLevelDiff}</span></div>
          <div class="fs-unit-stat-pills">
            ${statPill('target','externalDefense','外防',fmt(dEff.externalDefense,1))}
            ${statPill('target','internalDefense','内防',fmt(dEff.internalDefense,1))}
            ${statPill('target','dodge','闪避',fmt(dEff.dodge,1))}
            ${statPill('target','antiCrit','御心',fmt(dEff.antiCrit,1))}
            ${statPill('target','parry','招架',fmt(dEff.parry,1))}
            ${statPill('target','maxHp','气血',fmt(dEff.maxHp,0))}
          </div>
        </div>
      </section>

      <section class="fs-preset-strip">
        <div class="fs-preset-head">
          <span class="fs-preset-label">压力测试预设</span>
          <div class="fs-preset-buttons">
            ${SANDBOX_PRESSURE_PRESETS.map(p => `<button type="button" class="fs-preset-btn${sandboxActivePreset===p.id?' active':''}" data-sandbox-preset="${p.id}" title="${esc(p.desc)}">${esc(p.label)}</button>`).join('')}
            ${hasOverrides ? '<button type="button" class="fs-preset-clear" data-formula-action="clear-overrides">↺ 还原原角色</button>' : ''}
          </div>
        </div>
        <details class="fs-overrides" ${sandboxOverridesOpen ? 'open' : ''}>
          <summary>手动临时覆写属性（不修改原战斗方案）${hasOverrides ? ' · 已启用临时值' : ''}</summary>
          <div class="fs-overrides-body">
            <div class="fs-override-col">
              <div class="fs-override-col-head"><strong>攻击方临时覆写</strong></div>
              <div class="fs-override-grid">${overrideFields.map(([k, lbl]) => {
                const cur = k === 'level' ? draftEval.baseAttackerStats.level : draftEval.baseAttackerStats[k];
                const ovVal = sandboxOverrides.attacker[k];
                return `<label class="${ovVal!==undefined?'is-active':''}"><span>${lbl}</span><input type="number" step="1" placeholder="${fmt(cur,1)}" value="${ovVal !== undefined ? esc(ovVal) : ''}" data-sandbox-override="attacker:${k}"></label>`;
              }).join('')}</div>
            </div>
            <div class="fs-override-col">
              <div class="fs-override-col-head"><strong>防守方临时覆写</strong><button type="button" data-formula-action="clear-overrides"${hasOverrides?'':' disabled'}>重置临时覆写</button></div>
              <div class="fs-override-grid">${overrideFields.map(([k, lbl]) => {
                const cur = k === 'level' ? draftEval.baseTargetStats.level : draftEval.baseTargetStats[k];
                const ovVal = sandboxOverrides.target[k];
                return `<label class="${ovVal!==undefined?'is-active':''}"><span>${lbl}</span><input type="number" step="1" placeholder="${fmt(cur,1)}" value="${ovVal !== undefined ? esc(ovVal) : ''}" data-sandbox-override="target:${k}"></label>`;
              }).join('')}</div>
            </div>
          </div>
        </details>
      </section>

      <div class="fs-workbench">
        ${buildQuickParamsMarkup()}
        <div class="fs-canvas">
          <div data-sandbox-region="metrics">${buildMetricsMarkup(savedEval, draftEval)}</div>
          <div data-sandbox-region="equations">${buildEquationCardsMarkup(draftEval)}</div>
          <div data-sandbox-region="curves">${buildCurvesSectionMarkup(ctx, draftEval)}</div>
        </div>
      </div>
    </div>`;
  }

  const growthParam = key => Number.isFinite(Number(draftParams[key])) ? Number(draftParams[key]) : Number(DEFAULT_PARAMS[key]);
  const experienceParam = key => Number.isFinite(Number(draftParams[key])) ? Number(draftParams[key]) : Number(DEFAULT_PARAMS[key]);
  const experienceEquivalentCount = level => {
    if (level <= EXPERIENCE_ANCHORS[0][0]) return EXPERIENCE_ANCHORS[0][1];
    for (let index=1; index<EXPERIENCE_ANCHORS.length; index+=1) {
      const [rightLevel,rightCount]=EXPERIENCE_ANCHORS[index];
      const [leftLevel,leftCount]=EXPERIENCE_ANCHORS[index-1];
      if (level <= rightLevel) return Math.round(leftCount + (rightCount-leftCount) * ((level-leftLevel)/(rightLevel-leftLevel)));
    }
    return EXPERIENCE_ANCHORS[EXPERIENCE_ANCHORS.length-1][1];
  };
  const levelExperienceRows = () => {
    let cumulative=0;
    return Array.from({length:100},(_,index)=>{
      const level=index+1;
      const npcBase=level*experienceParam('experienceLevelFactor')+experienceParam('experienceBase');
      const toNext=level===100?null:Math.max(0,Math.round(npcBase*experienceEquivalentCount(level)));
      const row=[level,cumulative,toNext,npcBase,experienceEquivalentCount(level)];
      if (toNext!==null) cumulative+=toNext;
      return row;
    });
  };
  const growthRate = (level, factorKey, halfKey) => {
    const denominator = level + growthParam(halfKey);
    return denominator === 0 ? 0 : growthParam(factorKey) * level / denominator;
  };
  const growthPercent = value => `${(Number(value) * 100).toFixed(2)}%`;
  const formatExperience = value => value === null || value === undefined ? '满级' : Number(value).toLocaleString('zh-CN');

  const growthChartMarkup = detailNode => {
    if (detailNode.id !== 'growth') return '';
    const width=1000, height=360, left=60, right=24, top=20, bottom=52;
    const plotWidth=width-left-right, plotHeight=height-top-bottom;
    const experienceRows=levelExperienceRows();
    const levels=experienceRows.map(row=>row[0]);
    const standard=levels.map(level=>growthRate(level,'standardFactor','standardHalf'));
    const qi=levels.map(level=>growthRate(level,'qiFactor','qiHalf'));
    const chartMax=Math.max(0.1,...standard,...qi)*1.1;
    const x=level=>left+(level-1)/(levels.length-1)*plotWidth;
    const y=value=>top+plotHeight-(value/chartMax)*plotHeight;
    const standardPoints=standard.map((value,index)=>`${x(index+1).toFixed(2)},${y(value).toFixed(2)}`).join(' ');
    const qiPoints=qi.map((value,index)=>`${x(index+1).toFixed(2)},${y(value).toFixed(2)}`).join(' ');
    const selectedIndex=growthLevel-1;
    const selectedStandard=standard[selectedIndex];
    const selectedQi=qi[selectedIndex];
    const selectedExperience=experienceRows[selectedIndex] || experienceRows[0];
    const selectedCumulative=selectedExperience[1];
    const selectedNext=selectedExperience[2];
    const grid=Array.from({length:5},(_,index)=>{
      const ratio=index/4, value=chartMax*ratio, yValue=y(value);
      return `<line class="formula-growth-grid-line" x1="${left}" y1="${yValue.toFixed(2)}" x2="${(width-right).toFixed(2)}" y2="${yValue.toFixed(2)}"></line><text class="formula-growth-axis-label" x="${left-8}" y="${(yValue+4).toFixed(2)}" text-anchor="end">${growthPercent(value)}</text>`;
    }).join('');
    const levelNodes=levels.map(level=>{
      const index=level-1, selected=level===growthLevel, standardValue=standard[index], qiValue=qi[index], experience=experienceRows[index];
      const nextLabel=experience[2]===null?'满级':`升到 LV${level+1} 所需经验 ${formatExperience(experience[2])}`;
      return `<g class="formula-growth-level-node ${selected?'active':''}" data-growth-level="${level}" tabindex="0" role="button"><title>LV${level}：标准 ${growthPercent(standardValue)}；气血 ${growthPercent(qiValue)}；${nextLabel}</title><rect class="formula-growth-hit-area" x="${(x(level)-6).toFixed(2)}" y="${top}" width="12" height="${plotHeight}" rx="4"></rect><line class="formula-growth-level-guide" x1="${x(level).toFixed(2)}" y1="${y(standardValue).toFixed(2)}" x2="${x(level).toFixed(2)}" y2="${y(qiValue).toFixed(2)}"></line><circle class="formula-growth-point formula-growth-point-standard" cx="${x(level).toFixed(2)}" cy="${y(standardValue).toFixed(2)}" r="${selected?5:3}"></circle><circle class="formula-growth-point formula-growth-point-qi" cx="${x(level).toFixed(2)}" cy="${y(qiValue).toFixed(2)}" r="${selected?5:3}"></circle></g>`;
    }).join('');
    const xLabels=[1,10,20,30,40,50,60,70,80,90,100].map(level=>`<line class="formula-growth-axis-tick" x1="${x(level).toFixed(2)}" y1="${height-bottom}" x2="${x(level).toFixed(2)}" y2="${height-bottom+5}"></line><text class="formula-growth-axis-label" x="${x(level).toFixed(2)}" y="${height-bottom+22}" text-anchor="middle">${level}</text>`).join('');

    const xpHeight=300, xpTop=18, xpBottom=44, xpPlotHeight=xpHeight-xpTop-xpBottom;
    const xpValues=levels.map((_,index)=>experienceRows[index][2] || 0);
    const xpMax=Math.max(1,...xpValues)*1.1;
    const xpY=value=>xpTop+xpPlotHeight-(value/xpMax)*xpPlotHeight;
    const xpGrid=Array.from({length:4},(_,index)=>{
      const ratio=index/3, value=xpMax*ratio, yValue=xpY(value);
      return `<line class="formula-growth-xp-grid-line" x1="${left}" y1="${yValue.toFixed(2)}" x2="${(width-right).toFixed(2)}" y2="${yValue.toFixed(2)}"></line><text class="formula-growth-xp-axis-label" x="${left-8}" y="${(yValue+4).toFixed(2)}" text-anchor="end">${formatExperience(Math.round(value))}</text>`;
    }).join('');
    const xpBars=levels.map(level=>{
      const index=level-1, experience=experienceRows[index], value=experience[2] || 0, selected=level===growthLevel;
      const barWidth=Math.max(5,plotWidth/levels.length-2), barHeight=value ? xpPlotHeight-(xpY(value)-xpTop) : 0;
      const nextLabel=experience[2]===null?'满级':`升到 LV${level+1} 所需经验 ${formatExperience(experience[2])}`;
      return `<g class="formula-growth-xp-node ${selected?'active':''}" data-growth-level="${level}" tabindex="0" role="button"><title>LV${level}：${nextLabel}</title><rect class="formula-growth-xp-hit-area" x="${(x(level)-Math.max(7,barWidth/2+2)).toFixed(2)}" y="${xpTop}" width="${Math.max(14,barWidth+4).toFixed(2)}" height="${xpPlotHeight}" rx="3"></rect>${value?`<rect class="formula-growth-xp-bar" x="${(x(level)-barWidth/2).toFixed(2)}" y="${xpY(value).toFixed(2)}" width="${barWidth.toFixed(2)}" height="${barHeight.toFixed(2)}" rx="1"></rect>`:''}</g>`;
    }).join('');
    const xpLabels=[1,10,20,30,40,50,60,70,80,90,100].map(level=>`<line class="formula-growth-xp-axis-tick" x1="${x(level).toFixed(2)}" y1="${xpHeight-xpBottom}" x2="${x(level).toFixed(2)}" y2="${xpHeight-xpBottom+5}"></line><text class="formula-growth-xp-axis-label" x="${x(level).toFixed(2)}" y="${xpHeight-xpBottom+21}" text-anchor="middle">${level}</text>`).join('');
    const selectedExperienceMarkup=selectedNext===null
      ? '<span>升级经验 <b class="formula-growth-xp-value">已达当前等级上限</b></span>'
      : `<span>升到 LV${growthLevel+1} 所需经验 <b class="formula-growth-xp-value">${formatExperience(selectedNext)}</b></span>`;
    const experienceAnchorsMarkup=EXPERIENCE_ANCHORS.map(([level,count])=>`<span>LV${level} × ${count}</span>`).join('');
    const experienceFormulaMarkup=`<div class="formula-growth-experience"><div class="formula-growth-xp-head"><strong>升级经验公式与参数</strong><span>正式经验表：同级普通 NPC 等价数量作为标尺</span></div><div class="formula-growth-experience-equation"><code>同级普通 NPC 基础经验 = 当前等级 × ${experienceParam('experienceLevelFactor')} + ${experienceParam('experienceBase')}\n升到下一级所需经验 = 同级普通 NPC 基础经验 × 当前等级等价数量</code><div class="formula-growth-experience-params"><label><span>等级经验系数</span><input data-formula-param="experienceLevelFactor" type="number" min="0" step="1" value="${esc(experienceParam('experienceLevelFactor'))}"></label><label><span>基础经验常数</span><input data-formula-param="experienceBase" type="number" min="0" step="1" value="${esc(experienceParam('experienceBase'))}"></label></div></div><div class="formula-growth-experience-anchors"><span>等价数量锚点</span>${experienceAnchorsMarkup}</div></div>`;
    return `<section class="formula-growth-chart"><div class="formula-growth-chart-head"><div><strong>1–100 级成长曲线</strong><span>每个等级都是一个可点击节点</span></div><div class="formula-growth-legend"><span><i class="formula-growth-legend-standard"></i>标准成长率</span><span><i class="formula-growth-legend-qi"></i>气血成长率</span></div></div><svg class="formula-growth-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="1到100级标准成长率和气血成长率曲线"><g class="formula-growth-grid">${grid}</g><line class="formula-growth-axis" x1="${left}" y1="${height-bottom}" x2="${width-right}" y2="${height-bottom}"></line><polyline class="formula-growth-line formula-growth-line-standard" points="${standardPoints}"></polyline><polyline class="formula-growth-line formula-growth-line-qi" points="${qiPoints}"></polyline><g class="formula-growth-level-nodes">${levelNodes}</g><g class="formula-growth-x-axis">${xLabels}</g></svg>${experienceFormulaMarkup}<div class="formula-growth-xp-head"><strong>升级经验曲线</strong><span>当前等级 → 下一级；LV100 为当前等级上限</span></div><svg class="formula-growth-xp-svg" viewBox="0 0 ${width} ${xpHeight}" role="img" aria-label="1到100级每级升到下一级所需经验"><g>${xpGrid}</g><line class="formula-growth-xp-axis" x1="${left}" y1="${xpHeight-xpBottom}" x2="${width-right}" y2="${xpHeight-xpBottom}"></line><g class="formula-growth-xp-nodes">${xpBars}</g><g>${xpLabels}</g></svg><div class="formula-growth-selected"><strong>LV${growthLevel}</strong><span>标准成长率 <b>${growthPercent(selectedStandard)}</b></span><span>气血成长率 <b>${growthPercent(selectedQi)}</b></span><span>达到本级累计经验 <b class="formula-growth-xp-value">${formatExperience(selectedCumulative)}</b></span>${selectedExperienceMarkup}</div></section>`;
  };

  const nodeButton = (item, extraClass='') => `<button class="formula-node ${extraClass} ${item.id===nodeId?'active':''}" data-formula-node="${item.id}"><span class="formula-node-title">${esc(item.name)}</span>${item.status==='locked'?'':`<span class="formula-badge ${STATUS[item.status].className}">${STATUS[item.status].label}</span>`}</button>`;
  const attributeMarkup = visibleNodes => ATTRIBUTE_SECTIONS.map(section=>{
    const nodes = section.nodeIds.map(id=>visibleNodes.find(item=>item.id===id)).filter(Boolean);
    if (!nodes.length) return '';
    const cards = nodes.map(item=>nodeButton(item,'formula-index-node')).join('');
    return `<section id="formula-attribute-lane-${section.id}" class="formula-attribute-lane formula-attribute-lane-${section.id}"><div class="formula-attribute-lane-head"><a class="formula-attribute-section-link" href="#formula-attribute-lane-${section.id}" title="${esc(section.hint)}">${section.title}</a><span>${nodes.length} 项</span></div><div class="formula-attribute-cards">${cards}</div></section>`;
  }).join('') || '<div class="formula-empty">没有匹配的属性。</div>';

  function docsViewMarkup() {
    const group=currentGroup();
    const node=currentNode();
    const detailNode=node.id==='damage-order'?pipelineNode():node;
    const isPipeline=node.id==='damage-order';
    const visibleNodes=group.nodes.filter(item=>!search||`${item.name} ${item.formula} ${item.details}`.toLowerCase().includes(search.toLowerCase()));
    const isAttributes=group.id==='attributes';
    const flowMarkup=isAttributes
      ?`<div class="formula-attribute-overview">${attributeMarkup(visibleNodes)}</div>`
      :`<div class="formula-compact-overview"><div class="formula-compact-cards">${visibleNodes.map(item=>nodeButton(item,'formula-index-node')).join('')||'<div class="formula-empty">没有匹配的公式。</div>'}</div></div>`;
    const pipelineMarkup=isPipeline?`<div class="formula-pipeline"><div class="formula-pipeline-title"><span>伤害结算步骤 <small>完整流程自动演示，每秒推进一步</small></span><button type="button" class="formula-pipeline-toggle" data-formula-action="toggle-pipeline" aria-pressed="${pipelinePlaying?'true':'false'}">${pipelinePlaying?'暂停演示':'继续演示'}</button></div><div class="formula-pipeline-track ${pipelinePlaying?'is-playing':'is-paused'}">${PIPELINE_STEPS.map((step,index)=>`${index?'<span class="formula-pipeline-connector" aria-hidden="true" style="--pipeline-delay:'+(index-1+0.3)+'s"></span>':''}<button type="button" class="formula-pipeline-step ${step.id===pipelineStepId?'active':''}" style="--pipeline-delay:${index}s" data-formula-pipeline-step="${step.id}"><span class="formula-pipeline-step-glint" aria-hidden="true"></span><i>${index+1}</i><span>${esc(step.label)}</span></button>`).join('')}</div></div>`:'';
    const growthChart=growthChartMarkup(detailNode);
    const clampNote=/\bclamp\b/.test(detailNode.formula)?'<p class="formula-term-note"><span class="formula-term" title="clamp：把计算结果限制在给定的下限和上限之间">clamp</span>：将结果限制在指定范围内，防止概率或倍率超出合理边界。</p>':'';
    const adjustableParams=detailNode.params?.length?`<section class="formula-params-inline"><h3>可调整参数（修改即时进入草稿，点顶部「保存并同步」生效）</h3><div class="formula-params-inline-grid">${detailNode.params.map(([key,label,defaultValue,step])=>{
      const cur=num(draftParams[key], defaultValue), sav=num(savedParams[key], defaultValue), changed=Math.abs(cur-sav)>1e-9;
      return `<label class="formula-param${changed?' is-dirty':''}"><span>${esc(label)}<small>${changed?`原 ${fmt(sav,4)}`:(key.includes('Factor')||key.includes('protection')||key.includes('Base')||key.includes('Cap')||key.includes('Chance')||key.includes('Ratio')?'比例':'数值')}</small></span><input data-formula-param="${key}" type="number" step="${step}" value="${esc(cur)}"></label>`;
    }).join('')}</div><button class="formula-save" data-formula-action="save">保存并同步到战斗模拟</button></section>`:'';
    const detailStatus=detailNode.status==='locked'?'':`<span class="formula-badge ${STATUS[detailNode.status].className}">${STATUS[detailNode.status].label}</span>`;
    return `<div class="formula-toolbar"><input id="formula-search" placeholder="搜索公式、属性或参数" value="${esc(search)}"><div class="formula-status-legend"><span class="formula-badge locked">已定稿</span><span class="formula-badge suggested">首轮建议</span><span class="formula-badge pending">待定</span></div></div>
      <div class="formula-groups">${GROUPS.map(item=>`<button class="formula-group ${item.id===group.id?'active':''}" data-formula-group="${item.id}"><b>${esc(item.name)}</b><small>${item.nodes.length} 项</small></button>`).join('')}</div>
      <div class="formula-flow-wrap">${flowMarkup}</div>
      <div class="formula-detail"><section class="formula-detail-main"><div class="formula-detail-title"><div>${detailStatus}<h2>${esc(detailNode.name)}</h2></div><span class="formula-group-name">${esc(detailNode.groupName)}</span></div><div class="formula-equation"><label>公式 / 规则</label>${pipelineMarkup}<code>${formulaHtml(detailNode.formula)}</code>${growthChart}${clampNote}</div><div class="formula-io"><div><label>输入</label><p>${esc(detailNode.inputs)}</p></div><div><label>输出</label><p>${esc(detailNode.outputs)}</p></div></div><div class="formula-explanation"><label>说明</label><p>${esc(detailNode.details)}</p></div>${detailNode.status==='pending'?'<div class="formula-warning">这项规则目前只有流程定义，具体数值公式尚未定稿。这里先保留位置，避免临时值被误认为正式规则。</div>':''}${adjustableParams}</section></div>`;
  }

  function activeElementSelector() {
    const el = document.activeElement;
    if (!el || !root.contains(el)) return '';
    if (el.dataset?.formulaParam) return `[data-formula-param="${el.dataset.formulaParam}"]`;
    if (el.dataset?.sandboxOverride) return `[data-sandbox-override="${el.dataset.sandboxOverride}"]`;
    if (el.id === 'formula-search') return '#formula-search';
    return '';
  }

  function getScrollAncestors() {
    const list = [];
    let cur = root;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      list.push(cur);
      cur = cur.parentElement;
    }
    if (document.scrollingElement) list.push(document.scrollingElement);
    return list;
  }

  function setLinkedParamHover(key, on) {
    if (!key) return;
    root.querySelectorAll(`[data-jump-param="${key}"]`).forEach(el => el.classList.toggle('is-linked-hover', on));
    root.querySelectorAll(`[data-param-card="${key}"]`).forEach(el => el.classList.toggle('is-linked-hover', on));
  }

  function jumpToParam(key) {
    const group = SANDBOX_PARAM_GROUPS.find(g => g.items.some(item => item.key === key));
    if (group && sandboxParamTab !== group.id) {
      sandboxParamTab = group.id;
      sandboxDirtyListOpen = false;
      render({ focusSelector: `[data-formula-param="${key}"]`, selectFocus: true });
    } else {
      const input = root.querySelector(`[data-formula-param="${key}"]`);
      if (input) {
        input.focus({ preventScroll: true });
        if (typeof input.select === 'function') input.select();
      }
    }
    const card = root.querySelector(`[data-param-card="${key}"]`);
    if (card) {
      card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      card.classList.remove('is-jump-pulse');
      void card.offsetWidth;
      card.classList.add('is-jump-pulse');
    }
  }

  function updateSyncedCurveHover(sampleIndex, activeCurveId) {
    for (const [curveId, meta] of curveMetaMap.entries()) {
      const card = root.querySelector(`[data-curve-card="${curveId}"]`);
      const svg = card?.querySelector(`[data-curve-svg="${curveId}"]`);
      const layer = svg?.querySelector('.fs-hover-layer');
      const tooltip = card?.querySelector(`[data-curve-tooltip="${curveId}"]`);
      if (!card || !svg || !layer || !tooltip) continue;
      if (sampleIndex === null || sampleIndex < 0 || sampleIndex >= meta.points.length) {
        layer.style.display = 'none';
        tooltip.hidden = true;
        continue;
      }
      const pt = meta.points[sampleIndex];
      layer.style.display = '';
      const vline = layer.querySelector('.fs-hover-vline');
      if (vline) {
        vline.setAttribute('x1', pt.px.toFixed(1));
        vline.setAttribute('x2', pt.px.toFixed(1));
      }
      pt.values.forEach((v, idx) => {
        const dot = layer.querySelector(`.fs-hover-dot[data-series-idx="${idx}"]`);
        if (dot) {
          dot.setAttribute('cx', pt.px.toFixed(1));
          dot.setAttribute('cy', v.py.toFixed(1));
        }
      });

      const rowsHtml = meta.series.map((sr, idx) => {
        const valObj = pt.values[idx];
        const fmtFn = sr.fmt || meta.yFmt;
        const draftStr = fmtFn(valObj.draft);
        const diff = valObj.draft - valObj.saved;
        let diffHtml = '';
        if (meta.hasDiff && Math.abs(diff) > 1e-5) {
          const isPct = sr.key.endsWith('Chance');
          const diffStr = isPct ? `${diff > 0 ? '+' : ''}${(diff * 100).toFixed(1)}%` : `${diff > 0 ? '+' : ''}${fmt(diff, 1)}`;
          const inv = sr.key === 'dodgeChance' || sr.key === 'parryChance';
          const good = inv ? diff < 0 : diff > 0;
          diffHtml = `<span class="fs-tt-diff ${good ? 'up' : 'down'}">${diffStr}</span>`;
        }
        return `<div class="fs-tt-row"><span><i style="background:${sr.color}"></i>${esc(sr.label)}</span><b>${esc(draftStr)}</b>${diffHtml}</div>`;
      }).join('');
      tooltip.innerHTML = `<div class="fs-tt-title">${esc(meta.xLabelFmt(pt.x))}</div>${rowsHtml}`;
      tooltip.hidden = false;
      const pctX = (pt.px / meta.width) * 100;
      const onRight = pctX > 56;
      tooltip.classList.toggle('is-left', onRight);
      tooltip.style.left = onRight ? 'auto' : `${clamp(pctX + 2.5, 4, 58).toFixed(1)}%`;
      tooltip.style.right = onRight ? `${clamp(100 - pctX + 2.5, 4, 58).toFixed(1)}%` : 'auto';
      tooltip.classList.toggle('is-secondary', curveId !== activeCurveId);
    }
  }

  function bindCurveHover(scope = root) {
    scope.querySelectorAll('[data-curve-svg]').forEach(svg => {
      const curveId = svg.dataset.curveSvg;
      svg.addEventListener('mousemove', event => {
        const meta = curveMetaMap.get(curveId);
        if (!meta || !meta.points.length) return;
        const rect = svg.getBoundingClientRect();
        if (!rect.width) return;
        const svgX = ((event.clientX - rect.left) / rect.width) * meta.width;
        let bestIdx = 0, bestDist = Infinity;
        for (let i = 0; i < meta.points.length; i++) {
          const dist = Math.abs(meta.points[i].px - svgX);
          if (dist < bestDist) { bestDist = dist; bestIdx = i; }
        }
        updateSyncedCurveHover(bestIdx, curveId);
      });
      svg.addEventListener('mouseleave', () => updateSyncedCurveHover(null, curveId));
    });
  }

  function bindQuickParamsPanel(panel) {
    if (!panel) return;
    panel.querySelectorAll('[data-sandbox-param-tab]').forEach(btn => btn.addEventListener('click', () => {
      sandboxParamTab = btn.dataset.sandboxParamTab;
      const curPanel = root.querySelector('.fs-quick-params');
      if (!curPanel) return render();
      const wrapper = document.createElement('div');
      wrapper.innerHTML = buildQuickParamsMarkup();
      const nextPanel = wrapper.firstElementChild;
      curPanel.replaceWith(nextPanel);
      bindQuickParamsPanel(nextPanel);
    }));
    panel.querySelectorAll('[data-formula-slider]').forEach(slider => {
      const key = slider.dataset.formulaSlider;
      slider.addEventListener('input', () => {
        const val = Number(slider.value);
        if (!Number.isFinite(val)) return;
        draftParams[key] = val;
        refreshSandboxDynamic(key, true);
      });
    });
    panel.querySelectorAll('[data-formula-param]').forEach(input => {
      const commit = (keepFocus = false) => {
        const key = input.dataset.formulaParam;
        const val = Number(input.value);
        if (!Number.isFinite(val)) return;
        draftParams[key] = val;
        refreshSandboxDynamic(key, false);
        if (keepFocus) input.focus({ preventScroll: true });
      };
      input.addEventListener('change', () => commit(false));
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
          event.preventDefault();
          commit(true);
        }
      });
    });
    panel.querySelectorAll('[data-param-card]').forEach(card => {
      const key = card.dataset.paramCard;
      card.addEventListener('mouseenter', () => setLinkedParamHover(key, true));
      card.addEventListener('mouseleave', () => setLinkedParamHover(key, false));
    });
    bindSandboxDynamic(panel);
  }

  function bindSandboxDynamic(scope = root) {
    scope.querySelectorAll('[data-jump-param]').forEach(btn => {
      const key = btn.dataset.jumpParam;
      btn.addEventListener('click', () => jumpToParam(key));
      btn.addEventListener('mouseenter', () => setLinkedParamHover(key, true));
      btn.addEventListener('mouseleave', () => setLinkedParamHover(key, false));
    });
    scope.querySelectorAll('[data-undo-param]').forEach(btn => btn.addEventListener('click', () => {
      const key = btn.dataset.undoParam;
      draftParams[key] = num(savedParams[key], DEFAULT_PARAMS[key]);
      if (viewMode === 'sandbox') refreshSandboxDynamic(key);
      else render();
    }));
    scope.querySelectorAll('[data-formula-action="save"]').forEach(btn => btn.addEventListener('click', () => {
      confirmingReset = false;
      sandboxDirtyListOpen = false;
      saveDraft();
      render();
    }));
    scope.querySelectorAll('[data-formula-action="discard"]').forEach(btn => btn.addEventListener('click', () => {
      confirmingReset = false;
      sandboxDirtyListOpen = false;
      draftParams = {...savedParams};
      render();
    }));
    scope.querySelectorAll('[data-formula-action="toggle-dirty-list"]').forEach(btn => btn.addEventListener('click', () => {
      sandboxDirtyListOpen = !sandboxDirtyListOpen;
      if (viewMode === 'sandbox') {
        const ctx = getSandboxContext();
        const stickySlot = root.querySelector('[data-sandbox-region="sticky"]');
        if (ctx && stickySlot) {
          const savedEval = evaluateMatchup(ctx, savedParams);
          const draftEval = evaluateMatchup(ctx, draftParams);
          if (savedEval && draftEval) {
            stickySlot.innerHTML = buildStickyHudMarkup(savedEval, draftEval);
            bindSandboxDynamic(stickySlot);
            return;
          }
        }
      }
      const draftSlot = root.querySelector('[data-sandbox-region="draft-bar"]');
      if (draftSlot) {
        draftSlot.innerHTML = viewMode === 'docs' ? buildDirtyDraftBannerMarkup() : '';
        bindSandboxDynamic(draftSlot);
      } else {
        render();
      }
    }));
    scope.querySelectorAll('[data-sandbox-axis]').forEach(btn => btn.addEventListener('click', () => {
      sandboxCurveAxis = btn.dataset.sandboxAxis;
      const ctx = getSandboxContext();
      const draftEval = ctx ? evaluateMatchup(ctx, draftParams) : null;
      const curvesSlot = root.querySelector('[data-sandbox-region="curves"]');
      if (ctx && draftEval && curvesSlot) {
        curvesSlot.innerHTML = buildCurvesSectionMarkup(ctx, draftEval);
        bindSandboxDynamic(curvesSlot);
      } else {
        render();
      }
    }));
    bindCurveHover(scope);
  }

  function syncParamCardUi(key, skipSlider = false) {
    const meta = PARAM_META_MAP.get(key);
    const card = root.querySelector(`[data-param-card="${key}"]`);
    if (card && meta) {
      const cur = num(draftParams[key], DEFAULT_PARAMS[key]);
      const sav = num(savedParams[key], DEFAULT_PARAMS[key]);
      const changed = Math.abs(cur - sav) > 1e-9;
      card.classList.toggle('is-dirty', changed);
      const numInput = card.querySelector(`[data-formula-param="${key}"]`);
      if (numInput && document.activeElement !== numInput) numInput.value = String(cur);
      const slider = card.querySelector(`[data-formula-slider="${key}"]`);
      if (slider && !skipSlider) {
        if (cur < Number(slider.min)) slider.min = String(cur);
        if (cur > Number(slider.max)) slider.max = String(cur);
        slider.value = String(cur);
      }
      const unitEl = card.querySelector(`[data-param-unit="${key}"]`);
      if (unitEl) unitEl.textContent = formatParamUnitBadge(meta, cur);
      const origEl = card.querySelector(`[data-param-orig="${key}"]`);
      if (origEl) origEl.textContent = changed ? `原 ${fmt(sav,4)}` : '';
      const undoBtn = card.querySelector(`[data-undo-param="${key}"]`);
      if (undoBtn) undoBtn.hidden = !changed;
    }
    // Sync dirty dots on left param group tabs
    const dirtySet = new Set(dirtyParamKeys());
    root.querySelectorAll('[data-sandbox-param-tab]').forEach(tabBtn => {
      const g = SANDBOX_PARAM_GROUPS.find(item => item.id === tabBtn.dataset.sandboxParamTab);
      if (!g) return;
      const groupDirty = g.items.some(it => dirtySet.has(it.key));
      tabBtn.classList.toggle('has-dirty', groupDirty);
      const dot = tabBtn.querySelector('i');
      if (groupDirty && !dot) tabBtn.append(document.createElement('i'));
      else if (!groupDirty && dot) dot.remove();
    });
  }

  function refreshSandboxDynamic(changedKey = '', skipSlider = false) {
    const ctx = getSandboxContext();
    if (!ctx) return render();
    const savedEval = evaluateMatchup(ctx, savedParams);
    const draftEval = evaluateMatchup(ctx, draftParams);
    if (!savedEval || !draftEval) return render();

    if (changedKey) syncParamCardUi(changedKey, skipSlider);

    const draftSlot = root.querySelector('[data-sandbox-region="draft-bar"]');
    if (draftSlot) {
      draftSlot.innerHTML = viewMode === 'docs' ? buildDirtyDraftBannerMarkup() : '';
      bindSandboxDynamic(draftSlot);
    }
    const stickySlot = root.querySelector('[data-sandbox-region="sticky"]');
    if (stickySlot) {
      stickySlot.innerHTML = buildStickyHudMarkup(savedEval, draftEval);
      bindSandboxDynamic(stickySlot);
    }
    const metricsSlot = root.querySelector('[data-sandbox-region="metrics"]');
    if (metricsSlot) {
      metricsSlot.innerHTML = buildMetricsMarkup(savedEval, draftEval);
    }
    const eqSlot = root.querySelector('[data-sandbox-region="equations"]');
    if (eqSlot) {
      eqSlot.innerHTML = buildEquationCardsMarkup(draftEval);
      bindSandboxDynamic(eqSlot);
    }
    const curvesSlot = root.querySelector('[data-sandbox-region="curves"]');
    if (curvesSlot) {
      curvesSlot.innerHTML = buildCurvesSectionMarkup(ctx, draftEval);
      bindSandboxDynamic(curvesSlot);
    }
  }

  function render(options = {}) {
    const scrollAncestors = getScrollAncestors().map(el => ({ el, top: el.scrollTop }));
    const preserveScroll = options.resetScroll !== true;
    const anchorSelector = options.anchorSelector || activeElementSelector();
    const anchorElBefore = anchorSelector ? root.querySelector(anchorSelector) : null;
    const anchorTopBefore = anchorElBefore ? anchorElBefore.getBoundingClientRect().top : null;
    const restoreFocus = options.focusSelector || (anchorElBefore === document.activeElement ? anchorSelector : '');

    const resetControl = confirmingReset
      ? `<div class="fs-reset-confirm"><span>恢复首轮默认草稿？</span><button type="button" class="fs-reset-yes" data-formula-action="reset-confirm">确认</button><button type="button" data-formula-action="reset-cancel">取消</button></div>`
      : `<button type="button" data-formula-action="reset">恢复首轮参数</button>`;

    root.innerHTML = `<div class="formula-shell">
      <div class="formula-head">
        <div>
          <h1>战斗公式与参数</h1>
          <p>支持查看完整公式链路，并直接代入战斗模拟中的真实角色（含穿装属性）实时试算与看灵敏度曲线；保存后会同步到战斗模拟方案。</p>
        </div>
        <div class="formula-head-actions">
          <div class="fs-mode-switch" role="tablist" aria-label="公式页视图切换">
            <button type="button" class="${viewMode==='sandbox'?'active':''}" data-formula-view="sandbox" aria-selected="${viewMode==='sandbox'}">实战代入与曲线</button>
            <button type="button" class="${viewMode==='docs'?'active':''}" data-formula-view="docs" aria-selected="${viewMode==='docs'}">公式与参数</button>
          </div>
          ${resetControl}
        </div>
      </div>
      <div data-sandbox-region="draft-bar">${viewMode === 'docs' ? buildDirtyDraftBannerMarkup() : ''}</div>
      ${viewMode === 'sandbox' ? sandboxViewMarkup() : docsViewMarkup()}
    </div>`;
    bind();

    if (preserveScroll) {
      for (const item of scrollAncestors) item.el.scrollTop = item.top;
      if (anchorSelector && anchorTopBefore !== null) {
        const anchorElAfter = root.querySelector(anchorSelector);
        if (anchorElAfter) {
          const delta = anchorElAfter.getBoundingClientRect().top - anchorTopBefore;
          if (Math.abs(delta) > 0.5) {
            const scroller = scrollAncestors.find(item => item.el.scrollHeight > item.el.clientHeight + 1)?.el;
            if (scroller) scroller.scrollTop += delta;
          }
        }
      }
    }
    if (restoreFocus) {
      const targetEl = root.querySelector(restoreFocus);
      if (targetEl && typeof targetEl.focus === 'function') {
        targetEl.focus({ preventScroll: true });
        if (options.selectFocus && typeof targetEl.select === 'function') targetEl.select();
      }
    }
  }

  function bind() {
    root.querySelectorAll('[data-formula-view]').forEach(btn => btn.addEventListener('click', () => {
      viewMode = btn.dataset.formulaView === 'sandbox' ? 'sandbox' : 'docs';
      confirmingReset = false;
      render({ resetScroll: true });
    }));
    root.querySelector('#formula-search')?.addEventListener('input', event => { search = event.target.value; render(); });
    root.querySelectorAll('[data-formula-group]').forEach(btn => btn.addEventListener('click', () => {
      groupId = btn.dataset.formulaGroup;
      nodeId = currentGroup().nodes[0].id;
      pipelineStepId = 'hit';
      pipelinePlaying = groupId === 'damage';
      search = '';
      render();
    }));
    root.querySelectorAll('[data-formula-node]').forEach(btn => btn.addEventListener('click', () => {
      nodeId = btn.dataset.formulaNode;
      if (nodeId === 'damage-order') { pipelineStepId = 'hit'; pipelinePlaying = true; }
      render();
    }));
    root.querySelectorAll('[data-formula-pipeline-step]').forEach(btn => btn.addEventListener('click', () => {
      pipelineStepId = btn.dataset.formulaPipelineStep;
      pipelinePlaying = false;
      render();
    }));
    root.querySelectorAll('[data-formula-action="toggle-pipeline"]').forEach(btn => btn.addEventListener('click', () => {
      pipelinePlaying = !pipelinePlaying;
      render();
    }));
    root.querySelectorAll('[data-growth-level]').forEach(point => {
      const selectLevel = () => { growthLevel = clamp(Number(point.dataset.growthLevel) || 1, 1, 100); render(); };
      point.addEventListener('click', selectLevel);
      point.addEventListener('keydown', event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); selectLevel(); } });
    });

    // Range sliders: 60fps in-place live update without losing drag capture
    root.querySelectorAll('[data-formula-slider]').forEach(slider => {
      const key = slider.dataset.formulaSlider;
      slider.addEventListener('input', () => {
        const val = Number(slider.value);
        if (!Number.isFinite(val)) return;
        draftParams[key] = val;
        refreshSandboxDynamic(key, true);
      });
    });

    // Number inputs
    root.querySelectorAll('[data-formula-param]').forEach(input => {
      const commit = (keepFocus = false) => {
        const key = input.dataset.formulaParam;
        const val = Number(input.value);
        if (!Number.isFinite(val)) return;
        draftParams[key] = val;
        if (viewMode === 'sandbox' && root.querySelector('[data-sandbox-region="equations"]')) {
          refreshSandboxDynamic(key, false);
          if (keepFocus) input.focus({ preventScroll: true });
        } else {
          const sel = `[data-formula-param="${key}"]`;
          render({ anchorSelector: sel, ...(keepFocus ? { focusSelector: sel } : {}) });
        }
      };
      input.addEventListener('change', () => commit(false));
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
          event.preventDefault();
          commit(true);
        }
      });
    });

    // Hover param card <-> equation golden chips bidirectional highlight
    root.querySelectorAll('[data-param-card]').forEach(card => {
      const key = card.dataset.paramCard;
      card.addEventListener('mouseenter', () => setLinkedParamHover(key, true));
      card.addEventListener('mouseleave', () => setLinkedParamHover(key, false));
    });

    // Safe two-step reset confirmation
    root.querySelectorAll('[data-formula-action="reset"]').forEach(btn => btn.addEventListener('click', () => {
      confirmingReset = true;
      render();
    }));
    root.querySelectorAll('[data-formula-action="reset-confirm"]').forEach(btn => btn.addEventListener('click', () => {
      confirmingReset = false;
      draftParams = {...DEFAULT_PARAMS};
      render();
    }));
    root.querySelectorAll('[data-formula-action="reset-cancel"]').forEach(btn => btn.addEventListener('click', () => {
      confirmingReset = false;
      render();
    }));

    // Pressure test presets (relative to base character stats)
    root.querySelectorAll('[data-sandbox-preset]').forEach(btn => btn.addEventListener('click', () => {
      const presetId = btn.dataset.sandboxPreset;
      const preset = SANDBOX_PRESSURE_PRESETS.find(p => p.id === presetId);
      const ctx = getSandboxContext();
      if (!preset || !ctx) return;
      if (sandboxActivePreset === presetId) {
        sandboxActivePreset = '';
        sandboxOverrides = {attacker:{}, target:{}};
        render();
        return;
      }
      const prevOv = sandboxOverrides;
      sandboxOverrides = {attacker:{}, target:{}};
      const baseEval = evaluateMatchup(ctx, draftParams);
      if (!baseEval) { sandboxOverrides = prevOv; return; }
      sandboxOverrides = preset.build(baseEval.baseAttackerStats, baseEval.baseTargetStats);
      sandboxActivePreset = presetId;
      render();
    }));

    root.querySelectorAll('[data-formula-action="swap-pair"]').forEach(btn => btn.addEventListener('click', () => {
      const prevA = sandboxAttackerId, prevT = sandboxTargetId;
      sandboxAttackerId = prevT;
      sandboxTargetId = prevA;
      const prevOvA = sandboxOverrides.attacker;
      sandboxOverrides.attacker = sandboxOverrides.target;
      sandboxOverrides.target = prevOvA;
      sandboxActivePreset = '';
      sandboxActionKey = 'basic';
      render();
    }));
    root.querySelectorAll('[data-formula-action="clear-overrides"]').forEach(btn => btn.addEventListener('click', () => {
      sandboxOverrides = {attacker:{}, target:{}};
      sandboxActivePreset = '';
      render();
    }));
    root.querySelector('[data-sandbox-scenario]')?.addEventListener('change', e => {
      sandboxScenarioId = e.target.value;
      sandboxAttackerId = '';
      sandboxTargetId = '';
      sandboxActionKey = 'basic';
      sandboxOverrides = {attacker:{}, target:{}};
      sandboxActivePreset = '';
      render();
    });
    root.querySelector('[data-sandbox-attacker]')?.addEventListener('change', e => {
      sandboxAttackerId = e.target.value;
      sandboxActionKey = 'basic';
      sandboxOverrides.attacker = {};
      sandboxActivePreset = '';
      render();
    });
    root.querySelector('[data-sandbox-target]')?.addEventListener('change', e => {
      sandboxTargetId = e.target.value;
      sandboxOverrides.target = {};
      sandboxActivePreset = '';
      render();
    });
    root.querySelector('[data-sandbox-action]')?.addEventListener('change', e => {
      sandboxActionKey = e.target.value;
      render();
    });
    root.querySelectorAll('[data-sandbox-param-tab]').forEach(btn => btn.addEventListener('click', () => {
      sandboxParamTab = btn.dataset.sandboxParamTab;
      const quickPanel = root.querySelector('.fs-quick-params');
      if (quickPanel) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = buildQuickParamsMarkup();
        const nextPanel = wrapper.firstElementChild;
        quickPanel.replaceWith(nextPanel);
        bindQuickParamsPanel(nextPanel);
      } else {
        render();
      }
    }));
    root.querySelector('.fs-overrides')?.addEventListener('toggle', e => {
      sandboxOverridesOpen = Boolean(e.currentTarget.open);
    });
    root.querySelectorAll('[data-sandbox-override]').forEach(input => {
      const commitOv = (keepFocus = false) => {
        const [side, key] = input.dataset.sandboxOverride.split(':');
        if (input.value === '') delete sandboxOverrides[side][key];
        else if (Number.isFinite(Number(input.value))) sandboxOverrides[side][key] = Number(input.value);
        sandboxActivePreset = '';
        const sel = `[data-sandbox-override="${side}:${key}"]`;
        render({ anchorSelector: sel, ...(keepFocus ? { focusSelector: sel } : {}) });
      };
      input.addEventListener('change', () => commitOv(false));
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter') {
          event.preventDefault();
          commitOv(true);
        }
      });
    });

    bindSandboxDynamic(root);
  }

  let formulaDirty = false;
  const isFormulaPageActive = () => {
    const page = document.getElementById('formula-simulation-page');
    return !page || page.classList.contains('active');
  };
  const renderIfActive = () => {
    if (isFormulaPageActive()) {
      formulaDirty = false;
      render();
    } else {
      formulaDirty = true;
    }
  };
  const syncExternal = () => {
    const hadDirty = dirtyParamKeys().length > 0;
    const latest = loadSavedParams();
    savedParams = {...latest};
    if (!hadDirty) draftParams = {...latest};
    renderIfActive();
  };
  window.addEventListener('mud-combat-store-changed', renderIfActive);
  window.addEventListener('mud-item-store-changed', renderIfActive);
  window.addEventListener('mud-planning-loaded', syncExternal);
  window.addEventListener('mud:planning-loaded', syncExternal);
  window.__mudOnFormulaPageActivated = () => {
    if (formulaDirty || !root.firstElementChild) {
      formulaDirty = false;
      render();
    }
  };
  document.querySelector('[data-app-page="formulas"]')?.addEventListener('click', () => {
    if (formulaDirty || !root.firstElementChild) {
      formulaDirty = false;
      requestAnimationFrame(render);
    }
  });

  if (isFormulaPageActive()) render();
  else formulaDirty = true;
})();
