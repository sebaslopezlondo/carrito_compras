import Produc from "../components/Produc";
import no_product_img from "../../assets/img/nan_product.webp";
import "./productList.css";

type ProductItem = {
  id: number;
  brand: string;
  name: string;
  price: number;
  image: string;
  badge?: string;
};

function ProductList() {
  const products: ProductItem[] = [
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

  return (
    <section className="product-list">
      <div className="product-list__grid">
        {products.map((product) => (
          <Produc key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
}

export default ProductList;
