import { Link } from "react-router-dom";

function Inicio() {
  return (
    <div className="container">
      <h1>Mi portfolio</h1>
      <p>Hola, soy Ian Isaias Kochniuk desarrollador web.</p>

      <h2>Proyectos</h2>
      <ul>
        <li>
          To Do List - <Link to="/todo">Ver proyecto</Link>
        </li>
        <li>
          Cronómetro - <Link to="/cronometro">Ver proyecto</Link>
        </li>
        <li>
          Clima - <Link to="/clima">Ver proyecto</Link>
        </li>
      </ul>

      <h2>Contacto</h2>
      <p>Email: ejemplo@mail.com</p>
    </div>
  );
}

export default Inicio;
