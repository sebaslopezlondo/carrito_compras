import "./App.css";
import { useEffect, useState } from "react";
import CartPanel from "./features/cart/CartPanel";
import ProductList from "./features/pages/ProductList";
import Navbar from "./shared/components/Navbar";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsCartOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isCartOpen]);

  return (
    <>
      <Navbar onCartClick={() => setIsCartOpen(true)} />
      <ProductList />

      {isCartOpen && (
        <div
          className="cart-overlay"
          role="presentation"
          onClick={() => setIsCartOpen(false)}
        >
          <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <CartPanel onClose={() => setIsCartOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}

export default App;
