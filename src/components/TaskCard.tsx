import { useNavigate } from "react-router-dom";
import { updateTask } from "../api/taskapi";
import { useState } from "react";

export default function TaskCard({ task }: { task: any }) {
  const navigate = useNavigate();
  const [localStatus, setLocalStatus] = useState<boolean>(task.status);
  const [updating, setUpdating] = useState(false);

  const handleClick = () => {
    navigate(`/task/${task.id}`);
  };

  const toggleStatus = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (updating) return;
    setUpdating(true);
    const previous = localStatus;
    // Optimistic update
    setLocalStatus(!previous);
    try {
      await updateTask(task.id, { status: !previous });
    } catch (err) {
      // Revert if error
      setLocalStatus(previous);
      console.error('Error actualizando status', err);
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="bg-zinc-950 p-5 mb-4 hover:cursor-pointer" onClick={handleClick}>
      <div className="flex justify-between">
        <h2 className="font-bold text-2xl">{task.title}</h2>
        <button
          title={localStatus ? "Marcar como pendiente" : "Marcar como completada"}
          className={`hover:scale-110 transition-transform cursor-pointer disabled:opacity-40 ${updating ? 'pointer-events-none' : ''}`}
          onClick={toggleStatus}
          disabled={updating}
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`size-6 ${localStatus ? "text-green-500" : "text-red-500"}`}>
          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>

        </button>
      </div>
        <p className="mb-2">{task.description}</p>
        <p className="text-sm text-gray-400">{task.responsible}</p>
        <p className="text-sm text-gray-400">{task.priority}</p>
    </div>
  )
}
