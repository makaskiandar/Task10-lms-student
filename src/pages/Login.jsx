import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../lib/auth";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { refresh } = useAuth();
  const go = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await login(form.email, form.password);
      await refresh();
      go("/");
    } catch (err) { setError(err.message); }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-slate-900 p-4">
      <form onSubmit={submit} className="card w-full max-w-md space-y-3">
        <h1 className="text-2xl font-extrabold">MAHI LMS student sign in</h1>
        {["email", "password"].map((k) => (
          <input key={k} type={k} required placeholder={k} className="input" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
        ))}
        {error && <p className="text-rose-600">{error}</p>}
        <button className="btn w-full">Sign in</button>
        <p className="text-center">New here? <Link className="text-blue-600" to="/register">Create account</Link></p>
      </form>
    </div>
  );
}