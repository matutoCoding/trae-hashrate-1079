import { useState, useMemo } from 'react';
import { useStore } from '@/store';
import { Droplets, Plus, Search, Edit2, Trash2, X, RefreshCw, AlertTriangle } from 'lucide-react';

interface FormData {
  batchId: string;
  batchNo: string;
  soakStartTime: string;
  soakEndTime: string;
  waterTemp: number;
  waterAmount: number;
  moistureBefore: number;
  moistureAfter: number;
  inspector: string;
  inspectionNotes: string;
}

const emptyFormData: FormData = {
  batchId: '',
  batchNo: '',
  soakStartTime: '',
  soakEndTime: '',
  waterTemp: 0,
  waterAmount: 0,
  moistureBefore: 0,
  moistureAfter: 0,
  inspector: '',
  inspectionNotes: ''
};

export default function MoisteningPage() {
  const {
    moisteningRecords,
    productionBatches,
    addMoisteningRecord,
    updateMoisteningRecord,
    deleteMoisteningRecord
  } = useStore();

  const [searchText, setSearchText] = useState('');
  const [selectedBatch, setSelectedBatch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(emptyFormData);
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; batchNo: string } | null>(null);

  const filteredRecords = useMemo(() => {
    return moisteningRecords.filter((record) => {
      const matchSearch = searchText === '' || record.batchNo.toLowerCase().includes(searchText.toLowerCase());
      const matchBatch = selectedBatch === '' || record.batchNo === selectedBatch;
      return matchSearch && matchBatch;
    });
  }, [moisteningRecords, searchText, selectedBatch]);

  const stats = useMemo(() => {
    const total = filteredRecords.length;
    const inProgress = filteredRecords.filter((r) => !r.soakEndTime).length;
    const completed = filteredRecords.filter((r) => r.soakEndTime).length;
    const completedRecords = filteredRecords.filter((r) => r.moistureAfter);
    const avgMoistureGain = completedRecords.length > 0
      ? completedRecords.reduce((sum, r) => sum + ((r.moistureAfter || 0) - r.moistureBefore), 0) / completedRecords.length
      : 0;
    return { total, inProgress, completed, avgMoistureGain: avgMoistureGain.toFixed(1) };
  }, [filteredRecords]);

  const handleReset = () => {
    setSearchText('');
    setSelectedBatch('');
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData(emptyFormData);
    setIsModalOpen(true);
  };

  const openEditModal = (id: string) => {
    const record = moisteningRecords.find((r) => r.id === id);
    if (record) {
      setEditingId(id);
      setFormData({
        batchId: record.batchId,
        batchNo: record.batchNo,
        soakStartTime: record.soakStartTime,
        soakEndTime: record.soakEndTime || '',
        waterTemp: record.waterTemp,
        waterAmount: record.waterAmount,
        moistureBefore: record.moistureBefore,
        moistureAfter: record.moistureAfter || 0,
        inspector: record.inspector,
        inspectionNotes: record.inspectionNotes || ''
      });
      setIsModalOpen(true);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData(emptyFormData);
    setEditingId(null);
  };

  const handleBatchChange = (batchNo: string) => {
    const batch = productionBatches.find((b) => b.batchNo === batchNo);
    setFormData({
      ...formData,
      batchNo,
      batchId: batch?.id || ''
    });
  };

  const handleSubmit = () => {
    if (!formData.batchNo || !formData.soakStartTime || !formData.inspector) {
      alert('请填写批次号、泡粮开始时间和质检员');
      return;
    }

    const recordData: any = {
      batchId: formData.batchId,
      batchNo: formData.batchNo,
      soakStartTime: formData.soakStartTime,
      waterTemp: formData.waterTemp,
      waterAmount: formData.waterAmount,
      moistureBefore: formData.moistureBefore,
      inspector: formData.inspector,
      inspectionNotes: formData.inspectionNotes,
      createDate: new Date().toISOString().split('T')[0]
    };

    if (formData.soakEndTime) {
      recordData.soakEndTime = formData.soakEndTime;
    }
    if (formData.moistureAfter) {
      recordData.moistureAfter = formData.moistureAfter;
    }

    if (editingId) {
      updateMoisteningRecord(editingId, recordData);
    } else {
      addMoisteningRecord(recordData);
    }

    closeModal();
  };

  const handleDelete = (id: string, batchNo: string) => {
    setDeleteConfirm({ id, batchNo });
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      deleteMoisteningRecord(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  };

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
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md"
        >
          <Plus className="w-4 h-4" />
          新增润粮记录
        </button>
      </div>

      <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center gap-2 flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-[#8B7355]" />
            <input
              type="text"
              placeholder="搜索批次号..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className="flex-1 px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
            />
          </div>
          <select
            value={selectedBatch}
            onChange={(e) => setSelectedBatch(e.target.value)}
            className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm min-w-[180px]"
          >
            <option value="">全部批次</option>
            {productionBatches.map((b) => (
              <option key={b.id} value={b.batchNo}>{b.batchNo}</option>
            ))}
          </select>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 border border-[#D2B48C] rounded-lg hover:bg-[#F5DEB3]/50 transition-colors text-sm text-[#5D3A1A]"
          >
            <RefreshCw className="w-4 h-4" />
            重置
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-[#8B7355]">总记录数</p>
            <div className="w-8 h-8 rounded-lg bg-[#5D3A1A]/10 flex items-center justify-center">
              <Droplets className="w-4 h-4 text-[#5D3A1A]" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A]">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-[#8B7355]">进行中</p>
            <div className="w-8 h-8 rounded-lg bg-[#B8860B]/15 flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B8860B] animate-pulse" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#B8860B]">{stats.inProgress}</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-[#8B7355]">已完成</p>
            <div className="w-8 h-8 rounded-lg bg-[#2E8B57]/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-[#2E8B57]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-[#2E8B57]">{stats.completed}</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-[#8B7355]">平均水分增幅</p>
            <div className="w-8 h-8 rounded-lg bg-[#8B4513]/15 flex items-center justify-center">
              <svg className="w-4 h-4 text-[#8B4513]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
            </div>
          </div>
          <p className="text-2xl font-bold text-[#8B4513]">{stats.avgMoistureGain}%</p>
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
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">润前水分(%)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">润后水分(%)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">质检员</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D2B48C]/30">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-12 text-center text-[#8B7355]">
                    暂无数据
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => (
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
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEditModal(record.id)}
                          className="p-1.5 hover:bg-[#B8860B]/10 rounded transition-colors"
                          title="编辑"
                        >
                          <Edit2 className="w-4 h-4 text-[#B8860B]" />
                        </button>
                        <button
                          onClick={() => handleDelete(record.id, record.batchNo)}
                          className="p-1.5 hover:bg-[#8B2500]/10 rounded transition-colors"
                          title="删除"
                        >
                          <Trash2 className="w-4 h-4 text-[#8B2500]" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl animate-fade-in">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#D2B48C]/30">
              <h2 className="text-lg font-bold text-[#5D3A1A]">
                {editingId ? '编辑润粮记录' : '新增润粮记录'}
              </h2>
              <button
                onClick={closeModal}
                className="p-1.5 hover:bg-[#F5DEB3]/50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#8B7355]" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4 max-h-[65vh] overflow-y-auto">
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">批次号 <span className="text-[#8B2500]">*</span></label>
                <select
                  value={formData.batchNo}
                  onChange={(e) => handleBatchChange(e.target.value)}
                  className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                >
                  <option value="">请选择批次</option>
                  {productionBatches.map((b) => (
                    <option key={b.id} value={b.batchNo}>{b.batchNo}</option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">泡粮开始时间 <span className="text-[#8B2500]">*</span></label>
                  <input
                    type="datetime-local"
                    value={formData.soakStartTime.replace(' ', 'T')}
                    onChange={(e) => setFormData({ ...formData, soakStartTime: e.target.value.replace('T', ' ') })}
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">泡粮结束时间</label>
                  <input
                    type="datetime-local"
                    value={formData.soakEndTime ? formData.soakEndTime.replace(' ', 'T') : ''}
                    onChange={(e) => setFormData({ ...formData, soakEndTime: e.target.value.replace('T', ' ') })}
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">水温(℃)</label>
                  <input
                    type="number"
                    value={formData.waterTemp || ''}
                    onChange={(e) => setFormData({ ...formData, waterTemp: Number(e.target.value) })}
                    placeholder="例如: 85"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">用水量(L)</label>
                  <input
                    type="number"
                    value={formData.waterAmount || ''}
                    onChange={(e) => setFormData({ ...formData, waterAmount: Number(e.target.value) })}
                    placeholder="例如: 600"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">润前水分(%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.moistureBefore || ''}
                    onChange={(e) => setFormData({ ...formData, moistureBefore: Number(e.target.value) })}
                    placeholder="例如: 13.5"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">润后水分(%)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.moistureAfter || ''}
                    onChange={(e) => setFormData({ ...formData, moistureAfter: Number(e.target.value) })}
                    placeholder="例如: 38.2"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">质检员 <span className="text-[#8B2500]">*</span></label>
                <input
                  type="text"
                  value={formData.inspector}
                  onChange={(e) => setFormData({ ...formData, inspector: e.target.value })}
                  placeholder="请输入质检员姓名"
                  className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">备注</label>
                <textarea
                  value={formData.inspectionNotes}
                  onChange={(e) => setFormData({ ...formData, inspectionNotes: e.target.value })}
                  placeholder="请输入备注信息"
                  rows={3}
                  className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm resize-none"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#D2B48C]/30">
              <button
                onClick={closeModal}
                className="px-5 py-2 border border-[#D2B48C] rounded-lg hover:bg-[#F5DEB3]/50 transition-colors text-sm text-[#5D3A1A]"
              >
                取消
              </button>
              <button
                onClick={handleSubmit}
                className="px-5 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors text-sm shadow-md"
              >
                {editingId ? '保存修改' : '新增记录'}
              </button>
            </div>
          </div>
        </div>
      )}

      {deleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl animate-fade-in">
            <div className="px-6 py-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-[#8B2500]/15 flex items-center justify-center">
                  <AlertTriangle className="w-5 h-5 text-[#8B2500]" />
                </div>
                <h3 className="text-lg font-bold text-[#5D3A1A]">确认删除</h3>
              </div>
              <p className="text-[#8B7355] text-sm pl-13">
                确定要删除批次 <span className="font-semibold text-[#5D3A1A]">{deleteConfirm.batchNo}</span> 的润粮记录吗？此操作不可恢复。
              </p>
            </div>
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-[#D2B48C]/30 bg-[#FAF6F1]/50 rounded-b-2xl">
              <button
                onClick={() => setDeleteConfirm(null)}
                className="px-5 py-2 border border-[#D2B48C] rounded-lg hover:bg-white transition-colors text-sm text-[#5D3A1A]"
              >
                取消
              </button>
              <button
                onClick={confirmDelete}
                className="px-5 py-2 bg-[#8B2500] text-white rounded-lg hover:bg-[#732000] transition-colors text-sm shadow-md"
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
