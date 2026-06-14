import axios from "axios";

const API_URL = "http://localhost:8080/pedidos";

export const obtenerPedidos = async () => {

  const response = await axios.get(API_URL);

  return response.data;

};

export const crearPedido = async (pedido) => {

  const response = await axios.post(
    API_URL,
    pedido
  );

  return response.data;

};

export const actualizarPedido = async (
  id,
  pedido
) => {

  const response = await axios.put(
    `${API_URL}/${id}`,
    pedido
  );

  return response.data;

};

export const eliminarPedido = async (id) => {

  await axios.delete(
    `${API_URL}/${id}`
  );

};