export interface Product {
  id: string;
  name: string;
  description: string;
  cyberDescription: string;
  price: number;
  basePrice: number;
  image: string;
  category: string;
  specs: Record<string, string>;
  inStock: boolean;
  trending: boolean;
  demandLevel: number;
}

export const mockProducts: Product[] = [
  {
    id: "aether-001",
    name: "Neural Sync Headset",
    description: "Next-gen immersive audio experience with AI-driven spatial processing",
    cyberDescription: "Direct neural interface • Quantum audio processing",
    price: 599.99,
    basePrice: 599.99,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
    category: "audio",
    specs: {
      "Neural Bandwidth": "12 Gbps",
      "Latency": "0.3ms",
      "Battery": "48hr continuous",
      "Interface": "Quantum Link",
    },
    inStock: true,
    trending: true,
    demandLevel: 0.85,
  },
  {
    id: "aether-002",
    name: "Holographic Display Matrix",
    description: "4K holographic projection system with gesture control",
    cyberDescription: "Volumetric display • Zero-latency interaction",
    price: 1299.99,
    basePrice: 1299.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    category: "display",
    specs: {
      "Resolution": "4K Volumetric",
      "Projection Distance": "5m radius",
      "Refresh Rate": "240Hz",
      "Interface": "Neural + Gesture",
    },
    inStock: true,
    trending: true,
    demandLevel: 0.92,
  },
  {
    id: "aether-003",
    name: "Quantum Storage Drive",
    description: "Infinite-capacity data storage with quantum entanglement",
    cyberDescription: "Quantum state memory • Infinite capacity",
    price: 899.99,
    basePrice: 899.99,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&q=80",
    category: "storage",
    specs: {
      "Capacity": "Theoretically Infinite",
      "Read Speed": "50 PB/s",
      "Write Speed": "30 PB/s",
      "Encryption": "Quantum-grade",
    },
    inStock: true,
    trending: false,
    demandLevel: 0.45,
  },
  {
    id: "aether-004",
    name: "Cyber Glove Interface",
    description: "Haptic feedback glove for VR and digital interaction",
    cyberDescription: "Full-spectrum haptics • Neural touch simulation",
    price: 349.99,
    basePrice: 349.99,
    image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80",
    category: "wearable",
    specs: {
      "Haptic Points": "1000+",
      "Force Feedback": "10N max",
      "Battery": "24hr",
      "Material": "Nanoweave Carbon",
    },
    inStock: true,
    trending: true,
    demandLevel: 0.78,
  },
  {
    id: "aether-005",
    name: "Plasma Power Core",
    description: "Portable fusion reactor for unlimited mobile power",
    cyberDescription: "Miniature fusion • Zero emissions",
    price: 2499.99,
    basePrice: 2499.99,
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    category: "power",
    specs: {
      "Output": "500kW",
      "Runtime": "10 years",
      "Recharge": "Solar compatible",
      "Safety": "Military-grade containment",
    },
    inStock: false,
    trending: true,
    demandLevel: 0.95,
  },
  {
    id: "aether-006",
    name: "Neural Keyboard",
    description: "Thought-to-text input device with predictive AI",
    cyberDescription: "Direct thought capture • 400 WPM typing speed",
    price: 449.99,
    basePrice: 449.99,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
    category: "input",
    specs: {
      "Input Method": "Neural + Physical",
      "Latency": "0.1ms",
      "AI Engine": "GPT-Omega",
      "Languages": "All known",
    },
    inStock: true,
    trending: false,
    demandLevel: 0.62,
  },
  {
    id: "aether-007",
    name: "Stealth Drone Swarm",
    description: "Personal security and surveillance drone network",
    cyberDescription: "AI hivemind • Quantum cloaking",
    price: 1899.99,
    basePrice: 1899.99,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80",
    category: "security",
    specs: {
      "Swarm Size": "12 units",
      "Range": "5km",
      "Stealth": "Active cloaking",
      "Battery": "72hr patrol",
    },
    inStock: true,
    trending: true,
    demandLevel: 0.88,
  },
  {
    id: "aether-008",
    name: "Biometric Skin Patch",
    description: "Real-time health monitoring and enhancement system",
    cyberDescription: "Cellular optimization • Real-time diagnostics",
    price: 199.99,
    basePrice: 199.99,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    category: "health",
    specs: {
      "Sensors": "50+ biometrics",
      "Duration": "30 days",
      "Interface": "Neural link",
      "Certification": "Medical-grade",
    },
    inStock: true,
    trending: false,
    demandLevel: 0.55,
  },
];

export const categories = [
  { id: "all", name: "All Products", icon: "◈" },
  { id: "audio", name: "Audio", icon: "♪" },
  { id: "display", name: "Display", icon: "◎" },
  { id: "storage", name: "Storage", icon: "◪" },
  { id: "wearable", name: "Wearable", icon: "◬" },
  { id: "power", name: "Power", icon: "◉" },
  { id: "input", name: "Input", icon: "◐" },
  { id: "security", name: "Security", icon: "◈" },
  { id: "health", name: "Health", icon: "◯" },
];

export function getProductById(id: string): Product | undefined {
  return mockProducts.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return mockProducts;
  return mockProducts.filter((p) => p.category === category);
}

export function getTrendingProducts(): Product[] {
  return mockProducts.filter((p) => p.trending);
}

export function getRelatedProducts(productId: string, limit = 4): Product[] {
  const product = getProductById(productId);
  if (!product) return [];

  const related = mockProducts
    .filter((p) => p.id !== productId && p.category === product.category)
    .slice(0, limit);

  if (related.length < limit) {
    const additional = mockProducts
      .filter((p) => p.id !== productId && p.category !== product.category)
      .slice(0, limit - related.length);
    related.push(...additional);
  }

  return related;
}
