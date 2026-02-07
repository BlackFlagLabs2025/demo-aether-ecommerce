import { Product } from "./mockProducts";
import { getFinalPrice } from "./pricingLogic";
import { checkout, addToCart, clearCart, getCart } from "./commerceEngine";

export type CheckoutState =
  | "idle"
  | "calculating"
  | "processing"
  | "success"
  | "failed";

export interface InstantCheckoutResult {
  orderId?: string;
  state: CheckoutState;
  message: string;
  total?: number;
}

export async function instantBuy(
  product: Product,
  quantity: number = 1
): Promise<InstantCheckoutResult> {
  try {
    const result: InstantCheckoutResult = {
      state: "calculating",
      message: "Calculating price...",
    };

    await delay(300);

    const total = getFinalPrice(product, quantity);
    result.total = total;
    result.state = "processing";
    result.message = "Processing payment...";

    await delay(800);

    clearCart();
    addToCart(product, quantity);
    const cart = getCart();

    const order = await checkout(cart);

    if (order.status === "completed") {
      clearCart();
      return {
        orderId: order.id,
        state: "success",
        message: "Purchase completed successfully",
        total,
      };
    } else if (order.status === "failed") {
      return {
        state: "failed",
        message: "Payment failed. Please try again.",
        total,
      };
    }

    return {
      orderId: order.id,
      state: "processing",
      message: "Processing your order...",
      total,
    };
  } catch (error) {
    return {
      state: "failed",
      message: "An error occurred during checkout",
    };
  }
}

export async function quickAddToCart(
  product: Product,
  quantity: number = 1
): Promise<{ success: boolean; message: string }> {
  try {
    await delay(200);

    if (!product.inStock) {
      return {
        success: false,
        message: "Product out of stock",
      };
    }

    addToCart(product, quantity);

    return {
      success: true,
      message: `Added ${quantity}x ${product.name} to cart`,
    };
  } catch (error) {
    return {
      success: false,
      message: "Failed to add to cart",
    };
  }
}

export function validateCheckout(): {
  valid: boolean;
  errors: string[];
} {
  const cart = getCart();
  const errors: string[] = [];

  if (cart.items.length === 0) {
    errors.push("Cart is empty");
  }

  cart.items.forEach((item) => {
    if (!item.product.inStock) {
      errors.push(`${item.product.name} is out of stock`);
    }
    if (item.quantity <= 0) {
      errors.push(`Invalid quantity for ${item.product.name}`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
  };
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
