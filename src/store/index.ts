import { create } from 'zustand';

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
  fermentationRecords: FermentationRecord[];
  distillationRecords: DistillationRecord[];
  liquorCollectionRecords: LiquorCollectionRecord[];
  baseLiquorInventories: BaseLiquorInventory[];

  addProductionBatch: (batch: Omit<ProductionBatch, 'id'>) => void;
  updateProductionBatch: (id: string, data: Partial<ProductionBatch>) => void;
  deleteProductionBatch: (id: string) => void;

  addPit: (pit: Omit<Pit, 'id'>) => void;
  updatePit: (id: string, data: Partial<Pit>) => void;
  deletePit: (id: string) => void;

  addMoisteningRecord: (record: Omit<MoisteningRecord, 'id'>) => void;
  updateMoisteningRecord: (id: string, data: Partial<MoisteningRecord>) => void;
  deleteMoisteningRecord: (id: string) => void;

  addSteamingRecord: (record: Omit<SteamingRecord, 'id'>) => void;
  updateSteamingRecord: (id: string, data: Partial<SteamingRecord>) => void;
  deleteSteamingRecord: (id: string) => void;

  addFermentationRecord: (record: Omit<FermentationRecord, 'id'>) => void;
  updateFermentationRecord: (id: string, data: Partial<FermentationRecord>) => void;
  deleteFermentationRecord: (id: string) => void;

  addDistillationRecord: (record: Omit<DistillationRecord, 'id'>) => void;
  updateDistillationRecord: (id: string, data: Partial<DistillationRecord>) => void;
  deleteDistillationRecord: (id: string) => void;

  addLiquorCollectionRecord: (record: Omit<LiquorCollectionRecord, 'id'>) => void;
  updateLiquorCollectionRecord: (id: string, data: Partial<LiquorCollectionRecord>) => void;
  deleteLiquorCollectionRecord: (id: string) => void;

  addBaseLiquorInventory: (inventory: Omit<BaseLiquorInventory, 'id'>) => void;
  updateBaseLiquorInventory: (id: string, data: Partial<BaseLiquorInventory>) => void;
  deleteBaseLiquorInventory: (id: string) => void;
}

const generateId = () => Math.random().toString(36).substring(2, 11);

export const useStore = create<StoreState>((set) => ({
  productionBatches: [
    {
      id: generateId(),
      batchNo: 'PC20260601001',
      grainType: '糯高粱',
      grainWeight: 500,
      createDate: '2026-06-01',
      status: 'completed',
      remark: '首批次生产'
    },
    {
      id: generateId(),
      batchNo: 'PC20260610002',
      grainType: '糯高粱',
      grainWeight: 500,
      createDate: '2026-06-10',
      status: 'fermenting',
      remark: ''
    },
    {
      id: generateId(),
      batchNo: 'PC20260615003',
      grainType: '粳高粱',
      grainWeight: 480,
      createDate: '2026-06-15',
      status: 'moistening',
      remark: ''
    }
  ],

  pits: [
    { id: generateId(), pitNo: 'J001', age: 30, location: 'A区-1排-1号', status: 'fermenting', capacity: 800, lastUseDate: '2026-06-10', maintenanceRecords: ['2026-03-15 窖泥维护'] },
    { id: generateId(), pitNo: 'J002', age: 28, location: 'A区-1排-2号', status: 'idle', capacity: 800, lastUseDate: '2026-05-20', maintenanceRecords: [] },
    { id: generateId(), pitNo: 'J003', age: 35, location: 'A区-1排-3号', status: 'cleaning', capacity: 800, lastUseDate: '2026-06-01', maintenanceRecords: ['2026-02-20 窖池修缮'] },
    { id: generateId(), pitNo: 'J004', age: 25, location: 'A区-2排-1号', status: 'idle', capacity: 750, lastUseDate: '2026-05-15', maintenanceRecords: [] },
    { id: generateId(), pitNo: 'J005', age: 32, location: 'A区-2排-2号', status: 'fermenting', capacity: 800, lastUseDate: '2026-06-12', maintenanceRecords: [] },
    { id: generateId(), pitNo: 'J006', age: 40, location: 'A区-2排-3号', status: 'idle', capacity: 850, lastUseDate: '2026-04-28', maintenanceRecords: ['2026-01-10 窖泥更换'] }
  ],

  moisteningRecords: [
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      soakStartTime: '2026-06-01 08:00',
      soakEndTime: '2026-06-01 16:00',
      waterTemp: 85,
      waterAmount: 600,
      moistureBefore: 13.5,
      moistureAfter: 38.2,
      inspector: '张班长',
      inspectionNotes: '润粮充分，水分达标',
      createDate: '2026-06-01'
    },
    {
      id: generateId(),
      batchId: '3',
      batchNo: 'PC20260615003',
      soakStartTime: '2026-06-15 09:00',
      waterTemp: 88,
      waterAmount: 580,
      moistureBefore: 13.8,
      inspector: '李班长',
      createDate: '2026-06-15'
    }
  ],

  steamingRecords: [
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      retortNo: '甑1号',
      loadingStartTime: '2026-06-02 06:00',
      loadingEndTime: '2026-06-02 07:30',
      steamPressure: 0.12,
      steamingTemp: 100,
      gelatinizationRate: 92,
      steamingDuration: 120,
      unloadingTime: '2026-06-02 09:30',
      operator: '王师傅',
      notes: '蒸煮正常',
      createDate: '2026-06-02'
    }
  ],

  fermentationRecords: [
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      pitId: '3',
      pitNo: 'J003',
      daquRatio: 22,
      grainDistillersRatio: 1.2,
      mixingUniformity: '良好',
      daquTemp: 28,
      acidity: 1.8,
      moisture: 58,
      starchContent: 18,
      entryTemp: 22,
      entryDate: '2026-06-02',
      sealingDate: '2026-06-03',
      sealingThickness: 10,
      unsealingDate: '2026-06-30',
      dailyTemps: [
        { date: '2026-06-03', temp: 22 },
        { date: '2026-06-04', temp: 24 },
        { date: '2026-06-05', temp: 27 },
        { date: '2026-06-06', temp: 30 },
        { date: '2026-06-07', temp: 32 },
        { date: '2026-06-08', temp: 33 },
        { date: '2026-06-09', temp: 32 }
      ],
      operator: '张班长',
      notes: '发酵正常'
    },
    {
      id: generateId(),
      batchId: '2',
      batchNo: 'PC20260610002',
      pitId: '1',
      pitNo: 'J001',
      daquRatio: 22,
      grainDistillersRatio: 1.2,
      mixingUniformity: '良好',
      daquTemp: 29,
      acidity: 1.7,
      moisture: 57,
      starchContent: 18.5,
      entryTemp: 23,
      entryDate: '2026-06-10',
      sealingDate: '2026-06-11',
      sealingThickness: 10,
      dailyTemps: [
        { date: '2026-06-11', temp: 23 },
        { date: '2026-06-12', temp: 25 },
        { date: '2026-06-13', temp: 28 },
        { date: '2026-06-14', temp: 31 },
        { date: '2026-06-15', temp: 33 },
        { date: '2026-06-16', temp: 34 }
      ],
      operator: '李班长',
      notes: ''
    }
  ],

  distillationRecords: [
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      pitId: '3',
      pitNo: 'J003',
      startDate: '2026-06-30',
      retortNo: '甑1号',
      distillationOrder: 1,
      steamPressure: 0.1,
      distillationTemp: 98,
      distillationDuration: 180,
      operator: '王师傅',
      notes: ''
    }
  ],

  liquorCollectionRecords: [
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      stageName: '酒头',
      weight: 5,
      alcoholContent: 75,
      isHead: true,
      storageLocation: '酒头专用区-1号坛',
      operator: '张班长',
      createDate: '2026-06-30'
    },
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      stageName: '前段酒',
      weight: 60,
      alcoholContent: 68,
      tempCorrectedAlcohol: 67.5,
      convertedAlcohol: 65,
      sensoryEvaluation: '香气浓郁，口感醇厚',
      operator: '张班长',
      createDate: '2026-06-30'
    },
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      stageName: '中段酒',
      weight: 80,
      alcoholContent: 62,
      tempCorrectedAlcohol: 61.8,
      convertedAlcohol: 60,
      sensoryEvaluation: '绵甜爽净，诸味协调',
      operator: '张班长',
      createDate: '2026-06-30'
    },
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      stageName: '尾段酒',
      weight: 30,
      alcoholContent: 45,
      tempCorrectedAlcohol: 44.5,
      convertedAlcohol: 42,
      sensoryEvaluation: '口味稍淡',
      operator: '张班长',
      createDate: '2026-06-30'
    },
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      stageName: '酒尾',
      weight: 15,
      alcoholContent: 28,
      isTail: true,
      storageLocation: '酒尾专用区-1号坛',
      operator: '张班长',
      createDate: '2026-06-30'
    }
  ],

  baseLiquorInventories: [
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      grade: 'superior',
      weight: 60,
      jarNo: 'T-特级-001',
      storageLocation: '特级酒库-A区-1排',
      entryDate: '2026-07-01',
      alcoholContent: 65,
      evaluator: '陈评酒师',
      evaluationNotes: '酱香型突出，酒体醇厚，空杯留香持久',
      currentStock: 60
    },
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      grade: 'first',
      weight: 80,
      jarNo: 'T-一级-001',
      storageLocation: '一级酒库-A区-1排',
      entryDate: '2026-07-01',
      alcoholContent: 60,
      evaluator: '陈评酒师',
      evaluationNotes: '香气较浓，口感纯正',
      currentStock: 80
    },
    {
      id: generateId(),
      batchId: '1',
      batchNo: 'PC20260601001',
      grade: 'second',
      weight: 30,
      jarNo: 'T-二级-001',
      storageLocation: '二级酒库-A区-1排',
      entryDate: '2026-07-01',
      alcoholContent: 42,
      evaluator: '陈评酒师',
      evaluationNotes: '风味一般，可用于勾兑',
      currentStock: 30
    }
  ],

  addProductionBatch: (batch) => set((state) => ({ productionBatches: [...state.productionBatches, { ...batch, id: generateId() }] })),
  updateProductionBatch: (id, data) => set((state) => ({ productionBatches: state.productionBatches.map((b) => (b.id === id ? { ...b, ...data } : b)) })),
  deleteProductionBatch: (id) => set((state) => ({ productionBatches: state.productionBatches.filter((b) => b.id !== id) })),

  addPit: (pit) => set((state) => ({ pits: [...state.pits, { ...pit, id: generateId() }] })),
  updatePit: (id, data) => set((state) => ({ pits: state.pits.map((p) => (p.id === id ? { ...p, ...data } : p)) })),
  deletePit: (id) => set((state) => ({ pits: state.pits.filter((p) => p.id !== id) })),

  addMoisteningRecord: (record) => set((state) => ({ moisteningRecords: [...state.moisteningRecords, { ...record, id: generateId() }] })),
  updateMoisteningRecord: (id, data) => set((state) => ({ moisteningRecords: state.moisteningRecords.map((r) => (r.id === id ? { ...r, ...data } : r)) })),
  deleteMoisteningRecord: (id) => set((state) => ({ moisteningRecords: state.moisteningRecords.filter((r) => r.id !== id) })),

  addSteamingRecord: (record) => set((state) => ({ steamingRecords: [...state.steamingRecords, { ...record, id: generateId() }] })),
  updateSteamingRecord: (id, data) => set((state) => ({ steamingRecords: state.steamingRecords.map((r) => (r.id === id ? { ...r, ...data } : r)) })),
  deleteSteamingRecord: (id) => set((state) => ({ steamingRecords: state.steamingRecords.filter((r) => r.id !== id) })),

  addFermentationRecord: (record) => set((state) => ({ fermentationRecords: [...state.fermentationRecords, { ...record, id: generateId() }] })),
  updateFermentationRecord: (id, data) => set((state) => ({ fermentationRecords: state.fermentationRecords.map((r) => (r.id === id ? { ...r, ...data } : r)) })),
  deleteFermentationRecord: (id) => set((state) => ({ fermentationRecords: state.fermentationRecords.filter((r) => r.id !== id) })),

  addDistillationRecord: (record) => set((state) => ({ distillationRecords: [...state.distillationRecords, { ...record, id: generateId() }] })),
  updateDistillationRecord: (id, data) => set((state) => ({ distillationRecords: state.distillationRecords.map((r) => (r.id === id ? { ...r, ...data } : r)) })),
  deleteDistillationRecord: (id) => set((state) => ({ distillationRecords: state.distillationRecords.filter((r) => r.id !== id) })),

  addLiquorCollectionRecord: (record) => set((state) => ({ liquorCollectionRecords: [...state.liquorCollectionRecords, { ...record, id: generateId() }] })),
  updateLiquorCollectionRecord: (id, data) => set((state) => ({ liquorCollectionRecords: state.liquorCollectionRecords.map((r) => (r.id === id ? { ...r, ...data } : r)) })),
  deleteLiquorCollectionRecord: (id) => set((state) => ({ liquorCollectionRecords: state.liquorCollectionRecords.filter((r) => r.id !== id) })),

  addBaseLiquorInventory: (inventory) => set((state) => ({ baseLiquorInventories: [...state.baseLiquorInventories, { ...inventory, id: generateId() }] })),
  updateBaseLiquorInventory: (id, data) => set((state) => ({ baseLiquorInventories: state.baseLiquorInventories.map((i) => (i.id === id ? { ...i, ...data } : i)) })),
  deleteBaseLiquorInventory: (id) => set((state) => ({ baseLiquorInventories: state.baseLiquorInventories.filter((i) => i.id !== id) }))
}));
