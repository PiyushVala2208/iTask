import { useState, useEffect } from "react";
import { v4 as uuidv4 } from "uuid";
import { Reorder } from "framer-motion";

import Navbar from "./assets/components/Navbar";
import TodoItem from "./assets/components/TodoItem";
import DeleteModal from "./assets/components/DeleteModal";

function App() {
  /* ... (States and Handlers remain the same) ... */
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });
  const [showFinished, setShowFinished] = useState(true);
  const [darkMode, setDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const handleAdd = () => {
    const trimmed = todo.trim();
    if (trimmed.length <= 3) return;
    setTodos((prev) => [...prev, { id: uuidv4(), todo: trimmed, isCompleted: false }]);
    setTodo("");
  };

  const handleKeyDown = (e) => { if (e.key === "Enter") handleAdd(); };
  const handleCheckbox = (id) => { setTodos((prev) => prev.map((item) => item.id === id ? { ...item, isCompleted: !item.isCompleted } : item)); };
  const startEdit = (item) => { setEditId(item.id); setEditText(item.todo); };
  const saveEdit = () => {
    const trimmed = editText.trim();
    if (trimmed.length <= 3) return;
    setTodos((prev) => prev.map((item) => item.id === editId ? { ...item, todo: trimmed } : item));
    setEditId(null);
    setEditText("");
  };
  const openDeleteModal = (id) => { setDeleteId(id); setShowModal(true); };
  const confirmDelete = () => { setTodos((prev) => prev.filter((item) => item.id !== deleteId)); setShowModal(false); setDeleteId(null); };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 transition-colors duration-300 pb-10">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/* Responsive Container: mobile pe 90% width, desktop pe max-w-2xl */}
      <main className="container mx-auto px-4">
        <div className="
          mx-auto my-6 md:my-10 
          w-full max-w-2xl 
          min-h-[70vh] 
          rounded-2xl md:rounded-3xl 
          p-4 sm:p-6 md:p-8 
          backdrop-blur-xl bg-white/80 dark:bg-zinc-900/80 
          border border-zinc-200 dark:border-zinc-800 
          shadow-2xl text-zinc-900 dark:text-zinc-100
        ">
          <header className="mb-6 md:mb-8 text-center">
            <h1 className="font-extrabold text-3xl md:text-4xl bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
              iTask
            </h1>
            <p className="opacity-60 text-xs md:text-sm mt-2">Manage your daily tasks efficiently</p>
          </header>

          <div className="flex flex-col gap-4 mb-8">
            {/* Input and Button: Mobile pe Stack (Column), Desktop pe Row */}
            <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
              <input
                value={todo}
                onChange={(e) => setTodo(e.target.value)}
                onKeyDown={handleKeyDown}
                type="text"
                placeholder="What needs to be done?"
                className="flex-1 px-4 py-3 rounded-xl md:rounded-2xl bg-zinc-100 dark:bg-zinc-800 focus:ring-2 focus:ring-violet-500 outline-none transition-all text-sm md:text-base"
              />
              <button
                onClick={handleAdd}
                disabled={todo.trim().length <= 3}
                className="
                  px-6 py-3 md:px-8 
                  rounded-xl md:rounded-2xl 
                  text-white bg-violet-600 hover:bg-violet-700 
                  disabled:bg-zinc-400 transition-all font-medium 
                  shadow-lg shadow-violet-500/20 active:scale-95
                  text-sm md:text-base
                "
              >
                Add Task
              </button>
            </div>

            <div className="flex items-center gap-2 px-1">
              <input
                id="showFin"
                type="checkbox"
                checked={showFinished}
                onChange={() => setShowFinished((v) => !v)}
                className="w-4 h-4 accent-violet-600 cursor-pointer"
              />
              <label htmlFor="showFin" className="text-xs md:text-sm cursor-pointer opacity-80 select-none">
                Show finished tasks
              </label>
            </div>
          </div>

          <div className="h-px bg-zinc-200 dark:bg-zinc-800 mb-6" />

          <h2 className="text-base md:text-lg font-semibold mb-4 flex items-center gap-2">
            Your Todos
            <span className="text-[10px] md:text-xs bg-zinc-200 dark:bg-zinc-800 px-2 py-1 rounded-full font-normal">
              {todos.filter((t) => !t.isCompleted).length} pending
            </span>
          </h2>

          <Reorder.Group axis="y" values={todos} onReorder={setTodos} className="space-y-3">
            {todos.map((item) => (showFinished || !item.isCompleted) && (
              <Reorder.Item key={item.id} value={item} whileDrag={{ scale: 1.02 }}>
                <TodoItem
                  item={item}
                  onToggle={handleCheckbox}
                  onEdit={startEdit}
                  onDelete={openDeleteModal}
                  editId={editId}
                  editText={editText}
                  setEditText={setEditText}
                  saveEdit={saveEdit}
                />
              </Reorder.Item>
            ))}
          </Reorder.Group>
        </div>
      </main>

      {showModal && <DeleteModal onCancel={() => setShowModal(false)} onConfirm={confirmDelete} />}
    </div>
  );
}

export default App;