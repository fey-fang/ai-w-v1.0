import { useState } from 'react';
import { 
  Bell, 
  Check, 
  CheckCircle2, 
  Trash2, 
  Filter, 
  Search,
  Clock,
  Eye,
  Circle
} from 'lucide-react';

interface Notification {
  id: number;
  title: string;
  content: string;
  time: string;
  type: 'info' | 'success' | 'warning' | 'error';
  unread: boolean;
  category: 'system' | 'business' | 'alert';
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: '新增线索待核查',
      content: '您有1条新的线索需要核查：玄武区电信诈骗线索，请及时处理。',
      time: '2026-02-10 14:30',
      type: 'info',
      unread: true,
      category: 'business',
    },
    {
      id: 2,
      title: '案件办理时限提醒',
      content: '案件"李某盗窃案"距离办理时限还有5天，请加快办理进度。',
      time: '2026-02-10 10:00',
      type: 'warning',
      unread: true,
      category: 'business',
    },
    {
      id: 3,
      title: '数据接入成功',
      content: '工商银行数据接口已成功接入，可正常使用资金查控功能。',
      time: '2026-02-09 16:45',
      type: 'success',
      unread: false,
      category: 'system',
    },
    {
      id: 4,
      title: '系统维护通知',
      content: '系统将于2026年2月15日凌晨2:00-4:00进行维护，期间无法访问，请提前做好工作安排。',
      time: '2026-02-09 12:00',
      type: 'info',
      unread: false,
      category: 'system',
    },
    {
      id: 5,
      title: '数据接口异常',
      content: '建设银行数据接口响应超时，影响资金查控业务，请联系管理员处理。',
      time: '2026-02-08 18:20',
      type: 'error',
      unread: false,
      category: 'alert',
    },
  ]);

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [filterType, setFilterType] = useState<'all' | 'unread' | 'read'>('all');
  const [filterCategory, setFilterCategory] = useState<'all' | 'system' | 'business' | 'alert'>('all');
  const [searchText, setSearchText] = useState('');
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);

  const filteredNotifications = notifications.filter(n => {
    const matchType = filterType === 'all' || 
      (filterType === 'unread' && n.unread) || 
      (filterType === 'read' && !n.unread);
    const matchCategory = filterCategory === 'all' || n.category === filterCategory;
    const matchSearch = !searchText || 
      n.title.toLowerCase().includes(searchText.toLowerCase()) ||
      n.content.toLowerCase().includes(searchText.toLowerCase());
    
    return matchType && matchCategory && matchSearch;
  });

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleSelectAll = () => {
    if (selectedIds.length === filteredNotifications.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredNotifications.map(n => n.id));
    }
  };

  const handleSelect = (id: number) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(i => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleMarkAsRead = () => {
    setNotifications(notifications.map(n => 
      selectedIds.includes(n.id) ? { ...n, unread: false } : n
    ));
    setSelectedIds([]);
  };

  const handleDelete = () => {
    if (confirm(`确定要删除选中的 ${selectedIds.length} 条消息吗？`)) {
      setNotifications(notifications.filter(n => !selectedIds.includes(n.id)));
      setSelectedIds([]);
    }
  };

  const handleViewDetail = (notification: Notification) => {
    setSelectedNotification(notification);
    // 标记为已读
    setNotifications(notifications.map(n => 
      n.id === notification.id ? { ...n, unread: false } : n
    ));
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'text-[#10B981]';
      case 'warning':
        return 'text-[#F59E0B]';
      case 'error':
        return 'text-[#DC2626]';
      default:
        return 'text-[#3B82F6]';
    }
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'system':
        return '系统消息';
      case 'business':
        return '业务消息';
      case 'alert':
        return '告警消息';
      default:
        return '未知';
    }
  };

  return (
    <div className="p-4">
      <div className="bg-white rounded border border-[#E5E7EB]">
        {/* 顶部操作栏 */}
        <div className="border-b border-[#E5E7EB] p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Bell size={20} className="text-[#3B82F6]" />
              <h2 className="text-base font-bold text-[#1F2937]">消息中心</h2>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 bg-[#DC2626] text-white text-xs rounded-full">
                  {unreadCount}条未读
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
                placeholder="搜索消息标题或内容..."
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
                value={filterType}
                onChange={(e) => setFilterType(e.target.value as any)}
                className="px-3 py-1.5 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6]"
              >
                <option value="all">全部消息</option>
                <option value="unread">未读消息</option>
                <option value="read">已读消息</option>
              </select>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value as any)}
                className="px-3 py-1.5 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6]"
              >
                <option value="all">全部分类</option>
                <option value="system">系统消息</option>
                <option value="business">业务消息</option>
                <option value="alert">告警消息</option>
              </select>
            </div>

            {selectedIds.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-[#6B7280]">已选 {selectedIds.length} 条</span>
                <button
                  onClick={handleMarkAsRead}
                  className="px-3 py-1.5 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center gap-1"
                >
                  <Check size={14} />
                  标记已读
                </button>
                <button
                  onClick={handleDelete}
                  className="px-3 py-1.5 bg-[#DC2626] text-white text-sm rounded hover:bg-[#B91C1C] transition-colors flex items-center gap-1"
                >
                  <Trash2 size={14} />
                  删除
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 消息列表 */}
        <div className="divide-y divide-[#E5E7EB]">
          {/* 全选 */}
          <div className="px-4 py-2 bg-[#F9FAFB] flex items-center gap-3">
            <input
              type="checkbox"
              checked={filteredNotifications.length > 0 && selectedIds.length === filteredNotifications.length}
              onChange={handleSelectAll}
              className="w-4 h-4 rounded border-[#E5E7EB] text-[#3B82F6] focus:ring-[#3B82F6]"
            />
            <span className="text-sm text-[#6B7280]">全选</span>
          </div>

          {filteredNotifications.map(notification => (
            <div
              key={notification.id}
              className={`px-4 py-3 hover:bg-[#F9FAFB] transition-colors ${
                notification.unread ? 'bg-[#EFF6FF]' : ''
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={selectedIds.includes(notification.id)}
                  onChange={() => handleSelect(notification.id)}
                  className="w-4 h-4 rounded border-[#E5E7EB] text-[#3B82F6] focus:ring-[#3B82F6] mt-1"
                />

                {notification.unread && (
                  <div className="mt-2">
                    <Circle size={8} className="text-[#DC2626] fill-[#DC2626]" />
                  </div>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4 className={`text-sm font-bold ${
                      notification.unread ? 'text-[#DC2626]' : 'text-[#1F2937]'
                    }`}>
                      {notification.title}
                    </h4>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        notification.type === 'error' ? 'bg-[#DC2626]/10 text-[#DC2626]' :
                        notification.type === 'warning' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' :
                        notification.type === 'success' ? 'bg-[#10B981]/10 text-[#10B981]' :
                        'bg-[#3B82F6]/10 text-[#3B82F6]'
                      }`}>
                        {getCategoryLabel(notification.category)}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-[#6B7280] line-clamp-2 mb-2">
                    {notification.content}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-xs text-[#9CA3AF]">
                      <Clock size={12} />
                      {notification.time}
                    </div>
                    <button
                      onClick={() => handleViewDetail(notification)}
                      className="text-xs text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1"
                    >
                      <Eye size={12} />
                      查看详情
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {filteredNotifications.length === 0 && (
            <div className="px-4 py-12 text-center text-[#6B7280]">
              <Bell size={48} className="mx-auto mb-4 opacity-30" />
              <p>暂无消息</p>
            </div>
          )}
        </div>
      </div>

      {/* 消息详情弹窗 */}
      {selectedNotification && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[600px] max-h-[80vh] overflow-auto">
            <div className="p-6 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1F2937]">消息详情</h3>
              <button
                onClick={() => setSelectedNotification(null)}
                className="text-[#6B7280] hover:text-[#1F2937] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="text-base font-bold text-[#1F2937]">
                    {selectedNotification.title}
                  </h4>
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    selectedNotification.type === 'error' ? 'bg-[#DC2626]/10 text-[#DC2626]' :
                    selectedNotification.type === 'warning' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' :
                    selectedNotification.type === 'success' ? 'bg-[#10B981]/10 text-[#10B981]' :
                    'bg-[#3B82F6]/10 text-[#3B82F6]'
                  }`}>
                    {getCategoryLabel(selectedNotification.category)}
                  </span>
                </div>
                <div className="text-xs text-[#9CA3AF]">{selectedNotification.time}</div>
              </div>

              <div className="pt-4 border-t border-[#E5E7EB]">
                <div className="text-sm text-[#1F2937] leading-relaxed">
                  {selectedNotification.content}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-[#E5E7EB] flex justify-end">
              <button
                onClick={() => setSelectedNotification(null)}
                className="px-4 py-2 bg-[#3B82F6] text-white rounded hover:bg-[#2563EB] transition-colors"
              >
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
