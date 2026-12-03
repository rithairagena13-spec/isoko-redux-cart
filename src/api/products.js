
import axios from "axios";

const api = axios.create({
  baseURL: "https://dummyjson.com",
});

export const fetchProducts = async () => {
  const response = await api.get("/products?limit=0");

  const products = response.data.products;
  const midpoint = Math.floor(products.length / 2);

  return [
    ...products.slice(midpoint),
    ...products.slice(0, midpoint),
  ];
};
