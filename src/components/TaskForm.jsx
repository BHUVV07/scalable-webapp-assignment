import { useState } from "react";

export default function TaskForm({ onCreate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onCreate({ title, description });
    setTitle(""); setDescription("");
  };

  return (
    <form onSubmit={submit} className="card space-y-3">
      <div>
        <label>Title</label>
        <input className="input" value={title} onChange={(e)=>setTitle(e.target.value)} placeholder="Task title" />
      </div>
      <div>
        <label>Description</label>
        <textarea className="input" rows={3} value={description} onChange={(e)=>setDescription(e.target.value)} placeholder="Optional description" />
      </div>
      <button className="btn btn-primary" type="submit">Add Task</button>
    </form>
  );
}
