import { useEffect, useState } from "react"
import { fetchTasks } from "../api/taskapi";
import TasksList from "../components/TasksList";

export default function Homepage() {
  const [tasks, setTasks] = useState<any[]>([]);

  useEffect(() => {
    fetchTasks().then(data => setTasks(data));
  }, []);

  return (
    <div className="p-10">
      <TasksList tasks={tasks} />
    </div>
  )
}
