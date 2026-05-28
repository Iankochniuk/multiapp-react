import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function ToDo() {
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState("");

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");

    return saved ? JSON.parse(saved) : [];
  });

  // Guardar en localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Agregar tarea
  const handleAddTask = () => {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);

    setInput("");
  };

  // ENTER
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddTask();
    }
  };

  // Eliminar
  const handleDelete = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  // Completar / Deshacer
  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              completed: !task.completed,
            }
          : task,
      ),
    );
  };

  // Editar
  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditText(task.text);
  };

  // Guardar edición
  const handleSave = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              text: editText,
            }
          : task,
      ),
    );

    setEditingId(null);
    setEditText("");
  };

  // Filtro
  const filteredTasks = tasks.filter((task) => {
    if (filter === "completed") return task.completed;

    if (filter === "incomplete") return !task.completed;

    return true;
  });

  // Contadores
  const total = tasks.length;

  const completed = tasks.filter((t) => t.completed).length;

  const pending = tasks.filter((t) => !t.completed).length;

  return (
    <section className="min-h-screen bg-zinc-950 text-white flex justify-center items-start px-4 py-10">
      <div className="w-full max-w-4xl">
        <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
          <h1 className="text-4xl md:text-6xl font-black text-red-500 text-center tracking-wide">
            To Do List
          </h1>

          {/* INPUT */}
          <div className="flex flex-col md:flex-row gap-3 justify-center items-center">
            <input
              type="text"
              placeholder="Escribí una tarea..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-zinc-950 border border-zinc-700 rounded-xl px-5 py-4 outline-none focus:border-red-500"
            />

            <button
              onClick={handleAddTask}
              className="bg-red-500 hover:bg-red-400 transition text-white font-bold px-8 py-4 rounded-xl shadow-lg"
            >
              Agregar
            </button>
          </div>

          {/* CONTADORES */}
          <div className="flex flex-wrap items-center gap-6 mt-8 text-zinc-300 font-medium text-lg">
            <p>Total: {total}</p>

            <p>✅ Completadas: {completed}</p>

            <p>⏳ Pendientes: {pending}</p>
          </div>

          {/* FILTROS */}
          <div className="flex flex-wrap gap-4 mt-8">
            <button
              onClick={() => setFilter("all")}
              className="bg-zinc-800 hover:bg-red-500 hover:text-white transition-all duration-300 px-5 py-3 rounded-xl font-semibold"
            >
              Todas
            </button>

            <button
              onClick={() => setFilter("completed")}
              className="bg-zinc-800 hover:bg-red-500 hover:text-white transition-all duration-300 px-5 py-3 rounded-xl font-semibold"
            >
              Completadas
            </button>

            <button
              onClick={() => setFilter("incomplete")}
              className="bg-zinc-800 hover:bg-red-500 hover:text-white transition-all duration-300 px-5 py-3 rounded-xl font-semibold"
            >
              Pendientes
            </button>
          </div>

          {/* LISTA */}
          <ul className="mt-10 space-y-4">
            {filteredTasks.map((task) => (
              <li
                key={task.id}
                className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-5 hover:border-red-500 transition-all duration-300"
              >
                {editingId === task.id ? (
                  <div className="flex flex-col md:flex-row gap-4 w-full">
                    <input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="flex-1 bg-zinc-900 border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-500"
                    />

                    <button
                      onClick={() => handleSave(task.id)}
                      className="bg-red-500 hover:bg-red-400 transition text-white font-bold px-6 py-3 rounded-xl shadow-lg"
                    >
                      Guardar
                    </button>
                  </div>
                ) : (
                  <>
                    <span
                      className={`text-lg font-medium ${
                        task.completed
                          ? "line-through text-zinc-500"
                          : "text-white"
                      }`}
                    >
                      {task.text}
                    </span>

                    <div className="flex flex-col md:flex-row gap-4 mt-10 justify-center items-center">
                      <button
                        onClick={() => handleEdit(task)}
                        className="bg-zinc-800 hover:bg-red-500 hover:text-white transition-all duration-300 px-4 py-2 rounded-xl"
                      >
                        Editar
                      </button>

                      <button
                        onClick={() => toggleTask(task.id)}
                        className="bg-zinc-800 hover:bg-red-500 hover:text-white transition-all duration-300 px-4 py-2 rounded-xl"
                      >
                        {task.completed ? "Deshacer" : "Completar"}
                      </button>

                      <button
                        onClick={() => handleDelete(task.id)}
                        className="bg-red-500 hover:bg-red-400 transition text-white font-bold px-4 py-2 rounded-xl shadow-lg"
                      >
                        Eliminar
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>

          {/* VOLVER */}
          <div className="mt-10 text-center">
            <Link
              to="/"
              className="text-red-500 hover:text-red-400 transition font-semibold"
            >
              ⬅ Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ToDo;
