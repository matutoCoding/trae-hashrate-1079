import { useState, useMemo } from 'react';
import { useStore } from '@/store';
import { Shuffle, Plus, Search, Edit2, Trash2, X, RefreshCw, AlertTriangle, Beaker, Droplet, ThermometerSun } from 'lucide-react';

interface FormData {
  batchId: string;
  batchNo: string;
  pitId: string;
  pitNo: string;
  daquRatio: number;
  grainDistillersRatio: number;
  mixingUniformity: string;
  daquTemp: number;
  acidity: number;
  moisture: number;
  starchContent: number;
  entryTemp: number;
  entryDate: string;
  operator: string;
  notes: string;
}

const emptyFormData: FormData = {
  batchId: '',
  batchNo: '',
  pitId: '',
  pitNo: '',
  daquRatio: 0,
  grainDistillersRatio: 0,
  mixingUniformity: '',
  daquTemp: 0,
  acidity: 0,
  moisture: 0,
  starchContent: 0,
  entryTemp: 0,
  entryDate: new Date().toISOString().split('T')[0],
  operator: '',
  notes: ''
};

export default function FermentationEntryPage() {
  const {
    fermentationPrepRecords,
    productionBatches,
    pits,
    addFermentationPrepRecord,
    updateFermentationPrepRecord,
    deleteFermentationPrepRecord
  } = useStore();

  const [searchText, setSearchText] = useState('');
  const [selectedPit, setSelectedPit] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>(emptyFormData);
  const [deleteConfirm, setDeleteConfirm] = useState<{ id: string; batchNo: string } | null>(null);

  const filteredRecords = useMemo(() => {
    return fermentationPrepRecords.filter((record) => {
      const matchSearch = searchText === '' || record.batchNo.toLowerCase().includes(searchText.toLowerCase());
      const matchPit = selectedPit === '' || record.pitNo === selectedPit;
      return matchSearch && matchPit;
    });
  }, [fermentationPrepRecords, searchText, selectedPit]);

  const stats = useMemo(() => {
    const total = filteredRecords.length;
    const avgAcidity = total > 0
      ? filteredRecords.reduce((sum, r) => sum + r.acidity, 0) / total
      : 0;
    const avgMoisture = total > 0
      ? filteredRecords.reduce((sum, r) => sum + r.moisture, 0) / total
      : 0;
    const avgEntryTemp = total > 0
      ? filteredRecords.reduce((sum, r) => sum + r.entryTemp, 0) / total
      : 0;
    return {
      total,
      avgAcidity: avgAcidity.toFixed(2),
      avgMoisture: avgMoisture.toFixed(1),
      avgEntryTemp: avgEntryTemp.toFixed(1)
    };
  }, [filteredRecords]);

  const handleReset = () => {
    setSearchText('');
    setSelectedPit('');
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData(emptyFormData);
    setIsModalOpen(true);
  };

  const openEditModal = (id: string) => {
    const record = fermentationPrepRecords.find((r) => r.id === id);
    if (record) {
      setEditingId(id);
      setFormData({
        batchId: record.batchId,
        batchNo: record.batchNo,
        pitId: record.pitId,
        pitNo: record.pitNo,
        daquRatio: record.daquRatio,
        grainDistillersRatio: record.grainDistillersRatio,
        mixingUniformity: record.mixingUniformity,
        daquTemp: record.daquTemp,
        acidity: record.acidity,
        moisture: record.moisture,
        starchContent: record.starchContent,
        entryTemp: record.entryTemp,
        entryDate: record.entryDate,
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

  const handlePitChange = (pitNo: string) => {
    const pit = pits.find((p) => p.pitNo === pitNo);
    setFormData({
      ...formData,
      pitNo,
      pitId: pit?.id || ''
    });
  };

  const handleSubmit = () => {
    if (!formData.batchNo || !formData.pitNo || !formData.operator) {
      alert('请填写批次号、窖池号和操作人员');
      return;
    }

    const recordData: any = {
      batchId: formData.batchId,
      batchNo: formData.batchNo,
      pitId: formData.pitId,
      pitNo: formData.pitNo,
      daquRatio: formData.daquRatio,
      grainDistillersRatio: formData.grainDistillersRatio,
      mixingUniformity: formData.mixingUniformity,
      daquTemp: formData.daquTemp,
      acidity: formData.acidity,
      moisture: formData.moisture,
      starchContent: formData.starchContent,
      entryTemp: formData.entryTemp,
      entryDate: formData.entryDate,
      operator: formData.operator,
      notes: formData.notes
    };

    if (editingId) {
      updateFermentationPrepRecord(editingId, recordData);
    } else {
      addFermentationPrepRecord(recordData);
    }

    closeModal();
  };

  const handleDelete = (id: string, batchNo: string) => {
    setDeleteConfirm({ id, batchNo });
  };

  const confirmDelete = () => {
    if (deleteConfirm) {
      deleteFermentationPrepRecord(deleteConfirm.id);
      setDeleteConfirm(null);
    }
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
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md"
        >
          <Plus className="w-4 h-4" />
          新配糟入窖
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
            value={selectedPit}
            onChange={(e) => setSelectedPit(e.target.value)}
            className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm min-w-[180px]"
          >
            <option value="">全部窖池</option>
            {pits.map((p) => (
              <option key={p.id} value={p.pitNo}>{p.pitNo}</option>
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
              <Shuffle className="w-4 h-4 text-[#5D3A1A]" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#5D3A1A]">{stats.total}</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-[#8B7355]">平均酸度</p>
            <div className="w-8 h-8 rounded-lg bg-[#8B2500]/15 flex items-center justify-center">
              <Beaker className="w-4 h-4 text-[#8B2500]" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#8B2500]">{stats.avgAcidity}</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-[#8B7355]">平均水分</p>
            <div className="w-8 h-8 rounded-lg bg-[#4682B4]/15 flex items-center justify-center">
              <Droplet className="w-4 h-4 text-[#4682B4]" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#4682B4]">{stats.avgMoisture}%</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-[#8B7355]">平均入窖温度</p>
            <div className="w-8 h-8 rounded-lg bg-[#B8860B]/15 flex items-center justify-center">
              <ThermometerSun className="w-4 h-4 text-[#B8860B]" />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#B8860B]">{stats.avgEntryTemp}℃</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F5DEB3]/50">
              <tr>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">批次号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">窖池号</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">大曲配比(%)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">粮糟比</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">酸度</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">水分(%)</th>
                <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">入窖温度(℃)</th>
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
                      <span className="px-2.5 py-1 bg-[#5D3A1A]/10 text-[#5D3A1A] rounded-md text-sm font-medium">
                        {record.pitNo}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.daquRatio}%</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">1:{record.grainDistillersRatio}</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.acidity}</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.moisture}%</td>
                    <td className="px-4 py-3 text-sm text-[#8B7355]">{record.entryTemp}℃</td>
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
                {editingId ? '编辑配糟入窖记录' : '新配糟入窖记录'}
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
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">窖池号 <span className="text-[#8B2500]">*</span></label>
                  <select
                    value={formData.pitNo}
                    onChange={(e) => handlePitChange(e.target.value)}
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  >
                    <option value="">请选择窖池</option>
                    {pits.map((p) => (
                      <option key={p.id} value={p.pitNo}>{p.pitNo}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">大曲配比(%)</label>
                  <input
                    type="number"
                    value={formData.daquRatio || ''}
                    onChange={(e) => setFormData({ ...formData, daquRatio: Number(e.target.value) })}
                    placeholder="例如: 22"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">粮糟比</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.grainDistillersRatio || ''}
                    onChange={(e) => setFormData({ ...formData, grainDistillersRatio: Number(e.target.value) })}
                    placeholder="例如: 1.2"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">拌糟均匀度</label>
                  <select
                    value={formData.mixingUniformity}
                    onChange={(e) => setFormData({ ...formData, mixingUniformity: e.target.value })}
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  >
                    <option value="">请选择</option>
                    <option value="优秀">优秀</option>
                    <option value="良好">良好</option>
                    <option value="一般">一般</option>
                    <option value="较差">较差</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">大曲温度(℃)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.daquTemp || ''}
                    onChange={(e) => setFormData({ ...formData, daquTemp: Number(e.target.value) })}
                    placeholder="例如: 28"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">酸度</label>
                  <input
                    type="number"
                    step="0.1"
                    value={formData.acidity || ''}
                    onChange={(e) => setFormData({ ...formData, acidity: Number(e.target.value) })}
                    placeholder="例如: 1.8"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">水分(%)</label>
                  <input
                    type="number"
                    value={formData.moisture || ''}
                    onChange={(e) => setFormData({ ...formData, moisture: Number(e.target.value) })}
                    placeholder="例如: 58"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">淀粉含量(%)</label>
                  <input
                    type="number"
                    value={formData.starchContent || ''}
                    onChange={(e) => setFormData({ ...formData, starchContent: Number(e.target.value) })}
                    placeholder="例如: 18"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">入窖温度(℃)</label>
                  <input
                    type="number"
                    value={formData.entryTemp || ''}
                    onChange={(e) => setFormData({ ...formData, entryTemp: Number(e.target.value) })}
                    placeholder="例如: 22"
                    className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">入窖日期</label>
                <input
                  type="date"
                  value={formData.entryDate}
                  onChange={(e) => setFormData({ ...formData, entryDate: e.target.value })}
                  className="w-full px-3 py-2.5 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                />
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
                确定要删除批次 <span className="font-semibold text-[#5D3A1A]">{deleteConfirm.batchNo}</span> 的配糟入窖记录吗？此操作不可恢复。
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
