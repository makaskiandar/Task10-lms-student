import { useEffect, useState } from "react";
import { getComments, addComment } from "../lib/courses";
import { useAuth } from "../context/AuthContext";

export default function Comments({ videoId }) {
  const { student } = useAuth();
  const [items, setItems] = useState([]);
  const [text, setText] = useState("");
  const load = () => getComments(videoId).then(setItems).catch(console.error);
  useEffect(() => { load(); }, [videoId]);

  const post = async () => {
    if (!text.trim()) return;
    try {
      await addComment({ videoId, userId: student.$id, name: student.name, text: text.trim() });
      setText("");
      load();
    } catch (e) { alert(e.message); }
  };

  return (
    <div className="card mt-4 space-y-3">
      <h3 className="font-bold">Comments ({items.length})</h3>
      <div className="flex gap-2">
        <input className="input" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask a question" />
        <button className="btn" onClick={post}>Comment</button>
      </div>
      {items.map((c) => <p key={c.$id}><b>{c.name}: </b>{c.text}</p>)}
    </div>
  );
}