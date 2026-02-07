import { InfoPageLayout } from "../../components/layout/InfoPageLayout";
import { Card, CardContent } from "../../components/ui/Card";

export default function TermsPage() {
  return (
    <InfoPageLayout
      title="Terms of Service"
      subtitle="Please read these terms carefully before using our services."
    >
      <div className="space-y-8">
        <Card glassEffect>
          <CardContent className="p-6">
            <p className="text-zinc-400 text-sm">
              Last updated: February 1, 2025 | Effective: February 1, 2025
            </p>
          </CardContent>
        </Card>

        <div className="prose prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
            <p className="text-zinc-300 leading-relaxed">
              By accessing or using Aether Commerce Engine ("Aether," "we," "us," or "our") website, mobile applications, or any of our services (collectively, the "Services"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, please do not use our Services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">2. Eligibility</h2>
            <p className="text-zinc-300 leading-relaxed">
              You must be at least 16 years old to use our Services. By using our Services, you represent and warrant that you meet this age requirement and have the legal capacity to enter into these Terms. Some products, particularly neural interface devices, may have additional age or certification requirements.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">3. Account Registration</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              To access certain features, you may need to create an account. You agree to:
            </p>
            <ul className="list-disc list-inside text-zinc-300 space-y-2">
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Promptly update your information if it changes</li>
              <li>Accept responsibility for all activities under your account</li>
              <li>Notify us immediately of any unauthorized access</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">4. Products and Pricing</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              All products are subject to availability. We reserve the right to:
            </p>
            <ul className="list-disc list-inside text-zinc-300 space-y-2">
              <li>Limit quantities available for purchase</li>
              <li>Modify or discontinue products without notice</li>
              <li>Refuse or cancel orders at our discretion</li>
              <li>Correct pricing errors (if an error is discovered after order placement, we will contact you)</li>
            </ul>
            <p className="text-zinc-300 leading-relaxed mt-4">
              Our dynamic pricing system adjusts prices in real-time based on demand, time of day, and other factors. The price displayed at checkout is the final price for your order.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">5. Orders and Payment</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              By placing an order, you agree to pay the total amount including taxes and shipping. Payment is processed at the time of purchase using quantum-encrypted transaction protocols. We accept major credit cards, digital wallets, and select cryptocurrencies.
            </p>
            <p className="text-zinc-300 leading-relaxed">
              Order confirmation does not guarantee fulfillment. We reserve the right to verify payment and shipping information before processing orders.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">6. Shipping and Delivery</h2>
            <p className="text-zinc-300 leading-relaxed">
              Shipping times are estimates and not guaranteed. Risk of loss transfers to you upon delivery to the carrier. For quantum express shipments, the risk transfers upon successful quantum state collapse at the destination coordinates.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">7. Returns and Refunds</h2>
            <p className="text-zinc-300 leading-relaxed">
              Please refer to our <a href="/returns" className="text-cyan-400 hover:underline">Returns Policy</a> for detailed information about returns, exchanges, and refunds. Generally, unopened items may be returned within 30 days for a full refund.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">8. Intellectual Property</h2>
            <p className="text-zinc-300 leading-relaxed">
              All content on our Services, including text, graphics, logos, images, software, and the overall design, is owned by Aether or our licensors and is protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">9. User Conduct</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              You agree not to:
            </p>
            <ul className="list-disc list-inside text-zinc-300 space-y-2">
              <li>Use our Services for any unlawful purpose</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with or disrupt our Services</li>
              <li>Use automated systems to access our Services without permission</li>
              <li>Transmit malicious code or harmful content</li>
              <li>Impersonate any person or entity</li>
              <li>Engage in fraudulent activity</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">10. Neural Interface Products</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              Additional terms apply to neural interface products:
            </p>
            <ul className="list-disc list-inside text-zinc-300 space-y-2">
              <li>You acknowledge that neural interfaces interact with your nervous system</li>
              <li>Professional calibration is recommended before first use</li>
              <li>You agree to follow all safety guidelines and instructions</li>
              <li>Neural products are not medical devices unless specifically labeled</li>
              <li>Consult a healthcare provider if you have neurological conditions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">11. Disclaimer of Warranties</h2>
            <p className="text-zinc-300 leading-relaxed">
              OUR SERVICES AND PRODUCTS ARE PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. WE DISCLAIM ALL WARRANTIES, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT OUR SERVICES WILL BE UNINTERRUPTED OR ERROR-FREE.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">12. Limitation of Liability</h2>
            <p className="text-zinc-300 leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, AETHER SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR USE. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID FOR THE PRODUCT OR SERVICE AT ISSUE.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">13. Indemnification</h2>
            <p className="text-zinc-300 leading-relaxed">
              You agree to indemnify and hold harmless Aether, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of our Services or violation of these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">14. Governing Law</h2>
            <p className="text-zinc-300 leading-relaxed">
              These Terms are governed by the laws of the State of California, without regard to conflict of law principles. Any disputes shall be resolved in the courts of San Francisco, California.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">15. Changes to Terms</h2>
            <p className="text-zinc-300 leading-relaxed">
              We may update these Terms at any time. We will notify you of material changes via email or notice on our Services. Continued use after changes constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">16. Contact</h2>
            <p className="text-zinc-300 leading-relaxed">
              For questions about these Terms:
            </p>
            <div className="mt-4 text-zinc-300">
              <p>Email: legal@aether.commerce</p>
              <p>Address: 1 Quantum Plaza, Neo San Francisco, CA 94105</p>
            </div>
          </section>
        </div>
      </div>
    </InfoPageLayout>
  );
}
