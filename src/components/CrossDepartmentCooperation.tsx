import { useState } from 'react';
import { 
  Send, 
  Eye,
  Clock,
  CheckCircle2,
  FileText,
  Users,
  AlertTriangle
} from 'lucide-react';

type TabType = 'initiate' | 'progress' | 'records';
type CoopStatus = 'pending' | 'processing' | 'completed' | 'rejected';

interface Cooperation {
  id: number;
  subject: string;
  relatedCase: string;
  department: string;
  status: CoopStatus;
  progress: number;
  initiateTime: string;
  completeTime?: string;
  content: string;
  feedback?: string;
}

export function CrossDepartmentCooperation() {
  const [activeTab, setActiveTab] = useState<TabType>('initiate');
  const [initiateForm, setInitiateForm] = useState({
    subject: '',
    relatedCase: '',
    department: '',
    content: '',
    priority: 'normal',
  });

  const cooperations: Cooperation[] = [
    {
      id: 1,
      subject: '请求协助调取银行流水',
      relatedCase: '20260210-001',
      department: '经侦支队',
      status: 'processing',
      progress: 60,
      initiateTime: '2026-02-10 09:00',
      content: '请协助调取嫌疑人张某某名下全部银行账户近3个月流水记录',
    },
    {
      id: 2,
      subject: '技术侦查支持请求',
      relatedCase: '20260208-003',
      department: '网安支队',
      status: 'completed',
      progress: 100,
      initiateTime: '2026-02-08 14:30',
      completeTime: '2026-02-09 16:20',
      content: '请求对涉案手机进行数据恢复和分析',
      feedback: '已完成数据恢复，提取到微信聊天记录、通话记录等关键证据，详见附件',
    },
    {
      id: 3,
      subject: '跨区域抓捕协同',
      relatedCase: '20260205-012',
      department: '河北省公安厅',
      status: 'pending',
      progress: 20,
      initiateTime: '2026-02-09 10:15',
      content: '嫌疑人李某逃至河北省石家庄市，请求协助抓捕',
    },
    {
      id: 4,
      subject: '视频监控调取请求',
      relatedCase: '20260206-008',
      department: '交警支队',
      status: 'completed',
      progress: 100,
      initiateTime: '2026-02-06 11:00',
      completeTime: '2026-02-06 18:30',
      content: '请求调取案发路段2月5日20:00-22:00时段监控视频',
      feedback: '已调取相关路段监控，共计8个摄像头录像，已刻录光盘移交',
    },
  ];

  const getStatusBadge = (status: CoopStatus) => {
    const styles = {
      pending: 'bg-[#F59E0B] text-white',
      processing: 'bg-[#3B82F6] text-white',
      completed: 'bg-[#10B981] text-white',
      rejected: 'bg-[#DC2626] text-white',
    };
    const labels = {
      pending: '待处理',
      processing: '处理中',
      completed: '已完成',
      rejected: '已驳回',
    };
    return (
      <span className={`px-2 py-1 rounded text-xs font-bold ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  const handleSubmitCooperation = () => {
    if (!initiateForm.subject || !initiateForm.relatedCase || !initiateForm.department || !initiateForm.content) {
      alert('请填写完整协同信息');
      return;
    }
    alert('协同请求已发送，系统将自动通知相关部门');
    setInitiateForm({
      subject: '',
      relatedCase: '',
      department: '',
      content: '',
      priority: 'normal',
    });
  };

  const handleViewDetail = (coop: Cooperation) => {
    alert(`查看协同详情：${coop.subject}`);
  };

  const handleViewFeedback = (coop: Cooperation) => {
    if (coop.feedback) {
      alert(`反馈结果：\n${coop.feedback}`);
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
              发起协同
            </button>
            <button
              onClick={() => setActiveTab('progress')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'progress'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              协同进度
            </button>
            <button
              onClick={() => setActiveTab('records')}
              className={`px-4 py-3 text-sm font-bold border-b-2 transition-colors ${
                activeTab === 'records'
                  ? 'border-[#3B82F6] text-[#3B82F6]'
                  : 'border-transparent text-[#6B7280] hover:text-[#1F2937]'
              }`}
            >
              协同记录
            </button>
          </div>
        </div>

        <div className="p-4">
          {/* 发起协同页 */}
          {activeTab === 'initiate' && (
            <div className="max-w-3xl mx-auto">
              <div className="border border-[#E5E7EB] rounded-sm p-6">
                <h3 className="text-base font-bold text-[#1F2937] mb-4">发起协同请求</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      协同主题 <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="text"
                      value={initiateForm.subject}
                      onChange={(e) => setInitiateForm({ ...initiateForm, subject: e.target.value })}
                      placeholder="请输入协同主题"
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      关联案件 <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      type="text"
                      value={initiateForm.relatedCase}
                      onChange={(e) => setInitiateForm({ ...initiateForm, relatedCase: e.target.value })}
                      placeholder="输入案件编号"
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      协同部门 <span className="text-[#DC2626]">*</span>
                    </label>
                    <select
                      value={initiateForm.department}
                      onChange={(e) => setInitiateForm({ ...initiateForm, department: e.target.value })}
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                    >
                      <option value="">请选择协同部门</option>
                      <option value="经侦支队">经侦支队</option>
                      <option value="网安支队">网安支队</option>
                      <option value="技侦支队">技侦支队</option>
                      <option value="交警支队">交警支队</option>
                      <option value="禁毒支队">禁毒支队</option>
                      <option value="法制支队">法制支队</option>
                      <option value="外省公安机关">外省公安机关</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      优先级
                    </label>
                    <div className="flex gap-4">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="priority"
                          value="normal"
                          checked={initiateForm.priority === 'normal'}
                          onChange={(e) => setInitiateForm({ ...initiateForm, priority: e.target.value })}
                          className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                        />
                        <span className="text-sm text-[#1F2937]">普通</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="priority"
                          value="urgent"
                          checked={initiateForm.priority === 'urgent'}
                          onChange={(e) => setInitiateForm({ ...initiateForm, priority: e.target.value })}
                          className="w-4 h-4 text-[#3B82F6] focus:ring-[#3B82F6]"
                        />
                        <span className="text-sm text-[#1F2937]">紧急</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-[#1F2937] mb-2">
                      协同内容 <span className="text-[#DC2626]">*</span>
                    </label>
                    <textarea
                      value={initiateForm.content}
                      onChange={(e) => setInitiateForm({ ...initiateForm, content: e.target.value })}
                      placeholder="请详细描述协同请求的具体内容、要求和时限..."
                      rows={8}
                      className="w-full px-3 py-2 border border-[#E5E7EB] rounded-sm text-sm focus:outline-none focus:border-[#3B82F6] focus:ring-1 focus:ring-[#3B82F6]"
                    />
                  </div>

                  <div className="flex gap-3 pt-4 border-t border-[#E5E7EB]">
                    <button
                      onClick={handleSubmitCooperation}
                      className="flex-1 px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center justify-center gap-2 font-bold"
                    >
                      <Send size={16} />
                      发送协同请求
                    </button>
                    <button
                      onClick={() => setInitiateForm({
                        subject: '',
                        relatedCase: '',
                        department: '',
                        content: '',
                        priority: 'normal',
                      })}
                      className="px-6 py-2 bg-[#E5E7EB] text-[#1F2937] text-sm rounded hover:bg-[#D1D5DB] transition-colors font-bold"
                    >
                      重置
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 协同进度页 */}
          {activeTab === 'progress' && (
            <div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB]">
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">协同主题</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">关联案件</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">协同部门</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">状态</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">进度</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">发起时间</th>
                      <th className="text-left py-3 px-4 text-[#1F2937] font-bold">操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cooperations.filter(c => c.status !== 'completed').map((coop) => (
                      <tr key={coop.id} className="border-b border-[#E5E7EB] hover:bg-[#F9FAFB] transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <FileText size={16} className="text-[#3B82F6]" />
                            <span className="font-bold text-[#1F2937]">{coop.subject}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#3B82F6] font-bold">{coop.relatedCase}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-1">
                            <Users size={14} className="text-[#6B7280]" />
                            <span className="text-[#1F2937]">{coop.department}</span>
                          </div>
                        </td>
                        <td className="py-3 px-4">{getStatusBadge(coop.status)}</td>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 bg-[#E5E7EB] rounded-full h-2 overflow-hidden">
                              <div 
                                className={`h-full transition-all ${
                                  coop.status === 'processing' ? 'bg-[#3B82F6]' : 'bg-[#F59E0B]'
                                }`}
                                style={{ width: `${coop.progress}%` }}
                              ></div>
                            </div>
                            <span className="text-xs text-[#6B7280] w-10">{coop.progress}%</span>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-[#6B7280]">{coop.initiateTime}</td>
                        <td className="py-3 px-4">
                          <button
                            onClick={() => handleViewDetail(coop)}
                            className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1"
                          >
                            <Eye size={14} />
                            查看详情
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {cooperations.filter(c => c.status !== 'completed').length === 0 && (
                <div className="text-center py-12 text-[#6B7280]">
                  <Clock size={48} className="mx-auto mb-4 opacity-50" />
                  <div className="text-sm">暂无进行中的协同请求</div>
                </div>
              )}
            </div>
          )}

          {/* 协同记录页 */}
          {activeTab === 'records' && (
            <div>
              <div className="space-y-3">
                {cooperations.map((coop) => (
                  <div key={coop.id} className="border border-[#E5E7EB] rounded-sm">
                    <div className="p-4 bg-[#F9FAFB] border-b border-[#E5E7EB] flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText size={18} className="text-[#3B82F6]" />
                        <div>
                          <div className="font-bold text-[#1F2937]">{coop.subject}</div>
                          <div className="text-xs text-[#6B7280] mt-1">
                            案件：{coop.relatedCase} | 协同部门：{coop.department}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {getStatusBadge(coop.status)}
                      </div>
                    </div>

                    <div className="p-4">
                      <div className="space-y-3">
                        <div>
                          <div className="text-xs font-bold text-[#6B7280] mb-1">协同内容</div>
                          <div className="text-sm text-[#1F2937] bg-[#F9FAFB] p-3 rounded">
                            {coop.content}
                          </div>
                        </div>

                        {coop.feedback && (
                          <div>
                            <div className="text-xs font-bold text-[#6B7280] mb-1">反馈结果</div>
                            <div className="text-sm text-[#1F2937] bg-[#ECFDF5] border border-[#10B981] p-3 rounded">
                              {coop.feedback}
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-3 border-t border-[#E5E7EB]">
                          <div className="flex items-center gap-4 text-xs text-[#6B7280]">
                            <div className="flex items-center gap-1">
                              <Clock size={14} />
                              发起时间：{coop.initiateTime}
                            </div>
                            {coop.completeTime && (
                              <div className="flex items-center gap-1">
                                <CheckCircle2 size={14} className="text-[#10B981]" />
                                完成时间：{coop.completeTime}
                              </div>
                            )}
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleViewDetail(coop)}
                              className="text-[#3B82F6] hover:text-[#2563EB] transition-colors flex items-center gap-1 text-sm"
                            >
                              <Eye size={14} />
                              详情
                            </button>
                            {coop.feedback && (
                              <button
                                onClick={() => handleViewFeedback(coop)}
                                className="text-[#10B981] hover:text-[#059669] transition-colors flex items-center gap-1 text-sm"
                              >
                                <CheckCircle2 size={14} />
                                查看反馈
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
