import { useState } from 'react';
import { Download, FileText, FileSpreadsheet, X, CheckCircle2, Loader2 } from 'lucide-react';

interface ExportButtonProps {
  onExport?: (format: 'excel' | 'word' | 'pdf') => void;
  title?: string;
}

export function ExportButton({ onExport, title = '导出报表' }: ExportButtonProps) {
  const [showDialog, setShowDialog] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<'excel' | 'word' | 'pdf'>('excel');

  const handleExport = async () => {
    setIsExporting(true);
    
    // 模拟导出过程
    setTimeout(() => {
      setIsExporting(false);
      setExportSuccess(true);
      
      if (onExport) {
        onExport(selectedFormat);
      }

      // 3秒后自动关闭
      setTimeout(() => {
        setShowDialog(false);
        setExportSuccess(false);
      }, 3000);
    }, 2000);
  };

  const formatOptions = [
    {
      value: 'excel' as const,
      label: 'Excel表格',
      icon: FileSpreadsheet,
      description: '适用于数据分析',
      extension: '.xlsx',
    },
    {
      value: 'word' as const,
      label: 'Word文档',
      icon: FileText,
      description: '适用于报告编写',
      extension: '.docx',
    },
    {
      value: 'pdf' as const,
      label: 'PDF文件',
      icon: FileText,
      description: '适用于打印归档',
      extension: '.pdf',
    },
  ];

  return (
    <>
      <button
        onClick={() => setShowDialog(true)}
        className="px-4 py-2 bg-[#3B82F6] text-white text-sm rounded hover:bg-[#2563EB] transition-colors flex items-center gap-2 font-bold"
      >
        <Download size={16} />
        {title}
      </button>

      {showDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg w-[500px]">
            <div className="p-6 border-b border-[#E5E7EB] flex items-center justify-between">
              <h3 className="text-lg font-bold text-[#1F2937]">导出报表</h3>
              <button
                onClick={() => {
                  setShowDialog(false);
                  setExportSuccess(false);
                }}
                className="text-[#6B7280] hover:text-[#1F2937] transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              {!isExporting && !exportSuccess && (
                <>
                  <div className="mb-4">
                    <label className="block text-sm font-bold text-[#1F2937] mb-3">
                      选择导出格式
                    </label>
                    <div className="space-y-2">
                      {formatOptions.map((option) => {
                        const Icon = option.icon;
                        return (
                          <label
                            key={option.value}
                            className={`flex items-start gap-3 p-3 border-2 rounded-lg cursor-pointer transition-colors ${
                              selectedFormat === option.value
                                ? 'border-[#3B82F6] bg-[#EFF6FF]'
                                : 'border-[#E5E7EB] hover:border-[#3B82F6]/50'
                            }`}
                          >
                            <input
                              type="radio"
                              name="format"
                              value={option.value}
                              checked={selectedFormat === option.value}
                              onChange={(e) => setSelectedFormat(e.target.value as any)}
                              className="w-4 h-4 mt-0.5 text-[#3B82F6] focus:ring-[#3B82F6]"
                            />
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Icon size={16} className="text-[#3B82F6]" />
                                <span className="text-sm font-bold text-[#1F2937]">
                                  {option.label}
                                </span>
                                <span className="text-xs text-[#6B7280]">
                                  ({option.extension})
                                </span>
                              </div>
                              <p className="text-xs text-[#6B7280]">{option.description}</p>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-lg p-3">
                    <div className="text-xs text-[#6B7280] space-y-1">
                      <p>• 导出文件将包含当前筛选条件下的所有数据</p>
                      <p>• 导出过程可能需要几秒钟，请耐心等待</p>
                      <p>• 导出完成后文件将自动下载到本地</p>
                    </div>
                  </div>
                </>
              )}

              {isExporting && (
                <div className="py-8 text-center">
                  <Loader2 size={48} className="mx-auto mb-4 text-[#3B82F6] animate-spin" />
                  <p className="text-sm font-bold text-[#1F2937] mb-2">正在导出数据...</p>
                  <p className="text-xs text-[#6B7280]">
                    正在生成 {formatOptions.find(f => f.value === selectedFormat)?.label}，请稍候
                  </p>
                </div>
              )}

              {exportSuccess && (
                <div className="py-8 text-center">
                  <CheckCircle2 size={48} className="mx-auto mb-4 text-[#10B981]" />
                  <p className="text-sm font-bold text-[#10B981] mb-2">导出成功！</p>
                  <p className="text-xs text-[#6B7280]">
                    文件已保存到下载目录
                  </p>
                </div>
              )}
            </div>

            {!isExporting && !exportSuccess && (
              <div className="p-6 border-t border-[#E5E7EB] flex justify-end gap-2">
                <button
                  onClick={() => {
                    setShowDialog(false);
                    setExportSuccess(false);
                  }}
                  className="px-4 py-2 bg-[#F3F4F6] text-[#1F2937] rounded hover:bg-[#E5E7EB] transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleExport}
                  className="px-4 py-2 bg-[#3B82F6] text-white rounded hover:bg-[#2563EB] transition-colors flex items-center gap-2"
                >
                  <Download size={16} />
                  确认导出
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
