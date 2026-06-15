import { useState, useMemo } from 'react';
import { useStore } from '@/store';
import {
  ArrowUpDown,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Gauge,
  Thermometer,
  Clock,
  AlertCircle,
  Filter,
  RotateCcw
} from 'lucide-react';

export default function DistillationPage() {
  const { distillationRecords, addDistillationRecord, updateDistillationRecord, deleteDistillationRecord } = useStore();

  const [searchKeyword, setSearchKeyword] = useState('');
  const [retortFilter, setRetortFilter] = useState<string>('all');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    batchNo: '',
    pitNo: '',
    retortNo: '甑1号',
    startDate: '',
    distillationDuration: 180,
    steamPressure: 0.1,
    distillationTemp: 98,
    distillationOrder: 1,
    operator: '',
    notes: ''
  });

  const filteredRecords = useMemo(() => {
    return distillationRecords.filter((record) => {
      const matchKeyword =
        record.batchNo.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        record.pitNo.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        record.operator.toLowerCase().includes(searchKeyword.toLowerCase());
      const matchRetort = retortFilter === 'all' || record.retortNo === retortFilter;
      return matchKeyword && matchRetort;
    });
  }, [distillationRecords, searchKeyword, retortFilter]);

  const stats = useMemo(() => {
    const total = filteredRecords.length;
    const distilling = filteredRecords.filter((r) => !r.distillationDuration).length;
    const avgDuration =
      filteredRecords.filter((r) => r.distillationDuration).length > 0
        ? (
            filteredRecords
              .filter((r) => r.distillationDuration)
              .reduce((sum, r) => sum + (r.distillationDuration || 0), 0) /
            filteredRecords.filter((r) => r.distillationDuration).length
          ).toFixed(0)
        : '0';
    const avgAlcohol =
      filteredRecords.length > 0
        ? (
            filteredRecords.reduce((sum, r) => sum + r.distillationTemp, 0) /
            filteredRecords.length
          ).toFixed(1)
        : '0';
    return { total, distilling, avgDuration, avgAlcohol };
  }, [filteredRecords]);

  const retortOptions = useMemo(() => {
    const options = new Set(distillationRecords.map((r) => r.retortNo));
    return Array.from(options);
  }, [distillationRecords]);

  const handleReset = () => {
    setSearchKeyword('');
    setRetortFilter('all');
  };

  const handleAdd = () => {
    setEditingRecord(null);
    setFormData({
      batchNo: '',
      pitNo: '',
      retortNo: retortOptions[0] || '甑1号',
      startDate: new Date().toISOString().split('T')[0],
      distillationDuration: 180,
      steamPressure: 0.1,
      distillationTemp: 98,
      distillationOrder: 1,
      operator: '',
      notes: ''
    });
    setModalOpen(true);
  };

  const handleEdit = (record: any) => {
    setEditingRecord(record);
    setFormData({
      batchNo: record.batchNo,
      pitNo: record.pitNo,
      retortNo: record.retortNo,
      startDate: record.startDate,
      distillationDuration: record.distillationDuration || 180,
      steamPressure: record.steamPressure,
      distillationTemp: record.distillationTemp,
      distillationOrder: record.distillationOrder,
      operator: record.operator,
      notes: record.notes || ''
    });
    setModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      deleteDistillationRecord(deleteId);
    }
    setDeleteConfirmOpen(false);
    setDeleteId(null);
  };

  const handleSubmit = () => {
    if (!formData.batchNo.trim()) {
      alert('请输入批次号');
      return;
    }
    if (!formData.pitNo.trim()) {
      alert('请输入窖池号');
      return;
    }
    if (!formData.operator.trim()) {
      alert('请输入操作人员');
      return;
    }

    const submitData: any = {
      ...formData,
      batchId: '',
      pitId: ''
    };

    if (editingRecord) {
      updateDistillationRecord(editingRecord.id, submitData);
    } else {
      addDistillationRecord(submitData);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5D3A1A] flex items-center gap-2">
            <ArrowUpDown className="w-7 h-7 text-[#8B2500]" />
            起窖蒸馏
          </h1>
          <p className="text-[#8B7355] mt-1">起窖出甑蒸馏作业记录管理</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md"
        >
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
              <p className="text-sm text-[#8B7355]">总记录数</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{stats.total}</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#B8860B]/15 flex items-center justify-center">
              <Clock className="w-6 h-6 text-[#B8860B]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">蒸馏中</p>
              <p className="text-2xl font-bold text-[#B8860B] mt-1">{stats.distilling}</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#FFF0F5] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#DC143C]/15 flex items-center justify-center">
              <Thermometer className="w-6 h-6 text-[#DC143C]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">平均蒸馏时长</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{stats.avgDuration} 分</p>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-white to-[#F0FFF0] rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#2E8B57]/15 flex items-center justify-center">
              <Gauge className="w-6 h-6 text-[#2E8B57]" />
            </div>
            <div>
              <p className="text-sm text-[#8B7355]">平均温度</p>
              <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{stats.avgAlcohol} ℃</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[#8B7355]" />
            <input
              type="text"
              placeholder="搜索批次号、窖池号或操作人员..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="flex-1 px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-[#8B7355]" />
            <select
              value={retortFilter}
              onChange={(e) => setRetortFilter(e.target.value)}
              className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
            >
              <option value="all">全部甑号</option>
              {retortOptions.map((retort) => (
                <option key={retort} value={retort}>
                  {retort}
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
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">窖池号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">甑号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸馏日期</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">出甑顺序</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸汽压力</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸馏温度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作人员</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-[#FDF5E6] transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{record.batchNo}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.pitNo}</td>
                  <td className="px-4 py-3">
                    <span className="px-2.5 py-1 bg-[#8B2500]/15 text-[#8B2500] rounded-md text-sm font-medium">
                      {record.retortNo}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.startDate}</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">第{record.distillationOrder}甑</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.steamPressure} MPa</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.distillationTemp} ℃</td>
                  <td className="px-4 py-3 text-sm text-[#8B7355]">{record.operator}</td>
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
            <ArrowUpDown className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>暂无符合条件的蒸馏记录</p>
          </div>
        )}
      </div>

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl max-h-[90vh] overflow-hidden">
            <div className="bg-gradient-to-r from-[#5D3A1A] to-[#8B4513] px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {editingRecord ? '编辑蒸馏记录' : '新增蒸馏记录'}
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
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">窖池号</label>
                  <input
                    type="text"
                    value={formData.pitNo}
                    onChange={(e) => setFormData({ ...formData, pitNo: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                    placeholder="如 J001"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">甑号</label>
                  <select
                    value={formData.retortNo}
                    onChange={(e) => setFormData({ ...formData, retortNo: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  >
                    {retortOptions.length > 0 ? (
                      retortOptions.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))
                    ) : (
                      <>
                        <option value="甑1号">甑1号</option>
                        <option value="甑2号">甑2号</option>
                      </>
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">开始时间</label>
                  <input
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">蒸馏时长(分钟)</label>
                  <input
                    type="number"
                    value={formData.distillationDuration}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        distillationDuration: parseInt(e.target.value) || 0
                      })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">出甑顺序</label>
                  <input
                    type="number"
                    value={formData.distillationOrder}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        distillationOrder: parseInt(e.target.value) || 1
                      })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">蒸汽压力(MPa)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.steamPressure}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        steamPressure: parseFloat(e.target.value) || 0
                      })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">蒸馏温度(℃)</label>
                  <input
                    type="number"
                    value={formData.distillationTemp}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        distillationTemp: parseInt(e.target.value) || 0
                      })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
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
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">备注</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm resize-none h-20"
                  placeholder="请输入备注信息"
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
                确定要删除这条蒸馏记录吗？此操作不可撤销。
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
