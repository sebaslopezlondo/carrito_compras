import { useEffect, useState } from "react";
import { getProducts } from "../../core/api/products";
import type { Product } from "../../core/types/product";
import no_product_img from "../../assets/img/nan_product.webp";

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    brand: "Nike",
    name: 'Dunk High "Green Satin" Sneakers',
    price: 180,
    image: no_product_img,
    badge: "Best Seller",
  },
  {
    id: 2,
    brand: "Nike",
    name: 'Air Max 1 "Hyper Green"',
    price: 160,
    image: no_product_img,
    badge: "Featured",
  },
  {
    id: 3,
    brand: "Adidas",
    name: 'Forum Low "Cloud White"',
    price: 120,
    image: no_product_img,
    badge: "New",
  },
  {
    id: 4,
    brand: "New Balance",
    name: '550 "Pine Green"',
    price: 140,
    image: no_product_img,
  },
];

export function useProducts() {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout> | undefined;

    const loadProducts = async () => {
      setLoading(true);
      setError(null);

      // Si no hay API configurada, usamos mock con una pequeña espera para simular latencia.
      if (!import.meta.env.VITE_API_URL) {
        timer = setTimeout(() => {
          if (!isActive) return;
          setData(MOCK_PRODUCTS);
          setLoading(false);
        }, 400);
        return;
      }

      try {
        const products = await getProducts(controller.signal);
        if (!isActive) return;
        setData(products);
      } catch (err) {
        if (!isActive) return;
        const message =
          err instanceof Error
            ? err.message
            : "No se pudo cargar los productos";
        setError(message);
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    loadProducts();

    return () => {
      isActive = false;
      controller.abort();
      if (timer) clearTimeout(timer);
    };
  }, []);

  return { data, loading, error };
}
