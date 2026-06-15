import { useStore } from '@/store';
import { Shuffle, Plus, Search, Edit2, Trash2, Droplet, ThermometerSun, Beaker } from 'lucide-react';

export default function FermentationEntryPage() {
  const { fermentationRecords, pits } = useStore();

  const statusMap: Record<string, { label: string; className: string }> = {
    idle: { label: '空闲', className: 'bg-[#2E8B57]/15 text-[#2E8B57]' },
    fermenting: { label: '发酵中', className: 'bg-[#B8860B]/15 text-[#B8860B]' },
    cleaning: { label: '清洁中', className: 'bg-[#4169E1]/15 text-[#4169E1]' }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5D3A1A] flex items-center gap-2">
            <Shuffle className="w-7 h-7 text-[#8B4513]" />
            配糟入窖
          </h1>
          <p className="text-[#8B7355] mt-1">加曲拌糟配比、入窖酸度水分测定</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md">
          <Plus className="w-4 h-4" />
          新配糟入窖
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-2 text-[#8B7355]">
            <Beaker className="w-4 h-4" />
            <span className="text-sm">大曲配比均值</span>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A] mt-2">
            {(fermentationRecords.reduce((sum, r) => sum + r.daquRatio, 0) / Math.max(fermentationRecords.length, 1)).toFixed(1)}%
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-2 text-[#8B7355]">
            <Droplet className="w-4 h-4" />
            <span className="text-sm">入窖水分均值</span>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A] mt-2">
            {(fermentationRecords.reduce((sum, r) => sum + r.moisture, 0) / Math.max(fermentationRecords.length, 1)).toFixed(1)}%
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-2 text-[#8B7355]">
            <Beaker className="w-4 h-4" />
            <span className="text-sm">入窖酸度均值</span>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A] mt-2">
            {(fermentationRecords.reduce((sum, r) => sum + r.acidity, 0) / Math.max(fermentationRecords.length, 1)).toFixed(2)}
          </p>
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-2 text-[#8B7355]">
            <ThermometerSun className="w-4 h-4" />
            <span className="text-sm">入窖温度均值</span>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A] mt-2">
            {(fermentationRecords.reduce((sum, r) => sum + r.entryTemp, 0) / Math.max(fermentationRecords.length, 1)).toFixed(1)}℃
          </p>
        </div>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-[#5D3A1A] mb-3">窖池状态</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {pits.map((pit) => (
            <div
              key={pit.id}
              className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-[#5D3A1A]">{pit.pitNo}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusMap[pit.status].className}`}>
                  {statusMap[pit.status].label}
                </span>
              </div>
              <p className="text-xs text-[#8B7355]">窖龄：{pit.age}年</p>
              <p className="text-xs text-[#8B7355] mt-1">容量：{pit.capacity}kg</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-[#8B7355]" />
          <input
            type="text"
            placeholder="搜索批次号或窖池号..."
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
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">大曲配比</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">粮糟比</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">酸度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">水分</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">淀粉含量</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">入窖温度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">入窖日期</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {fermentationRecords.map((record) => (
                <tr key={record.id} className="hover:bg-[#FDF5E6] transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.batchNo}</td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-1 bg-[#5D3A1A]/10 text-[#5D3A1A] rounded-md text-sm font-medium">
                      {record.pitNo}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.daquRatio}%</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">1:{record.grainDistillersRatio}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.acidity}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.moisture}%</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.starchContent}%</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.entryTemp}℃</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.entryDate}</td>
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
