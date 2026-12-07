'use strict';

const API_VERSION = 2;

const SCOPES = Object.freeze([
  'read',
  'item.write',
  'paperdoll2.write',
  'combat.write',
  'formula.write',
  'martial.write',
  'buff.write',
  'world.write',
  'quest.write',
  'backup.restore',
  'admin'
]);

const OPERATION_SCOPES = Object.freeze({
  'item.create': 'item.write',
  'item.update': 'item.write',
  'item.delete': 'item.write',
  'item.duplicate': 'item.write',
  'item.bulkUpsert': 'item.write',
  'item.import': 'item.write',
  'item.generateInstance': 'item.write',
  'item.regenerateInstance': 'item.write',
  'set.create': 'item.write',
  'set.update': 'item.write',
  'set.delete': 'item.write',
  'character.update': 'item.write',
  'equipment.equip': 'item.write',
  'equipment.unequip': 'item.write',
  'icon.assign': 'item.write',
  'icon.remove': 'item.write',
  'icon.create': 'item.write',
  'icon.update': 'item.write',
  'icon.delete': 'item.write',
  'icon.crop': 'item.write',
  'icon.recrop': 'item.write',
  'item.reorder': 'item.write',
  replacePlanning: 'admin',
  replaceCombatSimulation: 'combat.write',
  replaceFormulaParameters: 'formula.write',
  replaceBuffSystem: 'buff.write',
  'buff.upsert': 'buff.write',
  'buff.delete': 'buff.write',
  replaceMartialSystem: 'martial.write',
  'martial.upsert': 'martial.write',
  'martial.delete': 'martial.write',
  setCombatPreview: 'combat.write',
  setCombatPlaybackSpeed: 'combat.write',
  upsertNpc: 'quest.write',
  deleteNpc: 'quest.write',
  setNpcRooms: 'quest.write',
  upsertTask: 'quest.write',
  deleteTask: 'quest.write',
  upsertMark: 'world.write',
  deleteMark: 'world.write',
  upsertRoute: 'world.write',
  deleteRoute: 'world.write',
  setView: 'read'
});

const RESOURCE_NAMES = Object.freeze([
  'planning', 'items', 'instances', 'sets', 'icons', 'iconSources', 'character', 'equipment',
  'combatSimulation', 'formulaParameters', 'buffSystem', 'martialSystem', 'npcs', 'tasks', 'marks', 'routes', 'view', 'paperdoll2Library'
]);

const ITEM_QUALITIES = Object.freeze(['白', '绿', '蓝', '紫', '金']);
const ITEM_SLOTS = Object.freeze(['weapon', 'head', 'chest', 'inner', 'wrists', 'waist', 'legs', 'feet', 'bracelet', 'necklace', 'ring1', 'ring2']);
const WEAPON_CATEGORIES = Object.freeze(['拳套', '枪', '棍', '鞭', '暗器', '剑', '刀']);

const capabilities = Object.freeze({
  protocolVersion: API_VERSION,
  resources: RESOURCE_NAMES,
  scopes: SCOPES,
  operations: Object.keys(OPERATION_SCOPES),
  endpoints: [
    'GET /v2/paperdoll2', 'GET /v2/paperdoll2/audit', 'POST /v2/paperdoll2/operations',
    'GET /v2/capabilities', 'GET /v2/schema', 'GET /v2/state',
    'GET /v2/state/:resource', 'GET /v2/items', 'GET /v2/items/:id', 'GET /v2/instances', 'GET /v2/instances/:id', 'GET /v2/sets', 'GET /v2/sets/:id', 'GET /v2/icons', 'GET /v2/icons/:id', 'GET /v2/icon-sources', 'GET /v2/audit', 'POST /v2/operations',
    'POST /v2/jobs', 'GET /v2/jobs/:id', 'POST /v2/jobs/:id/cancel',
    'POST /v2/checkpoints', 'GET /v2/checkpoints', 'DELETE /v2/checkpoints/:id', 'POST /v2/restore'
  ],
  paperdoll2: {resource: 'paperdoll2Library', endpoint: '/v2/paperdoll2/operations', revision: 'independent', scope: 'paperdoll2.write', operations: ['library.replace','group.create','pose.save','node.rename','node.move','node.reorder','node.expand','node.visibility','library.visibility','node.delete','draft.update','timeline.update','editor.update']},
  guarantees: ['dryRun', 'atomicBatch', 'revisionConflict', 'idempotency', 'audit', 'checkpoint', 'undo']
});

const schema = Object.freeze({
  protocolVersion: API_VERSION,
  paperdoll2: {endpoint: '/v2/paperdoll2/operations', scope: 'paperdoll2.write', revision: 'independent', required: ['requestId', 'expectedRevision'], operations: ['library.replace','group.create','pose.save','node.rename','node.move','node.reorder','node.expand','node.visibility','library.visibility','node.delete','draft.update','timeline.update','editor.update'], constraints: {curveRatio: [-0.3,0.3], groundMode: ['auto','locked'], reference: 'editor.showReference', referenceSource: ['default','pose'], referencePoseId: 'existing pose ID or null; required for pose source', zoomPercent: [25,400], zoomOffset: [-20,20], yaw: [-90, 90], groupDepth: 32, nameLength: [1,80], frames: [1,200], durationMs: [100,60000]}, undo: {field: 'undoToken', history: 30}},
  item: {
    required: ['id', 'name'],
    fields: {
      id: {type: 'string', pattern: '^[A-Za-z0-9_-]+$'},
      name: {type: 'string', minLength: 1},
      desc: {type: 'string'},
      quality: {enum: ITEM_QUALITIES},
      equipmentMode: {enum: ['fixed', 'random']},
      slot: {enum: ITEM_SLOTS},
      levelReq: {type: 'number', minimum: 0},
      bind: {enum: ['none', 'pickup', 'equip']},
      handType: {enum: ['', '主手', '单手', '双手', '副手']},
      weaponCategory: {enum: ['', ...WEAPON_CATEGORIES]},
      iconId: {type: 'string'},
      setId: {type: 'string'},
      value: {type: 'object'},
      stats: {type: 'object'},
      statPercents: {type: 'object'},
      nativeStats: {type: 'object'},
      nativePercents: {type: 'object'},
      specialAttributes: {type: 'object'},
      specialEffects: {type: 'array'},
      scoreAdjustment: {type: 'number'},
      combatProfile: {type: ['object', 'null']},
      randomConfig: {type: ['object', 'null']}
    }
  },
  instance: {
    required: ['instanceId', 'templateId', 'quality'],
    fields: {
      instanceId: {type: 'string'},
      templateId: {type: 'string'},
      quality: {enum: ITEM_QUALITIES},
      randomInstance: {type: 'object'}
    }
  },
  set: {
    required: ['id', 'name'],
    fields: {
      id: {type: 'string'},
      name: {type: 'string', minLength: 1},
      itemIds: {type: 'array'},
      tiers: {type: 'array'}
    }
  },
  icon: {
    required: ['id'],
    fields: {
      id: {type: 'string'},
      dataUrl: {type: 'string', description: '受应用校验的图片 data URL；仅用于图标资产操作'},
      sourceId: {type: 'string'},
      sourceDataUrl: {type: 'string'},
      originalName: {type: 'string'},
      cropTransform: {type: 'object'}
    }
  },
  iconSource: {
    required: ['id', 'dataUrl'],
    fields: {
      id: {type: 'string'},
      dataUrl: {type: 'string'},
      fingerprint: {type: 'string'},
      originalName: {type: 'string'}
    }
  },
  character: {
    required: [],
    fields: {type: {type: 'object'}, baseStats: {type: 'object'}, derivedStats: {type: 'object'}}
  },
  resources: {
    items: 'item', instances: 'instance', sets: 'set', icons: 'icon', iconSources: 'iconSource', character: 'character'
  },
  operation: {
    required: ['operations'],
    fields: {
      requestId: {type: 'string'},
      operationId: {type: 'string'},
      expectedRevision: {type: 'integer', minimum: 0},
      dryRun: {type: 'boolean'},
      atomic: {type: 'boolean'},
      operations: {type: 'array', minItems: 1}
    }
  }
});

function requiredScopeForOperation(type) {
  return OPERATION_SCOPES[type] || null;
}

module.exports = {
  API_VERSION,
  SCOPES,
  OPERATION_SCOPES,
  RESOURCE_NAMES,
  ITEM_QUALITIES,
  ITEM_SLOTS,
  WEAPON_CATEGORIES,
  capabilities,
  schema,
  requiredScopeForOperation
};
