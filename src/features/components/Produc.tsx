import "./Product.css";

type ProductCardProps = {
  brand: string;
  name: string;
  price: number;
  image: string;
  badge?: string;
  ctaLabel?: string;
};

function Produc({
  brand,
  name,
  price,
  image,
  badge = "Best Seller",
  ctaLabel = "Buy Now",
}: ProductCardProps) {
  const priceLabel = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(price);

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
        <img className="product__img" src={image} alt={name} />
      </div>

      <div className="product__indicators">
        <span className="product__dot product__dot--active" />
        <span className="product__dot" />
        <span className="product__dot" />
      </div>

      <div className="product__info">
        <span className="product__brand">{brand}</span>
        <h3 className="product__name">{name}</h3>
        <span className="product__price">{priceLabel}</span>
      </div>

      <button className="product__cta" type="button">
        {ctaLabel}
      </button>
    </div>
  );
}

export default Produc;
