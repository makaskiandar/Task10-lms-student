import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import CourseCard from "../components/CourseCard";
import { getMyCourses } from "../lib/courses";
import { useAuth } from "../context/AuthContext";

export default function MyCourses() {
  const { student } = useAuth();
  const [courses, setCourses] = useState(null);
  const [error, setError] = useState("");
  const load = () => { setError(""); getMyCourses(student.$id).then(setCourses).catch((e) => setError(e.message)); };
  useEffect(load, []);

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">Welcome back, {student.name}</h1>
        <button className="btn" onClick={load}><RefreshCw size={16} /> Sync</button>
      </div>
      {error ? <p className="text-rose-600">{error}</p>
        : !courses ? <p>Loading...</p>
        : !courses.length ? <p className="card text-center">Waiting for your teacher to enroll you.</p>
        : <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">{courses.map((c) => <CourseCard key={c.$id} course={c} />)}</div>}
    </>
  );
}