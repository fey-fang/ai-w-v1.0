import { useState } from 'react';
import { 
  Plus,
  Save,
  Send,
  CheckCircle2,
  Mic,
  MicOff,
  Pause,
  Play,
  Trash2,
  AlertTriangle,
  Eye,
  Edit,
  Download,
  Archive,
  Search,
  FileText,
  User,
  MapPin,
  Clock,
  Wrench,
  X,
  ChevronRight
} from 'lucide-react';

type TabType = 'create' | 'manage';
type RecordStatus = 'draft' | 'review' | 'pending' | 'archived';
type RecordingStatus = 'idle' | 'recording' | 'paused';

interface Element {
  id: number;
  type: 'suspect' | 'victim' | 'time' | 'location' | 'method';
  content: string;
  confidence: number;
}

interface Record {
  id: number;
  name: string;
  caseNumber: string;
  createTime: string;
  status: RecordStatus;
  content: string;
  elements: Element[];
}

interface ErrorWord {
  word: string;
  suggestion: string;
  position: number;
}

export function SmartRecord() {
  const [activeTab, setActiveTab] = useState<TabType>('create');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [recordContent, setRecordContent] = useState('');
  const [recordingStatus, setRecordingStatus] = useState<RecordingStatus>('idle');
  const [showSubmitConfirm, setShowSubmitConfirm] = useState(false);
  const [isDialectMode, setIsDialectMode] = useState(false);
  const [currentRecordId, setCurrentRecordId] = useState<number | null>(null);
  
  // 搜索和筛选
  const [caseFilter, setCaseFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // 智能要素提取
  const [elements, setElements] = useState<Element[]>([
    { id: 1, type: 'suspect', content: '张某某', confidence: 95 },
    { id: 2, type: 'victim', content: '李某', confidence: 92 },
    { id: 3, type: 'time', content: '2026年2月10日14时30分', confidence: 98 },
    { id: 4, type: 'location', content: '南京市玄武区中山路168号', confidence: 90 },
    { id: 5, type: 'method', content: '通过电话冒充公安机关工作人员实施诈骗', confidence: 88 },
  ]);

  const [editingElementId, setEditingElementId] = useState<number | null>(null);
  const [editingContent, setEditingContent] = useState('');

  // 错别字检测
  const errorWords: ErrorWord[] = [
    { word: '账户', suggestion: '账户', position: 150 },
    { word: '转帐', suggestion: '转账', position: 180 },
  ];

  // 笔录模板
  const templates = [
    { id: 'jiecj', name: '接处警笔录' },
    { id: 'xunwen', name: '讯问笔录' },
    { id: 'xinwen', name: '询问笔录' },
    { id: 'kanchaxc', name: '勘查现场笔录' },
    { id: 'bianren', name: '辨认笔录' },
  ];

  // 笔录列表
  const records: Record[] = [
    {
      id: 1,
      name: '张某某诈骗案讯问笔录',
      caseNumber: '20260210-001',
      createTime: '2026-02-10 14:30',
      status: 'review',
      content: '讯问时间：2026年2月10日14时30分至15时20分...',
      elements: elements,
    },
    {
      id: 2,
      name: '李某电信诈骗案询问笔录',
      caseNumber: '20260210-001',
      createTime: '2026-02-10 11:00',
      status: 'pending',
      content: '询问时间：2026年2月10日11时00分至12时00分...',
      elements: [],
    },
    {
      id: 3,
      name: '现场勘查笔录_中山路168号',
      caseNumber: '20260208-003',
      createTime: '2026-02-08 16:30',
      status: 'archived',
      content: '勘查时间：2026年2月8日16时30分至18时00分...',
      elements: [],
    },
  ];

  const filteredRecords = records.filter(record => {
    const matchSearch = record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       record.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCase = !caseFilter || record.caseNumber === caseFilter;
    const matchStatus = statusFilter === 'all' || record.status === statusFilter;
    return matchSearch && matchCase && matchStatus;
  });

  const getStatusBadge = (status: RecordStatus) => {
    const styles = {
      draft: 'bg-[#E5E7EB] text-[#6B7280]',
      review: 'bg-[#F59E0B] text-white',
      pending: 'bg-[#3B82F6] text-white',
      archived: 'bg-[#10B981] text-white',
    };
    const labels = {
      draft: '草稿',
      review: '待校对',
      pending: '待提交',
      archived: '已归档',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-bold ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const getElementIcon = (type: Element['type']) => {
    const icons = {
      suspect: User,
      victim: User,
      time: Clock,
      location: MapPin,
      method: Wrench,
    };
    return icons[type];
  };

  const getElementLabel = (type: Element['type']) => {
    const labels = {
      suspect: '嫌疑人',
      victim: '受害人',
      time: '时间',
      location: '地点',
      method: '手段',
    };
    return labels[type];
  };

  const handleStartRecording = () => {
    setRecordingStatus('recording');
    alert('开始语音转写...\n支持普通话和方言识别');
  };

  const handlePauseRecording = () => {
    setRecordingStatus('paused');
  };

  const handleResumeRecording = () => {
    setRecordingStatus('recording');
  };

  const handleStopRecording = () => {
    setRecordingStatus('idle');
    // 模拟转写结果
    const transcribedText = '\n【语音转写】讯问人：请说明你的基本情况。\n被讯问人：我叫张某某，身份证号320123199001011234...\n';
    setRecordContent(recordContent + transcribedText);
  };

  const handleSave = () => {
    alert('笔录已保存为草稿');
  };

  const handleProofread = () => {
    alert('正在进行智能校对...\n检测到2处可能的错误，已在编辑区标红显示');
  };

  const handleSubmit = () => {
    setShowSubmitConfirm(true);
  };

  const handleConfirmSubmit = () => {
    alert('笔录已提交审核，系统将自动提取案件要素并同步到案件档案');
    setShowSubmitConfirm(false);
    setActiveTab('manage');
  };

  const handleNewRecord = () => {
    setRecordContent('');
    setSelectedTemplate('');
    setElements([]);
    setCurrentRecordId(null);
  };

  const handleTemplateChange = (templateId: string) => {
    setSelectedTemplate(templateId);
    const template = templates.find(t => t.id === templateId);
    if (template) {
      // 加载模板内容
      let templateContent = '';
      if (templateId === 'xunwen') {
        templateContent = `讯问笔录

讯问时间：____年__月__日 __时__分至__时__分
讯问地点：
被讯问人姓名：
性别：        出生日期：
身份证号：
户籍地址：
现住地址：

问：【基本信息确认】
答：

问：【犯罪事实询问】
答：

（以下省略）

被讯问人签名：
讯问人签名：
记录人签名：`;
      }
      setRecordContent(templateContent);
    }
  };

  const handleEditElement = (element: Element) => {
    setEditingElementId(element.id);
    setEditingContent(element.content);
  };

  const handleSaveElement = () => {
    if (editingElementId) {
      setElements(elements.map(el => 
        el.id === editingElementId ? { ...el, content: editingContent } : el
      ));
      setEditingElementId(null);
      setEditingContent('');
    }
  };

  const handleDeleteElement = (id: number) => {
    setElements(elements.filter(el => el.id !== id));
  };

  const handleAddElement = () => {
    const newElement: Element = {
      id: Date.now(),
      type: 'suspect',
      content: '新增要素',
      confidence: 0,
    };
    setElements([...elements, newElement]);
    setEditingElementId(newElement.id);
    setEditingContent(newElement.content);
  };

  const handleViewRecord = (record: Record) => {
    setCurrentRecordId(record.id);
    setRecordContent(record.content);
    setElements(record.elements);
    setSelectedTemplate('xunwen');
    setActiveTab('create');
  };

  const handleEditRecord = (record: Record) => {
    if (record.status === 'archived') {
      alert('已归档的笔录不可编辑');
      return;
    }
    handleViewRecord(record);
  };

  const handleDeleteRecord = (id: number) => {
    if (confirm('确定要删除该笔录吗？')) {
      alert('笔录已删除');
    }
  };

  const handleArchiveRecord = (id: number) => {
    alert('笔录已归档');
  };

  const handleExportRecord = (record: Record) => {
    alert(`导出笔录：${record.name}`);
  };

  return (
    <div className="p-4">
      {/* 标签页 */}
      <div className="bg-white rounded border border-[#E5E7EB]">
        <div className="border-b border-[#E5E7EB] px-4">
          <div className="flex gap-6">
            <button
              onClick={() => setActiveTab('create')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'create'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              笔录制作
            </button>
            <button
              onClick={() => setActiveTab('manage')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'manage'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              笔录管理
            </button>
          </div>
        </div>

        <div className="p-4">
          {/* 笔录制作页 */}
          {activeTab === 'create' && (
            <div>
              {/* 顶部操作栏 */}
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#E5E7EB]">
                <button
                  onClick={handleNewRecord}
                  className="px-4 py-2 bg-[#10B981] text-white text-sm rounded hover:bg-[#059669] transition-colors flex items-center gap-2 font-bold"
                >
                  <Plus size={16} />
                  新建笔录
                </button>
                <button
                  onClick={handleSave}
                  className="px-4 py-2 bg-[#E5E7EB] text-[#1F2937] text-sm rounded hover:bg-[#D1D5DB] transition-colors flex items-center gap-2 font-bold"
                >
                  <Save size={16} />
                  保存
                </button>
                <button
                  onClick={handleSubmit}
                  className="px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center gap-2 font-bold"
                >
                  <Send size={16} />
                  提交
                </button>
                <button
                  onClick={handleProofread}
                  className="px-4 py-2 bg-[#F59E0B] text-white text-sm rounded hover:bg-[#D97706] transition-colors flex items-center gap-2 font-bold"
                >
                  <CheckCircle2 size={16} />
                  校对
                </button>

                <div className="flex-1"></div>

                {/* 语音转写控制 */}
                <div className="flex items-center gap-2 border-l border-[#E5E7EB] pl-3">
                  {recordingStatus === 'idle' && (
                    <button
                      onClick={handleStartRecording}
                      className="px-4 py-2 bg-[#DC2626] text-white text-sm rounded hover:bg-[#B91C1C] transition-colors flex items-center gap-2 font-bold"
                    >
                      <Mic size={16} />
                      语音转写
                    </button>
                  )}
                  {recordingStatus === 'recording' && (
                    <>
                      <div className="flex items-center gap-2 px-3 py-2 bg-[#FEF2F2] border border-[#DC2626] rounded">
                        <div className="w-2 h-2 bg-[#DC2626] rounded-full animate-pulse"></div>
                        <span className="text-xs text-[#DC2626] font-bold">录音中...</span>
                      </div>
                      <button
                        onClick={handlePauseRecording}
                        className="p-2 bg-[#F59E0B] text-white rounded hover:bg-[#D97706] transition-colors"
                      >
                        <Pause size={16} />
                      </button>
                      <button
                        onClick={handleStopRecording}
                        className="p-2 bg-[#DC2626] text-white rounded hover:bg-[#B91C1C] transition-colors"
                      >
                        <MicOff size={16} />
                      </button>
                    </>
                  )}
                  {recordingStatus === 'paused' && (
                    <>
                      <div className="flex items-center gap-2 px-3 py-2 bg-[#FFFBEB] border border-[#F59E0B] rounded">
                        <span className="text-xs text-[#F59E0B] font-bold">已暂停</span>
                      </div>
                      <button
                        onClick={handleResumeRecording}
                        className="p-2 bg-[#10B981] text-white rounded hover:bg-[#059669] transition-colors"
                      >
                        <Play size={16} />
                      </button>
                      <button
                        onClick={handleStopRecording}
                        className="p-2 bg-[#DC2626] text-white rounded hover:bg-[#B91C1C] transition-colors"
                      >
                        <MicOff size={16} />
                      </button>
                    </>
                  )}
                </div>

                {/* 方言模式开关 */}
                <label className="flex items-center gap-2 cursor-pointer border-l border-[#E5E7EB] pl-3">
                  <input
                    type="checkbox"
                    checked={isDialectMode}
                    onChange={(e) => setIsDialectMode(e.target.checked)}
                    className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                  />
                  <span className="text-xs text-[#1F2937]">方言适配</span>
                </label>
              </div>

              {/* 主内容区 */}
              <div className="grid grid-cols-12 gap-4">
                {/* 左侧：模板选择 */}
                <div className="col-span-2">
                  <div className="border border-[#E5E7EB] rounded-sm p-3">
                    <h4 className="text-sm font-bold text-[#1F2937] mb-3">笔录模板</h4>
                    <div className="space-y-1">
                      {templates.map((template) => (
                        <button
                          key={template.id}
                          onClick={() => handleTemplateChange(template.id)}
                          className={`w-full text-left px-3 py-2 rounded-sm text-sm transition-colors ${
                            selectedTemplate === template.id
                              ? 'bg-[#3B82F6] text-white font-bold'
                              : 'text-[#1F2937] hover:bg-[#F9FAFB]'
                          }`}
                        >
                          {template.name}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 中间：笔录编辑区 */}
                <div className="col-span-7">
                  <div className="border border-[#E5E7EB] rounded-sm">
                    <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#1F2937]">笔录编辑区</h4>
                      {recordingStatus !== 'idle' && (
                        <div className="flex items-center gap-2">
                          <Mic size={14} className="text-[#DC2626] animate-pulse" />
                          <span className="text-xs text-[#DC2626]">语音转写实时同步中</span>
                        </div>
                      )}
                    </div>
                    <div className="p-4">
                      <textarea
                        value={recordContent}
                        onChange={(e) => setRecordContent(e.target.value)}
                        placeholder="请选择笔录模板或开始语音转写..."
                        className="w-full h-[500px] px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6] font-mono"
                        style={{ fontFamily: 'Microsoft YaHei, monospace' }}
                      />

                      {/* 错别字提示 */}
                      {errorWords.length > 0 && (
                        <div className="mt-3 border border-[#F59E0B] rounded-sm p-3 bg-[#FFFBEB]">
                          <div className="flex items-center gap-2 mb-2">
                            <AlertTriangle size={14} className="text-[#F59E0B]" />
                            <span className="text-xs font-bold text-[#F59E0B]">检测到可能的错误</span>
                          </div>
                          <div className="space-y-1">
                            {errorWords.map((error, idx) => (
                              <div key={idx} className="text-xs text-[#1F2937] flex items-center gap-2">
                                <span className="text-[#DC2626] font-bold">"{error.word}"</span>
                                <ChevronRight size={12} className="text-[#6B7280]" />
                                <span className="text-[#10B981] font-bold">"{error.suggestion}"</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* 右侧：智能要素提取 */}
                <div className="col-span-3">
                  <div className="border border-[#E5E7EB] rounded-sm">
                    <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#1F2937]">智能要素提取</h4>
                      <button
                        onClick={handleAddElement}
                        className="text-[#3B82F6] hover:text-[#2563EB] transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <div className="p-3 space-y-2 max-h-[550px] overflow-y-auto">
                      {elements.map((element) => {
                        const Icon = getElementIcon(element.type);
                        const isEditing = editingElementId === element.id;

                        return (
                          <div key={element.id} className="border border-[#E5E7EB] rounded-sm p-3 bg-[#F9FAFB]">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <Icon size={14} className="text-[#3B82F6]" />
                                <span className="text-xs font-bold text-[#1F2937]">
                                  {getElementLabel(element.type)}
                                </span>
                              </div>
                              <div className="flex items-center gap-1">
                                {element.confidence > 0 && (
                                  <span className={`text-xs px-1.5 py-0.5 rounded ${
                                    element.confidence >= 90 ? 'bg-[#10B981] text-white' :
                                    element.confidence >= 70 ? 'bg-[#F59E0B] text-white' :
                                    'bg-[#DC2626] text-white'
                                  }`}>
                                    {element.confidence}%
                                  </span>
                                )}
                                <button
                                  onClick={() => handleEditElement(element)}
                                  className="text-[#3B82F6] hover:text-[#2563EB] transition-colors"
                                >
                                  <Edit size={12} />
                                </button>
                                <button
                                  onClick={() => handleDeleteElement(element.id)}
                                  className="text-[#DC2626] hover:text-[#B91C1C] transition-colors"
                                >
                                  <Trash2 size={12} />
                                </button>
                              </div>
                            </div>

                            {isEditing ? (
                              <div className="space-y-2">
                                <textarea
                                  value={editingContent}
                                  onChange={(e) => setEditingContent(e.target.value)}
                                  className="w-full px-2 py-1 border border-[#3B82F6] rounded-sm text-xs focus:outline-none"
                                  rows={2}
                                />
                                <div className="flex gap-2">
                                  <button
                                    onClick={handleSaveElement}
                                    className="flex-1 px-2 py-1 bg-[#3B82F6] text-white text-xs rounded hover:bg-[#2563EB] transition-colors"
                                  >
                                    保存
                                  </button>
                                  <button
                                    onClick={() => setEditingElementId(null)}
                                    className="flex-1 px-2 py-1 bg-[#E5E7EB] text-[#1F2937] text-xs rounded hover:bg-[#D1D5DB] transition-colors"
                                  >
                                    取消
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <div className="text-xs text-[#1F2937] bg-white p-2 rounded">
                                {element.content}
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {elements.length === 0 && (
                        <div className="text-center py-8 text-[#6B7280]">
                          <FileText size={32} className="mx-auto mb-2 opacity-50" />
                          <div className="text-xs">暂无提取要素</div>
                          <div className="text-xs">开始录入笔录内容自动提取</div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 笔录管理页 */}
          {activeTab === 'manage' && (
            <div>
              {/* 顶部筛选栏 */}
              <div className="bg-[#F9FAFB] rounded p-4 mb-4 border border-[#E5E7EB]">
                <div className="flex items-center gap-4">
                  <input
                    type="text"
                    placeholder="输入案件编号..."
                    value={caseFilter}
                    onChange={(e) => setCaseFilter(e.target.value)}
                    className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                  />

                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                  >
                    <option value="all">全部状态</option>
                    <option value="draft">草稿</option>
                    <option value="review">待校对</option>
                    <option value="pending">待提交</option>
                    <option value="archived">已归档</option>
                  </select>

                  <div className="flex-1 relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
                    <input
                      type="text"
                      placeholder="搜索笔录名称或内容..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] bg-white focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>
                </div>
              </div>

              {/* 提示信息 */}
              <div className="mb-4 border border-[#3B82F6] rounded-sm p-3 bg-[#EFF6FF]">
                <div className="flex items-start gap-2">
                  <AlertTriangle size={16} className="text-[#3B82F6] mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-[#1F2937]">
                    <span className="font-bold">提示：</span>笔录提交后将自动提取案件要素并同步到案件档案，已归档笔录不可编辑
                  </div>
                </div>
              </div>

              {/* 笔录列表 */}
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">笔录名称</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">案件编号</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">制作时间</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">状态</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRecords.map((record) => (
                      <tr 
                        key={record.id} 
                        className={`border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors ${
                          record.status === 'archived' ? 'opacity-60' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <FileText size={16} className="text-[#3B82F6]" />
                            <span className="font-bold text-[#1F2937]">{record.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#3B82F6] font-bold">{record.caseNumber}</td>
                        <td className="py-3 px-4 text-[#6B7280]">{record.createTime}</td>
                        <td className="py-3 px-4">{getStatusBadge(record.status)}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleViewRecord(record)}
                              className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1"
                            >
                              <Eye size={14} />
                              查看
                            </button>
                            {record.status !== 'archived' && (
                              <button
                                onClick={() => handleEditRecord(record)}
                                className="text-[#10B981] hover:text-[#059669] transition-colors flex items-center gap-1"
                              >
                                <Edit size={14} />
                                编辑
                              </button>
                            )}
                            <button
                              onClick={() => handleExportRecord(record)}
                              className="text-[#F59E0B] hover:text-[#D97706] transition-colors flex items-center gap-1"
                            >
                              <Download size={14} />
                              导出
                            </button>
                            {record.status !== 'archived' && (
                              <>
                                <button
                                  onClick={() => handleArchiveRecord(record.id)}
                                  className="text-[#6B7280] hover:text-[#1F2937] transition-colors flex items-center gap-1"
                                >
                                  <Archive size={14} />
                                  归档
                                </button>
                                <button
                                  onClick={() => handleDeleteRecord(record.id)}
                                  className="text-[#DC2626] hover:text-[#B91C1C] transition-colors flex items-center gap-1"
                                >
                                  <Trash2 size={14} />
                                  删除
                                </button>
                              </>
                            )}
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

      {/* 提交确认弹窗 */}
      {showSubmitConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[500px]">
            <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1F2937]">确认提交笔录</h3>
              <button
                onClick={() => setShowSubmitConfirm(false)}
                className="text-[#6B7280] hover:text-[#1F2937] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-4 border border-[#F59E0B] rounded-sm p-4 bg-[#FFFBEB]">
                <div className="flex items-start gap-3">
                  <AlertTriangle size={20} className="text-[#F59E0B] mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm font-bold text-[#1F2937] mb-2">请注意：</div>
                    <ul className="text-xs text-[#1F2937] space-y-1 list-disc list-inside">
                      <li>提交后笔录将进入审核流程，无法再次编辑</li>
                      <li>系统将自动提取案件要素并同步到案件档案</li>
                      <li>请保笔录内容准确无误</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="border border-[#E5E7EB] rounded-sm p-4 bg-[#F9FAFB] mb-4">
                <div className="text-xs text-[#6B7280] mb-2">已提取要素：</div>
                <div className="flex flex-wrap gap-2">
                  {elements.map((el) => (
                    <span key={el.id} className="px-2 py-1 bg-[#3B82F6] text-white text-xs rounded">
                      {getElementLabel(el.type)}: {el.content}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleConfirmSubmit}
                  className="flex-1 px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors font-bold"
                >
                  确认提交
                </button>
                <button
                  onClick={() => setShowSubmitConfirm(false)}
                  className="flex-1 px-4 py-2 bg-[#E5E7EB] text-[#1F2937] text-sm rounded hover:bg-[#D1D5DB] transition-colors font-bold"
                >
                  返回修改
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}