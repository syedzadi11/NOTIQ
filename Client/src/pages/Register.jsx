import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'

const Register = () => {
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const { registerUser } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async () => {
    try {
      await registerUser(form)
      navigate('/login')
    } catch (err) {
      setError('Registration failed. Try again!')
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center">
      <div className="bg-[#1a1a2e] p-10 rounded-2xl w-full max-w-md border border-purple-700">

        <h1 className="text-purple-400 text-3xl font-bold text-center mb-2">
          Notiq
        </h1>
        <p className="text-gray-400 text-center mb-8">Create your account!</p>

        {error && (
          <p className="text-red-400 text-center mb-4">{error}</p>
        )}

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="w-full p-3 mb-4 bg-[#0f0f1a] border border-purple-700 rounded-lg text-white placeholder-gray-500 outline-none focus:border-purple-400"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-3 mb-6 bg-[#0f0f1a] border border-purple-700 rounded-lg text-white placeholder-gray-500 outline-none focus:border-purple-400"
        />

        <button
          onClick={handleSubmit}
          className="w-full p-3 bg-purple-700 hover:bg-purple-600 rounded-lg text-white font-semibold transition-colors cursor-pointer"
        >
          Register
        </button>

        <p className="text-gray-400 text-center mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-purple-400 hover:text-purple-300">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Register