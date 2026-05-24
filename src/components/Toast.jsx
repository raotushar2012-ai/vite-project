import { motion, AnimatePresence } from 'framer-motion'
import { HiCheckCircle, HiXCircle, HiX } from 'react-icons/hi'

export default function Toast({ message, type = 'success', show, onClose }) {
  const config = {
    success: {
      icon: HiCheckCircle,
      bg: 'bg-emerald-500/10 border-emerald-500/30',
      text: 'text-emerald-400',
      iconColor: 'text-emerald-400',
    },
    error: {
      icon: HiXCircle,
      bg: 'bg-red-500/10 border-red-500/30',
      text: 'text-red-400',
      iconColor: 'text-red-400',
    },
  }

  const { icon: StatusIcon, bg, text, iconColor } = config[type]

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-5 py-3 rounded-xl border backdrop-blur-xl ${bg}`}
          role="alert"
        >
          <StatusIcon className={`w-5 h-5 shrink-0 ${iconColor}`} />
          <p className={`text-sm font-medium ${text}`}>{message}</p>
          <button
            onClick={onClose}
            className="ml-2 text-slate-400 hover:text-slate-200 transition-colors focus:outline-none"
            aria-label="Close notification"
          >
            <HiX className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
