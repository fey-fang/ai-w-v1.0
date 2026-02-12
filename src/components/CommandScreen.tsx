import { useState, useEffect } from 'react';
import { 
  MapPin,
  TrendingUp,
  AlertTriangle,
  Users,
  Phone,
  Radio,
  Eye,
  Send,
  RefreshCw,
  Activity,
  Target,
  CheckCircle2,
  DollarSign,
  FileText,
  X
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';

type TimeRange = 'day' | 'week' | 'month';
type PoliceStatus = 'patrol' | 'duty' | 'handling' | 'off';
type AlertLevel = 'critical' | 'warning' | 'info';

interface Alert {
  id: number;
  title: string;
  time: string;
  level: AlertLevel;
  content: string;
}

interface PolicePoint {
  id: number;
  name: string;
  status: PoliceStatus;
  x: number;
  y: number;
}

export function CommandScreen() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [timeRange, setTimeRange] = useState<TimeRange>('day');
  const [autoRefresh, setAutoRefresh] = useState(true);
  const [showDispatchDialog, setShowDispatchDialog] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  // 实时更新时间
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 自动刷新数据
  useEffect(() => {
    if (autoRefresh) {
      const timer = setInterval(() => {
        console.log('数据自动刷新...');
      }, 30000); // 30秒刷新一次
      return () => clearInterval(timer);
    }
  }, [autoRefresh]);

  // 案件态势数据
  const caseOverview = {
    total: 1247,
    todayNew: 23,
    hotType: '电信网络诈骗',
    hotCount: 156,
  };

  // 热力图数据（模拟）
  const heatmapPoints = [
    { x: 150, y: 100, intensity: 'high' },
    { x: 300, y: 150, intensity: 'medium' },
    { x: 450, y: 120, intensity: 'high' },
    { x: 250, y: 250, intensity: 'low' },
    { x: 400, y: 280, intensity: 'medium' },
    { x: 550, y: 200, intensity: 'high' },
  ];

  // 犯罪趋势数据
  const trendData = {
    day: [
      { time: '00:00', cases: 5 },
      { time: '04:00', cases: 3 },
      { time: '08:00', cases: 12 },
      { time: '12:00', cases: 18 },
      { time: '16:00', cases: 15 },
      { time: '20:00', cases: 9 },
      { time: '24:00', cases: 6 },
    ],
    week: [
      { time: '周一', cases: 45 },
      { time: '周二', cases: 52 },
      { time: '周三', cases: 48 },
      { time: '周四', cases: 61 },
      { time: '周五', cases: 55 },
      { time: '周六', cases: 38 },
      { time: '周日', cases: 32 },
    ],
    month: [
      { time: '1周', cases: 245 },
      { time: '2周', cases: 268 },
      { time: '3周', cases: 252 },
      { time: '4周', cases: 289 },
    ],
  };

  // 重点工作指标
  const keyMetrics = [
    { 
      id: 1, 
      title: '线索核查率', 
      current: 87.5, 
      target: 90, 
      unit: '%',
      icon: FileText,
      color: '#F59E0B',
    },
    { 
      id: 2, 
      title: '资金查控完成率', 
      current: 95.2, 
      target: 95, 
      unit: '%',
      icon: DollarSign,
      color: '#10B981',
    },
    { 
      id: 3, 
      title: '案件办结率', 
      current: 78.3, 
      target: 85, 
      unit: '%',
      icon: CheckCircle2,
      color: '#DC2626',
    },
  ];

  // 警力分布数据
  const policePoints: PolicePoint[] = [
    { id: 1, name: '张警官', status: 'patrol', x: 180, y: 120 },
    { id: 2, name: '李警官', status: 'duty', x: 320, y: 180 },
    { id: 3, name: '王警官', status: 'handling', x: 450, y: 140 },
    { id: 4, name: '赵警官', status: 'patrol', x: 280, y: 260 },
    { id: 5, name: '孙警官', status: 'off', x: 520, y: 220 },
    { id: 6, name: '周警官', status: 'patrol', x: 400, y: 300 },
  ];

  // 紧急告警数据
  const [alerts, setAlerts] = useState<Alert[]>([
    {
      id: 1,
      title: '重大案件预警',
      time: '2026-02-10 14:35',
      level: 'critical',
      content: '玄武区发生特大电信网络诈骗案，涉案金额500万元，需紧急处置',
    },
    {
      id: 2,
      title: '数据接入异常',
      time: '2026-02-10 14:20',
      level: 'warning',
      content: '建设银行数据接口响应超时，影响资金查控业务',
    },
    {
      id: 3,
      title: '系统信息',
      time: '2026-02-10 14:00',
      level: 'info',
      content: 'AI研判模型已完成升级，识别准确率提升至95%',
    },
  ]);

  const getPoliceStatusColor = (status: PoliceStatus) => {
    const colors = {
      patrol: '#3B82F6',
      duty: '#10B981',
      handling: '#DC2626',
      off: '#6B7280',
    };
    return colors[status];
  };

  const getPoliceStatusLabel = (status: PoliceStatus) => {
    const labels = {
      patrol: '巡逻',
      duty: '值守',
      handling: '处警',
      off: '离线',
    };
    return labels[status];
  };

  const getAlertLevelColor = (level: AlertLevel) => {
    const colors = {
      critical: 'bg-[#DC2626] text-white',
      warning: 'bg-[#F59E0B] text-white',
      info: 'bg-[#3B82F6] text-white',
    };
    return colors[level];
  };

  const getHeatmapColor = (intensity: string) => {
    const colors = {
      high: '#DC2626',
      medium: '#F59E0B',
      low: '#10B981',
    };
    return colors[intensity as keyof typeof colors];
  };

  const handleManualRefresh = () => {
    alert('正在刷新数据...');
  };

  const handleDispatch = () => {
    alert('调度指令已下发');
    setShowDispatchDialog(false);
  };

  const handleProcessAlert = () => {
    alert('处置指令已下发');
    setSelectedAlert(null);
  };

  return (
    <div className="min-h-screen bg-[#0A1628] text-white overflow-auto" style={{ fontFamily: 'Microsoft YaHei, sans-serif' }}>
      {/* 顶部标题栏 */}
      <header className="bg-gradient-to-r from-[#1E40AF] to-[#1E3A8A] px-8 py-4 border-b border-[#3B82F6]/30">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">AI全流程智慧侦查体系 - 指挥大屏</h1>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Activity size={20} className="text-[#10B981] animate-pulse" />
              <span className="text-sm">实时更新</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#9CA3AF]">更新时间：</span>
              <span className="text-sm font-bold">
                {currentTime.toLocaleString('zh-CN', {
                  year: 'numeric',
                  month: '2-digit',
                  day: '2-digit',
                  hour: '2-digit',
                  minute: '2-digit',
                  second: '2-digit',
                })}
              </span>
            </div>
            <button
              onClick={handleManualRefresh}
              className="px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center gap-2"
            >
              <RefreshCw size={16} />
              手动刷新
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <div className="p-4 space-y-4">
        {/* 1. 案件态势总览区（顶部全屏） */}
        <div className="bg-[#1E293B] rounded-lg border border-[#3B82F6]/30 overflow-hidden">
          <div className="px-4 py-3 bg-gradient-to-r from-[#1E40AF]/50 to-transparent border-b border-[#3B82F6]/30 flex items-center justify-between">
            <h2 className="text-lg font-bold flex items-center gap-2">
              <MapPin size={20} className="text-[#3B82F6]" />
              案件态势总览
            </h2>
            <div className="flex items-center gap-4">
              {/* 数据卡片 */}
              <div className="flex items-center gap-3">
                <div className="bg-[#1E40AF]/30 border border-[#3B82F6]/50 rounded px-4 py-2">
                  <div className="text-xs text-[#9CA3AF]">案件总数</div>
                  <div className="text-2xl font-bold text-[#3B82F6]">{caseOverview.total}</div>
                </div>
                <div className="bg-[#DC2626]/20 border border-[#DC2626]/50 rounded px-4 py-2">
                  <div className="text-xs text-[#9CA3AF]">今日新增</div>
                  <div className="text-2xl font-bold text-[#DC2626]">+{caseOverview.todayNew}</div>
                </div>
                <div className="bg-[#F59E0B]/20 border border-[#F59E0B]/50 rounded px-4 py-2">
                  <div className="text-xs text-[#9CA3AF]">高发案件</div>
                  <div className="text-sm font-bold text-[#F59E0B]">{caseOverview.hotType}</div>
                  <div className="text-lg font-bold text-[#F59E0B]">{caseOverview.hotCount}起</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* 地图 + 热力图 */}
          <div className="p-6 relative" style={{ height: '300px' }}>
            <div className="w-full h-full bg-[#0F172A] rounded border border-[#3B82F6]/20 relative overflow-hidden">
              {/* 模拟地图背景 */}
              <div className="absolute inset-0 opacity-30">
                <svg width="100%" height="100%">
                  <defs>
                    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#3B82F6" strokeWidth="0.5"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                </svg>
              </div>

              {/* 热力图点位 */}
              {heatmapPoints.map((point, idx) => (
                <div
                  key={idx}
                  className="absolute rounded-full animate-pulse"
                  style={{
                    left: `${point.x}px`,
                    top: `${point.y}px`,
                    width: point.intensity === 'high' ? '80px' : point.intensity === 'medium' ? '60px' : '40px',
                    height: point.intensity === 'high' ? '80px' : point.intensity === 'medium' ? '60px' : '40px',
                    backgroundColor: getHeatmapColor(point.intensity),
                    opacity: 0.4,
                    transform: 'translate(-50%, -50%)',
                  }}
                />
              ))}

              {/* 图例 */}
              <div className="absolute bottom-4 right-4 bg-[#1E293B]/90 border border-[#3B82F6]/30 rounded p-3">
                <div className="text-xs font-bold mb-2">案件分布热力</div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#DC2626]"></div>
                    <span className="text-xs">高发区域</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#F59E0B]"></div>
                    <span className="text-xs">中等区域</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#10B981]"></div>
                    <span className="text-xs">低发区域</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 中间三栏 */}
        <div className="grid grid-cols-12 gap-4">
          {/* 2. 犯罪趋势分析区（左侧） */}
          <div className="col-span-4 bg-[#1E293B] rounded-lg border border-[#3B82F6]/30 overflow-hidden">
            <div className="px-4 py-3 bg-gradient-to-r from-[#1E40AF]/50 to-transparent border-b border-[#3B82F6]/30 flex items-center justify-between">
              <h2 className="text-base font-bold flex items-center gap-2">
                <TrendingUp size={18} className="text-[#3B82F6]" />
                犯罪趋势分析
              </h2>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as TimeRange)}
                className="px-3 py-1 bg-[#0F172A] border border-[#3B82F6]/30 rounded text-sm text-white focus:outline-none focus:border-[#3B82F6]"
              >
                <option value="day">今日</option>
                <option value="week">本周</option>
                <option value="month">本月</option>
              </select>
            </div>
            <div className="p-4">
              <ResponsiveContainer width="100%" height={280}>
                <LineChart data={trendData[timeRange]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#3B82F6" opacity={0.1} />
                  <XAxis 
                    dataKey="time" 
                    stroke="#9CA3AF" 
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    stroke="#9CA3AF" 
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1E293B', 
                      border: '1px solid #3B82F6',
                      borderRadius: '4px',
                      fontSize: '12px'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="cases" 
                    stroke="#3B82F6" 
                    strokeWidth={2}
                    dot={{ fill: '#3B82F6', r: 4 }}
                    activeDot={{ r: 6 }}
                    name="案件数"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 3. 重点工作推进区（中间） */}
          <div className="col-span-4 bg-[#1E293B] rounded-lg border border-[#3B82F6]/30 overflow-hidden">
            <div className="px-4 py-3 bg-gradient-to-r from-[#1E40AF]/50 to-transparent border-b border-[#3B82F6]/30">
              <h2 className="text-base font-bold flex items-center gap-2">
                <Target size={18} className="text-[#3B82F6]" />
                重点工作推进
              </h2>
            </div>
            <div className="p-4 space-y-3">
              {keyMetrics.map((metric) => {
                const Icon = metric.icon;
                const isLow = metric.current < metric.target;
                
                return (
                  <div 
                    key={metric.id} 
                    className={`border rounded-lg p-4 ${
                      isLow 
                        ? 'bg-[#DC2626]/10 border-[#DC2626]/50' 
                        : 'bg-[#10B981]/10 border-[#10B981]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Icon size={16} style={{ color: metric.color }} />
                        <span className="text-sm font-bold">{metric.title}</span>
                      </div>
                      {isLow && (
                        <span className="text-xs px-2 py-1 bg-[#DC2626] text-white rounded">
                          未达标
                        </span>
                      )}
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <div className="text-xs text-[#9CA3AF] mb-1">当前值</div>
                        <div 
                          className="text-2xl font-bold"
                          style={{ color: isLow ? '#DC2626' : metric.color }}
                        >
                          {metric.current}{metric.unit}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-[#9CA3AF] mb-1">目标值</div>
                        <div className="text-lg font-bold text-[#9CA3AF]">
                          {metric.target}{metric.unit}
                        </div>
                      </div>
                    </div>
                    <div className="mt-3 bg-[#0F172A] rounded-full h-2 overflow-hidden">
                      <div 
                        className="h-full transition-all"
                        style={{ 
                          width: `${Math.min((metric.current / metric.target) * 100, 100)}%`,
                          backgroundColor: isLow ? '#DC2626' : metric.color,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4. 警力分布区（右侧） */}
          <div className="col-span-4 bg-[#1E293B] rounded-lg border border-[#3B82F6]/30 overflow-hidden">
            <div className="px-4 py-3 bg-gradient-to-r from-[#1E40AF]/50 to-transparent border-b border-[#3B82F6]/30 flex items-center justify-between">
              <h2 className="text-base font-bold flex items-center gap-2">
                <Users size={18} className="text-[#3B82F6]" />
                警力分布
              </h2>
              <button
                onClick={() => setShowDispatchDialog(true)}
                className="px-3 py-1 bg-[#3B82F6] text-white text-xs rounded hover:bg-[#2563EB] transition-colors flex items-center gap-1"
              >
                <Send size={12} />
                下发指令
              </button>
            </div>
            <div className="p-4">
              <div className="bg-[#0F172A] rounded border border-[#3B82F6]/20 relative" style={{ height: '240px' }}>
                {/* 模拟地图 */}
                <div className="absolute inset-0 opacity-20">
                  <svg width="100%" height="100%">
                    <rect width="100%" height="100%" fill="url(#grid)" />
                  </svg>
                </div>

                {/* 警力点位 */}
                {policePoints.map((police) => (
                  <div
                    key={police.id}
                    className="absolute group cursor-pointer"
                    style={{
                      left: `${police.x}px`,
                      top: `${police.y}px`,
                      transform: 'translate(-50%, -50%)',
                    }}
                  >
                    <div 
                      className="w-8 h-8 rounded-full flex items-center justify-center border-2 border-white shadow-lg"
                      style={{ backgroundColor: getPoliceStatusColor(police.status) }}
                    >
                      <Users size={14} className="text-white" />
                    </div>
                    {/* 悬浮信息 */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block">
                      <div className="bg-[#1E293B] border border-[#3B82F6] rounded px-3 py-2 whitespace-nowrap shadow-lg">
                        <div className="text-xs font-bold">{police.name}</div>
                        <div className="text-xs text-[#9CA3AF]">
                          状态：
                          <span style={{ color: getPoliceStatusColor(police.status) }}>
                            {getPoliceStatusLabel(police.status)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 警力统计 */}
              <div className="mt-4 grid grid-cols-4 gap-2">
                {(['patrol', 'duty', 'handling', 'off'] as PoliceStatus[]).map((status) => {
                  const count = policePoints.filter(p => p.status === status).length;
                  return (
                    <div key={status} className="text-center">
                      <div 
                        className="w-3 h-3 rounded-full mx-auto mb-1"
                        style={{ backgroundColor: getPoliceStatusColor(status) }}
                      />
                      <div className="text-xs text-[#9CA3AF]">{getPoliceStatusLabel(status)}</div>
                      <div className="text-sm font-bold">{count}人</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 5. 紧急告警区（底部） */}
        <div className="bg-[#1E293B] rounded-lg border border-[#3B82F6]/30 overflow-hidden">
          <div className="px-4 py-3 bg-gradient-to-r from-[#1E40AF]/50 to-transparent border-b border-[#3B82F6]/30 flex items-center justify-between">
            <h2 className="text-base font-bold flex items-center gap-2">
              <AlertTriangle size={18} className="text-[#DC2626] animate-pulse" />
              紧急告警
            </h2>
            <div className="text-xs text-[#9CA3AF]">滚动展示 · 点击查看详情</div>
          </div>
          <div className="p-4">
            <div className="space-y-2">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className="flex items-center gap-4 p-3 bg-[#0F172A] rounded border border-[#3B82F6]/20 hover:border-[#3B82F6]/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedAlert(alert)}
                >
                  <span className={`px-3 py-1 rounded text-xs font-bold whitespace-nowrap ${getAlertLevelColor(alert.level)}`}>
                    {alert.level === 'critical' ? '紧急' : alert.level === 'warning' ? '警告' : '信息'}
                  </span>
                  <div className="flex-1">
                    <div className="text-sm font-bold">{alert.title}</div>
                    <div className="text-xs text-[#9CA3AF] mt-1">{alert.content}</div>
                  </div>
                  <div className="text-xs text-[#9CA3AF] whitespace-nowrap">{alert.time}</div>
                  <button className="px-3 py-1 bg-[#3B82F6] text-white text-xs rounded hover:bg-[#2563EB] transition-colors flex items-center gap-1">
                    <Eye size={12} />
                    详情
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 调度指令弹窗 */}
      {showDispatchDialog && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#1E293B] rounded-lg w-[600px] border border-[#3B82F6]">
            <div className="px-6 py-4 border-b border-[#3B82F6]/30 flex items-center justify-between">
              <h3 className="text-lg font-bold">下发调度指令</h3>
              <button
                onClick={() => setShowDispatchDialog(false)}
                className="text-[#9CA3AF] hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold mb-2">指令类型</label>
                <select className="w-full px-3 py-2 bg-[#0F172A] border border-[#3B82F6]/30 rounded text-white focus:outline-none focus:border-[#3B82F6]">
                  <option>紧急出警</option>
                  <option>区域巡逻</option>
                  <option>支援协助</option>
                  <option>返回待命</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">目标警力</label>
                <select className="w-full px-3 py-2 bg-[#0F172A] border border-[#3B82F6]/30 rounded text-white focus:outline-none focus:border-[#3B82F6]">
                  <option>全体警力</option>
                  <option>巡逻警力</option>
                  <option>值守警力</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold mb-2">指令内容</label>
                <textarea
                  rows={4}
                  placeholder="请输入调度指令内容..."
                  className="w-full px-3 py-2 bg-[#0F172A] border border-[#3B82F6]/30 rounded text-white focus:outline-none focus:border-[#3B82F6]"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleDispatch}
                  className="flex-1 px-4 py-2 bg-[#3B82F6] text-white rounded hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2 font-bold"
                >
                  <Send size={16} />
                  下发指令
                </button>
                <button
                  onClick={() => setShowDispatchDialog(false)}
                  className="flex-1 px-4 py-2 bg-[#374151] text-white rounded hover:bg-[#4B5563] transition-colors font-bold"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 告警详情弹窗 */}
      {selectedAlert && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#1E293B] rounded-lg w-[600px] border border-[#3B82F6]">
            <div className="px-6 py-4 border-b border-[#3B82F6]/30 flex items-center justify-between">
              <h3 className="text-lg font-bold">告警详情</h3>
              <button
                onClick={() => setSelectedAlert(null)}
                className="text-[#9CA3AF] hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className={`border rounded-lg p-4 ${
                selectedAlert.level === 'critical' 
                  ? 'bg-[#DC2626]/10 border-[#DC2626]/50' 
                  : selectedAlert.level === 'warning'
                  ? 'bg-[#F59E0B]/10 border-[#F59E0B]/50'
                  : 'bg-[#3B82F6]/10 border-[#3B82F6]/50'
              }`}>
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle size={20} className={
                    selectedAlert.level === 'critical' ? 'text-[#DC2626]' :
                    selectedAlert.level === 'warning' ? 'text-[#F59E0B]' :
                    'text-[#3B82F6]'
                  } />
                  <span className="font-bold">{selectedAlert.title}</span>
                </div>
                <div className="text-sm text-[#9CA3AF] mb-2">时间：{selectedAlert.time}</div>
                <div className="text-sm">{selectedAlert.content}</div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleProcessAlert}
                  className="flex-1 px-4 py-2 bg-[#DC2626] text-white rounded hover:bg-[#B91C1C] transition-colors flex items-center justify-center gap-2 font-bold"
                >
                  <Send size={16} />
                  下发处置指令
                </button>
                <button
                  onClick={() => setSelectedAlert(null)}
                  className="px-6 py-2 bg-[#374151] text-white rounded hover:bg-[#4B5563] transition-colors font-bold"
                >
                  关闭
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
