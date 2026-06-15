import type {
  ProductionBatch,
  CellarPool,
  MoistenRecord,
  SteamingRecord,
  FermentPrepRecord,
  FermentationRecord,
  DistillationRecord,
  SelectionRecord,
  BaseWineStock,
} from '../types';

// ==================== 生产批次 Mock 数据 ====================

/**
 * 生产批次列表
 */
export const mockProductionBatches: ProductionBatch[] = [
  {
    id: 'BATCH001',
    batchNo: 'PC20260601001',
    grainType: '高粱',
    grainWeightKg: 2500,
    createDate: '2026-06-01',
    status: '已完成',
  },
  {
    id: 'BATCH002',
    batchNo: 'PC20260603002',
    grainType: '混合',
    grainWeightKg: 3000,
    createDate: '2026-06-03',
    status: '已完成',
  },
  {
    id: 'BATCH003',
    batchNo: 'PC20260605003',
    grainType: '高粱',
    grainWeightKg: 2800,
    createDate: '2026-06-05',
    status: '发酵中',
  },
  {
    id: 'BATCH004',
    batchNo: 'PC20260608004',
    grainType: '小麦',
    grainWeightKg: 2200,
    createDate: '2026-06-08',
    status: '待蒸馏',
  },
  {
    id: 'BATCH005',
    batchNo: 'PC20260610005',
    grainType: '玉米',
    grainWeightKg: 2600,
    createDate: '2026-06-10',
    status: '蒸煮中',
  },
  {
    id: 'BATCH006',
    batchNo: 'PC20260612006',
    grainType: '高粱',
    grainWeightKg: 2400,
    createDate: '2026-06-12',
    status: '润粮中',
  },
  {
    id: 'BATCH007',
    batchNo: 'PC20260614007',
    grainType: '混合',
    grainWeightKg: 3200,
    createDate: '2026-06-14',
    status: '待润粮',
  },
];

// ==================== 窖池 Mock 数据 ====================

/**
 * 窖池列表
 */
export const mockCellarPools: CellarPool[] = [
  {
    id: 'CELLAR001',
    poolNo: 'JC-A-01',
    ageYears: 35,
    lengthM: 3.5,
    widthM: 2.2,
    depthM: 1.8,
    status: '使用中',
    lastMaintenanceDate: '2026-03-15',
    location: 'A区第1排第1个',
    maintenanceRecords: [
      {
        id: 'MR001',
        date: '2026-03-15',
        type: '封泥更换',
        operator: '张建国',
        remark: '更换全部封泥，厚度约10cm',
      },
      {
        id: 'MR002',
        date: '2026-01-10',
        type: '清洁消毒',
        operator: '李师傅',
        remark: '年度清洁消毒处理',
      },
    ],
  },
  {
    id: 'CELLAR002',
    poolNo: 'JC-A-02',
    ageYears: 32,
    lengthM: 3.5,
    widthM: 2.2,
    depthM: 1.8,
    status: '使用中',
    lastMaintenanceDate: '2026-04-20',
    location: 'A区第1排第2个',
    maintenanceRecords: [
      {
        id: 'MR003',
        date: '2026-04-20',
        type: '池壁修复',
        operator: '王工长',
        remark: '修复池壁小裂缝2处',
      },
    ],
  },
  {
    id: 'CELLAR003',
    poolNo: 'JC-A-03',
    ageYears: 28,
    lengthM: 3.5,
    widthM: 2.2,
    depthM: 1.8,
    status: '空闲',
    lastMaintenanceDate: '2026-05-10',
    location: 'A区第1排第3个',
    maintenanceRecords: [
      {
        id: 'MR004',
        date: '2026-05-10',
        type: '清洁消毒',
        operator: '张建国',
        remark: '清洁并使用食品级消毒剂',
      },
    ],
  },
  {
    id: 'CELLAR004',
    poolNo: 'JC-B-01',
    ageYears: 45,
    lengthM: 4.0,
    widthM: 2.5,
    depthM: 2.0,
    status: '使用中',
    lastMaintenanceDate: '2026-02-28',
    location: 'B区第1排第1个',
    maintenanceRecords: [
      {
        id: 'MR005',
        date: '2026-02-28',
        type: '封泥更换',
        operator: '李师傅',
        remark: '百年老窖，定期更换封泥',
      },
    ],
  },
  {
    id: 'CELLAR005',
    poolNo: 'JC-B-02',
    ageYears: 50,
    lengthM: 4.0,
    widthM: 2.5,
    depthM: 2.0,
    status: '维护中',
    lastMaintenanceDate: '2026-06-12',
    location: 'B区第1排第2个',
    maintenanceRecords: [
      {
        id: 'MR006',
        date: '2026-06-12',
        type: '其他',
        operator: '王工长',
        remark: '池底防渗层检修中',
      },
    ],
  },
  {
    id: 'CELLAR006',
    poolNo: 'JC-B-03',
    ageYears: 42,
    lengthM: 4.0,
    widthM: 2.5,
    depthM: 2.0,
    status: '空闲',
    lastMaintenanceDate: '2026-05-25',
    location: 'B区第1排第3个',
    maintenanceRecords: [
      {
        id: 'MR007',
        date: '2026-05-25',
        type: '清洁消毒',
        operator: '张建国',
        remark: '',
      },
    ],
  },
];

// ==================== 润粮记录 Mock 数据 ====================

/**
 * 润粮记录列表
 */
export const mockMoistenRecords: MoistenRecord[] = [
  {
    id: 'MOIST001',
    batchId: 'BATCH001',
    grainType: '高粱',
    waterTemp: 80,
    waterAmount: 1800,
    soakHours: 18,
    moistureBefore: 12.5,
    moistureAfter: 38.2,
    recordTime: '2026-06-01 08:30:00',
    operator: '赵师傅',
    checks: [
      { time: '2026-06-01 10:00:00', moisture: 22.5 },
      { time: '2026-06-01 14:00:00', moisture: 30.1, remark: '翻粮一次' },
      { time: '2026-06-01 18:00:00', moisture: 35.6 },
      { time: '2026-06-02 02:30:00', moisture: 38.2, remark: '润粮完成' },
    ],
  },
  {
    id: 'MOIST002',
    batchId: 'BATCH002',
    grainType: '混合',
    waterTemp: 78,
    waterAmount: 2200,
    soakHours: 20,
    moistureBefore: 11.8,
    moistureAfter: 39.5,
    recordTime: '2026-06-03 07:50:00',
    operator: '赵师傅',
    checks: [
      { time: '2026-06-03 10:00:00', moisture: 21.3 },
      { time: '2026-06-03 15:00:00', moisture: 29.8, remark: '翻粮一次' },
      { time: '2026-06-03 20:00:00', moisture: 36.2 },
      { time: '2026-06-04 04:00:00', moisture: 39.5, remark: '润粮完成' },
    ],
  },
  {
    id: 'MOIST003',
    batchId: 'BATCH003',
    grainType: '高粱',
    waterTemp: 82,
    waterAmount: 2000,
    soakHours: 19,
    moistureBefore: 13.1,
    moistureAfter: 38.8,
    recordTime: '2026-06-05 08:10:00',
    operator: '孙师傅',
    checks: [
      { time: '2026-06-05 10:30:00', moisture: 23.0 },
      { time: '2026-06-05 14:30:00', moisture: 31.2, remark: '翻粮一次' },
      { time: '2026-06-05 19:00:00', moisture: 36.8 },
      { time: '2026-06-06 03:30:00', moisture: 38.8, remark: '润粮完成' },
    ],
  },
  {
    id: 'MOIST004',
    batchId: 'BATCH005',
    grainType: '玉米',
    waterTemp: 75,
    waterAmount: 1900,
    soakHours: 16,
    moistureBefore: 12.2,
    moistureAfter: 35.6,
    recordTime: '2026-06-10 09:00:00',
    operator: '赵师傅',
    checks: [
      { time: '2026-06-10 11:00:00', moisture: 20.5 },
      { time: '2026-06-10 15:00:00', moisture: 28.3, remark: '翻粮一次' },
      { time: '2026-06-10 20:00:00', moisture: 33.8 },
      { time: '2026-06-11 01:00:00', moisture: 35.6, remark: '润粮完成' },
    ],
  },
  {
    id: 'MOIST005',
    batchId: 'BATCH006',
    grainType: '高粱',
    waterTemp: 80,
    waterAmount: 1750,
    soakHours: 17,
    moistureBefore: 12.8,
    moistureAfter: 33.5,
    recordTime: '2026-06-12 08:00:00',
    operator: '孙师傅',
    checks: [
      { time: '2026-06-12 10:30:00', moisture: 21.8 },
      { time: '2026-06-12 14:00:00', moisture: 28.5, remark: '进行中...' },
    ],
  },
];

// ==================== 蒸煮记录 Mock 数据 ====================

/**
 * 蒸煮记录列表
 */
export const mockSteamingRecords: SteamingRecord[] = [
  {
    id: 'STEAM001',
    batchId: 'BATCH001',
    zengNo: '甑1',
    steamPressure: 0.15,
    cookingTemp: 102,
    cookingMinutes: 90,
    gelatinizationDegree: 92,
    startTime: '2026-06-02 06:00:00',
    endTime: '2026-06-02 07:30:00',
    operator: '钱师傅',
    tempLog: [
      { time: '2026-06-02 06:00:00', temp: 25, pressure: 0 },
      { time: '2026-06-02 06:15:00', temp: 65, pressure: 0.08 },
      { time: '2026-06-02 06:30:00', temp: 95, pressure: 0.12 },
      { time: '2026-06-02 06:45:00', temp: 100, pressure: 0.14 },
      { time: '2026-06-02 07:00:00', temp: 102, pressure: 0.15 },
      { time: '2026-06-02 07:30:00', temp: 102, pressure: 0.15 },
    ],
  },
  {
    id: 'STEAM002',
    batchId: 'BATCH002',
    zengNo: '甑2',
    steamPressure: 0.14,
    cookingTemp: 101,
    cookingMinutes: 95,
    gelatinizationDegree: 90,
    startTime: '2026-06-04 05:30:00',
    endTime: '2026-06-04 07:05:00',
    operator: '钱师傅',
    tempLog: [
      { time: '2026-06-04 05:30:00', temp: 26, pressure: 0 },
      { time: '2026-06-04 05:48:00', temp: 68, pressure: 0.09 },
      { time: '2026-06-04 06:05:00', temp: 94, pressure: 0.13 },
      { time: '2026-06-04 06:20:00', temp: 100, pressure: 0.14 },
      { time: '2026-06-04 06:40:00', temp: 101, pressure: 0.14 },
      { time: '2026-06-04 07:05:00', temp: 101, pressure: 0.14 },
    ],
  },
  {
    id: 'STEAM003',
    batchId: 'BATCH003',
    zengNo: '甑1',
    steamPressure: 0.15,
    cookingTemp: 103,
    cookingMinutes: 88,
    gelatinizationDegree: 93,
    startTime: '2026-06-06 05:45:00',
    endTime: '2026-06-06 07:13:00',
    operator: '周师傅',
    tempLog: [
      { time: '2026-06-06 05:45:00', temp: 24, pressure: 0 },
      { time: '2026-06-06 06:00:00', temp: 70, pressure: 0.10 },
      { time: '2026-06-06 06:18:00', temp: 96, pressure: 0.13 },
      { time: '2026-06-06 06:35:00', temp: 102, pressure: 0.15 },
      { time: '2026-06-06 06:55:00', temp: 103, pressure: 0.15 },
      { time: '2026-06-06 07:13:00', temp: 103, pressure: 0.15 },
    ],
  },
  {
    id: 'STEAM004',
    batchId: 'BATCH005',
    zengNo: '甑2',
    steamPressure: 0.13,
    cookingTemp: 100,
    cookingMinutes: 50,
    gelatinizationDegree: 75,
    startTime: '2026-06-11 08:20:00',
    operator: '钱师傅',
    tempLog: [
      { time: '2026-06-11 08:20:00', temp: 27, pressure: 0 },
      { time: '2026-06-11 08:35:00', temp: 60, pressure: 0.06 },
      { time: '2026-06-11 08:50:00', temp: 88, pressure: 0.10 },
    ],
  },
];

// ==================== 配糟入窖记录 Mock 数据 ====================

/**
 * 配糟入窖记录列表
 */
export const mockFermentPrepRecords: FermentPrepRecord[] = [
  {
    id: 'FPR001',
    batchId: 'BATCH001',
    quRatio: 22,
    grainDregRatio: 1.2,
    acidity: 1.8,
    moisture: 58,
    starchContent: 32,
    entryTemp: 22,
    poolNo: 'JC-A-01',
    recordTime: '2026-06-02 14:00:00',
    operator: '吴师傅',
  },
  {
    id: 'FPR002',
    batchId: 'BATCH002',
    quRatio: 20,
    grainDregRatio: 1.3,
    acidity: 1.7,
    moisture: 59,
    starchContent: 30,
    entryTemp: 21,
    poolNo: 'JC-A-02',
    recordTime: '2026-06-04 13:30:00',
    operator: '吴师傅',
  },
  {
    id: 'FPR003',
    batchId: 'BATCH003',
    quRatio: 23,
    grainDregRatio: 1.1,
    acidity: 1.9,
    moisture: 57,
    starchContent: 33,
    entryTemp: 23,
    poolNo: 'JC-B-01',
    recordTime: '2026-06-06 14:20:00',
    operator: '郑师傅',
  },
];

// ==================== 发酵记录 Mock 数据 ====================

/**
 * 生成连续日期范围内的每日温度记录
 */
const generateDailyTemps = (startDate: string, days: number): { date: string; topTemp: number; middleTemp: number; bottomTemp: number; roomTemp: number }[] => {
  const result = [];
  const start = new Date(startDate);
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const dayFactor = Math.sin(i / days * Math.PI);
    result.push({
      date: dateStr,
      topTemp: Math.round(20 + dayFactor * 15 + Math.random() * 3),
      middleTemp: Math.round(22 + dayFactor * 13 + Math.random() * 3),
      bottomTemp: Math.round(24 + dayFactor * 10 + Math.random() * 3),
      roomTemp: Math.round(18 + Math.random() * 5),
    });
  }
  return result;
};

/**
 * 发酵记录列表
 */
export const mockFermentationRecords: FermentationRecord[] = [
  {
    id: 'FERM001',
    batchId: 'BATCH001',
    poolId: 'CELLAR001',
    startDate: '2026-06-02',
    endDate: '2026-06-14',
    dailyTemps: generateDailyTemps('2026-06-02', 13),
    sealingMudThickness: 10,
    sealChecks: [
      { date: '2026-06-02', result: '正常' },
      { date: '2026-06-05', result: '正常' },
      { date: '2026-06-08', result: '开裂', handler: '张建国' },
      { date: '2026-06-11', result: '正常' },
      { date: '2026-06-14', result: '正常' },
    ],
    status: '已完成',
  },
  {
    id: 'FERM002',
    batchId: 'BATCH002',
    poolId: 'CELLAR002',
    startDate: '2026-06-04',
    endDate: '2026-06-16',
    dailyTemps: generateDailyTemps('2026-06-04', 13),
    sealingMudThickness: 10,
    sealChecks: [
      { date: '2026-06-04', result: '正常' },
      { date: '2026-06-07', result: '正常' },
      { date: '2026-06-10', result: '正常' },
      { date: '2026-06-13', result: '正常' },
      { date: '2026-06-16', result: '正常' },
    ],
    status: '已完成',
  },
  {
    id: 'FERM003',
    batchId: 'BATCH003',
    poolId: 'CELLAR004',
    startDate: '2026-06-06',
    dailyTemps: generateDailyTemps('2026-06-06', 10),
    sealingMudThickness: 12,
    sealChecks: [
      { date: '2026-06-06', result: '正常' },
      { date: '2026-06-09', result: '正常' },
      { date: '2026-06-12', result: '正常' },
      { date: '2026-06-15', result: '正常' },
    ],
    status: '发酵中',
  },
];

// ==================== 蒸馏记录 Mock 数据 ====================

/**
 * 蒸馏记录列表
 */
export const mockDistillationRecords: DistillationRecord[] = [
  {
    id: 'DIST001',
    batchId: 'BATCH001',
    zengNo: '甑1',
    distillPressure: 0.12,
    distillTemp: 98,
    distillMinutes: 70,
    outZengOrder: 1,
    startTime: '2026-06-14 05:00:00',
    endTime: '2026-06-14 06:10:00',
    operator: '冯师傅',
    tempLog: [
      { time: '2026-06-14 05:00:00', temp: 25, pressure: 0 },
      { time: '2026-06-14 05:10:00', temp: 55, pressure: 0.05 },
      { time: '2026-06-14 05:20:00', temp: 82, pressure: 0.09 },
      { time: '2026-06-14 05:35:00', temp: 95, pressure: 0.11 },
      { time: '2026-06-14 05:50:00', temp: 98, pressure: 0.12 },
      { time: '2026-06-14 06:10:00', temp: 98, pressure: 0.12 },
    ],
  },
  {
    id: 'DIST002',
    batchId: 'BATCH002',
    zengNo: '甑2',
    distillPressure: 0.11,
    distillTemp: 97,
    distillMinutes: 75,
    outZengOrder: 1,
    startTime: '2026-06-16 05:30:00',
    endTime: '2026-06-16 06:45:00',
    operator: '冯师傅',
    tempLog: [
      { time: '2026-06-16 05:30:00', temp: 26, pressure: 0 },
      { time: '2026-06-16 05:42:00', temp: 58, pressure: 0.06 },
      { time: '2026-06-16 05:55:00', temp: 85, pressure: 0.10 },
      { time: '2026-06-16 06:10:00', temp: 96, pressure: 0.11 },
      { time: '2026-06-16 06:30:00', temp: 97, pressure: 0.11 },
      { time: '2026-06-16 06:45:00', temp: 97, pressure: 0.11 },
    ],
  },
];

// ==================== 摘酒记录 Mock 数据 ====================

/**
 * 摘酒记录列表
 */
export const mockSelectionRecords: SelectionRecord[] = [
  // BATCH001 摘酒记录
  {
    id: 'SEL001',
    batchId: 'BATCH001',
    stageName: '酒头',
    stageOrder: 1,
    weightKg: 50,
    alcoholDegree: 72.5,
    measureTemp: 25,
    correctedDegree: 71.8,
    sensoryEval: '香气浓郁，口味暴辣',
    isHeadOrTail: '酒头',
    storageTag: 'JT-20260614-001',
    recordTime: '2026-06-14 05:25:00',
    operator: '陈师傅',
  },
  {
    id: 'SEL002',
    batchId: 'BATCH001',
    stageName: '前段酒',
    stageOrder: 2,
    weightKg: 180,
    alcoholDegree: 68.2,
    measureTemp: 25,
    correctedDegree: 67.5,
    sensoryEval: '酱香突出，醇厚丰满',
    isHeadOrTail: '酒身',
    storageTag: 'JS-20260614-001',
    recordTime: '2026-06-14 05:40:00',
    operator: '陈师傅',
  },
  {
    id: 'SEL003',
    batchId: 'BATCH001',
    stageName: '中段酒',
    stageOrder: 3,
    weightKg: 320,
    alcoholDegree: 62.8,
    measureTemp: 25,
    correctedDegree: 62.1,
    sensoryEval: '醇和绵甜，香味协调',
    isHeadOrTail: '酒身',
    storageTag: 'JS-20260614-002',
    recordTime: '2026-06-14 05:55:00',
    operator: '陈师傅',
  },
  {
    id: 'SEL004',
    batchId: 'BATCH001',
    stageName: '后段酒',
    stageOrder: 4,
    weightKg: 200,
    alcoholDegree: 55.3,
    measureTemp: 25,
    correctedDegree: 54.6,
    sensoryEval: '口味稍淡，回味较短',
    isHeadOrTail: '酒身',
    storageTag: 'JS-20260614-003',
    recordTime: '2026-06-14 06:05:00',
    operator: '陈师傅',
  },
  {
    id: 'SEL005',
    batchId: 'BATCH001',
    stageName: '酒尾',
    stageOrder: 5,
    weightKg: 120,
    alcoholDegree: 38.5,
    measureTemp: 25,
    correctedDegree: 37.8,
    sensoryEval: '酒味淡薄，杂味较重',
    isHeadOrTail: '酒尾',
    storageTag: 'JW-20260614-001',
    recordTime: '2026-06-14 06:10:00',
    operator: '陈师傅',
  },
  // BATCH002 摘酒记录
  {
    id: 'SEL006',
    batchId: 'BATCH002',
    stageName: '酒头',
    stageOrder: 1,
    weightKg: 60,
    alcoholDegree: 73.1,
    measureTemp: 24,
    correctedDegree: 72.5,
    sensoryEval: '香气冲鼻，味辣',
    isHeadOrTail: '酒头',
    storageTag: 'JT-20260616-001',
    recordTime: '2026-06-16 05:55:00',
    operator: '陈师傅',
  },
  {
    id: 'SEL007',
    batchId: 'BATCH002',
    stageName: '前段酒',
    stageOrder: 2,
    weightKg: 220,
    alcoholDegree: 67.5,
    measureTemp: 24,
    correctedDegree: 66.9,
    sensoryEval: '香气优雅，醇厚甘冽',
    isHeadOrTail: '酒身',
    storageTag: 'JS-20260616-001',
    recordTime: '2026-06-16 06:10:00',
    operator: '陈师傅',
  },
  {
    id: 'SEL008',
    batchId: 'BATCH002',
    stageName: '中段酒',
    stageOrder: 3,
    weightKg: 380,
    alcoholDegree: 61.5,
    measureTemp: 24,
    correctedDegree: 60.9,
    sensoryEval: '酒体醇厚，回味悠长',
    isHeadOrTail: '酒身',
    storageTag: 'JS-20260616-002',
    recordTime: '2026-06-16 06:28:00',
    operator: '陈师傅',
  },
  {
    id: 'SEL009',
    batchId: 'BATCH002',
    stageName: '后段酒',
    stageOrder: 4,
    weightKg: 240,
    alcoholDegree: 54.2,
    measureTemp: 24,
    correctedDegree: 53.6,
    sensoryEval: '醇和，略有杂味',
    isHeadOrTail: '酒身',
    storageTag: 'JS-20260616-003',
    recordTime: '2026-06-16 06:40:00',
    operator: '陈师傅',
  },
  {
    id: 'SEL010',
    batchId: 'BATCH002',
    stageName: '酒尾',
    stageOrder: 5,
    weightKg: 140,
    alcoholDegree: 37.2,
    measureTemp: 24,
    correctedDegree: 36.6,
    sensoryEval: '味淡，尾味较杂',
    isHeadOrTail: '酒尾',
    storageTag: 'JW-20260616-001',
    recordTime: '2026-06-16 06:45:00',
    operator: '陈师傅',
  },
];

// ==================== 基酒库存 Mock 数据 ====================

/**
 * 基酒库存列表
 */
export const mockBaseWineStocks: BaseWineStock[] = [
  {
    id: 'STOCK001',
    batchId: 'BATCH001',
    grade: '优等',
    weightKg: 180,
    jarNo: 'TT-A001',
    storageLocation: '1号酒库A区01排',
    stockInDate: '2026-06-14',
    alcoholDegree: 67.5,
    acidity: 1.52,
    esterContent: 4.28,
    remark: '前段酒，品质优良',
  },
  {
    id: 'STOCK002',
    batchId: 'BATCH001',
    grade: '特等',
    weightKg: 320,
    jarNo: 'TT-A002',
    storageLocation: '1号酒库A区01排',
    stockInDate: '2026-06-14',
    alcoholDegree: 62.1,
    acidity: 1.68,
    esterContent: 4.95,
    remark: '中段酒，特等品质',
  },
  {
    id: 'STOCK003',
    batchId: 'BATCH001',
    grade: '一级',
    weightKg: 200,
    jarNo: 'TT-A003',
    storageLocation: '1号酒库A区02排',
    stockInDate: '2026-06-14',
    alcoholDegree: 54.6,
    acidity: 1.42,
    esterContent: 3.85,
    remark: '后段酒',
  },
  {
    id: 'STOCK004',
    batchId: 'BATCH001',
    grade: '二级',
    weightKg: 50,
    jarNo: 'TT-B001',
    storageLocation: '2号酒库B区01排',
    stockInDate: '2026-06-14',
    alcoholDegree: 71.8,
    acidity: 2.15,
    esterContent: 5.12,
    remark: '酒头，另行储存',
  },
  {
    id: 'STOCK005',
    batchId: 'BATCH001',
    grade: '二级',
    weightKg: 120,
    jarNo: 'TT-B002',
    storageLocation: '2号酒库B区01排',
    stockInDate: '2026-06-14',
    alcoholDegree: 37.8,
    acidity: 0.95,
    esterContent: 2.48,
    remark: '酒尾，另行储存',
  },
  {
    id: 'STOCK006',
    batchId: 'BATCH002',
    grade: '优等',
    weightKg: 220,
    jarNo: 'TT-A004',
    storageLocation: '1号酒库A区02排',
    stockInDate: '2026-06-16',
    alcoholDegree: 66.9,
    acidity: 1.58,
    esterContent: 4.52,
    remark: '前段酒，品质优良',
  },
  {
    id: 'STOCK007',
    batchId: 'BATCH002',
    grade: '特等',
    weightKg: 380,
    jarNo: 'TT-A005',
    storageLocation: '1号酒库A区03排',
    stockInDate: '2026-06-16',
    alcoholDegree: 60.9,
    acidity: 1.72,
    esterContent: 5.08,
    remark: '中段酒，特等品质，推荐用于高端产品',
  },
  {
    id: 'STOCK008',
    batchId: 'BATCH002',
    grade: '一级',
    weightKg: 240,
    jarNo: 'TT-A006',
    storageLocation: '1号酒库A区03排',
    stockInDate: '2026-06-16',
    alcoholDegree: 53.6,
    acidity: 1.38,
    esterContent: 3.72,
    remark: '后段酒',
  },
];
