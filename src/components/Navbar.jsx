import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <h2>MG - La Matera del Gringo y la Nona</h2>
    

      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>

        <li>
          <Link to="/productos">Productos</Link>
        </li>

        <li>
          <Link to="/categorias">Categorías</Link>
        </li>

        <li>
          <Link to="/clientes">Clientes</Link>
        </li>

        <li>
          <Link to="/pedidos">Pedidos</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;