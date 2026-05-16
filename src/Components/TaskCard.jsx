import { useContext, useState } from "react";
import { TaskContext } from "../Context/CardContext";

export default function TaskCard({ task, onEditTask }) {
  const [showCardMenu, setShowCardMenu] = useState(false);
  const { updateTaskStatus } = useContext(TaskContext);
  const { deleteTask } = useContext(TaskContext);
  const { editTask } = useContext(TaskContext);

  const allStatuses = ["To Do", "In Progress", "Done"];
  const currentStatus = task.status;
  const moveOptions = allStatuses.filter((status) => status !== currentStatus);

  let tagColor;

  if (task.tag === "design") {
    tagColor = "text-green-600";
  }
  if (task.tag === "operations") {
    tagColor = "text-blue-600";
  }
  if (task.tag === "marketing") {
    tagColor = "text-red-600";
  }
  if (task.tag === "creative") {
    tagColor = "text-purple-600";
  }
  if (task.tag === "development") {
    tagColor = "text-yellow-900";
  }
  if (task.tag === "backend") {
    tagColor = "text-amber-600";
  }
  if (task.tag === "setup") {
    tagColor = "text-pink-600";
  }
  if (task.tag === "infrastructure") {
    tagColor = "text-orange-600";
  }
  if (task.tag === "documentation") {
    tagColor = "text-cyan-600";
  }

  const onEditClick = (task) => {
    editTask(task);

    if (onEditTask) {
      onEditTask(); // modal open
    }
    setShowCardMenu(false);
  };

  return (
    <>
      <div
        className="bg-white roundedLg border border-gray-200 p-4 hover:shadow-md transition-shadow relative"
        data-card="wireframe"
        data-column="todo"
      >
        <div
          className="absolute top-4 right-4 text-gray-500"
          data-card-menu-container
        >
          <button
            type="button"
            className="p-1 rounded-full hover:bg-gray-100 hover:text-gray-700 focus:outline-none"
            data-card-menu-toggle="wireframes-menu"
            aria-label="Open card menu"
            onClick={() => setShowCardMenu(!showCardMenu)}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8 3a1.25 1.25 0 110-2.5A1.25 1.25 0 018 3zm0 6.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm0 6.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
            </svg>
          </button>
          {showCardMenu && (
            <div
              className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-xl shadowLg text-sm text-gray-700 py-2  z-40"
              id="wireframes-menu"
              data-card-menu
            >
              <p className="px-4 pb-2 text-xs font-semibold text-gray-400 uppercase trackingWider">
                Move to
              </p>
              <ul className="dropdown">
                {moveOptions.map((status) => (
                  <li key={status}>
                    <button
                      className="w-full textLeft px-4 py-2 hover:bg-gray-50"
                      onClick={() => updateTaskStatus(task.id, status)}
                    >
                      {status}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="border-t border-gray-100 mt-2 pt-2 space-y-1">
                <button
                  type="button"
                  className="w-full textLeft px-4 py-2 hover:bg-gray-50"
                  onClick={() => onEditClick(task)}
                >
                  Edit Card
                </button>
                <button
                  type="button"
                  className="w-full textLeft px-4 py-2 text-red-600 hover:bg-red-50"
                  onClick={() => deleteTask(task.id)}
                >
                  Delete Card
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="mb-3">
          <h3 className="font-semibold text-gray-900 text-sm">{task.title}</h3>
        </div>
        <p className="text-xs text-gray-600 mb-4">{task.description}</p>
        <div className="flex items-center gap-2 mb-3">
          <span
            className={`${tagColor} "inline-block px-2.5 py-1 bg-blue-50 text-xs font-medium rounded"`}
          >
            {task.tag}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            ></path>
          </svg>
          {task.date}
        </div>
      </div>
    </>
  );
}
