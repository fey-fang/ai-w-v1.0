import { useState } from 'react';
import { 
  Search, 
  Eye,
  MapPin,
  Users,
  Bell,
  FileText,
  AlertTriangle,
  CheckCircle2,
  X,
  User,
  Phone,
  Home,
  Calendar
} from 'lucide-react';

type PersonTag = 'drug' | 'theft' | 'fraud' | 'violence' | 'gambling';
type ControlStatus = 'controlled' | 'warning' | 'normal';

interface Suspect {
  id: number;
  name: string;
  idCard: string;
  tags: PersonTag[];
  controlStatus: ControlStatus;
  controlMeasures: string[];
  relatedCases: string[];
  address: string;
  phone: string;
  lastSeen: string;
}

interface RelatedPerson {
  id: number;
  name: string;
  relation: string;
  riskLevel: string;
}

export function SuspectManagement() {
  const [tagFilter, setTagFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showTrackingMap, setShowTrackingMap] = useState(false);
  const [showRelatedPersons, setShowRelatedPersons] = useState(false);
  const [selectedSuspect, setSelectedSuspect] = useState<Suspect | null>(null);

  const suspects: Suspect[] = [
    {
      id: 1,
      name: '张某某',
      idCard: '320123199001011234',
      tags: ['fraud', 'gambling'],
      controlStatus: 'controlled',
      controlMeasures: ['定期报到', '限制出境', '通信监控'],
      relatedCases: ['20260210-001', '20260205-012'],
      address: '江苏省南京市玄武区中山路168号',
      phone: '138****0001',
      lastSeen: '2026-02-10 14:30'
    },
    {
      id: 2,
      name: '李某',
      idCard: '320105198805052345',
      tags: ['theft'],
      controlStatus: 'warning',
      controlMeasures: ['社区监控'],
      relatedCases: ['20260205-012'],
      address: '江苏省南京市建邺区河西大街88号',
      phone: '139****0002',
      lastSeen: '2026-02-09 18:20'
    },
    {
      id: 3,
      name: '赵某某',
      idCard: '320106199203153456',
      tags: ['drug'],
      controlStatus: 'controlled',
      controlMeasures: ['强制戒毒', '定期尿检', 'GPS定位'],
      relatedCases: ['20260208-003'],
      address: '江苏省南京市鼓楼区中央路55号',
      phone: '137****0003',
      lastSeen: '2026-02-10 09:15'
    },
  ];

  const relatedPersons: RelatedPerson[] = [
    { id: 1, name: '王某', relation: '共同作案', riskLevel: '高' },
    { id: 2, name: '孙某', relation: '频繁联系', riskLevel: '中' },
    { id: 3, name: '周某', relation: '资金往来', riskLevel: '高' },
    { id: 4, name: '吴某', relation: '同一住址', riskLevel: '低' },
  ];

  const trackingData = [
    { id: 1, time: '2026-02-10 14:30', location: '中山路168号', activity: '出现在住所附近' },
    { id: 2, time: '2026-02-10 12:15', location: '建设银行ATM', activity: '取款操作' },
    { id: 3, time: '2026-02-10 09:45', location: '玄武湖公园', activity: '停留约30分钟' },
    { id: 4, time: '2026-02-10 08:00', location: '火车站', activity: '进站记录' },
  ];

  const filteredSuspects = suspects.filter(suspect => {
    const matchSearch = suspect.name.includes(searchTerm) ||
                       suspect.idCard.includes(searchTerm) ||
                       suspect.phone.includes(searchTerm);
    const matchTag = tagFilter === 'all' || suspect.tags.includes(tagFilter as PersonTag);
    const matchStatus = statusFilter === 'all' || suspect.controlStatus === statusFilter;
    return matchSearch && matchTag && matchStatus;
  });

  const getTagBadge = (tag: PersonTag) => {
    const styles = {
      drug: 'bg-[#DC2626] text-white',
      theft: 'bg-[#F59E0B] text-white',
      fraud: 'bg-[#EF4444] text-white',
      violence: 'bg-[#991B1B] text-white',
      gambling: 'bg-[#EA580C] text-white',
    };
    const labels = {
      drug: '涉毒',
      theft: '盗窃',
      fraud: '诈骗',
      violence: '暴力',
      gambling: '赌博',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-bold ${styles[tag]}`}>
        {labels[tag]}
      </span>
    );
  };

  const getStatusBadge = (status: ControlStatus) => {
    const styles = {
      controlled: 'bg-[#DC2626] text-white',
      warning: 'bg-[#F59E0B] text-white',
      normal: 'bg-[#10B981] text-white',
    };
    const labels = {
      controlled: '重点管控',
      warning: '预警关注',
      normal: '正常',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-bold ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const handleViewTracking = (suspect: Suspect) => {
    setSelectedSuspect(suspect);
    setShowTrackingMap(true);
  };

  const handleViewRelated = (suspect: Suspect) => {
    setSelectedSuspect(suspect);
    setShowRelatedPersons(true);
  };

  const handleSetReminder = (suspect: Suspect) => {
    alert(`设置管控提醒：${suspect.name}`);
  };

  const handleRecordMeasure = (suspect: Suspect) => {
    alert(`记录管控措施：${suspect.name}`);
  };

  return (
    <div className="p-4">
      {/* 顶部筛选栏 */}
      <div className="bg-white rounded p-4 mb-4 border border-[#E5E7EB]">
        <div className="flex items-center gap-4">
          <select
            value={tagFilter}
            onChange={(e) => setTagFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          >
            <option value="all">全部标签</option>
            <option value="drug">涉毒</option>
            <option value="theft">盗窃</option>
            <option value="fraud">诈骗</option>
            <option value="violence">暴力</option>
            <option value="gambling">赌博</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
          >
            <option value="all">全部状态</option>
            <option value="controlled">重点管控</option>
            <option value="warning">预警关注</option>
            <option value="normal">正常</option>
          </select>

          <div className="flex-1 relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#6B7280]" />
            <input
              type="text"
              placeholder="搜索姓名、身份证号或电话..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-[#E5E7EB] rounded-sm text-sm text-[#1F2937] focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
            />
          </div>
        </div>
      </div>

      {/* 主内容区 */}
      <div className="bg-white rounded border border-[#E5E7EB]">
        <div className="p-4 border-b border-[#E5E7EB]">
          <h3 className="text-base font-bold text-[#1F2937]">涉案人员列表</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                <th className="text-left py-3 px-4 text-[#1F2937] font-bold">姓名</th>
                <th className="text-left py-3 px-4 text-[#1F2937] font-bold">身份证号</th>
                <th className="text-left py-3 px-4 text-[#1F2937] font-bold">人员标签</th>
                <th className="text-left py-3 px-4 text-[#1F2937] font-bold">管控状态</th>
                <th className="text-left py-3 px-4 text-[#1F2937] font-bold">管控措施</th>
                <th className="text-left py-3 px-4 text-[#1F2937] font-bold">关联案件</th>
                <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作</th>
              </tr>
            </thead>
            <tbody>
              {filteredSuspects.map((suspect) => (
                <tr key={suspect.id} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <User size={16} className="text-[#3B82F6]" />
                      <span className="font-bold text-[#1F2937]">{suspect.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#6B7280]">{suspect.idCard}</td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {suspect.tags.map((tag, idx) => (
                        <span key={idx}>{getTagBadge(tag)}</span>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4">{getStatusBadge(suspect.controlStatus)}</td>
                  <td className="py-3 px-4">
                    <div className="flex flex-wrap gap-1">
                      {suspect.controlMeasures.slice(0, 2).map((measure, idx) => (
                        <span key={idx} className="px-2 py-1 bg-[#EFF6FF] text-[#3B82F6] text-xs rounded">
                          {measure}
                        </span>
                      ))}
                      {suspect.controlMeasures.length > 2 && (
                        <span className="px-2 py-1 bg-[#F9FAFB] text-[#6B7280] text-xs rounded">
                          +{suspect.controlMeasures.length - 2}
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#3B82F6] font-bold">
                    {suspect.relatedCases.join(', ')}
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => alert(`查看详情：${suspect.name}`)}
                        className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1"
                      >
                        <Eye size={14} />
                        详情
                      </button>
                      <button 
                        onClick={() => handleViewTracking(suspect)}
                        className="text-[#10B981] hover:text-[#059669] transition-colors flex items-center gap-1"
                      >
                        <MapPin size={14} />
                        轨迹
                      </button>
                      <button 
                        onClick={() => handleViewRelated(suspect)}
                        className="text-[#F59E0B] hover:text-[#D97706] transition-colors flex items-center gap-1"
                      >
                        <Users size={14} />
                        关联
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 轨迹追踪弹窗 */}
      {showTrackingMap && selectedSuspect && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[800px] max-h-[80vh] overflow-auto">
            <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1F2937]">
                轨迹追踪：{selectedSuspect.name}
              </h3>
              <button
                onClick={() => setShowTrackingMap(false)}
                className="text-[#6B7280] hover:text-[#1F2937] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4">
              {/* 简单地图样式 */}
              <div className="border border-[#E5E7EB] rounded-sm h-[300px] bg-[#F9FAFB] mb-4 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#EFF6FF] to-[#DBEAFE]"></div>
                <div className="relative z-10 text-center">
                  <MapPin size={48} className="mx-auto mb-2 text-[#3B82F6]" />
                  <div className="text-sm text-[#6B7280]">轨迹地图可视化区域</div>
                  <div className="text-xs text-[#6B7280] mt-1">
                    最后出现：{selectedSuspect.lastSeen}
                  </div>
                </div>

                {/* 模拟轨迹点 */}
                <div className="absolute top-[20%] left-[30%] w-3 h-3 bg-[#DC2626] rounded-full animate-pulse"></div>
                <div className="absolute top-[40%] left-[50%] w-3 h-3 bg-[#F59E0B] rounded-full"></div>
                <div className="absolute top-[60%] left-[40%] w-3 h-3 bg-[#10B981] rounded-full"></div>
                <div className="absolute top-[70%] left-[60%] w-3 h-3 bg-[#3B82F6] rounded-full"></div>
              </div>

              {/* 轨迹详情列表 */}
              <div className="space-y-2">
                <h4 className="text-sm font-bold text-[#1F2937] mb-3">轨迹详情</h4>
                {trackingData.map((track) => (
                  <div key={track.id} className="border border-[#E5E7EB] rounded-sm p-3 bg-[#F9FAFB]">
                    <div className="flex items-start gap-3">
                      <MapPin size={16} className="text-[#3B82F6] mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-bold text-[#1F2937]">{track.location}</span>
                          <span className="text-xs text-[#6B7280]">{track.time}</span>
                        </div>
                        <div className="text-xs text-[#6B7280]">{track.activity}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* 操作按钮 */}
              <div className="flex gap-3 mt-4 pt-4 border-t border-[#E5E7EB]">
                <button
                  onClick={() => handleSetReminder(selectedSuspect)}
                  className="flex-1 px-4 py-2 bg-[#F59E0B] text-white text-sm rounded hover:bg-[#D97706] transition-colors flex items-center justify-center gap-2 font-bold"
                >
                  <Bell size={16} />
                  设置管控提醒
                </button>
                <button
                  onClick={() => handleRecordMeasure(selectedSuspect)}
                  className="flex-1 px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2 font-bold"
                >
                  <FileText size={16} />
                  记录管控措施
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 关联人员弹窗 */}
      {showRelatedPersons && selectedSuspect && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[700px] max-h-[80vh] overflow-auto">
            <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1F2937]">
                关联人员挖掘：{selectedSuspect.name}
              </h3>
              <button
                onClick={() => setShowRelatedPersons(false)}
                className="text-[#6B7280] hover:text-[#1F2937] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-4">
              <div className="grid grid-cols-2 gap-3 mb-4">
                {relatedPersons.map((person) => (
                  <div key={person.id} className="border border-[#E5E7EB] rounded-sm p-3 bg-[#F9FAFB]">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <User size={16} className="text-[#3B82F6]" />
                        <span className="font-bold text-[#1F2937]">{person.name}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded font-bold ${
                        person.riskLevel === '高' ? 'bg-[#DC2626] text-white' :
                        person.riskLevel === '中' ? 'bg-[#F59E0B] text-white' :
                        'bg-[#10B981] text-white'
                      }`}>
                        {person.riskLevel}风险
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={14} className="text-[#6B7280]" />
                      <span className="text-xs text-[#6B7280]">关系：{person.relation}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border border-[#3B82F6] rounded-sm p-3 bg-[#EFF6FF]">
                <div className="flex items-start gap-2">
                  <AlertTriangle size={16} className="text-[#3B82F6] mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-[#1F2937]">
                    <div className="font-bold mb-1">AI分析提示</div>
                    <div>检测到 {relatedPersons.filter(p => p.riskLevel === '高').length} 名高风险关联人员，建议重点关注</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
