import type { CartPayload } from "../types/cart";
import { postJson } from "./client";

type SaveCartResponse = {
  message?: string;
};

export async function saveCart(
  payload: CartPayload,
  signal?: AbortSignal
): Promise<SaveCartResponse> {
  return postJson<SaveCartResponse, CartPayload>("/cart", payload, { signal });
}

