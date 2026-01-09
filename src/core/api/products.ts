import type { Product } from "../types/product";
import { getJson } from "./client";

export async function getProducts(signal?: AbortSignal): Promise<Product[]> {
  return getJson<Product[]>("/products", { signal });
}
