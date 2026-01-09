import "./productList.css";
import Produc from "../components/Produc";
import { useProducts } from "../products/useProducts";
import { useEffect } from "react";
import { useCartStore } from "../../core/store/cartStore";

function ProductList() {
  const { data: products, loading, error } = useProducts();
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    if (!loading) {
      console.log("Productos cargados:", products);
    }
  }, [loading, products]);

  return (
    <section className="product-list">
      {loading && (
        <div className="product-list__status">Cargando productos...</div>
      )}

      {error && (
        <div className="product-list__status product-list__status--error">
          {error}
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="product-list__status">
          No hay productos disponibles.
        </div>
      )}

      <div className="product-list__grid">
        {products.map((product) => (
          <Produc key={product.id} {...product} onAddToCart={addToCart} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
