import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (toast?.message) {
      const timer = setTimeout(() => {
        onClose();
      }, toast.duration || 4500);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  if (!toast?.message) return null;

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />,
    error: <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />,
    info: <Info className="w-5 h-5 text-brand-sky shrink-0" />,
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-md w-11/12 bg-navy-950/95 backdrop-blur-md border border-white/20 text-white px-5 py-4 rounded-2xl shadow-2xl flex items-center justify-between gap-4"
        role="alert"
      >
        <div className="flex items-center gap-3">
          {icons[toast.type || 'success']}
          <div>
            {toast.title && (
              <h4 className="font-semibold text-sm text-white">{toast.title}</h4>
            )}
            <p className="text-xs sm:text-sm text-slate-200">{toast.message}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
          aria-label="Close notification"
        >
          <X className="w-4 h-4" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
