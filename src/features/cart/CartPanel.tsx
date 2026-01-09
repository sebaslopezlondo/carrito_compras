import { useState } from "react";
import { saveCart } from "../../core/api/cart";
import { useCartStore } from "../../core/store/cartStore";
import deleteIcon from "../../assets/svg/delete.svg";
import "./CartPanel.css";

type CartPanelProps = {
  onClose: () => void;
};

function CartPanel({ onClose }: CartPanelProps) {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeFromCart = useCartStore((state) => state.removeFromCart);
  const clearCart = useCartStore((state) => state.clearCart);
  const total = useCartStore((state) => state.getTotal());
  const [isSaving, setIsSaving] = useState(false);
  const [status, setStatus] = useState<
    { type: "success" | "error"; message: string } | null
  >(null);

  const handleSave = async () => {
    setIsSaving(true);
    setStatus(null);

    try {
      const payload = {
        items: items.map((item) => ({
          product_id: item.productId,
          quantity: item.quantity,
        })),
      };

      const response = await saveCart(payload);
      clearCart();
      setStatus({
        type: "success",
        message: response.message ?? "Carrito guardado correctamente.",
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "No se pudo guardar el carrito.";
      setStatus({ type: "error", message });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <aside className="cart-panel" role="dialog" aria-label="Carrito de compras">
      <header className="cart-panel__header">
        <h2 className="cart-panel__title">Carrito</h2>
        <button
          className="cart-panel__close"
          type="button"
          onClick={onClose}
          aria-label="Cerrar carrito"
        >
          X
        </button>
      </header>

      <div className="cart-panel__content">
        {items.length === 0 ? (
          <p className="cart-panel__empty">Tu carrito está vacío.</p>
        ) : (
          <ul className="cart-panel__list">
            {items.map((item) => (
              <li key={item.productId} className="cart-panel__item">
                <img
                  className="cart-panel__image"
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                />

                <div className="cart-panel__body">
                  <div className="cart-panel__row">
                    <div>
                      {item.brand && (
                        <div className="cart-panel__brand">{item.brand}</div>
                      )}
                      <div className="cart-panel__name">{item.name}</div>
                    </div>

                    <button
                      className="cart-panel__remove"
                      type="button"
                      onClick={() => removeFromCart(item.productId)}
                      aria-label={`Eliminar ${item.name}`}
                    >
                      <img
                        className="cart-panel__remove-icon"
                        src={deleteIcon}
                        alt=""
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="cart-panel__row cart-panel__row--bottom">
                    <label className="cart-panel__qty">
                      Cant.
                      <input
                        className="cart-panel__qty-input"
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(event) =>
                          updateQuantity(
                            item.productId,
                            Number(event.target.value)
                          )
                        }
                      />
                    </label>
                    <div className="cart-panel__subtotal">
                      ${item.price * item.quantity}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <footer className="cart-panel__footer">
        <div className="cart-panel__total">
          <span>Total</span>
          <strong className="cart-panel__total-amount">${total}</strong>
        </div>

        {status && (
          <p
            className={`cart-panel__status cart-panel__status--${status.type}`}
            role="status"
          >
            {status.message}
          </p>
        )}

        <div className="cart-panel__actions">
          <button
            className="cart-panel__btn"
            type="button"
            onClick={clearCart}
            disabled={items.length === 0 || isSaving}
          >
            Vaciar
          </button>
          <button
            className="cart-panel__btn cart-panel__btn--primary"
            type="button"
            onClick={handleSave}
            disabled={items.length === 0 || isSaving}
          >
            {isSaving ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </footer>
    </aside>
  );
}

export default CartPanel;
