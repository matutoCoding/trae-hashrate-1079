import { useState, useMemo } from 'react';
import { useStore } from '@/store';
import {
  Warehouse,
  Thermometer,
  BookOpen,
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  AlertCircle,
  Clock,
  MapPin,
  Calendar,
  Ruler,
  Filter,
  RotateCcw,
  Eye,
  ArrowLeft
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type TabType = 'status' | 'temperature' | 'ledger';
type StatusFilterType = 'all' | 'idle' | 'fermenting' | 'cleaning';

export default function CellarFermentationPage() {
  const { pits, fermentationRecords, addPit, updatePit, deletePit } = useStore();

  const [activeTab, setActiveTab] = useState<TabType>('status');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilterType>('all');
  const [selectedPitId, setSelectedPitId] = useState<string | null>(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<any>(null);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [maintenanceModalOpen, setMaintenanceModalOpen] = useState(false);
  const [newMaintenance, setNewMaintenance] = useState('');
  const [currentPitForMaintenance, setCurrentPitForMaintenance] = useState<any>(null);

  const [formData, setFormData] = useState({
    pitNo: '',
    age: 0,
    location: '',
    status: 'idle' as 'idle' | 'fermenting' | 'cleaning',
    capacity: 0,
    lastUseDate: '',
    maintenanceRecords: [] as string[]
  });

  const statusMap: Record<string, { label: string; dotColor: string; bgColor: string; textColor: string }> = {
    idle: { label: '空闲', dotColor: 'bg-[#2E8B57]', bgColor: 'bg-[#2E8B57]/15', textColor: 'text-[#2E8B57]' },
    fermenting: { label: '使用中', dotColor: 'bg-[#B8860B]', bgColor: 'bg-[#B8860B]/15', textColor: 'text-[#B8860B]' },
    cleaning: { label: '维护中', dotColor: 'bg-[#4169E1]', bgColor: 'bg-[#4169E1]/15', textColor: 'text-[#4169E1]' }
  };

  const filteredPits = useMemo(() => {
    return pits.filter((pit) => {
      const matchKeyword =
        pit.pitNo.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        pit.location.toLowerCase().includes(searchKeyword.toLowerCase());
      const matchStatus = statusFilter === 'all' || pit.status === statusFilter;
      return matchKeyword && matchStatus;
    });
  }, [pits, searchKeyword, statusFilter]);

  const stats = useMemo(() => {
    const total = filteredPits.length;
    const idle = filteredPits.filter((p) => p.status === 'idle').length;
    const fermenting = filteredPits.filter((p) => p.status === 'fermenting').length;
    const cleaning = filteredPits.filter((p) => p.status === 'cleaning').length;
    const avgAge = total > 0 ? (filteredPits.reduce((sum, p) => sum + p.age, 0) / total).toFixed(1) : '0';
    return { total, idle, fermenting, cleaning, avgAge };
  }, [filteredPits]);

  const selectedPit = useMemo(() => {
    return pits.find((p) => p.id === selectedPitId) || null;
  }, [pits, selectedPitId]);

  const selectedPitFermentation = useMemo(() => {
    if (!selectedPitId) return null;
    return fermentationRecords
      .filter((r) => r.pitId === selectedPitId && r.dailyTemps && r.dailyTemps.length > 0)
      .sort((a, b) => new Date(b.entryDate).getTime() - new Date(a.entryDate).getTime())[0];
  }, [fermentationRecords, selectedPitId]);

  const chartData = selectedPitFermentation?.dailyTemps || [];

  const fermentationProgress = useMemo(() => {
    if (!selectedPitFermentation?.dailyTemps) return 0;
    const totalDays = 30;
    const currentDays = selectedPitFermentation.dailyTemps.length;
    return Math.min((currentDays / totalDays) * 100, 100);
  }, [selectedPitFermentation]);

  const handleReset = () => {
    setSearchKeyword('');
    setStatusFilter('all');
  };

  const handlePitClick = (pit: any) => {
    setSelectedPitId(pit.id);
    setDetailModalOpen(true);
  };

  const handleAdd = () => {
    setEditingRecord(null);
    setFormData({
      pitNo: '',
      age: 0,
      location: '',
      status: 'idle',
      capacity: 0,
      lastUseDate: '',
      maintenanceRecords: []
    });
    setModalOpen(true);
  };

  const handleEdit = (pit: any) => {
    setEditingRecord(pit);
    setFormData({
      pitNo: pit.pitNo,
      age: pit.age,
      location: pit.location,
      status: pit.status,
      capacity: pit.capacity,
      lastUseDate: pit.lastUseDate || '',
      maintenanceRecords: pit.maintenanceRecords || []
    });
    setModalOpen(true);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
    setDeleteConfirmOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deleteId) {
      deletePit(deleteId);
    }
    setDeleteConfirmOpen(false);
    setDeleteId(null);
  };

  const handleSubmit = () => {
    if (!formData.pitNo.trim()) {
      alert('请输入窖池号');
      return;
    }
    if (!formData.location.trim()) {
      alert('请输入位置');
      return;
    }

    if (editingRecord) {
      updatePit(editingRecord.id, formData);
    } else {
      addPit(formData);
    }
    setModalOpen(false);
  };

  const handleOpenMaintenance = (pit: any) => {
    setCurrentPitForMaintenance(pit);
    setNewMaintenance('');
    setMaintenanceModalOpen(true);
  };

  const handleAddMaintenance = () => {
    if (!newMaintenance.trim()) {
      alert('请输入维护记录内容');
      return;
    }
    if (currentPitForMaintenance) {
      const dateStr = new Date().toISOString().split('T')[0];
      const record = `${dateStr} ${newMaintenance}`;
      const newRecords = [...(currentPitForMaintenance.maintenanceRecords || []), record];
      updatePit(currentPitForMaintenance.id, { maintenanceRecords: newRecords });
    }
    setMaintenanceModalOpen(false);
    setNewMaintenance('');
    setCurrentPitForMaintenance(null);
  };

  const tabButtons = [
    { key: 'status', label: '窖池状态', icon: Warehouse },
    { key: 'temperature', label: '温度记录', icon: Thermometer },
    { key: 'ledger', label: '窖龄台账', icon: BookOpen }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#5D3A1A] flex items-center gap-2">
            <Warehouse className="w-7 h-7 text-[#8B4513]" />
            窖池发酵
          </h1>
          <p className="text-[#8B7355] mt-1">窖池封泥发酵、窖温升降记录、老窖窖龄台账</p>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 px-4 py-2 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors shadow-md"
        >
          <Plus className="w-4 h-4" />
          新增窖池
        </button>
      </div>

      <div className="bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm overflow-hidden">
        <div className="flex border-b border-[#D2B48C]/50">
          {tabButtons.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as TabType)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                  activeTab === tab.key
                    ? 'border-[#8B4513] text-[#8B4513] bg-[#FDF5E6]'
                    : 'border-transparent text-[#8B7355] hover:text-[#5D3A1A] hover:bg-[#F5DEB3]/30'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {activeTab === 'status' && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-white to-[#FFEFD5] rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
                <p className="text-sm text-[#8B7355]">窖池总数</p>
                <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{stats.total}</p>
              </div>
              <div className="bg-gradient-to-br from-white to-[#E0FFE0] rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
                <p className="text-sm text-[#8B7355]">空闲</p>
                <p className="text-2xl font-bold text-[#2E8B57] mt-1">{stats.idle}</p>
              </div>
              <div className="bg-gradient-to-br from-white to-[#FFF8DC] rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
                <p className="text-sm text-[#8B7355]">使用中</p>
                <p className="text-2xl font-bold text-[#B8860B] mt-1">{stats.fermenting}</p>
              </div>
              <div className="bg-gradient-to-br from-white to-[#E6F0FF] rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
                <p className="text-sm text-[#8B7355]">维护中</p>
                <p className="text-2xl font-bold text-[#4169E1] mt-1">{stats.cleaning}</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                  <Search className="w-4 h-4 text-[#8B7355]" />
                  <input
                    type="text"
                    placeholder="搜索窖池号或位置..."
                    value={searchKeyword}
                    onChange={(e) => setSearchKeyword(e.target.value)}
                    className="flex-1 px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4 text-[#8B7355]" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value as StatusFilterType)}
                    className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  >
                    <option value="all">全部状态</option>
                    <option value="idle">空闲</option>
                    <option value="fermenting">使用中</option>
                    <option value="cleaning">维护中</option>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredPits.map((pit) => {
                const statusInfo = statusMap[pit.status];
                return (
                  <div
                    key={pit.id}
                    onClick={() => handlePitClick(pit)}
                    className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm hover:shadow-lg hover:border-[#B8860B]/50 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-[#5D3A1A]">{pit.pitNo}</h3>
                        <p className="text-sm text-[#8B7355] mt-0.5">{pit.age}年窖龄</p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${statusInfo.dotColor} ${pit.status === 'fermenting' ? 'animate-pulse' : ''}`} />
                        <span className={`text-xs font-medium ${statusInfo.textColor}`}>{statusInfo.label}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm text-[#8B7355]">
                        <Ruler className="w-3.5 h-3.5 text-[#B8860B]" />
                        <span>容量：{pit.capacity} kg</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#8B7355]">
                        <MapPin className="w-3.5 h-3.5 text-[#8B4513]" />
                        <span className="truncate">{pit.location}</span>
                      </div>
                      {pit.lastUseDate && (
                        <div className="flex items-center gap-2 text-sm text-[#8B7355]">
                          <Calendar className="w-3.5 h-3.5 text-[#A0522D]" />
                          <span>最近使用：{pit.lastUseDate}</span>
                        </div>
                      )}
                    </div>
                    <div className="mt-4 pt-3 border-t border-[#D2B48C]/30 flex items-center justify-between">
                      <span className="text-xs text-[#8B7355]">
                        维护记录：{pit.maintenanceRecords?.length || 0}条
                      </span>
                      <span className="text-xs text-[#B8860B] opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1">
                        查看详情 <Eye className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {filteredPits.length === 0 && (
              <div className="text-center py-12 text-[#8B7355]">
                <Warehouse className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p>暂无符合条件的窖池</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'temperature' && (
          <div className="p-6 space-y-6">
            <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
              <div className="flex flex-wrap gap-4 items-center">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-[#5D3A1A]">选择窖池：</span>
                  <select
                    value={selectedPitId || ''}
                    onChange={(e) => setSelectedPitId(e.target.value || null)}
                    className="px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm min-w-[150px]"
                  >
                    <option value="">请选择窖池</option>
                    {pits.map((pit) => (
                      <option key={pit.id} value={pit.id}>
                        {pit.pitNo} - {statusMap[pit.status].label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {selectedPit && selectedPitFermentation ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gradient-to-br from-[#5D3A1A] to-[#8B4513] rounded-xl p-5 text-white shadow-lg">
                    <p className="text-sm opacity-80">当前批次</p>
                    <p className="text-xl font-bold mt-2">{selectedPitFermentation.batchNo}</p>
                    <p className="text-sm opacity-70 mt-1">入窖日期：{selectedPitFermentation.entryDate}</p>
                  </div>
                  <div className="bg-gradient-to-br from-[#B8860B] to-[#DAA520] rounded-xl p-5 text-white shadow-lg">
                    <p className="text-sm opacity-90">发酵进度</p>
                    <div className="mt-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span>{selectedPitFermentation.dailyTemps?.length || 0} 天</span>
                        <span>约 {fermentationProgress.toFixed(0)}%</span>
                      </div>
                      <div className="w-full h-3 bg-white/30 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-white rounded-full transition-all duration-500"
                          style={{ width: `${fermentationProgress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-[#A0522D] to-[#CD853F] rounded-xl p-5 text-white shadow-lg">
                    <p className="text-sm opacity-90">封泥厚度</p>
                    <p className="text-3xl font-bold mt-2">
                      {selectedPitFermentation.sealingThickness || 0} cm
                    </p>
                    <p className="text-sm opacity-70 mt-1">
                      封泥日期：{selectedPitFermentation.sealingDate || '-'}
                    </p>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-5 border border-[#D2B48C]/50 shadow-sm">
                  <h2 className="text-lg font-semibold text-[#5D3A1A] mb-4 flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-[#B8860B]" />
                    发酵温度曲线
                    <span className="ml-auto text-sm font-normal text-[#8B7355]">
                      {selectedPit.pitNo} · {selectedPitFermentation.batchNo}
                    </span>
                  </h2>
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#D2B48C" />
                        <XAxis dataKey="date" tick={{ fontSize: 12, fill: '#8B7355' }} />
                        <YAxis tick={{ fontSize: 12, fill: '#8B7355' }} domain={['dataMin - 2', 'dataMax + 2']} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: '#FDF5E6',
                            border: '1px solid #D2B48C',
                            borderRadius: '8px',
                            fontSize: '12px'
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="temp"
                          stroke="#B8860B"
                          strokeWidth={3}
                          dot={{ fill: '#B8860B', r: 4 }}
                          activeDot={{ r: 6 }}
                          name="窖温(℃)"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-16 text-[#8B7355]">
                <Thermometer className="w-16 h-16 mx-auto mb-4 opacity-30" />
                <p className="text-lg">请选择一个窖池查看温度记录</p>
                <p className="text-sm mt-2 opacity-70">选择后将显示该窖池最新发酵批次的温度曲线</p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'ledger' && (
          <div className="p-6 space-y-6">
            <div className="bg-white rounded-xl p-4 border border-[#D2B48C]/50 shadow-sm">
              <div className="flex items-center gap-2 flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-[#8B7355]" />
                <input
                  type="text"
                  placeholder="搜索窖池号或位置..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                  className="flex-1 px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                />
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#D2B48C]/50 shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F5DEB3]/50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">窖池号</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">窖龄</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">位置</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">容量</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">状态</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">最近使用</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">维护记录</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-[#5D3A1A]">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D2B48C]/30">
                    {filteredPits.map((pit) => {
                      const statusInfo = statusMap[pit.status];
                      return (
                        <tr key={pit.id} className="hover:bg-[#FDF5E6] transition-colors">
                          <td className="px-4 py-3 text-sm font-medium text-[#5D3A1A]">{pit.pitNo}</td>
                          <td className="px-4 py-3 text-sm text-[#8B7355]">{pit.age} 年</td>
                          <td className="px-4 py-3 text-sm text-[#8B7355]">{pit.location}</td>
                          <td className="px-4 py-3 text-sm text-[#8B7355]">{pit.capacity} kg</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-sm font-medium ${statusInfo.bgColor} ${statusInfo.textColor}`}>
                              <span className={`w-2 h-2 rounded-full ${statusInfo.dotColor}`} />
                              {statusInfo.label}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-sm text-[#8B7355]">{pit.lastUseDate || '-'}</td>
                          <td className="px-4 py-3 text-sm text-[#8B7355]">
                            {pit.maintenanceRecords?.length || 0} 条
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <button
                                onClick={() => handlePitClick(pit)}
                                className="p-1.5 hover:bg-[#B8860B]/10 rounded transition-colors"
                                title="查看详情"
                              >
                                <Eye className="w-4 h-4 text-[#B8860B]" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleEdit(pit);
                                }}
                                className="p-1.5 hover:bg-[#B8860B]/10 rounded transition-colors"
                                title="编辑"
                              >
                                <Edit2 className="w-4 h-4 text-[#B8860B]" />
                              </button>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDeleteClick(pit.id);
                                }}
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
              {filteredPits.length === 0 && (
                <div className="text-center py-12 text-[#8B7355]">
                  <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>暂无符合条件的窖池台账</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {detailModalOpen && selectedPit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
            <div className="bg-gradient-to-r from-[#5D3A1A] to-[#8B4513] px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setDetailModalOpen(false)}
                  className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-white"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="text-lg font-bold text-white">
                  {selectedPit.pitNo} 详情
                </h2>
              </div>
              <button
                onClick={() => setDetailModalOpen(false)}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-64px)] space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#FDF5E6] rounded-xl p-4">
                  <p className="text-sm text-[#8B7355] flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    窖龄
                  </p>
                  <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{selectedPit.age} 年</p>
                </div>
                <div className="bg-[#FDF5E6] rounded-xl p-4">
                  <p className="text-sm text-[#8B7355] flex items-center gap-2">
                    <Ruler className="w-4 h-4" />
                    容量
                  </p>
                  <p className="text-2xl font-bold text-[#5D3A1A] mt-1">{selectedPit.capacity} kg</p>
                </div>
                <div className="bg-[#FDF5E6] rounded-xl p-4">
                  <p className="text-sm text-[#8B7355] flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    位置
                  </p>
                  <p className="text-lg font-semibold text-[#5D3A1A] mt-1">{selectedPit.location}</p>
                </div>
                <div className="bg-[#FDF5E6] rounded-xl p-4">
                  <p className="text-sm text-[#8B7355] flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    最近使用
                  </p>
                  <p className="text-lg font-semibold text-[#5D3A1A] mt-1">{selectedPit.lastUseDate || '-'}</p>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#5D3A1A]">状态</span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium ${statusMap[selectedPit.status].bgColor} ${statusMap[selectedPit.status].textColor}`}>
                  <span className={`w-2.5 h-2.5 rounded-full ${statusMap[selectedPit.status].dotColor}`} />
                  {statusMap[selectedPit.status].label}
                </span>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold text-[#5D3A1A] flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-[#B8860B]" />
                    维护记录
                  </h3>
                  <button
                    onClick={() => handleOpenMaintenance(selectedPit)}
                    className="text-sm text-[#B8860B] hover:text-[#8B6914] flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    新增维护
                  </button>
                </div>
                <div className="bg-[#FDF5E6] rounded-xl p-4 max-h-60 overflow-y-auto">
                  {(selectedPit.maintenanceRecords && selectedPit.maintenanceRecords.length > 0) ? (
                    <div className="space-y-2">
                      {selectedPit.maintenanceRecords.map((record: string, index: number) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-2 bg-white rounded-lg border border-[#D2B48C]/50"
                        >
                          <div className="w-2 h-2 rounded-full bg-[#B8860B] mt-1.5 shrink-0" />
                          <p className="text-sm text-[#5D3A1A]">{record}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-6 text-[#8B7355] text-sm">
                      暂无维护记录
                    </div>
                  )}
                </div>
              </div>
            </div>
            <div className="px-6 pb-6 flex justify-end gap-3">
              <button
                onClick={() => setDetailModalOpen(false)}
                className="px-5 py-2.5 border border-[#D2B48C] rounded-lg text-[#5D3A1A] hover:bg-[#F5DEB3]/50 transition-colors"
              >
                关闭
              </button>
              <button
                onClick={() => {
                  setDetailModalOpen(false);
                  handleEdit(selectedPit);
                }}
                className="px-5 py-2.5 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors flex items-center gap-2"
              >
                <Edit2 className="w-4 h-4" />
                编辑窖池
              </button>
            </div>
          </div>
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden">
            <div className="bg-gradient-to-r from-[#5D3A1A] to-[#8B4513] px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {editingRecord ? '编辑窖池' : '新增窖池'}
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
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">窖池号</label>
                  <input
                    type="text"
                    value={formData.pitNo}
                    onChange={(e) => setFormData({ ...formData, pitNo: e.target.value })}
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                    placeholder="如 J001"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">窖龄(年)</label>
                  <input
                    type="number"
                    value={formData.age}
                    onChange={(e) =>
                      setFormData({ ...formData, age: parseInt(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">位置</label>
                <input
                  type="text"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  placeholder="如 A区-1排-1号"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">容量(kg)</label>
                  <input
                    type="number"
                    value={formData.capacity}
                    onChange={(e) =>
                      setFormData({ ...formData, capacity: parseInt(e.target.value) || 0 })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">状态</label>
                  <select
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        status: e.target.value as 'idle' | 'fermenting' | 'cleaning'
                      })
                    }
                    className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
                  >
                    <option value="idle">空闲</option>
                    <option value="fermenting">使用中</option>
                    <option value="cleaning">维护中</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">最近使用日期</label>
                <input
                  type="date"
                  value={formData.lastUseDate}
                  onChange={(e) => setFormData({ ...formData, lastUseDate: e.target.value })}
                  className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm"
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

      {maintenanceModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="bg-gradient-to-r from-[#5D3A1A] to-[#8B4513] px-6 py-4 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">新增维护记录</h2>
              <button
                onClick={() => setMaintenanceModalOpen(false)}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#5D3A1A] mb-1.5">维护内容</label>
                <textarea
                  value={newMaintenance}
                  onChange={(e) => setNewMaintenance(e.target.value)}
                  className="w-full px-3 py-2 border border-[#D2B48C] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8860B]/50 text-sm resize-none h-24"
                  placeholder="请输入维护内容，如：窖泥维护、窖池修缮等"
                />
              </div>
              <p className="text-xs text-[#8B7355]">
                日期将自动添加为今天：{new Date().toISOString().split('T')[0]}
              </p>
            </div>
            <div className="px-6 pb-6 flex justify-end gap-3">
              <button
                onClick={() => setMaintenanceModalOpen(false)}
                className="px-5 py-2.5 border border-[#D2B48C] rounded-lg text-[#5D3A1A] hover:bg-[#F5DEB3]/50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleAddMaintenance}
                className="px-5 py-2.5 bg-[#5D3A1A] text-white rounded-lg hover:bg-[#4A2A0F] transition-colors"
              >
                确认添加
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
                确定要删除这个窖池吗？此操作不可撤销。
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
