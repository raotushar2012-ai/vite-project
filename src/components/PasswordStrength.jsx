import { motion } from 'framer-motion'
import { getPasswordStrength } from '../utils/validators'

export default function PasswordStrength({ password }) {
  const { score, label, color } = getPasswordStrength(password)

  if (!password) return null

  return (
    <div className="space-y-1.5">
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((level) => (
          <motion.div
            key={level}
            className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
              level <= score ? color : 'bg-white/[0.06]'
            }`}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.3, delay: level * 0.05 }}
          />
        ))}
      </div>
      <p className={`text-xs ${score <= 2 ? 'text-red-400' : score <= 3 ? 'text-yellow-400' : 'text-emerald-400'}`}>
        {label}
      </p>
    </div>
  )
}
