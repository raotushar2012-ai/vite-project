import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiLogout, HiUser } from 'react-icons/hi'
import { useAuth } from '../hooks/useAuth'

export default function Dashboard() {
  const { currentUser, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    try {
      await logout()
      navigate('/login')
    } catch {
      // logout failed silently
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0118] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/30 via-[#0a0118] to-[#0a0118]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-lg rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-2xl shadow-2xl shadow-black/40 p-8 sm:p-10"
      >
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/30 mb-6">
            {currentUser?.photoURL ? (
              <img
                src={currentUser.photoURL}
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover"
              />
            ) : (
              <HiUser className="w-8 h-8 text-white" />
            )}
          </div>

          <h1 className="text-2xl font-bold text-white tracking-tight mb-2">
            Welcome{currentUser?.displayName ? `, ${currentUser.displayName}` : ''}!
          </h1>
          <p className="text-slate-400 text-sm mb-1">{currentUser?.email}</p>
          <p className="text-slate-500 text-xs mb-8">You are successfully authenticated</p>

          <div className="grid gap-3">
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/[0.06]">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">User ID</p>
              <p className="text-sm text-slate-300 font-mono truncate">{currentUser?.uid}</p>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.04] border border-white/[0.06]">
              <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Provider</p>
              <p className="text-sm text-slate-300 capitalize">
                {currentUser?.providerData?.[0]?.providerId?.replace('.com', '') || 'email'}
              </p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleLogout}
            className="mt-8 w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl border border-red-500/20 bg-red-500/10 text-red-400 hover:bg-red-500/20 hover:border-red-500/30 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500/40"
          >
            <HiLogout className="w-4 h-4" />
            Sign out
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}
