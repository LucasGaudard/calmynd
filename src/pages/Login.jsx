import { Input } from "@/components/ui/input"

function Login() {
  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-6">

      <div className="absolute inset-0 bg-gradient-to-br from-violet-900/20 via-zinc-950 to-zinc-950" />

      <div className="relative w-full max-w-md bg-zinc-900/80 backdrop-blur border border-zinc-800 rounded-3xl p-10">

        <div className="mb-8">
          <h1 className="text-5xl font-bold text-white mb-3">
            Calmynd
          </h1>

          <p className="text-zinc-400">
            Your emotional wellness companion.
          </p>
        </div>

        <form className="flex flex-col gap-5">

          <div>
            <label className="text-sm text-zinc-400 mb-2 block">
              Email
            </label>

            <Input
              type="email"
              placeholder="you@example.com"
              className="bg-zinc-950 border-zinc-800 text-white"
            />
          </div>

          <div>
            <label className="text-sm text-zinc-400 mb-2 block">
              Password
            </label>

            <Input
              type="password"
              placeholder="••••••••"
              className="bg-zinc-950 border-zinc-800 text-white"
            />
          </div>

          <button
            className="bg-violet-600 hover:bg-violet-700 transition rounded-xl p-3 font-semibold text-white mt-4"
          >
            Sign In
          </button>

        </form>

      </div>
    </div>
  )
}

export default Login