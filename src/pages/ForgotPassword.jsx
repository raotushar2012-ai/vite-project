import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiMail, HiArrowLeft } from 'react-icons/hi'
import AuthLayout from '../components/AuthLayout'
import FormInput from '../components/FormInput'
import LoadingButton from '../components/LoadingButton'
import Toast from '../components/Toast'
import { useAuth } from '../hooks/useAuth'
import { validateEmail } from '../utils/validators'

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
}

export default function ForgotPassword() {
  const { resetPassword } = useAuth()

  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [touched, setTouched] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

  const showToast = useCallback((message, type = 'error') => {
    setToast({ show: true, message, type })
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 5000)
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const err = validateEmail(email)
    setError(err)
    setTouched(true)
    if (err) return

    setLoading(true)
    try {
      await resetPassword(email)
      setSent(true)
      showToast('Password reset email sent!', 'success')
    } catch (err) {
      const msg =
        err.code === 'auth/user-not-found'
          ? 'No account found with this email'
          : 'Failed to send reset email. Please try again.'
      showToast(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout>
      <Toast {...toast} onClose={() => setToast((t) => ({ ...t, show: false }))} />

      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="rounded-2xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-2xl shadow-2xl shadow-black/40 p-8 sm:p-10"
      >
        <motion.div variants={fadeUp} className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg shadow-amber-500/30 mb-4">
            <HiMail className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            {sent ? 'Check your email' : 'Reset password'}
          </h1>
          <p className="text-slate-400 text-sm mt-1.5">
            {sent
              ? `We've sent a reset link to ${email}`
              : 'Enter your email and we\'ll send you a reset link'}
          </p>
        </motion.div>

        {!sent ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <motion.div variants={fadeUp}>
              <FormInput
                id="reset-email"
                label="Email address"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (touched) setError(validateEmail(e.target.value))
                }}
                onBlur={() => {
                  setTouched(true)
                  setError(validateEmail(email))
                }}
                error={touched ? error : ''}
                icon={HiMail}
                placeholder="you@example.com"
                autoComplete="email"
                disabled={loading}
                aria-describedby="reset-email-error"
              />
            </motion.div>

            <motion.div variants={fadeUp}>
              <LoadingButton loading={loading} disabled={loading}>
                Send reset link
              </LoadingButton>
            </motion.div>
          </form>
        ) : (
          <motion.div variants={fadeUp} className="text-center">
            <div className="mb-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
              <p className="text-sm text-emerald-400">
                If an account exists for {email}, you will receive a password reset email shortly.
              </p>
            </div>
            <button
              onClick={() => {
                setSent(false)
                setEmail('')
                setTouched(false)
              }}
              className="text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
            >
              Didn&apos;t receive it? Try again
            </button>
          </motion.div>
        )}

        <motion.div variants={fadeUp} className="mt-6 text-center">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-slate-300 transition-colors font-medium focus:outline-none focus:underline"
          >
            <HiArrowLeft className="w-4 h-4" />
            Back to sign in
          </Link>
        </motion.div>
      </motion.div>
    </AuthLayout>
  )
}
