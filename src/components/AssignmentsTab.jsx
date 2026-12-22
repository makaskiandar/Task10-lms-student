import { fileUrl } from "../lib/appwrite";

export default function AssignmentsTab({ assignments }) {
  if (!assignments.length) return <p className="card">No assignments yet.</p>;
  return assignments.map((a) => (
    <div key={a.$id} className="card mb-3">
      <h3 className="font-bold">{a.title}</h3>
      <p className="text-slate-600">{a.description}</p>
      {a.dueDate && <p className="text-sm text-rose-600">Due {new Date(a.dueDate).toLocaleDateString()}</p>}
      {a.fileId && <a className="btn mt-3" href={fileUrl(a.fileId)} target="_blank" rel="noreferrer">Open file</a>}
    </div>
  ));
}