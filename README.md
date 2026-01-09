# Ejecutar el Frontend (desde cero)

### 1) Clonar y entrar al proyecto

```bash
git clone https://github.com/sebaslopezlondo/carrito_compras.git
cd carrito_compras
```

### 2) Instalar dependencias

```bash
npm install
```

### 3) Configurar variables de entorno

```bash
copy .env.example .env
```

En `.env` configura la URL de la API:

```bash
VITE_API_URL=http://127.0.0.1:8000
```

### 4) Ejecutar el frontend

```bash
npm run dev
```

### 5) Probar

- Frontend: `http://localhost:5173`
- Listar productos: consume `GET http://127.0.0.1:8000/products`
- Guardar carrito: envía `POST http://127.0.0.1:8000/cart`
  - Body ejemplo:

```json
{ "items": [{ "product_id": 1, "quantity": 2 }] }
```

## Notas rápidas

- `zustand` mantiene el carrito global y lo persiste en `localStorage` (hasta guardar con éxito).
- `src/core/api` contiene el cliente HTTP y funciones para `/products` y `/cart`.
- `src/features` agrupa la UI por funcionalidad (productos, carrito).

## Datos y configuración

- Vite solo expone variables con prefijo `VITE_`, por eso usamos `VITE_API_URL`.
- Si tienes errores de CORS, permite `http://localhost:5173` en el backend.
