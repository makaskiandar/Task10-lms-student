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
            <div className="card h-fit space-y-2 !p-3">
        <p className="text-xs font-bold text-slate-500">UP NEXT ({videos.length})</p>
        {videos.map((v, i) => (
          <button key={v.$id} onClick={() => setIndex(i)} className={`flex w-full items-center gap-3 rounded-xl border p-2 text-left text-sm ${i === index ? "border-blue-400 bg-blue-50" : "border-transparent"}`}>
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-blue-600 text-white">▶</span>
            <span><b>{v.title}</b><br /><span className="text-xs text-slate-500">Week {v.week}</span></span>
          </button>
        ))}
      </div>
    </div>
  );
}