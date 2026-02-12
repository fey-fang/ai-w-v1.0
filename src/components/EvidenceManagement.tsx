import { useState } from 'react';
import { 
  Search, 
  Upload,
  Eye,
  Download,
  FileText,
  Image,
  Video,
  Mic,
  Link2,
  CheckCircle2,
  AlertTriangle,
  Filter,
  Share2
} from 'lucide-react';

type EvidenceType = 'document' | 'image' | 'video' | 'audio' | 'physical';

interface Evidence {
  id: number;
  name: string;
  type: EvidenceType;
  relatedCase: string;
  relatedSuspect: string;
  uploadTime: string;
  verified: boolean;
  chainPosition: number;
}

export function EvidenceManagement() {
  const [caseFilter, setCaseFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showChainView, setShowChainView] = useState(false);
  const [selectedCase, setSelectedCase] = useState('');

  const evidences: Evidence[] = [
    { 
      id: 1, 
      name: '银行转账记录_20260210.pdf', 
      type: 'document', 
      relatedCase: '20260210-001', 
      relatedSuspect: '张某某',
      uploadTime: '2026-02-10 14:30',
      verified: true,
      chainPosition: 1
    },
    { 
      id: 2, 
      name: '监控视频_中山路168号.mp4', 
      type: 'video', 
      relatedCase: '20260210-001', 
      relatedSuspect: '张某某',
      uploadTime: '2026-02-10 13:20',
      verified: true,
      chainPosition: 2
    },
    { 
      id: 3, 
      name: '嫌疑人通话录音.mp3', 
      type: 'audio', 
      relatedCase: '20260210-001', 
      relatedSuspect: '张某某,李某',
      uploadTime: '2026-02-10 12:15',
      verified: false,
      chainPosition: 3
    },
    { 
      id: 4, 
      name: '现场照片_001.jpg', 
      type: 'image', 
      relatedCase: '20260208-003', 
      relatedSuspect: '赵某某',
      uploadTime: '2026-02-08 16:40',
      verified: true,
      chainPosition: 1
    },
    { 
      id: 5, 
      name: '物证登记表_涉案手机.pdf', 
      type: 'physical', 
      relatedCase: '20260208-003', 
      relatedSuspect: '赵某某',
      uploadTime: '2026-02-08 15:30',
      verified: true,
      chainPosition: 2
    },
  ];

  // 证据链数据
  const evidenceChain = [
    { id: 1, name: '银行转账记录_20260210.pdf', type: 'document', relation: '证明资金流向' },
    { id: 2, name: '监控视频_中山路168号.mp4', type: 'video', relation: '证明嫌疑人出现时间地点' },
    { id: 3, name: '嫌疑人通话录音.mp3', type: 'audio', relation: '证明主观故意' },
    { id: 4, name: '涉案手机', type: 'physical', relation: '通讯工具证据' },
    { id: 5, name: '微信聊天记录截图.jpg', type: 'image', relation: '证明犯罪预谋' },
  ];

  const filteredEvidences = evidences.filter(ev => {
    const matchSearch = ev.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       ev.relatedSuspect.includes(searchTerm);
    const matchCase = !caseFilter || ev.relatedCase === caseFilter;
    const matchType = typeFilter === 'all' || ev.type === typeFilter;
    return matchSearch && matchCase && matchType;
  });

  const getTypeIcon = (type: EvidenceType) => {
    const icons = {
      document: FileText,
      image: Image,
      video: Video,
      audio: Mic,
      physical: FileText,
    };
    const Icon = icons[type];
    return <Icon size={16} className="text-[#3B82F6]" />;
  };

  const getTypeName = (type: EvidenceType) => {
    const names = {
      document: '电子文档',
      image: '图片证据',
      video: '视频证据',
      audio: '音频证据',
      physical: '实物证据',
    };
    return names[type];
  };

  const handleUploadEvidence = () => {
    alert('打开上传证据窗口');
  };

  const handleGenerateChain = (caseNumber: string) => {
    setSelectedCase(caseNumber);
    setShowChainView(true);
  };

  const handleVerifyEvidence = (id: number) => {
    alert(`证据校验：ID ${id}`);
  };

  const handleExportChain = () => {
    alert('正在导出证据链...');
  };

  return (
    <div className="p-4">
      {/* 顶部筛选栏 */}
      <div className="bg-white rounded p-4 mb-4 border border-[#E5E7EB]">
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="输入案件编号..."
            value={caseFilter}
            onChange={(e) => setCaseFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          />

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          >
            <option value="all">全部类型</option>
            <option value="document">电子文档</option>
            <option value="image">图片证据</option>
            <option value="video">视频证据</option>
            <option value="audio">音频证据</option>
            <option value="physical">实物证据</option>
          </select>

          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="text"
              placeholder="搜索证据名称或嫌疑人..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
            />
          </div>

          <button
            onClick={handleUploadEvidence}
            className="px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center gap-2 font-bold"
          >
            <Upload size={16} />
            上传证据
          </button>
        </div>
      </div>

      {/* 主内容区 */}
      {!showChainView ? (
        <div className="bg-white rounded border border-[#E5E7EB]">
          <div className="p-4 border-b border-[#E5E7EB]">
            <h3 className="text-base font-bold text-[#1F2937]">证据列表</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">证据名称</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">证据类型</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">关联案件</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">关联嫌疑人</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">上传时间</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">状态</th>
                  <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvidences.map((ev) => (
                  <tr key={ev.id} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(ev.type)}
                        <span className="text-[#1F2937] font-bold">{ev.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#6B7280]">{getTypeName(ev.type)}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleGenerateChain(ev.relatedCase)}
                        className="text-[#3B82F6] hover:text-[#2563EB] font-bold"
                      >
                        {ev.relatedCase}
                      </button>
                    </td>
                    <td className="py-3 px-4 text-[#1F2937]">{ev.relatedSuspect}</td>
                    <td className="py-3 px-4 text-[#6B7280]">{ev.uploadTime}</td>
                    <td className="py-3 px-4">
                      {ev.verified ? (
                        <span className="flex items-center gap-1 text-[#10B981]">
                          <CheckCircle2 size={14} />
                          已校验
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-[#F59E0B]">
                          <AlertTriangle size={14} />
                          待校验
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <button className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1">
                          <Eye size={14} />
                          查看
                        </button>
                        {!ev.verified && (
                          <button 
                            onClick={() => handleVerifyEvidence(ev.id)}
                            className="text-[#10B981] hover:text-[#059669] transition-colors flex items-center gap-1"
                          >
                            <CheckCircle2 size={14} />
                            校验
                          </button>
                        )}
                        <button className="text-[#6B7280] hover:text-[#1F2937] transition-colors flex items-center gap-1">
                          <Download size={14} />
                          下载
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded border border-[#E5E7EB]">
          <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
            <h3 className="text-base font-bold text-[#1F2937]">证据链：案件 {selectedCase}</h3>
            <div className="flex gap-2">
              <button
                onClick={handleExportChain}
                className="px-4 py-2 bg-[#10B981] text-white text-sm rounded hover:bg-[#059669] transition-colors flex items-center gap-2 font-bold"
              >
                <Download size={16} />
                导出证据链
              </button>
              <button
                onClick={() => setShowChainView(false)}
                className="px-4 py-2 bg-[#E5E7EB] text-[#1F2937] text-sm rounded hover:bg-[#D1D5DB] transition-colors font-bold"
              >
                返回列表
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* 证据链可视化 */}
            <div className="space-y-4">
              {evidenceChain.map((item, index) => (
                <div key={item.id}>
                  <div className="flex items-start gap-4">
                    {/* 序号标识 */}
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-full bg-[#3B82F6] text-white flex items-center justify-center font-bold">
                        {index + 1}
                      </div>
                      {index < evidenceChain.length - 1 && (
                        <div className="w-0.5 h-16 bg-[#3B82F6] mt-2"></div>
                      )}
                    </div>

                    {/* 证据信息 */}
                    <div className="flex-1 border border-[#E5E7EB] rounded-sm p-4 bg-[#F9FAFB]">
                      <div className="flex items-center gap-2 mb-2">
                        {getTypeIcon(item.type as EvidenceType)}
                        <span className="font-bold text-[#1F2937]">{item.name}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#6B7280]">
                        <Link2 size={14} className="text-[#3B82F6]" />
                        <span className="text-[#3B82F6] font-bold">证明关系：</span>
                        {item.relation}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 证据关联关系图 */}
            <div className="mt-6 border border-[#E5E7EB] rounded-sm p-4 bg-[#EFF6FF]">
              <h4 className="text-sm font-bold text-[#1F2937] mb-3">证据关联关系</h4>
              <div className="grid grid-cols-3 gap-4">
                <div className="border border-[#3B82F6] rounded-sm p-3 bg-white">
                  <div className="text-xs text-[#6B7280] mb-1">证据总数</div>
                  <div className="text-2xl font-bold text-[#3B82F6]">{evidenceChain.length}</div>
                </div>
                <div className="border border-[#10B981] rounded-sm p-3 bg-white">
                  <div className="text-xs text-[#6B7280] mb-1">已校验证据</div>
                  <div className="text-2xl font-bold text-[#10B981]">5</div>
                </div>
                <div className="border border-[#E5E7EB] rounded-sm p-3 bg-white">
                  <div className="text-xs text-[#6B7280] mb-1">关联嫌疑人</div>
                  <div className="text-2xl font-bold text-[#1F2937]">2</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
