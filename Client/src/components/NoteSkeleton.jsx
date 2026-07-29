const NoteSkeleton = () => {
  return (
    <div className="bg-[#11112a] border-l-4 border-l-purple-900/30 border border-purple-900/30 rounded-2xl p-5 flex flex-col gap-3 animate-pulse">
      <div className="h-3 bg-purple-900/30 rounded w-1/4" />
      <div className="h-4 bg-purple-900/40 rounded w-3/4" />
      <div className="h-3 bg-purple-900/20 rounded w-full" />
      <div className="h-3 bg-purple-900/20 rounded w-2/3" />
      <div className="flex justify-between mt-2">
        <div className="h-3 bg-purple-900/20 rounded w-1/4" />
        <div className="h-3 bg-purple-900/20 rounded w-1/6" />
      </div>
    </div>
  )
}

export default NoteSkeleton