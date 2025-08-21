import { useQuery } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { setProducts, setLoading, setError } from "@/store/products-slice";
import { Product } from "@shared/schema";

interface DummyJSONResponse {
  products: any[];
  total: number;
  skip: number;
  limit: number;
}

const transformProduct = (product: any): Product => ({
  id: product.id,
  title: product.title,
  description: product.description,
  price: product.price.toString(),
  discountPercentage: product.discountPercentage?.toString() || null,
  rating: product.rating?.toString() || null,
  stock: product.stock,
  brand: product.brand || null,
  category: product.category,
  thumbnail: product.thumbnail,
  images: product.images || [product.thumbnail],
});

export const useProducts = () => {
  const dispatch = useDispatch();

  return useQuery({
    queryKey: ["products"],
    queryFn: async (): Promise<Product[]> => {
      dispatch(setLoading(true));
      dispatch(setError(null));

      try {
        const response = await fetch("https://dummyjson.com/products?limit=0");
        
        if (!response.ok) {
          throw new Error(`Failed to fetch products: ${response.status} ${response.statusText}`);
        }

        const data: DummyJSONResponse = await response.json();
        
        if (!data.products || !Array.isArray(data.products)) {
          throw new Error("Invalid API response format");
        }

        const products = data.products.map(transformProduct);
        dispatch(setProducts(products));
        dispatch(setLoading(false));
        
        return products;
      } catch (error) {
        const errorMessage = error instanceof Error 
          ? error.message 
          : "An unexpected error occurred while fetching products";
        
        dispatch(setError(errorMessage));
        dispatch(setLoading(false));
        throw error;
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: (failureCount, error) => {
      // Retry up to 3 times for network errors, but not for 4xx errors
      if (failureCount >= 3) return false;
      if (error instanceof Error && error.message.includes("4")) return false;
      return true;
    },
  });
};

export const useProduct = (id: string) => {
  const dispatch = useDispatch();

  return useQuery({
    queryKey: ["product", id],
    queryFn: async (): Promise<Product> => {
      dispatch(setLoading(true));
      dispatch(setError(null));

      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`);
        
        if (!response.ok) {
          if (response.status === 404) {
            throw new Error("Product not found");
          }
          throw new Error(`Failed to fetch product: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        const product = transformProduct(data);
        
        dispatch(setLoading(false));
        return product;
      } catch (error) {
        const errorMessage = error instanceof Error 
          ? error.message 
          : "An unexpected error occurred while fetching the product";
        
        dispatch(setError(errorMessage));
        dispatch(setLoading(false));
        throw error;
      }
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
  });
};
