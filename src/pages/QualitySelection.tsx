import { useState, useMemo } from 'react';
import { useStore } from '@/store';
import {
  Wine,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  AlertCircle,
  Filter,
  RotateCcw,
  Droplets,
  Percent,
  Scale,
  BarChart3
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

type StageFilterType = 'all' | 'head' | 'body' | 'tail';

export default function QualitySelectionPage() {
  const { liquorCollectionRecords, addLiquorCollectionRecord, updateLiquorCollectionRecord, deleteLiquorCollectionRecord } = useStore();

  const [batchFilter, setBatchFilter] = useState<string>('all');
  const [stageFilter, setStageFilter] = useState<StageFilterType>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    batchNo: '',
    stageName: '',
    weight: 0,
    alcoholContent: 0,
    tempCorrectedAlcohol: 0,
    convertedAlcohol: 0,
    sensoryEvaluation: '',
    isHead: false,
    isTail: false,
    storageLocation: '',
    operator: '',
    createDate: '',
    stageOrder: 1
  });

  const batchOptions = useMemo(() => {
    const options = new Set(liquorCollectionRecords.map((r) => r.batchNo));
    return Array.from(options);
  }, [liquorCollectionRecords]);

  const filteredRecords = useMemo(() => {
    const result = liquorCollectionRecords.filter((record) => {
      const matchBatch = batchFilter === 'all' || record.batchNo === batchFilter;
      let matchStage = true;
      if (stageFilter === 'head') {
        matchStage = record.isHead === true;
      } else if (stageFilter === 'tail') {
        matchStage = record.isTail === true;
      } else if (stageFilter === 'body') {
        matchStage = !record.isHead && !record.isTail;
      }
      return matchBatch && matchStage;
    });
    return result.sort((a, b) => {
      if (a.batchNo !== b.batchNo) {
        return a.batchNo.localeCompare(b.batchNo);
      }
      const aHasOrder = a.stageOrder != null && !isNaN(a.stageOrder);
      const bHasOrder = b.stageOrder != null && !isNaN(b.stageOrder);
      if (aHasOrder && bHasOrder) {
        return a.stageOrder - b.stageOrder;
      }
      if (aHasOrder) return -1;
      if (bHasOrder) return 1;
      return new Date(a.createDate).getTime() - new Date(b.createDate).getTime();
    });
  }, [liquorCollectionRecords, batchFilter, stageFilter]);

  const stats = useMemo(() => {
    const totalWeight = filteredRecords.reduce((sum, r) => sum + r.weight, 0);
    const headWeight = filteredRecords.filter((r) => r.isHead).reduce((sum, r) => sum + r.weight, 0);
    const tailWeight = filteredRecords.filter((r) => r.isTail).reduce((sum, r) => sum + r.weight, 0);
    const avgAlcohol =
      filteredRecords.length > 0
        ? (filteredRecords.reduce((sum, r) => sum + r.alcoholContent, 0) / filteredRecords.length).toFixed(1)
        : '0';
    return { totalWeight, headWeight, tailWeight, avgAlcohol };
  }, [filteredRecords]);

  const chartData = useMemo(() => {
    const stageMap = new Map<string, { name: string; weight: number; color: string; stageOrder: number; hasOrder: boolean; createDate: string }>();

    filteredRecords.forEach((record) => {
      const name = record.stageName;
      let color = '#B8860B';
      if (record.isHead) color = '#8B2500';
      else if (record.isTail) color = '#A0522D';
      const hasOrder = record.stageOrder != null && !isNaN(record.stageOrder);
      const order = record.stageOrder ?? Number.MAX_SAFE_INTEGER;

      if (stageMap.has(name)) {
        const existing = stageMap.get(name)!;
        existing.weight += record.weight;
        if (hasOrder && (!existing.hasOrder || order < existing.stageOrder)) {
          existing.stageOrder = order;
          existing.hasOrder = true;
        }
        if (record.createDate < existing.createDate) {
          existing.createDate = record.createDate;
        }
      } else {
        stageMap.set(name, { name, weight: record.weight, color, stageOrder: order, hasOrder, createDate: record.createDate });
      }
    });

    return Array.from(stageMap.values()).sort((a, b) => {
      if (a.hasOrder && b.hasOrder) {
        return a.stageOrder - b.stageOrder;
      }
      if (a.hasOrder) return -1;
      if (b.hasOrder) return 1;
      return new Date(a.createDate).getTime() - new Date(b.createDate).getTime();
    });
  }, [filteredRecords]);

  const getStageType = (record: any) => {
    if (record.isHead) return '酒头';
    if (record.isTail) return '酒尾';
    return '酒身';
  };

  const handleReset = () => {
    setBatchFilter('all');
    setStageFilter('all');
  };

  const handleAdd = () => {
    setEditingRecord(null);
    const selectedBatch = batchOptions[0] || '';
    const currentBatchRecords = liquorCollectionRecords.filter((r) => r.batchNo === selectedBatch);
    setFormData({
      batchNo: selectedBatch,
      stageName: '',
      weight: 0,
      alcoholContent: 0,
      tempCorrectedAlcohol: 0,
      convertedAlcohol: 0,
      sensoryEvaluation: '',
      isHead: false,
      isTail: false,
      storageLocation: '',
      operator: '',
      createDate: new Date().toISOString().split('T')[0],
      stageOrder: currentBatchRecords.length + 1
    });
    setModalOpen(true);
  };

  const handleEdit = (record: any) => {
    setEditingRecord(record);
    const currentBatchRecords = liquorCollectionRecords.filter((r) => r.batchNo === record.batchNo);
    const defaultOrder = record.stageOrder ?? currentBatchRecords.length + 1;
    setFormData({
      batchNo: record.batchNo,
      stageName: record.stageName,
      weight: record.weight,
      alcoholContent: record.alcoholContent,
      tempCorrectedAlcohol: record.tempCorrectedAlcohol || 0,
      convertedAlcohol: record.convertedAlcohol || 0,
      sensoryEvaluation: record.sensoryEvaluation || '',
      isHead: record.isHead || false,
      isTail: record.isTail || false,
      storageLocation: record.storageLocation || '',
      operator: record.operator,
      createDate: record.createDate,
      stageOrder: defaultOrder
    });
    setModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      deleteLiquorCollectionRecord(deleteId);
    }
    setDeleteConfirmOpen(false);
    setDeleteId(null);
  };

  const handleSubmit = () => {
    if (!formData.batchNo.trim()) {
      alert('请选择批次号');
      return;
    }
    if (!formData.stageName.trim()) {
      alert('请输入酒段名称');
      return;
    }
    if (!formData.operator.trim()) {
      alert('请输入操作人员');
      return;
    }

    const submitData: any = {
      ...formData,
      batchId: ''
    };

    if (editingRecord) {
      updateLiquorCollectionRecord(editingRecord.id, submitData);
    } else {
      addLiquorCollectionRecord(submitData);
    }
    setModalOpen(false);
  };

  const stageColors: Record<string, string> = {
    '酒头': '#8B2500',
    '前段酒': '#B8860B',
    '中段酒': '#DAA520',
    '后段酒': '#CD853F',
    '酒尾': '#A0522D'
  };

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
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md"
        >
          <Plus className="w-4 h-4" />
          新增摘酒记录
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#B8860B]/15 flex items-center justify-center">
              <Scale className="w-6 h-6 text-[#B8860B]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">总摘酒量</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{stats.totalWeight} kg</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#8B2500]/15 flex items-center justify-center">
              <Droplets className="w-6 h-6 text-[#8B2500]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">酒头重量</p>
              <p className="text-2xl font-bold text-[#8B2500] mt-1">{stats.headWeight} kg</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#A0522D]/15 flex items-center justify-center">
              <Percent className="w-6 h-6 text-[#A0522D]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">酒尾重量</p>
              <p className="text-2xl font-bold text-[#A0522D] mt-1">{stats.tailWeight} kg</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#DAA520]/15 flex items-center justify-center">
              <Wine className="w-6 h-6 text-[#DAA520]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">平均酒精度</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{stats.avgAlcohol}%</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
        <h2 className="text-lg font-semibold text-[#5D3A1A] mb-4 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-[#B8860B]" />
          各酒段重量对比
        </h2>
        <div className="h-64">
          {chartData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#D2B48C" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#8B7355' }} />
                <YAxis tick={{ fontSize: 12, fill: '#8B7355' }} />
                <Tooltip
                  formatter={(value: number) => [`${value} kg`, '重量']}
                  contentStyle={{
                    backgroundColor: '#FDF5E6',
                    border: '1px solid #D2B48C',
                    borderRadius: '8px',
                    fontSize: '12px'
                  }}
                />
                <Bar dataKey="weight" name="重量(kg)" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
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
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#8B7355]" />
            <select
              value={batchFilter}
              onChange={(e) => setBatchFilter(e.target.value)}
              className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm min-w-[180px]"
            >
              <option value="all">全部批次</option>
              {batchOptions.map((batch) => (
                <option key={batch} value={batch}>
                  {batch}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#8B7355]" />
            <select
              value={stageFilter}
              onChange={(e) => setStageFilter(e.target.value as StageFilterType)}
              className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
            >
              <option value="all">全部类型</option>
              <option value="head">酒头</option>
              <option value="body">酒身</option>
              <option value="tail">酒尾</option>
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
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">酒段名称</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">顺序</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">重量(kg)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">实测酒精度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">换算酒精度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">感官评价</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">类型</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {filteredRecords.map((record, index) => (
                <tr key={record.id} className="hover:bg-[#FDF5E6] transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.batchNo}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-1 rounded-md text-sm font-medium ${
                        record.isHead
                          ? 'bg-[#8B2500]/15 text-[#8B2500]'
                          : record.isTail
                          ? 'bg-[#A0522D]/15 text-[#A0522D]'
                          : 'bg-[#B8860B]/15 text-[#B84513]'
                      }`}
                    >
                      {record.stageName}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.stageOrder != null && !isNaN(record.stageOrder) ? record.stageOrder : '-'}</td>
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.weight}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.alcoholContent}%</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">
                    {record.convertedAlcohol ? `${record.convertedAlcohol}%` : '-'}
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8B7355] max-w-[200px] truncate" title={record.sensoryEvaluation}>
                    {record.sensoryEvaluation || '-'}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        record.isHead
                          ? 'bg-[#8B2500]/15 text-[#8B2500]'
                          : record.isTail
                          ? 'bg-[#A0522D]/15 text-[#A0522D]'
                          : 'bg-[#2E8B57]/15 text-[#2E8B57]'
                      }`}
                    >
                      {getStageType(record)}
                    </span>
                  </td>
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
              ))}
            </tbody>
          </table>
        </div>
        {filteredRecords.length === 0 && (
          <div className="text-center py-12 text-[#8B7355]">
            <Wine className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>暂无符合条件的摘酒记录</p>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-hidden">
            <div className="bg-gradient-to-r from-[#5D3A1A] to-[#8B4513] px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {editingRecord ? '编辑摘酒记录' : '新增摘酒记录'}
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
                  <select
                    value={formData.batchNo}
                    onChange={(e) => {
                      const newBatchNo = e.target.value;
                      if (!editingRecord) {
                        const currentBatchRecords = liquorCollectionRecords.filter((r) => r.batchNo === newBatchNo);
                        setFormData({
                          ...formData,
                          batchNo: newBatchNo,
                          stageOrder: currentBatchRecords.length + 1
                        });
                      } else {
                        setFormData({
                          ...formData,
                          batchNo: newBatchNo
                        });
                      }
                    }}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  >
                    {batchOptions.length > 0 ? (
                      batchOptions.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))
                    ) : (
                      <option value="">请选择批次</option>
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">酒段名称</label>
                  <input
                    type="text"
                    value={formData.stageName}
                    onChange={(e) => setFormData({ ...formData, stageName: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                    placeholder="如 酒头、前段酒、中段酒等"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">酒段顺序</label>
                  <input
                    type="number"
                    value={formData.stageOrder}
                    onChange={(e) =>
                      setFormData({ ...formData, stageOrder: parseInt(e.target.value) || 1 })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">重量(kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.weight}
                    onChange={(e) =>
                      setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">实测酒精度(%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.alcoholContent}
                    onChange={(e) =>
                      setFormData({ ...formData, alcoholContent: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">测量温度(℃)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.tempCorrectedAlcohol}
                    onChange={(e) =>
                      setFormData({ ...formData, tempCorrectedAlcohol: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">换算酒精度(%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.convertedAlcohol}
                    onChange={(e) =>
                      setFormData({ ...formData, convertedAlcohol: parseFloat(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">类型选择</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isHead}
                      onChange={(e) =>
                        setFormData({ ...formData, isHead: e.target.checked, isTail: e.target.checked ? false : formData.isTail })
                      }
                      className="w-4 h-4 accent-[#8B2500]"
                    />
                    <span className="text-sm text-[#5D3A1A]">酒头</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isTail}
                      onChange={(e) =>
                        setFormData({ ...formData, isTail: e.target.checked, isHead: e.target.checked ? false : formData.isHead })
                      }
                      className="w-4 h-4 accent-[#A0522D]"
                    />
                    <span className="text-sm text-[#5D3A1A]">酒尾</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">感官评价</label>
                <textarea
                  value={formData.sensoryEvaluation}
                  onChange={(e) => setFormData({ ...formData, sensoryEvaluation: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm resize-none h-20"
                  placeholder="请输入感官评价描述"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">存放位置</label>
                  <input
                    type="text"
                    value={formData.storageLocation}
                    onChange={(e) => setFormData({ ...formData, storageLocation: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                    placeholder="如 特等酒库-A区-1号坛"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">操作人员</label>
                  <input
                    type="text"
                    value={formData.operator}
                    onChange={(e) => setFormData({ ...formData, operator: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                    placeholder="请输入操作人员姓名"
                  />
                </div>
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
                确定要删除这条摘酒记录吗？此操作不可撤销。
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
