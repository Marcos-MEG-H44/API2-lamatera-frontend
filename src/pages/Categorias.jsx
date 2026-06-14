import { useEffect, useState } from "react";

import {
  obtenerCategorias,
  crearCategoria,
  actualizarCategoria,
  eliminarCategoria
} from "../services/categoriaService";

function Categorias() {

  const [categorias, setCategorias] = useState([]);

  const [editandoId, setEditandoId] = useState(null);

  const [nuevaCategoria, setNuevaCategoria] = useState({
    nombre: ""
  });

  useEffect(() => {

    cargarCategorias();

  }, []);

  const cargarCategorias = async () => {

    try {

      const datos =
        await obtenerCategorias();

      setCategorias(datos);

    } catch (error) {

      console.error(
        "Error al cargar categorías:",
        error
      );

    }

  };

  const guardarCategoria = async (e) => {

    e.preventDefault();

    try {

      if (editandoId) {

        await actualizarCategoria(
          editandoId,
          nuevaCategoria
        );

        alert("Categoría actualizada");

        setEditandoId(null);

      } else {

        await crearCategoria(
          nuevaCategoria
        );

        alert("Categoría creada");

      }

      setNuevaCategoria({
        nombre: ""
      });

      cargarCategorias();

    } catch (error) {

      console.error(
        "Error al guardar categoría:",
        error
      );

    }

  };

  const editarCategoria = (categoria) => {

    setNuevaCategoria({
      nombre: categoria.nombre
    });

    setEditandoId(
      categoria.id
    );

  };

  const borrarCategoria = async (id) => {

    const confirmar =
      window.confirm(
        "¿Eliminar categoría?"
      );

    if (!confirmar) return;

    try {

      await eliminarCategoria(id);

      cargarCategorias();

    } catch (error) {

      console.error(
        "Error al eliminar categoría:",
        error
      );

    }

  };

  return (

    <div>

      <h1>Categorías</h1>

      <form onSubmit={guardarCategoria}>

        <input
          type="text"
          placeholder="Nombre categoría"
          value={nuevaCategoria.nombre}
          onChange={(e) =>
            setNuevaCategoria({
              nombre: e.target.value
            })
          }
          required
        />

        <button type="submit">

          {
            editandoId
              ? "Actualizar Categoría"
              : "Guardar Categoría"
          }

        </button>

        {
          editandoId && (

            <button
              type="button"
              onClick={() => {

                setEditandoId(null);

                setNuevaCategoria({
                  nombre: ""
                });

              }}
            >
              Cancelar
            </button>

          )
        }

      </form>

      <hr />

      {

        categorias.map(categoria => (

          <div key={categoria.id}>

            <h3>
              {categoria.nombre}
            </h3>

            <p>
              ID: {categoria.id}
            </p>

            <button
              onClick={() =>
                editarCategoria(categoria)
              }
            >
              Editar
            </button>

            {" "}

            <button
              onClick={() =>
                borrarCategoria(categoria.id)
              }
            >
              Eliminar
            </button>

            <hr />

          </div>

        ))

      }

    </div>

  );

}

export default Categorias;