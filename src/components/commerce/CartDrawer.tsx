import { useEffect, useState } from "react";
import { getCart, updateCartItemQuantity, removeFromCart, subscribeToCart, getCartItem } from "../../lib/commerceEngine";
import { formatPrice } from "../../lib/pricingLogic";
import { Button } from "../ui/Button";
import { useToast } from "../ui/Toast";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartDrawer({ isOpen, onClose, onCheckout }: CartDrawerProps) {
  const [cart, setCart] = useState(getCart());
  const { addToast } = useToast();

  // Subscribe to cart changes
  useEffect(() => {
    const unsubscribe = subscribeToCart((updatedCart) => {
      setCart(updatedCart);
    });
    return unsubscribe;
  }, []);

  // Also refresh when opened
  useEffect(() => {
    if (isOpen) {
      setCart(getCart());
    }
  }, [isOpen]);

  const handleQuantityChange = (productId: string, newQuantity: number) => {
    const updatedCart = updateCartItemQuantity(productId, newQuantity);
    setCart(updatedCart);
  };

  const handleRemove = (productId: string) => {
    const item = getCartItem(productId);
    const productName = item?.product.name || "Item";
    const updatedCart = removeFromCart(productId);
    setCart(updatedCart);
    addToast(`${productName} removed from cart`, "info");
  };

  const savings = cart.subtotal - cart.total;

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-zinc-900 border-l border-cyan-500/30 z-50 shadow-2xl shadow-cyan-500/20 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-white/10">
            <div>
              <h2 className="text-2xl font-bold text-white">Shopping Cart</h2>
              <p className="text-sm text-zinc-400 mt-1">
                {cart.items.length} {cart.items.length === 1 ? "item" : "items"}
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-zinc-700 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.items.length === 0 ? (
              <div className="text-center py-20">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-zinc-800 mb-4">
                  <svg
                    className="w-10 h-10 text-zinc-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Your cart is empty
                </h3>
                <p className="text-zinc-400">Add some products to get started</p>
              </div>
            ) : (
              cart.items.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-zinc-800/50 border border-zinc-700 rounded-lg p-4 space-y-3"
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-black rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-white truncate">
                        {item.product.name}
                      </h3>
                      <p className="text-xs text-cyan-400 font-mono mt-1">
                        {item.product.cyberDescription}
                      </p>
                      <div className="text-lg font-bold text-cyan-400 mt-2">
                        {formatPrice(item.product.price)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          handleQuantityChange(item.product.id, item.quantity - 1)
                        }
                        className="w-8 h-8 rounded-lg bg-zinc-700 hover:bg-zinc-600 flex items-center justify-center text-white transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-mono text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          handleQuantityChange(item.product.id, item.quantity + 1)
                        }
                        className="w-8 h-8 rounded-lg bg-zinc-700 hover:bg-zinc-600 flex items-center justify-center text-white transition-colors"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => handleRemove(item.product.id)}
                      className="text-red-400 hover:text-red-300 transition-colors"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.items.length > 0 && (
            <div className="border-t border-white/10 p-6 space-y-4 bg-zinc-900/50">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="font-mono text-white">
                    {formatPrice(cart.subtotal)}
                  </span>
                </div>

                {savings > 0 && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-green-400">Dynamic Savings</span>
                    <span className="font-mono text-green-400">
                      -{formatPrice(savings)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2 border-t border-white/10">
                  <span className="text-lg font-bold text-white">Total</span>
                  <span className="text-2xl font-bold text-cyan-400">
                    {formatPrice(cart.total)}
                  </span>
                </div>
              </div>

              <Button variant="neon" size="lg" className="w-full" onClick={onCheckout}>
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Instant Checkout
              </Button>

              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <svg
                  className="w-4 h-4 text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
                <span>Secure quantum-encrypted checkout</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
