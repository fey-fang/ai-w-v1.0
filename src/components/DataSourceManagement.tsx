import { useState, useEffect } from 'react';
import { 
  Search, 
  RefreshCw, 
  ChevronRight, 
  Eye,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  Database,
  Activity,
  TrendingUp
} from 'lucide-react';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type DataSourceStatus = 'normal' | 'abnormal' | 'interrupted';
type TabType = 'list' | 'detail' | 'monitor';

interface DataSource {
  id: number;
  name: string;
  type: string;
  status: DataSourceStatus;
  updateFreq: string;
  connectedSystem: string;
  dataVolume: string;
  lastUpdate: string;
  apiUrl?: string;
}

export function DataSourceManagement() {
  const [activeTab, setActiveTab] = useState<TabType>('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDataSource, setSelectedDataSource] = useState<DataSource | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(false);
  const itemsPerPage = 10;

  // 模拟数据源列表
  const dataSources: DataSource[] = [
    { id: 1, name: '公安部综合数据平台', type: '公安内部', status: 'normal', updateFreq: '实时', connectedSystem: '情报系统', dataVolume: '128万条', lastUpdate: '2026-02-10 14:30', apiUrl: 'https://api.internal/data1' },
    { id: 2, name: '人口基础信息库', type: '公安内部', status: 'normal', updateFreq: '每日', connectedSystem: '人口管理', dataVolume: '5.2亿条', lastUpdate: '2026-02-10 02:00', apiUrl: 'https://api.internal/population' },
    { id: 3, name: '银行反洗钱数据', type: '外部合规', status: 'abnormal', updateFreq: '每小时', connectedSystem: '资金查控', dataVolume: '3600万条', lastUpdate: '2026-02-10 12:00', apiUrl: 'https://api.bank/aml' },
    { id: 4, name: '通信运营商数据', type: '外部合规', status: 'interrupted', updateFreq: '实时', connectedSystem: '技侦平台', dataVolume: '2.1亿条', lastUpdate: '2026-02-09 18:30', apiUrl: 'https://api.telecom/data' },
    { id: 5, name: '案件线索数据库', type: '实战过程', status: 'normal', updateFreq: '实时', connectedSystem: '侦查系统', dataVolume: '45万条', lastUpdate: '2026-02-10 14:28', apiUrl: 'https://api.case/clues' },
    { id: 6, name: '视频监控数据', type: '实战过程', status: 'normal', updateFreq: '实时', connectedSystem: '视频侦查', dataVolume: '8TB', lastUpdate: '2026-02-10 14:30', apiUrl: 'https://api.video/monitor' },
    { id: 7, name: '车辆轨迹数据', type: '公安内部', status: 'abnormal', updateFreq: '每5分钟', connectedSystem: '卡口系统', dataVolume: '9800万条', lastUpdate: '2026-02-10 13:45', apiUrl: 'https://api.vehicle/track' },
    { id: 8, name: '互联网舆情数据', type: '外部合规', status: 'normal', updateFreq: '每小时', connectedSystem: '网安系统', dataVolume: '1.5亿条', lastUpdate: '2026-02-10 14:00', apiUrl: 'https://api.opinion/data' },
  ];

  // 异常记录数据
  const abnormalRecords = [
    { id: 1, dataSource: '银行反洗钱数据', reason: '接口连接失败', time: '2026-02-10 12:00', severity: 'high' },
    { id: 2, dataSource: '通信运营商数据', reason: '数据格式错误', time: '2026-02-09 18:30', severity: 'critical' },
    { id: 3, dataSource: '车辆轨迹数据', reason: '认证令牌过期', time: '2026-02-10 13:45', severity: 'medium' },
  ];

  // 状态分布数据（饼图）
  const statusDistribution = [
    { name: '正常', value: 5, color: '#10B981' },
    { name: '异常', value: 2, color: '#DC2626' },
    { name: '中断', value: 1, color: '#F59E0B' },
  ];

  // 接入趋势数据（折线图）
  const trendData = [
    { time: '08:00', normal: 6, abnormal: 1, interrupted: 1 },
    { time: '10:00', normal: 6, abnormal: 2, interrupted: 0 },
    { time: '12:00', normal: 5, abnormal: 2, interrupted: 1 },
    { time: '14:00', normal: 5, abnormal: 2, interrupted: 1 },
  ];

  // 筛选和搜索逻辑
  const filteredDataSources = dataSources.filter(ds => {
    const matchSearch = ds.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       ds.connectedSystem.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = typeFilter === 'all' || ds.type === typeFilter;
    const matchStatus = statusFilter === 'all' || ds.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  // 分页
  const totalPages = Math.ceil(filteredDataSources.length / itemsPerPage);
  const paginatedDataSources = filteredDataSources.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // 自动刷新
  useEffect(() => {
    if (autoRefresh && activeTab === 'monitor') {
      const interval = setInterval(() => {
        console.log('自动刷新数据...');
      }, 300000); // 5分钟
      return () => clearInterval(interval);
    }
  }, [autoRefresh, activeTab]);

  const getStatusIcon = (status: DataSourceStatus) => {
    if (status === 'normal') return <CheckCircle2 size={16} className="text-[#10B981]" />;
    if (status === 'abnormal') return <XCircle size={16} className="text-[#DC2626]" />;
    return <AlertTriangle size={16} className="text-[#F59E0B]" />;
  };

  const getStatusText = (status: DataSourceStatus) => {
    if (status === 'normal') return '正常';
    if (status === 'abnormal') return '异常';
    return '中断';
  };

  const getStatusColor = (status: DataSourceStatus) => {
    if (status === 'normal') return 'text-[#10B981]';
    if (status === 'abnormal') return 'text-[#DC2626]';
    return 'text-[#F59E0B]';
  };

  const handleRefresh = () => {
    console.log('手动刷新数据...');
  };

  const handleViewDetail = (ds: DataSource) => {
    setSelectedDataSource(ds);
    setActiveTab('detail');
  };

  return (
    <div className="p-4">
      {/* 顶部筛选栏 */}
      <div className="bg-white rounded p-4 mb-4 border border-[#E5E7EB]">
        <div className="flex items-center gap-4">
          {/* 数据源类型 */}
          <div className="flex-shrink-0">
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
          </div>

          {/* 接入状态 */}
          <div className="flex-shrink-0">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
            >
              <option value="all">全部状态</option>
              <option value="normal">正常</option>
              <option value="abnormal">异常</option>
              <option value="interrupted">中断</option>
            </select>
          </div>

          {/* 搜索框 */}
          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="text"
              placeholder="搜索数据源名称或对接系统..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
            />
          </div>

          {/* 刷新按钮 */}
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center gap-2"
          >
            <RefreshCw size={16} />
            刷新
          </button>
        </div>
      </div>

      {/* 标签页 */}
      <div className="bg-white rounded border border-[#E5E7EB]">
        <div className="border-b border-[#E5E7EB] px-4">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab('list')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'list'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              数据源列表
            </button>
            <button
              onClick={() => setActiveTab('detail')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'detail'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              数据源详情
            </button>
            <button
              onClick={() => setActiveTab('monitor')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'monitor'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              数据源状态监控
            </button>
          </div>
        </div>

        <div className="p-4">
          {/* 数据源列表 */}
          {activeTab === 'list' && (
            <div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB]">
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">数据源名称</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">数据类型</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">接入状态</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">更新频率</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">对接系统</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedDataSources.map((ds) => (
                      <tr
                        key={ds.id}
                        className={`border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors ${
                          ds.status === 'abnormal' ? 'bg-[#FEF2F2]' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <Database size={16} className="text-[#3B82F6]" />
                            <span className={`font-bold ${ds.status === 'abnormal' ? 'text-[#DC2626]' : 'text-[#1F2937]'}`}>
                              {ds.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#1F2937]">{ds.type}</td>
                        <td className="py-3 px-4">
                          <div className={`flex items-center gap-2 ${getStatusColor(ds.status)} font-bold`}>
                            {getStatusIcon(ds.status)}
                            {getStatusText(ds.status)}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#1F2937]">{ds.updateFreq}</td>
                        <td className="py-3 px-4 text-[#1F2937]">{ds.connectedSystem}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewDetail(ds)}
                              className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1"
                            >
                              <Eye size={14} />
                              详情
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 分页 */}
              {totalPages > 1 && (
                <div className="mt-4 flex items-center justify-between">
                  <div className="text-xs text-[#6B7280]">
                    共 {filteredDataSources.length} 条记录，当前第 {currentPage}/{totalPages} 页
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      className="px-3 py-1 text-sm border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      上一页
                    </button>
                    <button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      className="px-3 py-1 text-sm border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      下一页
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* 数据源详情 */}
          {activeTab === 'detail' && (
            <div>
              {selectedDataSource ? (
                <div className="grid grid-cols-2 gap-4">
                  {/* 左侧：基础信息 */}
                  <div className="border border-[#E5E7EB] rounded-sm p-4">
                    <h3 className="text-base font-bold text-[#1F2937] mb-4">基础信息</h3>
                    <div className="space-y-3">
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">数据源名称</div>
                        <div className="text-sm text-[#1F2937] font-bold">{selectedDataSource.name}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">数据类型</div>
                        <div className="text-sm text-[#1F2937]">{selectedDataSource.type}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">接入状态</div>
                        <div className={`text-sm font-bold flex items-center gap-2 ${getStatusColor(selectedDataSource.status)}`}>
                          {getStatusIcon(selectedDataSource.status)}
                          {getStatusText(selectedDataSource.status)}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">对接接口</div>
                        <div className="text-sm text-[#1F2937] break-all">{selectedDataSource.apiUrl}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">更新频率</div>
                        <div className="text-sm text-[#1F2937]">{selectedDataSource.updateFreq}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">最后更新时间</div>
                        <div className="text-sm text-[#1F2937] flex items-center gap-1">
                          <Clock size={14} className="text-[#6B7280]" />
                          {selectedDataSource.lastUpdate}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">数据量级</div>
                        <div className="text-sm text-[#1F2937] font-bold">{selectedDataSource.dataVolume}</div>
                      </div>
                    </div>
                  </div>

                  {/* 右侧：关联数据 */}
                  <div className="space-y-4">
                    {/* 接入数据总量 */}
                    <div className="border border-[#3B82F6] rounded-sm p-4 bg-[#EFF6FF]">
                      <h3 className="text-base font-bold text-[#1F2937] mb-3">接入数据总量</h3>
                      <div className="text-3xl font-bold text-[#3B82F6] mb-2">{selectedDataSource.dataVolume}</div>
                      <div className="text-xs text-[#6B7280]">今日新增：+2.5万条</div>
                    </div>

                    {/* 异常记录 */}
                    <div className="border border-[#E5E7EB] rounded-sm p-4">
                      <h3 className="text-base font-bold text-[#1F2937] mb-3">异常记录</h3>
                      {selectedDataSource.status === 'abnormal' || selectedDataSource.status === 'interrupted' ? (
                        <div className="space-y-2">
                          {abnormalRecords
                            .filter(record => record.dataSource === selectedDataSource.name)
                            .map(record => (
                              <div key={record.id} className="border border-[#DC2626] rounded-sm p-3 bg-[#FEF2F2]">
                                <div className="flex items-start gap-2">
                                  <AlertTriangle size={16} className="text-[#DC2626] mt-0.5 flex-shrink-0" />
                                  <div className="flex-1">
                                    <div className="text-sm font-bold text-[#DC2626] mb-1">{record.reason}</div>
                                    <div className="text-xs text-[#6B7280]">{record.time}</div>
                                  </div>
                                </div>
                              </div>
                            ))}
                        </div>
                      ) : (
                        <div className="text-sm text-[#6B7280] text-center py-4">暂无异常记录</div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-[#6B7280]">
                  <Database size={48} className="mx-auto mb-4 opacity-50" />
                  <div className="text-sm">请从数据源列表中选择一个数据源查看详情</div>
                </div>
              )}
            </div>
          )}

          {/* 数据源状态监控 */}
          {activeTab === 'monitor' && (
            <div>
              {/* 自动刷新控制 */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-bold text-[#1F2937]">状态监控面板</h3>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-sm text-[#1F2937]">
                    <input
                      type="checkbox"
                      checked={autoRefresh}
                      onChange={(e) => setAutoRefresh(e.target.checked)}
                      className="w-4 h-4 rounded border-[#E5E7EB] text-[#3B82F6] focus:ring-[#3B82F6]"
                    />
                    自动刷新（5分钟）
                  </label>
                </div>
              </div>

              {/* 图表区 */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                {/* 状态分布饼图 */}
                <div className="border border-[#E5E7EB] rounded-sm p-4">
                  <h4 className="text-sm font-bold text-[#1F2937] mb-3">数据源状态分布</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie
                        data={statusDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {statusDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-4 mt-2">
                    {statusDistribution.map((item) => (
                      <div key={item.name} className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-xs text-[#1F2937]">{item.name}: {item.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 接入趋势折线图 */}
                <div className="border border-[#E5E7EB] rounded-sm p-4">
                  <h4 className="text-sm font-bold text-[#1F2937] mb-3">今日接入状态趋势</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={trendData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                      <XAxis dataKey="time" tick={{ fontSize: 12 }} stroke="#6B7280" />
                      <YAxis tick={{ fontSize: 12 }} stroke="#6B7280" />
                      <Tooltip />
                      <Line type="monotone" dataKey="normal" stroke="#10B981" strokeWidth={2} name="正常" />
                      <Line type="monotone" dataKey="abnormal" stroke="#DC2626" strokeWidth={2} name="异常" />
                      <Line type="monotone" dataKey="interrupted" stroke="#F59E0B" strokeWidth={2} name="中断" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 异常数据源列表 */}
              <div className="border border-[#E5E7EB] rounded-sm p-4">
                <h4 className="text-sm font-bold text-[#1F2937] mb-3">异常数据源列表</h4>
                <div className="space-y-2">
                  {abnormalRecords.map((record) => (
                    <div
                      key={record.id}
                      className="border border-[#DC2626] rounded-sm p-3 bg-[#FEF2F2] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
                      onClick={() => alert('跳转至异常处置页面')}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-2 flex-1">
                          <AlertTriangle size={18} className={`mt-0.5 flex-shrink-0 ${
                            record.severity === 'critical' ? 'text-[#DC2626]' : 
                            record.severity === 'high' ? 'text-[#F59E0B]' : 
                            'text-[#6B7280]'
                          }`} />
                          <div className="flex-1">
                            <div className="text-sm font-bold text-[#1F2937] mb-1">{record.dataSource}</div>
                            <div className="text-sm text-[#DC2626] mb-1">异常原因：{record.reason}</div>
                            <div className="text-xs text-[#6B7280] flex items-center gap-1">
                              <Clock size={12} />
                              {record.time}
                            </div>
                          </div>
                        </div>
                        <ChevronRight size={16} className="text-[#6B7280] flex-shrink-0" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
