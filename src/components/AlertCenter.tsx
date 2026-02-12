import { useState } from 'react';
import { 
  AlertTriangle, 
  Clock, 
  Eye, 
  Send,
  Check,
  X,
  Filter,
  Search
} from 'lucide-react';

interface Alert {
  id: number;
  title: string;
  reason: string;
  time: string;
  level: 'critical' | 'high' | 'medium' | 'low';
  status: 'pending' | 'processing' | 'resolved';
  category: string;
}

export function AlertCenter() {
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: 1,
      title: '重大案件预警',
      reason: '玄武区发生特大电信网络诈骗案，涉案金额500万元，需紧急处置',
      time: '2026-02-10 14:35',
      level: 'critical',
      status: 'pending',
      category: '案件告警',
    },
    {
      id: 2,
      title: '数据接入异常',
      reason: '建设银行数据接口响应超时，影响资金查控业务',
      time: '2026-02-10 14:20',
      level: 'high',
      status: 'processing',
      category: '系统告警',
    },
    {
      id: 3,
      title: '办案时限预警',
      reason: '案件"李某盗窃案"即将到期，剩余1天办理时间',
      time: '2026-02-10 10:00',
      level: 'high',
      status: 'pending',
      category: '业务告警',
    },
    {
      id: 4,
      title: '线索核查超时',
      reason: '线索"鼓楼区网络赌博线索"已超过核查时限24小时',
      time: '2026-02-09 18:20',
      level: 'medium',
      status: 'pending',
      category: '业务告警',
    },
    {
      id: 5,
      title: '系统资源告警',
      reason: '服务器磁盘使用率达到85%，请及时清理或扩容',
      time: '2026-02-09 15:00',
      level: 'medium',
      status: 'resolved',
      category: '系统告警',
    },
  ]);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [filterLevel, setFilterLevel] = useState<'all' | 'critical' | 'high' | 'medium' | 'low'>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'processing' | 'resolved'>('all');
  const [searchText, setSearchText] = useState('');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [showDisposeDialog, setShowDisposeDialog] = useState(false);
  const [disposeNote, setDisposeNote] = useState('');

  // 紧急告警置顶排序
  const sortedAlerts = [...alerts].sort((a, b) => {
    const levelOrder = { critical: 0, high: 1, medium: 2, low: 3 };
    return levelOrder[a.level] - levelOrder[b.level];
  });

  const filteredAlerts = sortedAlerts.filter(a => {
    const matchLevel = filterLevel === 'all' || a.level === filterLevel;
    const matchStatus = filterStatus === 'all' || a.status === filterStatus;
    const matchSearch = !searchText || 
      a.title.toLowerCase().includes(searchText.toLowerCase()) ||
      a.reason.toLowerCase().includes(searchText.toLowerCase());
    
    return matchLevel && matchStatus && matchSearch;
  });

  const pendingCount = alerts.filter(a => a.status === 'pending').length;
  const criticalCount = alerts.filter(a => a.level === 'critical').length;

  const handleSelectAll = () => {
    if (selectedIds.length === filteredAlerts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredAlerts.map(a => a.id));
    }
  };

  const handleSelect = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBatchDispose = () => {
    if (selectedIds.length === 0) return;
    setShowDisposeDialog(true);
  };

  const handleSubmitDispose = () => {
    setAlerts(alerts.map(a => 
      selectedIds.includes(a.id) ? { ...a, status: 'resolved' as const } : a
    ));
    setSelectedIds([]);
    setShowDisposeDialog(false);
    setDisposeNote('');
    alert('批量处置完成');
  };

  const handleViewDetail = (alert: Alert) => {
    setSelectedAlert(alert);
  };

  const handleDisposeAlert = () => {
    if (!selectedAlert) return;
    setAlerts(alerts.map(a => 
      a.id === selectedAlert.id ? { ...a, status: 'resolved' as const } : a
    ));
    setSelectedAlert(null);
    alert('告警已处置');
  };

  const getLevelConfig = (level: string) => {
    switch (level) {
      case 'critical':
        return {
          label: '紧急',
          bgColor: 'bg-[#DC2626]',
          textColor: 'text-[#DC2626]',
          borderColor: 'border-[#DC2626]',
        };
      case 'high':
        return {
          label: '高',
          bgColor: 'bg-[#F59E0B]',
          textColor: 'text-[#F59E0B]',
          borderColor: 'border-[#F59E0B]',
        };
      case 'medium':
        return {
          label: '中',
          bgColor: 'bg-[#3B82F6]',
          textColor: 'text-[#3B82F6]',
          borderColor: 'border-[#3B82F6]',
        };
      default:
        return {
          label: '低',
          bgColor: 'bg-[#10B981]',
          textColor: 'text-[#10B981]',
          borderColor: 'border-[#10B981]',
        };
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return '待处置';
      case 'processing':
        return '处置中';
      case 'resolved':
        return '已处置';
      default:
        return '未知';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-[#DC2626]/10 text-[#DC2626]';
      case 'processing':
        return 'bg-[#F59E0B]/10 text-[#F59E0B]';
      case 'resolved':
        return 'bg-[#10B981]/10 text-[#10B981]';
      default:
        return 'bg-[#6B7280]/10 text-[#6B7280]';
    }
  };

  return (
    <div className="p-4">
      <div className="bg-white rounded border border-[#E5E7EB]">
        {/* 顶部操作栏 */}
        <div className="border-b border-[#E5E7EB] p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle size={20} className="text-[#DC2626]" />
              <h2 className="text-base font-bold text-[#1F2937]">异常告警</h2>
              {pendingCount > 0 && (
                <span className="px-2 py-0.5 bg-[#DC2626] text-white text-xs rounded-full">
                  {pendingCount}条待处置
                </span>
              )}
              {criticalCount > 0 && (
                <span className="px-2 py-0.5 bg-[#DC2626] text-white text-xs rounded-full animate-pulse">
                  {criticalCount}条紧急
                </span>
              )}
            </div>
          </div>

          {/* 搜索框 */}
          <div className="mb-4">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
              <input
                type="text"
                placeholder="搜索告警标题或原因..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
              />
            </div>
          </div>

          {/* 筛选和操作 */}
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Filter size={16} className="text-[#6B7280]" />
              <select
                value={filterLevel}
                onChange={(e) => setFilterLevel(e.target.value as any)}
                className="px-3 py-1.5 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6]"
              >
                <option value="all">全部级别</option>
                <option value="critical">紧急</option>
                <option value="high">高</option>
                <option value="medium">中</option>
                <option value="low">低</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="px-3 py-1.5 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6]"
              >
                <option value="all">全部状态</option>
                <option value="pending">待处置</option>
                <option value="processing">处置中</option>
                <option value="resolved">已处置</option>
              </select>
            </div>

            {selectedIds.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#6B7280]">已选 {selectedIds.length} 条</span>
                <button
                  onClick={handleBatchDispose}
                  className="px-3 py-1.5 bg-[#DC2626] text-white text-sm rounded hover:bg-[#B91C1C] transition-colors flex items-center gap-1"
                >
                  <Send size={14} />
                  批量处置
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 告警列表 */}
        <div className="divide-y divide-[#E5E7EB]">
          {/* 全选 */}
          <div className="px-4 py-2 bg-[#F9FAFB] flex items-center gap-3">
            <input
              type="checkbox"
              checked={filteredAlerts.length > 0 && selectedIds.length === filteredAlerts.length}
              onChange={handleSelectAll}
              className="w-4 h-4 rounded border-[#E5E7EB] text-[#3B82F6] focus:ring-[#3B82F6]"
            />
            <span className="text-sm text-[#6B7280]">全选</span>
          </div>

          {filteredAlerts.map((alert, index) => {
            const levelConfig = getLevelConfig(alert.level);
            const isCritical = alert.level === 'critical';

            return (
              <div
                key={alert.id}
                className={`px-4 py-3 hover:bg-[#F9FAFB] transition-colors ${
                  isCritical ? 'bg-[#FEF2F2] border-l-4 border-l-[#DC2626]' : ''
                } ${index === 0 && isCritical ? 'border-t-2 border-t-[#DC2626]' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(alert.id)}
                    onChange={() => handleSelect(alert.id)}
                    className="w-4 h-4 rounded border-[#E5E7EB] text-[#3B82F6] focus:ring-[#3B82F6] mt-1"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <AlertTriangle size={16} className={levelConfig.textColor} />
                        <h4 className={`text-sm font-bold ${
                          isCritical ? 'text-[#DC2626]' : 'text-[#1F2937]'
                        }`}>
                          {alert.title}
                        </h4>
                        {isCritical && (
                          <span className="px-2 py-0.5 bg-[#DC2626] text-white text-xs rounded animate-pulse">
                            紧急置顶
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        <span className={`text-xs px-2 py-0.5 rounded ${levelConfig.bgColor} text-white`}>
                          {levelConfig.label}
                        </span>
                        <span className={`text-xs px-2 py-0.5 rounded ${getStatusColor(alert.status)}`}>
                          {getStatusLabel(alert.status)}
                        </span>
                      </div>
                    </div>

                    <div className={`border ${isCritical ? 'border-[#DC2626]' : 'border-[#E5E7EB]'} rounded-sm p-3 mb-2`}>
                      <div className="text-xs text-[#6B7280] mb-1">告警原因：</div>
                      <div className={`text-sm ${isCritical ? 'text-[#DC2626] font-bold' : 'text-[#1F2937]'}`}>
                        {alert.reason}
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-xs text-[#6B7280]">
                        <div className="flex items-center gap-1">
                          <Clock size={12} />
                          {alert.time}
                        </div>
                        <div>{alert.category}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewDetail(alert)}
                          className="text-xs text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1"
                        >
                          <Eye size={12} />
                          查看详情
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {filteredAlerts.length === 0 && (
            <div className="px-4 py-12 text-center text-[#6B7280]">
              <AlertTriangle size={48} className="mx-auto mb-4 opacity-30" />
              <p>暂无告警</p>
            </div>
          )}
        </div>
      </div>

      {/* 告警详情弹窗 */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[600px]">
            <div className="p-6 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1F2937]">告警详情</h3>
              <button
                onClick={() => setSelectedAlert(null)}
                className="text-[#6B7280] hover:text-[#1F2937] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className={`border-2 ${getLevelConfig(selectedAlert.level).borderColor} rounded-lg p-4`}>
                <div className="flex items-center gap-2 mb-3">
                  <AlertTriangle size={20} className={getLevelConfig(selectedAlert.level).textColor} />
                  <h4 className="text-base font-bold text-[#1F2937]">
                    {selectedAlert.title}
                  </h4>
                  <span className={`text-xs px-2 py-0.5 rounded ${getLevelConfig(selectedAlert.level).bgColor} text-white`}>
                    {getLevelConfig(selectedAlert.level).label}
                  </span>
                  <span className={`text-xs px-2 py-0.5 rounded ${getStatusColor(selectedAlert.status)}`}>
                    {getStatusLabel(selectedAlert.status)}
                  </span>
                </div>

                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-[#6B7280]">告警原因：</span>
                    <span className="text-[#1F2937]">{selectedAlert.reason}</span>
                  </div>
                  <div>
                    <span className="text-[#6B7280]">发生时间：</span>
                    <span className="text-[#1F2937]">{selectedAlert.time}</span>
                  </div>
                  <div>
                    <span className="text-[#6B7280]">告警分类：</span>
                    <span className="text-[#1F2937]">{selectedAlert.category}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-[#E5E7EB] flex justify-end gap-2">
              <button
                onClick={() => setSelectedAlert(null)}
                className="px-4 py-2 bg-[#F3F4F6] text-[#1F2937] rounded hover:bg-[#E5E7EB] transition-colors"
              >
                关闭
              </button>
              {selectedAlert.status !== 'resolved' && (
                <button
                  onClick={handleDisposeAlert}
                  className="px-4 py-2 bg-[#DC2626] text-white rounded hover:bg-[#B91C1C] transition-colors flex items-center gap-2"
                >
                  <Send size={16} />
                  处置告警
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 批量处置弹窗 */}
      {showDisposeDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[600px]">
            <div className="p-6 border-b border-[#E5E7EB]">
              <h3 className="text-lg font-bold text-[#1F2937]">批量处置告警</h3>
            </div>

            <div className="p-6 space-y-4">
              <div className="bg-[#F59E0B]/10 border border-[#F59E0B] rounded-lg p-3">
                <p className="text-sm text-[#1F2937]">
                  即将处置 <span className="font-bold text-[#DC2626]">{selectedIds.length}</span> 条告警，请填写处置说明。
                </p>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#1F2937] mb-2">
                  处置说明
                </label>
                <textarea
                  value={disposeNote}
                  onChange={(e) => setDisposeNote(e.target.value)}
                  placeholder="请输入处置说明..."
                  rows={4}
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                />
              </div>
            </div>

            <div className="p-6 border-t border-[#E5E7EB] flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowDisposeDialog(false);
                  setDisposeNote('');
                }}
                className="px-4 py-2 bg-[#F3F4F6] text-[#1F2937] rounded hover:bg-[#E5E7EB] transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleSubmitDispose}
                className="px-4 py-2 bg-[#DC2626] text-white rounded hover:bg-[#B91C1C] transition-colors flex items-center gap-2"
              >
                <Check size={16} />
                确认处置
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
