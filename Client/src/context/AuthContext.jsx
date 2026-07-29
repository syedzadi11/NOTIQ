// import { createContext, useContext, useState } from 'react'
// import { login, register } from '../services/authService'

// const AuthContext = createContext()

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(
//     localStorage.getItem('token') ? true : false
//   )

//   const loginUser = async (data) => {
//     const res = await login(data)
//     localStorage.setItem('token', res.data.access_token)
//     setUser(true)
//   }

//   const registerUser = async (data) => {
//     await register(data)
//   }

//   const logout = () => {
//     localStorage.removeItem('token')
//     setUser(false)
//   }

//   return (
//     <AuthContext.Provider value={{ user, loginUser, registerUser, logout }}>
//       {children}
//     </AuthContext.Provider>
//   )
// }

// export const useAuth = () => useContext(AuthContext)





import { createContext, useContext, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { login, register } from '../services/authService'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    localStorage.getItem('token') ? true : false
  )
  const queryClient = useQueryClient()

  const loginUser = async (data) => {
    const res = await login(data)
    localStorage.setItem('token', res.data.access_token)
    localStorage.setItem('refresh_token', res.data.refresh_token)
    setUser(true)
  }

  const registerUser = async (data) => {
    await register(data)
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('refresh_token')
    queryClient.clear()
    setUser(false)
  }

  return (
    <AuthContext.Provider value={{ user, loginUser, registerUser, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)