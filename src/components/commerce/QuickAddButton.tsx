import React, { useState } from "react";
import { Product } from "../../lib/mockProducts";
import { quickAddToCart } from "../../lib/instantCheckout";
import { Button } from "../ui/Button";

interface QuickAddButtonProps {
  product: Product;
  onSuccess?: () => void;
}

export function QuickAddButton({ product, onSuccess }: QuickAddButtonProps) {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleQuickAdd = async () => {
    if (!product.inStock) return;

    setLoading(true);
    const result = await quickAddToCart(product, 1);
    setLoading(false);

    if (result.success) {
      setSuccess(true);
      onSuccess?.();
      setTimeout(() => setSuccess(false), 2000);
    }
  };

  if (success) {
    return (
      <Button variant="primary" size="md" disabled>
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
            d="M5 13l4 4L19 7"
          />
        </svg>
        Added!
      </Button>
    );
  }

  return (
    <Button
      variant="primary"
      size="md"
      onClick={handleQuickAdd}
      loading={loading}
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
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      Quick Add
    </Button>
  );
}
