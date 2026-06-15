import { useState, useMemo } from 'react';
import { useStore } from '@/store';
import { Flame, Plus, Search, Edit2, Trash2, X, RefreshCw, AlertTriangle, Clock, Thermometer, Gauge } from 'lucide-react';

interface FormData {
  batchId: string;
  batchNo: string;
  retortNo: string;
  loadingStartTime: string;
  loadingEndTime: string;
  steamPressure: number;
  steamingTemp: number;
  gelatinizationRate: number;
  steamingDuration: number;
  operator: string;
  notes: string;
}

const emptyFormData: FormData = {
  batchId: '',
  batchNo: '',
  retortNo: '',
  loadingStartTime: '',
  loadingEndTime: '',
  steamPressure: 0,
  steamingTemp: 0,
  gelatinizationRate: 0,
  steamingDuration: 0,
  operator: '',
  notes: ''
};

const retortOptions = ['甑1号', '甑2号', '甑3号'];

export default function SteamingPage() {
  const {
    steamingRecords,
    productionBatches,
    addSteamingRecord,
    updateSteamingRecord,
    deleteSteamingRecord
  } = useStore();

  const [searchText, setSearchText] = useState('');
  const [selectedRetort, setSelectedRetort] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(emptyFormData);
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; batchNo: string } | null>(null);

  const filteredRecords = useMemo(() => {
    return steamingRecords.filter((record) => {
      const matchSearch = searchText === '' || record.batchNo.toLowerCase().includes(searchText.toLowerCase());
      const matchRetort = selectedRetort === '' || record.retortNo === selectedRetort;
      let matchStatus = true;
      if (selectedStatus === 'steaming') {
        matchStatus = !record.loadingEndTime;
      } else if (selectedStatus === 'completed') {
        matchStatus = !!record.loadingEndTime;
      }
      return matchSearch && matchRetort && matchStatus;
    });
  }, [steamingRecords, searchText, selectedRetort, selectedStatus]);

  const stats = useMemo(() => {
    const total = filteredRecords.length;
    const steaming = filteredRecords.filter((r) => !r.loadingEndTime).length;
    const completed = filteredRecords.filter((r) => r.loadingEndTime).length;
    const completedRecords = filteredRecords.filter((r) => r.gelatinizationRate);
    const avgGelatinization = completedRecords.length > 0
      ? completedRecords.reduce((sum, r) => sum + (r.gelatinizationRate || 0), 0) / completedRecords.length
      : 0;
    return { total, steaming, completed, avgGelatinization: avgGelatinization.toFixed(1) };
  }, [filteredRecords]);

  const handleReset = () => {
    setSearchText('');
    setSelectedRetort('');
    setSelectedStatus('');
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData(emptyFormData);
    setIsModalOpen(true);
  };

  const openEditModal = (id: string) => {
    const record = steamingRecords.find((r) => r.id === id);
    if (record) {
      setEditingId(id);
      setFormData({
        batchId: record.batchId,
        batchNo: record.batchNo,
        retortNo: record.retortNo,
        loadingStartTime: record.loadingStartTime,
        loadingEndTime: record.loadingEndTime || '',
        steamPressure: record.steamPressure,
        steamingTemp: record.steamingTemp,
        gelatinizationRate: record.gelatinizationRate || 0,
        steamingDuration: record.steamingDuration || 0,
        operator: record.operator,
        notes: record.notes || ''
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
    if (!formData.batchNo || !formData.retortNo || !formData.loadingStartTime || !formData.operator) {
      alert('请填写批次号、甑号、上甑开始时间和操作人员');
      return;
    }

    const recordData: any = {
      batchId: formData.batchId,
      batchNo: formData.batchNo,
      retortNo: formData.retortNo,
      loadingStartTime: formData.loadingStartTime,
      steamPressure: formData.steamPressure,
      steamingTemp: formData.steamingTemp,
      operator: formData.operator,
      notes: formData.notes,
      createDate: new Date().toISOString().split('T')[0]
    };

    if (formData.loadingEndTime) {
      recordData.loadingEndTime = formData.loadingEndTime;
    }
    if (formData.gelatinizationRate) {
      recordData.gelatinizationRate = formData.gelatinizationRate;
    }
    if (formData.steamingDuration) {
      recordData.steamingDuration = formData.steamingDuration;
    }

    if (editingId) {
      updateSteamingRecord(editingId, recordData);
    } else {
      addSteamingRecord(recordData);
    }

    closeModal();
  };

  const handleDelete = (id: string, batchNo: string) => {
    setDeleteConfirm({ id, batchNo });
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      deleteSteamingRecord(deleteConfirm.id);
      setDeleteConfirm(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5D3A1A] flex items-center gap-2">
            <Flame className="w-7 h-7 text-[#8B2500]" />
            蒸煮糊化
          </h1>
          <p className="text-[#8B7355] mt-1">上甑蒸煮糊化作业记录管理</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md"
        >
          <Plus className="w-4 h-4" />
          新增蒸煮记录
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
            value={selectedRetort}
            onChange={(e) => setSelectedRetort(e.target.value)}
            className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm min-w-[140px]"
          >
            <option value="">全部甑号</option>
            {retortOptions.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm min-w-[140px]"
          >
            <option value="">全部状态</option>
            <option value="steaming">蒸煮中</option>
            <option value="completed">已完成</option>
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
              <Flame className="w-4 h-4 text-[#5D3A1A]" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A]">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-[#8B7355]">蒸煮中</p>
            <div className="w-8 h-8 rounded-lg bg-[#8B2500]/15 flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8B2500] animate-pulse" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#8B2500]">{stats.steaming}</p>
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
            <p className="text-sm text-[#8B7355]">平均糊化度</p>
            <div className="w-8 h-8 rounded-lg bg-[#B8860B]/15 flex items-center justify-center">
              <Gauge className="w-4 h-4 text-[#B8860B]" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#B8860B]">{stats.avgGelatinization}%</p>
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
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸煮时长(分)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸汽压力(MPa)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">蒸煮温度(℃)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">糊化度(%)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作人员</th>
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
                    <td className="px-4 py-3">
                      <span className="px-2.5 py-1 bg-[#B8860B]/15 text-[#8B4513] rounded-md text-sm font-medium">
                        {record.retortNo}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.loadingStartTime}</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.steamingDuration || '-'}</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.steamPressure}</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.steamingTemp}</td>
                    <td className="px-4 py-3">
                      <span className="text-sm font-medium text-[#2E8B57]">{record.gelatinizationRate || '-'}%</span>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.operator}</td>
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
                {editingId ? '编辑蒸煮记录' : '新增蒸煮记录'}
              </h2>
              <button
                onClick={closeModal}
                className="p-1.5 hover:bg-[#F5DEB3]/50 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-[#8B7355]" />
              </button>
            </div>
            <div className="px-6 py-4 space-y-4 max-h-[65vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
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
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">甑号 <span className="text-[#8B2500]">*</span></label>
                  <select
                    value={formData.retortNo}
                    onChange={(e) => setFormData({ ...formData, retortNo: e.target.value })}
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  >
                    <option value="">请选择甑号</option>
                    {retortOptions.map((r) => (
                      <option key={r} value={r}>{r}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">上甑开始 <span className="text-[#8B2500]">*</span></label>
                  <input
                    type="datetime-local"
                    value={formData.loadingStartTime.replace(' ', 'T')}
                    onChange={(e) => setFormData({ ...formData, loadingStartTime: e.target.value.replace('T', ' ') })}
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">上甑结束</label>
                  <input
                    type="datetime-local"
                    value={formData.loadingEndTime ? formData.loadingEndTime.replace(' ', 'T') : ''}
                    onChange={(e) => setFormData({ ...formData, loadingEndTime: e.target.value.replace('T', ' ') })}
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">蒸汽压力(MPa)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.steamPressure || ''}
                    onChange={(e) => setFormData({ ...formData, steamPressure: Number(e.target.value) })}
                    placeholder="例如: 0.12"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">蒸煮温度(℃)</label>
                  <input
                    type="number"
                    value={formData.steamingTemp || ''}
                    onChange={(e) => setFormData({ ...formData, steamingTemp: Number(e.target.value) })}
                    placeholder="例如: 100"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">糊化度(%)</label>
                  <input
                    type="number"
                    value={formData.gelatinizationRate || ''}
                    onChange={(e) => setFormData({ ...formData, gelatinizationRate: Number(e.target.value) })}
                    placeholder="例如: 92"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">蒸煮时长(分钟)</label>
                  <input
                    type="number"
                    value={formData.steamingDuration || ''}
                    onChange={(e) => setFormData({ ...formData, steamingDuration: Number(e.target.value) })}
                    placeholder="例如: 120"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">操作人员 <span className="text-[#8B2500]">*</span></label>
                <input
                  type="text"
                  value={formData.operator}
                  onChange={(e) => setFormData({ ...formData, operator: e.target.value })}
                  placeholder="请输入操作人员姓名"
                  className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">备注</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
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
                确定要删除批次 <span className="font-semibold text-[#5D3A1A]">{deleteConfirm.batchNo}</span> 的蒸煮记录吗？此操作不可恢复。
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
