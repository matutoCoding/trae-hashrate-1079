import { useStore } from '@/store';
import { Flame, Plus, Search, Edit2, Trash2, Clock, Thermometer, Gauge } from 'lucide-react';

export default function SteamingPage() {
  const { steamingRecords } = useStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5D3A1A] flex items-center gap-2">
            <Flame className="w-7 h-7 text-[#8B2500]" />
            蒸煮糊化
          </h1>
          <p className="text-[#8B7355] mt-1">上甑蒸煮糊化作业记录</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md">
          <Plus className="w-4 h-4" />
          新增蒸煮记录
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#B8860B]/15 flex items-center justify-center">
              <Gauge className="w-6 h-6 text-[#B8860B]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">蒸汽压力均值</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">
                {(steamingRecords.reduce((sum, r) => sum + r.steamPressure, 0) / Math.max(steamingRecords.length, 1)).toFixed(2)} MPa
              </p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#8B2500]/15 flex items-center justify-center">
              <Thermometer className="w-6 h-6 text-[#8B2500]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">蒸煮温度均值</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">
                {(steamingRecords.reduce((sum, r) => sum + r.steamingTemp, 0) / Math.max(steamingRecords.length, 1)).toFixed(1)} ℃
              </p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#2E8B57]/15 flex items-center justify-center">
              <Clock className="w-6 h-6 text-[#2E8B57]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">平均糊化度</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">
                {(steamingRecords.reduce((sum, r) => sum + (r.gelatinizationRate || 0), 0) / Math.max(steamingRecords.filter(r => r.gelatinizationRate).length, 1)).toFixed(1)} %
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-[#8B7355]" />
            <input
              type="text"
              placeholder="搜索批次号或甑号..."
              className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm w-56"
            />
          </div>
          <button className="px-4 py-2 border border-[#D2B48C] rounded-lg hover:bg-[#F5DEB3]/50 transition-colors text-sm text-[#5D3A1A]">
            导出记录
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5DEB3]/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">批次号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">甑号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">上甑开始</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸汽压力</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸煮温度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">糊化度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">时长(分钟)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作员</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {steamingRecords.map((record) => (
                <tr key={record.id} className="hover:bg-[#FDF5E6] transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.batchNo}</td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-1 bg-[#B8860B]/15 text-[#8B4513] rounded-md text-sm font-medium">
                      {record.retortNo}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.loadingStartTime}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.steamPressure} MPa</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.steamingTemp} ℃</td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-medium text-[#2E8B57]">{record.gelatinizationRate}%</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.steamingDuration || '-'}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.operator}</td>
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
