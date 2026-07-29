

// import { useState } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useNavigate, Link } from 'react-router-dom'
// import toast from 'react-hot-toast'

// const Register = () => {
//   const [form, setForm] = useState({ username: '', password: '' })
//   const [loading, setLoading] = useState(false)
//   const { registerUser } = useAuth()
//   const navigate = useNavigate()

//   const validate = () => {
//     if (!form.username || !form.password) {
//       toast.error('All fields are required!')
//       return false
//     }
//     if (form.username.length < 3) {
//       toast.error('Username must be at least 3 characters!')
//       return false
//     }
//     if (form.password.length < 6) {
//       toast.error('Password must be at least 6 characters!')
//       return false
//     }
//     return true
//   }

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value })
//   }

//   const handleSubmit = async () => {
//     if (!validate()) return
//     setLoading(true)
//     try {
//       await registerUser(form)
//       toast.success('Account created! Please login.')
//       navigate('/login')
//     } catch (err) {
//       toast.error('Username already exists!')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
//       <div className="bg-[#11112a] p-10 rounded-2xl w-full max-w-md border border-purple-700/50">

//         <h1 className="text-purple-400 text-3xl font-bold text-center mb-2">Notiq</h1>
//         <p className="text-gray-400 text-center mb-8">Create your account!</p>

//         <input
//           name="username"
//           placeholder="Username (min 3 characters)"
//           value={form.username}
//           onChange={handleChange}
//           className="w-full p-3 mb-4 bg-[#0a0a12] border border-purple-700/50 rounded-xl text-white placeholder-gray-600 outline-none focus:border-purple-400 transition-colors"
//         />

//         <input
//           name="password"
//           type="password"
//           placeholder="Password (min 6 characters)"
//           value={form.password}
//           onChange={handleChange}
//           className="w-full p-3 mb-6 bg-[#0a0a12] border border-purple-700/50 rounded-xl text-white placeholder-gray-600 outline-none focus:border-purple-400 transition-colors"
//         />

//         <button
//           onClick={handleSubmit}
//           disabled={loading}
//           className="w-full p-3 bg-purple-700 hover:bg-purple-600 rounded-xl text-white font-semibold transition-colors cursor-pointer disabled:opacity-50"
//         >
//           {loading ? 'Creating account...' : 'Register'}
//         </button>

//         <p className="text-gray-400 text-center mt-6">
//           Already have an account?{' '}
//           <Link to="/login" className="text-purple-400 hover:text-purple-300">Login</Link>
//         </p>
//       </div>
//     </div>
//   )
// }

// export default Register









import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const PasswordStrength = ({ password }) => {
  const checks = [
    { label: 'Min 6 characters', valid: password.length >= 6 },
    { label: 'Uppercase letter (A-Z)', valid: /[A-Z]/.test(password) },
    { label: 'Number (0-9)', valid: /[0-9]/.test(password) },
    { label: 'Special character (!@#$%^&*)', valid: /[!@#$%^&*]/.test(password) },
  ]

  const passed = checks.filter(c => c.valid).length
  const strength = passed === 0 ? '' : passed <= 1 ? 'Weak' : passed <= 2 ? 'Fair' : passed <= 3 ? 'Good' : 'Strong'
  const colors = { Weak: 'bg-red-500', Fair: 'bg-orange-500', Good: 'bg-yellow-500', Strong: 'bg-green-500' }
  const widths = { Weak: 'w-1/4', Fair: 'w-2/4', Good: 'w-3/4', Strong: 'w-full' }

  if (!password) return null

  return (
    <div className="mb-4">
      <div className="h-1.5 bg-purple-900/30 rounded-full mb-2">
        <div className={`h-full rounded-full transition-all ${colors[strength] || ''} ${widths[strength] || 'w-0'}`} />
      </div>
      <p className={`text-xs mb-2 font-medium ${
        strength === 'Strong' ? 'text-green-400' :
        strength === 'Good' ? 'text-yellow-400' :
        strength === 'Fair' ? 'text-orange-400' : 'text-red-400'
      }`}>{strength}</p>
      <div className="flex flex-col gap-1">
        {checks.map((check, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className={`text-xs ${check.valid ? 'text-green-400' : 'text-gray-600'}`}>
              {check.valid ? '✅' : '❌'}
            </span>
            <span className={`text-xs ${check.valid ? 'text-green-400' : 'text-gray-600'}`}>
              {check.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

const Register = () => {
  const [form, setForm] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const { registerUser } = useAuth()
  const navigate = useNavigate()

  const validate = () => {
    if (!form.username || !form.password) {
      toast.error('All fields are required!')
      return false
    }
    if (form.username.length < 3) {
      toast.error('Username must be at least 3 characters!')
      return false
    }
    if (form.password.length < 6) {
      toast.error('Password must be at least 6 characters!')
      return false
    }
    if (!/[A-Z]/.test(form.password)) {
      toast.error('Password must contain at least one uppercase letter!')
      return false
    }
    if (!/[0-9]/.test(form.password)) {
      toast.error('Password must contain at least one number!')
      return false
    }
    if (!/[!@#$%^&*]/.test(form.password)) {
      toast.error('Password must contain at least one special character!')
      return false
    }
    return true
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      await registerUser(form)
      toast.success('Account created! Please login.')
      navigate('/login')
    } catch (err) {
      toast.error('Username already exists!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
      <div className="bg-[#11112a] p-10 rounded-2xl w-full max-w-md border border-purple-700/50">

        <h1 className="text-purple-400 text-3xl font-bold text-center mb-2">Notiq</h1>
        <p className="text-gray-400 text-center mb-8">Create your account!</p>

        <input
          name="username"
          placeholder="Username (min 3 characters)"
          value={form.username}
          onChange={handleChange}
          className="w-full p-3 mb-4 bg-[#0a0a12] border border-purple-700/50 rounded-xl text-white placeholder-gray-600 outline-none focus:border-purple-400 transition-colors"
        />

        {/* Password with eye icon */}
        <div className="relative mb-3">
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-3 pr-12 bg-[#0a0a12] border border-purple-700/50 rounded-xl text-white placeholder-gray-600 outline-none focus:border-purple-400 transition-colors"
          />
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-purple-400 transition-colors cursor-pointer text-lg"
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>

        <PasswordStrength password={form.password} />

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full p-3 bg-purple-700 hover:bg-purple-600 rounded-xl text-white font-semibold transition-colors cursor-pointer disabled:opacity-50"
        >
          {loading ? 'Creating account...' : 'Register'}
        </button>

        <p className="text-gray-400 text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400 hover:text-purple-300">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register