import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import api from "../utils/api";
import Navbar from "../components/Navbar";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";


export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) router.replace("/");
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const { data: p } = await api.get("/api/profile");
      setUser(p.user);
      await fetchTasks();
    } catch (e) {
      router.replace("/");
    }
  }

  async function fetchTasks(params={}) {
    const { data } = await api.get("/api/tasks", { params: { q, status, ...params } });
    setTasks(data.tasks);
  }

  async function createTask(payload) {
    await api.post("/api/tasks", payload);
    await fetchTasks();
  }

  async function updateTask(id, update) {
    await api.put(`/api/tasks/${id}`, update);
    await fetchTasks();
  }

  async function deleteTask(id) {
    await api.delete(`/api/tasks/${id}`);
    await fetchTasks();
  }

  return (
    <div>
      <Navbar user={user} />
      <div className="container space-y-6 mt-4">
        <div className="card">
          <h2 className="text-xl font-semibold mb-3">Search & Filter</h2>
          <div className="flex gap-2">
            <input className="input" placeholder="Search by title" value={q} onChange={(e)=>setQ(e.target.value)} />
            <select className="input" value={status} onChange={(e)=>setStatus(e.target.value)}>
              <option value="">All</option>
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <button className="btn" onClick={()=>fetchTasks({ q, status })}>Apply</button>
          </div>
        </div>
        <TaskForm onCreate={createTask} />
        <TaskList tasks={tasks} onUpdate={updateTask} onDelete={deleteTask} />
      </div>
    </div>
  );
}
