import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { GraduationCap, LogOut, RefreshCw } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { getMyCourses } from "../lib/courses";
import { fileUrl } from "../lib/appwrite";

export default function Sidebar() {
  const { student, signOut } = useAuth();
  const [count, setCount] = useState(0);
  useEffect(() => { getMyCourses(student.$id).then((c) => setCount(c.length)).catch(console.error); }, []);

  return (
    <aside className="flex shrink-0 flex-col bg-slate-900 text-white md:sticky md:top-0 md:h-screen md:w-64">
      <div className="flex items-center gap-3 border-b border-white/10 p-5">
        <div className="grid size-9 place-items-center rounded-xl bg-white text-blue-700"><GraduationCap size={20} /></div>
        <div>
          <h1 className="font-extrabold">MAHI <span className="text-blue-400">LMS</span></h1>
          <p className="text-[10px] tracking-widest text-slate-400">STUDENT PORTAL</p>
        </div>
      </div>
      <div className="m-4 flex items-center gap-3 rounded-2xl bg-white/5 p-3">
        {student.photoId
          ? <img src={fileUrl(student.photoId)} alt="" className="size-11 rounded-full border-2 border-blue-500 object-cover" />
          : <GraduationCap />}
        <div>
          <p className="text-sm font-semibold">{student.name}</p>
          <p className="text-xs text-blue-400">{student.rollNo} · {student.department}</p>
        </div>
      </div>
      <nav className="space-y-1 border-t border-white/10 p-4 text-sm font-semibold">
        <p className="px-3 pb-2 text-[11px] tracking-widest text-slate-500">LEARNING</p>
        <Link to="/" className="flex items-center gap-3 rounded-xl border-l-4 border-blue-500 bg-white/10 p-3">
          <GraduationCap size={18} /> My Enrolled Courses
          <span className="ml-auto rounded-full bg-blue-900 px-2 text-xs">{count}</span>
        </Link>
        <button onClick={() => window.location.reload()} className="flex items-center gap-3 p-3">
          <RefreshCw size={16} /> Refresh Enrollments
        </button>
      </nav>
      <div className="border-t border-white/10 p-4 md:mt-auto">
        <button onClick={signOut} className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-500/10 p-2.5 text-sm font-semibold text-rose-400">
          <LogOut size={16} /> Switch / Sign Out
        </button>
      </div>
    </aside>
  );
}