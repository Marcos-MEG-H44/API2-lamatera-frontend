import { useEffect, useState } from "react";

import {
  obtenerPedidos,
  crearPedido,
  actualizarPedido,
  eliminarPedido
} from "../services/pedidoService";

import {
  obtenerClientes
} from "../services/clienteService";

import {
  obtenerProductos
} from "../services/productoService";

function Pedidos() {

  const [pedidos, setPedidos] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);

  const [nuevoPedido, setNuevoPedido] = useState({
    clienteId: "",
    productoId: "",
    total: ""
  });

  const [editandoId, setEditandoId] = useState(null);

  useEffect(() => {

    cargarPedidos();
    cargarClientes();
    cargarProductos();

  }, []);

  const cargarPedidos = async () => {

    try {

      const datos = await obtenerPedidos();

      setPedidos(datos);

    } catch (error) {

      console.error(
        "Error al cargar pedidos:",
        error
      );

    }

  };

  const cargarClientes = async () => {

    try {

      const datos = await obtenerClientes();

      setClientes(datos);

    } catch (error) {

      console.error(error);

    }

  };

  const cargarProductos = async () => {

    try {

      const datos = await obtenerProductos();

      setProductos(datos);

    } catch (error) {

      console.error(error);

    }

  };

const guardarPedido = async (e) => {

  e.preventDefault();

  try {

    const pedido = {

      total: Number(
        nuevoPedido.total
      ),

      clienteId: Number(
        nuevoPedido.clienteId
      ),

      productosIds: [
        Number(
          nuevoPedido.productoId
        )
      ]

    };

    if (editandoId) {

      await actualizarPedido(
        editandoId,
        pedido
      );

      alert(
        "Pedido actualizado correctamente"
      );

      setEditandoId(null);

    } else {

      await crearPedido(
        pedido
      );

      alert(
        "Pedido guardado correctamente"
      );

    }

    setNuevoPedido({
      clienteId: "",
      productoId: "",
      total: ""
    });

    cargarPedidos();

  } catch (error) {

    console.error(
      "Error al guardar pedido:",
      error
    );

  }

};

  const borrarPedido = async (id) => {

  const confirmar = window.confirm(
    "¿Eliminar pedido?"
  );

  if (!confirmar) return;

  try {

    await eliminarPedido(id);

    cargarPedidos();

  } catch (error) {

    console.error(
      "Error al eliminar pedido:",
      error
    );

  }

};

const editarPedido = (pedido) => {

  setNuevoPedido({
    clienteId: "",
    productoId: "",
    total: pedido.total
  });

  setEditandoId(pedido.id);

};

  return (

    <div>

      <h1>Pedidos</h1>

      <form onSubmit={guardarPedido}>

        <div>

          <label>Cliente</label>

          <br />

          <select
            value={nuevoPedido.clienteId}
            onChange={(e) =>
              setNuevoPedido({
                ...nuevoPedido,
                clienteId: e.target.value
              })
            }
            required
          >

            <option value="">
              Seleccionar
            </option>

            {

              clientes.map(cliente => (

                <option
                  key={cliente.id}
                  value={cliente.id}
                >

                  {cliente.nombre}
                  {" "}
                  {cliente.apellido}

                </option>

              ))

            }

          </select>

        </div>

        <br />

        <div>

          <label>Producto</label>

          <br />

          <select
            value={nuevoPedido.productoId}
            onChange={(e) =>
              setNuevoPedido({
                ...nuevoPedido,
                productoId: e.target.value
              })
            }
            required
          >

            <option value="">
              Seleccionar
            </option>

            {

              productos.map(producto => (

                <option
                  key={producto.id}
                  value={producto.id}
                >

                  {producto.nombre}

                </option>

              ))

            }

          </select>

        </div>

        <br />

        <div>

          <label>Total</label>

          <br />

          <input
            type="number"
            value={nuevoPedido.total}
            onChange={(e) =>
              setNuevoPedido({
                ...nuevoPedido,
                total: e.target.value
              })
            }
            required
          />

        </div>

        <br />

        <button type="submit">

          {editandoId
            ? "Actualizar Pedido"
            : "Guardar Pedido"}

        </button>

      </form>

      <hr />

      {

        pedidos.map(pedido => (

          <div key={pedido.id}>

            <h2>
              Pedido #{pedido.id}
            </h2>

            <p>
              Cliente: {pedido.cliente}
            </p>

            <p>
              Fecha: {pedido.fecha}
            </p>

            <p>
              Total: ${pedido.total}
            </p>

            <button
              onClick={() =>
                editarPedido(pedido)
              }
            >
              Editar
            </button>


            <button
              onClick={() =>
                borrarPedido(pedido.id)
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

export default Pedidos;