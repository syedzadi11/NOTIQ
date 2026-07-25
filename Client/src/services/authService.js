import axios from 'axios'

const API_URL = 'http://127.0.0.1:5000/api'

export const register = (data) => {
  return axios.post(`${API_URL}/auth/register`, data)
}

export const login = (data) => {
  return axios.post(`${API_URL}/auth/login`, data)
}