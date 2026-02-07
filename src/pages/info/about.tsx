import { InfoPageLayout } from "../../components/layout/InfoPageLayout";
import { Card, CardContent } from "../../components/ui/Card";

const stats = [
  { label: "Products Shipped", value: "2M+" },
  { label: "Countries Served", value: "120+" },
  { label: "Customer Satisfaction", value: "99.2%" },
  { label: "Team Members", value: "5,000+" }
];

const timeline = [
  { year: "2020", title: "Founded", description: "Aether Commerce Engine launched with a vision to revolutionize digital retail." },
  { year: "2021", title: "Neural Integration", description: "First to market with neural interface product line." },
  { year: "2022", title: "Global Expansion", description: "Expanded operations to 50+ countries with quantum logistics." },
  { year: "2023", title: "Quantum Commerce", description: "Pioneered quantum-encrypted transactions and instant checkout." },
  { year: "2024", title: "AI Revolution", description: "Launched AI-powered dynamic pricing and personalization." },
  { year: "2025", title: "The Future", description: "Continuing to push the boundaries of what's possible in commerce." }
];

export default function AboutPage() {
  return (
    <InfoPageLayout
      title="About Aether"
      subtitle="Pioneering the future of commerce through technology and innovation."
    >
      <div className="space-y-12">
        {/* Mission */}
        <section>
          <Card glassEffect glow>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-xl text-zinc-300 leading-relaxed">
                At Aether, we believe commerce should be as seamless as thought itself. We're building the infrastructure for a future where the barriers between desire and fulfillment dissolve completely—where every transaction is instant, secure, and perfectly personalized.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Stats */}
        <section>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <Card key={stat.label} glassEffect>
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 text-transparent bg-clip-text mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-zinc-400">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Story */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Our Story</h2>
          <div className="space-y-4 text-zinc-300 leading-relaxed">
            <p>
              Aether was born from a simple observation: despite all our technological advances, buying things online still felt like a chore. Slow checkouts, confusing interfaces, security concerns—the friction was everywhere.
            </p>
            <p>
              Our founders, a team of quantum physicists, AI researchers, and commerce veterans, set out to reimagine the entire experience from first principles. What if checkout took less than a second? What if every product recommendation was exactly what you needed? What if security was mathematically guaranteed?
            </p>
            <p>
              Today, Aether Commerce Engine powers millions of transactions daily, serving customers across 120 countries. Our proprietary quantum infrastructure ensures sub-second checkouts, while our AI learns from every interaction to create the most personalized shopping experience in the world.
            </p>
          </div>
        </section>

        {/* Timeline */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Our Journey</h2>
          <div className="space-y-6">
            {timeline.map((event, index) => (
              <div key={event.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
                    {event.year.slice(2)}
                  </div>
                  {index < timeline.length - 1 && (
                    <div className="w-px h-full bg-gradient-to-b from-purple-500/50 to-transparent mt-4" />
                  )}
                </div>
                <div className="flex-1 pb-8">
                  <div className="text-cyan-400 text-sm font-mono mb-1">{event.year}</div>
                  <h3 className="text-lg font-bold text-white mb-2">{event.title}</h3>
                  <p className="text-zinc-400">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Card glassEffect>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-bold text-white mb-2">Speed</h3>
                <p className="text-sm text-zinc-400">Every millisecond matters. We obsess over performance to deliver instant experiences.</p>
              </CardContent>
            </Card>
            <Card glassEffect>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <h3 className="font-bold text-white mb-2">Security</h3>
                <p className="text-sm text-zinc-400">Quantum encryption and zero-trust architecture protect every transaction.</p>
              </CardContent>
            </Card>
            <Card glassEffect>
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-pink-500/20 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-white mb-2">Customer Love</h3>
                <p className="text-sm text-zinc-400">Every decision starts with the customer. Their success is our success.</p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </InfoPageLayout>
  );
}
