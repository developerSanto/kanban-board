import TaskColumn from "./TaskColumn";

export default function Board({ onEditTask }) {
  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 min-h-0">
      <div className="flex flex-col gap-6 xl:flex-row h-full">
        <TaskColumn title="To Do" onEditTask={onEditTask} />
        <TaskColumn title="In Progress" onEditTask={onEditTask} />
        <TaskColumn title="Done" onEditTask={onEditTask} />
      </div>
    </div>
  );
}
