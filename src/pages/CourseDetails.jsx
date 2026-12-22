import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Topbar from "../components/Topbar";
import VideoTab from "../components/VideoTab";
import SlidesTab from "../components/SlidesTab";
import AssignmentsTab from "../components/AssignmentsTab";
import { getCourse } from "../lib/courses";
import { useAuth } from "../context/AuthContext";

const tabs = [["videos", "Videos"], ["slides", "Lecture Slides"], ["assignments", "Assignments"]];

export default function CourseDetails() {
  const { id } = useParams();
  const { student } = useAuth();
  const [data, setData] = useState();
  const [error, setError] = useState("");
  const [tab, setTab] = useState("videos");
  useEffect(() => { getCourse(id, student.$id).then(setData).catch((e) => setError(e.message)); }, [id]);

  if (error) return <p className="p-6 text-rose-600">{error}</p>;
  if (data === undefined) return <p className="p-6">Loading...</p>;
  if (!data) return <p className="p-6">You are not enrolled in this course.</p>;
  const { course } = data;

  return (
    <>
      <Topbar title={course.title} subtitle={`${course.code} · ${course.weeks} Weeks · Instructor: ${course.instructor}`} />
      <div className="mx-auto max-w-5xl space-y-4 p-4 md:p-6">
        <div className="rounded-3xl bg-gradient-to-r from-slate-950 to-indigo-950 p-6 text-white">
          <Link to="/" className="text-sm font-semibold text-blue-300">← Back to My Courses</Link>
          <h1 className="mt-3 text-3xl font-extrabold">{course.title}</h1>
          <p className="text-sm text-slate-300">{course.description}</p>
        </div>
        <div className="grid grid-cols-3 gap-2 rounded-2xl border border-slate-200 bg-white p-1.5 text-sm font-bold">
          {tabs.map(([key, label]) => (
            <button key={key} onClick={() => setTab(key)} className={`rounded-xl py-2 ${tab === key ? "bg-blue-600 text-white" : ""}`}>{label} ({data[key].length})</button>
          ))}
        </div>
        {tab === "videos" && <VideoTab videos={data.videos} />}
        {tab === "slides" && <SlidesTab slides={data.slides} />}
        {tab === "assignments" && <AssignmentsTab assignments={data.assignments} />}
      </div>
    </>
  );
}