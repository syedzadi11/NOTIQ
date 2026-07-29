





// import { useState } from 'react'
// import { useAuth } from '../context/AuthContext'
// import { useNavigate, Link } from 'react-router-dom'
// import toast from 'react-hot-toast'

// const Login = () => {
//   const [form, setForm] = useState({ username: '', password: '' })
//   const [loading, setLoading] = useState(false)
//   const { loginUser } = useAuth()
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
//       await loginUser(form)
//       toast.success('Welcome back!')
//       navigate('/dashboard')
//     } catch (err) {
//       toast.error('Invalid username or password!')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
//       <div className="bg-[#11112a] p-10 rounded-2xl w-full max-w-md border border-purple-700/50">

//         <h1 className="text-purple-400 text-3xl font-bold text-center mb-2">Notiq</h1>
//         <p className="text-gray-400 text-center mb-8">Welcome back!</p>

//         <input
//           name="username"
//           placeholder="Username"
//           value={form.username}
//           onChange={handleChange}
//           className="w-full p-3 mb-4 bg-[#0a0a12] border border-purple-700/50 rounded-xl text-white placeholder-gray-600 outline-none focus:border-purple-400 transition-colors"
//         />

//         <input
//           name="password"
//           type="password"
//           placeholder="Password"
//           value={form.password}
//           onChange={handleChange}
//           className="w-full p-3 mb-6 bg-[#0a0a12] border border-purple-700/50 rounded-xl text-white placeholder-gray-600 outline-none focus:border-purple-400 transition-colors"
//         />

//         <button
//           onClick={handleSubmit}
//           disabled={loading}
//           className="w-full p-3 bg-purple-700 hover:bg-purple-600 rounded-xl text-white font-semibold transition-colors cursor-pointer disabled:opacity-50"
//         >
//           {loading ? 'Logging in...' : 'Login'}
//         </button>

//         <p className="text-gray-400 text-center mt-6">
//           Don't have an account?{' '}
//           <Link to="/register" className="text-purple-400 hover:text-purple-300">Register</Link>
//         </p>
//       </div>
//     </div>
//   )
// }

// export default Login








import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'
import toast from 'react-hot-toast'

const Login = () => {
  const [form, setForm] = useState({ username: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const { loginUser } = useAuth()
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
    return true
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      await loginUser(form)
      toast.success('Welcome back!')
      navigate('/dashboard')
    } catch (err) {
      toast.error('Invalid username or password!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0a0a12] flex items-center justify-center">
      <div className="bg-[#11112a] p-10 rounded-2xl w-full max-w-md border border-purple-700/50">

        <h1 className="text-purple-400 text-3xl font-bold text-center mb-2">Notiq</h1>
        <p className="text-gray-400 text-center mb-8">Welcome back!</p>

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="w-full p-3 mb-4 bg-[#0a0a12] border border-purple-700/50 rounded-xl text-white placeholder-gray-600 outline-none focus:border-purple-400 transition-colors"
        />

        {/* Password with eye icon */}
        <div className="relative mb-6">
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

        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full p-3 bg-purple-700 hover:bg-purple-600 rounded-xl text-white font-semibold transition-colors cursor-pointer disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p className="text-gray-400 text-center mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-purple-400 hover:text-purple-300">Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login