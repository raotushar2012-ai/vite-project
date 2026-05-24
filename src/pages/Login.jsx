import { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiMail, HiLockClosed } from 'react-icons/hi'
import { FcGoogle } from 'react-icons/fc'
import { FaGithub } from 'react-icons/fa'
import AuthLayout from '../components/AuthLayout'
import FormInput from '../components/FormInput'
import LoadingButton from '../components/LoadingButton'
import SocialButton from '../components/SocialButton'
import Toast from '../components/Toast'
import { useAuth } from '../hooks/useAuth'
import { validateEmail, validatePassword } from '../utils/validators'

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

export default function Login() {
  const navigate = useNavigate()
  const { login, loginWithGoogle, loginWithGithub } = useAuth()

  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [loading, setLoading] = useState(false)
  const [socialLoading, setSocialLoading] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

  const showToast = useCallback((message, type = 'error') => {
    setToast({ show: true, message, type })
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 5000)
  }, [])

  const handleChange = (field) => (e) => {
    const val = e.target.value
    setForm((f) => ({ ...f, [field]: val }))
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: field === 'email' ? validateEmail(val) : validatePassword(val) }))
    }
  }

  const handleBlur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }))
    const val = form[field]
    setErrors((prev) => ({ ...prev, [field]: field === 'email' ? validateEmail(val) : validatePassword(val) }))
  }

  const validate = () => {
    const newErrors = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
    }
    setErrors(newErrors)
    setTouched({ email: true, password: true })
    return !newErrors.email && !newErrors.password
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await login(form.email, form.password)
      showToast('Welcome back!', 'success')
      setTimeout(() => navigate('/dashboard'), 800)
    } catch (err) {
      const msg =
        err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential'
          ? 'Invalid email or password'
          : err.code === 'auth/too-many-requests'
          ? 'Too many attempts. Please try again later.'
          : 'Failed to sign in. Please try again.'
      showToast(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleSocial = async (provider, name) => {
    setSocialLoading(name)
    try {
      await provider()
      showToast(`Signed in with ${name}!`, 'success')
      setTimeout(() => navigate('/dashboard'), 800)
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        showToast(`Failed to sign in with ${name}`)
      }
    } finally {
      setSocialLoading('')
    }
  }

  const isSubmitting = loading || !!socialLoading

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
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/30 mb-4">
            <HiLockClosed className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Welcome back</h1>
          <p className="text-slate-400 text-sm mt-1.5">Sign in to your account to continue</p>
        </motion.div>

        <motion.div variants={fadeUp} className="flex gap-3 mb-6">
          <SocialButton
            icon={FcGoogle}
            label="Google"
            onClick={() => handleSocial(loginWithGoogle, 'Google')}
            disabled={isSubmitting}
          />
          <SocialButton
            icon={FaGithub}
            label="GitHub"
            onClick={() => handleSocial(loginWithGithub, 'GitHub')}
            disabled={isSubmitting}
          />
        </motion.div>

        <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-white/[0.08]" />
          <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">or</span>
          <div className="flex-1 h-px bg-white/[0.08]" />
        </motion.div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <motion.div variants={fadeUp}>
            <FormInput
              id="login-email"
              label="Email"
              type="email"
              value={form.email}
              onChange={handleChange('email')}
              onBlur={handleBlur('email')}
              error={touched.email ? errors.email : ''}
              icon={HiMail}
              placeholder="you@example.com"
              autoComplete="email"
              disabled={isSubmitting}
              aria-describedby="login-email-error"
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <FormInput
              id="login-password"
              label="Password"
              type="password"
              value={form.password}
              onChange={handleChange('password')}
              onBlur={handleBlur('password')}
              error={touched.password ? errors.password : ''}
              icon={HiLockClosed}
              placeholder="Enter your password"
              autoComplete="current-password"
              disabled={isSubmitting}
              aria-describedby="login-password-error"
            />
          </motion.div>

          <motion.div variants={fadeUp} className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-white/[0.15] bg-white/[0.04] text-indigo-500 focus:ring-indigo-500/40 focus:ring-offset-0 transition-colors cursor-pointer"
              />
              <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors">
                Remember me
              </span>
            </label>
            <Link
              to="/forgot-password"
              className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors font-medium focus:outline-none focus:underline"
            >
              Forgot password?
            </Link>
          </motion.div>

          <motion.div variants={fadeUp} className="pt-2">
            <LoadingButton loading={loading} disabled={isSubmitting}>
              Sign in
            </LoadingButton>
          </motion.div>
        </form>

        <motion.p variants={fadeUp} className="text-center text-sm text-slate-400 mt-6">
          Don&apos;t have an account?{' '}
          <Link
            to="/signup"
            className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors focus:outline-none focus:underline"
          >
            Create account
          </Link>
        </motion.p>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-center text-xs text-slate-600 mt-6"
      >
        Protected by enterprise-grade encryption
      </motion.p>
    </AuthLayout>
  )
}
