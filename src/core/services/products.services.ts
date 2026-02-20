import axios from "axios";

export const getProducts = async () => {
  const products = await axios.get("https://tratadosevangelisticos.org/api/products");
  return products;
};
