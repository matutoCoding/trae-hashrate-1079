import { useStore } from '@/store';
import { Warehouse, Plus, Search, Edit2, Trash2, Calendar, Thermometer, Clock } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function FermentationPage() {
  const { pits, fermentationRecords } = useStore();

  const statusMap: Record<string, { label: string; className: string }> = {
    idle: { label: '空闲', className: 'bg-[#2E8B57]/15 text-[#2E8B57] border-[#2E8B57]/30' },
    fermenting: { label: '发酵中', className: 'bg-[#B8860B]/15 text-[#B8860B] border-[#B8860B]/30' },
    cleaning: { label: '清洁中', className: 'bg-[#4169E1]/15 text-[#4169E1] border-[#4169E1]/30' }
  };

  const activeRecord = fermentationRecords.find((r) => !r.unsealingDate && r.dailyTemps && r.dailyTemps.length > 0);
  const chartData = activeRecord?.dailyTemps || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5D3A1A] flex items-center gap-2">
            <Warehouse className="w-7 h-7 text-[#8B4513]" />
            窖池发酵
          </h1>
          <p className="text-[#8B7355] mt-1">窖池封泥发酵、窖温升降记录、老窖窖龄台账</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-[#D2B48C] rounded-lg hover:bg-[#F5DEB3]/50 transition-colors text-sm text-[#5D3A1A]">
            窖龄台账
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md">
            <Plus className="w-4 h-4" />
            新增记录
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <p className="text-sm text-[#8B7355]">窖池总数</p>
          <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{pits.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <p className="text-sm text-[#8B7355]">发酵中</p>
          <p className="text-2xl font-bold text-[#B8860B] mt-1">
            {pits.filter((p) => p.status === 'fermenting').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <p className="text-sm text-[#8B7355]">空闲窖池</p>
          <p className="text-2xl font-bold text-[#2E8B57] mt-1">
            {pits.filter((p) => p.status === 'idle').length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <p className="text-sm text-[#8B7355]">平均窖龄</p>
          <p className="text-2xl font-bold text-[#8B4513] mt-1">
            {(pits.reduce((sum, p) => sum + p.age, 0) / pits.length).toFixed(1)}年
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <h2 className="text-lg font-semibold text-[#5D3A1A] mb-4 flex items-center gap-2">
            <Thermometer className="w-5 h-5 text-[#B8860B]" />
            窖温监测曲线
            {activeRecord && (
              <span className="ml-auto text-sm font-normal text-[#8B7355]">
                {activeRecord.batchNo} · {activeRecord.pitNo}
              </span>
            )}
          </h2>
          <div className="h-64">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#D2B48C" />
                  <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#8B7355' }} />
                  <YAxis tick={{ fontSize: 12, fill: '#8B7355' }} domain={['dataMin - 2', 'dataMax + 2']} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FDF5E6',
                      border: '1px solid #D2B48C',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="temp"
                    stroke="#B8860B"
                    strokeWidth={3}
                    dot={{ fill: '#B8860B', r: 4 }}
                    activeDot={{ r: 6 }}
                    name="窖温(℃)"
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-[#8B7355] text-sm">
                暂无温度数据
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <h2 className="text-lg font-semibold text-[#5D3A1A] mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#8B4513]" />
            窖池布局
          </h2>
          <div className="grid grid-cols-3 gap-3">
            {pits.map((pit) => (
              <div
                key={pit.id}
                className={`relative p-3 rounded-xl border-2 transition-all hover:shadow-md cursor-pointer ${statusMap[pit.status].className}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm">{pit.pitNo}</span>
                  <Clock className="w-3.5 h-3.5 opacity-70" />
                </div>
                <p className="text-xs opacity-80">{pit.age}年窖</p>
                <p className="text-xs mt-1 font-medium opacity-90">{statusMap[pit.status].label}</p>
                {pit.status === 'fermenting' && (
                  <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#B8860B] animate-pulse" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-[#8B7355]" />
          <input
            type="text"
            placeholder="搜索窖池号或批次号..."
            className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm w-56"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5DEB3]/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">批次号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">窖池号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">入窖日期</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">封泥日期</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">封泥厚度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">温度记录</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">状态</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {fermentationRecords.map((record) => (
                <tr key={record.id} className="hover:bg-[#FDF5E6] transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.batchNo}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.pitNo}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.entryDate}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.sealingDate || '-'}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.sealingThickness ? `${record.sealingThickness}cm` : '-'}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.dailyTemps?.length || 0}天</td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${record.unsealingDate ? 'bg-[#2E8B57]/15 text-[#2E8B57]' : 'bg-[#B8860B]/15 text-[#B8860B]'}`}>
                      {record.unsealingDate ? '已起窖' : '发酵中'}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="p-1.5 hover:bg-[#B8860B]/10 rounded transition-colors">
                        <Edit2 className="w-4 h-4 text-[#B8860B]" />
                      </button>
                      <button className="p-1.5 hover:bg-[#8B2500]/10 rounded transition-colors">
                        <Trash2 className="w-4 h-4 text-[#8B2500]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
