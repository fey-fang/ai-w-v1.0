import { useEffect } from 'react';
import { X, Bell, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

interface NotificationToastProps {
  id: number;
  title: string;
  content: string;
  time: string;
  type: 'info' | 'success' | 'warning' | 'error';
  unread?: boolean;
  onClose: (id: number) => void;
  onClick?: () => void;
}

export function NotificationToast({ 
  id, 
  title, 
  content, 
  time, 
  type, 
  unread = false, 
  onClose, 
  onClick 
}: NotificationToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose(id);
    }, 5000); // 5秒后自动消失

    return () => clearTimeout(timer);
  }, [id, onClose]);

  const getTypeConfig = () => {
    switch (type) {
      case 'success':
        return {
          icon: CheckCircle2,
          bgColor: 'bg-[#10B981]/10',
          borderColor: 'border-[#10B981]',
          iconColor: 'text-[#10B981]',
          textColor: 'text-[#10B981]',
        };
      case 'warning':
        return {
          icon: AlertTriangle,
          bgColor: 'bg-[#F59E0B]/10',
          borderColor: 'border-[#F59E0B]',
          iconColor: 'text-[#F59E0B]',
          textColor: 'text-[#F59E0B]',
        };
      case 'error':
        return {
          icon: AlertTriangle,
          bgColor: 'bg-[#DC2626]/10',
          borderColor: 'border-[#DC2626]',
          iconColor: 'text-[#DC2626]',
          textColor: 'text-[#DC2626]',
        };
      default:
        return {
          icon: Bell,
          bgColor: 'bg-[#3B82F6]/10',
          borderColor: 'border-[#3B82F6]',
          iconColor: 'text-[#3B82F6]',
          textColor: 'text-[#3B82F6]',
        };
    }
  };

  const config = getTypeConfig();
  const Icon = config.icon;

  return (
    <div
      className={`w-80 bg-white border-2 ${config.borderColor} rounded-lg shadow-lg overflow-hidden animate-slideIn cursor-pointer ${
        unread ? config.bgColor : ''
      }`}
      onClick={onClick}
    >
      <div className="p-4">
        <div className="flex items-start gap-3">
          <Icon size={20} className={`${config.iconColor} flex-shrink-0 mt-0.5`} />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2 mb-1">
              <h4 className={`text-sm font-bold ${unread ? config.textColor : 'text-[#1F2937]'}`}>
                {title}
              </h4>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onClose(id);
                }}
                className="text-[#6B7280] hover:text-[#1F2937] transition-colors flex-shrink-0"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-xs text-[#6B7280] line-clamp-2 mb-2">{content}</p>
            <div className="text-xs text-[#9CA3AF]">{time}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
