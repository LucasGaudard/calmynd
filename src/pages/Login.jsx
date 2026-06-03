import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Input } from "@/components/ui/input";

import api from "@/services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email,
        password,
      });

      // Salva token
      localStorage.setItem("token", response.data.token);

      // Salva usuário
      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      // Redireciona
      navigate("/dashboard");

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Erro ao fazer login"
      );
    } finally {
      setLoading(false);
    }
  };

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

        <form
          onSubmit={handleLogin}
          className="flex flex-col gap-5"
        >

          <div>
            <label className="text-sm text-zinc-400 mb-2 block">
              Email
            </label>

            <Input
              type="email"
              placeholder="you@example.com"
              className="bg-zinc-950 border-zinc-800 text-white"

              value={email}
              onChange={(e) => setEmail(e.target.value)}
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

              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-violet-600 hover:bg-violet-700 transition rounded-xl p-3 font-semibold text-white mt-4 disabled:opacity-50"
          >
            {loading ? "Loading..." : "Sign In"}
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;