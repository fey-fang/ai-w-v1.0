import { useState } from 'react';
import { 
  Home,
  FileText,
  Bell,
  User,
  Search,
  Mic,
  Save,
  Send,
  Camera,
  Paperclip,
  ChevronRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  Settings,
  HelpCircle,
  LogOut,
  Fingerprint,
  Wifi,
  WifiOff,
  Check,
  X
} from 'lucide-react';

type TabType = 'home' | 'business' | 'message' | 'profile';
type PageType = 'home' | 'record' | 'clue' | 'clue-detail' | 'case' | 'case-detail' | 'message' | 'message-detail' | 'profile';

interface Todo {
  id: number;
  title: string;
  count: number;
  type: 'urgent' | 'normal';
}

interface Clue {
  id: number;
  title: string;
  source: string;
  time: string;
  status: 'pending' | 'processing' | 'completed';
}

interface Case {
  id: number;
  name: string;
  code: string;
  stage: string;
  deadline: string;
  daysLeft: number;
}

interface Message {
  id: number;
  title: string;
  time: string;
  unread: boolean;
  type: 'system' | 'business';
  content: string;
}

export function MobileApp() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [isRecording, setIsRecording] = useState(false);
  const [recordText, setRecordText] = useState('');
  const [selectedClue, setSelectedClue] = useState<Clue | null>(null);
  const [selectedCase, setSelectedCase] = useState<Case | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
  const [isOnline, setIsOnline] = useState(true);
  const [clueResult, setClueResult] = useState('');
  const [clueStatus, setClueStatus] = useState<'valid' | 'invalid'>('valid');

  // 待办事项
  const todos: Todo[] = [
    { id: 1, title: '待核查线索', count: 5, type: 'urgent' },
    { id: 2, title: '待办案件', count: 3, type: 'normal' },
    { id: 3, title: '待审批文书', count: 2, type: 'normal' },
  ];

  // 线索列表
  const clues: Clue[] = [
    { id: 1, title: '玄武区电信诈骗线索', source: '110接警', time: '2026-02-10 14:30', status: 'pending' },
    { id: 2, title: '建邺区盗窃案线索', source: '群众举报', time: '2026-02-10 12:00', status: 'pending' },
    { id: 3, title: '鼓楼区网络赌博线索', source: 'AI预警', time: '2026-02-09 18:20', status: 'processing' },
  ];

  // 案件列表
  const cases: Case[] = [
    { id: 1, name: '张某某电信诈骗案', code: 'A2026020001', stage: '侦查阶段', deadline: '2026-02-20', daysLeft: 10 },
    { id: 2, name: '李某盗窃案', code: 'A2026020002', stage: '证据收集', deadline: '2026-02-15', daysLeft: 5 },
    { id: 3, name: '王某某网络赌博案', code: 'A2026020003', stage: '移送审查', deadline: '2026-02-25', daysLeft: 15 },
  ];

  // 消息列表
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      title: '新增线索待核查', 
      time: '2026-02-10 14:30', 
      unread: true, 
      type: 'business',
      content: '您有1条新的线索需要核查：玄武区电信诈骗线索，请及时处理。'
    },
    { 
      id: 2, 
      title: '案件办理时限提醒', 
      time: '2026-02-10 10:00', 
      unread: true, 
      type: 'system',
      content: '案件"李某盗窃案"距离办理时限还有5天，请加快办理进度。'
    },
    { 
      id: 3, 
      title: '研判报告已生成', 
      time: '2026-02-09 16:45', 
      unread: false, 
      type: 'business',
      content: 'AI研判已完成，生成研判报告1份，请查看。'
    },
  ]);

  const handleVoiceRecord = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setRecordText('嫌疑人张某某，男，35岁，身份证号320101198901011234，于2026年2月10日14时30分在玄武区某小区实施电信诈骗，涉案金额5万元，现场有目击证人2名...');
        setIsRecording(false);
      }, 2000);
    }
  };

  const handleSubmitRecord = () => {
    alert('笔录已提交，同步至桌面端');
    setRecordText('');
    setCurrentPage('home');
    setActiveTab('home');
  };

  const handleSubmitClue = () => {
    alert('核查结果已提交');
    setSelectedClue(null);
    setCurrentPage('clue');
    setClueResult('');
  };

  const handleViewClue = (clue: Clue) => {
    setSelectedClue(clue);
    setCurrentPage('clue-detail');
  };

  const handleViewCase = (caseItem: Case) => {
    setSelectedCase(caseItem);
    setCurrentPage('case-detail');
  };

  const handleViewMessage = (message: Message) => {
    setSelectedMessage(message);
    setCurrentPage('message-detail');
    // 标记为已读
    setMessages(messages.map(m => m.id === message.id ? { ...m, unread: false } : m));
  };

  const unreadCount = messages.filter(m => m.unread).length;

  const navigateTo = (page: PageType, tab?: TabType) => {
    setCurrentPage(page);
    if (tab) setActiveTab(tab);
  };

  const renderStatusBar = () => (
    <div className="bg-[#1E40AF] text-white px-4 py-3 flex items-center justify-between">
      <div className="text-sm font-bold">AI智慧侦查</div>
      <div className="flex items-center gap-3">
        {isOnline ? (
          <Wifi size={16} className="text-[#10B981]" />
        ) : (
          <WifiOff size={16} className="text-[#F59E0B]" />
        )}
        <button className="relative" onClick={() => navigateTo('message', 'message')}>
          <Bell size={18} />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#DC2626] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </button>
        <Search size={18} />
      </div>
    </div>
  );

  const renderBottomNav = () => (
    <div className="bg-white border-t border-[#E5E7EB] px-2 py-2 flex items-center justify-around">
      <button
        onClick={() => navigateTo('home', 'home')}
        className={`flex flex-col items-center gap-1 px-4 py-1 ${
          activeTab === 'home' ? 'text-[#3B82F6]' : 'text-[#6B7280]'
        }`}
      >
        <Home size={20} />
        <span className="text-xs">首页</span>
      </button>
      <button
        onClick={() => setActiveTab('business')}
        className={`flex flex-col items-center gap-1 px-4 py-1 ${
          activeTab === 'business' ? 'text-[#3B82F6]' : 'text-[#6B7280]'
        }`}
      >
        <FileText size={20} />
        <span className="text-xs">业务办理</span>
      </button>
      <button
        onClick={() => navigateTo('message', 'message')}
        className={`flex flex-col items-center gap-1 px-4 py-1 relative ${
          activeTab === 'message' ? 'text-[#3B82F6]' : 'text-[#6B7280]'
        }`}
      >
        <Bell size={20} />
        <span className="text-xs">消息</span>
        {unreadCount > 0 && (
          <span className="absolute top-0 right-2 bg-[#DC2626] text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>
      <button
        onClick={() => navigateTo('profile', 'profile')}
        className={`flex flex-col items-center gap-1 px-4 py-1 ${
          activeTab === 'profile' ? 'text-[#3B82F6]' : 'text-[#6B7280]'
        }`}
      >
        <User size={20} />
        <span className="text-xs">我的</span>
      </button>
    </div>
  );

  const renderHomePage = () => (
    <div className="p-4 space-y-4">
      {/* 待办事项 */}
      <div className="bg-white rounded-lg border border-[#E5E7EB] overflow-hidden">
        <div className="px-3 py-2 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
          <span className="text-sm font-bold text-[#1F2937]">待办事项</span>
          <span className="text-xs text-[#6B7280]">共{todos.reduce((sum, t) => sum + t.count, 0)}项</span>
        </div>
        <div className="divide-y divide-[#E5E7EB]">
          {todos.map(todo => (
            <div key={todo.id} className="px-3 py-2 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${todo.type === 'urgent' ? 'bg-[#DC2626]' : 'bg-[#3B82F6]'}`}></div>
                <span className="text-sm text-[#1F2937]">{todo.title}</span>
              </div>
              <span className={`text-sm font-bold ${todo.type === 'urgent' ? 'text-[#DC2626]' : 'text-[#3B82F6]'}`}>
                {todo.count}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 快捷入口 */}
      <div>
        <div className="text-sm font-bold text-[#1F2937] mb-2">快捷入口</div>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigateTo('record')}
            className="bg-white border border-[#E5E7EB] rounded-lg p-4 flex flex-col items-center gap-2 hover:border-[#3B82F6] transition-colors"
          >
            <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-full flex items-center justify-center">
              <Mic size={24} className="text-[#3B82F6]" />
            </div>
            <span className="text-sm font-bold text-[#1F2937]">智能笔录</span>
          </button>
          <button
            onClick={() => navigateTo('clue')}
            className="bg-white border border-[#E5E7EB] rounded-lg p-4 flex flex-col items-center gap-2 hover:border-[#3B82F6] transition-colors"
          >
            <div className="w-12 h-12 bg-[#10B981]/10 rounded-full flex items-center justify-center">
              <CheckCircle2 size={24} className="text-[#10B981]" />
            </div>
            <span className="text-sm font-bold text-[#1F2937]">线索核查</span>
          </button>
          <button
            onClick={() => navigateTo('case')}
            className="bg-white border border-[#E5E7EB] rounded-lg p-4 flex flex-col items-center gap-2 hover:border-[#3B82F6] transition-colors"
          >
            <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-full flex items-center justify-center">
              <FileText size={24} className="text-[#F59E0B]" />
            </div>
            <span className="text-sm font-bold text-[#1F2937]">案件查询</span>
          </button>
          <button
            onClick={() => navigateTo('message', 'message')}
            className="bg-white border border-[#E5E7EB] rounded-lg p-4 flex flex-col items-center gap-2 hover:border-[#3B82F6] transition-colors"
          >
            <div className="w-12 h-12 bg-[#DC2626]/10 rounded-full flex items-center justify-center">
              <Bell size={24} className="text-[#DC2626]" />
            </div>
            <span className="text-sm font-bold text-[#1F2937]">消息通知</span>
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 bg-[#DC2626] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* 核心数据概览 */}
      <div>
        <div className="text-sm font-bold text-[#1F2937] mb-2">数据概览</div>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-3 text-center">
            <div className="text-xs text-[#6B7280] mb-1">今日接处警</div>
            <div className="text-xl font-bold text-[#3B82F6]">12</div>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-3 text-center">
            <div className="text-xs text-[#6B7280] mb-1">在办案件</div>
            <div className="text-xl font-bold text-[#F59E0B]">3</div>
          </div>
          <div className="bg-white border border-[#E5E7EB] rounded-lg p-3 text-center">
            <div className="text-xs text-[#6B7280] mb-1">待核查线索</div>
            <div className="text-xl font-bold text-[#DC2626]">5</div>
          </div>
        </div>
      </div>

      {/* 离线缓存提示 */}
      {!isOnline && (
        <div className="bg-[#F59E0B]/10 border border-[#F59E0B] rounded-lg p-3 flex items-center gap-2">
          <WifiOff size={16} className="text-[#F59E0B]" />
          <span className="text-xs text-[#F59E0B]">离线编辑，联网同步</span>
        </div>
      )}
    </div>
  );

  const renderRecordPage = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <button onClick={() => navigateTo('home', 'home')} className="text-[#3B82F6]">
            返回
          </button>
          <span className="text-base font-bold text-[#1F2937]">智能笔录</span>
          <div className="w-8"></div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* 语音转写按钮 */}
        <div className="flex flex-col items-center gap-4 py-8">
          <button
            onClick={handleVoiceRecord}
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all ${
              isRecording 
                ? 'bg-[#DC2626] animate-pulse' 
                : 'bg-[#3B82F6]'
            }`}
          >
            <Mic size={40} className="text-white" />
          </button>
          <span className="text-sm text-[#6B7280]">
            {isRecording ? '正在录音...' : '点击开始录音'}
          </span>
          <div className="flex items-center gap-2 text-xs text-[#3B82F6]">
            <Mic size={12} />
            支持语音实时转写
          </div>
        </div>

        {/* 文本编辑区 */}
        <div>
          <div className="text-sm font-bold text-[#1F2937] mb-2">笔录内容</div>
          <textarea
            value={recordText}
            onChange={(e) => setRecordText(e.target.value)}
            placeholder="点击上方按钮开始语音录入，或手动输入笔录内容..."
            className="w-full h-64 px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          />
        </div>
      </div>

      {/* 底部按钮 */}
      <div className="p-4 bg-white border-t border-[#E5E7EB] space-y-2">
        <div className="text-xs text-center text-[#6B7280] mb-2">
          提交后同步至桌面端
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => alert('笔录已保存')}
            className="flex-1 px-4 py-3 bg-[#F3F4F6] text-[#1F2937] rounded-lg font-bold flex items-center justify-center gap-2"
          >
            <Save size={16} />
            保存草稿
          </button>
          <button
            onClick={handleSubmitRecord}
            disabled={!recordText}
            className="flex-1 px-4 py-3 bg-[#3B82F6] text-white rounded-lg font-bold flex items-center justify-center gap-2 disabled:bg-[#9CA3AF]"
          >
            <Send size={16} />
            提交
          </button>
        </div>
      </div>
    </div>
  );

  const renderCluePage = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => navigateTo('home', 'home')} className="text-[#3B82F6]">
            返回
          </button>
          <span className="text-base font-bold text-[#1F2937]">线索核查</span>
          <div className="w-8"></div>
        </div>
        {/* 搜索框 */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
          <input
            type="text"
            placeholder="搜索线索..."
            className="w-full pl-10 pr-3 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:border-[#3B82F6]"
          />
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {clues.map(clue => (
          <div
            key={clue.id}
            onClick={() => handleViewClue(clue)}
            className="px-4 py-3 bg-white border-b border-[#E5E7EB] active:bg-[#F9FAFB]"
          >
            <div className="flex items-start justify-between mb-2">
              <span className="text-sm font-bold text-[#1F2937]">{clue.title}</span>
              <ChevronRight size={16} className="text-[#6B7280] flex-shrink-0" />
            </div>
            <div className="flex items-center gap-3 text-xs text-[#6B7280]">
              <span>来源：{clue.source}</span>
              <span>{clue.time}</span>
            </div>
            <div className="mt-2">
              <span className={`inline-block px-2 py-0.5 rounded text-xs ${
                clue.status === 'pending' ? 'bg-[#DC2626]/10 text-[#DC2626]' :
                clue.status === 'processing' ? 'bg-[#F59E0B]/10 text-[#F59E0B]' :
                'bg-[#10B981]/10 text-[#10B981]'
              }`}>
                {clue.status === 'pending' ? '待核查' : clue.status === 'processing' ? '核查中' : '已完成'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderClueDetailPage = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <button onClick={() => setCurrentPage('clue')} className="text-[#3B82F6]">
            返回
          </button>
          <span className="text-base font-bold text-[#1F2937]">线索详情</span>
          <div className="w-8"></div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* 线索信息 */}
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-3 space-y-2">
          <div className="text-sm font-bold text-[#1F2937]">{selectedClue?.title}</div>
          <div className="text-xs text-[#6B7280] space-y-1">
            <div>来源：{selectedClue?.source}</div>
            <div>时间：{selectedClue?.time}</div>
          </div>
          <div className="pt-2 border-t border-[#E5E7EB]">
            <div className="text-xs text-[#6B7280] mb-1">线索内容：</div>
            <div className="text-sm text-[#1F2937]">
              接群众举报，玄武区某小区发生电信诈骗案件，嫌疑人通过电话冒充公安机关工作人员，骗取受害人银行卡信息，涉案金额约5万元。
            </div>
          </div>
        </div>

        {/* 核查结果 */}
        <div>
          <div className="text-sm font-bold text-[#1F2937] mb-2">核查结果</div>
          <div className="space-y-3">
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="clueStatus"
                  value="valid"
                  checked={clueStatus === 'valid'}
                  onChange={(e) => setClueStatus(e.target.value as 'valid' | 'invalid')}
                  className="w-4 h-4 text-[#3B82F6]"
                />
                <span className="text-sm text-[#1F2937]">有效线索</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="clueStatus"
                  value="invalid"
                  checked={clueStatus === 'invalid'}
                  onChange={(e) => setClueStatus(e.target.value as 'valid' | 'invalid')}
                  className="w-4 h-4 text-[#3B82F6]"
                />
                <span className="text-sm text-[#1F2937]">无效线索</span>
              </label>
            </div>

            <textarea
              value={clueResult}
              onChange={(e) => setClueResult(e.target.value)}
              placeholder="请输入核查结果说明..."
              className="w-full h-32 px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm focus:outline-none focus:border-[#3B82F6]"
            />

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 bg-[#F3F4F6] text-[#1F2937] rounded-lg text-sm font-bold flex items-center justify-center gap-2">
                <Camera size={16} />
                拍照
              </button>
              <button className="flex-1 px-4 py-2 bg-[#F3F4F6] text-[#1F2937] rounded-lg text-sm font-bold flex items-center justify-center gap-2">
                <Paperclip size={16} />
                附件
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 底部提交按钮 */}
      <div className="p-4 bg-white border-t border-[#E5E7EB]">
        <button
          onClick={handleSubmitClue}
          disabled={!clueResult}
          className="w-full px-4 py-3 bg-[#3B82F6] text-white rounded-lg font-bold flex items-center justify-center gap-2 disabled:bg-[#9CA3AF]"
        >
          <Send size={16} />
          提交核查结果
        </button>
      </div>
    </div>
  );

  const renderCasePage = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <button onClick={() => navigateTo('home', 'home')} className="text-[#3B82F6]">
            返回
          </button>
          <span className="text-base font-bold text-[#1F2937]">案件查询</span>
          <div className="w-8"></div>
        </div>
      </div>

      <div className="flex-1 overflow-auto">
        {cases.map(caseItem => (
          <div
            key={caseItem.id}
            onClick={() => handleViewCase(caseItem)}
            className="px-4 py-3 bg-white border-b border-[#E5E7EB] active:bg-[#F9FAFB]"
          >
            <div className="flex items-start justify-between mb-2">
              <span className="text-sm font-bold text-[#1F2937]">{caseItem.name}</span>
              <ChevronRight size={16} className="text-[#6B7280] flex-shrink-0" />
            </div>
            <div className="space-y-1 text-xs text-[#6B7280]">
              <div>案件编号：{caseItem.code}</div>
              <div>办理阶段：{caseItem.stage}</div>
            </div>
            <div className="mt-2 flex items-center justify-between">
              <div className="flex items-center gap-1 text-xs text-[#6B7280]">
                <Clock size={12} />
                办理时限：{caseItem.deadline}
              </div>
              <span className={`text-xs font-bold ${
                caseItem.daysLeft <= 5 ? 'text-[#DC2626]' : 'text-[#10B981]'
              }`}>
                剩余{caseItem.daysLeft}天
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCaseDetailPage = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <button onClick={() => setCurrentPage('case')} className="text-[#3B82F6]">
            返回
          </button>
          <span className="text-base font-bold text-[#1F2937]">案件详情</span>
          <div className="w-8"></div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* 案件信息 */}
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-3 space-y-3">
          <div className="text-base font-bold text-[#1F2937]">{selectedCase?.name}</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div>
              <span className="text-[#6B7280]">案件编号：</span>
              <span className="text-[#1F2937]">{selectedCase?.code}</span>
            </div>
            <div>
              <span className="text-[#6B7280]">办理阶段：</span>
              <span className="text-[#1F2937]">{selectedCase?.stage}</span>
            </div>
            <div>
              <span className="text-[#6B7280]">办理时限：</span>
              <span className="text-[#1F2937]">{selectedCase?.deadline}</span>
            </div>
            <div>
              <span className="text-[#6B7280]">剩余时间：</span>
              <span className={`font-bold ${
                selectedCase && selectedCase.daysLeft <= 5 ? 'text-[#DC2626]' : 'text-[#10B981]'
              }`}>
                {selectedCase?.daysLeft}天
              </span>
            </div>
          </div>
        </div>

        {/* 案件进展 */}
        <div>
          <div className="text-sm font-bold text-[#1F2937] mb-2">办案进展</div>
          <div className="space-y-2">
            <div className="bg-white border border-[#E5E7EB] rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 size={14} className="text-[#10B981]" />
                <span className="text-sm font-bold text-[#1F2937]">立案</span>
              </div>
              <div className="text-xs text-[#6B7280]">2026-02-01 10:00</div>
            </div>
            <div className="bg-white border border-[#E5E7EB] rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <CheckCircle2 size={14} className="text-[#10B981]" />
                <span className="text-sm font-bold text-[#1F2937]">证据收集</span>
              </div>
              <div className="text-xs text-[#6B7280]">2026-02-05 14:30</div>
            </div>
            <div className="bg-white border border-[#E5E7EB] rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <AlertCircle size={14} className="text-[#F59E0B]" />
                <span className="text-sm font-bold text-[#1F2937]">嫌疑人传唤</span>
              </div>
              <div className="text-xs text-[#6B7280]">进行中</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMessagePage = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <span className="text-base font-bold text-[#1F2937]">消息通知</span>
      </div>

      <div className="flex-1 overflow-auto">
        {messages.map(message => (
          <div
            key={message.id}
            onClick={() => handleViewMessage(message)}
            className="px-4 py-3 bg-white border-b border-[#E5E7EB] active:bg-[#F9FAFB]"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                {message.unread && (
                  <div className="w-2 h-2 bg-[#DC2626] rounded-full flex-shrink-0"></div>
                )}
                <span className={`text-sm ${message.unread ? 'font-bold text-[#1F2937]' : 'text-[#6B7280]'}`}>
                  {message.title}
                </span>
              </div>
              <ChevronRight size={16} className="text-[#6B7280] flex-shrink-0" />
            </div>
            <div className="flex items-center justify-between text-xs text-[#6B7280]">
              <span>{message.type === 'system' ? '系统消息' : '业务消息'}</span>
              <span>{message.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMessageDetailPage = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <div className="flex items-center justify-between">
          <button onClick={() => setCurrentPage('message')} className="text-[#3B82F6]">
            返回
          </button>
          <span className="text-base font-bold text-[#1F2937]">消息详情</span>
          <div className="w-8"></div>
        </div>
      </div>

      <div className="flex-1 overflow-auto p-4">
        <div className="bg-white border border-[#E5E7EB] rounded-lg p-4 space-y-3">
          <div className="text-base font-bold text-[#1F2937]">{selectedMessage?.title}</div>
          <div className="flex items-center gap-3 text-xs text-[#6B7280]">
            <span>{selectedMessage?.type === 'system' ? '系统消息' : '业务消息'}</span>
            <span>{selectedMessage?.time}</span>
          </div>
          <div className="pt-3 border-t border-[#E5E7EB]">
            <div className="text-sm text-[#1F2937] leading-relaxed">
              {selectedMessage?.content}
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderProfilePage = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <span className="text-base font-bold text-[#1F2937]">我的</span>
      </div>

      <div className="flex-1 overflow-auto">
        {/* 用户信息 */}
        <div className="p-4 bg-white border-b border-[#E5E7EB]">
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 bg-[#3B82F6] rounded-full flex items-center justify-center text-white text-xl font-bold">
              张
            </div>
            <div>
              <div className="text-base font-bold text-[#1F2937]">张警官</div>
              <div className="text-sm text-[#6B7280]">警号：123456</div>
              <div className="text-sm text-[#6B7280]">玄武分局刑侦大队</div>
            </div>
          </div>
        </div>

        {/* 功能列表 */}
        <div className="p-4 space-y-2">
          <div className="bg-white border border-[#E5E7EB] rounded-lg overflow-hidden">
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-[#F9FAFB]">
              <div className="flex items-center gap-3">
                <Fingerprint size={20} className="text-[#3B82F6]" />
                <span className="text-sm text-[#1F2937]">指纹登录</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#10B981]">已启用</span>
                <ChevronRight size={16} className="text-[#6B7280]" />
              </div>
            </button>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-lg overflow-hidden">
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-[#F9FAFB]">
              <div className="flex items-center gap-3">
                <Settings size={20} className="text-[#6B7280]" />
                <span className="text-sm text-[#1F2937]">系统设置</span>
              </div>
              <ChevronRight size={16} className="text-[#6B7280]" />
            </button>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-lg overflow-hidden">
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-[#F9FAFB]">
              <div className="flex items-center gap-3">
                <HelpCircle size={20} className="text-[#6B7280]" />
                <span className="text-sm text-[#1F2937]">帮助中心</span>
              </div>
              <ChevronRight size={16} className="text-[#6B7280]" />
            </button>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-lg overflow-hidden">
            <button
              onClick={() => {
                if (confirm('确定要退出登录吗？')) {
                  alert('已退出登录');
                }
              }}
              className="w-full px-4 py-3 flex items-center justify-between hover:bg-[#F9FAFB]"
            >
              <div className="flex items-center gap-3">
                <LogOut size={20} className="text-[#DC2626]" />
                <span className="text-sm text-[#DC2626]">退出登录</span>
              </div>
              <ChevronRight size={16} className="text-[#6B7280]" />
            </button>
          </div>
        </div>

        {/* 版本信息 */}
        <div className="p-4 text-center text-xs text-[#6B7280]">
          版本号：v1.0.0
        </div>
      </div>
    </div>
  );

  const renderBusinessMenu = () => (
    <div className="flex flex-col h-full">
      <div className="px-4 py-3 bg-white border-b border-[#E5E7EB]">
        <span className="text-base font-bold text-[#1F2937]">业务办理</span>
      </div>

      <div className="flex-1 overflow-auto p-4">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigateTo('record')}
            className="bg-white border border-[#E5E7EB] rounded-lg p-4 flex flex-col items-center gap-2 hover:border-[#3B82F6] transition-colors"
          >
            <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-full flex items-center justify-center">
              <Mic size={24} className="text-[#3B82F6]" />
            </div>
            <span className="text-sm font-bold text-[#1F2937]">智能笔录</span>
          </button>
          <button
            onClick={() => navigateTo('clue')}
            className="bg-white border border-[#E5E7EB] rounded-lg p-4 flex flex-col items-center gap-2 hover:border-[#3B82F6] transition-colors"
          >
            <div className="w-12 h-12 bg-[#10B981]/10 rounded-full flex items-center justify-center">
              <CheckCircle2 size={24} className="text-[#10B981]" />
            </div>
            <span className="text-sm font-bold text-[#1F2937]">线索核查</span>
          </button>
          <button
            onClick={() => navigateTo('case')}
            className="bg-white border border-[#E5E7EB] rounded-lg p-4 flex flex-col items-center gap-2 hover:border-[#3B82F6] transition-colors"
          >
            <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-full flex items-center justify-center">
              <FileText size={24} className="text-[#F59E0B]" />
            </div>
            <span className="text-sm font-bold text-[#1F2937]">案件查询</span>
          </button>
          <button className="bg-white border border-[#E5E7EB] rounded-lg p-4 flex flex-col items-center gap-2 hover:border-[#3B82F6] transition-colors">
            <div className="w-12 h-12 bg-[#9333EA]/10 rounded-full flex items-center justify-center">
              <User size={24} className="text-[#9333EA]" />
            </div>
            <span className="text-sm font-bold text-[#1F2937]">人员管控</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    if (activeTab === 'business' && currentPage === 'home') {
      return renderBusinessMenu();
    }

    switch (currentPage) {
      case 'home':
        return renderHomePage();
      case 'record':
        return renderRecordPage();
      case 'clue':
        return renderCluePage();
      case 'clue-detail':
        return renderClueDetailPage();
      case 'case':
        return renderCasePage();
      case 'case-detail':
        return renderCaseDetailPage();
      case 'message':
        return renderMessagePage();
      case 'message-detail':
        return renderMessageDetailPage();
      case 'profile':
        return renderProfilePage();
      default:
        return renderHomePage();
    }
  };

  return (
    <div className="flex items-start justify-center min-h-screen bg-[#F3F4F6] p-8">
      {/* 手机外壳 */}
      <div className="relative" style={{ width: '375px', height: '812px' }}>
        {/* 手机边框 */}
        <div className="absolute inset-0 bg-black rounded-[40px] shadow-2xl p-3">
          <div className="relative w-full h-full bg-white rounded-[32px] overflow-hidden flex flex-col" style={{ fontFamily: 'Microsoft YaHei, sans-serif' }}>
            {/* 刘海 */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-6 bg-black rounded-b-2xl z-50"></div>

            {/* 状态栏 */}
            {renderStatusBar()}

            {/* 内容区 */}
            <div className="flex-1 overflow-hidden bg-[#F3F4F6]">
              {renderContent()}
            </div>

            {/* 底部导航 */}
            {renderBottomNav()}
          </div>
        </div>

        {/* 音量键 */}
        <div className="absolute left-0 top-32 w-1 h-12 bg-black rounded-l"></div>
        <div className="absolute left-0 top-48 w-1 h-12 bg-black rounded-l"></div>
        
        {/* 电源键 */}
        <div className="absolute right-0 top-40 w-1 h-16 bg-black rounded-r"></div>
      </div>
    </div>
  );
}
