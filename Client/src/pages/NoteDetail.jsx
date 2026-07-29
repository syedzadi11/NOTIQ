import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getNote, updateNote, deleteNote } from '../services/noteService'

const NoteDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const { isLoading, isError } = useQuery({
    queryKey: ['note', id],
    queryFn: async () => {
      const res = await getNote(id)
      setTitle(res.data.title)
      setContent(res.data.content)
      return res.data
    }
  })

  const updateMutation = useMutation({
    mutationFn: () => updateNote(id, { title, content }),
    onSuccess: () => {
      queryClient.invalidateQueries(['notes'])
      setEditing(false)
    }
  })

  const deleteMutation = useMutation({
    mutationFn: () => deleteNote(id),
    onSuccess: () => {
      queryClient.invalidateQueries(['notes'])
      navigate('/dashboard')
    }
  })

  if (isLoading) return (
    <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center">
      <p className="text-gray-400">Loading...</p>
    </div>
  )

  if (isError) return (
    <div className="min-h-screen bg-[#0f0f1a] flex items-center justify-center">
      <p className="text-red-400">Note not found!</p>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#0f0f1a] p-8">
      <button
        onClick={() => navigate('/dashboard')}
        className="text-purple-400 hover:text-purple-300 mb-6 cursor-pointer"
      >
        ← Back to Dashboard
      </button>

      <div className="bg-[#1a1a2e] border border-purple-700 rounded-2xl p-8 max-w-2xl mx-auto">
        {editing ? (
          <>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 mb-4 bg-[#0f0f1a] border border-purple-700 rounded-lg text-white outline-none text-xl font-bold"
            />
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={8}
              className="w-full p-3 mb-6 bg-[#0f0f1a] border border-purple-700 rounded-lg text-white outline-none resize-none"
            />
            <div className="flex gap-3">
              <button
                onClick={() => updateMutation.mutate()}
                disabled={updateMutation.isPending}
                className="px-6 py-2 bg-purple-700 hover:bg-purple-600 rounded-lg text-white cursor-pointer transition-colors disabled:opacity-50"
              >
                {updateMutation.isPending ? 'Saving...' : 'Save'}
              </button>
              <button
                onClick={() => setEditing(false)}
                className="px-6 py-2 border border-purple-700 hover:bg-purple-900 rounded-lg text-purple-400 cursor-pointer transition-colors"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <h1 className="text-white text-2xl font-bold mb-4">{title}</h1>
            <p className="text-gray-400 mb-8 leading-relaxed">{content}</p>
            <div className="flex gap-3">
              <button
                onClick={() => setEditing(true)}
                className="px-6 py-2 bg-purple-700 hover:bg-purple-600 rounded-lg text-white cursor-pointer transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => deleteMutation.mutate()}
                disabled={deleteMutation.isPending}
                className="px-6 py-2 border border-red-500 hover:bg-red-900 rounded-lg text-red-400 cursor-pointer transition-colors disabled:opacity-50"
              >
                {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default NoteDetail



