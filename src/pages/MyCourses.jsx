import { useEffect, useState } from "react";
import CourseCard from "../components/CourseCard";
import Topbar from "../components/Topbar";
import { getMyCourses } from "../lib/courses";
import { useAuth } from "../context/AuthContext";

export default function MyCourses() {
  const { student } = useAuth();
  const [courses, setCourses] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { getMyCourses(student.$id).then(setCourses).catch((e) => setError(e.message)); }, []);

  return (
    <>
      <Topbar title="My Enrolled Courses" subtitle="Watch lecture videos, join discussions, preview slides & view assignments" />
      <div className="space-y-6 p-4 md:p-6">
        <div className="rounded-3xl bg-gradient-to-r from-slate-950 to-indigo-950 p-8 text-white">
          <span className="rounded-full bg-white/10 px-4 py-1 text-xs font-bold">MAHI LMS • 4K Course Experience</span>
          <h1 className="mt-4 text-3xl font-extrabold">Welcome back, <span className="text-blue-400">{student.name}</span></h1>
          <p className="mt-2 text-sm text-slate-300">Roll No: {student.rollNo} · {student.department} (Section {student.section}, {student.semester}) — Showing courses you are enrolled in.</p>
        </div>
        {error ? <p className="text-rose-600">{error}</p>
          : !courses ? <p>Loading...</p>
          : !courses.length ? (
            <div className="card py-14 text-center">
              <p className="text-4xl">⏳</p>
              <h3 className="my-2 text-lg font-extrabold">Waiting for Teacher Enrollment</h3>
              <p className="mb-4 text-sm text-slate-500">You are registered as <b>{student.name}</b> ({student.rollNo}). Your course appears here once your teacher enrolls you.</p>
              <button className="btn" onClick={() => window.location.reload()}>Check Enrollment Status</button>
            </div>
          ) : <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{courses.map((c) => <CourseCard key={c.$id} course={c} />)}</div>}
      </div>
    </>
  );
}