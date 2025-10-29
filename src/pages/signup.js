import { useState } from "react";
import api from "../utils/api";
import { useRouter } from "next/router";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/api/auth/signup", { name, email, password });
      router.push("/");
    } catch (e) {
      const msg = e.response?.data?.error || e.response?.data?.errors?.[0]?.msg || "Signup failed";
      setError(msg);
    }
  };

  return (
    <div className="container">
      <div className="max-w-md mx-auto card space-y-4">
        <h1 className="text-2xl font-bold">Create your account</h1>
        <form onSubmit={submit} className="space-y-3">
          <div>
            <label>Name</label>
            <input className="input" value={name} onChange={(e)=>setName(e.target.value)} placeholder="Your name" />
          </div>
          <div>
            <label>Email</label>
            <input className="input" type="email" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div>
            <label>Password</label>
            <input className="input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="At least 6 characters" />
          </div>
          {error && <p className="text-red-600 text-sm">{error}</p>}
          <button className="btn btn-primary w-full" type="submit">Sign up</button>
        </form>
        <p className="text-sm">Have an account? <a className="underline" href="/">Login</a></p>
      </div>
    </div>
  );
}
