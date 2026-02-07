import { Product, getProductById } from "./mockProducts";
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
  itemCount: number;
}

export interface ShippingInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  total: number;
  status: "pending" | "processing" | "shipped" | "completed" | "failed" | "cancelled";
  timestamp: number;
  customer: string;
  shipping?: ShippingInfo;
  trackingNumber?: string;
  notes?: string;
}

// Storage keys
const CART_STORAGE_KEY = "aether_cart";
const ORDERS_STORAGE_KEY = "aether_orders";

// Cart state - initialized from localStorage
let cart: CartItem[] = loadCartFromStorage();
let orderHistory: Order[] = loadOrdersFromStorage();
let orderStreamInterval: ReturnType<typeof setInterval> | null = null;

// Cart change listeners
type CartListener = (cart: Cart) => void;
const cartListeners: Set<CartListener> = new Set();

// Load cart from localStorage
function loadCartFromStorage(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    // Validate and reconstruct cart items with full product data
    return parsed
      .map((item: { productId: string; quantity: number; addedAt: number }) => {
        const product = getProductById(item.productId);
        if (!product) return null;
        return {
          product,
          quantity: item.quantity,
          addedAt: item.addedAt,
        };
      })
      .filter(Boolean);
  } catch {
    return [];
  }
}

// Save cart to localStorage
function saveCartToStorage(): void {
  if (typeof window === "undefined") return;
  try {
    // Store only essential data to avoid localStorage size issues
    const simplified = cart.map((item) => ({
      productId: item.product.id,
      quantity: item.quantity,
      addedAt: item.addedAt,
    }));
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(simplified));
  } catch (e) {
    console.error("Failed to save cart:", e);
  }
}

// Load orders from localStorage
function loadOrdersFromStorage(): Order[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch {
    return [];
  }
}

// Save orders to localStorage
function saveOrdersToStorage(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orderHistory));
  } catch (e) {
    console.error("Failed to save orders:", e);
  }
}

// Notify listeners of cart changes
function notifyCartListeners(): void {
  const currentCart = getCart();
  cartListeners.forEach((listener) => listener(currentCart));
}

// Subscribe to cart changes
export function subscribeToCart(listener: CartListener): () => void {
  cartListeners.add(listener);
  return () => cartListeners.delete(listener);
}

// Add to cart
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

  saveCartToStorage();
  notifyCartListeners();
  return getCart();
}

// Remove from cart
export function removeFromCart(productId: string): Cart {
  cart = cart.filter((item) => item.product.id !== productId);
  saveCartToStorage();
  notifyCartListeners();
  return getCart();
}

// Update cart item quantity
export function updateCartItemQuantity(productId: string, quantity: number): Cart {
  const item = cart.find((item) => item.product.id === productId);

  if (item) {
    if (quantity <= 0) {
      return removeFromCart(productId);
    }
    item.quantity = quantity;
  }

  saveCartToStorage();
  notifyCartListeners();
  return getCart();
}

// Get cart
export function getCart(): Cart {
  const subtotal = cart.reduce((sum, item) => {
    return sum + item.product.basePrice * item.quantity;
  }, 0);

  const total = cart.reduce((sum, item) => {
    return sum + getFinalPrice(item.product, item.quantity);
  }, 0);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return {
    items: [...cart],
    subtotal,
    total,
    itemCount,
  };
}

// Clear cart
export function clearCart(): void {
  cart = [];
  saveCartToStorage();
  notifyCartListeners();
}

// Checkout with optional shipping info
export async function checkout(cartData: Cart, shipping?: ShippingInfo): Promise<Order> {
  const orderId = `AETHER-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

  const order: Order = {
    id: orderId,
    items: [...cartData.items],
    subtotal: cartData.subtotal,
    total: cartData.total,
    status: "pending",
    timestamp: Date.now(),
    customer: shipping ? `${shipping.firstName} ${shipping.lastName}` : `USER-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
    shipping,
  };

  await simulatePaymentProcessing(order);

  orderHistory.unshift(order);
  if (orderHistory.length > 100) orderHistory.pop();
  saveOrdersToStorage();

  return order;
}

// Simulate payment processing
async function simulatePaymentProcessing(order: Order): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      order.status = "processing";
    }, 500);

    setTimeout(() => {
      const success = Math.random() > 0.05;
      if (success) {
        order.status = "completed";
        order.trackingNumber = `TRK-${Math.random().toString(36).substr(2, 12).toUpperCase()}`;
      } else {
        order.status = "failed";
      }
      resolve();
    }, 2000);
  });
}

// Get order history
export function getOrderHistory(): Order[] {
  return [...orderHistory];
}

// Get order by ID
export function getOrderById(orderId: string): Order | undefined {
  return orderHistory.find((order) => order.id === orderId);
}

// Get orders by status
export function getOrdersByStatus(status: Order["status"]): Order[] {
  return orderHistory.filter((order) => order.status === status);
}

// Get order statistics
export function getOrderStats() {
  const total = orderHistory.length;
  const completed = orderHistory.filter((o) => o.status === "completed").length;
  const processing = orderHistory.filter((o) => o.status === "processing").length;
  const pending = orderHistory.filter((o) => o.status === "pending").length;
  const failed = orderHistory.filter((o) => o.status === "failed").length;
  const revenue = orderHistory
    .filter((o) => o.status === "completed")
    .reduce((sum, o) => sum + o.total, 0);

  return { total, completed, processing, pending, failed, revenue };
}

// Cancel order
export function cancelOrder(orderId: string): boolean {
  const order = orderHistory.find((o) => o.id === orderId);
  if (order && (order.status === "pending" || order.status === "processing")) {
    order.status = "cancelled";
    saveOrdersToStorage();
    return true;
  }
  return false;
}

// Simulate order stream (for dashboard)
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
      { id: "aether-010", name: "HoloLens Pro", price: 1599.99 },
      { id: "aether-008", name: "Biometric Skin Patch", price: 199.99 },
    ];

    const randomProduct = randomProducts[Math.floor(Math.random() * randomProducts.length)];
    const quantity = Math.floor(Math.random() * 3) + 1;
    const total = randomProduct.price * quantity;

    const firstNames = ["Alex", "Jordan", "Taylor", "Morgan", "Casey", "Riley", "Avery", "Quinn"];
    const lastNames = ["Chen", "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Miller"];

    return {
      id: `AETHER-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      items: [
        {
          product: randomProduct as any,
          quantity,
          addedAt: Date.now(),
        },
      ],
      subtotal: total,
      total: total,
      status: ["completed", "processing", "pending", "shipped"][Math.floor(Math.random() * 4)] as any,
      timestamp: Date.now(),
      customer: `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`,
      trackingNumber: Math.random() > 0.5 ? `TRK-${Math.random().toString(36).substr(2, 12).toUpperCase()}` : undefined,
    };
  };

  orderStreamInterval = setInterval(() => {
    const order = generateRandomOrder();
    orderHistory.unshift(order);
    if (orderHistory.length > 100) orderHistory.pop();
    saveOrdersToStorage();
    callback(order);
  }, interval);

  return () => {
    if (orderStreamInterval) {
      clearInterval(orderStreamInterval);
      orderStreamInterval = null;
    }
  };
}

// Stop order stream
export function stopOrderStream(): void {
  if (orderStreamInterval) {
    clearInterval(orderStreamInterval);
    orderStreamInterval = null;
  }
}

// Get cart item count
export function getCartItemCount(): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

// Check if product is in cart
export function isInCart(productId: string): boolean {
  return cart.some((item) => item.product.id === productId);
}

// Get cart item by product ID
export function getCartItem(productId: string): CartItem | undefined {
  return cart.find((item) => item.product.id === productId);
}

// Initialize cart from storage (call on app load)
export function initializeCart(): Cart {
  cart = loadCartFromStorage();
  orderHistory = loadOrdersFromStorage();
  return getCart();
}

// Clear all data (for testing/reset)
export function clearAllData(): void {
  cart = [];
  orderHistory = [];
  if (typeof window !== "undefined") {
    localStorage.removeItem(CART_STORAGE_KEY);
    localStorage.removeItem(ORDERS_STORAGE_KEY);
  }
  notifyCartListeners();
}
