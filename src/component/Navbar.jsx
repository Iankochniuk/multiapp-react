import { Link } from "react-router-dom";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="bg-zinc-950 border-b border-zinc-800 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <h1 className="text-3xl font-black text-red-500">MultiApp</h1>

        <div className="flex items-center gap-6 text-white font-medium">
          <Link to="/" className="hover:text-red-500 transition">
            Inicio
          </Link>

          <Link to="/ToDo" className="hover:text-red-500 transition">
            ToDo
          </Link>

          <Link to="/Cronometro" className="hover:text-red-500 transition">
            Cronómetro
          </Link>

          <Link to="/Clima" className="hover:text-red-500 transition">
            Clima
          </Link>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-zinc-800 px-4 py-2 rounded-lg hover:bg-red-500 transition"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
