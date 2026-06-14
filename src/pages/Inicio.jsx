import { useEffect, useState } from "react";

import { obtenerProductos }
from "../services/productoService";

import { obtenerClientes }
from "../services/clienteService";

import { obtenerPedidos }
from "../services/pedidoService";

function Inicio() {

  const [totalProductos, setTotalProductos] =
    useState(0);

  const [totalClientes, setTotalClientes] =
    useState(0);

  const [totalPedidos, setTotalPedidos] =
    useState(0);

  const [totalVentas, setTotalVentas] =
    useState(0);

  useEffect(() => {

    cargarDashboard();

  }, []);

  const cargarDashboard = async () => {

    try {

      const productos =
        await obtenerProductos();

      const clientes =
        await obtenerClientes();

      const pedidos =
        await obtenerPedidos();

      setTotalProductos(
        productos.length
      );

      setTotalClientes(
        clientes.length
      );

      setTotalPedidos(
        pedidos.length
      );

      const ventas =
        pedidos.reduce(
          (acum, pedido) =>
            acum + pedido.total,
          0
        );

      setTotalVentas(
        ventas
      );

    } catch (error) {

      console.error(
        "Error cargando dashboard:",
        error
      );

    }

  };

  return (

    <div>

      <h1>
        Sistema de Gestion
      </h1>

      <h2>
        Creado por: Marcos E. Godoy
      </h2>

      <h3>
        Frontend desarrollo React para consumir la API Spring Boot
      </h3>
      <h4>
        Tecnicatura en Programacion CEU - Coronel Pringles
      </h4>

      <hr />

      <h2>
        Productos:
        {" "}
        {totalProductos}
      </h2>

      <h2>
        Clientes:
        {" "}
        {totalClientes}
      </h2>

      <h2>
        Pedidos:
        {" "}
        {totalPedidos}
      </h2>

      <h2>
        Ventas:
        {" "}
        ${totalVentas}
      </h2>

    </div>

  );

}

export default Inicio;