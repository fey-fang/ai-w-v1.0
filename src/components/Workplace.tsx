import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { 
  FileEdit, 
  Search, 
  FolderOpen, 
  DollarSign,
  Monitor,
  TrendingUp,
  BarChart2,
  X,
  Check,
  Plus,
  ChevronRight,
  Clock,
  AlertCircle,
  Settings,
  Save,
  Move,
  Star,
  StarOff
} from 'lucide-react';

export function Workplace() {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole') || 'police';
  
  // 待办事项数据
  const [todoItems, setTodoItems] = useState([
    { id: 1, title: '待审核笔录', count: 3, deadline: '2026-02-10 18:00', priority: 'high', done: false },
    { id: 2, title: '待分配线索', count: 5, deadline: '2026-02-11 12:00', priority: 'medium', done: false },
    { id: 3, title: '待完成案件报告', count: 2, deadline: '2026-02-11 17:00', priority: 'high', done: false },
    { id: 4, title: '待核查人员信息', count: 8, deadline: '2026-02-12 10:00', priority: 'low', done: false },
  ]);
  
  // 快捷入口配置
  const [quickAccess, setQuickAccess] = useState<any[]>([]);
  const [isCustomizing, setIsCustomizing] = useState(false);
  const [draggedItem, setDraggedItem] = useState<number | null>(null);

  // 消息通知数据
  const [notifications, setNotifications] = useState([
    { id: 1, title: '研判线索推送', content: '新增2条高价值线索待核查', time: '10:30', read: false, type: 'info' },
    { id: 2, title: '数据接入异常', content: '第三方数据源连接中断', time: '09:15', read: false, type: 'error' },
    { id: 3, title: '系统维护通知', content: '今晚22:00-24:00系统维护', time: '昨天', read: true, type: 'warning' },
    { id: 4, title: '案件协作请求', content: '兄弟单位请求协助调查', time: '昨天', read: true, type: 'info' },
  ]);

  // 所有可用的快捷入口选项
  const allQuickAccessOptions = [
    { id: 1, icon: FileEdit, label: '智能笔录', color: '#3B82F6', path: '/smart-record' },
    { id: 2, icon: Search, label: '线索核查', color: '#3B82F6', path: '/clue-disposal' },
    { id: 3, icon: FolderOpen, label: '案件跟踪', color: '#3B82F6', path: '/evidence' },
    { id: 4, icon: DollarSign, label: '资金查控', color: '#3B82F6', path: '/fund-control' },
    { id: 5, icon: Monitor, label: '指挥大屏', color: '#3B82F6', path: '/command-screen' },
    { id: 6, icon: TrendingUp, label: '态势分析', color: '#3B82F6', path: '/analysis' },
    { id: 7, icon: BarChart2, label: '数据统计', color: '#3B82F6', path: '/statistics' },
    { id: 8, icon: Settings, label: '系统设置', color: '#3B82F6', path: '/system' },
  ];

  // 初始化快捷入口
  useEffect(() => {
    const loadQuickAccess = () => {
      const savedQuickAccess = localStorage.getItem(`quickAccess_${userRole}`);
      if (savedQuickAccess) {
        try {
          const parsed = JSON.parse(savedQuickAccess);
          // 确保每个项都有icon属性
          const withIcons = parsed.map((item: any) => {
            const originalItem = allQuickAccessOptions.find(opt => opt.id === item.id);
            return {
              ...item,
              icon: originalItem ? originalItem.icon : FileEdit
            };
          });
          setQuickAccess(withIcons);
        } catch (e) {
          console.error('Failed to parse quick access:', e);
          setDefaultQuickAccess();
        }
      } else {
        setDefaultQuickAccess();
      }
    };

    const setDefaultQuickAccess = () => {
      let defaultItems;
      if (userRole === 'commander') {
        defaultItems = allQuickAccessOptions.filter(item => [5, 6, 7].includes(item.id));
      } else {
        defaultItems = allQuickAccessOptions.filter(item => [1, 2, 3, 4].includes(item.id));
      }
      setQuickAccess(defaultItems);
      localStorage.setItem(`quickAccess_${userRole}`, JSON.stringify(defaultItems));
    };

    loadQuickAccess();
  }, [userRole]);

  // 数据统计
  const statistics = [
    { id: 1, label: '今日接处警数', value: '128', unit: '起', trend: '+12%', color: '#3B82F6' },
    { id: 2, label: '在办案件数', value: '45', unit: '件', trend: '-5%', color: '#3B82F6' },
    { id: 3, label: '线索核查率', value: '87.5', unit: '%', trend: '+3.2%', color: '#10B981' },
    { id: 4, label: '资金查控次数', value: '236', unit: '次', trend: '+18%', color: '#3B82F6' },
  ];

  const handleMarkTodoDone = (id: number) => {
    setTodoItems(todoItems.map(item => 
      item.id === id ? { ...item, done: !item.done } : item
    ));
  };

  const handleDeleteTodo = (id: number) => {
    setTodoItems(todoItems.filter(item => item.id !== id));
  };

  const handleMarkNotificationRead = (id: number) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const handleDeleteNotification = (id: number) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const getPriorityColor = (priority: string) => {
    if (priority === 'high') return '#DC2626';
    if (priority === 'medium') return '#F59E0B';
    return '#6B7280';
  };

  // 处理快捷入口点击
  const handleQuickAccessClick = (item: any) => {
    if (item.path) {
      navigate(item.path);
    }
  };

  // 处理自定义快捷入口
  const handleCustomizeQuickAccess = () => {
    setIsCustomizing(!isCustomizing);
  };

  // 保存快捷入口配置
  const saveQuickAccessConfig = () => {
    localStorage.setItem(`quickAccess_${userRole}`, JSON.stringify(quickAccess));
    setIsCustomizing(false);
  };

  // 处理拖拽开始
  const handleDragStart = (e: React.DragEvent, id: number) => {
    setDraggedItem(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  // 处理拖拽结束
  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  // 处理拖拽进入
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  // 处理拖拽放置
  const handleDrop = (e: React.DragEvent, targetId: number) => {
    e.preventDefault();
    if (draggedItem === null || draggedItem === targetId) return;

    const newQuickAccess = [...quickAccess];
    const draggedIndex = newQuickAccess.findIndex(item => item.id === draggedItem);
    const targetIndex = newQuickAccess.findIndex(item => item.id === targetId);

    if (draggedIndex !== -1 && targetIndex !== -1) {
      const [draggedItemObj] = newQuickAccess.splice(draggedIndex, 1);
      newQuickAccess.splice(targetIndex, 0, draggedItemObj);
      setQuickAccess(newQuickAccess);
    }

    setDraggedItem(null);
  };

  // 添加快捷入口
  const addQuickAccessItem = (item: any) => {
    if (!quickAccess.some(existingItem => existingItem.id === item.id)) {
      setQuickAccess([...quickAccess, item]);
    }
  };

  // 删除快捷入口
  const removeQuickAccessItem = (id: number) => {
    setQuickAccess(quickAccess.filter(item => item.id !== id));
  };

  // 切换快捷入口收藏状态
  const toggleFavorite = (id: number) => {
    setQuickAccess(quickAccess.map(item => 
      item.id === id ? { ...item, favorite: !item.favorite } : item
    ));
  };

  return (
    <div className="p-4">
      {/* 快捷入口区 */}
      <div className="bg-white rounded p-4 mb-4 border border-[#E5E7EB]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-[#1F2937]">快捷入口</h2>
          {isCustomizing ? (
            <div className="flex items-center gap-2">
              <button 
                className="text-xs text-[#10B981] hover:text-[#059669] flex items-center gap-1"
                onClick={saveQuickAccessConfig}
              >
                <Save size={14} />
                保存
              </button>
              <button 
                className="text-xs text-[#6B7280] hover:text-[#374151] flex items-center gap-1"
                onClick={handleCustomizeQuickAccess}
              >
                <X size={14} />
                取消
              </button>
            </div>
          ) : (
            <button 
              className="text-xs text-[#3B82F6] hover:text-[#2563EB] flex items-center gap-1"
              onClick={handleCustomizeQuickAccess}
            >
              <Settings size={14} />
              自定义
            </button>
          )}
        </div>
        
        {/* 快捷入口网格 */}
        <div className="grid grid-cols-4 gap-4 mb-4">
          {quickAccess.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => !isCustomizing && handleQuickAccessClick(item)}
                onDragStart={(e) => isCustomizing && handleDragStart(e, item.id)}
                onDragEnd={handleDragEnd}
                onDragOver={handleDragOver}
                onDrop={(e) => isCustomizing && handleDrop(e, item.id)}
                draggable={isCustomizing}
                className={`flex flex-col items-center justify-center p-6 rounded border transition-all group relative ${
                  isCustomizing 
                    ? 'border-dashed border-[#3B82F6] bg-[#EFF6FF]/50 cursor-move'
                    : 'border-[#E5E7EB] hover:border-[#3B82F6] hover:bg-[#EFF6FF] cursor-pointer'
                }`}
              >
                {/* 收藏按钮 */}
                {isCustomizing && (
                  <button
                    className="absolute top-2 right-2 p-1 rounded-full hover:bg-[#E5E7EB] transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(item.id);
                    }}
                  >
                    {item.favorite ? (
                      <Star size={14} className="text-[#F59E0B]" />
                    ) : (
                      <StarOff size={14} className="text-[#6B7280]" />
                    )}
                  </button>
                )}
                
                {/* 删除按钮 */}
                {isCustomizing && (
                  <button
                    className="absolute top-2 left-2 p-1 rounded-full hover:bg-[#DC2626]/10 transition-colors"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeQuickAccessItem(item.id);
                    }}
                  >
                    <X size={14} className="text-[#DC2626]" />
                  </button>
                )}
                
                {/* 图标和标签 */}
                <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3" style={{ backgroundColor: `${item.color}15` }}>
                  <Icon size={24} style={{ color: item.color }} />
                </div>
                <span className="text-sm text-[#1F2937] font-bold">{item.label}</span>
                
                {/* 拖拽提示 */}
                {isCustomizing && (
                  <div className="mt-2 flex items-center gap-1 text-xs text-[#6B7280]">
                    <Move size={12} />
                    <span>拖拽排序</span>
                  </div>
                )}
              </button>
            );
          })}
          
          {/* 添加快捷入口按钮 */}
          {isCustomizing && (
            <button
              className="flex flex-col items-center justify-center p-6 rounded border-2 border-dashed border-[#E5E7EB] hover:border-[#3B82F6] hover:bg-[#EFF6FF]/50 transition-all group"
              onClick={() => {
                // 这里可以打开一个模态框来选择添加的快捷入口
                // 为了简单起见，我们暂时实现一个简单的添加逻辑
                const availableItems = allQuickAccessOptions.filter(
                  item => !quickAccess.some(q => q.id === item.id)
                );
                if (availableItems.length > 0) {
                  addQuickAccessItem(availableItems[0]);
                }
              }}
            >
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3 bg-[#F3F4F6]">
                <Plus size={24} className="text-[#6B7280]" />
              </div>
              <span className="text-sm text-[#6B7280] font-bold">添加入口</span>
            </button>
          )}
        </div>
        
        {/* 可用快捷入口列表（自定义模式下显示） */}
        {isCustomizing && (
          <div className="border-t border-[#E5E7EB] pt-4">
            <h3 className="text-sm font-bold text-[#1F2937] mb-3">可用快捷入口</h3>
            <div className="flex flex-wrap gap-2">
              {allQuickAccessOptions
                .filter(item => !quickAccess.some(q => q.id === item.id))
                .map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      className="flex items-center gap-2 px-3 py-2 rounded border border-[#E5E7EB] hover:border-[#3B82F6] hover:bg-[#EFF6FF] transition-all text-sm"
                      onClick={() => addQuickAccessItem(item)}
                    >
                      <Icon size={16} style={{ color: item.color }} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
            </div>
          </div>
        )}
      </div>

      {/* 三列布局：待办事项、数据统计、消息通知 */}
      <div className="grid grid-cols-3 gap-4">
        {/* 待办事项区 */}
        <div className="bg-white rounded p-4 border border-[#E5E7EB]">
          <h2 className="text-base font-bold text-[#1F2937] mb-4">待办事项</h2>
          <div className="space-y-3">
            {todoItems.map((item) => (
              <div
                key={item.id}
                className={`border border-[#E5E7EB] rounded-sm p-3 hover:bg-[#F9FAFB] transition-colors ${
                  item.done ? 'opacity-50' : ''
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`text-sm font-bold ${item.done ? 'line-through text-[#6B7280]' : 'text-[#1F2937]'}`}>
                        {item.title}
                      </h3>
                      <span 
                        className="text-xs text-white px-2 py-0.5 rounded-full font-bold"
                        style={{ backgroundColor: getPriorityColor(item.priority) }}
                      >
                        {item.count}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-[#6B7280]">
                      <Clock size={12} />
                      <span>{item.deadline}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 ml-2">
                    <button
                      onClick={() => handleMarkTodoDone(item.id)}
                      className="p-1 hover:bg-[#10B981]/10 rounded transition-colors"
                      title={item.done ? '标记未完成' : '标记已完成'}
                    >
                      <Check size={16} className={item.done ? 'text-[#10B981]' : 'text-[#6B7280]'} />
                    </button>
                    <button
                      onClick={() => handleDeleteTodo(item.id)}
                      className="p-1 hover:bg-[#DC2626]/10 rounded transition-colors"
                      title="删除"
                    >
                      <X size={16} className="text-[#DC2626]" />
                    </button>
                  </div>
                </div>
                <button className="text-xs text-[#3B82F6] hover:text-[#2563EB] flex items-center gap-1">
                  查看详情
                  <ChevronRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* 数据统计区 */}
        <div className="bg-white rounded p-4 border border-[#E5E7EB]">
          <h2 className="text-base font-bold text-[#1F2937] mb-4">数据统计</h2>
          <div className="space-y-3">
            {statistics.map((stat) => (
              <button
                key={stat.id}
                className="w-full border border-[#3B82F6] rounded-sm p-4 bg-[#EFF6FF] hover:bg-[#DBEAFE] transition-colors text-left"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-[#1F2937]">{stat.label}</span>
                  <span className="text-xs text-[#10B981] font-bold">{stat.trend}</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-[#1F2937]">{stat.value}</span>
                  <span className="text-sm text-[#6B7280]">{stat.unit}</span>
                </div>
                <div className="mt-2 text-xs text-[#3B82F6] flex items-center gap-1">
                  查看详情
                  <ChevronRight size={12} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 消息通知区 */}
        <div className="bg-white rounded p-4 border border-[#E5E7EB]">
          <h2 className="text-base font-bold text-[#1F2937] mb-4">消息通知</h2>
          <div className="space-y-3">
            {notifications.map((notif) => (
              <div
                key={notif.id}
                className={`border rounded-sm p-3 ${
                  notif.read 
                    ? 'border-[#E5E7EB] bg-white' 
                    : 'border-[#3B82F6] bg-[#EFF6FF]'
                } hover:bg-[#F9FAFB] transition-colors`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-start gap-2 flex-1">
                    {notif.type === 'error' && <AlertCircle size={16} className="text-[#DC2626] mt-0.5 flex-shrink-0" />}
                    {notif.type === 'warning' && <AlertCircle size={16} className="text-[#F59E0B] mt-0.5 flex-shrink-0" />}
                    {notif.type === 'info' && <AlertCircle size={16} className="text-[#3B82F6] mt-0.5 flex-shrink-0" />}
                    <div className="flex-1 min-w-0">
                      <h3 className={`text-sm font-bold mb-1 ${notif.read ? 'text-[#6B7280]' : 'text-[#1F2937]'}`}>
                        {notif.title}
                      </h3>
                      <p className="text-xs text-[#6B7280] mb-1 line-clamp-2">{notif.content}</p>
                      <span className="text-xs text-[#9CA3AF]">{notif.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 ml-2">
                    {!notif.read && (
                      <button
                        onClick={() => handleMarkNotificationRead(notif.id)}
                        className="p-1 hover:bg-[#3B82F6]/10 rounded transition-colors"
                        title="标记已读"
                      >
                        <Check size={14} className="text-[#3B82F6]" />
                      </button>
                    )}
                    <button
                      onClick={() => handleDeleteNotification(notif.id)}
                      className="p-1 hover:bg-[#DC2626]/10 rounded transition-colors"
                      title="删除"
                    >
                      <X size={14} className="text-[#DC2626]" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
