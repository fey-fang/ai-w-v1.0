import { useState } from 'react';
import { 
  Send,
  Upload,
  Users,
  FileText,
  Plus,
  ZoomIn,
  ZoomOut,
  Move,
  Eye,
  Download,
  Save,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  User,
  DollarSign,
  Link2,
  Edit,
  Trash2,
  ChevronRight,
  Target,
  TrendingUp
} from 'lucide-react';

type TabType = 'initiate' | 'collaborate' | 'report';
type ClueStatus = 'valid' | 'invalid' | 'pending';

interface GraphNode {
  id: string;
  type: 'person' | 'money' | 'case';
  label: string;
  x: number;
  y: number;
  detail?: string;
}

interface GraphEdge {
  from: string;
  to: string;
  label: string;
}

interface AnalysisClue {
  id: number;
  content: string;
  source: string;
  confidence: number;
  status: ClueStatus;
}

interface PersonProfile {
  id: number;
  name: string;
  idCard: string;
  behavior: string[];
  relatedCases: string[];
  riskLevel: string;
}

export function IntelligentAnalysis() {
  const [activeTab, setActiveTab] = useState<TabType>('initiate');
  const [zoomLevel, setZoomLevel] = useState(100);
  const [showNodeDetail, setShowNodeDetail] = useState<GraphNode | null>(null);
  const [notes, setNotes] = useState('');
  const [reportContent, setReportContent] = useState('');
  const [selectedCases, setSelectedCases] = useState<string[]>([]);
  
  // 研判发起表单
  const [initiateForm, setInitiateForm] = useState({
    subject: '',
    cases: [] as string[],
    personnel: [] as string[],
    files: [] as string[],
  });

  // 图谱数据
  const [graphNodes, setGraphNodes] = useState<GraphNode[]>([
    { id: 'p1', type: 'person', label: '张某某', x: 200, y: 150, detail: '主犯，涉嫌电信诈骗' },
    { id: 'p2', type: 'person', label: '李某', x: 400, y: 100, detail: '从犯，负责转账' },
    { id: 'p3', type: 'person', label: '王某', x: 400, y: 200, detail: '从犯，提供银行卡' },
    { id: 'm1', type: 'money', label: '资金流向A', x: 600, y: 150, detail: '转账金额：50万元' },
    { id: 'c1', type: 'case', label: '案件20260210-001', x: 200, y: 300, detail: '电信网络诈骗案' },
    { id: 'c2', type: 'case', label: '案件20260208-003', x: 400, y: 350, detail: '网络赌博案' },
  ]);

  const [graphEdges, setGraphEdges] = useState<GraphEdge[]>([
    { from: 'p1', to: 'p2', label: '指使' },
    { from: 'p1', to: 'p3', label: '雇佣' },
    { from: 'p2', to: 'm1', label: '转账' },
    { from: 'p3', to: 'm1', label: '提供账户' },
    { from: 'p1', to: 'c1', label: '涉案' },
    { from: 'p2', to: 'c2', label: '涉案' },
  ]);

  // AI推送线索
  const [clues, setClues] = useState<AnalysisClue[]>([
    { id: 1, content: '嫌疑人张某某与李某频繁联系，疑似团伙作案', source: 'AI分析', confidence: 92, status: 'pending' },
    { id: 2, content: '发现可疑资金流向，金额与案件损失金额吻合', source: 'AI分析', confidence: 88, status: 'pending' },
    { id: 3, content: '王某银行卡出现大额异常交易，时间与案发时间接近', source: 'AI分析', confidence: 85, status: 'pending' },
  ]);

  // 人员画像
  const personProfiles: PersonProfile[] = [
    {
      id: 1,
      name: '张某某',
      idCard: '320123199001011234',
      behavior: ['多次使用虚拟号码', '频繁更换住址', '夜间活动频繁'],
      relatedCases: ['20260210-001', '20260205-012'],
      riskLevel: '高',
    },
    {
      id: 2,
      name: '李某',
      idCard: '320105198805052345',
      behavior: ['多次境外转账', '持有多张银行卡'],
      relatedCases: ['20260210-001', '20260208-003'],
      riskLevel: '中',
    },
  ];

  // 可选案件列表
  const availableCases = [
    { id: '20260210-001', name: '电信网络诈骗案', region: '南京市' },
    { id: '20260208-003', name: '网络赌博案', region: '南京市' },
    { id: '20260205-012', name: '跨境诈骗案', region: '苏州市' },
    { id: '20260202-008', name: '非法集资案', region: '无锡市' },
  ];

  const getNodeColor = (type: GraphNode['type']) => {
    const colors = {
      person: '#3B82F6',
      money: '#10B981',
      case: '#F59E0B',
    };
    return colors[type];
  };

  const getNodeIcon = (type: GraphNode['type']) => {
    const icons = {
      person: User,
      money: DollarSign,
      case: FileText,
    };
    return icons[type];
  };

  const handleInitiateAnalysis = () => {
    if (!initiateForm.subject || initiateForm.cases.length === 0) {
      alert('请填写研判主题并选择至少一个案件');
      return;
    }
    alert('AI自动启动研判模型，正在分析案件关联关系...');
    setActiveTab('collaborate');
  };

  const handleAddNode = () => {
    const newNode: GraphNode = {
      id: `n${Date.now()}`,
      type: 'person',
      label: '新增节点',
      x: 300,
      y: 250,
    };
    setGraphNodes([...graphNodes, newNode]);
  };

  const handleDeleteNode = (id: string) => {
    setGraphNodes(graphNodes.filter(n => n.id !== id));
    setGraphEdges(graphEdges.filter(e => e.from !== id && e.to !== id));
    setShowNodeDetail(null);
  };

  const handleUpdateClueStatus = (id: number, status: ClueStatus) => {
    setClues(clues.map(clue => 
      clue.id === id ? { ...clue, status } : clue
    ));
  };

  const handleGenerateReport = () => {
    const autoContent = `智能研判报告

一、研判概况
研判主题：${initiateForm.subject || '电信网络诈骗团伙研判'}
研判时间：2026年2月10日
研判人员：张警官、李警官
关联案件：${initiateForm.cases.join('、') || '20260210-001、20260208-003'}

二、案情分析
经AI智能研判分析，发现嫌疑人张某某、李某、王某涉嫌组织电信网络诈骗犯罪团伙，作案手法专业，分工明确。

三、人员关系分析
1. 张某某（主犯）：负责组织策划，指使李某、王某实施诈骗
2. 李某（从犯）：负责资金转移，与张某某频繁联系
3. 王某（从犯）：提供银行卡账户，协助转移赃款

四、资金流向分析
发现可疑资金流向，涉案金额约50万元，资金通过多个账户层层转移，最终流向境外。

五、研判结论
1. 该团伙作案手法专业，涉案金额巨大
2. 建议对主犯张某某采取强制措施
3. 建议冻结涉案银行账户，追缴赃款

六、下一步工作建议
1. 加强对嫌疑人的监控
2. 继续追查资金流向
3. 查明团伙其他成员
4. 收集固定证据，依法提起公诉`;

    setReportContent(autoContent);
    setActiveTab('report');
  };

  const handleExportReport = (format: 'word' | 'pdf') => {
    alert(`正在导出${format.toUpperCase()}格式报告...`);
  };

  const handleSubmitReport = () => {
    alert('研判报告已提交，系统将自动归档并通知相关人员');
  };

  const toggleCaseSelection = (caseId: string) => {
    if (initiateForm.cases.includes(caseId)) {
      setInitiateForm({
        ...initiateForm,
        cases: initiateForm.cases.filter(id => id !== caseId),
      });
    } else {
      setInitiateForm({
        ...initiateForm,
        cases: [...initiateForm.cases, caseId],
      });
    }
  };

  return (
    <div className="p-4">
      {/* 标签页 */}
      <div className="bg-white rounded border border-[#E5E7EB]">
        <div className="border-b border-[#E5E7EB] px-4">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab('initiate')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'initiate'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              研判发起
            </button>
            <button
              onClick={() => setActiveTab('collaborate')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'collaborate'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              协同研判
            </button>
            <button
              onClick={() => setActiveTab('report')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'report'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              研判报告
            </button>
          </div>
        </div>

        <div className="p-4">
          {/* 研判发起页 */}
          {activeTab === 'initiate' && (
            <div className="max-w-4xl mx-auto">
              <div className="border border-[#E5E7EB] rounded-sm p-6">
                <h3 className="text-base font-bold text-[#1F2937] mb-6">发起智能研判</h3>
                
                <div className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      研判主题 <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="text"
                      value={initiateForm.subject}
                      onChange={(e) => setInitiateForm({ ...initiateForm, subject: e.target.value })}
                      placeholder="请输入研判主题，如：电信网络诈骗团伙研判"
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      研判案件选择 <span className="text-[#DC2626]">*</span>
                      <span className="text-xs text-[#6B7280] font-normal ml-2">（可多选，支持跨区域案件）</span>
                    </label>
                    <div className="border border-[#E5E7EB] rounded-sm p-4 max-h-[200px] overflow-y-auto">
                      {availableCases.map((caseItem) => (
                        <label key={caseItem.id} className="flex items-center gap-3 py-2 hover:bg-[#F9FAFB] px-2 rounded cursor-pointer">
                          <input
                            type="checkbox"
                            checked={initiateForm.cases.includes(caseItem.id)}
                            onChange={() => toggleCaseSelection(caseItem.id)}
                            className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                          />
                          <div className="flex-1">
                            <div className="text-sm font-bold text-[#1F2937]">{caseItem.id}</div>
                            <div className="text-xs text-[#6B7280]">{caseItem.name} - {caseItem.region}</div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      研判人员选择
                    </label>
                    <select
                      multiple
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                      size={4}
                    >
                      <option>张警官（刑侦一队）</option>
                      <option>李警官（刑侦二队）</option>
                      <option>王警官（经侦队）</option>
                      <option>赵警官（网安队）</option>
                    </select>
                    <div className="text-xs text-[#6B7280] mt-1">按住 Ctrl/Cmd 可多选</div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      初始线索上传
                    </label>
                    <div className="border-2 border-dashed border-[#E5E7EB] rounded-sm p-6 text-center hover:border-[#3B82F6] transition-colors cursor-pointer">
                      <Upload size={32} className="mx-auto mb-2 text-[#6B7280]" />
                      <div className="text-sm text-[#1F2937]">点击上传或拖拽文件至此</div>
                      <div className="text-xs text-[#6B7280] mt-1">支持文档、图片、视频等格式</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7EB]">
                    <button
                      onClick={handleInitiateAnalysis}
                      className="w-full px-4 py-3 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2 font-bold"
                    >
                      <Send size={16} />
                      发起研判
                    </button>
                    <div className="flex items-center justify-center gap-2 mt-3 text-xs text-[#3B82F6]">
                      <Target size={14} />
                      点击后AI自动启动研判模型，智能分析案件关联关系
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 协同研判页 */}
          {activeTab === 'collaborate' && (
            <div className="grid grid-cols-12 gap-4">
              {/* 左侧：案件信息 + 研判笔记 */}
              <div className="col-span-3 space-y-4">
                {/* 案件/线索基础信息 */}
                <div className="border border-[#E5E7EB] rounded-sm">
                  <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB]">
                    <h4 className="text-sm font-bold text-[#1F2937]">案件基础信息</h4>
                  </div>
                  <div className="p-3 space-y-2 max-h-[300px] overflow-y-auto">
                    <div className="border-b border-[#E5E7EB] pb-2">
                      <div className="text-xs text-[#6B7280]">案件编号</div>
                      <div className="text-sm font-bold text-[#3B82F6]">20260210-001</div>
                    </div>
                    <div className="border-b border-[#E5E7EB] pb-2">
                      <div className="text-xs text-[#6B7280]">案件类型</div>
                      <div className="text-sm text-[#1F2937]">电信网络诈骗</div>
                    </div>
                    <div className="border-b border-[#E5E7EB] pb-2">
                      <div className="text-xs text-[#6B7280]">涉案金额</div>
                      <div className="text-sm text-[#DC2626] font-bold">50万元</div>
                    </div>
                    <div className="border-b border-[#E5E7EB] pb-2">
                      <div className="text-xs text-[#6B7280]">嫌疑人数</div>
                      <div className="text-sm text-[#1F2937]">3人</div>
                    </div>
                    <div>
                      <div className="text-xs text-[#6B7280]">案发时间</div>
                      <div className="text-sm text-[#1F2937]">2026-02-10</div>
                    </div>
                  </div>
                </div>

                {/* 研判笔记 */}
                <div className="border border-[#E5E7EB] rounded-sm">
                  <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#1F2937]">研判笔记</h4>
                    <button
                      onClick={() => alert('笔记已保存')}
                      className="text-[#3B82F6] hover:text-[#2563EB] transition-colors"
                    >
                      <Save size={14} />
                    </button>
                  </div>
                  <div className="p-3">
                    <textarea
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="记录研判发现和思路..."
                      className="w-full h-[250px] px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>
                </div>
              </div>

              {/* 中间：AI研判图谱 */}
              <div className="col-span-6">
                <div className="border border-[#E5E7EB] rounded-sm">
                  <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
                    <h4 className="text-sm font-bold text-[#1F2937]">AI研判图谱</h4>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
                        className="p-1 bg-white border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] transition-colors"
                      >
                        <ZoomOut size={14} />
                      </button>
                      <span className="text-xs text-[#6B7280] w-12 text-center">{zoomLevel}%</span>
                      <button
                        onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}
                        className="p-1 bg-white border border-[#E5E7EB] rounded hover:bg-[#F9FAFB] transition-colors"
                      >
                        <ZoomIn size={14} />
                      </button>
                      <button
                        onClick={handleAddNode}
                        className="px-2 py-1 bg-[#3B82F6] text-white text-xs rounded hover:bg-[#2563EB] transition-colors flex items-center gap-1"
                      >
                        <Plus size={12} />
                        添加节点
                      </button>
                    </div>
                  </div>

                  {/* 图谱画布 */}
                  <div className="p-4 bg-[#F9FAFB] relative" style={{ height: '600px', overflow: 'auto' }}>
                    <svg
                      width="800"
                      height="500"
                      className="border border-[#E5E7EB] bg-white rounded"
                      style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top left' }}
                    >
                      {/* 绘制连线 */}
                      {graphEdges.map((edge, idx) => {
                        const fromNode = graphNodes.find(n => n.id === edge.from);
                        const toNode = graphNodes.find(n => n.id === edge.to);
                        if (!fromNode || !toNode) return null;

                        return (
                          <g key={idx}>
                            <line
                              x1={fromNode.x}
                              y1={fromNode.y}
                              x2={toNode.x}
                              y2={toNode.y}
                              stroke="#9CA3AF"
                              strokeWidth="2"
                              markerEnd="url(#arrowhead)"
                            />
                            <text
                              x={(fromNode.x + toNode.x) / 2}
                              y={(fromNode.y + toNode.y) / 2}
                              fill="#6B7280"
                              fontSize="12"
                              textAnchor="middle"
                            >
                              {edge.label}
                            </text>
                          </g>
                        );
                      })}

                      {/* 箭头定义 */}
                      <defs>
                        <marker
                          id="arrowhead"
                          markerWidth="10"
                          markerHeight="10"
                          refX="8"
                          refY="3"
                          orient="auto"
                        >
                          <polygon points="0 0, 10 3, 0 6" fill="#9CA3AF" />
                        </marker>
                      </defs>

                      {/* 绘制节点 */}
                      {graphNodes.map((node) => (
                        <g
                          key={node.id}
                          onClick={() => setShowNodeDetail(node)}
                          style={{ cursor: 'pointer' }}
                        >
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="30"
                            fill={getNodeColor(node.type)}
                            stroke="#fff"
                            strokeWidth="3"
                          />
                          <text
                            x={node.x}
                            y={node.y + 45}
                            fill="#1F2937"
                            fontSize="12"
                            fontWeight="bold"
                            textAnchor="middle"
                          >
                            {node.label}
                          </text>
                        </g>
                      ))}
                    </svg>

                    {/* 图例 */}
                    <div className="absolute bottom-6 right-6 bg-white border border-[#E5E7EB] rounded-sm p-3 shadow-lg">
                      <div className="text-xs font-bold text-[#1F2937] mb-2">图例</div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-[#3B82F6]"></div>
                          <span className="text-xs text-[#1F2937]">人员</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-[#10B981]"></div>
                          <span className="text-xs text-[#1F2937]">资金</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-[#F59E0B]"></div>
                          <span className="text-xs text-[#1F2937]">案件</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-[#EFF6FF] border-t border-[#3B82F6] text-xs text-[#1F2937] flex items-center gap-2">
                    <Move size={14} className="text-[#3B82F6]" />
                    支持拖拽、缩放，点击节点查看详情
                  </div>
                </div>
              </div>

              {/* 右侧：AI线索 + 人员画像 */}
              <div className="col-span-3 space-y-4">
                {/* AI推送线索 */}
                <div className="border border-[#E5E7EB] rounded-sm">
                  <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB]">
                    <h4 className="text-sm font-bold text-[#1F2937]">AI推送线索</h4>
                  </div>
                  <div className="p-3 space-y-2 max-h-[300px] overflow-y-auto">
                    {clues.map((clue) => (
                      <div key={clue.id} className="border border-[#E5E7EB] rounded-sm p-3 bg-white">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center gap-1">
                            <TrendingUp size={12} className="text-[#3B82F6]" />
                            <span className="text-xs text-[#6B7280]">{clue.source}</span>
                          </div>
                          <span className={`text-xs px-1.5 py-0.5 rounded font-bold ${
                            clue.confidence >= 90 ? 'bg-[#10B981] text-white' :
                            clue.confidence >= 70 ? 'bg-[#F59E0B] text-white' :
                            'bg-[#DC2626] text-white'
                          }`}>
                            {clue.confidence}%
                          </span>
                        </div>
                        <div className="text-xs text-[#1F2937] mb-2">{clue.content}</div>
                        <select
                          value={clue.status}
                          onChange={(e) => handleUpdateClueStatus(clue.id, e.target.value as ClueStatus)}
                          className="w-full px-2 py-1 border border-[#E5E7EB] rounded-sm text-xs focus:outline-none focus:border-[#3B82F6]"
                        >
                          <option value="pending">待核实</option>
                          <option value="valid">有效</option>
                          <option value="invalid">无效</option>
                        </select>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 涉案人员画像 */}
                <div className="border border-[#E5E7EB] rounded-sm">
                  <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB]">
                    <h4 className="text-sm font-bold text-[#1F2937]">涉案人员画像</h4>
                  </div>
                  <div className="p-3 space-y-3 max-h-[300px] overflow-y-auto">
                    {personProfiles.map((person) => (
                      <div key={person.id} className="border border-[#E5E7EB] rounded-sm p-3 bg-white">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <User size={14} className="text-[#3B82F6]" />
                            <span className="font-bold text-[#1F2937] text-sm">{person.name}</span>
                          </div>
                          <span className={`text-xs px-2 py-0.5 rounded font-bold ${
                            person.riskLevel === '高' ? 'bg-[#DC2626] text-white' :
                            person.riskLevel === '中' ? 'bg-[#F59E0B] text-white' :
                            'bg-[#10B981] text-white'
                          }`}>
                            {person.riskLevel}风险
                          </span>
                        </div>
                        
                        <div className="text-xs text-[#6B7280] mb-2">身份证：{person.idCard}</div>
                        
                        <div className="mb-2">
                          <div className="text-xs font-bold text-[#6B7280] mb-1">行为特征</div>
                          <div className="space-y-1">
                            {person.behavior.map((b, idx) => (
                              <div key={idx} className="text-xs text-[#1F2937] flex items-center gap-1">
                                <ChevronRight size={10} className="text-[#3B82F6]" />
                                {b}
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="text-xs font-bold text-[#6B7280] mb-1">关联案件</div>
                          <div className="flex flex-wrap gap-1">
                            {person.relatedCases.map((c, idx) => (
                              <span key={idx} className="text-xs px-2 py-0.5 bg-[#EFF6FF] text-[#3B82F6] rounded">
                                {c}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 生成报告按钮 */}
                <button
                  onClick={handleGenerateReport}
                  className="w-full px-4 py-2 bg-[#10B981] text-white text-sm rounded hover:bg-[#059669] transition-colors flex items-center justify-center gap-2 font-bold"
                >
                  <FileText size={16} />
                  生成研判报告
                </button>
              </div>
            </div>
          )}

          {/* 研判报告页 */}
          {activeTab === 'report' && (
            <div className="grid grid-cols-12 gap-4">
              {/* 左侧：报告编辑区 */}
              <div className="col-span-9">
                <div className="border border-[#E5E7EB] rounded-sm">
                  <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <h4 className="text-sm font-bold text-[#1F2937]">研判报告</h4>
                      <div className="flex items-center gap-2 text-xs text-[#10B981]">
                        <CheckCircle2 size={14} />
                        自动保存于 14:30
                      </div>
                    </div>
                    <button
                      onClick={() => alert('报告已保存')}
                      className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1 text-sm"
                    >
                      <Save size={14} />
                      保存
                    </button>
                  </div>
                  <div className="p-4">
                    <textarea
                      value={reportContent}
                      onChange={(e) => setReportContent(e.target.value)}
                      placeholder="AI正在生成报告内容，请稍候..."
                      className="w-full h-[600px] px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] font-mono"
                      style={{ fontFamily: 'Microsoft YaHei, monospace', lineHeight: '1.8' }}
                    />
                  </div>
                  <div className="p-3 bg-[#EFF6FF] border-t border-[#3B82F6] flex items-center justify-between">
                    <div className="text-xs text-[#1F2937] flex items-center gap-2">
                      <AlertTriangle size={14} className="text-[#3B82F6]" />
                      AI已自动生成报告内容，您可以手动编辑完善
                    </div>
                    <div className="text-xs text-[#6B7280]">支持版本回溯</div>
                  </div>
                </div>
              </div>

              {/* 右侧：报告目录 + 导出 */}
              <div className="col-span-3 space-y-4">
                {/* 报告目录 */}
                <div className="border border-[#E5E7EB] rounded-sm">
                  <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB]">
                    <h4 className="text-sm font-bold text-[#1F2937]">报告目录</h4>
                  </div>
                  <div className="p-3 space-y-1">
                    {[
                      '一、研判概况',
                      '二、案情分析',
                      '三、人员关系分析',
                      '四、资金流向分析',
                      '五、研判结论',
                      '六、下一步工作建议',
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        className="w-full text-left px-2 py-1 text-xs text-[#1F2937] hover:bg-[#F9FAFB] rounded transition-colors"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 导出按钮 */}
                <div className="border border-[#E5E7EB] rounded-sm p-3">
                  <h4 className="text-sm font-bold text-[#1F2937] mb-3">导出报告</h4>
                  <div className="space-y-2">
                    <button
                      onClick={() => handleExportReport('word')}
                      className="w-full px-3 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2"
                    >
                      <Download size={14} />
                      导出Word
                    </button>
                    <button
                      onClick={() => handleExportReport('pdf')}
                      className="w-full px-3 py-2 bg-[#DC2626] text-white text-sm rounded hover:bg-[#B91C1C] transition-colors flex items-center justify-center gap-2"
                    >
                      <Download size={14} />
                      导出PDF
                    </button>
                  </div>
                </div>

                {/* 提交按钮 */}
                <button
                  onClick={handleSubmitReport}
                  className="w-full px-4 py-3 bg-[#10B981] text-white text-sm rounded hover:bg-[#059669] transition-colors flex items-center justify-center gap-2 font-bold"
                >
                  <Send size={16} />
                  提交研判结果
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 节点详情弹窗 */}
      {showNodeDetail && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[500px]">
            <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1F2937]">节点详情</h3>
              <button
                onClick={() => setShowNodeDetail(null)}
                className="text-[#6B7280] hover:text-[#1F2937] transition-colors"
              >
                <XCircle size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: getNodeColor(showNodeDetail.type) }}
                >
                  {(() => {
                    const Icon = getNodeIcon(showNodeDetail.type);
                    return <Icon size={24} className="text-white" />;
                  })()}
                </div>
                <div>
                  <div className="font-bold text-[#1F2937]">{showNodeDetail.label}</div>
                  <div className="text-xs text-[#6B7280]">
                    {showNodeDetail.type === 'person' && '人员节点'}
                    {showNodeDetail.type === 'money' && '资金节点'}
                    {showNodeDetail.type === 'case' && '案件节点'}
                  </div>
                </div>
              </div>

              {showNodeDetail.detail && (
                <div className="border border-[#E5E7EB] rounded-sm p-3 bg-[#F9FAFB] mb-4">
                  <div className="text-sm text-[#1F2937]">{showNodeDetail.detail}</div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => alert('编辑节点')}
                  className="flex-1 px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2"
                >
                  <Edit size={14} />
                  编辑
                </button>
                <button
                  onClick={() => {
                    handleDeleteNode(showNodeDetail.id);
                  }}
                  className="flex-1 px-4 py-2 bg-[#DC2626] text-white text-sm rounded hover:bg-[#B91C1C] transition-colors flex items-center justify-center gap-2"
                >
                  <Trash2 size={14} />
                  删除
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
