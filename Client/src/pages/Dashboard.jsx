// import { useState } from 'react'
// import { useNavigate } from 'react-router-dom'
// import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
// import { useAuth } from '../context/AuthContext'
// import { getNotes, createNote, deleteNote, pinNote } from '../services/noteService'
// import toast from 'react-hot-toast'
// import NoteSkeleton from '../components/NoteSkeleton'

// const COLORS = [
//   { name: 'purple', border: 'border-l-purple-500' },
//   { name: 'blue', border: 'border-l-blue-500' },
//   { name: 'green', border: 'border-l-emerald-500' },
//   { name: 'pink', border: 'border-l-pink-500' },
// ]

// const AVAILABLE_TAGS = ['Work', 'Personal', 'Ideas']

// const TAG_STYLES = {
//   Work: 'bg-purple-900/40 text-purple-300',
//   Personal: 'bg-blue-900/40 text-blue-300',
//   Ideas: 'bg-emerald-900/40 text-emerald-300',
// }

// const Dashboard = () => {
//   const { logout } = useAuth()
//   const navigate = useNavigate()
//   const queryClient = useQueryClient()
//   const [title, setTitle] = useState('')
//   const [content, setContent] = useState('')
//   const [showForm, setShowForm] = useState(false)
//   const [search, setSearch] = useState('')
//   const [selectedColor, setSelectedColor] = useState('purple')
//   const [selectedTags, setSelectedTags] = useState([])
//   const [filterTag, setFilterTag] = useState('All')
//   const [page, setPage] = useState(1)
//   const [noteColors, setNoteColors] = useState(
//     JSON.parse(localStorage.getItem('noteColors') || '{}')
//   )

//   const { data, isLoading, isError } = useQuery({
//     queryKey: ['notes', page],
//     queryFn: async () => {
//       const res = await getNotes(page, 10)
//       return res.data
//     },
//     keepPreviousData: true
//   })

//   const notes = data?.notes || []
//   const totalPages = data?.pages || 1
//   const hasNext = data?.has_next || false
//   const hasPrev = data?.has_prev || false

//   const filteredNotes = notes.filter(note => {
//     const matchSearch =
//       note.title.toLowerCase().includes(search.toLowerCase()) ||
//       note.content.toLowerCase().includes(search.toLowerCase())
//     const matchTag =
//       filterTag === 'All' ||
//       (note.tags && note.tags.some(t => t.name === filterTag))
//     return matchSearch && matchTag
//   })

//   const pinnedList = filteredNotes.filter(n => n.is_pinned)
//   const unpinnedList = filteredNotes.filter(n => !n.is_pinned)

//   const createMutation = useMutation({
//     mutationFn: createNote,
//     onSuccess: (res) => {
//       const newColors = { ...noteColors, [res.data.id]: selectedColor }
//       localStorage.setItem('noteColors', JSON.stringify(newColors))
//       setNoteColors(newColors)
//       queryClient.invalidateQueries(['notes'])
//       setTitle('')
//       setContent('')
//       setSelectedColor('purple')
//       setSelectedTags([])
//       setShowForm(false)
//       toast.success('Note created!')
//     },
//     onError: () => toast.error('Failed to create note!')
//   })

//   const deleteMutation = useMutation({
//     mutationFn: deleteNote,
//     onSuccess: () => {
//       queryClient.invalidateQueries(['notes'])
//       toast.success('Note deleted!')
//     },
//     onError: () => toast.error('Failed to delete note!')
//   })

//   const pinMutation = useMutation({
//     mutationFn: ({ id, is_pinned }) => pinNote(id, is_pinned),
//     onSuccess: (_, variables) => {
//       queryClient.invalidateQueries(['notes'])
//       toast.success(variables.is_pinned ? 'Note pinned!' : 'Note unpinned!')
//     },
//     onError: () => toast.error('Failed to pin note!')
//   })

//   const handleCreate = () => {
//     if (!title || !content) {
//       toast.error('Title and content are required!')
//       return
//     }
//     createMutation.mutate({ title, content, tags: selectedTags })
//   }

//   const toggleTag = (tag) => {
//     setSelectedTags(prev =>
//       prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
//     )
//   }

//   const getCardColor = (id) => {
//     const color = noteColors[id] || 'purple'
//     return COLORS.find(c => c.name === color) || COLORS[0]
//   }

//   const NoteCard = ({ note }) => {
//     const cardColor = getCardColor(note.id)
//     return (
//       <div
//         onClick={() => navigate(`/notes/${note.id}`)}
//         className={`bg-[#11112a] border-l-4 border border-purple-900/30 rounded-2xl p-5 transition-all cursor-pointer hover:shadow-lg overflow-hidden flex flex-col group relative ${cardColor.border} ${note.is_pinned ? 'ring-1 ring-purple-500/30' : ''}`}
//       >
//         <button
//           onClick={(e) => {
//             e.stopPropagation()
//             pinMutation.mutate({ id: note.id, is_pinned: !note.is_pinned })
//           }}
//           className={`absolute top-3 right-3 text-sm transition-all ${note.is_pinned ? 'opacity-100 text-purple-400' : 'opacity-0 group-hover:opacity-100 text-gray-600 hover:text-purple-400'}`}
//         >
//           📌
//         </button>

//         {note.tags && note.tags.length > 0 && (
//           <div className="flex gap-1 flex-wrap mb-2">
//             {note.tags.map((tag, index) => (
//             <span
//               key={index}
//               className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_STYLES[tag.name] || TAG_STYLES[tag] || 'bg-gray-800 text-gray-300'}`}
//             >
//               {tag.name || tag}
//             </span>
//           ))}
            
//           </div>
//         )}

//         <h3 className="text-white font-semibold text-base mb-2 truncate pr-6">
//           {note.title}
//         </h3>
//         <p className="text-gray-500 text-sm mb-4 line-clamp-2 break-words flex-1">
//           {note.content}
//         </p>
//         <div className="flex justify-between items-center mt-auto">
//           <span className="text-gray-700 text-xs">
//             {new Date(note.created_at).toLocaleDateString()}
//           </span>
//           <button
//             onClick={(e) => {
//               e.stopPropagation()
//               deleteMutation.mutate(note.id)
//             }}
//             className="text-red-400/70 hover:text-red-400 text-xs cursor-pointer transition-colors opacity-0 group-hover:opacity-100"
//           >
//             Delete
//           </button>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-[#0a0a12] flex flex-col md:flex-row">

//       {/* Sidebar */}
//       <div className="w-full md:w-60 md:min-h-screen bg-[#11112a] border-b md:border-b-0 md:border-r border-purple-900/40 p-4 md:p-6 flex md:flex-col gap-3 md:gap-0 md:fixed">
//         <h1 className="text-purple-400 text-2xl font-bold md:mb-6">Notiq</h1>

//         <button
//           onClick={() => setShowForm(true)}
//           className="p-3 bg-gradient-to-r from-purple-700 to-purple-500 hover:from-purple-600 hover:to-purple-400 rounded-xl text-white font-semibold md:mb-6 cursor-pointer transition-all text-sm"
//         >
//           + New Note
//         </button>

//         <div className="hidden md:block">
//           <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">Tags</p>
//           <div
//             onClick={() => setFilterTag('All')}
//             className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer text-sm mb-1 transition-colors ${filterTag === 'All' ? 'bg-purple-900/30 text-purple-300' : 'text-gray-500 hover:text-gray-300'}`}
//           >
//             📝 All Notes
//           </div>
//           {AVAILABLE_TAGS.map(tag => (
//             <div
//               key={tag}
//               onClick={() => setFilterTag(tag)}
//               className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer text-sm mb-1 transition-colors ${filterTag === tag ? 'bg-purple-900/30 text-purple-300' : 'text-gray-500 hover:text-gray-300'}`}
//             >
//               <span className={`w-2 h-2 rounded-full ${tag === 'Work' ? 'bg-purple-400' : tag === 'Personal' ? 'bg-blue-400' : 'bg-emerald-400'}`} />
//               {tag}
//             </div>
//           ))}
//         </div>

//         <div className="hidden md:flex flex-1" />

//         <div className="hidden md:block border-t border-purple-900/30 pt-4 mt-4">
//           <button
//             onClick={logout}
//             className="w-full p-3 border border-purple-900/50 hover:bg-purple-900/20 rounded-xl text-purple-400 cursor-pointer transition-colors text-sm"
//           >
//             ⏻ &nbsp; Logout
//           </button>
//         </div>

//         <button onClick={logout} className="md:hidden p-3 border border-purple-900/50 rounded-xl text-purple-400 cursor-pointer text-sm">
//           Logout
//         </button>
//       </div>

//       {/* Main Content */}
//       <div className="md:ml-60 flex-1 p-4 md:p-8">

//         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
//           <h2 className="text-white text-xl font-bold">My Notes</h2>
//           <div className="relative w-full sm:max-w-xs">
//             <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">🔍</span>
//             <input
//               type="text"
//               placeholder="Search notes..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full bg-[#11112a] border border-purple-900/40 rounded-xl py-2 pl-9 pr-4 text-sm text-gray-300 placeholder-gray-600 outline-none focus:border-purple-500 transition-colors"
//             />
//           </div>
//         </div>

//         <div className="flex gap-2 flex-wrap mb-6">
//           {['All', ...AVAILABLE_TAGS].map(tag => (
//             <button
//               key={tag}
//               onClick={() => setFilterTag(tag)}
//               className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${filterTag === tag ? 'bg-purple-900/50 border-purple-500 text-purple-300' : 'border-purple-900/30 text-gray-500 hover:text-gray-300'}`}
//             >
//               {tag}
//             </button>
//           ))}
//         </div>

//         {isError && <p className="text-red-400 mb-4 text-sm">Failed to load notes</p>}

//         {showForm && (
//           <div className="bg-[#11112a] border border-purple-700/50 rounded-2xl p-4 md:p-6 mb-6">
//             <input
//               placeholder="Title"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               className="w-full p-3 mb-3 bg-[#0a0a12] border border-purple-900/40 rounded-xl text-white placeholder-gray-600 outline-none focus:border-purple-500 transition-colors text-sm"
//             />
//             <textarea
//               placeholder="Write your note..."
//               value={content}
//               onChange={(e) => setContent(e.target.value)}
//               rows={4}
//               className="w-full p-3 mb-4 bg-[#0a0a12] border border-purple-900/40 rounded-xl text-white placeholder-gray-600 outline-none resize-none focus:border-purple-500 transition-colors text-sm"
//             />

//             <div className="flex items-center gap-2 mb-4 flex-wrap">
//               <span className="text-gray-500 text-xs">Tags:</span>
//               {AVAILABLE_TAGS.map(tag => (
//                 <button
//                   key={tag}
//                   onClick={() => toggleTag(tag)}
//                   className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${selectedTags.includes(tag) ? TAG_STYLES[tag] + ' border-transparent' : 'border-purple-900/30 text-gray-500'}`}
//                 >
//                   {tag}
//                 </button>
//               ))}
//             </div>

//             <div className="flex items-center gap-3 mb-4">
//               <span className="text-gray-500 text-xs">Color:</span>
//               {COLORS.map(c => (
//                 <button
//                   key={c.name}
//                   onClick={() => setSelectedColor(c.name)}
//                   className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${c.name === 'purple' ? 'bg-purple-500' : c.name === 'blue' ? 'bg-blue-500' : c.name === 'green' ? 'bg-emerald-500' : 'bg-pink-500'} ${selectedColor === c.name ? 'border-white scale-110' : 'border-transparent'}`}
//                 />
//               ))}
//             </div>

//             <div className="flex gap-3">
//               <button
//                 onClick={handleCreate}
//                 disabled={createMutation.isPending}
//                 className="px-5 py-2 bg-purple-700 hover:bg-purple-600 rounded-xl text-white cursor-pointer transition-colors disabled:opacity-50 text-sm font-medium"
//               >
//                 {createMutation.isPending ? 'Saving...' : 'Save'}
//               </button>
//               <button
//                 onClick={() => setShowForm(false)}
//                 className="px-5 py-2 border border-purple-900/50 hover:bg-purple-900/20 rounded-xl text-purple-400 cursor-pointer transition-colors text-sm"
//               >
//                 Cancel
//               </button>
//             </div>
//           </div>
//         )}

//         {isLoading && (
//          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//           {[...Array(6)].map((_, i) => (
//             <NoteSkeleton key={i} />
//           ))}
//          </div>
//        )}

//         {!isLoading && filteredNotes.length === 0 && (
//           <div className="flex flex-col items-center justify-center mt-20">
//             <p className="text-4xl mb-4">📝</p>
//             <p className="text-gray-500 text-lg">No notes found!</p>
//           </div>
//         )}

//         {!isLoading && pinnedList.length > 0 && (
//           <div className="mb-6">
//             <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">📌 Pinned</p>
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {pinnedList.map(note => <NoteCard key={note.id} note={note} />)}
//             </div>
//           </div>
//         )}

//         {!isLoading && unpinnedList.length > 0 && (
//           <div>
//             {pinnedList.length > 0 && (
//               <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">All Notes</p>
//             )}
//             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//               {unpinnedList.map(note => <NoteCard key={note.id} note={note} />)}
//             </div>
//           </div>
//         )}

//         {/* Pagination */}
//         {totalPages > 1 && (
//           <div className="flex justify-center items-center gap-4 mt-8">
//             <button
//               onClick={() => setPage(p => p - 1)}
//               disabled={!hasPrev}
//               className="px-4 py-2 border border-purple-900/50 rounded-xl text-purple-400 text-sm cursor-pointer disabled:opacity-30 hover:bg-purple-900/20 transition-colors"
//             >
//               ← Prev
//             </button>
//             <span className="text-gray-500 text-sm">
//               Page {page} of {totalPages}
//             </span>
//             <button
//               onClick={() => setPage(p => p + 1)}
//               disabled={!hasNext}
//               className="px-4 py-2 border border-purple-900/50 rounded-xl text-purple-400 text-sm cursor-pointer disabled:opacity-30 hover:bg-purple-900/20 transition-colors"
//             >
//               Next →
//             </button>
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }

// export default Dashboard









import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useAuth } from '../context/AuthContext'
import { getNotes, createNote, deleteNote, pinNote } from '../services/noteService'
import toast from 'react-hot-toast'
import NoteSkeleton from '../components/NoteSkeleton'

const COLORS = [
  { name: 'purple', border: 'border-l-purple-500' },
  { name: 'blue', border: 'border-l-blue-500' },
  { name: 'green', border: 'border-l-emerald-500' },
  { name: 'pink', border: 'border-l-pink-500' },
]

const AVAILABLE_TAGS = ['Work', 'Personal', 'Ideas']

const TAG_STYLES = {
  Work: 'bg-purple-900/40 text-purple-300',
  Personal: 'bg-blue-900/40 text-blue-300',
  Ideas: 'bg-emerald-900/40 text-emerald-300',
}

const Dashboard = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [selectedColor, setSelectedColor] = useState('purple')
  const [selectedTags, setSelectedTags] = useState([])
  const [filterTag, setFilterTag] = useState('All')
  const [page, setPage] = useState(1)
  const [noteColors, setNoteColors] = useState(
    JSON.parse(localStorage.getItem('noteColors') || '{}')
  )

  const { data, isLoading, isError } = useQuery({
    queryKey: ['notes', page],
    queryFn: async () => {
      const res = await getNotes(page, 10)
      return res.data
    },
    keepPreviousData: true
  })

  const notes = data?.notes || []
  const totalPages = data?.pages || 1
  const hasNext = data?.has_next || false
  const hasPrev = data?.has_prev || false

  const getTagName = (tag) => tag?.name || tag

  const filteredNotes = notes.filter(note => {
    const matchSearch =
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
    const matchTag =
      filterTag === 'All' ||
      (note.tags && note.tags.some(t => getTagName(t) === filterTag))
    return matchSearch && matchTag
  })

  const pinnedList = filteredNotes.filter(n => n.is_pinned)
  const unpinnedList = filteredNotes.filter(n => !n.is_pinned)

  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: (res) => {
      const newColors = { ...noteColors, [res.data.id]: selectedColor }
      localStorage.setItem('noteColors', JSON.stringify(newColors))
      setNoteColors(newColors)
      queryClient.invalidateQueries(['notes'])
      setTitle('')
      setContent('')
      setSelectedColor('purple')
      setSelectedTags([])
      setShowForm(false)
      toast.success('Note created!')
    },
    onError: () => toast.error('Failed to create note!')
  })

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries(['notes'])
      toast.success('Note deleted!')
    },
    onError: () => toast.error('Failed to delete note!')
  })

  const pinMutation = useMutation({
    mutationFn: ({ id, is_pinned }) => pinNote(id, is_pinned),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(['notes'])
      toast.success(variables.is_pinned ? 'Note pinned!' : 'Note unpinned!')
    },
    onError: () => toast.error('Failed to pin note!')
  })

  const handleCreate = () => {
    if (!title || !content) {
      toast.error('Title and content are required!')
      return
    }
    createMutation.mutate({ title, content, tags: selectedTags })
  }

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  const getCardColor = (id) => {
    const color = noteColors[id] || 'purple'
    return COLORS.find(c => c.name === color) || COLORS[0]
  }

  const NoteCard = ({ note }) => {
    const cardColor = getCardColor(note.id)
    return (
      <div
        onClick={() => navigate(`/notes/${note.id}`)}
        className={`bg-[#11112a] border-l-4 border border-purple-900/30 rounded-2xl p-5 transition-all cursor-pointer hover:shadow-lg overflow-hidden flex flex-col group relative ${cardColor.border} ${note.is_pinned ? 'ring-1 ring-purple-500/30' : ''}`}
      >
        <button
          onClick={(e) => {
            e.stopPropagation()
            pinMutation.mutate({ id: note.id, is_pinned: !note.is_pinned })
          }}
          className={`absolute top-3 right-3 text-sm transition-all ${note.is_pinned ? 'opacity-100 text-purple-400' : 'opacity-0 group-hover:opacity-100 text-gray-600 hover:text-purple-400'}`}
        >
          📌
        </button>

        {note.tags && note.tags.length > 0 && (
          <div className="flex gap-1 flex-wrap mb-2">
            {note.tags.map((tag, index) => {
              const tagName = getTagName(tag)
              return (
                <span
                  key={index}
                  className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_STYLES[tagName] || 'bg-gray-800 text-gray-300'}`}
                >
                  {tagName}
                </span>
              )
            })}
          </div>
        )}

        <h3 className="text-white font-semibold text-base mb-2 truncate pr-6">
          {note.title}
        </h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 break-words flex-1">
          {note.content}
        </p>
        <div className="flex justify-between items-center mt-auto">
          <span className="text-gray-700 text-xs">
            {new Date(note.created_at).toLocaleDateString()}
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation()
              deleteMutation.mutate(note.id)
            }}
            className="text-red-400/70 hover:text-red-400 text-xs cursor-pointer transition-colors opacity-0 group-hover:opacity-100"
          >
            Delete
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0a0a12] flex flex-col md:flex-row">

      {/* Sidebar */}
      <div className="w-full md:w-60 md:min-h-screen bg-[#11112a] border-b md:border-b-0 md:border-r border-purple-900/40 p-4 md:p-6 flex md:flex-col gap-3 md:gap-0 md:fixed">
        <h1 className="text-purple-400 text-2xl font-bold md:mb-6">Notiq</h1>

        <button
          onClick={() => setShowForm(true)}
          className="p-3 bg-gradient-to-r from-purple-700 to-purple-500 hover:from-purple-600 hover:to-purple-400 rounded-xl text-white font-semibold md:mb-6 cursor-pointer transition-all text-sm"
        >
          + New Note
        </button>

        <div className="hidden md:block">
          <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">Tags</p>
          <div
            onClick={() => setFilterTag('All')}
            className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer text-sm mb-1 transition-colors ${filterTag === 'All' ? 'bg-purple-900/30 text-purple-300' : 'text-gray-500 hover:text-gray-300'}`}
          >
            📝 All Notes
          </div>
          {AVAILABLE_TAGS.map(tag => (
            <div
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer text-sm mb-1 transition-colors ${filterTag === tag ? 'bg-purple-900/30 text-purple-300' : 'text-gray-500 hover:text-gray-300'}`}
            >
              <span className={`w-2 h-2 rounded-full ${tag === 'Work' ? 'bg-purple-400' : tag === 'Personal' ? 'bg-blue-400' : 'bg-emerald-400'}`} />
              {tag}
            </div>
          ))}
        </div>

        <div className="hidden md:flex flex-1" />

        <div className="hidden md:block border-t border-purple-900/30 pt-4 mt-4">
          <button
            onClick={logout}
            className="w-full p-3 border border-purple-900/50 hover:bg-purple-900/20 rounded-xl text-purple-400 cursor-pointer transition-colors text-sm"
          >
            ⏻ &nbsp; Logout
          </button>
        </div>

        <button onClick={logout} className="md:hidden p-3 border border-purple-900/50 rounded-xl text-purple-400 cursor-pointer text-sm">
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="md:ml-60 flex-1 p-4 md:p-8">

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <h2 className="text-white text-xl font-bold">My Notes</h2>
          <div className="relative w-full sm:max-w-xs">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">🔍</span>
            <input
              type="text"
              placeholder="Search notes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#11112a] border border-purple-900/40 rounded-xl py-2 pl-9 pr-4 text-sm text-gray-300 placeholder-gray-600 outline-none focus:border-purple-500 transition-colors"
            />
          </div>
        </div>

        <div className="flex gap-2 flex-wrap mb-6">
          {['All', ...AVAILABLE_TAGS].map(tag => (
            <button
              key={tag}
              onClick={() => setFilterTag(tag)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${filterTag === tag ? 'bg-purple-900/50 border-purple-500 text-purple-300' : 'border-purple-900/30 text-gray-500 hover:text-gray-300'}`}
            >
              {tag}
            </button>
          ))}
        </div>

        {isError && <p className="text-red-400 mb-4 text-sm">Failed to load notes</p>}

        {showForm && (
          <div className="bg-[#11112a] border border-purple-700/50 rounded-2xl p-4 md:p-6 mb-6">
            <input
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 mb-3 bg-[#0a0a12] border border-purple-900/40 rounded-xl text-white placeholder-gray-600 outline-none focus:border-purple-500 transition-colors text-sm"
            />
            <textarea
              placeholder="Write your note..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className="w-full p-3 mb-4 bg-[#0a0a12] border border-purple-900/40 rounded-xl text-white placeholder-gray-600 outline-none resize-none focus:border-purple-500 transition-colors text-sm"
            />

            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className="text-gray-500 text-xs">Tags:</span>
              {AVAILABLE_TAGS.map(tag => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${selectedTags.includes(tag) ? TAG_STYLES[tag] + ' border-transparent' : 'border-purple-900/30 text-gray-500'}`}
                >
                  {tag}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 mb-4">
              <span className="text-gray-500 text-xs">Color:</span>
              {COLORS.map(c => (
                <button
                  key={c.name}
                  onClick={() => setSelectedColor(c.name)}
                  className={`w-6 h-6 rounded-full border-2 transition-all cursor-pointer ${c.name === 'purple' ? 'bg-purple-500' : c.name === 'blue' ? 'bg-blue-500' : c.name === 'green' ? 'bg-emerald-500' : 'bg-pink-500'} ${selectedColor === c.name ? 'border-white scale-110' : 'border-transparent'}`}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleCreate}
                disabled={createMutation.isPending}
                className="px-5 py-2 bg-purple-700 hover:bg-purple-600 rounded-xl text-white cursor-pointer transition-colors disabled:opacity-50 text-sm font-medium"
              >
                {createMutation.isPending ? 'Saving...' : 'Save'}
              </button>
              <button
                onClick={() => setShowForm(false)}
                className="px-5 py-2 border border-purple-900/50 hover:bg-purple-900/20 rounded-xl text-purple-400 cursor-pointer transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <NoteSkeleton key={i} />
            ))}
          </div>
        )}

        {!isLoading && filteredNotes.length === 0 && (
          <div className="flex flex-col items-center justify-center mt-20">
            <p className="text-4xl mb-4">📝</p>
            <p className="text-gray-500 text-lg">No notes found!</p>
          </div>
        )}

        {/* Pinned Notes */}
        {!isLoading && pinnedList.length > 0 && (
          <div className="mb-6">
            <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">📌 Pinned</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {pinnedList.map(note => <NoteCard key={note.id} note={note} />)}
            </div>
          </div>
        )}

        {/* All Notes */}
        {!isLoading && unpinnedList.length > 0 && (
          <div>
            {pinnedList.length > 0 && (
              <p className="text-xs text-gray-600 uppercase tracking-widest mb-3">All Notes</p>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {unpinnedList.map(note => <NoteCard key={note.id} note={note} />)}
            </div>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => setPage(p => p - 1)}
              disabled={!hasPrev}
              className="px-4 py-2 border border-purple-900/50 rounded-xl text-purple-400 text-sm cursor-pointer disabled:opacity-30 hover:bg-purple-900/20 transition-colors"
            >
              ← Prev
            </button>
            <span className="text-gray-500 text-sm">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={!hasNext}
              className="px-4 py-2 border border-purple-900/50 rounded-xl text-purple-400 text-sm cursor-pointer disabled:opacity-30 hover:bg-purple-900/20 transition-colors"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard