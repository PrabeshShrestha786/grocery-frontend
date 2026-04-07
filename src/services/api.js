import axios from "axios";

const BASE_URL = "https://prfx-dev-func.azurewebsites.net/api";

export const submitOrder = (data) =>
  axios.post(`${BASE_URL}/submitorder`, data);

export const getOrders = () =>
  axios.get(`${BASE_URL}/getorders`);

export const getStoreTasks = () =>
  axios.get(`${BASE_URL}/getstoretasks`);

export const getOrderById = async (id) => {
  const res = await axios.get(`${BASE_URL}/getorders`);

  return res.data.find(o => 
    String(o.orderId) === String(id) || String(o.id) === String(id)
  );
};
