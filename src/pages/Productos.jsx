import { useEffect, useState } from "react";

import {
  obtenerProductos,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} from "../services/productoService";

function Productos() {

  const [productos, setProductos] = useState([]);

  const [editandoId, setEditandoId] = useState(null);

  const [nuevoProducto, setNuevoProducto] = useState({
    nombre: "",
    precio: "",
    stock: "",
    descripcion: "",
    categoriaId: 1
  });

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = async () => {

    try {

      const datos = await obtenerProductos();

      setProductos(datos);

    } catch (error) {

      console.error(
        "Error al cargar productos:",
        error
      );

    }

  };

  const guardarProducto = async (e) => {

    e.preventDefault();

    try {

      if (editandoId) {

       await actualizarProducto(
        editandoId,
        nuevoProducto
       );

  alert("Producto actualizado");

  setEditandoId(null);

} else {

  await crearProducto(
    nuevoProducto
  );

  alert("Producto guardado correctamente");

}

      alert("Producto guardado correctamente");

      setNuevoProducto({
        nombre: "",
        precio: "",
        stock: "",
        descripcion: "",
        categoriaId: 1
      });

      cargarProductos();

    } catch (error) {

      console.error(
        "Error al guardar producto:",
        error
      );

    }

  };

  const borrarProducto = async (id) => {

    if (!window.confirm("¿Eliminar producto?")) {
      return;
    }

    try {

      await eliminarProducto(id);

      cargarProductos();

    } catch (error) {

      console.error(
        "Error al eliminar producto:",
        error
      );

    }

  };

  const editarProducto = (producto) => {

  setNuevoProducto({

    nombre: producto.nombre,
    precio: producto.precio,
    stock: producto.stock,
    descripcion: producto.descripcion,
    categoriaId: 1

  });

  setEditandoId(producto.id);

  };

  function manejarCambio(e) {

    setNuevoProducto({
      ...nuevoProducto,
      [e.target.name]: e.target.value
    });

  }

  return (

    <div>

      <h1>Productos</h1>

      <form onSubmit={guardarProducto}>

        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          value={nuevoProducto.nombre}
          onChange={manejarCambio}
        />

        <input
          type="number"
          name="precio"
          placeholder="Precio"
          value={nuevoProducto.precio}
          onChange={manejarCambio}
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={nuevoProducto.stock}
          onChange={manejarCambio}
        />

        <input
          type="text"
          name="descripcion"
          placeholder="Descripción"
          value={nuevoProducto.descripcion}
          onChange={manejarCambio}
        />

        <input
          type="number"
          name="categoriaId"
          value={nuevoProducto.categoriaId}
          onChange={manejarCambio}
        />

        <button type="submit">
          Guardar Producto
        </button>

      </form>

      <hr />

      {productos.map((producto) => (

        <div key={producto.id}>

          <h2>{producto.nombre}</h2>

          <p>
            Precio: {producto.precio}
          </p>

          <p>
            Stock: {producto.stock}
          </p>

          <p>
            {producto.descripcion}
          </p>

          <p>
            Categoría: {producto.categoria}
          </p>

          <button
            onClick={() =>
              borrarProducto(producto.id)
            }
          >
            Eliminar
          </button>

          <button
            onClick={() =>
              editarProducto(producto)
            }
          > 
            Editar
          </button>
            
            

          <hr />

        </div>

      ))}

    </div>

  );

}

export default Productos;