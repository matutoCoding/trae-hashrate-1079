import { useStore } from '@/store';
import { Wine, Plus, Search, Edit2, Trash2, Droplets, Percent, Scale } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export default function LiquorCollectionPage() {
  const { liquorCollectionRecords } = useStore();

  const totalWeight = liquorCollectionRecords.reduce((sum, r) => sum + r.weight, 0);
  const headWeight = liquorCollectionRecords.filter((r) => r.isHead).reduce((sum, r) => sum + r.weight, 0);
  const tailWeight = liquorCollectionRecords.filter((r) => r.isTail).reduce((sum, r) => sum + r.weight, 0);
  const bodyWeight = totalWeight - headWeight - tailWeight;

  const stageColors: Record<string, string> = {
    '酒头': '#8B2500',
    '前段酒': '#B8860B',
    '中段酒': '#DAA520',
    '尾段酒': '#CD853F',
    '酒尾': '#A0522D'
  };

  const chartData = liquorCollectionRecords
    .filter((r) => !r.isHead && !r.isTail)
    .map((r) => ({ name: r.stageName, weight: r.weight, alcohol: r.alcoholContent }));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5D3A1A] flex items-center gap-2">
            <Wine className="w-7 h-7 text-[#8B2500]" />
            量质摘酒
          </h1>
          <p className="text-[#8B7355] mt-1">按段量质摘酒、酒头酒尾分接、酒精度测量</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md">
          <Plus className="w-4 h-4" />
          新增摘酒记录
        </button>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#B8860B]/15 flex items-center justify-center">
              <Scale className="w-6 h-6 text-[#B8860B]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">总摘酒量</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{totalWeight} kg</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#8B2500]/15 flex items-center justify-center">
              <Droplets className="w-6 h-6 text-[#8B2500]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">酒头</p>
              <p className="text-2xl font-bold text-[#8B2500] mt-1">{headWeight} kg</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#DAA520]/15 flex items-center justify-center">
              <Wine className="w-6 h-6 text-[#DAA520]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">主体酒</p>
              <p className="text-2xl font-bold text-[#DAA520] mt-1">{bodyWeight} kg</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#A0522D]/15 flex items-center justify-center">
              <Percent className="w-6 h-6 text-[#A0522D]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">酒尾</p>
              <p className="text-2xl font-bold text-[#A0522D] mt-1">{tailWeight} kg</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
        <h2 className="text-lg font-semibold text-[#5D3A1A] mb-4">各段摘酒重量分布</h2>
        <div className="h-64">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D2B48C" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#8B7355' }} />
                <YAxis tick={{ fontSize: 12, fill: '#8B7355' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#FDF5E6',
                    border: '1px solid #D2B48C',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="weight" name="重量(kg)" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={stageColors[entry.name] || '#B8860B'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-full flex items-center justify-center text-[#8B7355] text-sm">
              暂无数据
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-[#8B7355]" />
          <input
            type="text"
            placeholder="搜索批次号或酒段..."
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
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">酒段名称</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">重量(kg)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">酒精度(%)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">温度校正</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">折算度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">感官品评</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">存放位置</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {liquorCollectionRecords.map((record) => (
                <tr key={record.id} className="hover:bg-[#FDF5E6] transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.batchNo}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-1 rounded-md text-sm font-medium ${
                        record.isHead
                          ? 'bg-[#8B2500]/15 text-[#8B2500]'
                          : record.isTail
                          ? 'bg-[#A0522D]/15 text-[#A0522D]'
                          : 'bg-[#B8860B]/15 text-[#8B4513]'
                      }`}
                    >
                      {record.stageName}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.weight}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.alcoholContent}%</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.tempCorrectedAlcohol ? `${record.tempCorrectedAlcohol}%` : '-'}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.convertedAlcohol ? `${record.convertedAlcohol}%` : '-'}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355] max-w-[200px] truncate" title={record.sensoryEvaluation}>
                    {record.sensoryEvaluation || '-'}
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.storageLocation || '-'}</td>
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
