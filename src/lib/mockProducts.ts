export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  longDescription: string;
  cyberDescription: string;
  price: number;
  basePrice: number;
  compareAtPrice?: number;
  image: string;
  images: string[];
  category: string;
  tags: string[];
  specs: Record<string, string>;
  inStock: boolean;
  inventoryStatus: 'inStock' | 'low' | 'out';
  inventoryCount: number;
  trending: boolean;
  demandLevel: number;
  rating: number;
  reviewsCount: number;
  createdAt: string;
}

export const mockProducts: Product[] = [
  {
    id: "aether-001",
    slug: "neural-sync-headset",
    name: "Neural Sync Headset",
    description: "Next-gen immersive audio experience with AI-driven spatial processing",
    shortDescription: "AI-driven spatial audio with direct neural interface",
    longDescription: "Experience sound like never before with the Neural Sync Headset. This revolutionary device bypasses traditional audio pathways to deliver crystal-clear sound directly to your auditory cortex. Featuring quantum audio processing and adaptive noise cancellation, it learns your listening preferences and optimizes audio in real-time. Perfect for immersive gaming, professional audio work, and everyday listening.",
    cyberDescription: "Direct neural interface • Quantum audio processing",
    price: 599.99,
    basePrice: 599.99,
    compareAtPrice: 749.99,
    image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80"
    ],
    category: "audio",
    tags: ["neural", "audio", "immersive", "AI", "bestseller"],
    specs: {
      "Neural Bandwidth": "12 Gbps",
      "Latency": "0.3ms",
      "Battery": "48hr continuous",
      "Interface": "Quantum Link",
      "Weight": "280g",
      "Connectivity": "Neural + Bluetooth 7.0"
    },
    inStock: true,
    inventoryStatus: 'inStock',
    inventoryCount: 47,
    trending: true,
    demandLevel: 0.85,
    rating: 4.8,
    reviewsCount: 1247,
    createdAt: "2025-01-15"
  },
  {
    id: "aether-002",
    slug: "holographic-display-matrix",
    name: "Holographic Display Matrix",
    description: "4K holographic projection system with gesture control",
    shortDescription: "Volumetric 4K holographic display with gesture control",
    longDescription: "Transform any space into an immersive holographic environment with the Display Matrix. This cutting-edge projection system creates stunning 4K volumetric images that float in mid-air, controllable through intuitive gesture recognition or neural interface. Ideal for presentations, entertainment, design work, and creating unforgettable experiences.",
    cyberDescription: "Volumetric display • Zero-latency interaction",
    price: 1299.99,
    basePrice: 1299.99,
    compareAtPrice: 1599.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80"
    ],
    category: "display",
    tags: ["holographic", "display", "4K", "gesture", "premium"],
    specs: {
      "Resolution": "4K Volumetric",
      "Projection Distance": "5m radius",
      "Refresh Rate": "240Hz",
      "Interface": "Neural + Gesture",
      "Color Depth": "16-bit HDR",
      "Power": "150W"
    },
    inStock: true,
    inventoryStatus: 'low',
    inventoryCount: 8,
    trending: true,
    demandLevel: 0.92,
    rating: 4.9,
    reviewsCount: 892,
    createdAt: "2025-02-01"
  },
  {
    id: "aether-003",
    slug: "quantum-storage-drive",
    name: "Quantum Storage Drive",
    description: "Infinite-capacity data storage with quantum entanglement",
    shortDescription: "Quantum entanglement storage with unlimited capacity",
    longDescription: "Store the impossible with the Quantum Storage Drive. Using breakthrough quantum entanglement technology, this device offers theoretically infinite storage capacity in a portable form factor. Your data is secured with quantum-grade encryption that is literally impossible to break with conventional computing. The future of data storage is here.",
    cyberDescription: "Quantum state memory • Infinite capacity",
    price: 899.99,
    basePrice: 899.99,
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800&q=80",
      "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?w=800&q=80",
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80"
    ],
    category: "storage",
    tags: ["quantum", "storage", "encryption", "data"],
    specs: {
      "Capacity": "Theoretically Infinite",
      "Read Speed": "50 PB/s",
      "Write Speed": "30 PB/s",
      "Encryption": "Quantum-grade",
      "Interface": "USB-Q / Thunderbolt 6",
      "Dimensions": "10cm x 6cm x 2cm"
    },
    inStock: true,
    inventoryStatus: 'inStock',
    inventoryCount: 156,
    trending: false,
    demandLevel: 0.45,
    rating: 4.6,
    reviewsCount: 543,
    createdAt: "2024-11-20"
  },
  {
    id: "aether-004",
    slug: "cyber-glove-interface",
    name: "Cyber Glove Interface",
    description: "Haptic feedback glove for VR and digital interaction",
    shortDescription: "Full-spectrum haptic glove with neural touch simulation",
    longDescription: "Feel the digital world with the Cyber Glove Interface. Featuring over 1000 individual haptic feedback points, this revolutionary input device lets you touch, grab, and manipulate virtual objects with unprecedented realism. The nanoweave carbon construction provides durability while remaining incredibly lightweight. Perfect for VR gaming, 3D design, surgical training, and beyond.",
    cyberDescription: "Full-spectrum haptics • Neural touch simulation",
    price: 349.99,
    basePrice: 349.99,
    compareAtPrice: 449.99,
    image: "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1614680376593-902f74cf0d41?w=800&q=80",
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
      "https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&q=80"
    ],
    category: "wearable",
    tags: ["haptic", "VR", "glove", "wearable", "gaming"],
    specs: {
      "Haptic Points": "1000+",
      "Force Feedback": "10N max",
      "Battery": "24hr",
      "Material": "Nanoweave Carbon",
      "Sizes": "S, M, L, XL",
      "Finger Tracking": "0.1mm precision"
    },
    inStock: true,
    inventoryStatus: 'inStock',
    inventoryCount: 89,
    trending: true,
    demandLevel: 0.78,
    rating: 4.7,
    reviewsCount: 2156,
    createdAt: "2025-01-08"
  },
  {
    id: "aether-005",
    slug: "plasma-power-core",
    name: "Plasma Power Core",
    description: "Portable fusion reactor for unlimited mobile power",
    shortDescription: "Miniature fusion reactor with 10-year runtime",
    longDescription: "Power anything, anywhere with the Plasma Power Core. This revolutionary portable fusion reactor harnesses controlled plasma to generate clean, unlimited energy. With a 10-year runtime and zero emissions, it's perfect for off-grid living, emergency backup, or powering your entire smart home. Military-grade containment ensures complete safety.",
    cyberDescription: "Miniature fusion • Zero emissions",
    price: 2499.99,
    basePrice: 2499.99,
    compareAtPrice: 2999.99,
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80",
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80"
    ],
    category: "power",
    tags: ["fusion", "power", "portable", "energy", "premium", "preorder"],
    specs: {
      "Output": "500kW",
      "Runtime": "10 years",
      "Recharge": "Solar compatible",
      "Safety": "Military-grade containment",
      "Weight": "15kg",
      "Dimensions": "30cm x 30cm x 30cm"
    },
    inStock: false,
    inventoryStatus: 'out',
    inventoryCount: 0,
    trending: true,
    demandLevel: 0.95,
    rating: 5.0,
    reviewsCount: 127,
    createdAt: "2025-02-10"
  },
  {
    id: "aether-006",
    slug: "neural-keyboard",
    name: "Neural Keyboard",
    description: "Thought-to-text input device with predictive AI",
    shortDescription: "Direct thought capture with 400 WPM typing speed",
    longDescription: "Type at the speed of thought with the Neural Keyboard. This revolutionary input device captures your intended keystrokes directly from neural signals, achieving typing speeds of up to 400 words per minute. The integrated AI learns your writing style and provides predictive suggestions, while the physical keys remain available for traditional input. Supports all known languages.",
    cyberDescription: "Direct thought capture • 400 WPM typing speed",
    price: 449.99,
    basePrice: 449.99,
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1595225476474-87563907a212?w=800&q=80",
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
      "https://images.unsplash.com/photo-1561112078-7d24e04c3407?w=800&q=80"
    ],
    category: "input",
    tags: ["neural", "keyboard", "AI", "productivity", "typing"],
    specs: {
      "Input Method": "Neural + Physical",
      "Latency": "0.1ms",
      "AI Engine": "GPT-Omega",
      "Languages": "All known",
      "Keys": "104 mechanical",
      "Battery": "Unlimited (neural powered)"
    },
    inStock: true,
    inventoryStatus: 'inStock',
    inventoryCount: 234,
    trending: false,
    demandLevel: 0.62,
    rating: 4.5,
    reviewsCount: 876,
    createdAt: "2024-10-15"
  },
  {
    id: "aether-007",
    slug: "stealth-drone-swarm",
    name: "Stealth Drone Swarm",
    description: "Personal security and surveillance drone network",
    shortDescription: "12-unit AI hivemind with quantum cloaking",
    longDescription: "Achieve unprecedented personal security with the Stealth Drone Swarm. This network of 12 AI-controlled drones works together as a unified hivemind, providing 360-degree surveillance and protection. Quantum cloaking technology makes them virtually invisible, while advanced threat detection algorithms ensure rapid response to any danger. Perfect for executives, celebrities, or anyone requiring next-level security.",
    cyberDescription: "AI hivemind • Quantum cloaking",
    price: 1899.99,
    basePrice: 1899.99,
    compareAtPrice: 2299.99,
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&q=80",
      "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=800&q=80",
      "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=800&q=80"
    ],
    category: "security",
    tags: ["drone", "security", "AI", "surveillance", "premium"],
    specs: {
      "Swarm Size": "12 units",
      "Range": "5km",
      "Stealth": "Active cloaking",
      "Battery": "72hr patrol",
      "Speed": "120km/h",
      "Sensors": "Thermal, Night Vision, Lidar"
    },
    inStock: true,
    inventoryStatus: 'low',
    inventoryCount: 12,
    trending: true,
    demandLevel: 0.88,
    rating: 4.9,
    reviewsCount: 342,
    createdAt: "2025-01-22"
  },
  {
    id: "aether-008",
    slug: "biometric-skin-patch",
    name: "Biometric Skin Patch",
    description: "Real-time health monitoring and enhancement system",
    shortDescription: "Cellular optimization with 50+ biometric sensors",
    longDescription: "Take control of your health with the Biometric Skin Patch. This medical-grade wearable monitors over 50 vital signs in real-time, from heart rate and blood oxygen to cellular health and neural activity. The integrated AI provides personalized health recommendations and early warning for potential issues. Simply apply to clean skin and sync with your devices for 30 days of continuous monitoring.",
    cyberDescription: "Cellular optimization • Real-time diagnostics",
    price: 199.99,
    basePrice: 199.99,
    compareAtPrice: 249.99,
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80",
      "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=800&q=80",
      "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=800&q=80"
    ],
    category: "health",
    tags: ["health", "biometric", "wearable", "medical", "monitoring"],
    specs: {
      "Sensors": "50+ biometrics",
      "Duration": "30 days",
      "Interface": "Neural link",
      "Certification": "Medical-grade",
      "Waterproof": "IP68",
      "Size": "5cm x 5cm"
    },
    inStock: true,
    inventoryStatus: 'inStock',
    inventoryCount: 512,
    trending: false,
    demandLevel: 0.55,
    rating: 4.4,
    reviewsCount: 1893,
    createdAt: "2024-09-01"
  },
  {
    id: "aether-009",
    slug: "quantum-mesh-router",
    name: "Quantum Mesh Router",
    description: "Unhackable quantum-encrypted home network system",
    shortDescription: "Quantum-encrypted mesh network with AI optimization",
    longDescription: "Secure your digital life with the Quantum Mesh Router. Using quantum key distribution, this mesh network system provides mathematically unbreakable encryption for all your connected devices. The AI-powered network optimization ensures maximum speed and coverage throughout your home, automatically adjusting to usage patterns and interference.",
    cyberDescription: "Quantum encryption • AI mesh optimization",
    price: 699.99,
    basePrice: 699.99,
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80",
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
      "https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=800&q=80"
    ],
    category: "security",
    tags: ["network", "security", "quantum", "router", "smart home"],
    specs: {
      "Speed": "100 Gbps",
      "Coverage": "500m²",
      "Encryption": "Quantum Key Distribution",
      "Nodes": "3 included",
      "Ports": "8x 10GbE",
      "AI Features": "Traffic optimization, Threat detection"
    },
    inStock: true,
    inventoryStatus: 'inStock',
    inventoryCount: 67,
    trending: false,
    demandLevel: 0.72,
    rating: 4.7,
    reviewsCount: 654,
    createdAt: "2024-12-05"
  },
  {
    id: "aether-010",
    slug: "holo-lens-pro",
    name: "HoloLens Pro",
    description: "Professional-grade mixed reality glasses",
    shortDescription: "8K mixed reality with spatial computing",
    longDescription: "See the world differently with HoloLens Pro. These professional-grade mixed reality glasses overlay digital content onto your physical environment with stunning 8K clarity. Spatial computing capabilities let you place virtual objects that persist in real-world locations, perfect for architecture, design, training, and next-generation gaming experiences.",
    cyberDescription: "8K mixed reality • Spatial computing",
    price: 1599.99,
    basePrice: 1599.99,
    compareAtPrice: 1899.99,
    image: "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=800&q=80",
      "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800&q=80",
      "https://images.unsplash.com/photo-1535223289827-42f1e9919769?w=800&q=80"
    ],
    category: "wearable",
    tags: ["AR", "VR", "glasses", "mixed reality", "professional", "new"],
    specs: {
      "Display": "8K per eye",
      "FOV": "180 degrees",
      "Tracking": "6DoF inside-out",
      "Battery": "8 hours",
      "Weight": "320g",
      "Audio": "Spatial 3D sound"
    },
    inStock: true,
    inventoryStatus: 'inStock',
    inventoryCount: 34,
    trending: true,
    demandLevel: 0.89,
    rating: 4.8,
    reviewsCount: 421,
    createdAt: "2025-02-01"
  },
  {
    id: "aether-011",
    slug: "nano-repair-gel",
    name: "Nano Repair Gel",
    description: "Self-healing nanobots for device repair",
    shortDescription: "Nanobot gel that repairs scratches and cracks",
    longDescription: "Restore your devices to factory condition with Nano Repair Gel. This revolutionary formula contains billions of self-organizing nanobots that can repair scratches, cracks, and minor damage on most surfaces. Simply apply to the damaged area and watch as the nanobots work their magic, filling gaps and restoring the original finish within hours.",
    cyberDescription: "Self-organizing nanobots • Molecular repair",
    price: 79.99,
    basePrice: 79.99,
    image: "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1585435557343-3b092031a831?w=800&q=80",
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=800&q=80",
      "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&q=80"
    ],
    category: "health",
    tags: ["nanotech", "repair", "maintenance", "affordable"],
    specs: {
      "Coverage": "100cm²",
      "Cure Time": "2-4 hours",
      "Materials": "Glass, Metal, Plastic, Carbon",
      "Applications": "3-5 uses",
      "Shelf Life": "2 years",
      "Temperature Range": "-20°C to 60°C"
    },
    inStock: true,
    inventoryStatus: 'inStock',
    inventoryCount: 892,
    trending: false,
    demandLevel: 0.48,
    rating: 4.2,
    reviewsCount: 2341,
    createdAt: "2024-08-15"
  },
  {
    id: "aether-012",
    slug: "mind-palace-vr",
    name: "Mind Palace VR",
    description: "Memory enhancement through virtual reality",
    shortDescription: "VR memory palace for enhanced learning",
    longDescription: "Unlock your mind's full potential with Mind Palace VR. This innovative learning system uses proven memory palace techniques enhanced by virtual reality to help you remember anything. Create vivid, interactive memory spaces that make recall effortless. Used by world memory champions, students, and professionals alike.",
    cyberDescription: "Cognitive enhancement • Neural learning",
    price: 899.99,
    basePrice: 899.99,
    compareAtPrice: 1099.99,
    image: "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800&q=80",
    images: [
      "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800&q=80",
      "https://images.unsplash.com/photo-1478416272538-5f7e51dc5400?w=800&q=80",
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&q=80"
    ],
    category: "wearable",
    tags: ["VR", "learning", "memory", "education", "cognitive"],
    specs: {
      "Display": "4K per eye",
      "Tracking": "Eye + Hand",
      "Memory Spaces": "Unlimited",
      "AI Tutor": "Included",
      "Battery": "6 hours",
      "Languages": "40+"
    },
    inStock: true,
    inventoryStatus: 'inStock',
    inventoryCount: 78,
    trending: false,
    demandLevel: 0.65,
    rating: 4.6,
    reviewsCount: 567,
    createdAt: "2024-11-10"
  }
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

// Get product by ID
export function getProductById(id: string): Product | undefined {
  return mockProducts.find((p) => p.id === id);
}

// Get product by slug
export function getProductBySlug(slug: string): Product | undefined {
  return mockProducts.find((p) => p.slug === slug);
}

// Get products by category
export function getProductsByCategory(category: string): Product[] {
  if (category === "all") return mockProducts;
  return mockProducts.filter((p) => p.category === category);
}

// Get trending products
export function getTrendingProducts(): Product[] {
  return mockProducts.filter((p) => p.trending);
}

// Get new arrivals (last 30 days)
export function getNewArrivals(): Product[] {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
  return mockProducts.filter((p) => new Date(p.createdAt) >= thirtyDaysAgo);
}

// Get products by tag
export function getProductsByTag(tag: string): Product[] {
  return mockProducts.filter((p) => p.tags.includes(tag.toLowerCase()));
}

// Get related products
export function getRelatedProducts(productId: string, limit = 4): Product[] {
  const product = getProductById(productId);
  if (!product) return [];

  // First try same category
  const sameCategory = mockProducts
    .filter((p) => p.id !== productId && p.category === product.category)
    .slice(0, limit);

  if (sameCategory.length >= limit) return sameCategory;

  // Then try products with matching tags
  const withMatchingTags = mockProducts
    .filter((p) =>
      p.id !== productId &&
      p.category !== product.category &&
      p.tags.some(tag => product.tags.includes(tag))
    )
    .slice(0, limit - sameCategory.length);

  const combined = [...sameCategory, ...withMatchingTags];

  if (combined.length >= limit) return combined.slice(0, limit);

  // Fill with other products if needed
  const additional = mockProducts
    .filter((p) => p.id !== productId && !combined.find(c => c.id === p.id))
    .slice(0, limit - combined.length);

  return [...combined, ...additional];
}

// Get category by ID
export function getCategoryById(categoryId: string) {
  return categories.find(c => c.id === categoryId);
}

// Search products
export function searchProductsByQuery(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return mockProducts.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery) ||
    p.tags.some(tag => tag.toLowerCase().includes(lowerQuery))
  );
}

// Get all unique tags
export function getAllTags(): string[] {
  const tags = new Set<string>();
  mockProducts.forEach(p => p.tags.forEach(t => tags.add(t)));
  return Array.from(tags).sort();
}

// Get products in stock
export function getInStockProducts(): Product[] {
  return mockProducts.filter(p => p.inStock);
}

// Get low stock products
export function getLowStockProducts(): Product[] {
  return mockProducts.filter(p => p.inventoryStatus === 'low');
}

// Get out of stock products
export function getOutOfStockProducts(): Product[] {
  return mockProducts.filter(p => !p.inStock);
}
