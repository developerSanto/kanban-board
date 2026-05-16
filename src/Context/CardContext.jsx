import { createContext, useState } from "react";

export const TaskContext = createContext();

export default function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [taskToUpdate, setTaskToUpdate] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task,
      ),
    );
  };

  const deleteTask = (taskId) => {
    const deleteItem = tasks.filter((task) => task.id !== taskId);
    const isConfirmed = window.confirm("Are you sure to delete this Task?");
    if (isConfirmed) {
      setTasks(deleteItem);
    }
  };

  const editTask = (task) => {
    setTaskToUpdate(task);
  };

  const clearUpdate = () => {
    setTaskToUpdate(null);
  };

  const updateTask = (updatedTask) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === updatedTask.id ? updatedTask : task,
      ),
    );
    setTaskToUpdate(null);
  };

  const filteredTasks = tasks.filter((task) => {
    task.title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        updateTaskStatus,
        deleteTask,
        editTask,
        clearUpdate,
        updateTask,
        taskToUpdate,
        searchTerm,
        setSearchTerm,
        filteredTasks,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}
