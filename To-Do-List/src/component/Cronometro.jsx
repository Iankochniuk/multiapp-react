import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";

function Cronometro() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  // ⏱️ lógica del cronómetro
  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [running]);

  const formatTime = () => {
    const hours = Math.floor(time / 3600);
    const minutes = Math.floor((time % 3600) / 60);
    const seconds = time % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(
      2,
      "0",
    )}:${String(seconds).padStart(2, "0")}`;
  };

  return (
    <section className="min-h-screen bg-zinc-950 text-white flex justify-center items-center px-4">
      <div className="w-full max-w-2xl bg-zinc-900 border border-zinc-800 rounded-3xl p-10 shadow-2xl text-center">
        <h1 className="text-5xl md:text-6xl font-black text-red-500 mb-10">
          Cronómetro
        </h1>

        <div className="bg-black border border-zinc-800 rounded-2xl py-10 px-6 mb-10">
          <h2 className="text-5xl md:text-7xl font-mono font-bold tracking-widest text-green-400">
            {formatTime()}
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <button
            onClick={() => setRunning(true)}
            className="bg-green-500 hover:bg-green-400 transition-all duration-300 text-black font-bold px-8 py-4 rounded-xl shadow-lg"
          >
            Start
          </button>

          <button
            onClick={() => setRunning(false)}
            className="bg-yellow-500 hover:bg-yellow-400 transition-all duration-300 text-black font-bold px-8 py-4 rounded-xl shadow-lg"
          >
            Stop
          </button>

          <button
            onClick={() => {
              setRunning(false);
              setTime(0);
            }}
            className="bg-red-500 hover:bg-red-400 transition-all duration-300 text-white font-bold px-8 py-4 rounded-xl shadow-lg"
          >
            Reset
          </button>
        </div>

        <div className="mt-10">
          <Link
            to="/"
            className="text-red-500 hover:text-red-400 transition font-semibold text-lg"
          >
            ⬅ Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Cronometro;
