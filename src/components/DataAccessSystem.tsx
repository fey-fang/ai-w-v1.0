import { useState } from 'react';
import { 
  Search, 
  Play, 
  Pause, 
  Square,
  Save,
  TestTube,
  Download,
  Eye,
  RefreshCw,
  Trash2,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Plus,
  Edit,
  UserX,
  Database,
  Settings,
  Activity,
  Shield,
  TrendingUp
} from 'lucide-react';

type TabType = 'config' | 'monitor' | 'validate' | 'exception' | 'permission';
type AccessMode = 'realtime' | 'batch';
type AccessStatus = 'running' | 'paused' | 'stopped' | 'completed';

interface DataSource {
  id: number;
  name: string;
  type: string;
  status: string;
}

interface AccessLog {
  id: number;
  time: string;
  dataSource: string;
  volume: string;
  status: AccessStatus;
}

interface ValidationData {
  id: number;
  content: string;
  errorType: string;
  details: string;
}

interface ExceptionRecord {
  id: number;
  dataSource: string;
  reason: string;
  suggestion: string;
  time: string;
  resolved: boolean;
}

interface Permission {
  id: number;
  username: string;
  role: string;
  dataSources: string[];
  permissions: string[];
  grantTime: string;
}

export function DataAccessSystem() {
  const userRole = localStorage.getItem('userRole') || 'police';
  const [activeTab, setActiveTab] = useState<TabType>('config');
  const [typeFilter, setTypeFilter] = useState('all');
  const [modeFilter, setModeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // 接入配置状态
  const [selectedDataSource, setSelectedDataSource] = useState<DataSource | null>(null);
  const [accessConfig, setAccessConfig] = useState({
    apiUrl: '',
    plugin: '',
    mode: 'realtime' as AccessMode,
    scope: '',
    batchTime: '',
    batchVolume: '',
    realtimeDelay: '100',
  });

  // 接入监控状态
  const [accessProgress, setAccessProgress] = useState({
    accessed: 1250000,
    remaining: 350000,
    speed: '5000条/秒',
  });

  const [accessStatus, setAccessStatus] = useState<AccessStatus>('running');

  // 数据源列表
  const dataSources: DataSource[] = [
    { id: 1, name: '公安部综合数据平台', type: '公安内部', status: '已配置' },
    { id: 2, name: '银行反洗钱数据', type: '外部合规', status: '未配置' },
    { id: 3, name: '通信运营商数据', type: '外部合规', status: '已配置' },
    { id: 4, name: '案件线索数据库', type: '实战过程', status: '已配置' },
  ];

  // 接入日志
  const accessLogs: AccessLog[] = [
    { id: 1, time: '2026-02-10 14:30:25', dataSource: '公安部综合数据平台', volume: '+50,000条', status: 'running' },
    { id: 2, time: '2026-02-10 14:25:10', dataSource: '通信运营商数据', volume: '+120,000条', status: 'completed' },
    { id: 3, time: '2026-02-10 14:20:05', dataSource: '案件线索数据库', volume: '+8,500条', status: 'running' },
    { id: 4, time: '2026-02-10 14:15:30', dataSource: '银行反洗钱数据', volume: '+32,000条', status: 'paused' },
  ];

  // 校验数据
  const validationStats = {
    passed: 1180000,
    error: 5200,
    missing: 1800,
  };

  const validationData: ValidationData[] = [
    { id: 1, content: '身份证号：320123199001011234', errorType: '格式错误', details: '身份证号校验位不正确' },
    { id: 2, content: '银行账号：6222020100012345678', errorType: '数据缺失', details: '缺少开户行信息' },
    { id: 3, content: '手机号：13800138000', errorType: '重复数据', details: '该号码在系统中已存在3次' },
    { id: 4, content: '车牌号：苏A12345', errorType: '格式错误', details: '车牌号格式不符合标准' },
  ];

  // 异常记录
  const [exceptionRecords, setExceptionRecords] = useState<ExceptionRecord[]>([
    { 
      id: 1, 
      dataSource: '银行反洗钱数据', 
      reason: '接口认证失败', 
      suggestion: '检查API密钥是否过期，联系数据源管理员重新获取',
      time: '2026-02-10 12:00',
      resolved: false
    },
    { 
      id: 2, 
      dataSource: '通信运营商数据', 
      reason: '数据格式不匹配', 
      suggestion: '更新数据适配插件至最新版本，或手动调整字段映射',
      time: '2026-02-09 18:30',
      resolved: false
    },
    { 
      id: 3, 
      dataSource: '视频监控数据', 
      reason: '网络连接超时', 
      suggestion: '检查网络连接状态，增加超时时间设置或使用备用线路',
      time: '2026-02-09 15:20',
      resolved: true
    },
  ]);

  // 权限管理
  const [permissions, setPermissions] = useState<Permission[]>([
    { 
      id: 1, 
      username: '张三', 
      role: '基层民警',
      dataSources: ['案件线索数据库', '视频监控数据'],
      permissions: ['配置', '监控'],
      grantTime: '2026-01-15 10:00'
    },
    { 
      id: 2, 
      username: '李四', 
      role: '研判人员',
      dataSources: ['公安部综合数据平台', '银行反洗钱数据'],
      permissions: ['配置', '监控', '处置'],
      grantTime: '2026-01-20 14:30'
    },
    { 
      id: 3, 
      username: '王五', 
      role: '管理员',
      dataSources: ['全部数据源'],
      permissions: ['配置', '监控', '处置', '权限管理'],
      grantTime: '2026-01-10 09:00'
    },
  ]);

  const handleSaveConfig = () => {
    if (!selectedDataSource) {
      alert('请先选择数据源');
      return;
    }
    if (!accessConfig.apiUrl || !accessConfig.plugin) {
      alert('请填写完整配置信息');
      return;
    }
    alert(`配置已保存：${selectedDataSource.name}`);
  };

  const handleTestAccess = () => {
    if (!selectedDataSource) {
      alert('请先选择数据源');
      return;
    }
    alert('正在测试接入...\n测试结果：连接成功，数据格式正确');
  };

  const handleStartAccess = () => {
    if (!selectedDataSource) {
      alert('请先选择数据源');
      return;
    }
    alert('开始接入数据...');
    setAccessStatus('running');
  };

  const handlePauseAccess = () => {
    setAccessStatus('paused');
    alert('接入已暂停');
  };

  const handleResumeAccess = () => {
    setAccessStatus('running');
    alert('接入已继续');
  };

  const handleStopAccess = () => {
    setAccessStatus('stopped');
    alert('接入已终止');
  };

  const handleExportLogs = () => {
    alert('正在导出接入日志...');
  };

  const handleRevalidate = () => {
    alert('正在重新校验数据...');
  };

  const handleRetryException = (id: number) => {
    alert('正在重试接入...');
  };

  const handleMarkResolved = (id: number) => {
    setExceptionRecords(exceptionRecords.map(record => 
      record.id === id ? { ...record, resolved: true } : record
    ));
  };

  const handleBatchRetry = () => {
    const unresolved = exceptionRecords.filter(r => !r.resolved);
    alert(`正在批量重试 ${unresolved.length} 个异常项...`);
  };

  const handleAddPermission = () => {
    alert('添加权限授权');
  };

  const handleEditPermission = (id: number) => {
    alert(`编辑权限：ID ${id}`);
  };

  const handleRevokePermission = (id: number) => {
    if (confirm('确定要撤销该用户的授权吗？')) {
      setPermissions(permissions.filter(p => p.id !== id));
    }
  };

  const getStatusBadge = (status: AccessStatus) => {
    const styles = {
      running: 'bg-[#10B981] text-white',
      paused: 'bg-[#F59E0B] text-white',
      stopped: 'bg-[#6B7280] text-white',
      completed: 'bg-[#3B82F6] text-white',
    };
    const labels = {
      running: '进行中',
      paused: '已暂停',
      stopped: '已终止',
      completed: '已完成',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-bold ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  return (
    <div className="p-4">
      {/* 顶部筛选栏 */}
      <div className="bg-white rounded p-4 mb-4 border border-[#E5E7EB]">
        <div className="flex items-center gap-4">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          >
            <option value="all">全部类型</option>
            <option value="公安内部">公安内部</option>
            <option value="外部合规">外部合规</option>
            <option value="实战过程">实战过程</option>
          </select>

          <select
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          >
            <option value="all">全部模式</option>
            <option value="realtime">实时接入</option>
            <option value="batch">批量接入</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          >
            <option value="all">全部状态</option>
            <option value="running">进行中</option>
            <option value="paused">已暂停</option>
            <option value="completed">已完成</option>
          </select>
        </div>
      </div>

      {/* 标签页 */}
      <div className="bg-white rounded border border-[#E5E7EB]">
        <div className="border-b border-[#E5E7EB] px-4">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab('config')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'config'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              <Settings size={16} />
              接入配置
            </button>
            <button
              onClick={() => setActiveTab('monitor')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'monitor'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              <Activity size={16} />
              接入监控
            </button>
            <button
              onClick={() => setActiveTab('validate')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'validate'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              <CheckCircle2 size={16} />
              数据校验
            </button>
            <button
              onClick={() => setActiveTab('exception')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === 'exception'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              <AlertTriangle size={16} />
              异常处置
            </button>
            {userRole === 'admin' && (
              <button
                onClick={() => setActiveTab('permission')}
                className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 ${
                  activeTab === 'permission'
                    ? 'border-[#3B82F6] text-[#3B82F6]'
                    : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
                }`}
              >
                <Shield size={16} />
                接入权限管理
              </button>
            )}
          </div>
        </div>

        <div className="p-4">
          {/* 1. 接入配置页 */}
          {activeTab === 'config' && (
            <div className="grid grid-cols-2 gap-4">
              {/* 左侧：数据源列表 */}
              <div className="border border-[#E5E7EB] rounded-sm p-4">
                <div className="mb-4">
                  <div className="relative">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
                    <input
                      type="text"
                      placeholder="搜索数据源..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>
                </div>
                <div className="space-y-2 max-h-[500px] overflow-y-auto">
                  {dataSources.map((ds) => (
                    <div
                      key={ds.id}
                      onClick={() => setSelectedDataSource(ds)}
                      className={`p-3 border rounded-sm cursor-pointer transition-all ${
                        selectedDataSource?.id === ds.id
                          ? 'border-[#3B82F6] bg-[#EFF6FF]'
                          : 'border-[#E5E7EB] hover:border-[#3B82F6] hover:bg-[#F9FAFB]'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        <Database size={16} className="text-[#3B82F6] mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-bold text-[#1F2937] mb-1">{ds.name}</div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-[#6B7280]">{ds.type}</span>
                            <span className={`text-xs px-2 py-0.5 rounded ${
                              ds.status === '已配置' 
                                ? 'bg-[#10B981] text-white' 
                                : 'bg-[#E5E7EB] text-[#6B7280]'
                            }`}>
                              {ds.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 右侧：配置面板 */}
              <div className="border border-[#E5E7EB] rounded-sm p-4">
                {selectedDataSource ? (
                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-[#1F2937] mb-4">
                      配置：{selectedDataSource.name}
                    </h3>

                    {/* 接口地址 */}
                    <div>
                      <label className="block text-sm font-bold text-[#1F2937] mb-2">
                        接口地址
                      </label>
                      <input
                        type="text"
                        value={accessConfig.apiUrl}
                        onChange={(e) => setAccessConfig({ ...accessConfig, apiUrl: e.target.value })}
                        placeholder="https://api.example.com/data"
                        className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                      />
                    </div>

                    {/* 适配插件 */}
                    <div>
                      <label className="block text-sm font-bold text-[#1F2937] mb-2">
                        适配插件
                      </label>
                      <select
                        value={accessConfig.plugin}
                        onChange={(e) => setAccessConfig({ ...accessConfig, plugin: e.target.value })}
                        className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                      >
                        <option value="">请选择适配插件</option>
                        <option value="telecom">运营商数据插件 v2.1</option>
                        <option value="bank">银行数据插件 v1.8</option>
                        <option value="internal">内部系统插件 v3.0</option>
                        <option value="video">视频监控插件 v2.5</option>
                        <option value="vehicle">车辆轨迹插件 v1.6</option>
                      </select>
                    </div>

                    {/* 接入模式 */}
                    <div>
                      <label className="block text-sm font-bold text-[#1F2937] mb-2">
                        接入模式
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="realtime"
                            checked={accessConfig.mode === 'realtime'}
                            onChange={(e) => setAccessConfig({ ...accessConfig, mode: e.target.value as AccessMode })}
                            className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                          />
                          <span className="text-sm text-[#1F2937]">实时接入</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            value="batch"
                            checked={accessConfig.mode === 'batch'}
                            onChange={(e) => setAccessConfig({ ...accessConfig, mode: e.target.value as AccessMode })}
                            className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                          />
                          <span className="text-sm text-[#1F2937]">批量接入</span>
                        </label>
                      </div>
                    </div>

                    {/* 动态配置项 */}
                    {accessConfig.mode === 'batch' && (
                      <>
                        <div>
                          <label className="block text-sm font-bold text-[#1F2937] mb-2">
                            接入时间
                          </label>
                          <input
                            type="datetime-local"
                            value={accessConfig.batchTime}
                            onChange={(e) => setAccessConfig({ ...accessConfig, batchTime: e.target.value })}
                            className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-[#1F2937] mb-2">
                            接入量级
                          </label>
                          <input
                            type="text"
                            value={accessConfig.batchVolume}
                            onChange={(e) => setAccessConfig({ ...accessConfig, batchVolume: e.target.value })}
                            placeholder="例如：100000条"
                            className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                          />
                        </div>
                      </>
                    )}

                    {accessConfig.mode === 'realtime' && (
                      <div>
                        <label className="block text-sm font-bold text-[#1F2937] mb-2">
                          延迟设置（毫秒）
                        </label>
                        <input
                          type="number"
                          value={accessConfig.realtimeDelay}
                          onChange={(e) => setAccessConfig({ ...accessConfig, realtimeDelay: e.target.value })}
                          className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                        />
                      </div>
                    )}

                    {/* 接入范围 */}
                    <div>
                      <label className="block text-sm font-bold text-[#1F2937] mb-2">
                        接入范围
                      </label>
                      <textarea
                        value={accessConfig.scope}
                        onChange={(e) => setAccessConfig({ ...accessConfig, scope: e.target.value })}
                        placeholder="例如：最近30天数据、指定区域数据等"
                        rows={3}
                        className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                      />
                    </div>

                    {/* 操作按钮 */}
                    <div className="flex gap-3 pt-4 border-t border-[#E5E7EB]">
                      <button
                        onClick={handleSaveConfig}
                        className="flex-1 px-4 py-2 bg-[#E5E7EB] text-[#1F2937] text-sm rounded hover:bg-[#D1D5DB] transition-colors flex items-center justify-center gap-2 font-bold"
                      >
                        <Save size={16} />
                        保存配置
                      </button>
                      <button
                        onClick={handleTestAccess}
                        className="flex-1 px-4 py-2 bg-[#F59E0B] text-white text-sm rounded hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2 font-bold"
                      >
                        <TestTube size={16} />
                        测试接入
                      </button>
                      <button
                        onClick={handleStartAccess}
                        className="flex-1 px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2 font-bold"
                      >
                        <Play size={16} />
                        启动接入
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center text-[#6B7280]">
                    <div className="text-center">
                      <Database size={48} className="mx-auto mb-4 opacity-50" />
                      <div className="text-sm">请从左侧选择一个数据源进行配置</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 2. 接入监控页 */}
          {activeTab === 'monitor' && (
            <div>
              {/* 接入进度统计 */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="border border-[#3B82F6] rounded-sm p-4 bg-[#EFF6FF]">
                  <div className="text-xs text-[#6B7280] mb-1">已接入量</div>
                  <div className="text-2xl font-bold text-[#3B82F6]">{accessProgress.accessed.toLocaleString()}</div>
                  <div className="text-xs text-[#6B7280] mt-1">条</div>
                </div>
                <div className="border border-[#E5E7EB] rounded-sm p-4">
                  <div className="text-xs text-[#6B7280] mb-1">剩余量</div>
                  <div className="text-2xl font-bold text-[#1F2937]">{accessProgress.remaining.toLocaleString()}</div>
                  <div className="text-xs text-[#6B7280] mt-1">条</div>
                </div>
                <div className="border border-[#10B981] rounded-sm p-4 bg-[#ECFDF5]">
                  <div className="text-xs text-[#6B7280] mb-1">接入速度</div>
                  <div className="text-2xl font-bold text-[#10B981] flex items-center gap-2">
                    <TrendingUp size={24} />
                    {accessProgress.speed}
                  </div>
                </div>
              </div>

              {/* 控制按钮 */}
              <div className="flex gap-3 mb-4">
                {accessStatus === 'running' ? (
                  <button
                    onClick={handlePauseAccess}
                    className="px-4 py-2 bg-[#F59E0B] text-white text-sm rounded hover:bg-[#D97706] transition-colors flex items-center gap-2 font-bold"
                  >
                    <Pause size={16} />
                    暂停接入
                  </button>
                ) : accessStatus === 'paused' ? (
                  <button
                    onClick={handleResumeAccess}
                    className="px-4 py-2 bg-[#10B981] text-white text-sm rounded hover:bg-[#059669] transition-colors flex items-center gap-2 font-bold"
                  >
                    <Play size={16} />
                    继续接入
                  </button>
                ) : null}
                <button
                  onClick={handleStopAccess}
                  className="px-4 py-2 bg-[#DC2626] text-white text-sm rounded hover:bg-[#B91C1C] transition-colors flex items-center gap-2 font-bold"
                >
                  <Square size={16} />
                  终止接入
                </button>
                <button
                  onClick={handleExportLogs}
                  className="px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center gap-2 font-bold ml-auto"
                >
                  <Download size={16} />
                  导出日志
                </button>
              </div>

              {/* 接入日志表格 */}
              <div className="border border-[#E5E7EB] rounded-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-[#F9FAFB]">
                    <tr className="border-b border-[#E5E7EB]">
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">时间</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">数据源</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">接入量</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">状态</th>
                    </tr>
                  </thead>
                  <tbody>
                    {accessLogs.map((log) => (
                      <tr key={log.id} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
                        <td className="py-3 px-4 text-[#1F2937]">{log.time}</td>
                        <td className="py-3 px-4 text-[#1F2937] font-bold">{log.dataSource}</td>
                        <td className="py-3 px-4 text-[#10B981] font-bold">{log.volume}</td>
                        <td className="py-3 px-4">{getStatusBadge(log.status)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 3. 数据校验页 */}
          {activeTab === 'validate' && (
            <div>
              {/* 校验结果统计 */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="border border-[#10B981] rounded-sm p-4 bg-[#ECFDF5]">
                  <div className="text-xs text-[#6B7280] mb-1">通过量</div>
                  <div className="text-2xl font-bold text-[#10B981] flex items-center gap-2">
                    <CheckCircle2 size={24} />
                    {validationStats.passed.toLocaleString()}
                  </div>
                </div>
                <div className="border border-[#DC2626] rounded-sm p-4 bg-[#FEF2F2]">
                  <div className="text-xs text-[#6B7280] mb-1">异常量</div>
                  <div className="text-2xl font-bold text-[#DC2626] flex items-center gap-2">
                    <XCircle size={24} />
                    {validationStats.error.toLocaleString()}
                  </div>
                </div>
                <div className="border border-[#F59E0B] rounded-sm p-4 bg-[#FFFBEB]">
                  <div className="text-xs text-[#6B7280] mb-1">缺失量</div>
                  <div className="text-2xl font-bold text-[#F59E0B] flex items-center gap-2">
                    <AlertTriangle size={24} />
                    {validationStats.missing.toLocaleString()}
                  </div>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-3 mb-4">
                <button
                  onClick={handleRevalidate}
                  className="px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center gap-2 font-bold"
                >
                  <RefreshCw size={16} />
                  重新校验
                </button>
                <button
                  className="px-4 py-2 bg-[#DC2626] text-white text-sm rounded hover:bg-[#B91C1C] transition-colors flex items-center gap-2 font-bold"
                >
                  <Trash2 size={16} />
                  批量删除
                </button>
              </div>

              {/* 异常数据表格 */}
              <div className="border border-[#E5E7EB] rounded-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-[#F9FAFB]">
                    <tr className="border-b border-[#E5E7EB]">
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">数据内容</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">异常类型</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">详情</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {validationData.map((item) => (
                      <tr key={item.id} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors bg-[#FEF2F2]">
                        <td className="py-3 px-4 text-[#1F2937]">{item.content}</td>
                        <td className="py-3 px-4">
                          <span className="px-2 py-1 bg-[#DC2626] text-white text-xs rounded font-bold">
                            {item.errorType}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-[#DC2626] text-xs">{item.details}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1">
                              <Eye size={14} />
                              详情
                            </button>
                            <button className="text-[#10B981] hover:text-[#059669] transition-colors flex items-center gap-1">
                              <Edit size={14} />
                              修正
                            </button>
                            <button className="text-[#DC2626] hover:text-[#B91C1C] transition-colors flex items-center gap-1">
                              <Trash2 size={14} />
                              删除
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 4. 异常处置页 */}
          {activeTab === 'exception' && (
            <div>
              <div className="flex gap-3 mb-4">
                <button
                  onClick={handleBatchRetry}
                  className="px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center gap-2 font-bold"
                >
                  <RefreshCw size={16} />
                  批量重试接入
                </button>
              </div>

              <div className="border border-[#E5E7EB] rounded-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-[#F9FAFB]">
                    <tr className="border-b border-[#E5E7EB]">
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">数据源</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">异常原因</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">处置建议</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">发生时间</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {exceptionRecords.map((record) => (
                      <tr 
                        key={record.id} 
                        className={`border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors ${
                          record.resolved ? 'opacity-50' : 'bg-[#FEF2F2]'
                        }`}
                      >
                        <td className="py-3 px-4 text-[#1F2937] font-bold">{record.dataSource}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <AlertTriangle size={16} className="text-[#DC2626]" />
                            <span className={record.resolved ? 'text-[#6B7280]' : 'text-[#DC2626]'}>
                              {record.reason}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-xs text-[#6B7280]">{record.suggestion}</td>
                        <td className="py-3 px-4 text-[#6B7280]">{record.time}</td>
                        <td className="py-3 px-4">
                          {!record.resolved ? (
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => alert(`查看详情：${record.dataSource}`)}
                                className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1"
                              >
                                <Eye size={14} />
                                详情
                              </button>
                              <button 
                                onClick={() => handleRetryException(record.id)}
                                className="text-[#10B981] hover:text-[#059669] transition-colors flex items-center gap-1"
                              >
                                <RefreshCw size={14} />
                                重试
                              </button>
                              <button 
                                onClick={() => handleMarkResolved(record.id)}
                                className="text-[#F59E0B] hover:text-[#D97706] transition-colors flex items-center gap-1"
                              >
                                <CheckCircle2 size={14} />
                                已解决
                              </button>
                            </div>
                          ) : (
                            <span className="text-xs text-[#10B981] font-bold flex items-center gap-1">
                              <CheckCircle2 size={14} />
                              已解决
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 5. 接入权限管理页 */}
          {activeTab === 'permission' && (
            <div>
              <div className="flex gap-3 mb-4">
                <button
                  onClick={handleAddPermission}
                  className="px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center gap-2 font-bold"
                >
                  <Plus size={16} />
                  新增授权
                </button>
              </div>

              <div className="border border-[#E5E7EB] rounded-sm overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-[#F9FAFB]">
                    <tr className="border-b border-[#E5E7EB]">
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">用户名</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">角色</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">授权数据源</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作权限</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">授权时间</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {permissions.map((perm) => (
                      <tr key={perm.id} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
                        <td className="py-3 px-4 text-[#1F2937] font-bold">{perm.username}</td>
                        <td className="py-3 px-4 text-[#1F2937]">{perm.role}</td>
                        <td className="py-3 px-4">
                          <div className="flex flex-wrap gap-1">
                            {perm.dataSources.map((ds, idx) => (
                              <span key={idx} className="px-2 py-1 bg-[#EFF6FF] text-[#3B82F6] text-xs rounded">
                                {ds}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex flex-wrap gap-1">
                            {perm.permissions.map((p, idx) => (
                              <span key={idx} className="px-2 py-1 bg-[#ECFDF5] text-[#10B981] text-xs rounded">
                                {p}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#6B7280]">{perm.grantTime}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleEditPermission(perm.id)}
                              className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1"
                            >
                              <Edit size={14} />
                              修改
                            </button>
                            <button 
                              onClick={() => handleRevokePermission(perm.id)}
                              className="text-[#DC2626] hover:text-[#B91C1C] transition-colors flex items-center gap-1"
                            >
                              <UserX size={14} />
                              撤销
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
