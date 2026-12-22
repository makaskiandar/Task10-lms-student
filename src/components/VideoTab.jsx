import { useState } from "react";
import { fileUrl } from "../lib/appwrite";
import Comments from "./Comments";

export default function VideoTab({ videos }) {
  const [index, setIndex] = useState(0);
  const video = videos[index];
  if (!video) return <p className="card">No videos yet. Check back after your teacher uploads one.</p>;
  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
      <div>
        <video key={video.$id} src={fileUrl(video.fileId)} controls className="aspect-video w-full rounded-2xl bg-black" />
        <h2 className="mt-3 text-xl font-bold">{video.title}</h2>
        <p className="text-slate-500">Week {video.week}. {video.description}</p>
        <Comments key={video.$id} videoId={video.$id} />
      </div>
      <div className="space-y-2">
        {videos.map((v, i) => (
          <button key={v.$id} onClick={() => setIndex(i)} className={`card w-full !p-3 text-left ${i === index ? "!border-blue-500" : ""}`}>{v.title}</button>
        ))}
      </div>
    </div>
  );
}