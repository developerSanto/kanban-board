import { useContext, useState } from "react";
import AddTaskModal from "./Components/AddTaskModal.jsx";
import Board from "./Components/Board";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import Sidebar from "./Components/Sidebar";
import { TaskContext } from "./Context/CardContext.jsx";

export default function App() {
  const [addTaskModal, setAddTaskModal] = useState(false);
  const { taskToUpdate } = useContext(TaskContext);

  function handleAddTask() {
    console.log("modal is opening");
    setAddTaskModal(true);
  }

  function handleClose() {
    setAddTaskModal(false);
  }
  return (
    <>
      <div className="min-h-screen flex flex-col lg:flex-row">
        <Sidebar />
        <main className="flex-1 flex flex-col min-h-0">
          <Header onAddTask={handleAddTask} />
          {addTaskModal && (
            <AddTaskModal
              key={taskToUpdate?.id || "new-task"}
              onClose={handleClose}
            />
          )}
          <Board onEditTask={handleAddTask} />
          <Footer />
        </main>
      </div>
    </>
  );
}
