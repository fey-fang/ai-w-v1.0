import { useState } from 'react';
import { 
  Download,
  BarChart3,
  PieChart,
  TrendingUp,
  Calendar,
  Filter
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  PieChart as RePieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer 
} from 'recharts';
import { ExportButton } from './ExportButton';

type ChartType = 'bar' | 'pie';
type StatDimension = 'efficiency' | 'distribution' | 'clue-verification';

export function CaseStatistics() {
  const [dimension, setDimension] = useState<StatDimension>('efficiency');
  const [timeRange, setTimeRange] = useState('month');
  const [chartType, setChartType] = useState<ChartType>('bar');

  // 办案效率数据
  const efficiencyData = [
    { name: '刑侦一队', cases: 45, solved: 38, rate: 84 },
    { name: '刑侦二队', cases: 52, solved: 41, rate: 79 },
    { name: '经侦队', cases: 28, solved: 25, rate: 89 },
    { name: '网安队', cases: 35, solved: 30, rate: 86 },
    { name: '禁毒队', cases: 22, solved: 20, rate: 91 },
  ];

  // 案件分布数据
  const distributionData = [
    { name: '电信诈骗', value: 156, color: '#DC2626' },
    { name: '盗窃案件', value: 98, color: '#F59E0B' },
    { name: '网络赌博', value: 67, color: '#3B82F6' },
    { name: '毒品犯罪', value: 45, color: '#10B981' },
    { name: '其他案件', value: 82, color: '#6B7280' },
  ];

  // 线索核查数据
  const clueData = [
    { name: '第1周', total: 85, verified: 72, invalid: 13 },
    { name: '第2周', total: 92, verified: 78, invalid: 14 },
    { name: '第3周', total: 78, verified: 65, invalid: 13 },
    { name: '第4周', total: 95, verified: 81, invalid: 14 },
  ];

  const getCurrentData = () => {
    switch (dimension) {
      case 'efficiency':
        return efficiencyData;
      case 'distribution':
        return distributionData;
      case 'clue-verification':
        return clueData;
      default:
        return efficiencyData;
    }
  };

  const handleExport = () => {
    alert('正在导出报表...');
  };

  const renderBarChart = () => {
    if (dimension === 'efficiency') {
      return (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={efficiencyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" tick={{ fill: '#6B7280', fontSize: 12 }} />
            <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFF', 
                border: '1px solid #E5E7EB',
                borderRadius: '4px',
                fontSize: '12px'
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="cases" fill="#3B82F6" name="办案总数" />
            <Bar dataKey="solved" fill="#10B981" name="已破案数" />
          </BarChart>
        </ResponsiveContainer>
      );
    } else if (dimension === 'clue-verification') {
      return (
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={clueData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis dataKey="name" tick={{ fill: '#6B7280', fontSize: 12 }} />
            <YAxis tick={{ fill: '#6B7280', fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#FFF', 
                border: '1px solid #E5E7EB',
                borderRadius: '4px',
                fontSize: '12px'
              }}
            />
            <Legend wrapperStyle={{ fontSize: '12px' }} />
            <Bar dataKey="total" fill="#3B82F6" name="线索总数" />
            <Bar dataKey="verified" fill="#10B981" name="核查通过" />
            <Bar dataKey="invalid" fill="#DC2626" name="无效线索" />
          </BarChart>
        </ResponsiveContainer>
      );
    }
    return null;
  };

  const renderPieChart = () => {
    if (dimension === 'distribution') {
      return (
        <ResponsiveContainer width="100%" height={400}>
          <RePieChart>
            <Pie
              data={distributionData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={120}
              fill="#8884d8"
              dataKey="value"
            >
              {distributionData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </RePieChart>
        </ResponsiveContainer>
      );
    }
    return null;
  };

  return (
    <div className="p-4">
      {/* 顶部筛选栏 */}
      <div className="bg-white rounded p-4 mb-4 border border-[#E5E7EB]">
        <div className="flex items-center gap-4">
          <select
            value={dimension}
            onChange={(e) => setDimension(e.target.value as StatDimension)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          >
            <option value="efficiency">办案效率</option>
            <option value="distribution">案件分布</option>
            <option value="clue-verification">线索核查</option>
          </select>

          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          >
            <option value="week">本周</option>
            <option value="month">本月</option>
            <option value="quarter">本季度</option>
            <option value="year">本年度</option>
            <option value="custom">自定义</option>
          </select>

          <div className="flex-1"></div>

          <div className="flex gap-2 border border-[#E5E7EB] rounded-sm p-1">
            <button
              onClick={() => setChartType('bar')}
              className={`px-3 py-1 text-xs rounded-sm transition-colors flex items-center gap-1 ${
                chartType === 'bar'
                  ? 'bg-[#3B82F6] text-white font-bold'
                  : 'text-[#6B7280] hover:bg-[#F9FAFB]'
              }`}
            >
              <BarChart3 size={14} />
              柱状图
            </button>
            <button
              onClick={() => setChartType('pie')}
              className={`px-3 py-1 text-xs rounded-sm transition-colors flex items-center gap-1 ${
                chartType === 'pie'
                  ? 'bg-[#3B82F6] text-white font-bold'
                  : 'text-[#6B7280] hover:bg-[#F9FAFB]'
              }`}
              disabled={dimension !== 'distribution'}
            >
              <PieChart size={14} />
              饼图
            </button>
          </div>

          <ExportButton
            onClick={handleExport}
            className="px-4 py-2 bg-[#10B981] text-white text-sm rounded hover:bg-[#059669] transition-colors flex items-center gap-2 font-bold"
          >
            <Download size={16} />
            导出报表
          </ExportButton>
        </div>
      </div>

      {/* 统计概览 */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        <div className="bg-white border border-[#3B82F6] rounded-sm p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-[#6B7280]">办案总数</div>
            <BarChart3 size={16} className="text-[#3B82F6]" />
          </div>
          <div className="text-2xl font-bold text-[#3B82F6]">182</div>
          <div className="text-xs text-[#10B981] mt-1 flex items-center gap-1">
            <TrendingUp size={12} />
            环比上月 +12%
          </div>
        </div>

        <div className="bg-white border border-[#10B981] rounded-sm p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-[#6B7280]">破案数</div>
            <BarChart3 size={16} className="text-[#10B981]" />
          </div>
          <div className="text-2xl font-bold text-[#10B981]">154</div>
          <div className="text-xs text-[#10B981] mt-1 flex items-center gap-1">
            <TrendingUp size={12} />
            环比上月 +8%
          </div>
        </div>

        <div className="bg-white border border-[#F59E0B] rounded-sm p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-[#6B7280]">破案率</div>
            <PieChart size={16} className="text-[#F59E0B]" />
          </div>
          <div className="text-2xl font-bold text-[#F59E0B]">84.6%</div>
          <div className="text-xs text-[#10B981] mt-1 flex items-center gap-1">
            <TrendingUp size={12} />
            环比上月 +3.2%
          </div>
        </div>

        <div className="bg-white border border-[#E5E7EB] rounded-sm p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs text-[#6B7280]">线索核查</div>
            <BarChart3 size={16} className="text-[#6B7280]" />
          </div>
          <div className="text-2xl font-bold text-[#1F2937]">350</div>
          <div className="text-xs text-[#10B981] mt-1 flex items-center gap-1">
            <TrendingUp size={12} />
            环比上月 +15%
          </div>
        </div>
      </div>

      {/* 图表展示区 */}
      <div className="bg-white rounded border border-[#E5E7EB]">
        <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
          <h3 className="text-base font-bold text-[#1F2937]">
            {dimension === 'efficiency' && '办案效率统计'}
            {dimension === 'distribution' && '案件类型分布'}
            {dimension === 'clue-verification' && '线索核查统计'}
          </h3>
          <div className="text-xs text-[#6B7280] flex items-center gap-1">
            <Calendar size={14} />
            统计周期：
            {timeRange === 'week' && '本周'}
            {timeRange === 'month' && '本月'}
            {timeRange === 'quarter' && '本季度'}
            {timeRange === 'year' && '本年度'}
          </div>
        </div>

        <div className="p-6">
          {chartType === 'bar' && renderBarChart()}
          {chartType === 'pie' && dimension === 'distribution' && renderPieChart()}
          {chartType === 'pie' && dimension !== 'distribution' && (
            <div className="text-center py-12 text-[#6B7280]">
              <PieChart size={48} className="mx-auto mb-4 opacity-50" />
              <div className="text-sm">该统计维度暂不支持饼图展示</div>
            </div>
          )}
        </div>
      </div>

      {/* 数据详情表格 */}
      {dimension === 'efficiency' && (
        <div className="bg-white rounded border border-[#E5E7EB] mt-4">
          <div className="p-4 border-b border-[#E5E7EB]">
            <h3 className="text-base font-bold text-[#1F2937]">详细数据</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">队伍</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">办案总数</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">已破案数</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">破案率</th>
                </tr>
              </thead>
              <tbody>
                {efficiencyData.map((item, index) => (
                  <tr key={index} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
                    <td className="py-3 px-4 font-bold text-[#1F2937]">{item.name}</td>
                    <td className="py-3 px-4 text-[#3B82F6] font-bold">{item.cases}</td>
                    <td className="py-3 px-4 text-[#10B981] font-bold">{item.solved}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-[#E5E7EB] rounded-full h-2 max-w-[100px]">
                          <div 
                            className="bg-[#10B981] h-full rounded-full transition-all"
                            style={{ width: `${item.rate}%` }}
                          ></div>
                        </div>
                        <span className="text-[#1F2937] font-bold">{item.rate}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {dimension === 'distribution' && (
        <div className="bg-white rounded border border-[#E5E7EB] mt-4">
          <div className="p-4 border-b border-[#E5E7EB]">
            <h3 className="text-base font-bold text-[#1F2937]">案件类型详情</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">案件类型</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">案件数量</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">占比</th>
                </tr>
              </thead>
              <tbody>
                {distributionData.map((item, index) => {
                  const total = distributionData.reduce((sum, d) => sum + d.value, 0);
                  const percent = ((item.value / total) * 100).toFixed(1);
                  return (
                    <tr key={index} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                          <span className="font-bold text-[#1F2937]">{item.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 font-bold" style={{ color: item.color }}>{item.value}</td>
                      <td className="py-3 px-4 text-[#1F2937] font-bold">{percent}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}