import { Link } from "react-router-dom";
import { fileUrl } from "../lib/appwrite";

export default function CourseCard({ course }) {
  return (
    <Link to={`/course/${course.$id}`} className="card overflow-hidden !p-0 hover:border-blue-500">
      {course.thumbnailId
        ? <img src={fileUrl(course.thumbnailId)} alt="" className="h-40 w-full object-cover" />
        : <div className="h-40 bg-blue-600" />}
      <div className="p-4">
        <p className="text-sm text-blue-600">{course.code}, {course.weeks} weeks</p>
        <h3 className="text-lg font-bold">{course.title}</h3>
        <p className="text-sm text-slate-500">{course.instructor}</p>
      </div>
    </Link>
  );
}