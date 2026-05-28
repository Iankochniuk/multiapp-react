import { useState } from "react";
import { Link } from "react-router-dom";

function Clima() {
  const [clima, setClima] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = "TU_API_KEY";

  const getWeatherEmoji = (icon) => {
    switch (icon) {
      case "01d":
        return "☀️";
      case "01n":
        return "🌙";

      case "02d":
      case "02n":
        return "⛅";

      case "03d":
      case "03n":
      case "04d":
      case "04n":
        return "☁️";

      case "09d":
      case "09n":
        return "🌧️";

      case "10d":
      case "10n":
        return "🌦️";

      case "11d":
      case "11n":
        return "⛈️";

      case "13d":
      case "13n":
        return "❄️";

      case "50d":
      case "50n":
        return "🌫️";

      default:
        return "🌍";
    }
  };

  const getLocalTime = () => {
    if (!weather) return "";

    const localTime = new Date((weather.dt + weather.timezone) * 1000);

    return localTime.toUTCString().slice(17, 22);
  };

  const getBackground = () => {
    if (!weather) return "#0f172a";

    const icon = weather.weather[0].icon;

    if (icon.includes("01")) return "#f59e0b";

    if (icon.includes("02")) return "#60a5fa";

    if (icon.includes("03") || icon.includes("04")) return "#64748b";

    if (icon.includes("09") || icon.includes("10")) return "#2563eb";

    if (icon.includes("11")) return "#1e293b";

    if (icon.includes("13")) return "#94a3b8";

    return "#0f172a";
  };

  const handleSearch = async () => {
    if (clima.trim() === "") return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${clima}&appid=${API_KEY}&units=metric&lang=es`,
      );

      const data = await response.json();

      if (data.cod !== 200) {
        setError("Ciudad no encontrada");
        setWeather(null);
        setLoading(false);
        return;
      }

      setWeather(data);
      setClima("");
    } catch (error) {
      console.error(error);
      setError("Error al obtener el clima");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <section
      className="min-h-screen flex justify-center items-start px-4 pt-24 pb-10 transition-all duration-500"
      style={{
        background: getBackground(),
      }}
    >
      <div className="w-full max-w-3xl bg-black/30 backdrop-blur-lg border border-white/10 rounded-3xl p-8 shadow-2xl text-white">
        <h1 className="text-4xl md:text-5xl font-black text-center mb-8">
          🌤 Clima App
        </h1>

        {/* BUSCADOR */}
        <div className="flex flex-col md:flex-row items-center gap-4">
          <input
            type="text"
            placeholder="Escribí una ciudad..."
            value={clima}
            onChange={(e) => setClima(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-white/10 border border-white/20 rounded-2xl px-5 py-4 outline-none placeholder:text-gray-300 focus:border-white transition"
          />

          <button
            onClick={handleSearch}
            className="bg-white text-black font-bold px-6 py-3 rounded-2xl hover:bg-gray-200 transition-all duration-300 shadow-lg"
          >
            Buscar
          </button>
        </div>

        {/* LOADING */}
        {loading && (
          <p className="text-center mt-8 text-xl animate-pulse">
            ⏳ Cargando...
          </p>
        )}

        {/* ERROR */}
        {error && (
          <p className="text-center mt-8 text-red-300 font-semibold text-lg">
            {error}
          </p>
        )}

        {/* CARD CLIMA */}
        {weather && weather.main && weather.weather && (
          <div className="mt-10 bg-white/10 border border-white/10 rounded-3xl p-8 text-center shadow-xl">
            <div className="text-8xl mb-4">
              {getWeatherEmoji(weather.weather[0].icon)}
            </div>

            <h2 className="text-4xl font-black mb-2">{weather.name}</h2>

            <p className="text-xl text-gray-200 mb-6 capitalize">
              {weather.weather[0].description}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-lg">
              <div className="bg-black/20 rounded-2xl p-4">
                🕒 Hora local: {getLocalTime()}
              </div>

              <div className="bg-black/20 rounded-2xl p-4">
                🌡 Temperatura: {weather.main.temp}°C
              </div>

              <div className="bg-black/20 rounded-2xl p-4">
                🥵 Sensación térmica: {weather.main.feels_like}°C
              </div>

              <div className="bg-black/20 rounded-2xl p-4">
                💧 Humedad: {weather.main.humidity}%
              </div>

              <div className="bg-black/20 rounded-2xl p-4 md:col-span-2">
                💨 Velocidad del viento: {weather.wind.speed} m/s
              </div>
            </div>
          </div>
        )}

        {/* VOLVER */}
        <div className="mt-10 text-center">
          <Link
            to="/"
            className="text-white hover:text-gray-300 transition font-semibold text-lg"
          >
            ⬅ Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}

export default Clima;
