


import axiosInstance from './axiosInstance'

export const getNotes = (page = 1, per_page = 10) => 
  axiosInstance.get(`/notes?page=${page}&per_page=${per_page}`)
export const getNote = (id) => axiosInstance.get(`/notes/${id}`)
export const createNote = (data) => axiosInstance.post('/notes', data)
export const updateNote = (id, data) => axiosInstance.put(`/notes/${id}`, data)
export const deleteNote = (id) => axiosInstance.delete(`/notes/${id}`)
export const pinNote = (id, is_pinned) => axiosInstance.put(`/notes/${id}`, { is_pinned })