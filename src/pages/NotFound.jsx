import { Link } from "react-router-dom"

function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">

      <div className="text-center">

        <h1 className="text-8xl font-bold text-violet-500 mb-4">
          404
        </h1>

        <h2 className="text-3xl font-semibold text-white mb-3">
          Page Not Found
        </h2>

        <p className="text-zinc-400 mb-8">
          The page you are looking for does not exist.
        </p>

        <Link
          to="/dashboard"
          className="bg-violet-600 hover:bg-violet-700 transition px-6 py-3 rounded-xl text-white font-semibold"
        >
          Back to Dashboard
        </Link>

      </div>

    </div>
  )
}

export default NotFound