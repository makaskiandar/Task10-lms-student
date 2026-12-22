import { FileText } from "lucide-react";
import { fileUrl } from "../lib/appwrite";

export default function SlidesTab({ slides }) {
  if (!slides.length) return <p className="card">No slides yet.</p>;
  return slides.map((s) => (
    <a key={s.$id} href={fileUrl(s.fileId)} target="_blank" rel="noreferrer" className="card mb-3 flex gap-3 hover:border-blue-500">
      <FileText className="text-blue-600" /> Week {s.week}: {s.title}
    </a>
  ));
}