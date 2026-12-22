import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../lib/auth";
import { useAuth } from "../context/AuthContext";

const fields = [["name", "Full name"], ["rollNo", "Roll number"], ["email", "Email", "email"], ["password", "Password (8+ characters)", "password"], ["department", "Department"], ["section", "Section"], ["semester", "Semester"]];

export default function Register() {
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const { refresh } = useAuth();
  const go = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await register(form);
      await refresh();
      go("/");
    } catch (err) { setError(err.message); }
    setBusy(false);
  };

  return (
    <div className="grid min-h-screen place-items-center bg-slate-900 p-4">
      <form onSubmit={submit} className="card w-full max-w-md space-y-3">
        <h1 className="text-2xl font-extrabold">Create student account</h1>
        {fields.map(([k, label, type = "text"]) => (
          <input key={k} type={type} required minLength={type === "password" ? 8 : undefined} placeholder={label} className="input" onChange={(e) => setForm({ ...form, [k]: e.target.value })} />
        ))}
        <label className="block text-sm">Profile photo
          <input type="file" accept="image/*" className="input" onChange={(e) => setForm({ ...form, photo: e.target.files[0] })} />
        </label>
        {error && <p className="text-rose-600">{error}</p>}
        <button disabled={busy} className="btn w-full">{busy ? "Creating..." : "Create account"}</button>
        <p className="text-center"><Link className="text-blue-600" to="/login">I already have an account</Link></p>
      </form>
    </div>
  );
}