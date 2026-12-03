
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "../../api/products";

export default function useProducts() {
  return useQuery({
    queryKey: ["products", "groceries"],
    queryFn: fetchProducts,
    staleTime: 5 * 60 * 1000,
  });
}
