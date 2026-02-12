import { useState } from 'react';
import { 
  Search, 
  Eye,
  UserPlus,
  FileSearch,
  AlertTriangle,
  Clock,
  User,
  MapPin,
  DollarSign,
  Upload,
  Send,
  X,
  ChevronRight,
  Link as LinkIcon,
  Calendar,
  FileText
} from 'lucide-react';

type TabType = 'list' | 'assign' | 'verify';
type ClueLevel = 'normal' | 'important' | 'urgent';
type ClueStatus = 'pending' | 'assigned' | 'verifying' | 'completed' | 'invalid';

interface Clue {
  id: number;
  title: string;
  type: string;
  level: ClueLevel;
  relatedCase: string;
  submitTime: string;
  status: ClueStatus;
  source: string;
  content: string;
  aiRelatedPersons?: string[];
  aiRelatedData?: string[];
}

interface AIRelatedData {
  type: string;
  items: Array<{
    id: number;
    description: string;
    time?: string;
    location?: string;
    amount?: string;
  }>;
}

export function ClueDisposal() {
  const [activeTab, setActiveTab] = useState<TabType>('list');
  const [typeFilter, setTypeFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedClue, setSelectedClue] = useState<Clue | null>(null);
  const itemsPerPage = 10;

  // 分配表单
  const [assignForm, setAssignForm] = useState({
    officer: '',
    deadline: '',
    comment: '',
  });

  // 核查表单
  const [verifyForm, setVerifyForm] = useState({
    result: '',
    process: '',
    attachments: [] as File[],
  });

  // 线索数据
  const clues: Clue[] = [
    { 
      id: 1, 
      title: '可疑资金流水异常', 
      type: 'AI研判推送', 
      level: 'urgent', 
      relatedCase: '20260210-001', 
      submitTime: '2026-02-10 14:30',
      status: 'pending',
      source: 'AI智能研判系统',
      content: '监测到涉案账户存在大额异常转账，转账金额50万元，转账时间集中在凌晨时段，疑似洗钱行为。',
      aiRelatedPersons: ['张某某（主要涉案人员）', '李某（关联人员）', '王某（资金流向对象）'],
      aiRelatedData: ['银行交易记录', '通信记录', '车辆轨迹'],
    },
    { 
      id: 2, 
      title: '群众举报涉嫌电信诈骗', 
      type: '群众举报', 
      level: 'important', 
      relatedCase: '未关联', 
      submitTime: '2026-02-10 12:15',
      status: 'assigned',
      source: '110报警平台',
      content: '群众王女士报警称接到冒充公安机关的诈骗电话，对方要求其转账验证身份。',
      aiRelatedPersons: ['嫌疑号码主人：未知'],
      aiRelatedData: ['通话记录'],
    },
    { 
      id: 3, 
      title: 'AI研判发现涉毒人员异常行为', 
      type: 'AI研判推送', 
      level: 'urgent', 
      relatedCase: '20260208-003', 
      submitTime: '2026-02-10 10:20',
      status: 'verifying',
      source: 'AI智能研判系统',
      content: '系统监测到已登记涉毒人员在特定区域频繁出入，行为模式异常，疑似重新参与毒品交易。',
      aiRelatedPersons: ['赵某某（涉毒前科人员）', '孙某（共同出现人员）'],
      aiRelatedData: ['视频监控轨迹', '通信记录', '住宿登记信息'],
    },
    { 
      id: 4, 
      title: '线上赌博平台线索', 
      type: '群众举报', 
      level: 'normal', 
      relatedCase: '未关联', 
      submitTime: '2026-02-09 16:45',
      status: 'completed',
      source: '网络举报平台',
      content: '群众举报某微信群存在线上赌博行为，涉案金额较大。',
      aiRelatedPersons: [],
      aiRelatedData: [],
    },
    { 
      id: 5, 
      title: 'AI预警：盗窃案件关联分析', 
      type: 'AI研判推送', 
      level: 'important', 
      relatedCase: '20260205-012', 
      submitTime: '2026-02-09 09:30',
      status: 'assigned',
      source: 'AI智能研判系统',
      content: '系统通过案件特征分析，发现近期5起入室盗窃案件具有高度相似性，疑似同一团伙作案。',
      aiRelatedPersons: ['周某某（惯犯）', '吴某（前科人员）'],
      aiRelatedData: ['案发地点分布', '作案手法对比', '视频监控'],
    },
  ];

  // AI关联数据详情
  const aiRelatedDataDetail: AIRelatedData[] = [
    {
      type: '涉案人员轨迹',
      items: [
        { id: 1, description: '出现在中山路168号', time: '2026-02-10 02:15', location: '中山路168号' },
        { id: 2, description: '出现在建设银行ATM', time: '2026-02-10 02:45', location: '人民路88号' },
        { id: 3, description: '出现在火车站', time: '2026-02-10 03:20', location: '火车站广场' },
      ],
    },
    {
      type: '交易流水',
      items: [
        { id: 1, description: '转账至账户尾号8888', time: '2026-02-10 02:30', amount: '¥150,000' },
        { id: 2, description: '转账至账户尾号6666', time: '2026-02-10 02:35', amount: '¥200,000' },
        { id: 3, description: '转账至账户尾号9999', time: '2026-02-10 02:40', amount: '¥150,000' },
      ],
    },
  ];

  // 筛选和搜索
  const filteredClues = clues.filter(clue => {
    const matchSearch = clue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       clue.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchType = typeFilter === 'all' || clue.type === typeFilter;
    const matchLevel = levelFilter === 'all' || clue.level === levelFilter;
    const matchStatus = statusFilter === 'all' || clue.status === statusFilter;
    return matchSearch && matchType && matchLevel && matchStatus;
  });

  // 紧急线索置顶排序
  const sortedClues = [...filteredClues].sort((a, b) => {
    if (a.level === 'urgent' && b.level !== 'urgent') return -1;
    if (a.level !== 'urgent' && b.level === 'urgent') return 1;
    return 0;
  });

  // 分页
  const totalPages = Math.ceil(sortedClues.length / itemsPerPage);
  const paginatedClues = sortedClues.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getLevelBadge = (level: ClueLevel) => {
    const styles = {
      normal: 'bg-[#E5E7EB] text-[#6B7280]',
      important: 'bg-[#F59E0B] text-white',
      urgent: 'bg-[#DC2626] text-white',
    };
    const labels = {
      normal: '一般',
      important: '重要',
      urgent: '紧急',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-bold ${styles[level]}`}>
        {labels[level]}
      </span>
    );
  };

  const getStatusBadge = (status: ClueStatus) => {
    const styles = {
      pending: 'bg-[#F59E0B] text-white',
      assigned: 'bg-[#3B82F6] text-white',
      verifying: 'bg-[#10B981] text-white',
      completed: 'bg-[#6B7280] text-white',
      invalid: 'bg-[#DC2626] text-white',
    };
    const labels = {
      pending: '待分配',
      assigned: '已分配',
      verifying: '核查中',
      completed: '已办结',
      invalid: '无效线索',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-bold ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const handleAssignClue = (clue: Clue) => {
    setSelectedClue(clue);
    setActiveTab('assign');
    setAssignForm({ officer: '', deadline: '', comment: '' });
  };

  const handleVerifyClue = (clue: Clue) => {
    setSelectedClue(clue);
    setActiveTab('verify');
    setVerifyForm({ result: '', process: '', attachments: [] });
  };

  const handleViewDetail = (clue: Clue) => {
    setSelectedClue(clue);
    alert(`查看线索详情：${clue.title}`);
  };

  const handleConfirmAssign = () => {
    if (!assignForm.officer || !assignForm.deadline) {
      alert('请填写完整分配信息');
      return;
    }
    alert(`线索已分配给 ${assignForm.officer}，系统将自动推送提醒`);
    setActiveTab('list');
  };

  const handleSubmitVerify = () => {
    if (!verifyForm.result || !verifyForm.process) {
      alert('请填写完整核查信息');
      return;
    }
    alert('核查结果已提交');
    setActiveTab('list');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      setVerifyForm({ ...verifyForm, attachments: [...verifyForm.attachments, ...files] });
    }
  };

  const handleRemoveFile = (index: number) => {
    setVerifyForm({
      ...verifyForm,
      attachments: verifyForm.attachments.filter((_, i) => i !== index),
    });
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
            <option value="AI研判推送">AI研判推送</option>
            <option value="群众举报">群众举报</option>
          </select>

          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          >
            <option value="all">全部分级</option>
            <option value="urgent">紧急</option>
            <option value="important">重要</option>
            <option value="normal">一般</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          >
            <option value="all">全部状态</option>
            <option value="pending">待分配</option>
            <option value="assigned">已分配</option>
            <option value="verifying">核查中</option>
            <option value="completed">已办结</option>
            <option value="invalid">无效线索</option>
          </select>

          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="text"
              placeholder="搜索线索标题或内容..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
            />
          </div>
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
              线索列表
            </button>
            <button
              onClick={() => setActiveTab('assign')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'assign'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              线索分配
            </button>
            <button
              onClick={() => setActiveTab('verify')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'verify'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              线索核查
            </button>
          </div>
        </div>

        <div className="p-4">
          {/* 线索列表页 */}
          {activeTab === 'list' && (
            <div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB]">
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">线索标题</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">线索类型</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">分级</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">关联案件</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">提交时间</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">处置状态</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedClues.map((clue) => (
                      <tr
                        key={clue.id}
                        className={`border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors ${
                          clue.level === 'urgent' ? 'bg-[#FEF2F2]' : ''
                        }`}
                      >
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            {clue.level === 'urgent' && <AlertTriangle size={16} className="text-[#DC2626]" />}
                            <span className={`font-bold ${clue.level === 'urgent' ? 'text-[#DC2626]' : 'text-[#1F2937]'}`}>
                              {clue.title}
                            </span>
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className={`text-sm ${clue.type === 'AI研判推送' ? 'text-[#3B82F6] font-bold' : 'text-[#1F2937]'}`}>
                            {clue.type}
                          </span>
                        </td>
                        <td className="py-3 px-4">{getLevelBadge(clue.level)}</td>
                        <td className="py-3 px-4 text-[#1F2937]">{clue.relatedCase}</td>
                        <td className="py-3 px-4 text-[#6B7280]">{clue.submitTime}</td>
                        <td className="py-3 px-4">{getStatusBadge(clue.status)}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => handleAssignClue(clue)}
                              className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1"
                            >
                              <UserPlus size={14} />
                              分配
                            </button>
                            <button
                              onClick={() => handleVerifyClue(clue)}
                              className="text-[#10B981] hover:text-[#059669] transition-colors flex items-center gap-1"
                            >
                              <FileSearch size={14} />
                              核查
                            </button>
                            <button
                              onClick={() => handleViewDetail(clue)}
                              className="text-[#6B7280] hover:text-[#1F2937] transition-colors flex items-center gap-1"
                            >
                              <Eye size={14} />
                              查看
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
                    共 {sortedClues.length} 条线索，当前第 {currentPage}/{totalPages} 页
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

          {/* 线索分配页 */}
          {activeTab === 'assign' && (
            <div>
              {selectedClue ? (
                <div className="grid grid-cols-2 gap-4">
                  {/* 左侧：线索详情 */}
                  <div className="border border-[#E5E7EB] rounded-sm p-4">
                    <h3 className="text-base font-bold text-[#1F2937] mb-4">线索详情</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">线索标题</div>
                        <div className="text-sm text-[#1F2937] font-bold">{selectedClue.title}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">线索来源</div>
                        <div className="text-sm text-[#1F2937]">{selectedClue.source}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">线索内容</div>
                        <div className="text-sm text-[#1F2937] bg-[#F9FAFB] p-3 rounded">{selectedClue.content}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">分级</div>
                        <div>{getLevelBadge(selectedClue.level)}</div>
                      </div>

                      {/* AI标注关联信息 */}
                      {selectedClue.aiRelatedPersons && selectedClue.aiRelatedPersons.length > 0 && (
                        <div className="border border-[#3B82F6] rounded-sm p-3 bg-[#EFF6FF]">
                          <div className="flex items-center gap-2 mb-2">
                            <User size={16} className="text-[#3B82F6]" />
                            <div className="text-xs font-bold text-[#3B82F6]">AI标注关联人员</div>
                          </div>
                          <div className="space-y-1">
                            {selectedClue.aiRelatedPersons.map((person, idx) => (
                              <div key={idx} className="text-sm text-[#3B82F6] flex items-center gap-2">
                                <ChevronRight size={14} />
                                {person}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedClue.aiRelatedData && selectedClue.aiRelatedData.length > 0 && (
                        <div className="border border-[#3B82F6] rounded-sm p-3 bg-[#EFF6FF]">
                          <div className="flex items-center gap-2 mb-2">
                            <LinkIcon size={16} className="text-[#3B82F6]" />
                            <div className="text-xs font-bold text-[#3B82F6]">AI标注关联数据</div>
                          </div>
                          <div className="space-y-1">
                            {selectedClue.aiRelatedData.map((data, idx) => (
                              <div key={idx} className="text-sm text-[#3B82F6] flex items-center gap-2">
                                <ChevronRight size={14} />
                                {data}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 右侧：分配表单 */}
                  <div className="border border-[#E5E7EB] rounded-sm p-4">
                    <h3 className="text-base font-bold text-[#1F2937] mb-4">分配信息</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-bold text-[#1F2937] mb-2">
                          处置民警 <span className="text-[#DC2626]">*</span>
                        </label>
                        <select
                          value={assignForm.officer}
                          onChange={(e) => setAssignForm({ ...assignForm, officer: e.target.value })}
                          className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                        >
                          <option value="">请选择处置民警</option>
                          <option value="李警官">李警官（刑侦一队）</option>
                          <option value="王警官">王警官（刑侦二队）</option>
                          <option value="赵警官">赵警官（经侦队）</option>
                          <option value="孙警官">孙警官（网安队）</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-[#1F2937] mb-2">
                          完成时限 <span className="text-[#DC2626]">*</span>
                        </label>
                        <input
                          type="datetime-local"
                          value={assignForm.deadline}
                          onChange={(e) => setAssignForm({ ...assignForm, deadline: e.target.value })}
                          className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-bold text-[#1F2937] mb-2">
                          分配意见
                        </label>
                        <textarea
                          value={assignForm.comment}
                          onChange={(e) => setAssignForm({ ...assignForm, comment: e.target.value })}
                          placeholder="请输入分配意见或工作要求..."
                          rows={6}
                          className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                        />
                      </div>

                      <div className="border-t border-[#E5E7EB] pt-4 mt-4">
                        <div className="flex items-start gap-2 bg-[#FFFBEB] border border-[#F59E0B] rounded-sm p-3 mb-4">
                          <AlertTriangle size={16} className="text-[#F59E0B] mt-0.5 flex-shrink-0" />
                          <div className="text-xs text-[#1F2937]">
                            确认分配后，系统将自动向处置民警推送任务提醒
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={handleConfirmAssign}
                            className="flex-1 px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2 font-bold"
                          >
                            <Send size={16} />
                            确认分配
                          </button>
                          <button
                            onClick={() => setActiveTab('list')}
                            className="flex-1 px-4 py-2 bg-[#E5E7EB] text-[#1F2937] text-sm rounded hover:bg-[#D1D5DB] transition-colors font-bold"
                          >
                            取消
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-[#6B7280]">
                  <FileText size={48} className="mx-auto mb-4 opacity-50" />
                  <div className="text-sm">请从线索列表中选择一个线索进行分配</div>
                </div>
              )}
            </div>
          )}

          {/* 线索核查页 */}
          {activeTab === 'verify' && (
            <div>
              {selectedClue ? (
                <div className="grid grid-cols-2 gap-4">
                  {/* 左侧：线索详情 */}
                  <div className="border border-[#E5E7EB] rounded-sm p-4">
                    <h3 className="text-base font-bold text-[#1F2937] mb-4">线索详情</h3>
                    <div className="space-y-4">
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">线索标题</div>
                        <div className="text-sm text-[#1F2937] font-bold">{selectedClue.title}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">线索内容</div>
                        <div className="text-sm text-[#1F2937] bg-[#F9FAFB] p-3 rounded">{selectedClue.content}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">关联案件</div>
                        <div className="text-sm text-[#1F2937]">{selectedClue.relatedCase}</div>
                      </div>
                      <div>
                        <div className="text-xs text-[#6B7280] mb-1">提交时间</div>
                        <div className="text-sm text-[#1F2937] flex items-center gap-1">
                          <Clock size={14} className="text-[#6B7280]" />
                          {selectedClue.submitTime}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 右侧：核查表单和AI关联数据 */}
                  <div className="space-y-4">
                    {/* AI推送关联数据 */}
                    <div className="border border-[#3B82F6] rounded-sm p-4 bg-[#EFF6FF]">
                      <h4 className="text-sm font-bold text-[#3B82F6] mb-3">AI推送关联数据</h4>
                      <div className="space-y-3">
                        {aiRelatedDataDetail.map((dataGroup, idx) => (
                          <div key={idx}>
                            <div className="text-xs font-bold text-[#1F2937] mb-2">{dataGroup.type}</div>
                            <div className="space-y-1">
                              {dataGroup.items.map((item) => (
                                <div key={item.id} className="bg-white border border-[#3B82F6]/30 rounded-sm p-2">
                                  <div className="flex items-start gap-2">
                                    {dataGroup.type === '涉案人员轨迹' && <MapPin size={14} className="text-[#3B82F6] mt-0.5 flex-shrink-0" />}
                                    {dataGroup.type === '交易流水' && <DollarSign size={14} className="text-[#3B82F6] mt-0.5 flex-shrink-0" />}
                                    <div className="flex-1 min-w-0">
                                      <div className="text-xs text-[#1F2937]">{item.description}</div>
                                      <div className="flex items-center gap-2 mt-1">
                                        {item.time && <span className="text-xs text-[#6B7280]">{item.time}</span>}
                                        {item.location && <span className="text-xs text-[#6B7280]">{item.location}</span>}
                                        {item.amount && <span className="text-xs text-[#DC2626] font-bold">{item.amount}</span>}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 核查表单 */}
                    <div className="border border-[#E5E7EB] rounded-sm p-4">
                      <h4 className="text-sm font-bold text-[#1F2937] mb-3">核查记录</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-bold text-[#1F2937] mb-2">
                            核查结果 <span className="text-[#DC2626]">*</span>
                          </label>
                          <div className="space-y-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name="result"
                                value="completed"
                                checked={verifyForm.result === 'completed'}
                                onChange={(e) => setVerifyForm({ ...verifyForm, result: e.target.value })}
                                className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                              />
                              <span className="text-sm text-[#1F2937]">办结</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name="result"
                                value="continue"
                                checked={verifyForm.result === 'continue'}
                                onChange={(e) => setVerifyForm({ ...verifyForm, result: e.target.value })}
                                className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                              />
                              <span className="text-sm text-[#1F2937]">待续查</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="radio"
                                name="result"
                                value="invalid"
                                checked={verifyForm.result === 'invalid'}
                                onChange={(e) => setVerifyForm({ ...verifyForm, result: e.target.value })}
                                className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                              />
                              <span className="text-sm text-[#1F2937]">无效线索</span>
                            </label>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-bold text-[#1F2937] mb-2">
                            核查过程 <span className="text-[#DC2626]">*</span>
                          </label>
                          <textarea
                            value={verifyForm.process}
                            onChange={(e) => setVerifyForm({ ...verifyForm, process: e.target.value })}
                            placeholder="请详细记录核查过程、采取的措施、发现的问题等..."
                            rows={6}
                            className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-bold text-[#1F2937] mb-2">
                            附件上传
                          </label>
                          <div className="space-y-2">
                            <input
                              type="file"
                              multiple
                              onChange={handleFileUpload}
                              className="hidden"
                              id="file-upload"
                            />
                            <label
                              htmlFor="file-upload"
                              className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-[#E5E7EB] rounded-sm text-sm text-[#6B7280] hover:border-[#3B82F6] hover:text-[#3B82F6] transition-colors cursor-pointer"
                            >
                              <Upload size={16} />
                              点击上传文件
                            </label>
                            {verifyForm.attachments.length > 0 && (
                              <div className="space-y-1">
                                {verifyForm.attachments.map((file, idx) => (
                                  <div key={idx} className="flex items-center justify-between bg-[#F9FAFB] px-3 py-2 rounded-sm">
                                    <span className="text-xs text-[#1F2937]">{file.name}</span>
                                    <button
                                      onClick={() => handleRemoveFile(idx)}
                                      className="text-[#DC2626] hover:text-[#B91C1C] transition-colors"
                                    >
                                      <X size={14} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="border-t border-[#E5E7EB] pt-4 mt-4">
                          <div className="flex gap-3">
                            <button
                              onClick={handleSubmitVerify}
                              className="flex-1 px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2 font-bold"
                            >
                              <Send size={16} />
                              提交核查结果
                            </button>
                            <button
                              onClick={() => setActiveTab('list')}
                              className="flex-1 px-4 py-2 bg-[#E5E7EB] text-[#1F2937] text-sm rounded hover:bg-[#D1D5DB] transition-colors font-bold"
                            >
                              取消
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 text-[#6B7280]">
                  <FileText size={48} className="mx-auto mb-4 opacity-50" />
                  <div className="text-sm">请从线索列表中选择一个线索进行核查</div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
