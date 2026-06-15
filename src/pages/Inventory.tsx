import { useStore } from '@/store';
import { Package, Plus, Search, Edit2, Trash2, TrendingUp, Boxes, Archive } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

export default function InventoryPage() {
  const { baseLiquorInventories } = useStore();

  const gradeMap: Record<string, { label: string; color: string; className: string }> = {
    superior: { label: '特级', color: '#8B2500', className: 'bg-[#8B2500]/15 text-[#8B2500] border-[#8B2500]/30' },
    first: { label: '一级', color: '#B8860B', className: 'bg-[#B8860B]/15 text-[#8B4513] border-[#B8860B]/30' },
    second: { label: '二级', color: '#DAA520', className: 'bg-[#DAA520]/15 text-[#8B7355] border-[#DAA520]/30' },
    third: { label: '三级', color: '#A0522D', className: 'bg-[#A0522D]/15 text-[#A0522D] border-[#A0522D]/30' }
  };

  const totalStock = baseLiquorInventories.reduce((sum, i) => sum + i.currentStock, 0);

  const gradeData = ['superior', 'first', 'second', 'third'].map((grade) => ({
    name: gradeMap[grade].label,
    value: baseLiquorInventories.filter((i) => i.grade === grade).reduce((sum, i) => sum + i.currentStock, 0),
    color: gradeMap[grade].color
  })).filter((d) => d.value > 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5D3A1A] flex items-center gap-2">
            <Package className="w-7 h-7 text-[#8B4513]" />
            基酒入库
          </h1>
          <p className="text-[#8B7355] mt-1">基酒分级入坛、入库台账管理</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md">
          <Plus className="w-4 h-4" />
          新增入库
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-[#8B2500] to-[#A52A2A] rounded-xl p-5 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-80">特级酒库存</p>
              <p className="text-3xl font-bold mt-2">
                {baseLiquorInventories.filter((i) => i.grade === 'superior').reduce((sum, i) => sum + i.currentStock, 0)} kg
              </p>
            </div>
            <Archive className="w-10 h-10 opacity-60" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-[#B8860B] to-[#DAA520] rounded-xl p-5 text-white shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">一级酒库存</p>
              <p className="text-3xl font-bold mt-2">
                {baseLiquorInventories.filter((i) => i.grade === 'first').reduce((sum, i) => sum + i.currentStock, 0)} kg
              </p>
            </div>
            <Boxes className="w-10 h-10 opacity-70" />
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#5D3A1A]/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#5D3A1A]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">总库存量</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{totalStock} kg</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#8B4513]/10 flex items-center justify-center">
              <Package className="w-6 h-6 text-[#8B4513]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">入库记录</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{baseLiquorInventories.length} 条</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <h2 className="text-lg font-semibold text-[#5D3A1A] mb-4">等级占比</h2>
          <div className="h-64">
            {gradeData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={gradeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {gradeData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) => [`${value} kg`, '库存']}
                    contentStyle={{
                      backgroundColor: '#FDF5E6',
                      border: '1px solid #D2B48C',
                      borderRadius: '8px',
                      fontSize: '12px'
                    }}
                  />
                  <Legend
                    formatter={(value: string) => <span className="text-sm text-[#5D3A1A]">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-[#8B7355] text-sm">
                暂无库存数据
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-2 bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <h2 className="text-lg font-semibold text-[#5D3A1A] mb-4">酒坛分配概览</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {baseLiquorInventories.map((inv) => (
              <div
                key={inv.id}
                className={`p-3 rounded-xl border-2 ${gradeMap[inv.grade].className} hover:shadow-md transition-shadow cursor-pointer`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold opacity-80">{inv.jarNo}</span>
                  <span className="text-xs font-medium">{gradeMap[inv.grade].label}</span>
                </div>
                <p className="text-lg font-bold">{inv.currentStock} kg</p>
                <p className="text-xs opacity-70 mt-1 truncate">{inv.storageLocation}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-[#8B7355]" />
            <input
              type="text"
              placeholder="搜索批次号或坛号..."
              className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm w-56"
            />
          </div>
          <select className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm">
            <option>全部等级</option>
            <option>特级</option>
            <option>一级</option>
            <option>二级</option>
            <option>三级</option>
          </select>
          <button className="px-4 py-2 border border-[#D2B48C] rounded-lg hover:bg-[#F5DEB3]/50 transition-colors text-sm text-[#5D3A1A]">
            导出台账
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5DEB3]/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">批次号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">等级</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">入库重量</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">当前库存</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">酒精度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">坛号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">存放位置</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">入库日期</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {baseLiquorInventories.map((inv) => (
                <tr key={inv.id} className="hover:bg-[#FDF5E6] transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{inv.batchNo}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded-md text-sm font-medium ${gradeMap[inv.grade].className} border`}>
                      {gradeMap[inv.grade].label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{inv.weight} kg</td>
                  <td className="px-4 py-3 text-sm font-medium text-[#2E8B57]">{inv.currentStock} kg</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{inv.alcoholContent}%</td>
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{inv.jarNo}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{inv.storageLocation}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{inv.entryDate}</td>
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
