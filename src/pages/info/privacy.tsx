import { InfoPageLayout } from "../../components/layout/InfoPageLayout";
import { Card, CardContent } from "../../components/ui/Card";

export default function PrivacyPage() {
  return (
    <InfoPageLayout
      title="Privacy Policy"
      subtitle="Your privacy is fundamental to everything we do. Here's how we protect it."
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
            <h2 className="text-2xl font-bold text-white mb-4">Overview</h2>
            <p className="text-zinc-300 leading-relaxed">
              At Aether Commerce Engine ("Aether," "we," "us," or "our"), we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website, mobile applications, and services (collectively, the "Services").
            </p>
            <p className="text-zinc-300 leading-relaxed mt-4">
              We utilize quantum-grade encryption and zero-knowledge protocols to ensure your data remains secure and private. By using our Services, you agree to the collection and use of information in accordance with this policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>

            <h3 className="text-lg font-bold text-cyan-400 mb-3">Personal Information</h3>
            <ul className="list-disc list-inside text-zinc-300 space-y-2 mb-4">
              <li>Name, email address, and contact information</li>
              <li>Billing and shipping addresses</li>
              <li>Payment information (processed securely, never stored)</li>
              <li>Account credentials (encrypted with quantum-safe algorithms)</li>
            </ul>

            <h3 className="text-lg font-bold text-cyan-400 mb-3">Neural Interface Data</h3>
            <p className="text-zinc-300 mb-4">
              For users of our neural interface products, we may collect calibration data to improve your experience. This data is processed locally on your device and only anonymized metrics are transmitted to our servers—never raw neural patterns.
            </p>

            <h3 className="text-lg font-bold text-cyan-400 mb-3">Usage Data</h3>
            <ul className="list-disc list-inside text-zinc-300 space-y-2">
              <li>Device information and browser type</li>
              <li>IP address and general location</li>
              <li>Pages visited and interactions with our Services</li>
              <li>Purchase history and preferences</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">How We Use Your Information</h2>
            <ul className="list-disc list-inside text-zinc-300 space-y-2">
              <li>Process and fulfill your orders</li>
              <li>Personalize your shopping experience</li>
              <li>Communicate about orders, products, and promotions</li>
              <li>Improve our products and services</li>
              <li>Detect and prevent fraud</li>
              <li>Comply with legal obligations</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Data Security</h2>
            <p className="text-zinc-300 leading-relaxed">
              We implement industry-leading security measures to protect your data:
            </p>
            <ul className="list-disc list-inside text-zinc-300 space-y-2 mt-4">
              <li><strong>Quantum Encryption:</strong> All data in transit and at rest is encrypted using post-quantum cryptographic algorithms</li>
              <li><strong>Zero-Knowledge Architecture:</strong> We can verify your identity without accessing your actual credentials</li>
              <li><strong>Biometric Security:</strong> Optional biometric authentication adds an extra layer of protection</li>
              <li><strong>Regular Audits:</strong> Independent security firms audit our systems quarterly</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Data Sharing</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              We do not sell your personal information. We may share data with:
            </p>
            <ul className="list-disc list-inside text-zinc-300 space-y-2">
              <li><strong>Service Providers:</strong> Companies that help us operate our business (payment processors, shipping partners)</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Your Rights</h2>
            <p className="text-zinc-300 leading-relaxed mb-4">
              You have the right to:
            </p>
            <ul className="list-disc list-inside text-zinc-300 space-y-2">
              <li>Access your personal data</li>
              <li>Correct inaccurate data</li>
              <li>Delete your data ("right to be forgotten")</li>
              <li>Export your data in a portable format</li>
              <li>Opt out of marketing communications</li>
              <li>Restrict or object to certain processing</li>
            </ul>
            <p className="text-zinc-300 mt-4">
              To exercise these rights, contact us at privacy@aether.commerce or through your account settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Cookies & Tracking</h2>
            <p className="text-zinc-300 leading-relaxed">
              We use cookies and similar technologies to enhance your experience. You can control cookie preferences through your browser settings. We respect Do Not Track signals and do not track users who have enabled this feature.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Children's Privacy</h2>
            <p className="text-zinc-300 leading-relaxed">
              Our Services are not intended for users under 16 years of age. We do not knowingly collect information from children. If you believe we have collected information from a child, please contact us immediately.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Changes to This Policy</h2>
            <p className="text-zinc-300 leading-relaxed">
              We may update this Privacy Policy periodically. We will notify you of significant changes via email or prominent notice on our Services. Continued use after changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4">Contact Us</h2>
            <p className="text-zinc-300 leading-relaxed">
              For privacy-related inquiries:
            </p>
            <div className="mt-4 text-zinc-300">
              <p>Email: privacy@aether.commerce</p>
              <p>Address: 1 Quantum Plaza, Neo San Francisco, CA 94105</p>
              <p>Data Protection Officer: dpo@aether.commerce</p>
            </div>
          </section>
        </div>
      </div>
    </InfoPageLayout>
  );
}
