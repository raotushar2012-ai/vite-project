import { motion } from 'framer-motion'

export default function LoadingButton({ children, loading, disabled, type = 'submit', onClick }) {
  return (
    <motion.button
      whileHover={{ scale: disabled || loading ? 1 : 1.01 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.99 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className="
        relative w-full py-3 px-6 rounded-xl
        bg-gradient-to-r from-indigo-600 to-violet-600
        hover:from-indigo-500 hover:to-violet-500
        text-white font-semibold text-sm
        shadow-lg shadow-indigo-500/25
        transition-all duration-200
        disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none
        focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0118]
        overflow-hidden
      "
    >
      <span className={`flex items-center justify-center gap-2 transition-opacity ${loading ? 'opacity-0' : ''}`}>
        {children}
      </span>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
        </div>
      )}
    </motion.button>
  )
}
