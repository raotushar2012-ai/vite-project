import { motion } from 'framer-motion'

export default function SocialButton({ icon: Icon, label, onClick, disabled }) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="
        flex-1 flex items-center justify-center gap-2.5 py-3 px-4
        rounded-xl border border-white/[0.08] bg-white/[0.03]
        text-sm font-medium text-slate-300
        hover:bg-white/[0.06] hover:border-white/[0.15]
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        focus:outline-none focus:ring-2 focus:ring-indigo-500/40
      "
    >
      <Icon className="w-5 h-5" />
      <span className="hidden sm:inline">{label}</span>
    </motion.button>
  )
}
