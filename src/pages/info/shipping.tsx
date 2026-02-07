import { InfoPageLayout } from "../../components/layout/InfoPageLayout";
import { Card, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";

const shippingOptions = [
  {
    name: "Quantum Express",
    time: "Same Day",
    price: "$29.99",
    description: "Instantaneous quantum teleportation for select metropolitan areas",
    badge: "FASTEST",
    badgeVariant: "neon" as const
  },
  {
    name: "Priority Neural",
    time: "1-2 Days",
    price: "$14.99",
    description: "AI-optimized routing with real-time tracking",
    badge: "POPULAR",
    badgeVariant: "success" as const
  },
  {
    name: "Standard Delivery",
    time: "3-5 Days",
    price: "$7.99",
    description: "Reliable ground shipping with signature confirmation",
    badge: null,
    badgeVariant: null
  },
  {
    name: "Economy",
    time: "5-7 Days",
    price: "FREE",
    description: "Free shipping on orders over $99",
    badge: "FREE",
    badgeVariant: "success" as const
  }
];

export default function ShippingPage() {
  return (
    <InfoPageLayout
      title="Shipping Information"
      subtitle="Fast, reliable delivery powered by quantum logistics technology."
    >
      <div className="space-y-8">
        {/* Shipping Options */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Shipping Options</h2>
          <div className="grid gap-4">
            {shippingOptions.map((option) => (
              <Card key={option.name} glassEffect hover>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-bold text-white">{option.name}</h3>
                        {option.badge && (
                          <Badge variant={option.badgeVariant!} size="sm">{option.badge}</Badge>
                        )}
                      </div>
                      <p className="text-zinc-400 mb-2">{option.description}</p>
                      <p className="text-sm text-cyan-400">Estimated delivery: {option.time}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-white">{option.price}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Shipping Zones */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Shipping Zones</h2>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="border-b border-zinc-800">
                  <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Region</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Standard</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Express</th>
                  <th className="px-6 py-4 text-left text-sm font-medium text-zinc-400">Quantum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                <tr>
                  <td className="px-6 py-4 text-white">North America</td>
                  <td className="px-6 py-4 text-zinc-400">3-5 days</td>
                  <td className="px-6 py-4 text-zinc-400">1-2 days</td>
                  <td className="px-6 py-4 text-cyan-400">Same day</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-white">Europe</td>
                  <td className="px-6 py-4 text-zinc-400">5-7 days</td>
                  <td className="px-6 py-4 text-zinc-400">2-3 days</td>
                  <td className="px-6 py-4 text-cyan-400">Next day</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-white">Asia Pacific</td>
                  <td className="px-6 py-4 text-zinc-400">7-10 days</td>
                  <td className="px-6 py-4 text-zinc-400">3-5 days</td>
                  <td className="px-6 py-4 text-cyan-400">1-2 days</td>
                </tr>
                <tr>
                  <td className="px-6 py-4 text-white">Rest of World</td>
                  <td className="px-6 py-4 text-zinc-400">10-14 days</td>
                  <td className="px-6 py-4 text-zinc-400">5-7 days</td>
                  <td className="px-6 py-4 text-zinc-400">Contact us</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Important Info */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Important Information</h2>
          <div className="space-y-4 text-zinc-400">
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p><strong className="text-white">Order Processing:</strong> Orders placed before 2 PM local time are processed the same day. Orders after 2 PM are processed the next business day.</p>
            </div>
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p><strong className="text-white">Signature Required:</strong> All orders over $500 require signature confirmation for security purposes.</p>
            </div>
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p><strong className="text-white">Insurance:</strong> All shipments are fully insured. In the rare event of loss or damage, we'll replace your order at no additional cost.</p>
            </div>
            <div className="flex gap-3">
              <svg className="w-6 h-6 text-cyan-400 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p><strong className="text-white">Tracking:</strong> Real-time quantum tracking is available for all shipments. You'll receive updates via email and can check status in your account.</p>
            </div>
          </div>
        </section>
      </div>
    </InfoPageLayout>
  );
}
