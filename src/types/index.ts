// ==================== 生产批次相关类型 ====================

/**
 * 生产批次状态
 */
export type BatchStatus = 
  | '待润粮' 
  | '润粮中' 
  | '待蒸煮' 
  | '蒸煮中' 
  | '待入窖' 
  | '发酵中' 
  | '待蒸馏' 
  | '蒸馏中' 
  | '待摘酒' 
  | '待入库' 
  | '已完成';

/**
 * 粮食类型
 */
export type GrainType = '高粱' | '小麦' | '玉米' | '混合';

/**
 * 生产批次
 */
export interface ProductionBatch {
  /** 批次唯一标识 */
  id: string;
  /** 批次编号 */
  batchNo: string;
  /** 粮食类型 */
  grainType: GrainType;
  /** 粮食重量（公斤） */
  grainWeightKg: number;
  /** 创建日期 */
  createDate: string;
  /** 当前状态 */
  status: BatchStatus;
}

// ==================== 窖池相关类型 ====================

/**
 * 窖池状态
 */
export type CellarPoolStatus = '空闲' | '使用中' | '维护中';

/**
 * 维护记录类型
 */
export type MaintenanceType = '封泥更换' | '池壁修复' | '清洁消毒' | '其他';

/**
 * 维护记录
 */
export interface MaintenanceRecord {
  /** 记录唯一标识 */
  id: string;
  /** 维护日期 */
  date: string;
  /** 维护类型 */
  type: MaintenanceType;
  /** 操作人员 */
  operator: string;
  /** 备注 */
  remark: string;
}

/**
 * 窖池信息
 */
export interface CellarPool {
  /** 窖池唯一标识 */
  id: string;
  /** 窖池编号 */
  poolNo: string;
  /** 窖龄（年） */
  ageYears: number;
  /** 长度（米） */
  lengthM: number;
  /** 宽度（米） */
  widthM: number;
  /** 深度（米） */
  depthM: number;
  /** 当前状态 */
  status: CellarPoolStatus;
  /** 上次维护日期 */
  lastMaintenanceDate: string;
  /** 所在位置 */
  location: string;
  /** 维护记录列表 */
  maintenanceRecords: MaintenanceRecord[];
}

// ==================== 润粮记录相关类型 ====================

/**
 * 水分检测记录
 */
export interface MoistureCheck {
  /** 检测时间 */
  time: string;
  /** 水分含量（%） */
  moisture: number;
  /** 备注 */
  remark?: string;
}

/**
 * 润粮记录
 */
export interface MoistenRecord {
  /** 记录唯一标识 */
  id: string;
  /** 关联批次ID */
  batchId: string;
  /** 粮食类型 */
  grainType: string;
  /** 水温（℃） */
  waterTemp: number;
  /** 用水量（公斤） */
  waterAmount: number;
  /** 浸泡时长（小时） */
  soakHours: number;
  /** 润前水分（%） */
  moistureBefore: number;
  /** 润后水分（%） */
  moistureAfter: number;
  /** 记录时间 */
  recordTime: string;
  /** 操作人员 */
  operator: string;
  /** 水分检测记录列表 */
  checks: MoistureCheck[];
}

// ==================== 蒸煮记录相关类型 ====================

/**
 * 温度记录点
 */
export interface TempLogPoint {
  /** 记录时间 */
  time: string;
  /** 温度（℃） */
  temp: number;
  /** 压力（MPa） */
  pressure: number;
}

/**
 * 蒸煮记录
 */
export interface SteamingRecord {
  /** 记录唯一标识 */
  id: string;
  /** 关联批次ID */
  batchId: string;
  /** 甑号 */
  zengNo: string;
  /** 蒸汽压力（MPa） */
  steamPressure: number;
  /** 蒸煮温度（℃） */
  cookingTemp: number;
  /** 蒸煮时长（分钟） */
  cookingMinutes: number;
  /** 糊化度（%） */
  gelatinizationDegree: number;
  /** 开始时间 */
  startTime: string;
  /** 结束时间 */
  endTime?: string;
  /** 操作人员 */
  operator: string;
  /** 温度日志列表 */
  tempLog: TempLogPoint[];
}

// ==================== 配糟入窖记录相关类型 ====================

/**
 * 配糟入窖记录
 */
export interface FermentPrepRecord {
  /** 记录唯一标识 */
  id: string;
  /** 关联批次ID */
  batchId: string;
  /** 用曲比例（%） */
  quRatio: number;
  /** 粮糟比例 */
  grainDregRatio: number;
  /** 酸度 */
  acidity: number;
  /** 水分含量（%） */
  moisture: number;
  /** 淀粉含量（%） */
  starchContent: number;
  /** 入窖温度（℃） */
  entryTemp: number;
  /** 入窖池号 */
  poolNo: string;
  /** 记录时间 */
  recordTime: string;
  /** 操作人员 */
  operator: string;
}

// ==================== 发酵记录相关类型 ====================

/**
 * 发酵状态
 */
export type FermentationStatus = '发酵中' | '已完成' | '异常';

/**
 * 每日温度记录
 */
export interface DailyTemp {
  /** 日期 */
  date: string;
  /** 上层温度（℃） */
  topTemp: number;
  /** 中层温度（℃） */
  middleTemp: number;
  /** 下层温度（℃） */
  bottomTemp: number;
  /** 室温（℃） */
  roomTemp: number;
}

/**
 * 封泥检查结果
 */
export type SealCheckResult = '正常' | '开裂' | '漏气';

/**
 * 封泥检查记录
 */
export interface SealCheck {
  /** 检查日期 */
  date: string;
  /** 检查结果 */
  result: SealCheckResult;
  /** 处理人员 */
  handler?: string;
}

/**
 * 发酵记录
 */
export interface FermentationRecord {
  /** 记录唯一标识 */
  id: string;
  /** 关联批次ID */
  batchId: string;
  /** 关联窖池ID */
  poolId: string;
  /** 发酵开始日期 */
  startDate: string;
  /** 发酵结束日期 */
  endDate?: string;
  /** 每日温度记录列表 */
  dailyTemps: DailyTemp[];
  /** 封泥厚度（厘米） */
  sealingMudThickness: number;
  /** 封泥检查记录列表 */
  sealChecks: SealCheck[];
  /** 发酵状态 */
  status: FermentationStatus;
}

// ==================== 配糟入窖记录(分离版)相关类型 ====================

/**
 * 配糟入窖记录（独立于发酵记录）
 */
export interface FermentationPrepRecord {
  /** 记录唯一标识 */
  id: string;
  /** 关联批次ID */
  batchId: string;
  /** 批次编号 */
  batchNo: string;
  /** 关联窖池ID */
  pitId: string;
  /** 窖池编号 */
  pitNo: string;
  /** 大曲配比(%) */
  daquRatio: number;
  /** 粮糟比 */
  grainDistillersRatio: number;
  /** 拌糟均匀度 */
  mixingUniformity: string;
  /** 加曲温度(℃) */
  daquTemp: number;
  /** 酸度 */
  acidity: number;
  /** 水分含量(%) */
  moisture: number;
  /** 淀粉含量(%) */
  starchContent: number;
  /** 入窖温度(℃) */
  entryTemp: number;
  /** 入窖日期 */
  entryDate: string;
  /** 操作人员 */
  operator: string;
  /** 备注 */
  notes?: string;
}

// ==================== 蒸馏记录相关类型 ====================

/**
 * 蒸馏记录
 */
export interface DistillationRecord {
  /** 记录唯一标识 */
  id: string;
  /** 关联批次ID */
  batchId: string;
  /** 甑号 */
  zengNo: string;
  /** 蒸馏压力（MPa） */
  distillPressure: number;
  /** 蒸馏温度（℃） */
  distillTemp: number;
  /** 蒸馏时长（分钟） */
  distillMinutes: number;
  /** 出甑顺序 */
  outZengOrder: number;
  /** 开始时间 */
  startTime: string;
  /** 结束时间 */
  endTime?: string;
  /** 操作人员 */
  operator: string;
  /** 温度日志列表 */
  tempLog: TempLogPoint[];
}

// ==================== 摘酒记录相关类型 ====================

/**
 * 酒段类型
 */
export type WineStageType = '酒头' | '酒身' | '酒尾';

/**
 * 摘酒记录
 */
export interface SelectionRecord {
  /** 记录唯一标识 */
  id: string;
  /** 关联批次ID */
  batchId: string;
  /** 酒段名称 */
  stageName: string;
  /** 酒段顺序 */
  stageOrder: number;
  /** 重量（公斤） */
  weightKg: number;
  /** 实测酒精度（%vol） */
  alcoholDegree: number;
  /** 测量时温度（℃） */
  measureTemp: number;
  /** 换算酒精度（20℃）（%vol） */
  correctedDegree: number;
  /** 感官评价 */
  sensoryEval: string;
  /** 酒段类型 */
  isHeadOrTail: WineStageType;
  /** 储存标签 */
  storageTag?: string;
  /** 记录时间 */
  recordTime: string;
  /** 操作人员 */
  operator: string;
}

// ==================== 基酒库存相关类型 ====================

/**
 * 基酒等级
 */
export type WineGrade = '特等' | '优等' | '一级' | '二级';

/**
 * 基酒库存
 */
export interface BaseWineStock {
  /** 记录唯一标识 */
  id: string;
  /** 关联批次ID */
  batchId: string;
  /** 基酒等级 */
  grade: WineGrade;
  /** 重量（公斤） */
  weightKg: number;
  /** 陶坛编号 */
  jarNo: string;
  /** 存放位置 */
  storageLocation: string;
  /** 入库日期 */
  stockInDate: string;
  /** 酒精度（%vol） */
  alcoholDegree: number;
  /** 酸度（g/L） */
  acidity: number;
  /** 总酯含量（g/L） */
  esterContent: number;
  /** 备注 */
  remark?: string;
}
