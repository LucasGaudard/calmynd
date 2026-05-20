import { Search } from "lucide-react"

function Header() {
  return (
    <header className="flex items-center justify-between mb-8">

      <div>
        <h2 className="text-2xl font-bold text-white">
          Welcome back 👋
        </h2>

        <p className="text-zinc-400">
          Track your emotions and improve your wellbeing.
        </p>
      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2">
          <Search size={18} className="text-zinc-500" />

          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm ml-2 text-white"
          />
        </div>

        <div className="w-11 h-11 rounded-full bg-violet-600 flex items-center justify-center font-bold">
          L
        </div>

      </div>
    </header>
  )
}

export default Header