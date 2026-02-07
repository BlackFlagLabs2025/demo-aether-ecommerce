import React, { useState } from "react";
import { mockProducts, Product } from "../../lib/mockProducts";
import { formatPrice } from "../../lib/pricingLogic";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";
import { Input } from "../ui/Input";
import { Modal } from "../ui/Modal";

export function ProductManager() {
  const [products] = useState<Product[]>(mockProducts);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleEdit = (product: Product) => {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Product Inventory</h3>
          <p className="text-sm text-zinc-400 mt-1">
            {products.length} total products
          </p>
        </div>
        <Button variant="neon">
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
              d="M12 4v16m8-8H4"
            />
          </svg>
          Add Product
        </Button>
      </div>

      <div className="grid gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-zinc-900/90 border border-zinc-800 rounded-xl p-6 hover:border-cyan-500/30 transition-all"
          >
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 bg-black rounded-lg overflow-hidden flex-shrink-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-lg font-bold text-white truncate">
                    {product.name}
                  </h4>
                  {product.trending && (
                    <Badge variant="neon" size="sm">
                      TRENDING
                    </Badge>
                  )}
                  {product.inStock ? (
                    <Badge variant="success" size="sm">
                      IN STOCK
                    </Badge>
                  ) : (
                    <Badge variant="danger" size="sm">
                      OUT OF STOCK
                    </Badge>
                  )}
                </div>

                <p className="text-sm text-cyan-400 font-mono mb-2">
                  {product.cyberDescription}
                </p>

                <div className="flex items-center gap-6 text-sm text-zinc-400">
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-500">ID:</span>
                    <span className="font-mono">{product.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-500">Category:</span>
                    <span className="capitalize">{product.category}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-zinc-500">Demand:</span>
                    <div className="w-24 h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
                        style={{ width: `${product.demandLevel * 100}%` }}
                      />
                    </div>
                    <span>{Math.round(product.demandLevel * 100)}%</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-end gap-3">
                <div className="text-2xl font-bold text-cyan-400">
                  {formatPrice(product.price)}
                </div>
                <Button variant="primary" size="sm" onClick={() => handleEdit(product)}>
                  Edit
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Product"
        size="lg"
      >
        {selectedProduct && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Product Name"
                defaultValue={selectedProduct.name}
                placeholder="Enter product name"
              />
              <Input
                label="Price"
                type="number"
                defaultValue={selectedProduct.price}
                placeholder="0.00"
              />
            </div>

            <Input
              label="Description"
              defaultValue={selectedProduct.description}
              placeholder="Enter product description"
            />

            <Input
              label="Cyber Description"
              defaultValue={selectedProduct.cyberDescription}
              placeholder="Enter cyber description"
            />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-cyan-400 mb-2">
                  Category
                </label>
                <select
                  defaultValue={selectedProduct.category}
                  className="w-full px-4 py-2 bg-black/40 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="audio">Audio</option>
                  <option value="display">Display</option>
                  <option value="storage">Storage</option>
                  <option value="wearable">Wearable</option>
                  <option value="power">Power</option>
                  <option value="input">Input</option>
                  <option value="security">Security</option>
                  <option value="health">Health</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-cyan-400 mb-2">
                  Stock Status
                </label>
                <select
                  defaultValue={selectedProduct.inStock ? "in-stock" : "out-of-stock"}
                  className="w-full px-4 py-2 bg-black/40 border border-cyan-500/30 rounded-lg text-white focus:outline-none focus:border-cyan-400"
                >
                  <option value="in-stock">In Stock</option>
                  <option value="out-of-stock">Out of Stock</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="neon" className="flex-1">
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
                Save Changes
              </Button>
              <Button
                variant="ghost"
                onClick={() => setIsEditModalOpen(false)}
              >
                Cancel
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
