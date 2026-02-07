import { useState } from "react";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";
import { Card, CardContent } from "../../components/ui/Card";

const faqs = [
  {
    category: "Orders",
    questions: [
      {
        q: "How do I track my order?",
        a: "Once your order ships, you'll receive a tracking number via email. You can also view your order status in the Dashboard under 'Orders'. Real-time quantum tracking updates are available for all shipments."
      },
      {
        q: "Can I modify my order after placing it?",
        a: "Orders can be modified within 15 minutes of placement. After that, our quantum fulfillment system begins processing and changes cannot be made. Contact support immediately if you need assistance."
      },
      {
        q: "What payment methods do you accept?",
        a: "We accept all major credit cards, digital wallets (Apple Pay, Google Pay), cryptocurrency (BTC, ETH, AETHER), and neural payment systems. All transactions are secured with quantum encryption."
      }
    ]
  },
  {
    category: "Products",
    questions: [
      {
        q: "Are all products genuine Aether technology?",
        a: "Yes, all products sold on Aether Commerce Engine are authentic, manufactured in our quantum foundries with full certification. Each item includes a blockchain-verified authenticity certificate."
      },
      {
        q: "What warranty do products come with?",
        a: "All products include a 2-year quantum warranty covering manufacturing defects. Extended warranties up to 5 years are available at checkout. Neural devices include lifetime software updates."
      },
      {
        q: "How do I set up neural interface products?",
        a: "Neural products come with comprehensive setup guides. Our AI assistant can walk you through calibration, or you can visit an Aether Experience Center for professional calibration (included free with purchase)."
      }
    ]
  },
  {
    category: "Account",
    questions: [
      {
        q: "How do I create an account?",
        a: "Click 'Sign Up' in the navigation bar. You can register with email, social accounts, or neural ID. Account creation is instant and includes a 10% welcome discount on your first order."
      },
      {
        q: "Is my data secure?",
        a: "Absolutely. We use quantum-grade encryption for all data storage and transmission. Your neural patterns and biometric data are processed locally on your devices and never stored on our servers."
      },
      {
        q: "Can I delete my account?",
        a: "Yes, you can request account deletion at any time through Settings or by contacting support. All personal data is permanently erased within 24 hours using quantum data shredding protocols."
      }
    ]
  }
];

export default function HelpCenterPage() {
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = (id: string) => {
    setOpenItems(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <InfoPageLayout
      title="Help Center"
      subtitle="Find answers to common questions and get support for your Aether products."
    >
      <div className="space-y-8">
        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card glassEffect hover>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="font-bold text-white mb-2">Live Chat</h3>
              <p className="text-sm text-zinc-400">Chat with our AI support instantly</p>
            </CardContent>
          </Card>

          <Card glassEffect hover>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-purple-500/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-white mb-2">Email Support</h3>
              <p className="text-sm text-zinc-400">support@aether.commerce</p>
            </CardContent>
          </Card>

          <Card glassEffect hover>
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-pink-500/20 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-bold text-white mb-2">Documentation</h3>
              <p className="text-sm text-zinc-400">Product guides & manuals</p>
            </CardContent>
          </Card>
        </div>

        {/* FAQs */}
        <div className="space-y-8">
          {faqs.map((category) => (
            <div key={category.category}>
              <h2 className="text-2xl font-bold text-white mb-4">{category.category}</h2>
              <div className="space-y-3">
                {category.questions.map((item, idx) => {
                  const id = `${category.category}-${idx}`;
                  const isOpen = openItems.has(id);
                  return (
                    <div
                      key={id}
                      className="bg-zinc-900/50 border border-zinc-800 rounded-xl overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(id)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-zinc-800/50 transition-colors"
                      >
                        <span className="font-medium text-white">{item.q}</span>
                        <svg
                          className={`w-5 h-5 text-cyan-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-zinc-400">{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <Card glassEffect glow>
          <CardContent className="p-8 text-center">
            <h2 className="text-2xl font-bold text-white mb-2">Still need help?</h2>
            <p className="text-zinc-400 mb-6">Our support team is available 24/7 to assist you.</p>
            <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-bold text-white hover:opacity-90 transition-opacity">
              Contact Support
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </CardContent>
        </Card>
      </div>
    </InfoPageLayout>
  );
}
