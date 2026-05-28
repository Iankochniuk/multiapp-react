import { Link } from "react-router-dom";

function Inicio() {
  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <section className="min-h-screen flex items-start justify-center px-6 py-16 bg-white text-black dark:bg-zinc-950 dark:text-white transition-all duration-500">
      <div className="max-w-4xl text-center w-full">
        <h1 className="text-6xl md:text-8xl font-black text-red-500 mb-6">
          MultiApp
        </h1>

        <p className="text-xl md:text-2xl text-gray-600 dark:text-zinc-400">
          Una aplicación con múltiples herramientas creada con React,
          TailwindCSS y APIs modernas.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
          <Link
            to="/todo"
            className="bg-gray-100 dark:bg-zinc-900 border border-gray-300 dark:border-zinc-800 rounded-2xl p-8 hover:border-red-500 transition block"
          >
            <h2 className="text-2xl font-bold text-red-500">✅ ToDo</h2>
            <p className="mt-4 text-gray-600 dark:text-zinc-400">
              Organiza tareas y mejora tu productividad.
            </p>
          </Link>

          <Link
            to="/cronometro"
            className="bg-gray-100 dark:bg-zinc-900 border border-gray-300 dark:border-zinc-800 rounded-2xl p-8 hover:border-red-500 transition block"
          >
            <h2 className="text-2xl font-bold text-red-500">⏱ Cronómetro</h2>
            <p className="mt-4 text-gray-600 dark:text-zinc-400">
              Mide tiempo de manera simple y precisa.
            </p>
          </Link>

          <Link
            to="/clima"
            className="bg-gray-100 dark:bg-zinc-900 border border-gray-300 dark:border-zinc-800 rounded-2xl p-8 hover:border-red-500 transition block"
          >
            <h2 className="text-2xl font-bold text-red-500">☁️ Clima</h2>
            <p className="mt-4 text-gray-600 dark:text-zinc-400">
              Consulta el clima usando una API en tiempo real.
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Inicio;
