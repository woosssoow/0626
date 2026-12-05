'use strict';

/*
 * Reproducible 1v1 Monte Carlo validation for the combat formula.
 *
 * This intentionally uses the production simulator entry point instead of
 * reimplementing the formula here.  Each matchup runs 1,000 independent
 * seeded battles; the report therefore contains 15,000 battles in total.
 */

const fs = require('node:fs');
const path = require('node:path');
const {
  DEFAULT_FORMULA,
  WEAPON_LIBRARY,
  normalizeScenario,
  simulateScenario
} = require('../assets/combat-engine.js');

const SAMPLE_PER_MATCHUP = 1000;
const REPORT_DATE = '2026-09-27';
const OUTPUT_DIR = path.join(__dirname, 'output');

const weaponById = new Map(WEAPON_LIBRARY.map(weapon => [weapon.id, weapon]));

function weapon(id) {
  const preset = weaponById.get(id);
  if (!preset) throw new Error(`未知武器预设：${id}`);
  return {...preset};
}

function unit(id, team, overrides = {}) {
  const weaponPreset = weapon(overrides.weaponId || 'sword_pine');
  const {weaponId, ...rest} = overrides;
  return {
    id,
    name: id,
    team,
    type: team === 'ally' ? 'player' : 'npc',
    isSelf: team === 'ally',
    position: 'front_center',
    level: 10,
    maxHp: 600,
    maxMp: 200,
    externalAttack: 100,
    internalAttack: 50,
    externalDefense: 70,
    internalDefense: 70,
    hit: 100,
    dodge: 100,
    crit: 100,
    antiCrit: 100,
    parry: 100,
    attackSpeedBonus: 0,
    outgoingDamageMultiplier: 1,
    incomingDamageMultiplier: 1,
    mainHand: weaponPreset,
    targetPolicy: 'frontline',
    ...rest
  };
}

const BASE_FORMULA = {
  ...DEFAULT_FORMULA,
  profile: 'current_safe',
  maxDuration: 120,
  tickSeconds: 0.05
};

const MATCHUPS = [
  {
    id: 'baseline_mirror',
    label: '同级均衡剑客镜像',
    note: '同级、同属性、均衡长剑，作为全部比较的基线',
    ally: {},
    enemy: {}
  },
  {
    id: 'fast_vs_heavy',
    label: '快剑对重刀',
    note: '短间隔低单击伤害对长间隔高单击伤害',
    ally: {weaponId: 'sword_short'},
    enemy: {weaponId: 'blade_horse'}
  },
  {
    id: 'heavy_vs_fast',
    label: '重刀对快剑',
    note: '交换先后手，检查武器取向是否产生合理结果',
    ally: {weaponId: 'blade_horse'},
    enemy: {weaponId: 'sword_short'}
  },
  {
    id: 'external_vs_internal',
    label: '外功重拳对内功绵掌',
    note: '外功高威力与内外构成混合的伤害分布',
    ally: {weaponId: 'fist_iron', externalAttack: 125, internalAttack: 35},
    enemy: {weaponId: 'fist_soft', externalAttack: 90, internalAttack: 85}
  },
  {
    id: 'hit_advantage',
    label: '高命中对标准防御',
    note: '命中 220，观察命中率和实际 DPS 的收益',
    ally: {hit: 220},
    enemy: {}
  },
  {
    id: 'dodge_advantage',
    label: '标准攻击对高闪避',
    note: '目标闪避 220，观察闪避堆叠的收益',
    ally: {},
    enemy: {dodge: 220}
  },
  {
    id: 'crit_advantage',
    label: '高会心对标准御心',
    note: '会心 260，观察会心触发和伤害尾部',
    ally: {crit: 260},
    enemy: {}
  },
  {
    id: 'anti_crit_advantage',
    label: '标准会心对高御心',
    note: '目标御心 260，观察会心压制',
    ally: {},
    enemy: {antiCrit: 260}
  },
  {
    id: 'parry_advantage',
    label: '标准攻击对高招架',
    note: '目标招架 260，观察招架概率与 0.2 倍伤害倍率的综合效果',
    ally: {},
    enemy: {parry: 260}
  },
  {
    id: 'ranged_vs_back',
    label: '破阵暗器对后阵目标',
    note: '1V1 中后阵没有额外存活保护层，用于确认远程武器的基础攻击差异',
    ally: {weaponId: 'dart_willow'},
    enemy: {position: 'back_center'}
  },
  {
    id: 'level_plus_ten',
    label: '高十级对标准角色',
    note: '攻击者等级 20，目标等级 10',
    ally: {level: 20},
    enemy: {}
  },
  {
    id: 'level_minus_ten',
    label: '低十级对标准角色',
    note: '攻击者等级 10，目标等级 20',
    ally: {},
    enemy: {level: 20}
  },
  {
    id: 'high_attack',
    label: '高攻击对高防御',
    note: '攻击与防御同时提高，检查攻防模块是否保持可控',
    ally: {externalAttack: 220, internalAttack: 120},
    enemy: {externalDefense: 180, internalDefense: 180}
  },
  {
    id: 'back_position_1v1',
    label: '近战攻击后阵目标（1V1）',
    note: '1V1 中没有其他单位提供保护层，因此只观察后阵位置本身，不把它当作双层保护测试',
    ally: {},
    enemy: {position: 'back_center'}
  },
  {
    id: 'sword_vs_dart',
    label: '均衡剑对破阵暗器',
    note: '1V1 中没有保护层时，对照不同武器的攻击间隔、威力和距离配置',
    ally: {weaponId: 'sword_pine'},
    enemy: {weaponId: 'dart_willow'}
  }
];

function percentile(values, p) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.max(0, Math.floor((sorted.length - 1) * p)));
  return sorted[index];
}

function mean(values) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}

function standardDeviation(values) {
  if (values.length < 2) return 0;
  const average = mean(values);
  return Math.sqrt(values.reduce((sum, value) => sum + ((value - average) ** 2), 0) / (values.length - 1));
}

function wilson(successes, total) {
  if (!total) return {rate: 0, low: 0, high: 0};
  const z = 1.96;
  const p = successes / total;
  const denominator = 1 + (z * z) / total;
  const centre = p + (z * z) / (2 * total);
  const spread = z * Math.sqrt((p * (1 - p) / total) + (z * z) / (4 * total * total));
  return {
    rate: p,
    low: Math.max(0, (centre - spread) / denominator),
    high: Math.min(1, (centre + spread) / denominator)
  };
}

function round(value, digits = 4) {
  const factor = 10 ** digits;
  return Math.round(value * factor) / factor;
}

function createScenario(matchup, seed) {
  return normalizeScenario({
    id: matchup.id,
    name: matchup.label,
    seed,
    formula: BASE_FORMULA,
    units: [
      unit('ally', 'ally', matchup.ally),
      unit('enemy', 'enemy', matchup.enemy)
    ]
  });
}

function runMatchup(matchup) {
  const battles = [];
  const battleRecords = [];
  const damageSamples = {ally: [], enemy: []};
  const rawDamageSamples = {ally: [], enemy: []};
  let hitEvents = 0;
  let critEvents = 0;
  let parryEvents = 0;
  let misses = 0;
  let totalEventCount = 0;

  for (let index = 0; index < SAMPLE_PER_MATCHUP; index += 1) {
    const seed = `formula-mc-${REPORT_DATE}-${matchup.id}-${index}`;
    const result = simulateScenario(createScenario(matchup, seed), {seed, includeEvents: true});
    const summary = result.summary;
    battles.push(summary);
    const allySummary = summary.units.find(unitData => unitData.id === 'ally');
    const enemySummary = summary.units.find(unitData => unitData.id === 'enemy');
    battleRecords.push({
      matchupId: matchup.id,
      sample: index + 1,
      seed,
      winner: summary.winner || 'draw',
      duration: summary.duration,
      eventCount: summary.eventCount,
      allyDamage: allySummary?.damageDealt || 0,
      allyAttacks: allySummary?.attacks || 0,
      allyHits: allySummary?.hits || 0,
      allyCrits: allySummary?.crits || 0,
      allyParries: allySummary?.parries || 0,
      enemyDamage: enemySummary?.damageDealt || 0,
      enemyAttacks: enemySummary?.attacks || 0,
      enemyHits: enemySummary?.hits || 0,
      enemyCrits: enemySummary?.crits || 0,
      enemyParries: enemySummary?.parries || 0
    });
    totalEventCount += summary.eventCount;
    for (const event of result.events || []) {
      if (event.type !== 'damage') continue;
      const side = summary.units.find(unitData => unitData.id === event.actorId)?.team;
      if (!side) continue;
      if (!event.hit?.success) {
        misses += 1;
        continue;
      }
      hitEvents += 1;
      if (event.crit?.success) critEvents += 1;
      if (event.parry?.success) parryEvents += 1;
      damageSamples[side].push(Number(event.damage?.hpDamage || 0));
      rawDamageSamples[side].push(Number(event.damage?.beforeShield || 0));
    }
  }

  const winnerCounts = battles.reduce((counts, battle) => {
    counts[battle.winner || 'draw'] = (counts[battle.winner || 'draw'] || 0) + 1;
    return counts;
  }, {ally: 0, enemy: 0, draw: 0});

  const sideStats = side => {
    const samples = damageSamples[side];
    const rawSamples = rawDamageSamples[side];
    const units = battles.map(battle => battle.units.find(unitData => unitData.id === side));
    const damage = units.map(unitData => unitData.damageDealt);
    const attacks = units.map(unitData => unitData.attacks);
    const hits = units.map(unitData => unitData.hits);
    const durations = battles.map(battle => battle.duration);
    return {
      battleDamageAverage: round(mean(damage), 3),
      battleDamageP10: round(percentile(damage, 0.1), 3),
      battleDamageP50: round(percentile(damage, 0.5), 3),
      battleDamageP90: round(percentile(damage, 0.9), 3),
      damagePerSecond: round(mean(damage.map((value, index) => value / Math.max(0.001, durations[index]))), 4),
      attacksPerBattle: round(mean(attacks), 3),
      hitsPerBattle: round(mean(hits), 3),
      hitRate: round(mean(hits) / Math.max(0.000001, mean(attacks)), 4),
      damageSamples: samples.length,
      hitDamageMean: round(mean(samples), 3),
      hitDamageStdDev: round(standardDeviation(samples), 3),
      hitDamageP05: round(percentile(samples, 0.05), 3),
      hitDamageP10: round(percentile(samples, 0.10), 3),
      hitDamageP25: round(percentile(samples, 0.25), 3),
      hitDamageP50: round(percentile(samples, 0.50), 3),
      hitDamageP75: round(percentile(samples, 0.75), 3),
      hitDamageP90: round(percentile(samples, 0.90), 3),
      hitDamageP95: round(percentile(samples, 0.95), 3),
      hitDamageMax: round(Math.max(0, ...samples), 3),
      rawDamageMean: round(mean(rawSamples), 3)
    };
  };

  const allyWin = wilson(winnerCounts.ally, SAMPLE_PER_MATCHUP);
  return {
    id: matchup.id,
    label: matchup.label,
    note: matchup.note,
    samples: SAMPLE_PER_MATCHUP,
    winnerCounts,
    winRates: {
      ally: round(allyWin.rate, 4),
      ally95Low: round(allyWin.low, 4),
      ally95High: round(allyWin.high, 4),
      enemy: round(winnerCounts.enemy / SAMPLE_PER_MATCHUP, 4),
      draw: round(winnerCounts.draw / SAMPLE_PER_MATCHUP, 4)
    },
    duration: {
      mean: round(mean(battles.map(battle => battle.duration)), 3),
      p10: round(percentile(battles.map(battle => battle.duration), 0.1), 3),
      p50: round(percentile(battles.map(battle => battle.duration), 0.5), 3),
      p90: round(percentile(battles.map(battle => battle.duration), 0.9), 3)
    },
    eventStats: {
      averageEventsPerBattle: round(totalEventCount / SAMPLE_PER_MATCHUP, 3),
      hitEvents,
      missEvents: misses,
      hitRate: round(hitEvents / Math.max(1, hitEvents + misses), 4),
      critRateOnHit: round(critEvents / Math.max(1, hitEvents), 4),
      parryRateOnHit: round(parryEvents / Math.max(1, hitEvents), 4)
    },
    battleRecords,
    ally: sideStats('ally'),
    enemy: sideStats('enemy')
  };
}

function pct(value) {
  return `${(value * 100).toFixed(2)}%`;
}

function markdownReport(report) {
  const lines = [];
  lines.push(`# 战斗公式蒙特卡洛验证报告（${REPORT_DATE}）`);
  lines.push('');
  lines.push(`本报告直接调用生产模拟器，共 **${report.totalBattles.toLocaleString()} 场 1V1 战斗**，覆盖 ${report.matchupCount} 组属性 / 装备组合，每组 ${SAMPLE_PER_MATCHUP} 场。所有样本使用可复现种子；公式档案为 current_safe。`);
  lines.push('');
  lines.push('## 1. 本次验证范围');
  lines.push('');
  lines.push('- 基准镜像、快慢武器、外功 / 内功构成、命中 / 闪避、会心 / 御心、招架、等级差、攻击 / 防御规模和 1V1 后阵位置。');
  lines.push('- 统计胜率及 Wilson 95% 区间、战斗时长、平均 DPS、攻击次数、命中率、会心率、招架率、命中伤害分位数。');
  lines.push('- 没有加入主动武学、治疗、护盾、持续伤害和状态触发，避免把尚未统一落地的规则混入基础直接伤害验证。');
  lines.push('');
  lines.push('## 2. 结果总览');
  lines.push('');
  lines.push('| 场景 | 我方胜率（95%区间） | 敌方胜率 | 平局 | 平均时长 | 我方 DPS | 敌方 DPS | 我方命中 | 敌方命中 |');
  lines.push('|---|---:|---:|---:|---:|---:|---:|---:|---:|');
  for (const result of report.matchups) {
    lines.push(`| ${result.label} | ${pct(result.winRates.ally)}（${pct(result.winRates.ally95Low)}–${pct(result.winRates.ally95High)}） | ${pct(result.winRates.enemy)} | ${pct(result.winRates.draw)} | ${result.duration.mean}s | ${result.ally.damagePerSecond} | ${result.enemy.damagePerSecond} | ${pct(result.ally.hitRate)} | ${pct(result.enemy.hitRate)} |`);
  }
  lines.push('');
  lines.push('## 3. 命中伤害分布');
  lines.push('');
  lines.push('| 场景 | 侧别 | 样本数 | 均值 | 标准差 | P05 | P10 | P25 | P50 | P75 | P90 | P95 | 最大值 |');
  lines.push('|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|');
  for (const result of report.matchups) {
    for (const side of ['ally', 'enemy']) {
      const stats = result[side];
      lines.push(`| ${result.label} | ${side === 'ally' ? '我方' : '敌方'} | ${stats.damageSamples} | ${stats.hitDamageMean} | ${stats.hitDamageStdDev} | ${stats.hitDamageP05} | ${stats.hitDamageP10} | ${stats.hitDamageP25} | ${stats.hitDamageP50} | ${stats.hitDamageP75} | ${stats.hitDamageP90} | ${stats.hitDamageP95} | ${stats.hitDamageMax} |`);
    }
  }
  lines.push('');
  lines.push('## 4. 初步结论');
  lines.push('');
  lines.push('1. 这批样本可以验证公式的随机分布、相对趋势和战斗时间，但不能单独证明最终数值平衡成立。');
  lines.push('2. 重点看基准镜像：如果双方胜率接近 50%、时长分布稳定、P05 到 P95 没有异常长尾，说明基础随机链可继续使用。');
  lines.push('3. 快剑 / 重刀场景用于验证“攻击频率换单击伤害”是否接近预期；应比较 DPS，而不能只比较单次伤害。');
  lines.push('4. 高命中 / 高闪避场景用于验证命中上下限是否过早触顶；若两者 DPS 差距过小，属性收益不足，若差距过大，战斗会变成命中检定。');
  lines.push('5. 高会心和高招架场景重点观察 P90 / P95 和标准差。当前会心倍率 1.8、招架倍率 0.2，可能造成尾部伤害和承伤波动明显大于平均值。');
  lines.push('6. 等级差场景重点观察胜率和战斗时长。若高十级场景快速接近 100% 胜率，等级倍率、命中等级修正和招架等级修正需要拆开重新调参。');
  lines.push('7. 1V1 无法提供真正的阵线保护层；后阵样本只说明位置本身不会自动生成保护。真正的两层保护应另做 3V3 或至少 1 个攻击者对 3 个目标的专项测试。');
  lines.push('');
  lines.push('逐场样本见同目录 CSV 文件，汇总和命中伤害分布见 JSON 文件；可使用脚本重新生成。');
  lines.push('');
  return lines.join('\n');
}

function main() {
  fs.mkdirSync(OUTPUT_DIR, {recursive: true});
  const startedAt = new Date().toISOString();
  const matchups = MATCHUPS.map((matchup, index) => {
    process.stderr.write(`模拟 ${index + 1}/${MATCHUPS.length}：${matchup.label}\n`);
    return runMatchup(matchup);
  });
  const report = {
    generatedAt: startedAt,
    formulaProfile: BASE_FORMULA.profile,
    samplesPerMatchup: SAMPLE_PER_MATCHUP,
    matchupCount: matchups.length,
    totalBattles: matchups.length * SAMPLE_PER_MATCHUP,
    formula: BASE_FORMULA,
    matchups
  };
  const battleRecords = matchups.flatMap(matchup => matchup.battleRecords);
  matchups.forEach(matchup => delete matchup.battleRecords);
  const jsonPath = path.join(OUTPUT_DIR, 'combat-formula-monte-carlo.json');
  const markdownPath = path.join(OUTPUT_DIR, 'combat-formula-monte-carlo.md');
  const csvPath = path.join(OUTPUT_DIR, 'combat-formula-monte-carlo-battles.csv');
  fs.writeFileSync(jsonPath, `${JSON.stringify(report, null, 2)}\n`);
  fs.writeFileSync(markdownPath, markdownReport(report));
  const csvColumns = Object.keys(battleRecords[0] || {});
  const csvEscape = value => {
    const text = String(value ?? '');
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const csv = [
    csvColumns.join(','),
    ...battleRecords.map(record => csvColumns.map(column => csvEscape(record[column])).join(','))
  ].join('\n') + '\n';
  fs.writeFileSync(csvPath, csv);
  process.stdout.write(`${markdownPath}\n${jsonPath}\n${csvPath}\n`);
}

main();
