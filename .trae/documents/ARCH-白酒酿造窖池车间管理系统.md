## 1. 架构设计

本系统为纯前端单页应用（SPA），采用分层架构设计，通过本地状态管理和Mock数据实现完整的功能演示。

```mermaid
flowchart TB
    subgraph 视图层 ["视图层 View"]
        V1["粮食润粮页面"]
        V2["蒸煮糊化页面"]
        V3["配糟入窖页面"]
        V4["窖池发酵页面"]
        V5["起窖蒸馏页面"]
        V6["量质摘酒页面"]
        V7["基酒入库页面"]
    end
    subgraph 组件层 ["组件层 Components"]
        C1["通用表单组件"]
        C2["数据可视化组件"]
        C3["数据表格组件"]
        C4["导航布局组件"]
        C5["状态指示器组件"]
    end
    subgraph 状态层 ["状态层 Store (Zustand)"]
        S1["生产批次Store"]
        S2["窖池管理Store"]
        S3["基酒库存Store"]
        S4["系统配置Store"]
    end
    subgraph 数据层 ["数据层 Data"]
        D1["Mock数据模块"]
        D2["数据类型定义"]
        D3["工具函数模块"]
    end
    视图层 --> 组件层
    组件层 --> 状态层
    状态层 --> 数据层
```

## 2. 技术说明

- **前端框架**：React@18 + TypeScript@5
- **构建工具**：Vite@5
- **路由管理**：React Router DOM@6
- **状态管理**：Zustand@4
- **样式框架**：Tailwind CSS@3
- **图标库**：Lucide React
- **数据可视化**：Recharts（图表渲染）
- **后端服务**：无（纯前端实现，使用本地Mock数据）
- **数据持久化**：LocalStorage（用于保存用户操作记录）

## 3. 路由定义

| 路由 | 页面名称 | 说明 |
|------|----------|------|
| / | 系统首页 / 生产概览 | 生产进度总览、快捷入口、今日统计 |
| /moisten-grain | 粮食润粮 | 高粱润粮泡粮记录管理 |
| /steaming | 蒸煮糊化 | 上甑蒸煮糊化作业记录 |
| /fermentation-prep | 配糟入窖 | 加曲拌糟配比、入窖参数测定 |
| /cellar-fermentation | 窖池发酵 | 窖池封泥发酵、窖温记录、窖龄台账 |
| /distillation | 起窖蒸馏 | 起窖出甑蒸馏作业管理 |
| /quality-selection | 量质摘酒 | 量质摘酒、酒头酒尾分接、酒精度测量 |
| /stock-in | 基酒入库 | 基酒分级入坛、入库台账管理 |

## 5. 数据模型

### 5.1 数据模型定义

```mermaid
erDiagram
    PRODUCTION_BATCH ||--o{ MOISTEN_RECORD : has
    PRODUCTION_BATCH ||--o{ STEAMING_RECORD : has
    PRODUCTION_BATCH ||--o{ FERMENT_PREP_RECORD : has
    PRODUCTION_BATCH ||--o{ DISTILLATION_RECORD : has
    PRODUCTION_BATCH ||--o{ SELECTION_RECORD : has
    CELLAR_POOL ||--o{ FERMENTATION_RECORD : has
    CELLAR_POOL {
        string id PK
        string poolNo
        number ageYears
        string status
        date lastMaintenanceDate
        string location
    }
    FERMENTATION_RECORD {
        string id PK
        string batchId FK
        string poolId FK
        date startDate
        date endDate
        number[] dailyTemps
        number sealingMudThickness
        string status
    }
    BASE_WINE_STOCK {
        string id PK
        string batchId FK
        string grade
        number weightKg
        string jarNo
        string storageLocation
        date stockInDate
        number alcoholDegree
    }
    PRODUCTION_BATCH {
        string id PK
        string batchNo
        string grainType
        number grainWeightKg
        date createDate
        string status
    }
    MOISTEN_RECORD {
        string id PK
        string batchId FK
        string grainType
        number waterTemp
        number waterAmount
        number soakHours
        number moistureBefore
        number moistureAfter
        datetime recordTime
    }
    STEAMING_RECORD {
        string id PK
        string batchId FK
        string zengNo
        number steamPressure
        number cookingTemp
        number cookingMinutes
        number gelatinizationDegree
        datetime startTime
    }
    FERMENT_PREP_RECORD {
        string id PK
        string batchId FK
        number quRatio
        number grainDregRatio
        number acidity
        number moisture
        number starchContent
        number entryTemp
        datetime recordTime
    }
    DISTILLATION_RECORD {
        string id PK
        string batchId FK
        string zengNo
        number distillPressure
        number distillTemp
        number distillMinutes
        string outZengOrder
        datetime startTime
    }
    SELECTION_RECORD {
        string id PK
        string batchId FK
        string stageName
        number stageOrder
        number weightKg
        number alcoholDegree
        number correctedDegree
        string sensoryEval
        boolean isHeadOrTail
        datetime recordTime
    }
```

### 5.2 核心类型定义（TypeScript）

```typescript
// 生产批次
interface ProductionBatch {
  id: string;
  batchNo: string;
  grainType: '高粱' | '小麦' | '玉米' | '混合';
  grainWeightKg: number;
  createDate: string;
  status: '待润粮' | '润粮中' | '待蒸煮' | '蒸煮中' | '待入窖' | '发酵中' | '待蒸馏' | '蒸馏中' | '待摘酒' | '待入库' | '已完成';
}

// 窖池信息
interface CellarPool {
  id: string;
  poolNo: string;
  ageYears: number;
  lengthM: number;
  widthM: number;
  depthM: number;
  status: '空闲' | '使用中' | '维护中';
  lastMaintenanceDate: string;
  location: string;
  maintenanceRecords: MaintenanceRecord[];
}

// 维护记录
interface MaintenanceRecord {
  id: string;
  date: string;
  type: '封泥更换' | '池壁修复' | '清洁消毒' | '其他';
  operator: string;
  remark: string;
}

// 润粮记录
interface MoistenRecord {
  id: string;
  batchId: string;
  grainType: string;
  waterTemp: number;
  waterAmount: number;
  soakHours: number;
  moistureBefore: number;
  moistureAfter: number;
  recordTime: string;
  operator: string;
  checks: MoistureCheck[];
}

interface MoistureCheck {
  time: string;
  moisture: number;
  remark?: string;
}

// 蒸煮记录
interface SteamingRecord {
  id: string;
  batchId: string;
  zengNo: string;
  steamPressure: number;
  cookingTemp: number;
  cookingMinutes: number;
  gelatinizationDegree: number;
  startTime: string;
  endTime?: string;
  operator: string;
  tempLog: TempLogPoint[];
}

interface TempLogPoint {
  time: string;
  temp: number;
  pressure: number;
}

// 配糟入窖记录
interface FermentPrepRecord {
  id: string;
  batchId: string;
  quRatio: number;
  grainDregRatio: number;
  acidity: number;
  moisture: number;
  starchContent: number;
  entryTemp: number;
  poolNo: string;
  recordTime: string;
  operator: string;
}

// 发酵记录
interface FermentationRecord {
  id: string;
  batchId: string;
  poolId: string;
  startDate: string;
  endDate?: string;
  dailyTemps: DailyTemp[];
  sealingMudThickness: number;
  sealChecks: SealCheck[];
  status: '发酵中' | '已完成' | '异常';
}

interface DailyTemp {
  date: string;
  topTemp: number;
  middleTemp: number;
  bottomTemp: number;
  roomTemp: number;
}

interface SealCheck {
  date: string;
  result: '正常' | '开裂' | '漏气';
  handler?: string;
}

// 蒸馏记录
interface DistillationRecord {
  id: string;
  batchId: string;
  zengNo: string;
  distillPressure: number;
  distillTemp: number;
  distillMinutes: number;
  outZengOrder: number;
  startTime: string;
  endTime?: string;
  operator: string;
  tempLog: TempLogPoint[];
}

// 摘酒记录
interface SelectionRecord {
  id: string;
  batchId: string;
  stageName: string;
  stageOrder: number;
  weightKg: number;
  alcoholDegree: number;
  measureTemp: number;
  correctedDegree: number;
  sensoryEval: string;
  isHeadOrTail: '酒头' | '酒身' | '酒尾';
  storageTag?: string;
  recordTime: string;
  operator: string;
}

// 基酒库存
interface BaseWineStock {
  id: string;
  batchId: string;
  grade: '特等' | '优等' | '一级' | '二级';
  weightKg: number;
  jarNo: string;
  storageLocation: string;
  stockInDate: string;
  alcoholDegree: number;
  acidity: number;
  esterContent: number;
  remark?: string;
}
```
