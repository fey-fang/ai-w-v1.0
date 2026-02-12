import { useState } from 'react';
import { 
  Search,
  Download,
  Eye,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  TrendingUp,
  TrendingDown,
  DollarSign,
  Calendar,
  Clock,
  Filter,
  ZoomIn,
  ZoomOut,
  Target,
  ArrowRight,
  User,
  Building2,
  CreditCard,
  X
} from 'lucide-react';

type TabType = 'initiate' | 'result';
type ControlType = 'account' | 'flow' | 'trace';
type TransactionStatus = 'checked' | 'unchecked';

interface Account {
  id: number;
  accountNumber: string;
  bank: string;
  balance: number;
  status: 'normal' | 'frozen' | 'closed';
  holder: string;
}

interface Transaction {
  id: number;
  time: string;
  amount: number;
  counterparty: string;
  counterpartyAccount: string;
  type: 'in' | 'out';
  remark: string;
  suspicious: boolean;
  suspiciousReason?: string;
  checkStatus: TransactionStatus;
}

interface FlowNode {
  id: string;
  account: string;
  bank: string;
  x: number;
  y: number;
}

interface FlowEdge {
  from: string;
  to: string;
  amount: number;
  time: string;
}

export function FundControl() {
  const [activeTab, setActiveTab] = useState<TabType>('initiate');
  const [controlType, setControlType] = useState<ControlType>('account');
  const [zoomLevel, setZoomLevel] = useState(100);
  const [showTransactionDetail, setShowTransactionDetail] = useState<Transaction | null>(null);
  
  // 查控表单
  const [searchForm, setSearchForm] = useState({
    account: '',
    name: '',
    idCard: '',
    dateFrom: '',
    dateTo: '',
  });

  // 流水筛选
  const [filterAmount, setFilterAmount] = useState('');
  const [filterDate, setFilterDate] = useState('');

  // 涉案账户信息
  const accounts: Account[] = [
    {
      id: 1,
      accountNumber: '6222 **** **** 1234',
      bank: '中国工商银行',
      balance: 158000,
      status: 'normal',
      holder: '张某某',
    },
    {
      id: 2,
      accountNumber: '6228 **** **** 5678',
      bank: '中国建设银行',
      balance: 0,
      status: 'frozen',
      holder: '张某某',
    },
    {
      id: 3,
      accountNumber: '6225 **** **** 9012',
      bank: '中国农业银行',
      balance: 25000,
      status: 'normal',
      holder: '李某',
    },
  ];

  // 资金流水
  const [transactions, setTransactions] = useState<Transaction[]>([
    {
      id: 1,
      time: '2026-02-10 02:35:18',
      amount: 150000,
      counterparty: '王某',
      counterpartyAccount: '6217 **** **** 3456',
      type: 'out',
      remark: '转账',
      suspicious: true,
      suspiciousReason: '深夜大额转账',
      checkStatus: 'unchecked',
    },
    {
      id: 2,
      time: '2026-02-10 02:15:42',
      amount: 200000,
      counterparty: '赵某某',
      counterpartyAccount: '6222 **** **** 7890',
      type: 'in',
      remark: '收款',
      suspicious: true,
      suspiciousReason: '深夜大额入账',
      checkStatus: 'unchecked',
    },
    {
      id: 3,
      time: '2026-02-09 23:28:55',
      amount: 80000,
      counterparty: '孙某',
      counterpartyAccount: '6228 **** **** 2345',
      type: 'out',
      remark: '转账',
      suspicious: true,
      suspiciousReason: '频繁大额转账（当日第5笔）',
      checkStatus: 'unchecked',
    },
    {
      id: 4,
      time: '2026-02-09 18:45:20',
      amount: 5000,
      counterparty: '周某某',
      counterpartyAccount: '6225 **** **** 6789',
      type: 'in',
      remark: '收款',
      suspicious: false,
      checkStatus: 'unchecked',
    },
    {
      id: 5,
      time: '2026-02-09 14:30:10',
      amount: 50000,
      counterparty: '吴某',
      counterpartyAccount: '6217 **** **** 4567',
      type: 'out',
      remark: '转账',
      suspicious: true,
      suspiciousReason: '频繁大额转账（当日第4笔）',
      checkStatus: 'checked',
    },
  ]);

  // 资金流向图谱
  const flowNodes: FlowNode[] = [
    { id: 'n1', account: '6222****1234（张某某）', bank: '工商银行', x: 200, y: 200 },
    { id: 'n2', account: '6217****3456（王某）', bank: '招商银行', x: 500, y: 100 },
    { id: 'n3', account: '6222****7890（赵某某）', bank: '工商银行', x: 500, y: 300 },
    { id: 'n4', account: '6228****2345（孙某）', bank: '建设银行', x: 800, y: 150 },
    { id: 'n5', account: '境外账户', bank: '境外', x: 800, y: 250 },
  ];

  const flowEdges: FlowEdge[] = [
    { from: 'n3', to: 'n1', amount: 200000, time: '02-10 02:15' },
    { from: 'n1', to: 'n2', amount: 150000, time: '02-10 02:35' },
    { from: 'n1', to: 'n3', amount: 80000, time: '02-09 23:28' },
    { from: 'n2', to: 'n4', amount: 120000, time: '02-10 08:20' },
    { from: 'n4', to: 'n5', amount: 100000, time: '02-10 10:15' },
  ];

  const filteredTransactions = transactions.filter(t => {
    const matchAmount = !filterAmount || Math.abs(t.amount) >= parseFloat(filterAmount);
    const matchDate = !filterDate || t.time.includes(filterDate);
    return matchAmount && matchDate;
  });

  const getAccountStatusBadge = (status: Account['status']) => {
    const styles = {
      normal: 'bg-[#10B981] text-white',
      frozen: 'bg-[#DC2626] text-white',
      closed: 'bg-[#6B7280] text-white',
    };
    const labels = {
      normal: '正常',
      frozen: '已冻结',
      closed: '已销户',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-bold ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const handleStartControl = () => {
    if (!searchForm.account && !searchForm.idCard) {
      alert('请至少输入涉案账户或身份证号');
      return;
    }
    alert('正在启动查控，自动对接数据源获取数据...');
    setActiveTab('result');
  };

  const handleExportTransactions = () => {
    alert('正在导出资金流水数据...');
  };

  const handleUpdateCheckStatus = (id: number, status: TransactionStatus) => {
    setTransactions(transactions.map(t => 
      t.id === id ? { ...t, checkStatus: status } : t
    ));
  };

  const formatAmount = (amount: number, type: 'in' | 'out') => {
    const formatted = amount.toLocaleString('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return type === 'in' ? `+¥${formatted}` : `-¥${formatted}`;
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
              查控发起
            </button>
            <button
              onClick={() => setActiveTab('result')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'result'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              查控结果
            </button>
          </div>
        </div>

        <div className="p-4">
          {/* 查控发起页 */}
          {activeTab === 'initiate' && (
            <div className="max-w-4xl mx-auto">
              <div className="border border-[#E5E7EB] rounded-sm p-6">
                <h3 className="text-base font-bold text-[#1F2937] mb-6">资金查控发起</h3>

                <div className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-[#1F2937] mb-2">
                        涉案账户
                      </label>
                      <input
                        type="text"
                        value={searchForm.account}
                        onChange={(e) => setSearchForm({ ...searchForm, account: e.target.value })}
                        placeholder="请输入银行账户号"
                        className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-bold text-[#1F2937] mb-2">
                        嫌疑人姓名
                      </label>
                      <input
                        type="text"
                        value={searchForm.name}
                        onChange={(e) => setSearchForm({ ...searchForm, name: e.target.value })}
                        placeholder="请输入嫌疑人姓名"
                        className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      身份证号 <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="text"
                      value={searchForm.idCard}
                      onChange={(e) => setSearchForm({ ...searchForm, idCard: e.target.value })}
                      placeholder="请输入身份证号"
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      查控时间范围
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      <input
                        type="date"
                        value={searchForm.dateFrom}
                        onChange={(e) => setSearchForm({ ...searchForm, dateFrom: e.target.value })}
                        className="px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                      />
                      <input
                        type="date"
                        value={searchForm.dateTo}
                        onChange={(e) => setSearchForm({ ...searchForm, dateTo: e.target.value })}
                        className="px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-3">
                      查控类型
                    </label>
                    <div className="flex gap-6">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="controlType"
                          value="account"
                          checked={controlType === 'account'}
                          onChange={(e) => setControlType(e.target.value as ControlType)}
                          className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                        />
                        <span className="text-sm text-[#1F2937]">账户查询</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="controlType"
                          value="flow"
                          checked={controlType === 'flow'}
                          onChange={(e) => setControlType(e.target.value as ControlType)}
                          className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                        />
                        <span className="text-sm text-[#1F2937]">流水查询</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="controlType"
                          value="trace"
                          checked={controlType === 'trace'}
                          onChange={(e) => setControlType(e.target.value as ControlType)}
                          className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                        />
                        <span className="text-sm text-[#1F2937]">流向追踪</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E5E7EB]">
                    <button
                      onClick={handleStartControl}
                      className="w-full px-4 py-3 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2 font-bold"
                    >
                      <Search size={16} />
                      一键查控
                    </button>
                    <div className="flex items-center justify-center gap-2 mt-3 text-xs text-[#3B82F6]">
                      <Target size={14} />
                      自动对接数据源获取数据，查控结果实时展示
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 查控结果页 */}
          {activeTab === 'result' && (
            <div>
              {/* 顶部操作栏 */}
              <div className="bg-[#F9FAFB] rounded p-4 mb-4 border border-[#E5E7EB]">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Filter size={16} className="text-[#6B7280]" />
                    <span className="text-sm text-[#1F2937] font-bold">筛选条件：</span>
                  </div>
                  <input
                    type="number"
                    placeholder="最低金额"
                    value={filterAmount}
                    onChange={(e) => setFilterAmount(e.target.value)}
                    className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                  />
                  <input
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                  />
                  <div className="flex-1"></div>
                  <button
                    onClick={handleExportTransactions}
                    className="px-4 py-2 bg-[#10B981] text-white text-sm rounded hover:bg-[#059669] transition-colors flex items-center gap-2 font-bold"
                  >
                    <Download size={16} />
                    批量导出
                  </button>
                </div>
              </div>

              {/* 三分栏布局 */}
              <div className="grid grid-cols-12 gap-4">
                {/* 左侧：涉案账户信息 */}
                <div className="col-span-3">
                  <div className="border border-[#E5E7EB] rounded-sm">
                    <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB]">
                      <h4 className="text-sm font-bold text-[#1F2937]">涉案账户信息</h4>
                    </div>
                    <div className="p-3 space-y-3 max-h-[700px] overflow-y-auto">
                      {accounts.map((account) => (
                        <div key={account.id} className="border border-[#E5E7EB] rounded-sm p-3 bg-white">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <CreditCard size={16} className="text-[#3B82F6]" />
                              <span className="text-xs font-bold text-[#1F2937]">{account.holder}</span>
                            </div>
                            {getAccountStatusBadge(account.status)}
                          </div>

                          <div className="space-y-2">
                            <div className="border-b border-[#E5E7EB] pb-2">
                              <div className="text-xs text-[#6B7280]">账户号</div>
                              <div className="text-sm font-bold text-[#1F2937]">{account.accountNumber}</div>
                            </div>

                            <div className="border-b border-[#E5E7EB] pb-2">
                              <div className="text-xs text-[#6B7280]">开户银行</div>
                              <div className="text-sm text-[#1F2937] flex items-center gap-1">
                                <Building2 size={12} className="text-[#3B82F6]" />
                                {account.bank}
                              </div>
                            </div>

                            <div>
                              <div className="text-xs text-[#6B7280]">账户余额</div>
                              <div className={`text-base font-bold ${
                                account.balance > 100000 ? 'text-[#DC2626]' : 'text-[#1F2937]'
                              }`}>
                                ¥{account.balance.toLocaleString('zh-CN', {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 中间：资金流水列表 */}
                <div className="col-span-6">
                  <div className="border border-[#E5E7EB] rounded-sm">
                    <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB]">
                      <h4 className="text-sm font-bold text-[#1F2937]">资金流水明细</h4>
                    </div>
                    <div className="max-h-[700px] overflow-y-auto">
                      <table className="w-full text-sm">
                        <thead className="sticky top-0 bg-[#F9FAFB] border-b border-[#E5E7EB]">
                          <tr>
                            <th className="text-left py-3 px-4 text-[#1F2937] font-bold">交易时间</th>
                            <th className="text-left py-3 px-4 text-[#1F2937] font-bold">交易金额</th>
                            <th className="text-left py-3 px-4 text-[#1F2937] font-bold">交易对手</th>
                            <th className="text-left py-3 px-4 text-[#1F2937] font-bold">交易备注</th>
                            <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredTransactions.map((transaction) => (
                            <tr 
                              key={transaction.id} 
                              className={`border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors ${
                                transaction.suspicious ? 'bg-[#FEF2F2]' : ''
                              }`}
                            >
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-1 text-xs text-[#6B7280]">
                                  <Clock size={12} />
                                  {transaction.time}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className={`font-bold flex items-center gap-1 ${
                                  transaction.type === 'in' ? 'text-[#10B981]' : 'text-[#DC2626]'
                                }`}>
                                  {transaction.type === 'in' ? (
                                    <TrendingUp size={14} />
                                  ) : (
                                    <TrendingDown size={14} />
                                  )}
                                  {formatAmount(transaction.amount, transaction.type)}
                                </div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="text-[#1F2937] font-bold">{transaction.counterparty}</div>
                                <div className="text-xs text-[#6B7280]">{transaction.counterpartyAccount}</div>
                              </td>
                              <td className="py-3 px-4">
                                <div className="text-[#6B7280]">{transaction.remark}</div>
                                {transaction.suspicious && (
                                  <div className="flex items-center gap-1 mt-1">
                                    <AlertTriangle size={12} className="text-[#DC2626]" />
                                    <span className="text-xs text-[#DC2626] font-bold">
                                      {transaction.suspiciousReason}
                                    </span>
                                  </div>
                                )}
                              </td>
                              <td className="py-3 px-4">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => setShowTransactionDetail(transaction)}
                                    className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1"
                                  >
                                    <Eye size={14} />
                                    详情
                                  </button>
                                  {transaction.suspicious && (
                                    <select
                                      value={transaction.checkStatus}
                                      onChange={(e) => handleUpdateCheckStatus(transaction.id, e.target.value as TransactionStatus)}
                                      className="px-2 py-1 border border-[#E5E7EB] rounded-sm text-xs focus:outline-none focus:border-[#3B82F6]"
                                    >
                                      <option value="unchecked">未核查</option>
                                      <option value="checked">已核查</option>
                                    </select>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* 右侧：资金流向图谱 */}
                <div className="col-span-3">
                  <div className="border border-[#E5E7EB] rounded-sm">
                    <div className="p-3 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
                      <h4 className="text-sm font-bold text-[#1F2937]">资金流向图谱</h4>
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))}
                          className="p-1 bg-white border border-[#E5E7EB] rounded hover:bg-[#F9FAFB]"
                        >
                          <ZoomOut size={12} />
                        </button>
                        <span className="text-xs text-[#6B7280] w-10 text-center">{zoomLevel}%</span>
                        <button
                          onClick={() => setZoomLevel(Math.min(200, zoomLevel + 10))}
                          className="p-1 bg-white border border-[#E5E7EB] rounded hover:bg-[#F9FAFB]"
                        >
                          <ZoomIn size={12} />
                        </button>
                      </div>
                    </div>

                    <div className="p-3 bg-[#F9FAFB] overflow-auto" style={{ height: '600px' }}>
                      <svg
                        width="300"
                        height="500"
                        className="bg-white border border-[#E5E7EB] rounded"
                        style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: 'top left' }}
                      >
                        {/* 绘制连线 */}
                        {flowEdges.map((edge, idx) => {
                          const fromNode = flowNodes.find(n => n.id === edge.from);
                          const toNode = flowNodes.find(n => n.id === edge.to);
                          if (!fromNode || !toNode) return null;

                          // 计算相对位置（缩小坐标）
                          const x1 = fromNode.x * 0.3;
                          const y1 = fromNode.y * 0.8;
                          const x2 = toNode.x * 0.3;
                          const y2 = toNode.y * 0.8;

                          return (
                            <g key={idx}>
                              <defs>
                                <marker
                                  id={`arrow-${idx}`}
                                  markerWidth="8"
                                  markerHeight="8"
                                  refX="6"
                                  refY="3"
                                  orient="auto"
                                >
                                  <polygon points="0 0, 8 3, 0 6" fill="#DC2626" />
                                </marker>
                              </defs>
                              <line
                                x1={x1}
                                y1={y1}
                                x2={x2}
                                y2={y2}
                                stroke="#DC2626"
                                strokeWidth="2"
                                markerEnd={`url(#arrow-${idx})`}
                              />
                              <text
                                x={(x1 + x2) / 2}
                                y={(y1 + y2) / 2 - 5}
                                fill="#DC2626"
                                fontSize="10"
                                fontWeight="bold"
                                textAnchor="middle"
                              >
                                ¥{(edge.amount / 10000).toFixed(1)}万
                              </text>
                              <text
                                x={(x1 + x2) / 2}
                                y={(y1 + y2) / 2 + 10}
                                fill="#6B7280"
                                fontSize="8"
                                textAnchor="middle"
                              >
                                {edge.time}
                              </text>
                            </g>
                          );
                        })}

                        {/* 绘制节点 */}
                        {flowNodes.map((node) => {
                          const x = node.x * 0.3;
                          const y = node.y * 0.8;
                          const isSource = node.id === 'n1';
                          const isOverseas = node.id === 'n5';

                          return (
                            <g key={node.id} style={{ cursor: 'pointer' }}>
                              <circle
                                cx={x}
                                cy={y}
                                r="20"
                                fill={isOverseas ? '#DC2626' : isSource ? '#3B82F6' : '#10B981'}
                                stroke="#fff"
                                strokeWidth="2"
                              />
                              <text
                                x={x}
                                y={y + 35}
                                fill="#1F2937"
                                fontSize="9"
                                fontWeight="bold"
                                textAnchor="middle"
                              >
                                {node.account}
                              </text>
                              <text
                                x={x}
                                y={y + 48}
                                fill="#6B7280"
                                fontSize="8"
                                textAnchor="middle"
                              >
                                {node.bank}
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    <div className="p-3 bg-[#EFF6FF] border-t border-[#3B82F6]">
                      <div className="text-xs text-[#1F2937] mb-2 font-bold">图例说明</div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <div className="w-3 h-3 rounded-full bg-[#3B82F6]"></div>
                          <span className="text-[#1F2937]">源头账户</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <div className="w-3 h-3 rounded-full bg-[#10B981]"></div>
                          <span className="text-[#1F2937]">中间账户</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs">
                          <div className="w-3 h-3 rounded-full bg-[#DC2626]"></div>
                          <span className="text-[#1F2937]">境外账户</span>
                        </div>
                      </div>
                      <div className="mt-2 pt-2 border-t border-[#3B82F6] text-xs text-[#6B7280]">
                        支持追溯源头、追踪去向、缩放钻取
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 交易详情弹窗 */}
      {showTransactionDetail && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[600px]">
            <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1F2937]">交易详情</h3>
              <button
                onClick={() => setShowTransactionDetail(null)}
                className="text-[#6B7280] hover:text-[#1F2937] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              {/* 可疑交易警告 */}
              {showTransactionDetail.suspicious && (
                <div className="mb-4 border border-[#DC2626] rounded-sm p-4 bg-[#FEF2F2]">
                  <div className="flex items-start gap-3">
                    <AlertTriangle size={20} className="text-[#DC2626] mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-sm font-bold text-[#DC2626] mb-1">AI检测到可疑交易</div>
                      <div className="text-xs text-[#1F2937]">
                        可疑原因：{showTransactionDetail.suspiciousReason}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 交易信息 */}
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-[#E5E7EB] rounded-sm p-3 bg-[#F9FAFB]">
                    <div className="text-xs text-[#6B7280] mb-1">交易时间</div>
                    <div className="text-sm font-bold text-[#1F2937] flex items-center gap-1">
                      <Calendar size={14} className="text-[#3B82F6]" />
                      {showTransactionDetail.time}
                    </div>
                  </div>

                  <div className="border border-[#E5E7EB] rounded-sm p-3 bg-[#F9FAFB]">
                    <div className="text-xs text-[#6B7280] mb-1">交易类型</div>
                    <div className={`text-sm font-bold ${
                      showTransactionDetail.type === 'in' ? 'text-[#10B981]' : 'text-[#DC2626]'
                    }`}>
                      {showTransactionDetail.type === 'in' ? '收款' : '转账'}
                    </div>
                  </div>
                </div>

                <div className="border border-[#E5E7EB] rounded-sm p-3 bg-[#F9FAFB]">
                  <div className="text-xs text-[#6B7280] mb-1">交易金额</div>
                  <div className={`text-2xl font-bold ${
                    showTransactionDetail.type === 'in' ? 'text-[#10B981]' : 'text-[#DC2626]'
                  }`}>
                    {formatAmount(showTransactionDetail.amount, showTransactionDetail.type)}
                  </div>
                </div>

                <div className="border border-[#E5E7EB] rounded-sm p-3 bg-[#F9FAFB]">
                  <div className="text-xs text-[#6B7280] mb-1">交易对手</div>
                  <div className="text-sm font-bold text-[#1F2937] flex items-center gap-1">
                    <User size={14} className="text-[#3B82F6]" />
                    {showTransactionDetail.counterparty}
                  </div>
                  <div className="text-xs text-[#6B7280] mt-1">
                    账户：{showTransactionDetail.counterpartyAccount}
                  </div>
                </div>

                <div className="border border-[#E5E7EB] rounded-sm p-3 bg-[#F9FAFB]">
                  <div className="text-xs text-[#6B7280] mb-1">交易备注</div>
                  <div className="text-sm text-[#1F2937]">{showTransactionDetail.remark}</div>
                </div>
              </div>

              {/* 核查状态 */}
              {showTransactionDetail.suspicious && (
                <div className="mt-4 pt-4 border-t border-[#E5E7EB]">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-[#1F2937]">核查状态：</span>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="checkStatus"
                          value="unchecked"
                          checked={showTransactionDetail.checkStatus === 'unchecked'}
                          onChange={(e) => {
                            handleUpdateCheckStatus(showTransactionDetail.id, e.target.value as TransactionStatus);
                            setShowTransactionDetail({
                              ...showTransactionDetail,
                              checkStatus: e.target.value as TransactionStatus,
                            });
                          }}
                          className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                        />
                        <span className="text-sm text-[#1F2937]">未核查</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="checkStatus"
                          value="checked"
                          checked={showTransactionDetail.checkStatus === 'checked'}
                          onChange={(e) => {
                            handleUpdateCheckStatus(showTransactionDetail.id, e.target.value as TransactionStatus);
                            setShowTransactionDetail({
                              ...showTransactionDetail,
                              checkStatus: e.target.value as TransactionStatus,
                            });
                          }}
                          className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                        />
                        <span className="text-sm text-[#1F2937]">已核查</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
