import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/AuthCard";
import { login, getStudent } from "../lib/auth";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { refresh } = useAuth();
  const go = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await login(form.email, form.password);
      await getStudent(); 
      await refresh();
      go("/");
    } catch (err) { setError(err.message); }
  };

  return (
    <AuthCard>
      <form onSubmit={submit} className="space-y-3">
        {[["email", "Student Email"], ["password", "Password"]].map(([k, label]) => (
          <label key={k} className="block text-xs font-semibold">{label}
            <input type={k} required className="input" value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
          </label>
        ))}
        {error && <p className="text-sm text-rose-600">{error}</p>}
        <button className="btn w-full">Sign in</button>
        <p className="text-center text-sm">New here? <Link className="text-blue-600" to="/register">Create account</Link></p>
      </form>
    </AuthCard>
  );
}