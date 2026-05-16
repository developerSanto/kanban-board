import { useContext, useState } from "react";
import { TaskContext } from "../Context/CardContext";
import { formatDateForInput } from "../utils/date";

export default function AddTaskModal({ onClose }) {
  const { taskToUpdate, updateTask, clearUpdate } = useContext(TaskContext);

  const [FormData, setFormData] = useState({
    id: taskToUpdate?.id || "",
    title: taskToUpdate?.title || "",
    description: taskToUpdate?.description || "",
    tag: taskToUpdate?.tag || "select",
    status: taskToUpdate?.status || "To Do",
    date: taskToUpdate?.date || "",
  });

  const { tasks, setTasks } = useContext(TaskContext);
  function handleClose() {
    if (clearUpdate) clearUpdate();
    onClose();
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...FormData,
      [name]: value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (taskToUpdate) {
      updateTask(FormData);
      handleClose();
    } else {
      const newTask = {
        ...FormData,
        id: crypto.randomUUID(),
      };
      setTasks([...tasks, newTask]);

      // reset htmlForm
      setFormData({
        id: crypto.randomUUID(),
        title: "",
        description: "",
        tag: "Design",
        status: "To Do",
        date: "",
      });
      handleClose();
    }
  }

  return (
    <div className="fixed top-0 left-0 w-screen h-screen z-50 bg-black/70 backdrop-blur-sm">
      <div className="max-w-4xl mx-auto px-4 py-10 sm:py-12">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <a
              href="./index.html"
              className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                ></path>
              </svg>
              Back to board
            </a>

            <h1 className="text-3xl font-bold text-gray-900 mt-8">Add Task</h1>
            <p className="text-sm text-gray-500">
              Create a card htmlFor your board.
            </p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid grid-cols-1 gap-6">
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-medium text-gray-700"
                >
                  Task Title
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={FormData.title}
                  onChange={handleChange}
                  placeholder="e.g. Wireframes"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-gray-700"
                >
                  Task Subtitle / Description
                </label>
                <input
                  id="description"
                  name="description"
                  value={FormData.description}
                  onChange={handleChange}
                  placeholder="Add context or acceptance criteria"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label
                  htmlFor="tag"
                  className="block text-sm font-medium text-gray-700"
                >
                  Tag
                </label>
                <select
                  id="tag"
                  name="tag"
                  value={FormData.tag}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                >
                  <option value="select">Select</option>
                  <option value="design">Design</option>
                  <option value="operations">Operations</option>
                  <option value="marketing">Marketing</option>
                  <option value="creative">Creative</option>
                  <option value="development">Development</option>
                  <option value="backend">Backend</option>
                  <option value="setup">Setup</option>
                  <option value="infrastructure">Infrastructure</option>
                  <option value="documentation">Documentation</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="date"
                  className="block text-sm font-medium text-gray-700"
                >
                  Due Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formatDateForInput(FormData.date)}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="status"
                  className="block text-sm font-medium text-gray-700"
                >
                  Status
                </label>
                <select
                  id="status"
                  name="status"
                  value={FormData.status}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 focus:border-gray-900 focus:outline-none"
                >
                  <option value="To Do">To-do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Done">Done</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-xl border border-gray-200 px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-gray-900 px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
              >
                Add Task
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
