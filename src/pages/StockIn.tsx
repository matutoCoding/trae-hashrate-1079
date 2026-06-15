import { useState, useMemo } from 'react';
import { useStore } from '@/store';
import {
  Package,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  AlertCircle,
  Filter,
  RotateCcw,
  Archive,
  Boxes,
  Warehouse,
  PieChart as PieChartIcon
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

type GradeFilterType = 'all' | 'superior' | 'first' | 'second' | 'third';

const gradeMap: Record<string, { label: string; color: string; bgColor: string; textColor: string; gradient: string; Icon: any }> = {
  superior: {
    label: '特等',
    color: '#8B2500',
    bgColor: 'bg-[#8B2500]/15',
    textColor: 'text-[#8B2500]',
    gradient: 'from-[#8B2500] to-[#A52A2A]',
    Icon: Archive
  },
  first: {
    label: '优等',
    color: '#B8860B',
    bgColor: 'bg-[#B8860B]/15',
    textColor: 'text-[#B84513]',
    gradient: 'from-[#B8860B] to-[#DAA520]',
    Icon: Boxes
  },
  second: {
    label: '一级',
    color: '#DAA520',
    bgColor: 'bg-[#DAA520]/15',
    textColor: 'text-[#DAA520]',
    gradient: 'from-[#DAA520] to-[#CD853F]',
    Icon: Package
  },
  third: {
    label: '二级',
    color: '#A0522D',
    bgColor: 'bg-[#A0522D]/15',
    textColor: 'text-[#A0522D]',
    gradient: 'from-[#A0522D] to-[#8B4513]',
    Icon: Warehouse
  }
};

export default function StockInPage() {
  const { baseLiquorInventories, addBaseLiquorInventory, updateBaseLiquorInventory, deleteBaseLiquorInventory } = useStore();

  const [searchKeyword, setSearchKeyword] = useState('');
  const [gradeFilter, setGradeFilter] = useState<GradeFilterType>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    batchNo: '',
    grade: 'first' as 'superior' | 'first' | 'second' | 'third',
    weight: 0,
    jarNo: '',
    storageLocation: '',
    entryDate: '',
    alcoholContent: 0,
    evaluator: '',
    evaluationNotes: '',
    currentStock: 0
  });

  const gradeStats = useMemo(() => {
    const totalStock = baseLiquorInventories.reduce((sum, r) => sum + r.currentStock, 0);
    const totalCount = baseLiquorInventories.length;
    const totalAlcohol = baseLiquorInventories.reduce((sum, r) => sum + r.alcoholContent, 0);
    const avgAlcohol = totalCount > 0 ? (totalAlcohol / totalCount).toFixed(1) : '0.0';

    const grades = Object.keys(gradeMap);
    const perGrade = grades.map((gradeKey) => {
      const records = baseLiquorInventories.filter((r) => r.grade === gradeKey);
      const stock = records.reduce((sum, r) => sum + r.currentStock, 0);
      const count = records.length;
      const percent = totalStock > 0 ? ((stock / totalStock) * 100).toFixed(1) : '0.0';
      return { grade: gradeKey, stock, count, percent };
    });

    return { totalStock, totalCount, avgAlcohol, perGrade };
  }, [baseLiquorInventories]);

  const filteredRecords = useMemo(() => {
    return baseLiquorInventories.filter((record) => {
      const matchKeyword =
        record.batchNo.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        record.jarNo.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        record.storageLocation.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        record.evaluator.toLowerCase().includes(searchKeyword.toLowerCase());
      const matchGrade = gradeFilter === 'all' || record.grade === gradeFilter;
      return matchKeyword && matchGrade;
    });
  }, [baseLiquorInventories, searchKeyword, gradeFilter]);

  const pieData = useMemo(() => {
    const grades = Object.keys(gradeMap);
    return grades
      .map((grade) => {
        const gradeInfo = gradeMap[grade];
        const value = filteredRecords
          .filter((r) => r.grade === grade)
          .reduce((sum, r) => sum + r.currentStock, 0);
        return {
          name: gradeInfo.label,
          value,
          color: gradeInfo.color
        };
      })
      .filter((d) => d.value > 0);
  }, [filteredRecords]);

  const handleReset = () => {
    setSearchKeyword('');
    setGradeFilter('all');
  };

  const handleCardClick = (gradeKey: string) => {
    setGradeFilter(gradeKey as GradeFilterType);
  };

  const handleAdd = () => {
    setEditingRecord(null);
    setFormData({
      batchNo: '',
      grade: 'first',
      weight: 0,
      jarNo: '',
      storageLocation: '',
      entryDate: new Date().toISOString().split('T')[0],
      alcoholContent: 0,
      evaluator: '',
      evaluationNotes: '',
      currentStock: 0
    });
    setModalOpen(true);
  };

  const handleEdit = (record: any) => {
    setEditingRecord(record);
    setFormData({
      batchNo: record.batchNo,
      grade: record.grade,
      weight: record.weight,
      jarNo: record.jarNo,
      storageLocation: record.storageLocation,
      entryDate: record.entryDate,
      alcoholContent: record.alcoholContent,
      evaluator: record.evaluator,
      evaluationNotes: record.evaluationNotes || '',
      currentStock: record.currentStock
    });
    setModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      deleteBaseLiquorInventory(deleteId);
    }
    setDeleteConfirmOpen(false);
    setDeleteId(null);
  };

  const handleSubmit = () => {
    if (!formData.batchNo.trim()) {
      alert('请输入批次号');
      return;
    }
    if (!formData.jarNo.trim()) {
      alert('请输入坛号');
      return;
    }
    if (!formData.evaluator.trim()) {
      alert('请输入评酒师');
      return;
    }

    const submitData: any = {
      ...formData,
      batchId: ''
    };

    if (editingRecord) {
      updateBaseLiquorInventory(editingRecord.id, submitData);
    } else {
      addBaseLiquorInventory(submitData);
    }
    setModalOpen(false);
  };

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
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md"
        >
          <Plus className="w-4 h-4" />
          新增入库
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {gradeStats.perGrade.map(({ grade, stock, count, percent }) => {
          const info = gradeMap[grade];
          const Icon = info.Icon;
          const isSelected = gradeFilter === grade;
          return (
            <div
              key={grade}
              onClick={() => handleCardClick(grade)}
              className={`cursor-pointer rounded-xl p-5 text-white shadow-lg transition-all duration-200 bg-gradient-to-br ${info.gradient} ${
                isSelected ? 'ring-4 ring-offset-2 ring-[#5D3A1A] scale-[1.02]' : 'hover:scale-[1.01] hover:shadow-xl'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs font-medium bg-white/25 px-2 py-0.5 rounded-full">
                  {info.label}
                </span>
              </div>
              <p className="text-2xl font-bold mb-1">{stock} kg</p>
              <div className="flex items-center justify-between text-xs opacity-90">
                <span>{count} 条记录</span>
                <span className="font-medium">{percent}%</span>
              </div>
            </div>
          );
        })}

        <div
          onClick={() => handleCardClick('all')}
          className={`cursor-pointer rounded-xl p-5 border shadow-sm transition-all duration-200 bg-gradient-to-br from-white to-[#FFF8DC] border-[#D2B48C]/50 ${
            gradeFilter === 'all' ? 'ring-4 ring-offset-2 ring-[#5D3A1A] scale-[1.02]' : 'hover:scale-[1.01] hover:shadow-md'
          }`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-lg bg-[#5D3A1A]/15 flex items-center justify-center">
              <PieChartIcon className="w-5 h-5 text-[#5D3A1A]" />
            </div>
            <span className="text-xs font-medium bg-[#5D3A1A]/15 text-[#5D3A1A] px-2 py-0.5 rounded-full">
              总览
            </span>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A] mb-1">{gradeStats.totalStock} kg</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between text-xs text-[#8B7355]">
              <span>记录数</span>
              <span className="font-medium text-[#5D3A1A]">{gradeStats.totalCount}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#8B7355]">
              <span>平均酒精度</span>
              <span className="font-medium text-[#5D3A1A]">{gradeStats.avgAlcohol}%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <h2 className="text-lg font-semibold text-[#5D3A1A] mb-4 flex items-center gap-2">
            <PieChartIcon className="w-5 h-5 text-[#B8860B]" />
            等级占比
          </h2>
          <div className="h-64">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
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
                    formatter={(value: string) => (
                      <span className="text-sm text-[#5D3A1A]">{value}</span>
                    )}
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
          <h2 className="text-lg font-semibold text-[#5D3A1A] mb-4">快速概览</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {filteredRecords.slice(0, 6).map((inv) => {
              const gradeInfo = gradeMap[inv.grade];
              return (
                <div
                  key={inv.id}
                  className={`p-3 rounded-xl border-2 ${gradeInfo.bgColor} border-[#D2B48C]/50 hover:shadow-md transition-shadow cursor-pointer`}
                  onClick={() => handleEdit(inv)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#5D3A1A]">{inv.jarNo}</span>
                    <span className={`text-xs font-medium ${gradeInfo.textColor}`}>
                      {gradeInfo.label}
                    </span>
                  </div>
                  <p className="text-lg font-bold text-[#5D3A1A]">{inv.currentStock} kg</p>
                  <p className="text-xs text-[#8B7355] mt-1 truncate">{inv.storageLocation}</p>
                </div>
              );
            })}
          </div>
          {filteredRecords.length === 0 && (
            <div className="text-center py-8 text-[#8B7355]">
              <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">暂无库存数据</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[#8B7355]" />
            <input
              type="text"
              placeholder="搜索批次号、坛号、存放位置或评酒师..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="flex-1 px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#8B7355]" />
            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value as GradeFilterType)}
              className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
            >
              <option value="all">全部等级</option>
              {Object.entries(gradeMap).map(([key, info]) => (
                <option key={key} value={key}>
                  {info.label}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-4 py-2 border border-[#D2B48C] rounded-lg hover:bg-[#F5DEB3]/50 transition-colors text-sm text-[#5D3A1A]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            重置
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
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">重量(kg)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">坛号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">存放位置</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">入库日期</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">酒精度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">评酒师</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {filteredRecords.map((record) => {
                const gradeInfo = gradeMap[record.grade];
                return (
                  <tr key={record.id} className="hover:bg-[#FDF5E6] transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.batchNo}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-1 rounded-md text-sm font-medium ${gradeInfo.bgColor} ${gradeInfo.textColor} border border-[#D2B48C]/50`}
                      >
                        {gradeInfo.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.weight}</td>
                    <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.jarNo}</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.storageLocation}</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.entryDate}</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.alcoholContent}%</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.evaluator}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit(record)}
                          className="p-1.5 hover:bg-[#B8860B]/10 rounded transition-colors"
                          title="编辑"
                        >
                          <Edit2 className="w-4 h-4 text-[#B8860B]" />
                        </button>
                        <button
                          onClick={() => handleDeleteClick(record.id)}
                          className="p-1.5 hover:bg-[#8B2500]/10 rounded transition-colors"
                          title="删除"
                        >
                          <Trash2 className="w-4 h-4 text-[#8B2500]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredRecords.length === 0 && (
          <div className="text-center py-12 text-[#8B7355]">
            <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>暂无符合条件的入库记录</p>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-hidden">
            <div className="bg-gradient-to-r from-[#5D3A1A] to-[#8B4513] px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {editingRecord ? '编辑入库记录' : '新增入库记录'}
              </h2>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-64px)] space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">批次号</label>
                  <input
                    type="text"
                    value={formData.batchNo}
                    onChange={(e) => setFormData({ ...formData, batchNo: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                    placeholder="如 PC20260601001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">等级</label>
                  <select
                    value={formData.grade}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        grade: e.target.value as 'superior' | 'first' | 'second' | 'third'
                      })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  >
                    {Object.entries(gradeMap).map(([key, info]) => (
                      <option key={key} value={key}>
                        {info.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">重量(kg)</label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">酒精度(%)</label>
                  <input
                    type="number"
                    value={formData.alcoholContent}
                    onChange={(e) =>
                      setFormData({ ...formData, alcoholContent: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">坛号</label>
                  <input
                    type="text"
                    value={formData.jarNo}
                    onChange={(e) => setFormData({ ...formData, jarNo: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                    placeholder="如 T-特级-001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">入库日期</label>
                  <input
                    type="date"
                    value={formData.entryDate}
                    onChange={(e) => setFormData({ ...formData, entryDate: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">存放位置</label>
                <input
                  type="text"
                  value={formData.storageLocation}
                  onChange={(e) => setFormData({ ...formData, storageLocation: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  placeholder="如 特级酒库-A区-1排"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">评酒师</label>
                  <input
                    type="text"
                    value={formData.evaluator}
                    onChange={(e) => setFormData({ ...formData, evaluator: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                    placeholder="请输入评酒师姓名"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">当前库存(kg)</label>
                  <input
                    type="number"
                    value={formData.currentStock}
                    onChange={(e) =>
                      setFormData({ ...formData, currentStock: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">评价备注</label>
                <textarea
                  value={formData.evaluationNotes}
                  onChange={(e) => setFormData({ ...formData, evaluationNotes: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm resize-none h-20"
                  placeholder="请输入评价备注"
                />
              </div>
            </div>
            <div className="px-6 pb-6 flex justify-end gap-3">
              <button
                onClick={() => setModalOpen(false)}
                className="px-5 py-2.5 border border-[#D2B48C] rounded-lg text-[#5D3A1A] hover:bg-[#F5DEB3]/50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSubmit}
                className="px-5 py-2.5 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors"
              >
                {editingRecord ? '保存修改' : '确认新增'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteConfirmOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm">
            <div className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#8B2500]/15 flex items-center justify-center">
                <AlertCircle className="w-8 h-8 text-[#8B2500]" />
              </div>
              <h3 className="text-lg font-bold text-[#5D3A1A] mb-2">确认删除</h3>
              <p className="text-sm text-[#8B7355]">
                确定要删除这条入库记录吗？此操作不可撤销。
              </p>
            </div>
            <div className="px-6 pb-6 flex gap-3">
              <button
                onClick={() => {
                  setDeleteConfirmOpen(false);
                  setDeleteId(null);
                }}
                className="flex-1 px-4 py-2.5 border border-[#D2B48C] rounded-lg text-[#5D3A1A] hover:bg-[#F5DEB3]/50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 px-4 py-2.5 bg-[#8B2500] text-white rounded-lg hover:bg-[#6B1D00] transition-colors"
              >
                确认删除
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
