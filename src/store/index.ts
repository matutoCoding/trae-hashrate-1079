import { create } from 'zustand';

const STORAGE_KEY = 'baijiu-brewery-store-v1';

export interface ProductionBatch {
  id: string;
  batchNo: string;
  grainType: string;
  grainWeight: number;
  createDate: string;
  status: 'pending' | 'moistening' | 'steaming' | 'fermenting' | 'distilling' | 'completed';
  remark?: string;
}

export interface Pit {
  id: string;
  pitNo: string;
  age: number;
  location: string;
  status: 'idle' | 'fermenting' | 'cleaning';
  capacity: number;
  lastUseDate?: string;
  maintenanceRecords?: string[];
}

export interface MoisteningRecord {
  id: string;
  batchId: string;
  batchNo: string;
  soakStartTime: string;
  soakEndTime?: string;
  waterTemp: number;
  waterAmount: number;
  moistureBefore: number;
  moistureAfter?: number;
  inspector: string;
  inspectionNotes?: string;
  createDate: string;
}

export interface SteamingRecord {
  id: string;
  batchId: string;
  batchNo: string;
  retortNo: string;
  loadingStartTime: string;
  loadingEndTime?: string;
  steamPressure: number;
  steamingTemp: number;
  gelatinizationRate?: number;
  steamingDuration?: number;
  unloadingTime?: string;
  operator: string;
  notes?: string;
  createDate: string;
}

export interface FermentationPrepRecord {
  id: string;
  batchId: string;
  batchNo: string;
  pitId: string;
  pitNo: string;
  daquRatio: number;
  grainDistillersRatio: number;
  mixingUniformity: string;
  daquTemp: number;
  acidity: number;
  moisture: number;
  starchContent: number;
  entryTemp: number;
  entryDate: string;
  operator: string;
  notes?: string;
}

export interface FermentationRecord {
  id: string;
  batchId: string;
  batchNo: string;
  pitId: string;
  pitNo: string;
  daquRatio: number;
  grainDistillersRatio: number;
  mixingUniformity: string;
  daquTemp: number;
  acidity: number;
  moisture: number;
  starchContent: number;
  entryTemp: number;
  entryDate: string;
  sealingDate?: string;
  sealingThickness?: number;
  unsealingDate?: string;
  dailyTemps?: { date: string; temp: number }[];
  operator: string;
  notes?: string;
}

export interface DistillationRecord {
  id: string;
  batchId: string;
  batchNo: string;
  pitId: string;
  pitNo: string;
  startDate: string;
  retortNo: string;
  distillationOrder: number;
  steamPressure: number;
  distillationTemp: number;
  distillationDuration?: number;
  operator: string;
  notes?: string;
}

export interface LiquorCollectionRecord {
  id: string;
  batchId: string;
  batchNo: string;
  stageName: string;
  stageOrder?: number;
  weight: number;
  alcoholContent: number;
  tempCorrectedAlcohol?: number;
  convertedAlcohol?: number;
  sensoryEvaluation?: string;
  isHead?: boolean;
  isTail?: boolean;
  storageLocation?: string;
  operator: string;
  createDate: string;
}

export interface BaseLiquorInventory {
  id: string;
  batchId: string;
  batchNo: string;
  grade: 'superior' | 'first' | 'second' | 'third';
  weight: number;
  jarNo: string;
  storageLocation: string;
  entryDate: string;
  alcoholContent: number;
  evaluator: string;
  evaluationNotes?: string;
  currentStock: number;
}

interface StoreState {
  productionBatches: ProductionBatch[];
  pits: Pit[];
  moisteningRecords: MoisteningRecord[];
  steamingRecords: SteamingRecord[];
  fermentationPrepRecords: FermentationPrepRecord[];
  fermentationRecords: FermentationRecord[];
  distillationRecords: DistillationRecord[];
  liquorCollectionRecords: LiquorCollectionRecord[];
  baseLiquorInventories: BaseLiquorInventory[];

  addProductionBatch: (batch: Omit<ProductionBatch, 'id'>) => void;
  updateProductionBatch: (id: string, data: Partial<ProductionBatch>) => void;
  deleteProductionBatch: (id: string) => void;
  getProductionBatch: (id: string) => ProductionBatch | undefined;

  addPit: (pit: Omit<Pit, 'id'>) => void;
  updatePit: (id: string, data: Partial<Pit>) => void;
  deletePit: (id: string) => void;
  getPit: (id: string) => Pit | undefined;

  addMoisteningRecord: (record: Omit<MoisteningRecord, 'id'>) => void;
  updateMoisteningRecord: (id: string, data: Partial<MoisteningRecord>) => void;
  deleteMoisteningRecord: (id: string) => void;
  getMoisteningRecord: (id: string) => MoisteningRecord | undefined;
  getMoisteningRecordsByBatch: (batchId: string) => MoisteningRecord[];

  addSteamingRecord: (record: Omit<SteamingRecord, 'id'>) => void;
  updateSteamingRecord: (id: string, data: Partial<SteamingRecord>) => void;
  deleteSteamingRecord: (id: string) => void;
  getSteamingRecord: (id: string) => SteamingRecord | undefined;
  getSteamingRecordsByBatch: (batchId: string) => SteamingRecord[];

  addFermentationPrepRecord: (record: Omit<FermentationPrepRecord, 'id'>) => void;
  updateFermentationPrepRecord: (id: string, data: Partial<FermentationPrepRecord>) => void;
  deleteFermentationPrepRecord: (id: string) => void;
  getFermentationPrepRecord: (id: string) => FermentationPrepRecord | undefined;
  getFermentationPrepRecordsByBatch: (batchId: string) => FermentationPrepRecord[];

  addFermentationRecord: (record: Omit<FermentationRecord, 'id'>) => void;
  updateFermentationRecord: (id: string, data: Partial<FermentationRecord>) => void;
  deleteFermentationRecord: (id: string) => void;
  getFermentationRecord: (id: string) => FermentationRecord | undefined;
  getFermentationRecordsByBatch: (batchId: string) => FermentationRecord[];
  getFermentationRecordsByPit: (pitId: string) => FermentationRecord[];

  addDistillationRecord: (record: Omit<DistillationRecord, 'id'>) => void;
  updateDistillationRecord: (id: string, data: Partial<DistillationRecord>) => void;
  deleteDistillationRecord: (id: string) => void;
  getDistillationRecord: (id: string) => DistillationRecord | undefined;
  getDistillationRecordsByBatch: (batchId: string) => DistillationRecord[];

  addLiquorCollectionRecord: (record: Omit<LiquorCollectionRecord, 'id'>) => void;
  updateLiquorCollectionRecord: (id: string, data: Partial<LiquorCollectionRecord>) => void;
  deleteLiquorCollectionRecord: (id: string) => void;
  getLiquorCollectionRecord: (id: string) => LiquorCollectionRecord | undefined;
  getLiquorCollectionRecordsByBatch: (batchId: string) => LiquorCollectionRecord[];

  addBaseLiquorInventory: (inventory: Omit<BaseLiquorInventory, 'id'>) => void;
  updateBaseLiquorInventory: (id: string, data: Partial<BaseLiquorInventory>) => void;
  deleteBaseLiquorInventory: (id: string) => void;
  getBaseLiquorInventory: (id: string) => BaseLiquorInventory | undefined;
  getBaseLiquorInventoriesByBatch: (batchId: string) => BaseLiquorInventory[];

  resetAllData: () => void;
  importAllData: (data: any, mode: 'overwrite' | 'merge') => boolean;
  exportAllData: () => any;
}

const generateId = () => Math.random().toString(36).substring(2, 11);

const generateDailyTemps = (startDate: string, days: number): { date: string; temp: number }[] => {
  const result: { date: string; temp: number }[] = [];
  const start = new Date(startDate);
  for (let i = 0; i < days; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const dayFactor = Math.sin((i / days) * Math.PI);
    result.push({
      date: dateStr,
      temp: Math.round(20 + dayFactor * 14 + Math.random() * 3)
    });
  }
  return result;
};

const batchIds: string[] = [];
const pitIds: string[] = [];

const initBatches = (): ProductionBatch[] => {
  const batches: ProductionBatch[] = [
    {
      id: generateId(),
      batchNo: 'PC20260520001',
      grainType: '糯高粱',
      grainWeight: 500,
      createDate: '2026-05-20',
      status: 'completed',
      remark: '首批次生产'
    },
    {
      id: generateId(),
      batchNo: 'PC20260525002',
      grainType: '粳高粱',
      grainWeight: 480,
      createDate: '2026-05-25',
      status: 'completed',
      remark: ''
    },
    {
      id: generateId(),
      batchNo: 'PC20260530003',
      grainType: '糯高粱',
      grainWeight: 520,
      createDate: '2026-05-30',
      status: 'completed',
      remark: '夏季生产批次'
    },
    {
      id: generateId(),
      batchNo: 'PC20260603004',
      grainType: '混合',
      grainWeight: 550,
      createDate: '2026-06-03',
      status: 'completed',
      remark: ''
    },
    {
      id: generateId(),
      batchNo: 'PC20260607005',
      grainType: '糯高粱',
      grainWeight: 500,
      createDate: '2026-06-07',
      status: 'completed',
      remark: ''
    },
    {
      id: generateId(),
      batchNo: 'PC20260610006',
      grainType: '糯高粱',
      grainWeight: 500,
      createDate: '2026-06-10',
      status: 'fermenting',
      remark: ''
    },
    {
      id: generateId(),
      batchNo: 'PC20260612007',
      grainType: '粳高粱',
      grainWeight: 480,
      createDate: '2026-06-12',
      status: 'distilling',
      remark: ''
    },
    {
      id: generateId(),
      batchNo: 'PC20260614008',
      grainType: '糯高粱',
      grainWeight: 520,
      createDate: '2026-06-14',
      status: 'steaming',
      remark: ''
    },
    {
      id: generateId(),
      batchNo: 'PC20260615009',
      grainType: '混合',
      grainWeight: 550,
      createDate: '2026-06-15',
      status: 'moistening',
      remark: ''
    },
    {
      id: generateId(),
      batchNo: 'PC20260616010',
      grainType: '糯高粱',
      grainWeight: 500,
      createDate: '2026-06-16',
      status: 'pending',
      remark: '今日新批次'
    }
  ];
  batches.forEach((b) => batchIds.push(b.id));
  return batches;
};

const initPits = (): Pit[] => {
  const pits: Pit[] = [
    { id: generateId(), pitNo: 'J001', age: 30, location: 'A区-1排-1号', status: 'fermenting', capacity: 800, lastUseDate: '2026-06-10', maintenanceRecords: ['2026-03-15 窖泥维护'] },
    { id: generateId(), pitNo: 'J002', age: 28, location: 'A区-1排-2号', status: 'fermenting', capacity: 800, lastUseDate: '2026-06-07', maintenanceRecords: [] },
    { id: generateId(), pitNo: 'J003', age: 35, location: 'A区-1排-3号', status: 'cleaning', capacity: 800, lastUseDate: '2026-06-03', maintenanceRecords: ['2026-02-20 窖池修缮'] },
    { id: generateId(), pitNo: 'J004', age: 25, location: 'A区-2排-1号', status: 'fermenting', capacity: 750, lastUseDate: '2026-06-12', maintenanceRecords: [] },
    { id: generateId(), pitNo: 'J005', age: 32, location: 'A区-2排-2号', status: 'fermenting', capacity: 800, lastUseDate: '2026-06-14', maintenanceRecords: [] },
    { id: generateId(), pitNo: 'J006', age: 40, location: 'A区-2排-3号', status: 'idle', capacity: 850, lastUseDate: '2026-05-28', maintenanceRecords: ['2026-01-10 窖泥更换'] },
    { id: generateId(), pitNo: 'J007', age: 45, location: 'B区-1排-1号', status: 'idle', capacity: 900, lastUseDate: '2026-05-20', maintenanceRecords: ['2026-04-01 窖泥维护', '2026-02-15 池壁修复'] },
    { id: generateId(), pitNo: 'J008', age: 22, location: 'B区-1排-2号', status: 'cleaning', capacity: 700, lastUseDate: '2026-06-05', maintenanceRecords: [] }
  ];
  pits.forEach((p) => pitIds.push(p.id));
  return pits;
};

const initMoisteningRecords = (batches: ProductionBatch[]): MoisteningRecord[] => {
  return [
    {
      id: generateId(),
      batchId: batches[0].id,
      batchNo: batches[0].batchNo,
      soakStartTime: '2026-05-20 08:00',
      soakEndTime: '2026-05-20 16:00',
      waterTemp: 85,
      waterAmount: 600,
      moistureBefore: 13.5,
      moistureAfter: 38.2,
      inspector: '张班长',
      inspectionNotes: '润粮充分，水分达标',
      createDate: '2026-05-20'
    },
    {
      id: generateId(),
      batchId: batches[1].id,
      batchNo: batches[1].batchNo,
      soakStartTime: '2026-05-25 07:30',
      soakEndTime: '2026-05-25 15:30',
      waterTemp: 82,
      waterAmount: 580,
      moistureBefore: 13.2,
      moistureAfter: 37.5,
      inspector: '李班长',
      inspectionNotes: '正常',
      createDate: '2026-05-25'
    },
    {
      id: generateId(),
      batchId: batches[2].id,
      batchNo: batches[2].batchNo,
      soakStartTime: '2026-05-30 08:30',
      soakEndTime: '2026-05-30 17:00',
      waterTemp: 88,
      waterAmount: 620,
      moistureBefore: 12.8,
      moistureAfter: 39.0,
      inspector: '张班长',
      inspectionNotes: '夏季气温高，适当延长润粮时间',
      createDate: '2026-05-30'
    },
    {
      id: generateId(),
      batchId: batches[3].id,
      batchNo: batches[3].batchNo,
      soakStartTime: '2026-06-03 09:00',
      soakEndTime: '2026-06-03 17:30',
      waterTemp: 80,
      waterAmount: 650,
      moistureBefore: 14.0,
      moistureAfter: 38.5,
      inspector: '王班长',
      inspectionNotes: '混合粮，润粮效果良好',
      createDate: '2026-06-03'
    },
    {
      id: generateId(),
      batchId: batches[4].id,
      batchNo: batches[4].batchNo,
      soakStartTime: '2026-06-07 08:00',
      soakEndTime: '2026-06-07 16:30',
      waterTemp: 86,
      waterAmount: 600,
      moistureBefore: 13.6,
      moistureAfter: 38.8,
      inspector: '李班长',
      inspectionNotes: '正常',
      createDate: '2026-06-07'
    },
    {
      id: generateId(),
      batchId: batches[5].id,
      batchNo: batches[5].batchNo,
      soakStartTime: '2026-06-10 08:30',
      soakEndTime: '2026-06-10 17:00',
      waterTemp: 84,
      waterAmount: 600,
      moistureBefore: 13.4,
      moistureAfter: 38.0,
      inspector: '张班长',
      inspectionNotes: '',
      createDate: '2026-06-10'
    },
    {
      id: generateId(),
      batchId: batches[6].id,
      batchNo: batches[6].batchNo,
      soakStartTime: '2026-06-12 07:00',
      soakEndTime: '2026-06-12 15:00',
      waterTemp: 83,
      waterAmount: 580,
      moistureBefore: 13.8,
      moistureAfter: 37.2,
      inspector: '王班长',
      inspectionNotes: '',
      createDate: '2026-06-12'
    },
    {
      id: generateId(),
      batchId: batches[7].id,
      batchNo: batches[7].batchNo,
      soakStartTime: '2026-06-14 08:00',
      soakEndTime: '2026-06-14 16:00',
      waterTemp: 85,
      waterAmount: 620,
      moistureBefore: 13.0,
      moistureAfter: 38.5,
      inspector: '李班长',
      inspectionNotes: '',
      createDate: '2026-06-14'
    },
    {
      id: generateId(),
      batchId: batches[8].id,
      batchNo: batches[8].batchNo,
      soakStartTime: '2026-06-15 09:00',
      waterTemp: 88,
      waterAmount: 650,
      moistureBefore: 12.5,
      inspector: '张班长',
      createDate: '2026-06-15'
    },
    {
      id: generateId(),
      batchId: batches[9].id,
      batchNo: batches[9].batchNo,
      soakStartTime: '',
      waterTemp: 0,
      waterAmount: 0,
      moistureBefore: 0,
      inspector: '',
      createDate: '2026-06-16'
    }
  ];
};

const initSteamingRecords = (batches: ProductionBatch[]): SteamingRecord[] => {
  return [
    {
      id: generateId(),
      batchId: batches[0].id,
      batchNo: batches[0].batchNo,
      retortNo: '甑1号',
      loadingStartTime: '2026-05-21 06:00',
      loadingEndTime: '2026-05-21 07:30',
      steamPressure: 0.12,
      steamingTemp: 100,
      gelatinizationRate: 92,
      steamingDuration: 120,
      unloadingTime: '2026-05-21 09:30',
      operator: '王师傅',
      notes: '蒸煮正常',
      createDate: '2026-05-21'
    },
    {
      id: generateId(),
      batchId: batches[1].id,
      batchNo: batches[1].batchNo,
      retortNo: '甑2号',
      loadingStartTime: '2026-05-26 05:30',
      loadingEndTime: '2026-05-26 07:00',
      steamPressure: 0.11,
      steamingTemp: 99,
      gelatinizationRate: 90,
      steamingDuration: 110,
      unloadingTime: '2026-05-26 09:00',
      operator: '王师傅',
      notes: '正常',
      createDate: '2026-05-26'
    },
    {
      id: generateId(),
      batchId: batches[2].id,
      batchNo: batches[2].batchNo,
      retortNo: '甑1号',
      loadingStartTime: '2026-05-31 06:15',
      loadingEndTime: '2026-05-31 07:45',
      steamPressure: 0.13,
      steamingTemp: 101,
      gelatinizationRate: 93,
      steamingDuration: 125,
      unloadingTime: '2026-05-31 09:40',
      operator: '赵师傅',
      notes: '夏季蒸煮，适当延长糊化时间',
      createDate: '2026-05-31'
    },
    {
      id: generateId(),
      batchId: batches[3].id,
      batchNo: batches[3].batchNo,
      retortNo: '甑2号',
      loadingStartTime: '2026-06-04 05:45',
      loadingEndTime: '2026-06-04 07:15',
      steamPressure: 0.12,
      steamingTemp: 100,
      gelatinizationRate: 91,
      steamingDuration: 115,
      unloadingTime: '2026-06-04 09:10',
      operator: '王师傅',
      notes: '混合粮蒸煮正常',
      createDate: '2026-06-04'
    },
    {
      id: generateId(),
      batchId: batches[4].id,
      batchNo: batches[4].batchNo,
      retortNo: '甑1号',
      loadingStartTime: '2026-06-08 06:00',
      loadingEndTime: '2026-06-08 07:30',
      steamPressure: 0.12,
      steamingTemp: 100,
      gelatinizationRate: 92,
      steamingDuration: 120,
      unloadingTime: '2026-06-08 09:30',
      operator: '赵师傅',
      notes: '正常',
      createDate: '2026-06-08'
    },
    {
      id: generateId(),
      batchId: batches[5].id,
      batchNo: batches[5].batchNo,
      retortNo: '甑2号',
      loadingStartTime: '2026-06-11 06:30',
      loadingEndTime: '2026-06-11 08:00',
      steamPressure: 0.11,
      steamingTemp: 99,
      gelatinizationRate: 90,
      steamingDuration: 115,
      unloadingTime: '2026-06-11 09:50',
      operator: '王师傅',
      notes: '',
      createDate: '2026-06-11'
    },
    {
      id: generateId(),
      batchId: batches[6].id,
      batchNo: batches[6].batchNo,
      retortNo: '甑1号',
      loadingStartTime: '2026-06-13 05:00',
      loadingEndTime: '2026-06-13 06:30',
      steamPressure: 0.12,
      steamingTemp: 100,
      gelatinizationRate: 91,
      steamingDuration: 118,
      unloadingTime: '2026-06-13 08:45',
      operator: '赵师傅',
      notes: '',
      createDate: '2026-06-13'
    },
    {
      id: generateId(),
      batchId: batches[7].id,
      batchNo: batches[7].batchNo,
      retortNo: '甑2号',
      loadingStartTime: '2026-06-15 06:00',
      steamPressure: 0.1,
      steamingTemp: 85,
      operator: '王师傅',
      createDate: '2026-06-15'
    }
  ];
};

const initFermentationPrepRecords = (batches: ProductionBatch[], pits: Pit[]): FermentationPrepRecord[] => {
  return [
    {
      id: generateId(),
      batchId: batches[0].id,
      batchNo: batches[0].batchNo,
      pitId: pits[2].id,
      pitNo: pits[2].pitNo,
      daquRatio: 22,
      grainDistillersRatio: 1.2,
      mixingUniformity: '良好',
      daquTemp: 28,
      acidity: 1.8,
      moisture: 58,
      starchContent: 18,
      entryTemp: 22,
      entryDate: '2026-05-21',
      operator: '张班长',
      notes: '配糟入窖正常'
    },
    {
      id: generateId(),
      batchId: batches[1].id,
      batchNo: batches[1].batchNo,
      pitId: pits[1].id,
      pitNo: pits[1].pitNo,
      daquRatio: 21,
      grainDistillersRatio: 1.3,
      mixingUniformity: '良好',
      daquTemp: 27,
      acidity: 1.7,
      moisture: 57,
      starchContent: 17.5,
      entryTemp: 21,
      entryDate: '2026-05-26',
      operator: '李班长',
      notes: '配糟入窖正常'
    },
    {
      id: generateId(),
      batchId: batches[2].id,
      batchNo: batches[2].batchNo,
      pitId: pits[3].id,
      pitNo: pits[3].pitNo,
      daquRatio: 23,
      grainDistillersRatio: 1.1,
      mixingUniformity: '良好',
      daquTemp: 29,
      acidity: 1.9,
      moisture: 59,
      starchContent: 18.5,
      entryTemp: 23,
      entryDate: '2026-05-31',
      operator: '张班长',
      notes: '夏季入窖温度稍高，已加强监控'
    },
    {
      id: generateId(),
      batchId: batches[3].id,
      batchNo: batches[3].batchNo,
      pitId: pits[0].id,
      pitNo: pits[0].pitNo,
      daquRatio: 22,
      grainDistillersRatio: 1.25,
      mixingUniformity: '良好',
      daquTemp: 28,
      acidity: 1.75,
      moisture: 58.5,
      starchContent: 17,
      entryTemp: 22,
      entryDate: '2026-06-04',
      operator: '王班长',
      notes: '混合粮配糟'
    },
    {
      id: generateId(),
      batchId: batches[4].id,
      batchNo: batches[4].batchNo,
      pitId: pits[4].id,
      pitNo: pits[4].pitNo,
      daquRatio: 22,
      grainDistillersRatio: 1.2,
      mixingUniformity: '优秀',
      daquTemp: 28,
      acidity: 1.85,
      moisture: 58,
      starchContent: 18,
      entryTemp: 22,
      entryDate: '2026-06-08',
      operator: '李班长',
      notes: ''
    },
    {
      id: generateId(),
      batchId: batches[5].id,
      batchNo: batches[5].batchNo,
      pitId: pits[0].id,
      pitNo: pits[0].pitNo,
      daquRatio: 22,
      grainDistillersRatio: 1.2,
      mixingUniformity: '良好',
      daquTemp: 29,
      acidity: 1.7,
      moisture: 57,
      starchContent: 18.5,
      entryTemp: 23,
      entryDate: '2026-06-11',
      operator: '李班长',
      notes: ''
    }
  ];
};

const initFermentationRecords = (batches: ProductionBatch[], pits: Pit[]): FermentationRecord[] => {
  return [
    {
      id: generateId(),
      batchId: batches[0].id,
      batchNo: batches[0].batchNo,
      pitId: pits[2].id,
      pitNo: pits[2].pitNo,
      daquRatio: 22,
      grainDistillersRatio: 1.2,
      mixingUniformity: '良好',
      daquTemp: 28,
      acidity: 1.8,
      moisture: 58,
      starchContent: 18,
      entryTemp: 22,
      entryDate: '2026-05-21',
      sealingDate: '2026-05-22',
      sealingThickness: 10,
      unsealingDate: '2026-06-12',
      dailyTemps: generateDailyTemps('2026-05-22', 22),
      operator: '张班长',
      notes: '发酵正常'
    },
    {
      id: generateId(),
      batchId: batches[1].id,
      batchNo: batches[1].batchNo,
      pitId: pits[1].id,
      pitNo: pits[1].pitNo,
      daquRatio: 21,
      grainDistillersRatio: 1.3,
      mixingUniformity: '良好',
      daquTemp: 27,
      acidity: 1.7,
      moisture: 57,
      starchContent: 17.5,
      entryTemp: 21,
      entryDate: '2026-05-26',
      sealingDate: '2026-05-27',
      sealingThickness: 10,
      unsealingDate: '2026-06-16',
      dailyTemps: generateDailyTemps('2026-05-27', 20),
      operator: '李班长',
      notes: '发酵正常'
    },
    {
      id: generateId(),
      batchId: batches[2].id,
      batchNo: batches[2].batchNo,
      pitId: pits[3].id,
      pitNo: pits[3].pitNo,
      daquRatio: 23,
      grainDistillersRatio: 1.1,
      mixingUniformity: '良好',
      daquTemp: 29,
      acidity: 1.9,
      moisture: 59,
      starchContent: 18.5,
      entryTemp: 23,
      entryDate: '2026-05-31',
      sealingDate: '2026-06-01',
      sealingThickness: 12,
      dailyTemps: generateDailyTemps('2026-06-01', 16),
      operator: '张班长',
      notes: '夏季入窖温度稍高，已加强监控'
    },
    {
      id: generateId(),
      batchId: batches[3].id,
      batchNo: batches[3].batchNo,
      pitId: pits[0].id,
      pitNo: pits[0].pitNo,
      daquRatio: 22,
      grainDistillersRatio: 1.25,
      mixingUniformity: '良好',
      daquTemp: 28,
      acidity: 1.75,
      moisture: 58.5,
      starchContent: 17,
      entryTemp: 22,
      entryDate: '2026-06-04',
      sealingDate: '2026-06-05',
      sealingThickness: 10,
      dailyTemps: generateDailyTemps('2026-06-05', 12),
      operator: '王班长',
      notes: '混合粮发酵'
    },
    {
      id: generateId(),
      batchId: batches[4].id,
      batchNo: batches[4].batchNo,
      pitId: pits[4].id,
      pitNo: pits[4].pitNo,
      daquRatio: 22,
      grainDistillersRatio: 1.2,
      mixingUniformity: '优秀',
      daquTemp: 28,
      acidity: 1.85,
      moisture: 58,
      starchContent: 18,
      entryTemp: 22,
      entryDate: '2026-06-08',
      sealingDate: '2026-06-09',
      sealingThickness: 10,
      dailyTemps: generateDailyTemps('2026-06-09', 8),
      operator: '李班长',
      notes: ''
    },
    {
      id: generateId(),
      batchId: batches[5].id,
      batchNo: batches[5].batchNo,
      pitId: pits[0].id,
      pitNo: pits[0].pitNo,
      daquRatio: 22,
      grainDistillersRatio: 1.2,
      mixingUniformity: '良好',
      daquTemp: 29,
      acidity: 1.7,
      moisture: 57,
      starchContent: 18.5,
      entryTemp: 23,
      entryDate: '2026-06-11',
      sealingDate: '2026-06-12',
      sealingThickness: 10,
      dailyTemps: generateDailyTemps('2026-06-12', 5),
      operator: '李班长',
      notes: ''
    },
    {
      id: generateId(),
      batchId: batches[6].id,
      batchNo: batches[6].batchNo,
      pitId: pits[3].id,
      pitNo: pits[3].pitNo,
      daquRatio: 22,
      grainDistillersRatio: 1.2,
      mixingUniformity: '良好',
      daquTemp: 28,
      acidity: 1.8,
      moisture: 58,
      starchContent: 18,
      entryTemp: 22,
      entryDate: '2026-06-13',
      sealingDate: '2026-06-14',
      sealingThickness: 10,
      dailyTemps: [
        { date: '2026-06-14', temp: 22 },
        { date: '2026-06-15', temp: 24 },
        { date: '2026-06-16', temp: 27 }
      ],
      operator: '张班长',
      notes: ''
    },
    {
      id: generateId(),
      batchId: batches[7].id,
      batchNo: batches[7].batchNo,
      pitId: pits[1].id,
      pitNo: pits[1].pitNo,
      daquRatio: 23,
      grainDistillersRatio: 1.15,
      mixingUniformity: '良好',
      daquTemp: 30,
      acidity: 1.9,
      moisture: 59,
      starchContent: 19,
      entryTemp: 24,
      entryDate: '2026-06-15',
      operator: '王班长',
      notes: '等待封窖'
    }
  ];
};

const initDistillationRecords = (batches: ProductionBatch[], pits: Pit[]): DistillationRecord[] => {
  return [
    {
      id: generateId(),
      batchId: batches[0].id,
      batchNo: batches[0].batchNo,
      pitId: pits[2].id,
      pitNo: pits[2].pitNo,
      startDate: '2026-06-12',
      retortNo: '甑1号',
      distillationOrder: 1,
      steamPressure: 0.1,
      distillationTemp: 98,
      distillationDuration: 180,
      operator: '王师傅',
      notes: '首蒸顺利'
    },
    {
      id: generateId(),
      batchId: batches[1].id,
      batchNo: batches[1].batchNo,
      pitId: pits[1].id,
      pitNo: pits[1].pitNo,
      startDate: '2026-06-16',
      retortNo: '甑2号',
      distillationOrder: 1,
      steamPressure: 0.09,
      distillationTemp: 97,
      distillationDuration: 175,
      operator: '赵师傅',
      notes: ''
    },
    {
      id: generateId(),
      batchId: batches[2].id,
      batchNo: batches[2].batchNo,
      pitId: pits[3].id,
      pitNo: pits[3].pitNo,
      startDate: '2026-06-15',
      retortNo: '甑1号',
      distillationOrder: 1,
      steamPressure: 0.1,
      distillationTemp: 98,
      distillationDuration: 185,
      operator: '王师傅',
      notes: '夏季发酵充分，出酒率高'
    },
    {
      id: generateId(),
      batchId: batches[3].id,
      batchNo: batches[3].batchNo,
      pitId: pits[0].id,
      pitNo: pits[0].pitNo,
      startDate: '2026-06-14',
      retortNo: '甑2号',
      distillationOrder: 1,
      steamPressure: 0.1,
      distillationTemp: 97,
      distillationDuration: 170,
      operator: '赵师傅',
      notes: '混合粮蒸馏'
    },
    {
      id: generateId(),
      batchId: batches[4].id,
      batchNo: batches[4].batchNo,
      pitId: pits[4].id,
      pitNo: pits[4].pitNo,
      startDate: '2026-06-16',
      retortNo: '甑1号',
      distillationOrder: 1,
      steamPressure: 0.095,
      distillationTemp: 98,
      distillationDuration: 180,
      operator: '王师傅',
      notes: ''
    },
    {
      id: generateId(),
      batchId: batches[5].id,
      batchNo: batches[5].batchNo,
      pitId: pits[5].id,
      pitNo: pits[5].pitNo,
      startDate: '2026-06-15',
      retortNo: '甑2号',
      distillationOrder: 1,
      steamPressure: 0.1,
      distillationTemp: 97,
      operator: '赵师傅',
      notes: '蒸馏进行中'
    },
    {
      id: generateId(),
      batchId: batches[6].id,
      batchNo: batches[6].batchNo,
      pitId: pits[3].id,
      pitNo: pits[3].pitNo,
      startDate: '2026-06-16',
      retortNo: '甑1号',
      distillationOrder: 1,
      steamPressure: 0.08,
      distillationTemp: 90,
      operator: '王师傅',
      notes: '刚开始蒸馏'
    }
  ];
};

const initLiquorCollectionRecords = (batches: ProductionBatch[]): LiquorCollectionRecord[] => {
  const records: LiquorCollectionRecord[] = [];
  const batchData = [
    { batchIdx: 0, date: '2026-06-12', operator: '张班长' },
    { batchIdx: 1, date: '2026-06-16', operator: '李班长' },
    { batchIdx: 2, date: '2026-06-15', operator: '张班长' },
    { batchIdx: 3, date: '2026-06-14', operator: '王班长' },
    { batchIdx: 4, date: '2026-06-16', operator: '李班长' }
  ];

  const stages = [
    { name: '酒头', weight: 5, alcohol: 75, isHead: true, isTail: false, sensory: '香气浓郁，口味暴辣', storage: '酒头专用区' },
    { name: '前段酒', weight: 60, alcohol: 68, isHead: false, isTail: false, sensory: '香气浓郁，口感醇厚', storage: '优等酒区' },
    { name: '中段酒', weight: 80, alcohol: 62, isHead: false, isTail: false, sensory: '绵甜爽净，诸味协调', storage: '特等酒区' },
    { name: '后段酒', weight: 30, alcohol: 52, isHead: false, isTail: false, sensory: '口味稍淡', storage: '一级酒区' },
    { name: '酒尾', weight: 15, alcohol: 28, isHead: false, isTail: true, sensory: '尾味较杂', storage: '酒尾专用区' }
  ];

  batchData.forEach((bd, bi) => {
    stages.forEach((stage, si) => {
      records.push({
        id: generateId(),
        batchId: batches[bd.batchIdx].id,
        batchNo: batches[bd.batchIdx].batchNo,
        stageName: stage.name,
        weight: stage.weight + (bi % 3) * 5,
        alcoholContent: stage.alcohol + (Math.random() * 2 - 1),
        tempCorrectedAlcohol: stage.alcohol - 0.5 + (Math.random() * 0.5 - 0.25),
        convertedAlcohol: stage.alcohol - 3 + (Math.random() * 2 - 1),
        sensoryEvaluation: stage.sensory,
        isHead: stage.isHead,
        isTail: stage.isTail,
        storageLocation: `${stage.storage}-${bi + 1}号坛`,
        operator: bd.operator,
        createDate: bd.date
      });
    });
  });

  return records;
};

const initBaseLiquorInventories = (batches: ProductionBatch[]): BaseLiquorInventory[] => {
  return [
    {
      id: generateId(),
      batchId: batches[0].id,
      batchNo: batches[0].batchNo,
      grade: 'superior',
      weight: 60,
      jarNo: 'T-特级-001',
      storageLocation: '特级酒库-A区-1排',
      entryDate: '2026-06-13',
      alcoholContent: 65,
      evaluator: '陈评酒师',
      evaluationNotes: '酱香型突出，酒体醇厚，空杯留香持久',
      currentStock: 60
    },
    {
      id: generateId(),
      batchId: batches[0].id,
      batchNo: batches[0].batchNo,
      grade: 'first',
      weight: 80,
      jarNo: 'T-一级-001',
      storageLocation: '一级酒库-A区-1排',
      entryDate: '2026-06-13',
      alcoholContent: 60,
      evaluator: '陈评酒师',
      evaluationNotes: '香气较浓，口感纯正',
      currentStock: 80
    },
    {
      id: generateId(),
      batchId: batches[0].id,
      batchNo: batches[0].batchNo,
      grade: 'second',
      weight: 30,
      jarNo: 'T-二级-001',
      storageLocation: '二级酒库-A区-1排',
      entryDate: '2026-06-13',
      alcoholContent: 42,
      evaluator: '陈评酒师',
      evaluationNotes: '风味一般，可用于勾兑',
      currentStock: 30
    },
    {
      id: generateId(),
      batchId: batches[1].id,
      batchNo: batches[1].batchNo,
      grade: 'superior',
      weight: 65,
      jarNo: 'T-特级-002',
      storageLocation: '特级酒库-A区-2排',
      entryDate: '2026-06-16',
      alcoholContent: 64,
      evaluator: '陈评酒师',
      evaluationNotes: '窖香优雅，绵甜爽净',
      currentStock: 65
    },
    {
      id: generateId(),
      batchId: batches[1].id,
      batchNo: batches[1].batchNo,
      grade: 'first',
      weight: 75,
      jarNo: 'T-一级-002',
      storageLocation: '一级酒库-A区-2排',
      entryDate: '2026-06-16',
      alcoholContent: 59,
      evaluator: '陈评酒师',
      evaluationNotes: '酒体协调，尾净爽口',
      currentStock: 75
    },
    {
      id: generateId(),
      batchId: batches[2].id,
      batchNo: batches[2].batchNo,
      grade: 'superior',
      weight: 70,
      jarNo: 'T-特级-003',
      storageLocation: '特级酒库-B区-1排',
      entryDate: '2026-06-15',
      alcoholContent: 66,
      evaluator: '李评酒师',
      evaluationNotes: '夏季发酵充分，品质优良',
      currentStock: 70
    },
    {
      id: generateId(),
      batchId: batches[2].id,
      batchNo: batches[2].batchNo,
      grade: 'first',
      weight: 85,
      jarNo: 'T-一级-003',
      storageLocation: '一级酒库-B区-1排',
      entryDate: '2026-06-15',
      alcoholContent: 61,
      evaluator: '李评酒师',
      evaluationNotes: '口感醇厚，回味较长',
      currentStock: 85
    },
    {
      id: generateId(),
      batchId: batches[3].id,
      batchNo: batches[3].batchNo,
      grade: 'first',
      weight: 70,
      jarNo: 'T-一级-004',
      storageLocation: '一级酒库-B区-2排',
      entryDate: '2026-06-14',
      alcoholContent: 60,
      evaluator: '陈评酒师',
      evaluationNotes: '混合粮酿制，风味独特',
      currentStock: 70
    },
    {
      id: generateId(),
      batchId: batches[3].id,
      batchNo: batches[3].batchNo,
      grade: 'second',
      weight: 40,
      jarNo: 'T-二级-002',
      storageLocation: '二级酒库-B区-1排',
      entryDate: '2026-06-14',
      alcoholContent: 45,
      evaluator: '陈评酒师',
      evaluationNotes: '一般，可作调味酒',
      currentStock: 40
    },
    {
      id: generateId(),
      batchId: batches[4].id,
      batchNo: batches[4].batchNo,
      grade: 'superior',
      weight: 68,
      jarNo: 'T-特级-004',
      storageLocation: '特级酒库-A区-3排',
      entryDate: '2026-06-16',
      alcoholContent: 65,
      evaluator: '李评酒师',
      evaluationNotes: '品质优秀，推荐用于高端产品',
      currentStock: 68
    }
  ];
};

interface PersistedState {
  productionBatches: ProductionBatch[];
  pits: Pit[];
  moisteningRecords: MoisteningRecord[];
  steamingRecords: SteamingRecord[];
  fermentationPrepRecords: FermentationPrepRecord[];
  fermentationRecords: FermentationRecord[];
  distillationRecords: DistillationRecord[];
  liquorCollectionRecords: LiquorCollectionRecord[];
  baseLiquorInventories: BaseLiquorInventory[];
}

const persistToStorage = (state: StoreState) => {
  try {
    const data: PersistedState = {
      productionBatches: state.productionBatches,
      pits: state.pits,
      moisteningRecords: state.moisteningRecords,
      steamingRecords: state.steamingRecords,
      fermentationPrepRecords: state.fermentationPrepRecords,
      fermentationRecords: state.fermentationRecords,
      distillationRecords: state.distillationRecords,
      liquorCollectionRecords: state.liquorCollectionRecords,
      baseLiquorInventories: state.baseLiquorInventories
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to persist store to localStorage:', e);
  }
};

const getInitialData = (): PersistedState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as PersistedState;
      if (parsed && Array.isArray(parsed.productionBatches)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load store from localStorage:', e);
  }

  const initialProductionBatches = initBatches();
  const initialPits = initPits();
  return {
    productionBatches: initialProductionBatches,
    pits: initialPits,
    moisteningRecords: initMoisteningRecords(initialProductionBatches),
    steamingRecords: initSteamingRecords(initialProductionBatches),
    fermentationPrepRecords: initFermentationPrepRecords(initialProductionBatches, initialPits),
    fermentationRecords: initFermentationRecords(initialProductionBatches, initialPits),
    distillationRecords: initDistillationRecords(initialProductionBatches, initialPits),
    liquorCollectionRecords: initLiquorCollectionRecords(initialProductionBatches),
    baseLiquorInventories: initBaseLiquorInventories(initialProductionBatches)
  };
};

const initialData = getInitialData();

export const useStore = create<StoreState>((set, get) => ({
  productionBatches: initialData.productionBatches,
  pits: initialData.pits,
  moisteningRecords: initialData.moisteningRecords,
  steamingRecords: initialData.steamingRecords,
  fermentationPrepRecords: initialData.fermentationPrepRecords,
  fermentationRecords: initialData.fermentationRecords,
  distillationRecords: initialData.distillationRecords,
  liquorCollectionRecords: initialData.liquorCollectionRecords,
  baseLiquorInventories: initialData.baseLiquorInventories,

  addProductionBatch: (batch) => {
    set((state) => ({ productionBatches: [...state.productionBatches, { ...batch, id: generateId() }] }));
    persistToStorage(get());
  },
  updateProductionBatch: (id, data) => {
    set((state) => ({
      productionBatches: state.productionBatches.map((b) => (b.id === id ? { ...b, ...data } : b))
    }));
    persistToStorage(get());
  },
  deleteProductionBatch: (id) => {
    set((state) => ({ productionBatches: state.productionBatches.filter((b) => b.id !== id) }));
    persistToStorage(get());
  },
  getProductionBatch: (id) => get().productionBatches.find((b) => b.id === id),

  addPit: (pit) => {
    set((state) => ({ pits: [...state.pits, { ...pit, id: generateId() }] }));
    persistToStorage(get());
  },
  updatePit: (id, data) => {
    set((state) => ({ pits: state.pits.map((p) => (p.id === id ? { ...p, ...data } : p)) }));
    persistToStorage(get());
  },
  deletePit: (id) => {
    set((state) => ({ pits: state.pits.filter((p) => p.id !== id) }));
    persistToStorage(get());
  },
  getPit: (id) => get().pits.find((p) => p.id === id),

  addMoisteningRecord: (record) => {
    set((state) => ({ moisteningRecords: [...state.moisteningRecords, { ...record, id: generateId() }] }));
    persistToStorage(get());
  },
  updateMoisteningRecord: (id, data) => {
    set((state) => ({
      moisteningRecords: state.moisteningRecords.map((r) => (r.id === id ? { ...r, ...data } : r))
    }));
    persistToStorage(get());
  },
  deleteMoisteningRecord: (id) => {
    set((state) => ({ moisteningRecords: state.moisteningRecords.filter((r) => r.id !== id) }));
    persistToStorage(get());
  },
  getMoisteningRecord: (id) => get().moisteningRecords.find((r) => r.id === id),
  getMoisteningRecordsByBatch: (batchId) => get().moisteningRecords.filter((r) => r.batchId === batchId),

  addSteamingRecord: (record) => {
    set((state) => ({ steamingRecords: [...state.steamingRecords, { ...record, id: generateId() }] }));
    persistToStorage(get());
  },
  updateSteamingRecord: (id, data) => {
    set((state) => ({
      steamingRecords: state.steamingRecords.map((r) => (r.id === id ? { ...r, ...data } : r))
    }));
    persistToStorage(get());
  },
  deleteSteamingRecord: (id) => {
    set((state) => ({ steamingRecords: state.steamingRecords.filter((r) => r.id !== id) }));
    persistToStorage(get());
  },
  getSteamingRecord: (id) => get().steamingRecords.find((r) => r.id === id),
  getSteamingRecordsByBatch: (batchId) => get().steamingRecords.filter((r) => r.batchId === batchId),

  addFermentationPrepRecord: (record) => {
    set((state) => ({ fermentationPrepRecords: [...state.fermentationPrepRecords, { ...record, id: generateId() }] }));
    persistToStorage(get());
  },
  updateFermentationPrepRecord: (id, data) => {
    set((state) => ({
      fermentationPrepRecords: state.fermentationPrepRecords.map((r) => (r.id === id ? { ...r, ...data } : r))
    }));
    persistToStorage(get());
  },
  deleteFermentationPrepRecord: (id) => {
    set((state) => ({ fermentationPrepRecords: state.fermentationPrepRecords.filter((r) => r.id !== id) }));
    persistToStorage(get());
  },
  getFermentationPrepRecord: (id) => get().fermentationPrepRecords.find((r) => r.id === id),
  getFermentationPrepRecordsByBatch: (batchId) => get().fermentationPrepRecords.filter((r) => r.batchId === batchId),

  addFermentationRecord: (record) => {
    set((state) => ({ fermentationRecords: [...state.fermentationRecords, { ...record, id: generateId() }] }));
    persistToStorage(get());
  },
  updateFermentationRecord: (id, data) => {
    set((state) => ({
      fermentationRecords: state.fermentationRecords.map((r) => (r.id === id ? { ...r, ...data } : r))
    }));
    persistToStorage(get());
  },
  deleteFermentationRecord: (id) => {
    set((state) => ({ fermentationRecords: state.fermentationRecords.filter((r) => r.id !== id) }));
    persistToStorage(get());
  },
  getFermentationRecord: (id) => get().fermentationRecords.find((r) => r.id === id),
  getFermentationRecordsByBatch: (batchId) => get().fermentationRecords.filter((r) => r.batchId === batchId),
  getFermentationRecordsByPit: (pitId) => get().fermentationRecords.filter((r) => r.pitId === pitId),

  addDistillationRecord: (record) => {
    set((state) => ({ distillationRecords: [...state.distillationRecords, { ...record, id: generateId() }] }));
    persistToStorage(get());
  },
  updateDistillationRecord: (id, data) => {
    set((state) => ({
      distillationRecords: state.distillationRecords.map((r) => (r.id === id ? { ...r, ...data } : r))
    }));
    persistToStorage(get());
  },
  deleteDistillationRecord: (id) => {
    set((state) => ({ distillationRecords: state.distillationRecords.filter((r) => r.id !== id) }));
    persistToStorage(get());
  },
  getDistillationRecord: (id) => get().distillationRecords.find((r) => r.id === id),
  getDistillationRecordsByBatch: (batchId) => get().distillationRecords.filter((r) => r.batchId === batchId),

  addLiquorCollectionRecord: (record) => {
    set((state) => ({
      liquorCollectionRecords: [...state.liquorCollectionRecords, { ...record, id: generateId() }]
    }));
    persistToStorage(get());
  },
  updateLiquorCollectionRecord: (id, data) => {
    set((state) => ({
      liquorCollectionRecords: state.liquorCollectionRecords.map((r) => (r.id === id ? { ...r, ...data } : r))
    }));
    persistToStorage(get());
  },
  deleteLiquorCollectionRecord: (id) => {
    set((state) => ({ liquorCollectionRecords: state.liquorCollectionRecords.filter((r) => r.id !== id) }));
    persistToStorage(get());
  },
  getLiquorCollectionRecord: (id) => get().liquorCollectionRecords.find((r) => r.id === id),
  getLiquorCollectionRecordsByBatch: (batchId) =>
    get().liquorCollectionRecords.filter((r) => r.batchId === batchId),

  addBaseLiquorInventory: (inventory) => {
    set((state) => ({
      baseLiquorInventories: [...state.baseLiquorInventories, { ...inventory, id: generateId() }]
    }));
    persistToStorage(get());
  },
  updateBaseLiquorInventory: (id, data) => {
    set((state) => ({
      baseLiquorInventories: state.baseLiquorInventories.map((i) => (i.id === id ? { ...i, ...data } : i))
    }));
    persistToStorage(get());
  },
  deleteBaseLiquorInventory: (id) => {
    set((state) => ({ baseLiquorInventories: state.baseLiquorInventories.filter((i) => i.id !== id) }));
    persistToStorage(get());
  },
  getBaseLiquorInventory: (id) => get().baseLiquorInventories.find((i) => i.id === id),
  getBaseLiquorInventoriesByBatch: (batchId) =>
    get().baseLiquorInventories.filter((i) => i.batchId === batchId),

  resetAllData: () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.error('Failed to clear localStorage:', e);
    }
    batchIds.length = 0;
    pitIds.length = 0;
    const freshBatches = initBatches();
    const freshPits = initPits();
    set({
      productionBatches: freshBatches,
      pits: freshPits,
      moisteningRecords: initMoisteningRecords(freshBatches),
      steamingRecords: initSteamingRecords(freshBatches),
      fermentationPrepRecords: initFermentationPrepRecords(freshBatches, freshPits),
      fermentationRecords: initFermentationRecords(freshBatches, freshPits),
      distillationRecords: initDistillationRecords(freshBatches, freshPits),
      liquorCollectionRecords: initLiquorCollectionRecords(freshBatches),
      baseLiquorInventories: initBaseLiquorInventories(freshBatches)
    });
  },

  exportAllData: () => {
    const state = get();
    return {
      productionBatches: state.productionBatches,
      pits: state.pits,
      moisteningRecords: state.moisteningRecords,
      steamingRecords: state.steamingRecords,
      fermentationPrepRecords: state.fermentationPrepRecords,
      fermentationRecords: state.fermentationRecords,
      distillationRecords: state.distillationRecords,
      liquorCollectionRecords: state.liquorCollectionRecords,
      baseLiquorInventories: state.baseLiquorInventories
    };
  },

  importAllData: (data: any, mode: 'overwrite' | 'merge'): boolean => {
    const arrayKeys = [
      'productionBatches',
      'pits',
      'moisteningRecords',
      'steamingRecords',
      'fermentationPrepRecords',
      'fermentationRecords',
      'distillationRecords',
      'liquorCollectionRecords',
      'baseLiquorInventories'
    ] as const;

    if (!data || typeof data !== 'object') {
      return false;
    }

    for (const key of arrayKeys) {
      if (!Array.isArray(data[key])) {
        return false;
      }
    }

    if (mode === 'overwrite') {
      const newState: any = {};
      for (const key of arrayKeys) {
        newState[key] = data[key];
      }
      set(newState);
      persistToStorage(get());
      return true;
    } else {
      const state = get();
      const newState: any = {};
      for (const key of arrayKeys) {
        const existing = (state as any)[key] as any[];
        const incoming = data[key] as any[];
        const idMap = new Map<string, any>();
        for (const item of existing) {
          if (item.id) {
            idMap.set(item.id, item);
          }
        }
        for (const item of incoming) {
          if (item.id) {
            idMap.set(item.id, item);
          }
        }
        newState[key] = Array.from(idMap.values());
      }
      set(newState);
      persistToStorage(get());
      return true;
    }
  }
}));