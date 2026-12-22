import { GraduationCap } from "lucide-react";

export default function AuthCard({ children }) {
  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-slate-950 to-indigo-950 p-4">
      <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-slate-100">
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 p-6 text-center text-white">
          <div className="mx-auto mb-3 grid size-16 place-items-center rounded-2xl bg-white text-blue-700"><GraduationCap size={32} /></div>
          <p className="text-xs font-semibold tracking-widest">STUDENT LEARNING PORTAL</p>
          <h1 className="text-2xl font-extrabold">MAHI LMS</h1>
          <p className="text-xs text-blue-100">Sign in to access your enrolled courses</p>
        </div>
        <div className="p-7">{children}</div>
      </div>
    </div>
  );
}