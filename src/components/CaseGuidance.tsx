import { useState } from 'react';
import { 
  Search, 
  Download,
  FileText,
  BookOpen,
  Scale,
  AlertCircle,
  ChevronRight
} from 'lucide-react';

type CaseType = 'telecom-fraud' | 'online-gambling' | 'drug-crime' | 'theft' | 'cybercrime';

interface GuidanceContent {
  id: number;
  title: string;
  type: 'procedure' | 'law' | 'template';
  content: string;
  downloadUrl?: string;
}

export function CaseGuidance() {
  const [selectedCaseType, setSelectedCaseType] = useState<CaseType>('telecom-fraud');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAIRecommendation, setShowAIRecommendation] = useState(true);

  const caseTypes = [
    { id: 'telecom-fraud' as CaseType, name: '电信网络诈骗', icon: '📱' },
    { id: 'online-gambling' as CaseType, name: '网络赌博', icon: '🎰' },
    { id: 'drug-crime' as CaseType, name: '毒品犯罪', icon: '⚠️' },
    { id: 'theft' as CaseType, name: '盗窃案件', icon: '🔒' },
    { id: 'cybercrime' as CaseType, name: '网络犯罪', icon: '💻' },
  ];

  const guidanceData: Record<CaseType, GuidanceContent[]> = {
    'telecom-fraud': [
      {
        id: 1,
        title: '电信网络诈骗案件办案流程',
        type: 'procedure',
        content: `一、立案阶段
1. 接警受理：110报警平台接警，初步核实被害人信息
2. 立案审查：审查是否符合立案条件，涉案金额、证据材料等
3. 立案决定：符合条件的依法立案，制作立案决定书

二、侦查阶段
1. 证据收集：调取通话记录、转账记录、聊天记录等电子证据
2. 资金查控：及时冻结涉案账户，追踪资金流向
3. 嫌疑人查缉：通过技术侦查手段锁定嫌疑人身份和位置
4. 抓捕行动：制定抓捕方案，依法实施抓捕

三、审查起诉阶段
1. 案件移送：侦查终结后移送检察机关审查起诉
2. 补充侦查：根据检察机关要求补充完善证据
3. 起诉决定：检察机关决定提起公诉

四、审判阶段
1. 法院审理：配合法院开庭审理
2. 判决执行：判决生效后执行`,
      },
      {
        id: 2,
        title: '相关法律依据',
        type: 'law',
        content: `《中华人民共和国刑法》

第二百六十六条【诈骗罪】
诈骗公私财物，数额较大的，处三年以下有期徒刑、拘役或者管制，并处或者单处罚金；数额巨大或者有其他严重情节的，处三年以上十年以下有期徒刑，并处罚金；数额特别巨大或者有其他特别严重情节的，处十年以上有期徒刑或者无期徒刑，并处罚金或者没收财产。

《最高人民法院、最高人民检察院关于办理诈骗刑事案件具体应用法律若干问题的解释》

第一条 诈骗公私财物价值三千元至一万元以上、三万元至十万元以上、五十万元以上的，应当分别认定为刑法第二百六十六条规定的"数额较大"、"数额巨大"、"数额特别巨大"。

第五条 诈骗未遂，以数额巨大的财物为诈骗目标的，或者具有其他严重情节的，应当定罪处罚。`,
      },
      {
        id: 3,
        title: '立案决定书模板',
        type: 'template',
        content: `立案决定书

（文号）

根据《中华人民共和国刑事诉讼法》第一百一十二条之规定，经审查认为：

【案件基本情况】
被害人XXX于XXXX年XX月XX日报案称，其于XXXX年XX月XX日至XX月XX日期间，被犯罪嫌疑人以【诈骗方式】方式实施诈骗，造成经济损失人民币XXX元。

【立案理由】
经初步调查，该案件事实清楚，证据充分，符合诈骗罪立案标准。

决定对本案予以立案侦查。

办案单位：（盖章）
办案人员：
日期：XXXX年XX月XX日`,
        downloadUrl: '#',
      },
      {
        id: 4,
        title: '讯问笔录模板',
        type: 'template',
        content: `讯问笔录

讯问时间：XXXX年XX月XX日 XX:XX至XX:XX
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
记录人签名：`,
        downloadUrl: '#',
      },
    ],
    'online-gambling': [
      {
        id: 1,
        title: '网络赌博案件办案流程',
        type: 'procedure',
        content: `一、线索发现与立案
1. 线索来源：群众举报、网络巡查、案件串并
2. 初步调查：核实赌博平台、参赌人员、涉案金额
3. 立案决定：符合立案标准的依法立案

二、侦查取证
1. 电子取证：固定赌博平台数据、交易记录、聊天记录
2. 资金查控：冻结涉案账户，追踪资金流向
3. 调查询问：询问参赌人员、平台运营人员
4. 技术侦查：确定服务器位置、运营人员身份

三、抓捕与审查
1. 制定方案：统一部署，协同作战
2. 集中收网：同步抓捕主要犯罪嫌疑人
3. 审查起诉：完善证据链，移送起诉`,
      },
      {
        id: 2,
        title: '相关法律依据',
        type: 'law',
        content: `《中华人民共和国刑法》

第三百零三条【赌博罪；开设赌场罪】
以营利为目的，聚众赌博或者以赌博为业的，处三年以下有期徒刑、拘役或者管制，并处罚金。

开设赌场的，处五年以下有期徒刑、拘役或者管制，并处罚金；情节严重的，处五年以上十年以下有期徒刑，并处罚金。`,
      },
    ],
    'drug-crime': [],
    'theft': [],
    'cybercrime': [],
  };

  const currentGuidance = guidanceData[selectedCaseType] || [];

  const filteredGuidance = currentGuidance.filter(item => 
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getTypeIcon = (type: 'procedure' | 'law' | 'template') => {
    const icons = {
      procedure: <BookOpen size={16} className="text-[#3B82F6]" />,
      law: <Scale size={16} className="text-[#10B981]" />,
      template: <FileText size={16} className="text-[#F59E0B]" />,
    };
    return icons[type];
  };

  const getTypeName = (type: 'procedure' | 'law' | 'template') => {
    const names = {
      procedure: '办案流程',
      law: '法律依据',
      template: '文书模板',
    };
    return names[type];
  };

  const handleDownloadTemplate = (item: GuidanceContent) => {
    alert(`下载模板：${item.title}`);
  };

  return (
    <div className="p-4">
      {/* 顶部搜索栏 */}
      <div className="bg-white rounded p-4 mb-4 border border-[#E5E7EB]">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
          <input
            type="text"
            placeholder="搜索办案规范或文书模板..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          />
        </div>
      </div>

      {/* 主内容区 */}
      <div className="grid grid-cols-4 gap-4">
        {/* 左侧：案件类型导航 */}
        <div className="col-span-1">
          <div className="bg-white rounded border border-[#E5E7EB]">
            <div className="p-4 border-b border-[#E5E7EB]">
              <h3 className="text-sm font-bold text-[#1F2937]">案件类型</h3>
            </div>
            <div className="p-2">
              {caseTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedCaseType(type.id)}
                  className={`w-full flex items-center justify-between px-3 py-3 rounded-sm text-sm transition-colors mb-1 ${
                    selectedCaseType === type.id
                      ? 'bg-[#3B82F6] text-white font-bold'
                      : 'text-[#1F2937] hover:bg-[#F9FAFB]'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{type.icon}</span>
                    <span>{type.name}</span>
                  </div>
                  {selectedCaseType === type.id && <ChevronRight size={16} />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 右侧：规范内容区 */}
        <div className="col-span-3 relative">
          <div className="bg-white rounded border border-[#E5E7EB]">
            <div className="p-4 border-b border-[#E5E7EB]">
              <h3 className="text-base font-bold text-[#1F2937]">
                {caseTypes.find(t => t.id === selectedCaseType)?.name} 办案规范
              </h3>
            </div>

            <div className="p-4">
              {filteredGuidance.length > 0 ? (
                <div className="space-y-4">
                  {filteredGuidance.map((item) => (
                    <div key={item.id} className="border border-[#E5E7EB] rounded-sm">
                      <div className="p-4 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {getTypeIcon(item.type)}
                          <span className="font-bold text-[#1F2937]">{item.title}</span>
                          <span className="text-xs px-2 py-1 bg-white border border-[#E5E7EB] rounded text-[#6B7280]">
                            {getTypeName(item.type)}
                          </span>
                        </div>
                        {item.type === 'template' && (
                          <button
                            onClick={() => handleDownloadTemplate(item)}
                            className="px-3 py-1 bg-[#3B82F6] text-white text-xs rounded hover:bg-[#2563EB] transition-colors flex items-center gap-1 font-bold"
                          >
                            <Download size={14} />
                            下载模板
                          </button>
                        )}
                      </div>
                      <div className="p-4">
                        <pre className="text-xs text-[#1F2937] whitespace-pre-wrap font-sans leading-relaxed">
                          {item.content}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-[#6B7280]">
                  <FileText size={48} className="mx-auto mb-4 opacity-50" />
                  <div className="text-sm">该案件类型的办案规范正在整理中...</div>
                </div>
              )}
            </div>
          </div>

          {/* AI推送提示 */}
          {showAIRecommendation && (
            <div className="absolute top-4 right-4 w-64 bg-[#EFF6FF] border border-[#3B82F6] rounded-lg shadow-lg p-4 z-10">
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <AlertCircle size={16} className="text-[#3B82F6]" />
                  <span className="text-sm font-bold text-[#3B82F6]">AI智能推送</span>
                </div>
                <button
                  onClick={() => setShowAIRecommendation(false)}
                  className="text-[#6B7280] hover:text-[#1F2937] transition-colors"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
              <div className="text-xs text-[#1F2937] mb-3">
                检测到您正在办理案件 <span className="font-bold text-[#3B82F6]">20260210-001</span>（电信网络诈骗），为您推荐相关办案规范：
              </div>
              <div className="space-y-2">
                <button className="w-full text-left px-2 py-1 bg-white border border-[#3B82F6] rounded-sm text-xs text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white transition-colors">
                  立案决定书模板
                </button>
                <button className="w-full text-left px-2 py-1 bg-white border border-[#3B82F6] rounded-sm text-xs text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white transition-colors">
                  讯问笔录模板
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
