

// import axios from 'axios'

// const API_URL = 'http://127.0.0.1:5000/api'

// const getToken = () => localStorage.getItem('token')

// const authHeader = () => ({
//   headers: { Authorization: `Bearer ${getToken()}` }
// })

// export const getNotes = () => {
//   return axios.get(`${API_URL}/notes`, authHeader())
// }

// export const getNote = (id) => {
//   return axios.get(`${API_URL}/notes/${id}`, authHeader())
// }

// export const createNote = (data) => {
//   return axios.post(`${API_URL}/notes`, data, authHeader())
// }

// export const updateNote = (id, data) => {
//   return axios.put(`${API_URL}/notes/${id}`, data, authHeader())
// }

// export const deleteNote = (id) => {
//   return axios.delete(`${API_URL}/notes/${id}`, authHeader())
// }

// export const pinNote = (id, is_pinned) => {
//   return axios.put(`${API_URL}/notes/${id}`, { is_pinned }, authHeader())
// }





import axios from 'axios'

const API_URL = 'http://127.0.0.1:5000/api'
const getToken = () => localStorage.getItem('token')
const authHeader = () => ({
  headers: { Authorization: `Bearer ${getToken()}` }
})

export const getNotes = () => axios.get(`${API_URL}/notes`, authHeader())
export const getNote = (id) => axios.get(`${API_URL}/notes/${id}`, authHeader())
export const createNote = (data) => axios.post(`${API_URL}/notes`, data, authHeader())
export const updateNote = (id, data) => axios.put(`${API_URL}/notes/${id}`, data, authHeader())
export const deleteNote = (id) => axios.delete(`${API_URL}/notes/${id}`, authHeader())
export const pinNote = (id, is_pinned) => axios.put(`${API_URL}/notes/${id}`, { is_pinned }, authHeader())