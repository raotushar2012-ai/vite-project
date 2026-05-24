import { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { HiMail, HiLockClosed, HiUser } from 'react-icons/hi'
import { FcGoogle } from 'react-icons/fc'
import { FaGithub } from 'react-icons/fa'
import AuthLayout from '../components/AuthLayout'
import FormInput from '../components/FormInput'
import LoadingButton from '../components/LoadingButton'
import SocialButton from '../components/SocialButton'
import PasswordStrength from '../components/PasswordStrength'
import Toast from '../components/Toast'
import { useAuth } from '../hooks/useAuth'
import {
  validateEmail,
  validatePassword,
  validateConfirmPassword,
  validateUsername,
} from '../utils/validators'

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
}

export default function Signup() {
  const navigate = useNavigate()
  const { signup, loginWithGoogle, loginWithGithub } = useAuth()

  const [form, setForm] = useState({ username: '', email: '', password: '', confirmPassword: '' })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [loading, setLoading] = useState(false)
  const [socialLoading, setSocialLoading] = useState('')
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' })

  const showToast = useCallback((message, type = 'error') => {
    setToast({ show: true, message, type })
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 5000)
  }, [])

  const validators = {
    username: (v) => validateUsername(v),
    email: (v) => validateEmail(v),
    password: (v) => validatePassword(v),
    confirmPassword: (v) => validateConfirmPassword(form.password, v),
  }

  const handleChange = (field) => (e) => {
    const val = e.target.value
    setForm((f) => ({ ...f, [field]: val }))
    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: validators[field](val) }))
    }
    if (field === 'password' && touched.confirmPassword && form.confirmPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: validateConfirmPassword(val, form.confirmPassword) }))
    }
  }

  const handleBlur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors((prev) => ({ ...prev, [field]: validators[field](form[field]) }))
  }

  const validate = () => {
    const newErrors = {
      username: validateUsername(form.username),
      email: validateEmail(form.email),
      password: validatePassword(form.password),
      confirmPassword: validateConfirmPassword(form.password, form.confirmPassword),
    }
    setErrors(newErrors)
    setTouched({ username: true, email: true, password: true, confirmPassword: true })
    return !Object.values(newErrors).some(Boolean)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    if (!agreedToTerms) {
      showToast('Please agree to the terms and conditions')
      return
    }
    setLoading(true)
    try {
      await signup(form.email, form.password, form.username)
      showToast('Account created successfully!', 'success')
      setTimeout(() => navigate('/dashboard'), 800)
    } catch (err) {
      const msg =
        err.code === 'auth/email-already-in-use'
          ? 'An account with this email already exists'
          : err.code === 'auth/weak-password'
          ? 'Password is too weak. Please choose a stronger one.'
          : 'Failed to create account. Please try again.'
      showToast(msg)
    } finally {
      setLoading(false)
    }
  }

  const handleSocial = async (provider, name) => {
    setSocialLoading(name)
    try {
      await provider()
      showToast(`Signed up with ${name}!`, 'success')
      setTimeout(() => navigate('/dashboard'), 800)
    } catch (err) {
      if (err.code !== 'auth/popup-closed-by-user') {
        showToast(`Failed to sign up with ${name}`)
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
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/30 mb-4">
            <HiUser className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Create your account</h1>
          <p className="text-slate-400 text-sm mt-1.5">Start your journey with us today</p>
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
              id="signup-username"
              label="Username"
              value={form.username}
              onChange={handleChange('username')}
              onBlur={handleBlur('username')}
              error={touched.username ? errors.username : ''}
              icon={HiUser}
              placeholder="johndoe"
              autoComplete="username"
              disabled={isSubmitting}
              aria-describedby="signup-username-error"
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <FormInput
              id="signup-email"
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
              aria-describedby="signup-email-error"
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <FormInput
              id="signup-password"
              label="Password"
              type="password"
              value={form.password}
              onChange={handleChange('password')}
              onBlur={handleBlur('password')}
              error={touched.password ? errors.password : ''}
              icon={HiLockClosed}
              placeholder="Create a strong password"
              autoComplete="new-password"
              disabled={isSubmitting}
              aria-describedby="signup-password-error"
            />
            <div className="mt-2">
              <PasswordStrength password={form.password} />
            </div>
          </motion.div>

          <motion.div variants={fadeUp}>
            <FormInput
              id="signup-confirm-password"
              label="Confirm Password"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange('confirmPassword')}
              onBlur={handleBlur('confirmPassword')}
              error={touched.confirmPassword ? errors.confirmPassword : ''}
              icon={HiLockClosed}
              placeholder="Confirm your password"
              autoComplete="new-password"
              disabled={isSubmitting}
              aria-describedby="signup-confirm-password-error"
            />
          </motion.div>

          <motion.div variants={fadeUp}>
            <label className="flex items-start gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-0.5 w-4 h-4 rounded border-white/[0.15] bg-white/[0.04] text-indigo-500 focus:ring-indigo-500/40 focus:ring-offset-0 transition-colors cursor-pointer"
              />
              <span className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors leading-relaxed">
                I agree to the{' '}
                <button type="button" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                  Terms of Service
                </button>{' '}
                and{' '}
                <button type="button" className="text-indigo-400 hover:text-indigo-300 font-medium transition-colors">
                  Privacy Policy
                </button>
              </span>
            </label>
          </motion.div>

          <motion.div variants={fadeUp} className="pt-1">
            <LoadingButton loading={loading} disabled={isSubmitting || !agreedToTerms}>
              Create account
            </LoadingButton>
          </motion.div>
        </form>

        <motion.p variants={fadeUp} className="text-center text-sm text-slate-400 mt-6">
          Already have an account?{' '}
          <Link
            to="/login"
            className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors focus:outline-none focus:underline"
          >
            Sign in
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
