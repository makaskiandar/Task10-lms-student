import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import VideoTab from "../components/VideoTab";
import SlidesTab from "../components/SlidesTab";
import AssignmentsTab from "../components/AssignmentsTab";
import { getCourse } from "../lib/courses";
import { useAuth } from "../context/AuthContext";

export default function CourseDetails() {
  const { id } = useParams();
  const { student } = useAuth();
  const [data, setData] = useState();
  const [error, setError] = useState("");
  const [tab, setTab] = useState("videos");
  useEffect(() => { getCourse(id, student.$id).then(setData).catch((e) => setError(e.message)); }, [id]);

  if (error) return <p className="text-rose-600">{error}</p>;
  if (data === undefined) return <p>Loading...</p>;
  if (!data) return <p className="card">You are not enrolled in this course.</p>;

  return (
    <>
      <h1 className="text-2xl font-extrabold">{data.course.title}</h1>
      <p className="mb-4 text-slate-500">{data.course.description}</p>
      <div className="mb-4 flex gap-2">
        {["videos", "slides", "assignments"].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`rounded-xl px-4 py-2 capitalize ${tab === t ? "bg-blue-600 text-white" : "bg-white"}`}>{t} ({data[t].length})</button>
        ))}
      </div>
      {tab === "videos" && <VideoTab videos={data.videos} />}
      {tab === "slides" && <SlidesTab slides={data.slides} />}
      {tab === "assignments" && <AssignmentsTab assignments={data.assignments} />}
    </>
  );
}