import { useStore } from '@/store';
import { ArrowUpDown, Plus, Search, Edit2, Trash2, Gauge, Thermometer, Clock } from 'lucide-react';

export default function DistillationPage() {
  const { distillationRecords } = useStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5D3A1A] flex items-center gap-2">
            <ArrowUpDown className="w-7 h-7 text-[#8B2500]" />
            起窖蒸馏
          </h1>
          <p className="text-[#8B7355] mt-1">起窖出甑蒸馏作业记录</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md">
          <Plus className="w-4 h-4" />
          新增蒸馏记录
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-white to-[#FFEFD5] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#8B2500]/15 flex items-center justify-center">
              <Gauge className="w-6 h-6 text-[#8B2500]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">蒸馏批次</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{distillationRecords.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFEFD5] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#B8860B]/15 flex items-center justify-center">
              <Gauge className="w-6 h-6 text-[#B8860B]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">平均气压</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">
                {(distillationRecords.reduce((sum, r) => sum + r.steamPressure, 0) / Math.max(distillationRecords.length, 1)).toFixed(2)} MPa
              </p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFEFD5] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#DC143C]/15 flex items-center justify-center">
              <Thermometer className="w-6 h-6 text-[#DC143C]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">平均温度</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">
                {(distillationRecords.reduce((sum, r) => sum + r.distillationTemp, 0) / Math.max(distillationRecords.length, 1)).toFixed(1)} ℃
              </p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFEFD5] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#2E8B57]/15 flex items-center justify-center">
              <Clock className="w-6 h-6 text-[#2E8B57]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">平均时长</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">
                {(distillationRecords.reduce((sum, r) => sum + (r.distillationDuration || 0), 0) / Math.max(distillationRecords.filter(r => r.distillationDuration).length, 1)).toFixed(0)} 分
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
              placeholder="搜索批次号或窖池号..."
              className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm w-56"
            />
          </div>
          <select className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm">
            <option>全部甑号</option>
            <option>甑1号</option>
            <option>甑2号</option>
          </select>
          <button className="px-4 py-2 border border-[#D2B48C] rounded-lg hover:bg-[#F5DEB3]/50 transition-colors text-sm text-[#5D3A1A]">
            导出数据
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5DEB3]/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">批次号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">窖池号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">起窖日期</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">甑号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸馏顺序</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸汽压力</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸馏温度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">时长(分钟)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作员</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {distillationRecords.map((record) => (
                <tr key={record.id} className="hover:bg-[#FDF5E6] transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.batchNo}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.pitNo}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.startDate}</td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-1 bg-[#8B2500]/15 text-[#8B2500] rounded-md text-sm font-medium">
                      {record.retortNo}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">第{record.distillationOrder}甑</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.steamPressure} MPa</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.distillationTemp} ℃</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.distillationDuration || '-'}</td>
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
