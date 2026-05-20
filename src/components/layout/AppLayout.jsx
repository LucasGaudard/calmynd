import Sidebar from "./Sidebar"
import Header from "./Header"

function AppLayout({ children }) {
  return (
    <div className="flex bg-zinc-950 text-white min-h-screen">
      <Sidebar />

      <main className="flex-1 p-8">
        <Header />

        {children}
      </main>
    </div>
  )
}

export default AppLayout