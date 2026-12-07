(function (globalScope) {
  'use strict';

  const SCHEMA_VERSION = 1;

  const POLARITY_DEFS = Object.freeze([
    { id: 'buff', label: '增益', color: '#22c55e' },
    { id: 'debuff', label: '减益', color: '#ef4444' },
    { id: 'neutral', label: '中性', color: '#94a3b8' }
  ]);
  const POLARITY_MAP = Object.freeze(Object.fromEntries(POLARITY_DEFS.map(d => [d.id, d])));

  const BUFF_GROUPS = Object.freeze([
    { id: 'common', label: '通用状态' },
    { id: 'shaolin', label: '少林寺' },
    { id: 'taixuan', label: '太玄教' },
    { id: 'qinglan', label: '青岚剑宗' },
    { id: 'wanhua', label: '万花谷' },
    { id: 'tangmen', label: '唐门' },
    { id: 'daozong', label: '刀宗' },
    { id: 'dungeon', label: '副本 / Boss' },
    { id: 'other', label: '其它' }
  ]);
  const BUFF_GROUP_MAP = Object.freeze(Object.fromEntries(BUFF_GROUPS.map(d => [d.id, d])));

  const TAG_DEFS = Object.freeze([
    { id: 'attr_mod', label: '属性变化' },
    { id: 'combat_mod', label: '战斗修正' },
    { id: 'dot', label: '持续伤害' },
    { id: 'hot', label: '持续恢复' },
    { id: 'control', label: '控制' },
    { id: 'poison', label: '毒' },
    { id: 'bleed', label: '流血' },
    { id: 'internal_injury', label: '内伤' },
    { id: 'shield', label: '护盾' },
    { id: 'damage_reduction', label: '减伤' },
    { id: 'vulnerability', label: '易伤' },
    { id: 'immune', label: '免疫' },
    { id: 'mark', label: '标记' },
    { id: 'aura', label: '光环' },
    { id: 'battle_only', label: '战局限定' }
  ]);
  const TAG_MAP = Object.freeze(Object.fromEntries(TAG_DEFS.map(d => [d.id, d])));

  const DURATION_TYPES = Object.freeze([
    { id: 'timed', label: '固定时间' },
    { id: 'permanent', label: '永久持续' },
    { id: 'conditional', label: '条件持续' }
  ]);

  const FIRST_TICK_MODES = Object.freeze([
    { id: 'wait', label: '等待一个完整周期' },
    { id: 'immediate', label: '施加后立即跳动' }
  ]);

  const INSTANCE_SCOPES = Object.freeze([
    { id: 'per_source', label: '每个来源唯一' },
    { id: 'global_unique', label: '全局唯一' },
    { id: 'independent', label: '完全独立' }
  ]);

  const REAPPLY_RULES = Object.freeze([
    { id: 'stack_refresh', label: '增加层数并刷新时间' },
    { id: 'refresh', label: '仅刷新时间' },
    { id: 'extend', label: '延长持续时间' },
    { id: 'keep', label: '保持原状' },
    { id: 'replace', label: '重新生成实例' }
  ]);

  const DISPEL_RULES = Object.freeze([
    { id: 'dispellable', label: '可以驱散' },
    { id: 'undispellable', label: '不可驱散' },
    { id: 'special_only', label: '仅特殊方式解除' }
  ]);

  const DISPEL_CATEGORIES = Object.freeze([
    { id: 'normal_buff', label: '普通增益' },
    { id: 'normal_debuff', label: '普通减益' },
    { id: 'poison', label: '毒' },
    { id: 'bleed', label: '流血' },
    { id: 'internal_injury', label: '内伤' },
    { id: 'control', label: '控制' }
  ]);

  const CONTROL_KINDS = Object.freeze([
    { id: 'stun', label: '眩晕', clearsBar: true, blocksBasic: true, blocksSkill: true, blocksMove: true, keepsProtection: true, desc: '清零行动条，禁止普攻、招式与主动行为' },
    { id: 'knockdown', label: '击倒', clearsBar: true, blocksBasic: true, blocksSkill: true, blocksMove: true, keepsProtection: false, desc: '清零行动条，禁止全部行动且不提供阵线保护' },
    { id: 'silence', label: '沉默 / 封招', clearsBar: false, blocksBasic: false, blocksSkill: true, blocksMove: false, keepsProtection: true, desc: '允许普攻，禁止施放招式与强化普攻' },
    { id: 'root', label: '定身', clearsBar: false, blocksBasic: false, blocksSkill: false, blocksMove: true, keepsProtection: true, desc: '禁止位移、换位与逃跑，不影响普攻和招式' },
    { id: 'slow_attack', label: '滞攻', clearsBar: true, blocksBasic: true, blocksSkill: false, blocksMove: false, keepsProtection: true, desc: '清零行动条禁止普攻，但允许施放点击立即招式' },
    { id: 'disarm', label: '缴械', clearsBar: false, blocksBasic: false, blocksSkill: false, blocksMove: false, keepsProtection: true, desc: '强制回落空手拳脚/基础拳脚，禁用需要兵器的套路招式' }
  ]);
  const CONTROL_KIND_MAP = Object.freeze(Object.fromEntries(CONTROL_KINDS.map(d => [d.id, d])));

  const ATTR_TARGETS = Object.freeze([
    { id: 'force', label: '力道', layer: 'native' },
    { id: 'qi', label: '气劲', layer: 'native' },
    { id: 'bone', label: '根骨', layer: 'native' },
    { id: 'dex', label: '身法', layer: 'native' },
    { id: 'externalAttack', label: '外功攻击', layer: 'derived' },
    { id: 'internalAttack', label: '内功攻击', layer: 'derived' },
    { id: 'externalDefense', label: '外功防御', layer: 'derived' },
    { id: 'internalDefense', label: '内功防御', layer: 'derived' },
    { id: 'maxHp', label: '气血上限', layer: 'derived' },
    { id: 'maxMp', label: '内力上限', layer: 'derived' },
    { id: 'hit', label: '命中', layer: 'derived' },
    { id: 'dodge', label: '闪避', layer: 'derived' },
    { id: 'crit', label: '会心', layer: 'derived' },
    { id: 'antiCrit', label: '御心', layer: 'derived' },
    { id: 'parry', label: '招架', layer: 'derived' }
  ]);
  const ATTR_TARGET_MAP = Object.freeze(Object.fromEntries(ATTR_TARGETS.map(d => [d.id, d])));

  const COMBAT_MOD_TARGETS = Object.freeze([
    { id: 'attackSpeedBonus', label: '行动条速度修正', unit: 'pct' },
    { id: 'energyReturnChanceBonus', label: '普攻回内触发概率修正', unit: 'pct' },
    { id: 'energyReturnRatioBonus', label: '普攻回内恢复比例修正', unit: 'pct' },
    { id: 'threatMultiplierBonus', label: '造成仇恨倍率修正', unit: 'pct' },
    { id: 'outgoingHealingBonus', label: '造成治疗倍率修正', unit: 'pct' },
    { id: 'incomingHealingBonus', label: '受到治疗倍率修正', unit: 'pct' },
    { id: 'skillCooldownBonus', label: '指定招式冷却修正(秒)', unit: 'sec' },
    { id: 'segmentDamageBonus', label: '单次行动各段伤害倍率修正', unit: 'pct' },
    { id: 'controlDurationBonus', label: '控制持续时间修正', unit: 'pct' },
    { id: 'controlResistBonus', label: '控制抗性修正', unit: 'pct' }
  ]);
  const COMBAT_MOD_TARGET_MAP = Object.freeze(Object.fromEntries(COMBAT_MOD_TARGETS.map(d => [d.id, d])));

  const EFFECT_BLOCK_TYPES = Object.freeze([
    { id: 'attr_mod', label: '属性修正', desc: '修改四维或 11 项衍生属性（固定值 / 百分比）' },
    { id: 'combat_mod', label: '战斗修正', desc: '修改攻速、回内、仇恨、治疗、控制时长/抗性等规则参数' },
    { id: 'dot', label: '周期伤害 (DoT)', desc: '按周期间隔造成持续伤害（锁施加时来源快照与阵线保护）' },
    { id: 'hot', label: '周期恢复 (HoT)', desc: '按周期间隔恢复气血或内力（普通回血不作用于倒地者）' },
    { id: 'shield', label: '护盾吸收', desc: '提供可消耗的伤害吸收护盾（全护盾总量 ≤ 气血上限 200%）' },
    { id: 'damage_mod', label: '增伤 / 减伤 / 易伤', desc: '在伤害结算固定阶段调整造成或承受的伤害比例' },
    { id: 'control', label: '控制 / 行为限制', desc: '眩晕、击倒、沉默、定身、滞攻、缴械（支持重复+50%/2×上限）' },
    { id: 'immune', label: '状态 / 伤害免疫', desc: '阻止指定控制、标签状态或伤害类型生效' },
    { id: 'mark', label: '印记 / 叠加标记', desc: '供刀意、剑意、引毒等武学招式读取或消耗' }
  ]);

  function num(v, fb = 0) {
    const n = Number(v);
    return Number.isFinite(n) ? n : fb;
  }

  function clamp(v, lo, hi) {
    return Math.min(hi, Math.max(lo, num(v, lo)));
  }

  function str(v, fb = '') {
    return typeof v === 'string' ? v.trim() : fb;
  }

  function clone(v) {
    return JSON.parse(JSON.stringify(v));
  }

  function createDefaultEffectBlock(type = 'attr_mod') {
    switch (type) {
      case 'attr_mod':
        return {
          type: 'attr_mod',
          target: 'externalAttack',
          mode: 'percent',
          value: 0.1,
          scaleWithStacks: true
        };
      case 'combat_mod':
        return {
          type: 'combat_mod',
          target: 'attackSpeedBonus',
          value: 0.1,
          targetSkillId: '',
          scaleWithStacks: true
        };
      case 'dot':
        return {
          type: 'dot',
          damageType: 'poison',
          baseValue: 20,
          attackRatio: 0.25,
          attackSource: 'internal',
          perLevel: 0.15,
          canCrit: true,
          ignoreProtection: false,
          pierceShield: false,
          scaleWithStacks: true
        };
      case 'hot':
        return {
          type: 'hot',
          resource: 'hp',
          baseValue: 30,
          attackRatio: 0.2,
          perLevel: 0.15,
          percentMax: 0,
          canCrit: false,
          scaleWithStacks: true
        };
      case 'shield':
        return {
          type: 'shield',
          baseValue: 120,
          attackRatio: 0.5,
          percentMaxHp: 0.12,
          perLevel: 0.4,
          priority: 10,
          absorbTypes: 'all',
          shieldReapply: 'independent'
        };
      case 'damage_mod':
        return {
          type: 'damage_mod',
          mode: 'incoming_damage',
          value: -0.15,
          scaleWithStacks: true
        };
      case 'control':
        return {
          type: 'control',
          controlKind: 'stun',
          controlGroup: 'stun'
        };
      case 'immune':
        return {
          type: 'immune',
          immuneTarget: 'control',
          controlKinds: []
        };
      case 'mark':
      default:
        return {
          type: 'mark',
          markKey: 'intent',
          note: '供武学招式读取或消耗的印记'
        };
    }
  }

  function normalizeEffectBlock(raw) {
    const type = EFFECT_BLOCK_TYPES.some(t => t.id === raw?.type) ? raw.type : 'attr_mod';
    const def = createDefaultEffectBlock(type);
    const out = { ...def, ...(raw && typeof raw === 'object' ? raw : {}), type };
    if (type === 'attr_mod') {
      out.target = ATTR_TARGET_MAP[out.target] ? out.target : 'externalAttack';
      out.mode = out.mode === 'flat' ? 'flat' : 'percent';
      out.value = num(out.value, 0);
      out.scaleWithStacks = out.scaleWithStacks !== false;
    } else if (type === 'combat_mod') {
      out.target = COMBAT_MOD_TARGET_MAP[out.target] ? out.target : 'attackSpeedBonus';
      out.value = num(out.value, 0);
      out.targetSkillId = str(out.targetSkillId, '');
      out.scaleWithStacks = out.scaleWithStacks !== false;
    } else if (type === 'dot') {
      out.damageType = ['external', 'internal', 'poison', 'bleed', 'true'].includes(out.damageType) ? out.damageType : 'poison';
      out.baseValue = Math.max(0, num(out.baseValue, 0));
      out.attackRatio = Math.max(0, num(out.attackRatio, 0));
      out.attackSource = ['external', 'internal', 'max'].includes(out.attackSource) ? out.attackSource : 'internal';
      out.perLevel = Math.max(0, num(out.perLevel, 0));
      out.canCrit = out.canCrit !== false;
      out.ignoreProtection = Boolean(out.ignoreProtection);
      out.pierceShield = Boolean(out.pierceShield);
      out.scaleWithStacks = out.scaleWithStacks !== false;
    } else if (type === 'hot') {
      out.resource = out.resource === 'mp' ? 'mp' : 'hp';
      out.baseValue = Math.max(0, num(out.baseValue, 0));
      out.attackRatio = Math.max(0, num(out.attackRatio, 0));
      out.perLevel = Math.max(0, num(out.perLevel, 0));
      out.percentMax = clamp(out.percentMax, 0, 1);
      out.canCrit = Boolean(out.canCrit);
      out.scaleWithStacks = out.scaleWithStacks !== false;
    } else if (type === 'shield') {
      out.baseValue = Math.max(0, num(out.baseValue, 0));
      out.attackRatio = Math.max(0, num(out.attackRatio, 0));
      out.percentMaxHp = clamp(out.percentMaxHp, 0, 2);
      out.perLevel = Math.max(0, num(out.perLevel, 0));
      out.priority = Math.round(num(out.priority, 10));
      out.absorbTypes = ['all', 'external', 'internal'].includes(out.absorbTypes) ? out.absorbTypes : 'all';
      out.shieldReapply = ['independent', 'refresh', 'add', 'replace', 'keep_higher'].includes(out.shieldReapply) ? out.shieldReapply : 'independent';
    } else if (type === 'damage_mod') {
      out.mode = out.mode === 'outgoing_damage' ? 'outgoing_damage' : 'incoming_damage';
      out.value = clamp(out.value, -0.9, 5);
      out.scaleWithStacks = out.scaleWithStacks !== false;
    } else if (type === 'control') {
      out.controlKind = CONTROL_KIND_MAP[out.controlKind] ? out.controlKind : 'stun';
      out.controlGroup = str(out.controlGroup, out.controlKind) || out.controlKind;
    } else if (type === 'immune') {
      out.immuneTarget = ['control', 'poison', 'bleed', 'debuff', 'external', 'internal', 'all'].includes(out.immuneTarget) ? out.immuneTarget : 'control';
      out.controlKinds = Array.isArray(out.controlKinds)
        ? out.controlKinds.filter(k => Boolean(CONTROL_KIND_MAP[k]))
        : [];
    } else if (type === 'mark') {
      out.markKey = str(out.markKey, 'mark');
      out.note = str(out.note, '');
    }
    return out;
  }

  function createDefaultBuffDef(overrides = {}) {
    const id = str(overrides.id, '') || `status_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const polarity = POLARITY_MAP[overrides.polarity] ? overrides.polarity : 'buff';
    const base = {
      id,
      name: str(overrides.name, '新状态'),
      group: str(overrides.group, '') || 'common',
      description: str(overrides.description, ''),
      polarity,
      tags: Array.isArray(overrides.tags) ? [...new Set(overrides.tags.filter(t => Boolean(TAG_MAP[t])))] : [],
      durationType: DURATION_TYPES.some(d => d.id === overrides.durationType) ? overrides.durationType : 'timed',
      duration: Math.max(0, num(overrides.duration, 10)),
      maxDuration: Math.max(0, num(overrides.maxDuration, 0)),
      periodic: Boolean(overrides.periodic),
      tickInterval: Math.max(0.5, num(overrides.tickInterval, 3)),
      firstTickMode: overrides.firstTickMode === 'immediate' ? 'immediate' : 'wait',
      endCondition: str(overrides.endCondition, ''),
      instanceScope: INSTANCE_SCOPES.some(s => s.id === overrides.instanceScope) ? overrides.instanceScope : 'per_source',
      mutexGroup: str(overrides.mutexGroup, ''),
      maxStacks: Math.max(1, Math.round(num(overrides.maxStacks, 1))),
      stacksPerApply: Math.max(1, Math.round(num(overrides.stacksPerApply, 1))),
      reapplyRule: REAPPLY_RULES.some(r => r.id === overrides.reapplyRule) ? overrides.reapplyRule : 'stack_refresh',
      resetTickOnRefresh: Boolean(overrides.resetTickOnRefresh),
      strength: num(overrides.strength, 1),
      dispelRule: DISPEL_RULES.some(r => r.id === overrides.dispelRule) ? overrides.dispelRule : 'dispellable',
      dispelCategory: DISPEL_CATEGORIES.some(c => c.id === overrides.dispelCategory)
        ? overrides.dispelCategory
        : (polarity === 'debuff' ? 'normal_debuff' : 'normal_buff'),
      dispelDifficulty: Math.max(0, Math.round(num(overrides.dispelDifficulty, 0))),
      dispelUnit: overrides.dispelUnit === 'stacks' ? 'stacks' : 'instance',
      dispelPriority: Math.round(num(overrides.dispelPriority, 0)),
      visible: overrides.visible !== false,
      mergeSameName: overrides.mergeSameName !== false,
      displayPriority: Math.round(num(overrides.displayPriority, 10)),
      iconId: str(overrides.iconId, ''),
      badgeText: str(overrides.badgeText, ''),
      color: str(overrides.color, POLARITY_MAP[polarity].color),
      applyText: str(overrides.applyText, ''),
      expireText: str(overrides.expireText, ''),
      dispelText: str(overrides.dispelText, ''),
      effects: Array.isArray(overrides.effects) && overrides.effects.length
        ? overrides.effects.map(normalizeEffectBlock)
        : [createDefaultEffectBlock(polarity === 'debuff' ? 'dot' : 'attr_mod')]
    };
    return base;
  }

  function normalizeBuffDef(raw) {
    return createDefaultBuffDef(raw && typeof raw === 'object' ? raw : {});
  }

  function isPureControlBuff(buffDef) {
    const effects = Array.isArray(buffDef?.effects) ? buffDef.effects : [];
    const hasControl = effects.some(e => e.type === 'control');
    const hasNumerical = effects.some(e => ['attr_mod', 'combat_mod', 'dot', 'hot', 'shield', 'damage_mod'].includes(e.type));
    return hasControl && !hasNumerical;
  }

  /**
   * 叛门 75% 单次衰减原则（docs/03 §9.4 & docs/12 §6）：
   * - 周期伤害/恢复、属性增减、战斗修正、护盾、增减伤：仅对数值强度应用门派倍率（概率与持续时间保持 100%）。
   * - 纯控制状态（无数值强度）：仅对有效持续时间应用门派倍率（触发概率保持 100%）。
   */
  function resolveStatusApplicationScaling(buffDef, options = {}) {
    const sectMultiplier = clamp(options.sectMultiplier ?? 1, 0.1, 2);
    const baseChance = clamp(options.chance ?? 1, 0, 1);
    const baseDuration = Math.max(0, num(options.durationOverride > 0 ? options.durationOverride : buffDef?.duration, 0));
    const pureControl = isPureControlBuff(buffDef);
    if (sectMultiplier === 1) {
      return {
        pureControl,
        chance: baseChance,
        duration: baseDuration,
        strengthMultiplier: 1,
        decayTarget: 'none'
      };
    }
    if (pureControl) {
      return {
        pureControl: true,
        chance: baseChance,
        duration: Number((baseDuration * sectMultiplier).toFixed(3)),
        strengthMultiplier: 1,
        decayTarget: 'duration'
      };
    }
    return {
      pureControl: false,
      chance: baseChance,
      duration: baseDuration,
      strengthMultiplier: sectMultiplier,
      decayTarget: 'strength'
    };
  }

  function createStarterBuffDefs() {
    return [
      normalizeBuffDef({
        id: 'status_stun',
        name: '眩晕',
        description: '头晕目眩，清零行动条并无法施展普攻、招式与主动行为。',
        polarity: 'debuff',
        tags: ['control'],
        durationType: 'timed',
        duration: 2,
        instanceScope: 'global_unique',
        maxStacks: 1,
        reapplyRule: 'extend',
        dispelRule: 'dispellable',
        dispelCategory: 'control',
        displayPriority: 95,
        badgeText: '晕',
        color: '#f59e0b',
        applyText: '{target}身形一滞，陷入【眩晕】！',
        effects: [{ type: 'control', controlKind: 'stun', controlGroup: 'stun' }]
      }),
      normalizeBuffDef({
        id: 'status_silence',
        name: '封招',
        description: '经脉受阻，允许普通攻击但禁止施放招式与强化普攻。',
        polarity: 'debuff',
        tags: ['control'],
        durationType: 'timed',
        duration: 3,
        instanceScope: 'global_unique',
        maxStacks: 1,
        reapplyRule: 'extend',
        dispelRule: 'dispellable',
        dispelCategory: 'control',
        displayPriority: 90,
        badgeText: '封',
        color: '#a855f7',
        applyText: '{target}气机受阻，陷入【封招】！',
        effects: [{ type: 'control', controlKind: 'silence', controlGroup: 'silence' }]
      }),
      normalizeBuffDef({
        id: 'status_disarm',
        name: '缴械',
        description: '兵器脱手，强制回落空手拳脚与基础拳脚，禁用需要兵器的套路招式。',
        polarity: 'debuff',
        tags: ['control'],
        durationType: 'timed',
        duration: 4,
        instanceScope: 'global_unique',
        maxStacks: 1,
        reapplyRule: 'extend',
        dispelRule: 'dispellable',
        dispelCategory: 'control',
        displayPriority: 88,
        badgeText: '械',
        color: '#fb923c',
        applyText: '{target}兵刃受制，陷入【缴械】！',
        effects: [{ type: 'control', controlKind: 'disarm', controlGroup: 'disarm' }]
      }),
      normalizeBuffDef({
        id: 'status_poison',
        name: '剧毒',
        description: '每 3 秒受到持续毒伤，最多叠加 5 层，可被解毒类招式驱散。',
        polarity: 'debuff',
        tags: ['poison', 'dot'],
        durationType: 'timed',
        duration: 12,
        periodic: true,
        tickInterval: 3,
        firstTickMode: 'wait',
        instanceScope: 'per_source',
        maxStacks: 5,
        stacksPerApply: 1,
        reapplyRule: 'stack_refresh',
        dispelRule: 'dispellable',
        dispelCategory: 'poison',
        displayPriority: 75,
        badgeText: '毒',
        color: '#84cc16',
        applyText: '{target}身中【剧毒】！',
        effects: [{
          type: 'dot',
          damageType: 'poison',
          baseValue: 24,
          attackRatio: 0.25,
          attackSource: 'internal',
          perLevel: 0.2,
          canCrit: true,
          ignoreProtection: false,
          pierceShield: false,
          scaleWithStacks: true
        }]
      }),
      normalizeBuffDef({
        id: 'status_bleed',
        name: '流血',
        description: '外伤难止，每 3 秒流血掉血，最多叠加 3 层。',
        polarity: 'debuff',
        tags: ['bleed', 'dot'],
        durationType: 'timed',
        duration: 9,
        periodic: true,
        tickInterval: 3,
        firstTickMode: 'wait',
        instanceScope: 'per_source',
        maxStacks: 3,
        stacksPerApply: 1,
        reapplyRule: 'stack_refresh',
        dispelRule: 'dispellable',
        dispelCategory: 'bleed',
        displayPriority: 72,
        badgeText: '血',
        color: '#ef4444',
        applyText: '{target}创口崩裂，持续【流血】！',
        effects: [{
          type: 'dot',
          damageType: 'bleed',
          baseValue: 22,
          attackRatio: 0.28,
          attackSource: 'external',
          perLevel: 0.18,
          canCrit: true,
          ignoreProtection: false,
          pierceShield: false,
          scaleWithStacks: true
        }]
      }),
      normalizeBuffDef({
        id: 'status_rejuv',
        name: '回春',
        description: '生机绵长，每 3 秒持续恢复气血，最多叠加 3 层。',
        polarity: 'buff',
        tags: ['hot'],
        durationType: 'timed',
        duration: 12,
        periodic: true,
        tickInterval: 3,
        firstTickMode: 'wait',
        instanceScope: 'per_source',
        maxStacks: 3,
        stacksPerApply: 1,
        reapplyRule: 'stack_refresh',
        dispelRule: 'dispellable',
        dispelCategory: 'normal_buff',
        displayPriority: 65,
        badgeText: '春',
        color: '#34d399',
        applyText: '{target}沐浴【回春】生机！',
        effects: [{
          type: 'hot',
          resource: 'hp',
          baseValue: 35,
          attackRatio: 0.28,
          perLevel: 0.25,
          percentMax: 0.02,
          canCrit: false,
          scaleWithStacks: true
        }]
      }),
      normalizeBuffDef({
        id: 'status_guard_shield',
        name: '护体真气',
        description: '凝聚真气护盾吸收伤害，并附带 10% 承伤减免。',
        polarity: 'buff',
        tags: ['shield', 'damage_reduction'],
        durationType: 'timed',
        duration: 10,
        instanceScope: 'independent',
        maxStacks: 1,
        reapplyRule: 'replace',
        dispelRule: 'dispellable',
        dispelCategory: 'normal_buff',
        displayPriority: 80,
        badgeText: '盾',
        color: '#38bdf8',
        applyText: '{target}周身泛起【护体真气】！',
        effects: [
          { type: 'shield', baseValue: 120, attackRatio: 0.6, percentMaxHp: 0.12, perLevel: 0.5, priority: 10, absorbTypes: 'all', shieldReapply: 'independent' },
          { type: 'damage_mod', mode: 'incoming_damage', value: -0.1, scaleWithStacks: false }
        ]
      }),
      normalizeBuffDef({
        id: 'status_blade_intent',
        name: '刀意',
        description: '战意渐炽，每层提升 4% 外功攻击，最多 5 层，可供高阶招式消耗爆发。',
        polarity: 'buff',
        tags: ['mark', 'attr_mod'],
        durationType: 'timed',
        duration: 15,
        instanceScope: 'per_source',
        maxStacks: 5,
        stacksPerApply: 1,
        reapplyRule: 'stack_refresh',
        dispelRule: 'undispellable',
        dispelCategory: 'normal_buff',
        displayPriority: 70,
        badgeText: '意',
        color: '#fbbf24',
        applyText: '{target}蓄起一层【刀意】！',
        effects: [
          { type: 'attr_mod', target: 'externalAttack', mode: 'percent', value: 0.04, scaleWithStacks: true },
          { type: 'mark', markKey: 'blade_intent', note: '供消耗印记类招式读取与增伤' }
        ]
      })
    ];
  }

  function createDefaultBuffSystem() {
    const buffs = createStarterBuffDefs();
    return {
      schemaVersion: SCHEMA_VERSION,
      buffs,
      activeBuffId: buffs[0]?.id || ''
    };
  }

  function normalizeBuffSystem(raw) {
    if (!raw || typeof raw !== 'object' || !Array.isArray(raw.buffs)) {
      return createDefaultBuffSystem();
    }
    const seen = new Set();
    const buffs = [];
    for (const item of raw.buffs) {
      const norm = normalizeBuffDef(item);
      if (seen.has(norm.id)) continue;
      seen.add(norm.id);
      buffs.push(norm);
    }
    const activeBuffId = buffs.some(b => b.id === raw.activeBuffId) ? raw.activeBuffId : (buffs[0]?.id || '');
    return {
      schemaVersion: SCHEMA_VERSION,
      buffs,
      activeBuffId
    };
  }

  function validateBuffSystem(system) {
    const issues = [];
    const norm = normalizeBuffSystem(system);
    const ids = new Set();
    for (const b of norm.buffs) {
      if (!b.id) issues.push({ level: 'error', buffId: b.id, message: '状态缺少唯一 ID' });
      if (ids.has(b.id)) issues.push({ level: 'error', buffId: b.id, message: `状态 ID 重复：${b.id}` });
      ids.add(b.id);
      if (!b.name) issues.push({ level: 'warning', buffId: b.id, message: `状态 ${b.id} 名称为空` });
      if (b.durationType === 'timed' && b.duration <= 0) {
        issues.push({ level: 'error', buffId: b.id, message: `固定时间状态「${b.name}」基础持续时间必须大于 0` });
      }
      if (b.periodic && b.tickInterval <= 0) {
        issues.push({ level: 'error', buffId: b.id, message: `周期状态「${b.name}」周期间隔必须大于 0` });
      }
      const hasTickEffect = b.effects.some(e => e.type === 'dot' || e.type === 'hot');
      if (hasTickEffect && !b.periodic) {
        issues.push({ level: 'warning', buffId: b.id, message: `状态「${b.name}」包含 DoT/HoT 效果块，但未开启「周期触发」` });
      }
      if (!b.effects.length) {
        issues.push({ level: 'warning', buffId: b.id, message: `状态「${b.name}」没有任何效果块` });
      }
      if (b.effects.some(e => e.type === 'control') && b.maxStacks > 1) {
        issues.push({ level: 'warning', buffId: b.id, message: `控制状态「${b.name}」建议最大层数为 1（控制走重复延长时间，不线性叠层）` });
      }
    }
    return issues;
  }

  function summarizeEffectBlock(block, stacks = 1, sectMultiplier = 1) {
    const s = block.scaleWithStacks === false ? 1 : Math.max(1, stacks);
    const m = sectMultiplier;
    switch (block.type) {
      case 'attr_mod': {
        const label = ATTR_TARGET_MAP[block.target]?.label || block.target;
        const val = num(block.value, 0) * s * m;
        const sign = val >= 0 ? '+' : '';
        return block.mode === 'percent'
          ? `${label} ${sign}${(val * 100).toFixed(1)}%`
          : `${label} ${sign}${Math.round(val)}`;
      }
      case 'combat_mod': {
        const meta = COMBAT_MOD_TARGET_MAP[block.target];
        const label = meta?.label || block.target;
        const val = num(block.value, 0) * s * m;
        const sign = val >= 0 ? '+' : '';
        return meta?.unit === 'sec'
          ? `${label} ${sign}${val.toFixed(2)}s`
          : `${label} ${sign}${(val * 100).toFixed(1)}%`;
      }
      case 'dot': {
        const base = Math.round(num(block.baseValue, 0) * s * m);
        const ratio = (num(block.attackRatio, 0) * s * m * 100).toFixed(0);
        return `每跳 ${block.damageType} 伤 ${base} + ${ratio}%攻击`;
      }
      case 'hot': {
        const base = Math.round(num(block.baseValue, 0) * s * m);
        const ratio = (num(block.attackRatio, 0) * s * m * 100).toFixed(0);
        const pctMax = (num(block.percentMax, 0) * s * m * 100).toFixed(1);
        return `每跳回${block.resource === 'mp' ? '内' : '血'} ${base}${Number(ratio) > 0 ? `+${ratio}%内攻` : ''}${Number(pctMax) > 0 ? `+${pctMax}%上限` : ''}`;
      }
      case 'shield': {
        const base = Math.round(num(block.baseValue, 0) * m);
        const pctHp = (num(block.percentMaxHp, 0) * m * 100).toFixed(1);
        return `护盾 ${base}${Number(pctHp) > 0 ? `+${pctHp}%气血上限` : ''}`;
      }
      case 'damage_mod': {
        const val = num(block.value, 0) * s * m;
        const pctStr = `${val >= 0 ? '+' : ''}${(val * 100).toFixed(1)}%`;
        return block.mode === 'outgoing_damage' ? `造成伤害 ${pctStr}` : `承受伤害 ${pctStr}`;
      }
      case 'control':
        return `控制：${CONTROL_KIND_MAP[block.controlKind]?.label || block.controlKind}`;
      case 'immune':
        return `免疫：${block.immuneTarget}`;
      case 'mark':
        return `印记 [${block.markKey || 'mark'}]`;
      default:
        return block.type;
    }
  }

  const api = {
    SCHEMA_VERSION,
    POLARITY_DEFS,
    POLARITY_MAP,
    BUFF_GROUPS,
    BUFF_GROUP_MAP,
    TAG_DEFS,
    TAG_MAP,
    DURATION_TYPES,
    FIRST_TICK_MODES,
    INSTANCE_SCOPES,
    REAPPLY_RULES,
    DISPEL_RULES,
    DISPEL_CATEGORIES,
    CONTROL_KINDS,
    CONTROL_KIND_MAP,
    ATTR_TARGETS,
    ATTR_TARGET_MAP,
    COMBAT_MOD_TARGETS,
    COMBAT_MOD_TARGET_MAP,
    EFFECT_BLOCK_TYPES,
    createDefaultEffectBlock,
    normalizeEffectBlock,
    createDefaultBuffDef,
    normalizeBuffDef,
    createStarterBuffDefs,
    createDefaultBuffSystem,
    normalizeBuffSystem,
    validateBuffSystem,
    isPureControlBuff,
    resolveStatusApplicationScaling,
    summarizeEffectBlock,
    clone
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (globalScope) {
    globalScope.MudBuffCore = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
