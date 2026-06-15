import { useStore } from '@/store';
import { Droplets, Plus, Search, Edit2, Trash2 } from 'lucide-react';

export default function MoisteningPage() {
  const { moisteningRecords, productionBatches } = useStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5D3A1A] flex items-center gap-2">
            <Droplets className="w-7 h-7 text-[#8B4513]" />
            粮食润粮
          </h1>
          <p className="text-[#8B7355] mt-1">高粱润粮泡粮记录管理</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md">
          <Plus className="w-4 h-4" />
          新增润粮记录
        </button>
      </div>

      <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-[#8B7355]" />
            <input
              type="text"
              placeholder="搜索批次号..."
              className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm w-48"
            />
          </div>
          <select className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm">
            <option>全部批次</option>
            {productionBatches.map((b) => (
              <option key={b.id}>{b.batchNo}</option>
            ))}
          </select>
          <button className="px-4 py-2 border border-[#D2B48C] rounded-lg hover:bg-[#F5DEB3]/50 transition-colors text-sm text-[#5D3A1A]">
            重置
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <p className="text-sm text-[#8B7355]">总记录数</p>
          <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{moisteningRecords.length}</p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <p className="text-sm text-[#8B7355]">进行中</p>
          <p className="text-2xl font-bold text-[#B8860B] mt-1">
            {moisteningRecords.filter((r) => !r.soakEndTime).length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <p className="text-sm text-[#8B7355]">已完成</p>
          <p className="text-2xl font-bold text-[#2E8B57] mt-1">
            {moisteningRecords.filter((r) => r.soakEndTime).length}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <p className="text-sm text-[#8B7355]">平均水分增幅</p>
          <p className="text-2xl font-bold text-[#8B4513] mt-1">
            {moisteningRecords
              .filter((r) => r.moistureAfter)
              .reduce((sum, r) => sum + ((r.moistureAfter || 0) - r.moistureBefore), 0) /
              Math.max(moisteningRecords.filter((r) => r.moistureAfter).length, 1) | 0}
            %
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5DEB3]/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">批次号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">泡粮开始</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">泡粮结束</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">水温(℃)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">用水量(L)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">水分前(%)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">水分后(%)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">质检员</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {moisteningRecords.map((record) => (
                <tr key={record.id} className="hover:bg-[#FDF5E6] transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.batchNo}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.soakStartTime}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.soakEndTime || '-'}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.waterTemp}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.waterAmount}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.moistureBefore}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.moistureAfter || '-'}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.inspector}</td>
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
