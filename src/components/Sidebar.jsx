import { Link } from "react-router-dom";
import { GraduationCap, LogOut } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { fileUrl } from "../lib/appwrite";

export default function Sidebar() {
  const { student, signOut } = useAuth();
  return (
    <aside className="flex flex-col gap-4 bg-slate-900 p-4 text-white md:sticky md:top-0 md:h-screen md:w-64">
      <h1 className="text-xl font-extrabold">MAHI LMS</h1>
      <div className="flex items-center gap-3 rounded-xl bg-white/10 p-3">
        {student.photoId
          ? <img src={fileUrl(student.photoId)} alt="" className="size-10 rounded-full object-cover" />
          : <GraduationCap />}
        <div><p className="font-semibold">{student.name}</p><p className="text-sm text-blue-300">{student.rollNo}, {student.department}</p></div>
      </div>
      <Link to="/" className="flex gap-2 rounded-xl bg-white/10 p-3"><GraduationCap /> My courses</Link>
      <button onClick={signOut} className="flex gap-2 p-3 text-rose-400 md:mt-auto"><LogOut /> Sign out</button>
    </aside>
  );
}