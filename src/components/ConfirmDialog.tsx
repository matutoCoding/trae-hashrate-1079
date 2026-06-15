import { AlertTriangle } from 'lucide-react';
import Modal from './Modal';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
  type?: 'warning' | 'danger' | 'info';
}

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmText = '确认',
  cancelText = '取消',
  onConfirm,
  onCancel,
  type = 'warning'
}: ConfirmDialogProps) {
  const iconColorMap = {
    warning: 'text-[#B8860B] bg-[#B8860B]/10',
    danger: 'text-[#8B2500] bg-[#8B2500]/10',
    info: 'text-[#4682B4] bg-[#4682B4]/10'
  };

  const confirmBtnMap = {
    warning: 'bg-[#B8860B] hover:bg-[#DAA520] border-[#B8860B]',
    danger: 'bg-[#8B2500] hover:bg-[#A52A2A] border-[#8B2500]',
    info: 'bg-[#4682B4] hover:bg-[#5F9EA0] border-[#4682B4]'
  };

  const footer = (
    <>
      <button
        onClick={onCancel}
        className="px-5 py-2.5 bg-white text-[#5D3A1A] rounded-lg font-medium border border-[#D2B48C] hover:bg-[#FDF5E6] transition-colors"
      >
        {cancelText}
      </button>
      <button
        onClick={onConfirm}
        className={`px-5 py-2.5 text-white rounded-lg font-medium shadow-sm transition-colors border ${confirmBtnMap[type]}`}
      >
        {confirmText}
      </button>
    </>
  );

  return (
    <Modal open={open} title={title} onClose={onCancel} footer={footer} width="max-w-md">
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${iconColorMap[type]}`}>
          <AlertTriangle className="w-6 h-6" />
        </div>
        <div className="flex-1 pt-1">
          <p className="text-[#5D3A1A] leading-relaxed">{message}</p>
        </div>
      </div>
    </Modal>
  );
}
