const rawBaseUrl = import.meta.env.VITE_API_URL ?? "";
// Evita dobles barras si la variable trae "/" al final.
const BASE_URL = rawBaseUrl.replace(/\/+$/, "");

type RequestOptions = {
  signal?: AbortSignal;
};

export async function getJson<T>(path: string, options: RequestOptions = {}): Promise<T> {
  if (!BASE_URL) {
    throw new Error("VITE_API_URL no está configurado");
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method: "GET",
    signal: options.signal,
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const message = `Error ${response.status} al solicitar ${path}`;
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export async function postJson<TResponse, TBody>(
  path: string,
  body: TBody,
  options: RequestOptions = {}
): Promise<TResponse> {
  if (!BASE_URL) {
    throw new Error("VITE_API_URL no está configurado");
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    signal: options.signal,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const message = `Error ${response.status} al solicitar ${path}`;
    throw new Error(message);
  }

  // Si el backend no devuelve JSON, evitamos romper el flujo.
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return undefined as TResponse;
  }

  return response.json() as Promise<TResponse>;
}
