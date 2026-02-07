import { useState } from "react";
import { Product } from "../../lib/mockProducts";
import { instantBuy, CheckoutState } from "../../lib/instantCheckout";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { formatPrice } from "../../lib/pricingLogic";
import { useToast } from "../ui/Toast";

interface InstantBuyButtonProps {
  product: Product;
  quantity?: number;
}

export function InstantBuyButton({ product, quantity = 1 }: InstantBuyButtonProps) {
  const [showModal, setShowModal] = useState(false);
  const [checkoutState, setCheckoutState] = useState<CheckoutState>("idle");
  const [orderId, setOrderId] = useState<string>();
  const [total, setTotal] = useState<number>();
  const { addToast } = useToast();

  const handleInstantBuy = async () => {
    if (!product.inStock) {
      addToast("This product is currently out of stock", "warning");
      return;
    }

    setShowModal(true);
    setCheckoutState("calculating");

    await new Promise((resolve) => setTimeout(resolve, 300));
    setCheckoutState("processing");

    const result = await instantBuy(product, quantity);

    setCheckoutState(result.state);
    setOrderId(result.orderId);
    setTotal(result.total);

    if (result.state === "success") {
      addToast(`Order ${result.orderId} completed successfully!`, "success");
    } else if (result.state === "failed") {
      addToast("Payment processing failed. Please try again.", "error");
    }
  };

  const handleClose = () => {
    setShowModal(false);
    setTimeout(() => {
      setCheckoutState("idle");
      setOrderId(undefined);
      setTotal(undefined);
    }, 300);
  };

  return (
    <>
      <Button
        variant="neon"
        size="lg"
        onClick={handleInstantBuy}
        disabled={!product.inStock}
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
            d="M13 10V3L4 14h7v7l9-11h-7z"
          />
        </svg>
        Instant Buy
      </Button>

      <Modal isOpen={showModal} onClose={handleClose} size="md">
        <div className="p-8">
          <div className="text-center space-y-6">
            {checkoutState === "calculating" && (
              <>
                <div className="w-20 h-20 mx-auto border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
                <h3 className="text-2xl font-bold text-white">
                  Calculating price...
                </h3>
                <p className="text-zinc-400">
                  Applying dynamic adjustments and discounts
                </p>
              </>
            )}

            {checkoutState === "processing" && (
              <>
                <div className="relative w-20 h-20 mx-auto">
                  <div className="absolute inset-0 border-4 border-purple-500 border-t-transparent rounded-full animate-spin" />
                  <div className="absolute inset-2 border-4 border-cyan-500 border-b-transparent rounded-full animate-spin animation-delay-150" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Processing payment...
                </h3>
                <p className="text-zinc-400">
                  Securing your transaction with quantum encryption
                </p>
                {total && (
                  <div className="text-3xl font-bold text-cyan-400">
                    {formatPrice(total)}
                  </div>
                )}
              </>
            )}

            {checkoutState === "success" && (
              <>
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-white"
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
                <h3 className="text-2xl font-bold text-white">
                  Purchase Complete!
                </h3>
                <p className="text-zinc-400">
                  Your order has been confirmed and is being processed
                </p>
                {orderId && (
                  <div className="bg-zinc-900 border border-green-500/30 rounded-lg p-4">
                    <p className="text-sm text-zinc-400 mb-1">Order ID</p>
                    <p className="font-mono text-green-400">{orderId}</p>
                  </div>
                )}
                {total && (
                  <div className="text-3xl font-bold text-green-400">
                    {formatPrice(total)}
                  </div>
                )}
                <Button variant="primary" onClick={handleClose}>
                  Continue Shopping
                </Button>
              </>
            )}

            {checkoutState === "failed" && (
              <>
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-red-500 to-rose-500 rounded-full flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-white"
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
                <h3 className="text-2xl font-bold text-white">Payment Failed</h3>
                <p className="text-zinc-400">
                  We couldn't process your payment. Please try again.
                </p>
                <div className="flex gap-3 justify-center">
                  <Button variant="primary" onClick={handleInstantBuy}>
                    Try Again
                  </Button>
                  <Button variant="ghost" onClick={handleClose}>
                    Cancel
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
}
