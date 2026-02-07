import { useState } from "react";
import { InfoPageLayout } from "../../components/layout/InfoPageLayout";
import { Card, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Input } from "../../components/ui/Input";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setSubmitted(true);
    }, 500);
  };

  return (
    <InfoPageLayout
      title="Contact Us"
      subtitle="We're here to help. Reach out through any of the channels below."
    >
      <div className="space-y-8">
        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-6">
          <Card glassEffect hover>
            <CardContent className="p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 bg-cyan-500/20 rounded-2xl flex items-center justify-center">
                <svg className="w-7 h-7 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-bold text-white mb-2">Email</h3>
              <p className="text-cyan-400 mb-1">support@aether.commerce</p>
              <p className="text-sm text-zinc-500">Response within 24 hours</p>
            </CardContent>
          </Card>

          <Card glassEffect hover>
            <CardContent className="p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 bg-purple-500/20 rounded-2xl flex items-center justify-center">
                <svg className="w-7 h-7 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="font-bold text-white mb-2">Live Chat</h3>
              <p className="text-purple-400 mb-1">Available 24/7</p>
              <p className="text-sm text-zinc-500">AI-powered instant support</p>
            </CardContent>
          </Card>

          <Card glassEffect hover>
            <CardContent className="p-6 text-center">
              <div className="w-14 h-14 mx-auto mb-4 bg-pink-500/20 rounded-2xl flex items-center justify-center">
                <svg className="w-7 h-7 text-pink-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="font-bold text-white mb-2">Phone</h3>
              <p className="text-pink-400 mb-1">1-800-AETHER</p>
              <p className="text-sm text-zinc-500">Mon-Fri, 9AM-6PM EST</p>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form */}
        <Card glassEffect>
          <CardContent className="p-8">
            <h2 className="text-2xl font-bold text-white mb-6">Send us a Message</h2>

            {submitted ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 mx-auto mb-6 bg-green-500/20 rounded-full flex items-center justify-center">
                  <svg className="w-10 h-10 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-zinc-400 mb-6">We've received your message and will respond within 24 hours.</p>
                <Button variant="ghost" onClick={() => setSubmitted(false)}>
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    required
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <Input
                  label="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="How can we help?"
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us more about your inquiry..."
                    rows={5}
                    required
                    className="w-full px-4 py-3 bg-black/40 border border-zinc-700 rounded-xl text-white placeholder:text-zinc-600 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none"
                  />
                </div>
                <Button type="submit" variant="neon" size="lg">
                  Send Message
                  <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Office Locations */}
        <section>
          <h2 className="text-2xl font-bold text-white mb-6">Global Offices</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card glassEffect>
              <CardContent className="p-6">
                <h3 className="font-bold text-white mb-2">Headquarters</h3>
                <p className="text-zinc-400">
                  1 Quantum Plaza<br />
                  Neo San Francisco, CA 94105<br />
                  United States
                </p>
              </CardContent>
            </Card>
            <Card glassEffect>
              <CardContent className="p-6">
                <h3 className="font-bold text-white mb-2">Asia Pacific</h3>
                <p className="text-zinc-400">
                  88 Neural Tower<br />
                  Shibuya, Tokyo 150-0002<br />
                  Japan
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </div>
    </InfoPageLayout>
  );
}
