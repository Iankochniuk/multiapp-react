import { useState } from "react";
import Inicio from "./component/Inicio";
import ToDo from "./component/ToDo";
import Cronometro from "./component/Cronometro";
import Clima from "./component/Clima";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  const [count, setCount] = useState(0);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/ToDo" element={<ToDo />} />
        <Route path="/Cronometro" element={<Cronometro />} />
        <Route path="/Clima" element={<Clima />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
