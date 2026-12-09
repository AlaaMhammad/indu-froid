import { AlertTriangle, Trash2 } from 'lucide-react';

interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" dir="rtl">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border-2 border-[#630ddb]/20">
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-[#630ddb] via-[#8b5cf6] to-[#db0d44] rounded-full flex items-center justify-center shadow-lg">
            <AlertTriangle className="w-8 h-8 text-white" />
          </div>
        </div>

        <h2 className="text-xl text-gray-900 mb-3 text-center font-bold">حذف الحساب</h2>
        <p className="text-gray-600 mb-6 text-center leading-relaxed">
          هل أنت متأكد من رغبتك في حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
        </p>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200 transition-all shadow-sm"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-gradient-to-br from-[#db0d44] to-[#ec4899] text-white font-bold py-3 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all"
          >
            حذف الحساب
          </button>
        </div>
      </div>
    </div>
  );
}