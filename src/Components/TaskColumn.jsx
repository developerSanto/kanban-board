import { useContext, useState } from "react";
import FilterSortBar from "../Components/FilterSortBar.jsx";
import { TaskContext } from "../Context/CardContext.jsx";
import TaskCard from "./TaskCard.jsx";

export default function TaskColumn({ title, onEditTask }) {
  const [localTag, setLocalTag] = useState(null);
  const [sortOrder, setSortOrder] = useState("newest");
  const { tasks } = useContext(TaskContext);
  const { searchTerm } = useContext(TaskContext);

  const finalTasks = tasks
    .filter((task) => {
      const matchesStatus = task.status === title;
      const matchesTag =
        !localTag || localTag === "all" || task.tag?.includes(localTag);
      const matchesSearch =
        !searchTerm ||
        task.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesStatus && matchesTag && matchesSearch;
    })
    .sort((a, b) => {
      // date object a change kore minus kora
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);

      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

  return (
    <div className="flex-1 flex flex-col min-w-0 w-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          <span className="text-sm font-medium text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full">
            {finalTasks.length}
          </span>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <FilterSortBar
            setLocalTag={setLocalTag}
            setSortOrder={setSortOrder}
          />
        </div>
      </div>

      <div className="space-y-4 flex-1 overflow-visible lg:overflow-y-auto">
        {finalTasks.length > 0 ? (
          finalTasks.map((task) => (
            <TaskCard key={task.id} task={task} onEditTask={onEditTask} />
          ))
        ) : // jodi searchbar er search kora title er sathe task match na kore & filter btn er tag er sathe kono tag match na kore -- er logic
        searchTerm || (localTag && localTag !== "all") ? (
          <div className="text-sm w-full px-4 py-6 bg-gray-50 border border-dashed border-gray-200 rounded-lg text-center">
            <p className="text-red-500 font-medium">
              {searchTerm
                ? `"${searchTerm}" Not found in this column`
                : "No task found in your given tag in this column"}
            </p>
          </div>
        ) : (
          // jodi user search o na kore tag o select na kore , task jokhn khali thake tokhn er logic
          <p className="text-sm text-gray-400 text-center py-4">
            No tasks available
          </p>
        )}
      </div>
    </div>
  );
}
