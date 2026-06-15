import { useStore } from '@/store';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  Droplets,
  Flame,
  Shuffle,
  Warehouse,
  ArrowUpDown,
  Wine,
  Package,
  TrendingUp,
  ChevronRight
} from 'lucide-react';

const workflowItems = [
  { path: '/moisten-grain', label: '粮食润粮', icon: Droplets, color: 'from-[#4682B4] to-[#5F9EA0]', desc: '高粱润粮泡粮记录', initialFilter: 'source=home' },
  { path: '/steaming', label: '蒸煮糊化', icon: Flame, color: 'from-[#DC143C] to-[#FF6347]', desc: '上甑蒸煮糊化作业', initialFilter: 'source=home' },
  { path: '/fermentation-prep', label: '配糟入窖', icon: Shuffle, color: 'from-[#8B4513] to-[#A0522D]', desc: '加曲拌糟、入窖测定', initialFilter: 'source=home' },
  { path: '/cellar-fermentation', label: '窖池发酵', icon: Warehouse, color: 'from-[#5D3A1A] to-[#8B4513]', desc: '封泥发酵、窖温监测', initialFilter: 'source=home&tab=status' },
  { path: '/distillation', label: '起窖蒸馏', icon: ArrowUpDown, color: 'from-[#B8860B] to-[#DAA520]', desc: '起窖出甑蒸馏作业', initialFilter: 'source=home' },
  { path: '/quality-selection', label: '量质摘酒', icon: Wine, color: 'from-[#8B2500] to-[#A52A2A]', desc: '按段摘酒、酒精度测量', initialFilter: 'source=home' },
  { path: '/stock-in', label: '基酒入库', icon: Package, color: 'from-[#6B4423] to-[#8B5A2B]', desc: '分级入坛、台账管理', initialFilter: 'source=home' }
];

export default function HomePage() {
  const navigate = useNavigate();
  const {
    productionBatches,
    pits,
    moisteningRecords,
    steamingRecords,
    fermentationPrepRecords,
    fermentationRecords,
    distillationRecords,
    liquorCollectionRecords,
    baseLiquorInventories
  } = useStore();

  const totalLiquorWeight = baseLiquorInventories.reduce((sum, i) => sum + i.currentStock, 0);
  const fermentingPits = pits.filter((p) => p.status === 'fermenting').length;
  const activeBatches = productionBatches.filter((b) => b.status !== 'completed').length;
  const totalLiquorCollection = liquorCollectionRecords.reduce((sum, r) => sum + r.weight, 0);

  const getRecordCount = (path: string) => {
    switch (path) {
      case '/moisten-grain':
        return moisteningRecords.length;
      case '/steaming':
        return steamingRecords.length;
      case '/fermentation-prep':
        return fermentationPrepRecords.length;
      case '/cellar-fermentation':
        return fermentationRecords.length;
      case '/distillation':
        return distillationRecords.length;
      case '/quality-selection':
        return liquorCollectionRecords.length;
      case '/stock-in':
        return baseLiquorInventories.length;
      default:
        return 0;
    }
  };

  const statusMap: Record<string, { label: string; className: string }> = {
    pending: { label: '待处理', className: 'bg-gray-100 text-gray-600' },
    moistening: { label: '润粮中', className: 'bg-[#4682B4]/15 text-[#4682B4]' },
    steaming: { label: '蒸煮中', className: 'bg-[#DC143C]/15 text-[#DC143C]' },
    fermenting: { label: '发酵中', className: 'bg-[#B8860B]/15 text-[#B8860B]' },
    distilling: { label: '蒸馏中', className: 'bg-[#DAA520]/15 text-[#DAA520]' },
    completed: { label: '已完成', className: 'bg-[#2E8B57]/15 text-[#2E8B57]' }
  };

  const pitStatusMap: Record<string, { label: string; dotColor: string; bgColor: string }> = {
    idle: { label: '空闲', dotColor: 'bg-[#2E8B57]', bgColor: 'bg-[#2E8B57]/10 border-[#2E8B57]/30' },
    fermenting: { label: '发酵中', dotColor: 'bg-[#B8860B]', bgColor: 'bg-[#B8860B]/10 border-[#B8860B]/30' },
    cleaning: { label: '清洁中', dotColor: 'bg-[#4169E1]', bgColor: 'bg-[#4169E1]/10 border-[#4169E1]/30' }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-[#5D3A1A] via-[#8B4513] to-[#B8860B] rounded-2xl p-6 lg:p-8 text-white shadow-xl overflow-hidden relative">
        <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute right-20 bottom-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-xl bg-white/15 flex items-center justify-center backdrop-blur">
              <Home className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-[#F5DEB3]">欢迎回来，张班长</p>
              <h1 className="text-2xl lg:text-3xl font-bold">白酒酿造窖池车间管理系统</h1>
            </div>
          </div>
          <p className="text-[#F5DEB3] max-w-2xl mt-4">
            今日是酿酒的好日子。系统已为您准备好今天的酿造工序记录，
            请依次完成润粮、蒸煮、配糟入窖等作业，确保品质稳定。
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            <button
              onClick={() => navigate('/moisten-grain?source=home')}
              className="px-5 py-2.5 bg-white text-[#5D3A1A] rounded-lg font-medium hover:bg-[#F5DEB3] transition-colors shadow-md"
            >
              开始润粮作业
            </button>
            <button
              onClick={() => navigate('/cellar-fermentation?source=home&tab=status')}
              className="px-5 py-2.5 bg-white/15 text-white border border-white/30 rounded-lg font-medium hover:bg-white/25 transition-colors"
            >
              查看窖池状态
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#B8860B]/15 flex items-center justify-center">
              <Package className="w-5 h-5 text-[#B8860B]" />
            </div>
            <span className="text-xs text-[#2E8B57] flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              稳定
            </span>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A]">{totalLiquorWeight} kg</p>
          <p className="text-sm text-[#8B7355] mt-1">基酒总库存</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#5D3A1A]/10 flex items-center justify-center">
              <Warehouse className="w-5 h-5 text-[#5D3A1A]" />
            </div>
            <span className="text-xs text-[#B8860B]">
              {fermentingPits}/{pits.length}
            </span>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A]">{fermentingPits} 口</p>
          <p className="text-sm text-[#8B7355] mt-1">发酵中窖池</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#2E8B57]/15 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-[#2E8B57]" />
            </div>
            <span className="text-xs text-[#2E8B57]">进行中</span>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A]">{activeBatches} 批</p>
          <p className="text-sm text-[#8B7355] mt-1">活跃生产批次</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#8B2500]/15 flex items-center justify-center">
              <Wine className="w-5 h-5 text-[#8B2500]" />
            </div>
            <span className="text-xs text-[#8B2500]">
              {liquorCollectionRecords.length}条
            </span>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A]">
            {totalLiquorCollection.toFixed(0)} kg
          </p>
          <p className="text-sm text-[#8B7355] mt-1">累计摘酒量</p>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-[#5D3A1A] mb-4 flex items-center gap-2">
          <span className="w-1 h-5 bg-[#B8860B] rounded-full" />
          酿造工艺流程
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {workflowItems.map((item, index) => {
            const Icon = item.icon;
            const fullPath = item.initialFilter ? `${item.path}?${item.initialFilter}` : item.path;
            return (
              <div
                key={item.path}
                onClick={() => navigate(fullPath)}
                className="group relative bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm hover:shadow-lg transition-all cursor-pointer overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color}`} />
                <div className="p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} flex items-center justify-center text-white shadow-md`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-[#8B7355] bg-[#F5DEB3]/50 px-2 py-0.5 rounded-full">
                      步骤 {index + 1}
                    </span>
                  </div>
                  <h3 className="font-semibold text-[#5D3A1A] group-hover:text-[#8B4513] transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-xs text-[#8B7355] mt-1 mb-3">{item.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#B8860B] font-medium">
                      {getRecordCount(item.path)} 条
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#8B7355] group-hover:text-[#B8860B] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-[#D2B48C]/30 flex items-center justify-between">
            <h2 className="font-semibold text-[#5D3A1A] flex items-center gap-2">
              <span className="w-1 h-4 bg-[#B8860B] rounded-full" />
              生产批次列表
            </h2>
            <button className="text-sm text-[#B8860B] hover:text-[#8B4513] transition-colors">
              查看全部
            </button>
          </div>
          <div className="divide-y divide-[#D2B48C]/20">
            {productionBatches.slice(0, 5).map((batch) => {
              const status = statusMap[batch.status];
              return (
                <div key={batch.id} className="px-5 py-3 flex items-center justify-between hover:bg-[#FDF5E6] transition-colors">
                  <div>
                    <p className="font-medium text-[#5D3A1A] text-sm">{batch.batchNo}</p>
                    <p className="text-xs text-[#8B7355] mt-0.5">
                      {batch.grainType} · {batch.grainWeight}kg · {batch.createDate}
                    </p>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${status.className}`}>
                    {status.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-[#D2B48C]/30 flex items-center justify-between">
            <h2 className="font-semibold text-[#5D3A1A] flex items-center gap-2">
              <span className="w-1 h-4 bg-[#5D3A1A] rounded-full" />
              窖池状态概览
            </h2>
            <button
              onClick={() => navigate('/cellar-fermentation?source=home')}
              className="text-sm text-[#B8860B] hover:text-[#8B4513] transition-colors"
            >
              查看详情
            </button>
          </div>
          <div className="p-5 grid grid-cols-3 sm:grid-cols-4 gap-3">
            {pits.map((pit) => {
              const status = pitStatusMap[pit.status];
              return (
                <div
                  key={pit.id}
                  onClick={() => navigate('/cellar-fermentation?source=home&tab=status')}
                  className={`p-3 rounded-lg border cursor-pointer hover:shadow-md transition-all ${status.bgColor}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-sm text-[#5D3A1A]">{pit.pitNo}</span>
                    <span className={`w-2 h-2 rounded-full ${status.dotColor} ${pit.status === 'fermenting' ? 'animate-pulse' : ''}`} />
                  </div>
                  <p className="text-xs text-[#8B7355]">{pit.age}年窖龄</p>
                  <p className="text-xs font-medium text-[#5D3A1A] mt-1">{status.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
