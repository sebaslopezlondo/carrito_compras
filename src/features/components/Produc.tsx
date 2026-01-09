import type { Product } from "../../core/types/product";
import fallbackImage from "../../assets/img/nan_product.webp";
import "./Product.css";

type ProductCardProps = Product & {
  onAddToCart?: (product: Product) => void;
};

function Produc({
  id,
  brand,
  name,
  price,
  image,
  badge = "Best Seller",
  onAddToCart,
}: ProductCardProps) {
  const hasImage = typeof image === "string" && image.trim().length > 0;
  const imageSrc = hasImage ? image : fallbackImage;

  return (
    <div className="product">
      <div className="product__header">
        <span className="product__badge">{badge}</span>
        <button
          className="product__favorite"
          type="button"
          aria-label="Marcar como favorito"
        >
          &hearts;
        </button>
      </div>

      <div className="product__image">
        <img className="product__img" src={imageSrc} alt={name} />
      </div>

      <div className="product__indicators">
        <span className="product__dot product__dot--active" />
        <span className="product__dot" />
        <span className="product__dot" />
      </div>

      <div className="product__info">
        <span className="product__brand">{brand}</span>
        <h3 className="product__name">{name}</h3>
        <span className="product__price">${price}</span>
      </div>

      <button
        className="product__cta"
        type="button"
        onClick={() => {
          const product = { id, brand, name, price, image: imageSrc, badge };
          console.log("Producto agregado:", product);
          onAddToCart?.(product);
        }}
      >
        Agregar al carrito
      </button>
    </div>
  );
}

export default Produc;
