import { useState } from "react";
import { checkout, getCart } from "../../lib/commerceEngine";
import { validateCheckout } from "../../lib/instantCheckout";
import { formatPrice } from "../../lib/pricingLogic";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { useToast } from "../ui/Toast";

interface CheckoutPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (orderId: string) => void;
}

export function CheckoutPanel({ isOpen, onClose, onSuccess }: CheckoutPanelProps) {
  const [state, setState] = useState<
    "idle" | "validating" | "processing" | "success" | "failed"
  >("idle");
  const [orderId, setOrderId] = useState<string>();
  const [error, setError] = useState<string>();
  const { addToast } = useToast();

  const cart = getCart();

  const handleCheckout = async () => {
    setState("validating");
    setError(undefined);

    const validation = validateCheckout();
    if (!validation.valid) {
      setState("failed");
      const errorMsg = validation.errors.join(", ");
      setError(errorMsg);
      addToast(errorMsg, "error");
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 500));

    setState("processing");

    try {
      const order = await checkout(cart);

      if (order.status === "completed") {
        setState("success");
        setOrderId(order.id);
        setTimeout(() => {
          onSuccess(order.id);
        }, 2000);
      } else if (order.status === "failed") {
        setState("failed");
        const errorMsg = "Payment processing failed. Please try again.";
        setError(errorMsg);
        addToast(errorMsg, "error");
      }
    } catch (err) {
      setState("failed");
      const errorMsg = "An unexpected error occurred during checkout.";
      setError(errorMsg);
      addToast(errorMsg, "error");
    }
  };

  const handleClose = () => {
    if (state !== "processing") {
      onClose();
      setTimeout(() => {
        setState("idle");
        setError(undefined);
      }, 300);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg">
      <div className="p-8">
        {state === "idle" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-3xl font-bold text-white mb-2">
                Complete Your Order
              </h2>
              <p className="text-zinc-400">
                Review your items and proceed to instant checkout
              </p>
            </div>

            <div className="bg-zinc-800/50 border border-zinc-700 rounded-xl p-6 space-y-4">
              <h3 className="text-xl font-bold text-white">Order Summary</h3>

              <div className="space-y-3">
                {cart.items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-black rounded-lg overflow-hidden">
                        <img
                          src={item.product.image}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-medium text-white">
                          {item.product.name}
                        </p>
                        <p className="text-sm text-zinc-400">
                          Qty: {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-cyan-400">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-zinc-400">Subtotal</span>
                  <span className="font-mono text-white">
                    {formatPrice(cart.subtotal)}
                  </span>
                </div>
                {cart.subtotal > cart.total && (
                  <div className="flex justify-between text-sm">
                    <span className="text-green-400">Dynamic Savings</span>
                    <span className="font-mono text-green-400">
                      -{formatPrice(cart.subtotal - cart.total)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between pt-2 border-t border-white/10">
                  <span className="text-xl font-bold text-white">Total</span>
                  <span className="text-2xl font-bold text-cyan-400">
                    {formatPrice(cart.total)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="neon" size="lg" className="flex-1" onClick={handleCheckout}>
                Complete Purchase
              </Button>
              <Button variant="ghost" size="lg" onClick={handleClose}>
                Cancel
              </Button>
            </div>
          </div>
        )}

        {state === "validating" && (
          <div className="text-center py-12 space-y-6">
            <div className="w-20 h-20 mx-auto border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
            <h3 className="text-2xl font-bold text-white">Validating order...</h3>
            <p className="text-zinc-400">Verifying availability and pricing</p>
          </div>
        )}

        {state === "processing" && (
          <div className="text-center py-12 space-y-6">
            <div className="relative w-20 h-20 mx-auto">
              <div className="absolute inset-0 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
              <div className="absolute inset-2 border-4 border-cyan-500 border-b-transparent rounded-full animate-spin animation-delay-150" />
            </div>
            <h3 className="text-2xl font-bold text-white">Processing payment...</h3>
            <p className="text-zinc-400">
              Securing transaction with quantum encryption
            </p>
            <div className="text-3xl font-bold text-cyan-400">
              {formatPrice(cart.total)}
            </div>
          </div>
        )}

        {state === "success" && (
          <div className="text-center py-12 space-y-6">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-white">Order Complete!</h3>
            <p className="text-zinc-400">
              Your payment was successful and your order is being processed
            </p>
            {orderId && (
              <div className="bg-zinc-800/50 border border-green-500/30 rounded-lg p-4 max-w-md mx-auto">
                <p className="text-sm text-zinc-400 mb-1">Order ID</p>
                <p className="font-mono text-green-400 text-lg">{orderId}</p>
              </div>
            )}
            <div className="text-3xl font-bold text-green-400">
              {formatPrice(cart.total)}
            </div>
          </div>
        )}

        {state === "failed" && (
          <div className="text-center py-12 space-y-6">
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-red-500 to-rose-500 rounded-full flex items-center justify-center">
              <svg
                className="w-12 h-12 text-white"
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
            </div>
            <h3 className="text-3xl font-bold text-white">Checkout Failed</h3>
            <p className="text-red-400">{error || "An error occurred"}</p>
            <div className="flex gap-3 justify-center">
              <Button variant="primary" onClick={handleCheckout}>
                Try Again
              </Button>
              <Button variant="ghost" onClick={handleClose}>
                Cancel
              </Button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
}
