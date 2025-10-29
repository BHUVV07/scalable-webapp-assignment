export default function TaskList({ tasks, onUpdate, onDelete }) {
  return (
    <div className="space-y-3">
      {tasks.map(t => (
        <div key={t._id} className="card flex items-start justify-between">
          <div>
            <div className="font-semibold">{t.title}</div>
            <div className="text-sm text-gray-600">{t.description}</div>
            <div className="text-xs mt-1">Status: {t.status}</div>
          </div>
          <div className="flex gap-2">
            {t.status !== "done" && (
              <button className="btn" onClick={()=>onUpdate(t._id, { status: "done" })}>Mark Done</button>
            )}
            <button className="btn" onClick={()=>onDelete(t._id)}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}
