import TaskCard from "./TaskCard";

export default function TasksList({ tasks }: { tasks: any[] }) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {tasks.map((task: any) => (
        <TaskCard task={task} key={task.id} />
      ))}
    </div>
  );
}
