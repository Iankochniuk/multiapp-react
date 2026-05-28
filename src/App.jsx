import { useState } from "react";
import Inicio from "./component/Inicio";
import ToDo from "./component/ToDo";
import Cronometro from "./component/Cronometro";
import Clima from "./component/Clima";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar";

function App() {
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      className={
        darkMode ? "dark bg-zinc-950 min-h-screen" : "bg-white min-h-screen"
      }
    >
      <BrowserRouter>
        <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

        <Routes>
          <Route path="/" element={<Inicio />} />

          <Route path="/ToDo" element={<ToDo />} />

          <Route path="/Cronometro" element={<Cronometro />} />

          <Route path="/Clima" element={<Clima />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
