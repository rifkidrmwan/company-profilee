import { useState } from "react";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const [email, setEmail] = useState("admin@company.com");
  const [password, setPassword] = useState("admin123");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (email === "admin@company.com" && password === "admin123") {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("role", "admin");
      localStorage.setItem("userName", "Admin");

      setMessage("Login berhasil.");
      navigate("/");
      window.location.reload();
    } else {
      setMessage("Email atau password salah.");
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-6 text-white">
      <div>
        <h1 className="text-5xl font-extrabold">Login</h1>
        <p className="mt-3 text-white/70">
          Use dummy account: admin@company.com / admin123
        </p>
      </div>

      <form
        onSubmit={handleLogin}
        className="rounded-3xl border border-white/10 bg-[#0b1220] p-6 shadow-lg"
      >
        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm text-white/80">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/80">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-2xl bg-indigo-600 px-6 py-4 font-extrabold hover:bg-indigo-500"
          >
            Login
          </button>

          {message && <p className="text-sm text-white/80">{message}</p>}
        </div>
      </form>
    </div>
  );
}

export default LoginPage;