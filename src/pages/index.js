import { useState } from "react";
import api from "../utils/api";
import { useRouter } from "next/router";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/api/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      router.push("/dashboard");
    } catch (e) {
      setError(e.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="container">
      <div className="max-w-md mx-auto card space-y-4">
        <h1 className="text-2xl font-bold">Welcome back</h1>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label>Email</label>
            <input className="input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div>
            <label>Password</label>
            <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="••••••••" />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button className="btn btn-primary w-full" type="submit">Login</button>
        </form>
        <p className="text-sm">No account? <a className="underline" href="/signup">Create one</a></p>
      </div>
    </div>
  );
}
