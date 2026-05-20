function MoodCard({ title, value, subtitle }) {
  return (
    <div className="bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-2xl p-6 hover:border-violet-500 transition">
      <h2 className="text-zinc-400 text-sm mb-2">
        {title}
      </h2>

      <p className="text-3xl font-bold text-white">
        {value}
      </p>

      <span className="text-zinc-500 text-sm">
        {subtitle}
      </span>
    </div>
  )
}

export default MoodCard