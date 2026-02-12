import { useState } from 'react';
import { 
  HelpCircle, 
  Search, 
  Book, 
  FileText, 
  Download,
  ChevronRight,
  ChevronDown,
  Home,
  Briefcase,
  Database,
  BarChart3
} from 'lucide-react';

interface HelpItem {
  id: number;
  title: string;
  content: string;
  category: string;
}

interface Category {
  id: string;
  name: string;
  icon: any;
  items: HelpItem[];
}

export function HelpCenter() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('basic');
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const [selectedItem, setSelectedItem] = useState<HelpItem | null>(null);

  const categories: Category[] = [
    {
      id: 'basic',
      name: '基础操作',
      icon: Home,
      items: [
        {
          id: 1,
          title: '如何登录系统',
          content: '1. 打开系统登录页面\n2. 输入用户名和密码\n3. 输入验证码\n4. 选择登录角色（基层民警、指挥决策人员、研判人员、管理员）\n5. 点击"登录"按钮\n\n注意事项：\n• 请使用公安内网专用账号登录\n• 密码长度不能少于6位\n• 验证码区分大小写\n• 可勾选"记住密码"选项（仅限内网环境）',
          category: '基础操作',
        },
        {
          id: 2,
          title: '如何修改密码',
          content: '1. 登录系统后，点击右上角用户头像\n2. 选择"个人设置"\n3. 点击"修改密码"\n4. 输入原密码\n5. 输入新密码并确认\n6. 点击"确认修改"\n\n密码要求：\n• 长度不少于8位\n• 包含大小写字母、数字和特殊字符\n• 不能与最近3次使用的密码相同',
          category: '基础操作',
        },
        {
          id: 3,
          title: '工作台使用指南',
          content: '工作台是系统的首页，展示您的日常工作概览：\n\n1. 待办事项：显示需要处理的线索、案件等\n2. 快捷入口：快速访问常用功能模块\n3. 数据概览：实时展示关键业务数据\n4. 预警提醒：系统自动推送的重要提醒\n\n操作建议：\n• 每天登录后先查看待办事项\n• 使用快捷入口提高工作效率\n• 关注预警提醒，及时处理紧急事项',
          category: '基础操作',
        },
      ],
    },
    {
      id: 'business',
      name: '业务办理',
      icon: Briefcase,
      items: [
        {
          id: 4,
          title: '智能笔录操作指引',
          content: '智能笔录支持语音转写和手动输入两种方式：\n\n语音录入：\n1. 点击"智能笔录"进入功能页\n2. 点击麦克风图标开始录音\n3. 系统自动将语音转换为文字\n4. 点击停止录音\n5. 检查并编辑转写内容\n6. 点击"保存草稿"或"提交"\n\n手动输入：\n1. 直接在文本框中输入笔录内容\n2. 支持复制粘贴\n3. 保存或提交笔录\n\n注意事项：\n• 录音环境要安静，保证转写准确性\n• 提交前仔细核对内容\n• 提交后数据会同步至桌面端',
          category: '业务办理',
        },
        {
          id: 5,
          title: '线索核查流程',
          content: '线索核查完整流程：\n\n1. 接收线索\n   • 在"线索处置"页面查看待核查线索\n   • 系统会推送线索通知\n\n2. 核查线索\n   • 点击线索查看详情\n   • 了解线索来源、内容、时间等信息\n   • 根据实际情况开展核查工作\n\n3. 提交核查结果\n   • 选择"有效线索"或"无效线索"\n   • 填写核查说明\n   • 上传相关附件（照片、文档等）\n   • 点击"提交核查结果"\n\n4. AI辅助\n   • 系统会对线索进行AI分析\n   • 提供关联线索推荐\n   • 智能评估线索价值',
          category: '业务办理',
        },
        {
          id: 6,
          title: '证据链管理说明',
          content: '证据链管理功能帮助您规范管理案件证据：\n\n1. 证据录入\n   • 选择证据类型（物证、书证、视听资料等）\n   • 上传证据文件\n   • 填写证据描述\n   • 记录取证时间、地点、人员\n\n2. 证据审核\n   • 系统自动检查证据完整性\n   • AI分析证据关联性\n   • 标注证据风险点\n\n3. 证据链构建\n   • 系统自动构建证据链图谱\n   • 可视化展示证据关系\n   • 识别证据缺口\n\n4. 证据导出\n   • 支持批量导出\n   • 自动生成证据清单\n   • 符合法律规范要求',
          category: '业务办理',
        },
        {
          id: 7,
          title: '资金查控操作',
          content: '资金查控功能帮助您快速追踪涉案资金：\n\n1. 发起查控\n   • 输入涉案账户或嫌疑人身份证号\n   • 选择查控类型（账户查询/流水查询/流向追踪）\n   • 设置查控时间范围\n   • 点击"一键查控"\n\n2. 查看结果\n   • 左侧：涉案账户信息（余额、状态等）\n   • 中间：资金流水明细\n   • 右侧：资金流向图谱\n\n3. AI可疑交易标记\n   • 系统自动标记可疑交易（标红显示）\n   • 显示可疑原因（深夜交易、频繁大额等）\n   • 支持标记核查状态\n\n4. 数据导出\n   • 支持筛选和批量导出\n   • 生成资金流向报告',
          category: '业务办理',
        },
      ],
    },
    {
      id: 'data',
      name: '数据管理',
      icon: Database,
      items: [
        {
          id: 8,
          title: '数据源接入指南',
          content: '数据源接入帮助您整合各类业务数据：\n\n1. 新增数据源\n   • 点击"数据源管理"\n   • 选择"新增数据源"\n   • 填写数据源信息（名称、类型、接口地址等）\n   • 配置访问凭证\n   • 测试连接\n\n2. 数据源类型\n   • 数据库：MySQL、Oracle、SQL Server等\n   • API接口：RESTful API、SOAP等\n   • 文件：Excel、CSV、JSON等\n   • 第三方系统：银行、运营商、互联网平台等\n\n3. 数据同步\n   • 配置同步策略（实时/定时）\n   • 设置数据映射规则\n   • 启动自动同步\n\n4. 监控管理\n   • 查看数据源状态\n   • 监控同步日志\n   • 处理异常告警',
          category: '数据管理',
        },
        {
          id: 9,
          title: '数据导出使用说明',
          content: '系统支持多种格式的数据导出：\n\n1. 导出步骤\n   • 在需要导出的页面点击"导出"按钮\n   • 选择导出格式（Excel、Word、PDF）\n   • 等待系统生成文件\n   • 文件自动下载到本地\n\n2. 格式说明\n   • Excel：适用于数据分析，保留原始数据结构\n   • Word：适用于报告编写，包含图表和说明\n   • PDF：适用于打印归档，固定格式不可编辑\n\n3. 导出范围\n   • 当前页数据：导出当前显示的数据\n   • 全部数据：导出所有符合条件的数据\n   • 自定义：选择特定字段或时间范围\n\n4. 注意事项\n   • 大量数据导出可能需要较长时间\n   • 导出文件包含敏感信息，注意保密',
          category: '数据管理',
        },
      ],
    },
    {
      id: 'analysis',
      name: '研判分析',
      icon: BarChart3,
      items: [
        {
          id: 10,
          title: 'AI研判功能说明',
          content: 'AI研判帮助您快速分析案件线索：\n\n1. 发起研判\n   • 点击"智能研判"功能\n   • 输入研判对象（人员、案件、线索等）\n   • 选择研判类型\n   • 点击"开始研判"\n\n2. 研判结果\n   • 人员画像：基本信息、社会关系、活动轨迹\n   • 关系图谱：可视化展示关联关系\n   • 风险评估：AI自动评估风险等级\n   • 线索推送：推荐相关线索\n\n3. 协同研判\n   • 邀请其他人员参与研判\n   • 实时共享研判结果\n   • 在线讨论和标注\n\n4. 研判报告\n   • 自动生成研判报告\n   • 支持导出和打印\n   • 可作为办案依据',
          category: '研判分析',
        },
        {
          id: 11,
          title: '数据统计分析',
          content: '数据统计分析提供多维度的数据洞察：\n\n1. 统计概览\n   • 案件总量统计\n   • 办案进度统计\n   • 线索核查统计\n   • 数据源接入统计\n\n2. 趋势分析\n   • 时间趋势图（日、周、月、年）\n   • 案件类型分布\n   • 区域分布热力图\n\n3. 对比分析\n   • 同比/环比对比\n   • 多维度交叉分析\n   • 警力效能分析\n\n4. 自定义报表\n   • 选择统计维度\n   • 设置筛选条件\n   • 生成可视化图表\n   • 导出分析报告',
          category: '研判分析',
        },
      ],
    },
  ];

  const filteredCategories = categories.map(category => ({
    ...category,
    items: category.items.filter(item =>
      !searchText ||
      item.title.toLowerCase().includes(searchText.toLowerCase()) ||
      item.content.toLowerCase().includes(searchText.toLowerCase())
    ),
  }));

  const currentCategory = filteredCategories.find(c => c.id === selectedCategory);

  const toggleItem = (id: number) => {
    if (expandedItems.includes(id)) {
      setExpandedItems(expandedItems.filter(i => i !== id));
    } else {
      setExpandedItems([...expandedItems, id]);
    }
  };

  const manuals = [
    { id: 1, name: '系统操作手册', size: '2.5 MB', format: 'PDF' },
    { id: 2, name: '业务办理指南', size: '3.2 MB', format: 'PDF' },
    { id: 3, name: 'AI研判使用说明', size: '1.8 MB', format: 'PDF' },
    { id: 4, name: '常见问题解答', size: '0.9 MB', format: 'PDF' },
  ];

  return (
    <div className="p-4">
      <div className="bg-white rounded border border-[#E5E7EB] flex" style={{ height: 'calc(100vh - 120px)' }}>
        {/* 左侧分类导航 */}
        <div className="w-64 border-r border-[#E5E7EB] flex flex-col">
          <div className="p-4 border-b border-[#E5E7EB]">
            <div className="flex items-center gap-2 mb-3">
              <HelpCircle size={20} className="text-[#3B82F6]" />
              <h2 className="text-base font-bold text-[#1F2937]">帮助中心</h2>
            </div>
          </div>

          <div className="flex-1 overflow-auto p-2">
            {categories.map(category => {
              const Icon = category.icon;
              const itemCount = filteredCategories.find(c => c.id === category.id)?.items.length || 0;

              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`w-full px-3 py-2 rounded text-left flex items-center justify-between transition-colors mb-1 ${
                    selectedCategory === category.id
                      ? 'bg-[#EFF6FF] text-[#3B82F6]'
                      : 'text-[#6B7280] hover:bg-[#F9FAFB]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Icon size={16} />
                    <span className="text-sm font-bold">{category.name}</span>
                  </div>
                  {itemCount > 0 && (
                    <span className="text-xs px-1.5 py-0.5 bg-[#3B82F6] text-white rounded-full">
                      {itemCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* 操作手册下载 */}
          <div className="p-4 border-t border-[#E5E7EB]">
            <div className="text-xs font-bold text-[#1F2937] mb-2">操作手册下载</div>
            <div className="space-y-2">
              {manuals.slice(0, 2).map(manual => (
                <button
                  key={manual.id}
                  onClick={() => alert(`正在下载：${manual.name}`)}
                  className="w-full px-3 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded text-left hover:border-[#3B82F6] hover:bg-[#EFF6FF] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Book size={12} className="text-[#3B82F6]" />
                    <span className="text-xs font-bold text-[#1F2937]">{manual.name}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#6B7280]">{manual.size}</span>
                    <Download size={12} className="text-[#3B82F6]" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧内容区 */}
        <div className="flex-1 flex flex-col">
          {/* 搜索框 */}
          <div className="p-4 border-b border-[#E5E7EB]">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
              <input
                type="text"
                placeholder="搜索帮助内容..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
              />
            </div>
          </div>

          {/* 帮助内容列表 */}
          <div className="flex-1 overflow-auto p-4">
            {currentCategory && currentCategory.items.length > 0 ? (
              <div className="space-y-3">
                {currentCategory.items.map(item => (
                  <div
                    key={item.id}
                    className="border border-[#E5E7EB] rounded-lg overflow-hidden hover:border-[#3B82F6] transition-colors"
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className="w-full px-4 py-3 bg-[#F9FAFB] flex items-center justify-between hover:bg-[#EFF6FF] transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <FileText size={16} className="text-[#3B82F6]" />
                        <span className="text-sm font-bold text-[#1F2937]">{item.title}</span>
                      </div>
                      {expandedItems.includes(item.id) ? (
                        <ChevronDown size={16} className="text-[#6B7280]" />
                      ) : (
                        <ChevronRight size={16} className="text-[#6B7280]" />
                      )}
                    </button>

                    {expandedItems.includes(item.id) && (
                      <div className="px-4 py-3 bg-white">
                        <div className="text-sm text-[#1F2937] whitespace-pre-line leading-relaxed">
                          {item.content}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-[#6B7280]">
                <HelpCircle size={48} className="mx-auto mb-4 opacity-30" />
                <p>暂无相关帮助内容</p>
              </div>
            )}
          </div>

          {/* 底部操作手册列表 */}
          <div className="p-4 border-t border-[#E5E7EB] bg-[#F9FAFB]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Book size={16} className="text-[#3B82F6]" />
                <span className="text-sm font-bold text-[#1F2937]">操作手册</span>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {manuals.map(manual => (
                <button
                  key={manual.id}
                  onClick={() => alert(`正在下载：${manual.name}`)}
                  className="px-3 py-2 bg-white border border-[#E5E7EB] rounded text-left hover:border-[#3B82F6] hover:bg-[#EFF6FF] transition-colors"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <FileText size={14} className="text-[#3B82F6]" />
                    <span className="text-xs font-bold text-[#1F2937] truncate">
                      {manual.name}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#6B7280]">{manual.format} • {manual.size}</span>
                    <Download size={12} className="text-[#3B82F6]" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
