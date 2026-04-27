import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-sm p-8 sm:p-12">
          {/* Header */}
          <div className="mb-8 border-b border-gray-200 pb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Privacy Policy
            </h1>
            <p className="text-gray-500 text-sm">
              Last updated: April 22, 2026
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-8">
            <p className="text-gray-600 leading-relaxed">
              NDA Quick Review ("we", "our", or "us") is committed to protecting your privacy.
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information
              when you use our NDA document analysis service. Please read this policy carefully.
            </p>
          </section>

          {/* Information We Collect */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">1</span>
              Information We Collect
            </h2>

            <div className="space-y-4 text-gray-600">
              <div>
                <h3 className="font-medium text-gray-800 mb-2">Personal Information</h3>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>Email address (for account registration and communication)</li>
                  <li>Name (optional, for personalized experience)</li>
                  <li>Payment information (processed securely by PayPal and Creem)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium text-gray-800 mb-2">Document Information</h3>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>NDA documents you upload for analysis</li>
                  <li>Analysis results and reports</li>
                </ul>
                <p className="mt-2 text-sm bg-green-50 p-3 rounded-lg border border-green-200">
                  <strong>Important:</strong> Uploaded documents are analyzed immediately and deleted within 24 hours.
                  We do not store your NDA documents long-term. Analysis results are stored temporarily
                  for your access and are deleted after 30 days.
                </p>
              </div>

              <div>
                <h3 className="font-medium text-gray-800 mb-2">Technical Information</h3>
                <ul className="list-disc list-inside space-y-1 text-sm">
                  <li>Browser type and version</li>
                  <li>Device type and operating system</li>
                  <li>IP address (for security and fraud prevention)</li>
                  <li>Usage data (pages visited, features used)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* How We Use Your Information */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">2</span>
              How We Use Your Information
            </h2>

            <div className="text-gray-600">
              <p className="mb-3">We use your information for the following purposes:</p>
              <ul className="list-disc list-inside space-y-2 text-sm">
                <li><strong>Service Delivery:</strong> To analyze your NDA documents and provide results</li>
                <li><strong>Account Management:</strong> To create and manage your account</li>
                <li><strong>Payment Processing:</strong> To process payments securely through PayPal and Creem</li>
                <li><strong>Communication:</strong> To send you service-related emails (welcome email, analysis notifications)</li>
                <li><strong>Security:</strong> To detect and prevent fraud, abuse, and security threats</li>
                <li><strong>Improvement:</strong> To improve our service and user experience</li>
              </ul>
            </div>
          </section>

          {/* Data Sharing */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">3</span>
              Data Sharing and Disclosure
            </h2>

            <div className="text-gray-600 space-y-4">
              <p className="text-sm">We do not sell, rent, or trade your personal information. We may share your information only in these circumstances:</p>

              <ul className="list-disc list-inside space-y-2 text-sm">
                <li><strong>Payment Processors:</strong> PayPal and Creem receive payment details to process transactions</li>
                <li><strong>AI Service Provider:</strong> Anthropic (Claude API) receives document text for analysis only - no data retention</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
                <li><strong>Business Transfers:</strong> In connection with merger, acquisition, or sale of assets</li>
              </ul>
            </div>
          </section>

          {/* Data Retention */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">4</span>
              Data Retention and Deletion
            </h2>

            <div className="text-gray-600 space-y-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="border border-gray-200 px-4 py-2 text-left">Data Type</th>
                    <th className="border border-gray-200 px-4 py-2 text-left">Retention Period</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-gray-200 px-4 py-2">NDA Documents</td>
                    <td className="border border-gray-200 px-4 py-2 bg-green-50">Deleted within 24 hours</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-4 py-2">Analysis Results</td>
                    <td className="border border-gray-200 px-4 py-2">30 days, then auto-deleted</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-4 py-2">Account Information</td>
                    <td className="border border-gray-200 px-4 py-2">Until account deletion request</td>
                  </tr>
                  <tr>
                    <td className="border border-gray-200 px-4 py-2">Payment Records</td>
                    <td className="border border-gray-200 px-4 py-2">As required by tax regulations</td>
                  </tr>
                </tbody>
              </table>

              <p className="text-sm mt-4">
                You can request deletion of your account and all associated data by contacting us at
                <a href="mailto:privacy@ndaquickreview.com" className="text-blue-600 hover:underline ml-1">privacy@ndaquickreview.com</a>.
              </p>
            </div>
          </section>

          {/* Your Rights */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">5</span>
              Your Privacy Rights
            </h2>

            <div className="space-y-6">
              {/* GDPR Rights */}
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-medium text-gray-800 mb-2">GDPR Rights (European Users)</h3>
                <p className="text-sm text-gray-600 mb-3">If you are located in the European Union, you have the following rights:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  <li><strong>Right to Access:</strong> Request a copy of your personal data</li>
                  <li><strong>Right to Rectification:</strong> Request correction of inaccurate data</li>
                  <li><strong>Right to Erasure:</strong> Request deletion of your personal data</li>
                  <li><strong>Right to Portability:</strong> Request transfer of your data to another service</li>
                  <li><strong>Right to Object:</strong> Object to processing of your data</li>
                  <li><strong>Right to Withdraw Consent:</strong> Withdraw consent at any time</li>
                </ul>
              </div>

              {/* CCPA Rights */}
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h3 className="font-medium text-gray-800 mb-2">CCPA Rights (California Users)</h3>
                <p className="text-sm text-gray-600 mb-3">If you are a California resident, you have the following rights:</p>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  <li><strong>Right to Know:</strong> Know what personal information we collect and how it's used</li>
                  <li><strong>Right to Delete:</strong> Request deletion of your personal information</li>
                  <li><strong>Right to Opt-Out:</strong> Opt-out of sale of personal information (we do not sell data)</li>
                  <li><strong>Right to Non-Discrimination:</strong> Not be discriminated for exercising your rights</li>
                </ul>
              </div>

              <p className="text-sm text-gray-600">
                To exercise any of these rights, please contact us at
                <a href="mailto:privacy@ndaquickreview.com" className="text-blue-600 hover:underline ml-1">privacy@ndaquickreview.com</a>.
                We will respond within 30 days.
              </p>
            </div>
          </section>

          {/* Cookies */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">6</span>
              Cookies and Tracking
            </h2>

            <div className="text-gray-600">
              <p className="mb-3 text-sm">We use cookies and similar technologies to improve our service. For detailed information, see our <Link href="/cookie-policy" className="text-blue-600 hover:underline">Cookie Policy</Link>.</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div className="bg-gray-50 p-3 rounded-lg">
                  <span className="font-medium">Essential Cookies:</span>
                  <span className="text-gray-500 ml-2">Required for service operation</span>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <span className="font-medium">Analytics Cookies:</span>
                  <span className="text-gray-500 ml-2">Help us understand usage</span>
                </div>
                <div className="bg-gray-50 p-3 rounded-lg">
                  <span className="font-medium">Security Cookies:</span>
                  <span className="text-gray-500 ml-2">Protect against fraud</span>
                </div>
              </div>
            </div>
          </section>

          {/* Security */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">7</span>
              Data Security
            </h2>

            <div className="text-gray-600">
              <p className="text-sm leading-relaxed">
                We implement industry-standard security measures to protect your data:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm mt-3">
                <li>HTTPS encryption for all data transmission</li>
                <li>Secure database storage with encryption at rest</li>
                <li>Regular security audits and updates</li>
                <li>Access controls and authentication for staff</li>
                <li>Cloudflare Turnstile for bot and fraud prevention</li>
              </ul>
              <p className="text-sm mt-3 text-gray-500">
                However, no method of transmission over the internet is 100% secure.
                We cannot guarantee absolute security.
              </p>
            </div>
          </section>

          {/* Children */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">8</span>
              Children's Privacy
            </h2>

            <div className="text-gray-600">
              <p className="text-sm">
                Our service is not intended for children under 18. We do not knowingly collect
                information from children under 18. If you believe a child has provided us with
                personal information, please contact us immediately.
              </p>
            </div>
          </section>

          {/* Updates */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">9</span>
              Policy Updates
            </h2>

            <div className="text-gray-600">
              <p className="text-sm">
                We may update this Privacy Policy periodically. We will notify you of significant
                changes via email or through our service. The "Last updated" date at the top
                indicates the most recent revision.
              </p>
            </div>
          </section>

          {/* Contact */}
          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Us</h2>
            <div className="text-gray-600 space-y-2 text-sm">
              <p>For privacy-related questions or to exercise your rights:</p>
              <p>
                <strong>Email:</strong>
                <a href="mailto:privacy@ndaquickreview.com" className="text-blue-600 hover:underline ml-1">privacy@ndaquickreview.com</a>
              </p>
              <p className="mt-4 text-gray-500">
                We will respond to your request within 30 days.
              </p>
            </div>
          </section>

          {/* Footer Links */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap gap-4 text-sm">
            <Link href="/terms" className="text-blue-600 hover:underline">Terms of Service</Link>
            <Link href="/cookie-policy" className="text-blue-600 hover:underline">Cookie Policy</Link>
            <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}