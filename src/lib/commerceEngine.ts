import { Product } from "./mockProducts";
import { getFinalPrice } from "./pricingLogic";

export interface CartItem {
  product: Product;
  quantity: number;
  addedAt: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  total: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: "pending" | "processing" | "completed" | "failed";
  timestamp: number;
  customer: string;
}

let cart: CartItem[] = [];
let orderHistory: Order[] = [];
let orderStreamInterval: ReturnType<typeof setInterval> | null = null;

export function addToCart(product: Product, quantity: number = 1): Cart {
  const existingItem = cart.find((item) => item.product.id === product.id);

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cart.push({
      product,
      quantity,
      addedAt: Date.now(),
    });
  }

  return getCart();
}

export function removeFromCart(productId: string): Cart {
  cart = cart.filter((item) => item.product.id !== productId);
  return getCart();
}

export function updateCartItemQuantity(productId: string, quantity: number): Cart {
  const item = cart.find((item) => item.product.id === productId);

  if (item) {
    if (quantity <= 0) {
      return removeFromCart(productId);
    }
    item.quantity = quantity;
  }

  return getCart();
}

export function getCart(): Cart {
  const subtotal = cart.reduce((sum, item) => {
    return sum + item.product.basePrice * item.quantity;
  }, 0);

  const total = cart.reduce((sum, item) => {
    return sum + getFinalPrice(item.product, item.quantity);
  }, 0);

  return {
    items: cart,
    subtotal,
    total,
  };
}

export function clearCart(): void {
  cart = [];
}

export async function checkout(cartData: Cart): Promise<Order> {
  const orderId = `AETHER-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  const order: Order = {
    id: orderId,
    items: [...cartData.items],
    total: cartData.total,
    status: "pending",
    timestamp: Date.now(),
    customer: `USER-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
  };

  await simulatePaymentProcessing(order);

  orderHistory.unshift(order);
  if (orderHistory.length > 50) orderHistory.pop();

  return order;
}

async function simulatePaymentProcessing(order: Order): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      order.status = "processing";
    }, 500);

    setTimeout(() => {
      const success = Math.random() > 0.05;
      order.status = success ? "completed" : "failed";
      resolve();
    }, 2000);
  });
}

export function getOrderHistory(): Order[] {
  return orderHistory;
}

export function getOrderById(orderId: string): Order | undefined {
  return orderHistory.find((order) => order.id === orderId);
}

export function simulateOrderStream(
  callback: (order: Order) => void,
  interval: number = 3000
): () => void {
  if (orderStreamInterval) {
    clearInterval(orderStreamInterval);
  }

  const generateRandomOrder = (): Order => {
    const randomProducts = [
      { id: "aether-001", name: "Neural Sync Headset", price: 599.99 },
      { id: "aether-002", name: "Holographic Display Matrix", price: 1299.99 },
      { id: "aether-004", name: "Cyber Glove Interface", price: 349.99 },
      { id: "aether-007", name: "Stealth Drone Swarm", price: 1899.99 },
    ];

    const randomProduct = randomProducts[Math.floor(Math.random() * randomProducts.length)];
    const quantity = Math.floor(Math.random() * 3) + 1;

    return {
      id: `AETHER-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      items: [
        {
          product: randomProduct as any,
          quantity,
          addedAt: Date.now(),
        },
      ],
      total: randomProduct.price * quantity,
      status: ["completed", "processing", "pending"][Math.floor(Math.random() * 3)] as any,
      timestamp: Date.now(),
      customer: `USER-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
    };
  };

  orderStreamInterval = setInterval(() => {
    const order = generateRandomOrder();
    orderHistory.unshift(order);
    if (orderHistory.length > 50) orderHistory.pop();
    callback(order);
  }, interval);

  return () => {
    if (orderStreamInterval) {
      clearInterval(orderStreamInterval);
      orderStreamInterval = null;
    }
  };
}

export function stopOrderStream(): void {
  if (orderStreamInterval) {
    clearInterval(orderStreamInterval);
    orderStreamInterval = null;
  }
}

export function getCartItemCount(): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

export function isInCart(productId: string): boolean {
  return cart.some((item) => item.product.id === productId);
}
