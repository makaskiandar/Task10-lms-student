import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CirclePlay, FileText, FilePen } from "lucide-react";
import { getCounts } from "../lib/courses";
import { fileUrl } from "../lib/appwrite";

export default function CourseCard({ course }) {
  const [[videos, slides, assignments], setCounts] = useState([0, 0, 0]);
  useEffect(() => { getCounts(course.$id).then(setCounts).catch(console.error); }, [course.$id]);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
      <div className="relative h-52 bg-indigo-900">
        {course.thumbnailId && <img src={fileUrl(course.thumbnailId)} alt="" className="size-full object-cover" />}
        <div className="absolute left-3 top-3 flex gap-2 text-xs font-bold text-white">
          <span className="rounded-lg bg-blue-600 px-2 py-1">{course.code}</span>
          <span className="rounded-lg bg-black/70 px-2 py-1">{course.weeks} Weeks</span>
        </div>
        <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white drop-shadow">
          <span className="grid size-9 place-items-center rounded-full bg-blue-600 font-bold">{course.instructor?.[0]}</span>
          <div className="text-xs"><p className="font-bold">{course.instructor}</p><p>Course Instructor</p></div>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-extrabold">{course.title}</h3>
        <p className="text-sm text-slate-500">{course.description}</p>
      </div>
      <div className="flex items-center gap-3 border-t border-slate-100 p-4 text-xs">
        <span className="flex gap-1 text-blue-600"><CirclePlay size={15} />{videos}</span>
        <span className="flex gap-1 text-violet-600"><FileText size={15} />{slides}</span>
        <span className="flex gap-1 text-amber-600"><FilePen size={15} />{assignments}</span>
        <Link to={`/course/${course.$id}`} className="ml-auto flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 font-bold text-white">
          Enter Course <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}