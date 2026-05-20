import { LayoutDashboard, Moon, Settings } from "lucide-react"
import { Link } from "react-router-dom"
function Sidebar() {
  return (
    <aside className="hidden md:flex flex-col w-64 h-screen bg-zinc-900 border-r border-zinc-800 p-6">
      <h1 className="text-3xl font-bold text-white mb-10">
        Calmynd
      </h1>

      <nav className="flex flex-col gap-4">
        <button className="flex items-center gap-3 text-zinc-300 hover:text-white hover:bg-zinc-800 p-3 rounded-xl transition">
          <LayoutDashboard size={20} />
          Dashboard
        </button>

        <Link
          to="/mood"
          className="flex items-center gap-3 text-zinc-300 hover:text-white hover:bg-zinc-800 p-3 rounded-xl transition"
        >
          <Moon size={20} />
          Mood Tracker
        </Link>

        <button className="flex items-center gap-3 text-zinc-300 hover:text-white hover:bg-zinc-800 p-3 rounded-xl transition">
          <Settings size={20} />
          Settings
        </button>
      </nav>
    </aside>
  )
}

export default Sidebar