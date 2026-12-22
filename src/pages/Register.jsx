import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Camera, GraduationCap, Image } from "lucide-react";
import AuthCard from "../components/AuthCard";
import { register } from "../lib/auth";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ department: "BSCS", semester: "6th Sem" });
  const [preview, setPreview] = useState("");
  const [stream, setStream] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const video = useRef(null);
  const { refresh } = useAuth();
  const go = useNavigate();

  useEffect(() => {
    if (stream) video.current.srcObject = stream;
    return () => stream?.getTracks().forEach((t) => t.stop());
  }, [stream]);

  const setPhoto = (file) => {
    if (!file) return;
    setForm((f) => ({ ...f, photo: file }));
    setPreview(URL.createObjectURL(file));
    setStream(null);
  };

  const openCamera = () =>
    navigator.mediaDevices.getUserMedia({ video: true }).then(setStream).catch(() => setError("Camera access was blocked."));

  const capture = () => {
    const canvas = document.createElement("canvas");
    canvas.width = video.current.videoWidth;
    canvas.height = video.current.videoHeight;
    canvas.getContext("2d").drawImage(video.current, 0, 0);
    canvas.toBlob((b) => setPhoto(new File([b], "photo.jpg", { type: "image/jpeg" })), "image/jpeg");
  };

  const submit = async () => {
    setBusy(true);
    setError("");
    try {
      await register(form);
      await refresh();
      go("/");
    } catch (e) { setError(e.message); }
    setBusy(false);
  };

  const field = (name, label, props = {}) => (
    <label className="text-xs font-semibold">{label}
      <input className="input" required value={form[name] || ""} onChange={(e) => setForm({ ...form, [name]: e.target.value })} {...props} />
    </label>
  );

  const select = (name, label, options) => (
    <label className="text-xs font-semibold">{label}
      <select className="input" value={form[name]} onChange={(e) => setForm({ ...form, [name]: e.target.value })}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );

  return (
    <AuthCard>
      {step === 1 ? (
        <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="grid gap-3">
          <div className="grid grid-cols-2 gap-3">{field("name", "Full Name *")}{field("rollNo", "Roll Number *")}</div>
          {field("email", "Student Email *", { type: "email" })}
          {field("password", "Password *", { type: "password", minLength: 8 })}
          <div className="grid grid-cols-3 gap-3">
            {select("department", "Department", ["BSCS", "BSIT", "BSSE"])}
            {field("section", "Section")}
            {select("semester", "Semester", ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th"].map((n) => `${n} Sem`))}
          </div>
          <button className="btn">Next: Profile Photo <ArrowRight size={18} /></button>
          <p className="text-center text-sm">Already registered? <Link className="text-blue-600" to="/login">Sign in</Link></p>
        </form>
      ) : (
        <div className="space-y-4 text-center">
          {stream ? (
            <>
              <video ref={video} autoPlay playsInline muted className="mx-auto w-64 rounded-2xl" />
              <button className="btn" onClick={capture}>Capture</button>
            </>
          ) : (
            <div className="mx-auto grid size-32 place-items-center overflow-hidden rounded-full border-4 border-blue-100 text-slate-300">
              {preview ? <img src={preview} alt="Your profile" className="size-full object-cover" /> : <GraduationCap size={48} />}
            </div>
          )}
          <div className="flex justify-center gap-4 text-sm font-semibold">
            <button onClick={openCamera} className="flex gap-2 text-blue-700"><Camera size={18} /> Live Camera</button>
            <label className="flex cursor-pointer gap-2"><Image size={18} /> Gallery
              <input type="file" accept="image/*" hidden onChange={(e) => setPhoto(e.target.files[0])} />
            </label>
          </div>
          {error && <p className="text-sm text-rose-600">{error}</p>}
          <div className="flex gap-3">
            <button className="px-4 font-semibold" onClick={() => { setStream(null); setStep(1); }}>Back</button>
            <button className="btn flex-1" disabled={busy} onClick={submit}>{busy ? "Creating..." : "Enter MAHI LMS Portal"}</button>
          </div>
        </div>
      )}
    </AuthCard>
  );
}