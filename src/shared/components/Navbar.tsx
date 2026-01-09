import shoppingCartIcon from "../../assets/svg/shopping_car.svg";
import "./Navbar.css";

type NavbarProps = {
  onCartClick?: () => void;
};

function Navbar({ onCartClick }: NavbarProps) {
  return (
    <header className="navbar">
      <h1 className="navbar__title">SoftSeguros</h1>
      <button
        className="navbar__cart-button"
        type="button"
        aria-label="Abrir carrito de compras"
        onClick={onCartClick}
      >
        <img
          className="navbar__cart-icon"
          src={shoppingCartIcon}
          alt="Carrito de compras"
        />
      </button>
    </header>
  );
}

export default Navbar;
