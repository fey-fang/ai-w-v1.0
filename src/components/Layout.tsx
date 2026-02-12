import { useState } from 'react';
import { useNavigate, Outlet, useLocation } from 'react-router';
import { 
  FileText, 
  Database, 
  BarChart3, 
  Settings, 
  Bell, 
  LogOut,
  ChevronRight,
  ChevronDown
} from 'lucide-react';

interface NavChild {
  id: string;
  label: string;
  path: string;
}

interface NavItem {
  id: string;
  label: string;
  icon: any;
  path: string;
  children?: NavChild[];
}

export function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadMessages, setUnreadMessages] = useState(5);
  const [expandedItems, setExpandedItems] = useState<string[]>(['business', 'data']); // 默认展开业务办理和数据管理

  const username = localStorage.getItem('username') || '张三';
  const userRole = localStorage.getItem('userRole') || 'police';

  const getRoleName = (role: string) => {
    const roles: Record<string, string> = {
      police: '基层民警',
      commander: '指挥决策人员',
      analyst: '研判人员',
      admin: '管理员',
    };
    return roles[role] || '未知角色';
  };

  const handleLogout = () => {
    if (confirm('确定要退出系统吗？')) {
      localStorage.removeItem('userRole');
      localStorage.removeItem('username');
      navigate('/');
    }
  };

  const navItems: NavItem[] = [
    {
      id: 'business',
      label: '业务办理',
      icon: FileText,
      path: '/workplace',
      children: [
        { id: 'workplace', label: '工作台', path: '/workplace' },
        { id: 'clue-disposal', label: '线索处置', path: '/clue-disposal' },
        { id: 'evidence', label: '证据管理', path: '/evidence' },
        { id: 'suspect', label: '涉案人员管控', path: '/suspect' },
        { id: 'smart-record', label: '智能笔录', path: '/smart-record' },
        { id: 'fund-control', label: '资金查控', path: '/fund-control' },
        { id: 'guidance', label: '办案规范', path: '/guidance' },
        { id: 'cooperation', label: '跨部门协同', path: '/cooperation' },
      ],
    },
    {
      id: 'data',
      label: '数据管理',
      icon: Database,
      path: '/data',
      children: [
        { id: 'data-source', label: '数据源管理', path: '/data' },
        { id: 'data-access', label: '数据接入系统', path: '/data-access' },
        { id: 'statistics', label: '办案统计', path: '/statistics' },
      ],
    },
    {
      id: 'analysis',
      label: '研判分析',
      icon: BarChart3,
      path: '/analysis',
      children: [
        { id: 'intelligent-analysis', label: '智能研判', path: '/analysis' },
      ],
    },
    {
      id: 'system',
      label: '系统管理',
      icon: Settings,
      path: '/system',
      children: [
        { id: 'notifications', label: '消息中心', path: '/notifications' },
        { id: 'alerts', label: '异常告警', path: '/alerts' },
        { id: 'help', label: '帮助中心', path: '/help' },
        { id: 'settings', label: '系统设置', path: '/system' },
      ],
    },
  ];

  const toggleExpand = (itemId: string) => {
    setExpandedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const isChildActive = (children?: NavChild[]) => {
    if (!children) return false;
    return children.some(child => child.path === location.pathname);
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] flex" style={{ fontFamily: 'Microsoft YaHei, sans-serif' }}>
      {/* 左侧导航 */}
      <aside className="w-56 bg-[#1E40AF] text-white flex-shrink-0">
        <div className="p-4 border-b border-white/10">
          <h1 className="text-lg font-bold text-center">智慧侦查体系</h1>
        </div>
        <nav className="p-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isExpanded = expandedItems.includes(item.id);
            const hasChildren = item.children && item.children.length > 0;
            const isActive = location.pathname === item.path || isChildActive(item.children);

            return (
              <div key={item.id} className="mb-1">
                <button
                  onClick={() => {
                    if (hasChildren) {
                      toggleExpand(item.id);
                    } else {
                      navigate(item.path);
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded text-sm font-bold transition-colors ${
                    isActive && !hasChildren
                      ? 'bg-[#3B82F6] text-white'
                      : 'text-white/90 hover:bg-white/10'
                  }`}
                >
                  <Icon size={18} />
                  <span className="flex-1 text-left">{item.label}</span>
                  {hasChildren && (
                    isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />
                  )}
                  {isActive && !hasChildren && <ChevronRight size={16} />}
                </button>

                {/* 子菜单 */}
                {hasChildren && isExpanded && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children!.map((child) => {
                      const isChildItemActive = location.pathname === child.path;
                      return (
                        <button
                          key={child.id}
                          onClick={() => navigate(child.path)}
                          className={`w-full flex items-center gap-2 px-4 py-2 rounded text-sm transition-colors ${
                            isChildItemActive
                              ? 'bg-[#3B82F6] text-white font-bold'
                              : 'text-white/80 hover:bg-white/10'
                          }`}
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-white/50"></div>
                          <span className="flex-1 text-left">{child.label}</span>
                          {isChildItemActive && <ChevronRight size={14} />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* 右侧主内容区 */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* 顶部状态栏 */}
        <header className="bg-white border-b border-[#E5E7EB] px-6 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-6">
            <div className="text-sm">
              <span className="text-[#1F2937] font-bold">{username}</span>
              <span className="text-[#6B7280] mx-2">|</span>
              <span className="text-[#6B7280]">{getRoleName(userRole)}</span>
              <span className="text-[#6B7280] mx-2">|</span>
              <span className="text-[#6B7280]">市公安局刑侦支队</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* 消息通知 */}
            <button 
              className="relative p-2 hover:bg-[#F3F4F6] rounded transition-colors"
              onClick={() => alert('消息中心功能')}
            >
              <Bell size={20} className="text-[#1F2937]" />
              {unreadMessages > 0 && (
                <span className="absolute top-0 right-0 bg-[#DC2626] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {unreadMessages}
                </span>
              )}
            </button>

            {/* 退出按钮 */}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-[#E5E7EB] text-[#1F2937] text-sm rounded hover:bg-[#DC2626] hover:text-white transition-colors"
            >
              <LogOut size={16} />
              <span>退出</span>
            </button>
          </div>
        </header>

        {/* 中间内容区 */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}