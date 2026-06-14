import { useEffect, useState } from "react";

import {
  obtenerClientes,
  crearCliente,
  actualizarCliente,
  eliminarCliente
} from "../services/clienteService";

function Clientes() {

  const [clientes, setClientes] = useState([]);

  const [editandoId, setEditandoId] = useState(null);

  const [nuevoCliente, setNuevoCliente] = useState({
    nombre: "",
    apellido: "",
    telefono: "",
    direccion: ""
  });

  useEffect(() => {

    cargarClientes();

  }, []);

  const cargarClientes = async () => {

    try {

      const datos =
        await obtenerClientes();

      setClientes(datos);

    } catch (error) {

      console.error(
        "Error al cargar clientes:",
        error
      );

    }

  };

  const guardarCliente = async (e) => {

    e.preventDefault();

    try {

      if (editandoId) {

        await actualizarCliente(
          editandoId,
          nuevoCliente
        );

        alert("Cliente actualizado");

        setEditandoId(null);

      } else {

        await crearCliente(
          nuevoCliente
        );

        alert("Cliente creado");

      }

      setNuevoCliente({
        nombre: "",
        apellido: "",
        telefono: "",
        direccion: ""
      });

      cargarClientes();

    } catch (error) {

      console.error(
        "Error al guardar cliente:",
        error
      );

    }

  };

  const editarCliente = (cliente) => {

    setNuevoCliente({

      nombre: cliente.nombre,
      apellido: cliente.apellido,
      telefono: cliente.telefono,
      direccion: cliente.direccion

    });

    setEditandoId(cliente.id);

  };

  const borrarCliente = async (id) => {

    const confirmar =
      window.confirm(
        "¿Eliminar cliente?"
      );

    if (!confirmar) return;

    try {

      await eliminarCliente(id);

      cargarClientes();

    } catch (error) {

      console.error(
        "Error al eliminar cliente:",
        error
      );

    }

  };

  return (

    <div>

      <h1>Clientes</h1>

      <form onSubmit={guardarCliente}>

        <input
          type="text"
          placeholder="Nombre"
          value={nuevoCliente.nombre}
          onChange={(e) =>
            setNuevoCliente({
              ...nuevoCliente,
              nombre: e.target.value
            })
          }
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Apellido"
          value={nuevoCliente.apellido}
          onChange={(e) =>
            setNuevoCliente({
              ...nuevoCliente,
              apellido: e.target.value
            })
          }
          required
        />

        <br /><br />

        <input
          type="text"
          placeholder="Teléfono"
          value={nuevoCliente.telefono}
          onChange={(e) =>
            setNuevoCliente({
              ...nuevoCliente,
              telefono: e.target.value
            })
          }
        />

        <br /><br />

        <input
          type="text"
          placeholder="Dirección"
          value={nuevoCliente.direccion}
          onChange={(e) =>
            setNuevoCliente({
              ...nuevoCliente,
              direccion: e.target.value
            })
          }
        />

        <br /><br />

        <button type="submit">

          {
            editandoId
              ? "Actualizar Cliente"
              : "Guardar Cliente"
          }

        </button>

        {
          editandoId && (

            <button
              type="button"
              onClick={() => {

                setEditandoId(null);

                setNuevoCliente({
                  nombre: "",
                  apellido: "",
                  telefono: "",
                  direccion: ""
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

        clientes.map(cliente => (

          <div key={cliente.id}>

            <h2>
              {cliente.nombre} {cliente.apellido}
            </h2>

            <p>ID: {cliente.id}</p>

            <p>Teléfono: {cliente.telefono}</p>

            <p>Dirección: {cliente.direccion}</p>

            <button
              onClick={() =>
                editarCliente(cliente)
              }
            >
              Editar
            </button>

            {" "}

            <button
              onClick={() =>
                borrarCliente(cliente.id)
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

export default Clientes;