import { InfoPageLayout } from "../../components/layout/InfoPageLayout";
import { Card, CardContent } from "../../components/ui/Card";

export default function ReturnsPage() {
  return (
    <InfoPageLayout
      title="Returns & Refunds"
      subtitle="Hassle-free returns with our 30-day satisfaction guarantee."
    >
      <div className="space-y-8">
        {/* Return Policy Overview */}
        <section>
          <Card glassEffect glow>
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-2xl flex items-center justify-center">
                  <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">30-Day Return Policy</h2>
                  <p className="text-zinc-400">Full refund, no questions asked</p>
                </div>
              </div>
              <p className="text-zinc-300 leading-relaxed">
                We want you to be completely satisfied with your purchase. If for any reason you're not happy with your Aether product, you can return it within 30 days of delivery for a full refund. Items must be in their original condition with all accessories and packaging included.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* How to Return */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">How to Return an Item</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card glassEffect>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-cyan-500/20 rounded-full flex items-center justify-center text-2xl font-bold text-cyan-400">1</div>
                <h3 className="font-bold text-white mb-2">Initiate Return</h3>
                <p className="text-sm text-zinc-400">Log into your account and go to Order History. Click "Return Item" on the order you wish to return.</p>
              </CardContent>
            </Card>
            <Card glassEffect>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-purple-500/20 rounded-full flex items-center justify-center text-2xl font-bold text-purple-400">2</div>
                <h3 className="font-bold text-white mb-2">Print Label</h3>
                <p className="text-sm text-zinc-400">We'll email you a prepaid return label. Print it and attach it to your package securely.</p>
              </CardContent>
            </Card>
            <Card glassEffect>
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 mx-auto mb-4 bg-pink-500/20 rounded-full flex items-center justify-center text-2xl font-bold text-pink-400">3</div>
                <h3 className="font-bold text-white mb-2">Ship & Refund</h3>
                <p className="text-sm text-zinc-400">Drop off your package at any carrier location. Refund processed within 3-5 days of receipt.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Return Conditions */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Return Conditions</h2>
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 space-y-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-green-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <p className="text-white font-medium">Eligible for Return</p>
                <p className="text-sm text-zinc-400">Unopened products in original packaging, defective items, items not as described</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-green-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <p className="text-white font-medium">Opened Products</p>
                <p className="text-sm text-zinc-400">Opened items may be returned within 30 days if in like-new condition with all accessories</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-red-400 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              <div>
                <p className="text-white font-medium">Non-Returnable</p>
                <p className="text-sm text-zinc-400">Items with applied nano-repairs, personalized neural calibrations, or consumed biometric patches</p>
              </div>
            </div>
          </div>
        </section>

        {/* Refund Timeline */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Refund Timeline</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
              <div className="w-24 text-center">
                <div className="text-2xl font-bold text-cyan-400">1-3</div>
                <div className="text-xs text-zinc-500">DAYS</div>
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">Package in Transit</p>
                <p className="text-sm text-zinc-400">Your return is on its way to our processing center</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
              <div className="w-24 text-center">
                <div className="text-2xl font-bold text-purple-400">1-2</div>
                <div className="text-xs text-zinc-500">DAYS</div>
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">Inspection & Processing</p>
                <p className="text-sm text-zinc-400">We verify the item condition and process your refund</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-zinc-900/50 border border-zinc-800 rounded-xl">
              <div className="w-24 text-center">
                <div className="text-2xl font-bold text-green-400">3-5</div>
                <div className="text-xs text-zinc-500">DAYS</div>
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">Refund Issued</p>
                <p className="text-sm text-zinc-400">Funds returned to your original payment method</p>
              </div>
            </div>
          </div>
        </section>

        {/* Exchange Option */}
        <section>
          <Card glassEffect>
            <CardContent className="p-6">
              <h2 className="text-xl font-bold text-white mb-4">Prefer an Exchange?</h2>
              <p className="text-zinc-400 mb-4">
                If you'd like to exchange your item for a different product or size, we offer free exchanges with priority shipping. Simply select "Exchange" when initiating your return and choose your new item.
              </p>
              <a href="/contact" className="text-cyan-400 hover:text-cyan-300 transition-colors font-medium">
                Contact us for exchange assistance →
              </a>
            </CardContent>
          </Card>
        </section>
      </div>
    </InfoPageLayout>
  );
}
