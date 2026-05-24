import { motion } from 'framer-motion'

const floatingOrbs = [
  { size: 'w-72 h-72', color: 'from-violet-600/30 to-indigo-600/30', position: '-top-20 -left-20', delay: 0 },
  { size: 'w-96 h-96', color: 'from-blue-600/20 to-cyan-600/20', position: '-bottom-32 -right-32', delay: 2 },
  { size: 'w-64 h-64', color: 'from-purple-600/20 to-pink-600/20', position: 'top-1/3 -right-16', delay: 4 },
  { size: 'w-48 h-48', color: 'from-indigo-600/25 to-violet-600/25', position: 'bottom-1/4 -left-12', delay: 1 },
]

export default function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0118]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-[#0a0118] to-[#0a0118]" />

      {floatingOrbs.map((orb, i) => (
        <motion.div
          key={i}
          className={`absolute ${orb.size} ${orb.position} rounded-full bg-gradient-to-br ${orb.color} blur-3xl`}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            delay: orb.delay,
            ease: 'easeInOut',
          }}
        />
      ))}

      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md mx-4"
      >
        {children}
      </motion.div>
    </div>
  )
}
