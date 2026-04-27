import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-sm p-8 sm:p-12">
          {/* Header */}
          <div className="mb-8 border-b border-gray-200 pb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Terms of Service
            </h1>
            <p className="text-gray-500 text-sm">
              Last updated: April 22, 2026
            </p>
          </div>

          {/* Agreement */}
          <section className="mb-8">
            <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200 mb-4">
              <p className="text-sm text-gray-700">
                <strong>Important:</strong> By using NDA Quick Review, you agree to these Terms of Service.
                If you do not agree, please do not use our service.
              </p>
            </div>

            <p className="text-gray-600 leading-relaxed">
              These Terms of Service ("Terms") govern your use of NDA Quick Review, an AI-powered
              document analysis service provided by NDA Quick Review ("Company", "we", "us", or "our").
              Please read these Terms carefully before using our service.
            </p>
          </section>

          {/* Service Description */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">1</span>
              Service Description
            </h2>

            <div className="text-gray-600 space-y-4">
              <p className="text-sm">
                NDA Quick Review provides AI-powered analysis of Non-Disclosure Agreement (NDA) documents.
                Our service extracts key terms, identifies potential risks, and provides signing recommendations.
              </p>

              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h3 className="font-medium text-red-800 mb-2">NOT LEGAL ADVICE</h3>
                <p className="text-sm text-red-700">
                  Our analysis is for informational purposes only and does not constitute legal advice.
                  We are not a law firm and our results should not be relied upon as legal opinions.
                  For important contracts, please consult a qualified attorney licensed in your jurisdiction.
                </p>
              </div>

              <div className="text-sm space-y-2">
                <h3 className="font-medium text-gray-800">What We Provide:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li>Key terms extraction from NDA documents</li>
                  <li>Risk identification based on common NDA patterns</li>
                  <li>Signing recommendations with explanations</li>
                  <li>Plain language explanations of legal terms</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Eligibility */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">2</span>
              Eligibility and Account Registration
            </h2>

            <div className="text-gray-600 space-y-4">
              <p className="text-sm">To use our service, you must:</p>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Be at least 18 years old</li>
                <li>Have the legal capacity to enter into a binding agreement</li>
                <li>Provide accurate and truthful registration information</li>
                <li>Maintain the security of your account credentials</li>
              </ul>

              <p className="text-sm text-gray-500">
                You may register using your email address or Google OAuth.
                You are responsible for all activities that occur under your account.
              </p>
            </div>
          </section>

          {/* Payment Terms */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">3</span>
              Payment Terms
            </h2>

            <div className="text-gray-600 space-y-4">
              {/* Pricing */}
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="font-medium text-gray-800 mb-3">Pricing</h3>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-300">
                      <th className="py-2 text-left">Service</th>
                      <th className="py-2 text-left">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="py-2">Single NDA Analysis</td>
                      <td className="py-2">$1.99 USD</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-2">First Analysis (New Users)</td>
                      <td className="py-2 text-green-600">Free</td>
                    </tr>
                    <tr>
                      <td className="py-2">Monthly Subscription</td>
                      <td className="py-2">$9.99 USD/month</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Payment Methods */}
              <div className="text-sm space-y-3">
                <h3 className="font-medium text-gray-800">Payment Methods</h3>
                <div className="flex gap-4">
                  <div className="bg-blue-50 px-3 py-2 rounded-lg border border-blue-200">PayPal</div>
                  <div className="bg-purple-50 px-3 py-2 rounded-lg border border-purple-200">Creem</div>
                </div>
                <p className="text-gray-500 mt-2">
                  All payments are processed securely by PayPal and Creem.
                  We do not store your payment card details.
                </p>
              </div>

              {/* Refund Policy */}
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <h3 className="font-medium text-gray-800 mb-2">Refund Policy</h3>
                <p className="text-sm text-gray-600">
                  We offer a 7-day refund policy for unsatisfactory analysis results.
                  To request a refund, contact us at
                  <a href="mailto:support@ndaquickreview.com" className="text-blue-600 hover:underline ml-1">support@ndaquickreview.com</a>
                  within 7 days of your purchase. Refunds are processed within 5-10 business days.
                </p>
              </div>

              {/* Subscription Terms */}
              <div className="text-sm space-y-2">
                <h3 className="font-medium text-gray-800">Subscription Terms</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li>Monthly subscriptions auto-renew unless cancelled before the renewal date</li>
                  <li>You can cancel anytime from your account dashboard</li>
                  <li>Cancellation takes effect at the end of the current billing period</li>
                  <li>No partial refunds for unused subscription periods</li>
                </ul>
              </div>
            </div>
          </section>

          {/* User Responsibilities */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">4</span>
              User Responsibilities
            </h2>

            <div className="text-gray-600 space-y-4">
              <p className="text-sm">You agree to:</p>

              <ul className="list-disc list-inside space-y-2 text-sm">
                <li><strong>Upload only documents you have authorization to analyze</strong></li>
                <li>Not use our service for illegal purposes</li>
                <li>Not attempt to reverse engineer or extract our AI models</li>
                <li>Not share your account credentials with others</li>
                <li>Not use automated systems to abuse our service</li>
                <li>Provide truthful feedback and not manipulate our systems</li>
              </ul>

              <div className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                <h3 className="font-medium text-gray-800 mb-2">Document Upload Guidelines</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600">
                  <li>Only upload PDF files (max 5MB)</li>
                  <li>Only upload documents you own or have permission to analyze</li>
                  <li>Do not upload documents containing illegal content</li>
                  <li>Do not upload documents that violate third-party rights</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Intellectual Property */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">5</span>
              Intellectual Property
            </h2>

            <div className="text-gray-600 space-y-4 text-sm">
              <p>
                <strong>Our Content:</strong> All content, features, and functionality of NDA Quick Review
                (including but not limited to text, graphics, logos, and software) are owned by us or
                our licensors and are protected by intellectual property laws.
              </p>

              <p>
                <strong>Your Documents:</strong> You retain full ownership of the documents you upload.
                We do not claim any rights over your documents. Uploaded documents are analyzed
                temporarily and deleted within 24 hours.
              </p>

              <p>
                <strong>Analysis Results:</strong> You may use analysis results for your personal purposes.
                You may not resell, redistribute, or use results to create competing services.
              </p>
            </div>
          </section>

          {/* Disclaimers */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">6</span>
              Disclaimers and Limitations
            </h2>

            <div className="text-gray-600 space-y-4">
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <h3 className="font-medium text-red-800 mb-2">Disclaimer of Legal Advice</h3>
                <p className="text-sm text-red-700">
                  Our service provides AI-powered informational analysis, NOT legal advice.
                  We are NOT attorneys. Our analysis should NOT be used as a substitute for
                  professional legal counsel. We make NO guarantees about the accuracy,
                  completeness, or applicability of our analysis to your specific situation.
                </p>
              </div>

              <div className="text-sm space-y-3">
                <h3 className="font-medium text-gray-800">Additional Disclaimers:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li>Results may not identify all risks in your document</li>
                  <li>AI analysis may produce errors or incomplete information</li>
                  <li>Legal interpretations vary by jurisdiction</li>
                  <li>We do not guarantee that following our recommendations will prevent legal issues</li>
                </ul>
              </div>

              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="font-medium text-gray-800 mb-2">Limitation of Liability</h3>
                <p className="text-sm text-gray-600">
                  To the maximum extent permitted by law, we shall not be liable for any damages
                  arising from your use of our service, including but not limited to:
                </p>
                <ul className="list-disc list-inside space-y-1 text-sm text-gray-600 mt-2">
                  <li>Direct, indirect, incidental, or consequential damages</li>
                  <li>Loss of profits, data, or business opportunities</li>
                  <li>Legal disputes arising from signing or not signing documents</li>
                  <li>Any damages exceeding the amount you paid for the service</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Termination */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">7</span>
              Termination
            </h2>

            <div className="text-gray-600 space-y-4 text-sm">
              <p>
                <strong>By You:</strong> You may terminate your account at any time by contacting
                <a href="mailto:support@ndaquickreview.com" className="text-blue-600 hover:underline ml-1">support@ndaquickreview.com</a>.
                Upon termination, your data will be deleted within 30 days.
              </p>

              <p>
                <strong>By Us:</strong> We may suspend or terminate your account if you violate these Terms,
                engage in abusive behavior, or for any reason at our discretion. We will provide
                notice where reasonably possible.
              </p>

              <p className="text-gray-500">
                Upon termination, any paid subscriptions will not be refunded (except as specified
                in our Refund Policy). You will lose access to your analysis history.
              </p>
            </div>
          </section>

          {/* Governing Law */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">8</span>
              Governing Law and Disputes
            </h2>

            <div className="text-gray-600 space-y-4 text-sm">
              <p>
                These Terms are governed by the laws of the United States and the State of California,
                without regard to conflict of law principles.
              </p>

              <p>
                <strong>Dispute Resolution:</strong> Any disputes shall first be attempted to be resolved
                through informal negotiation. If not resolved within 30 days, disputes shall be
                resolved through binding arbitration in California.
              </p>

              <p className="text-gray-500">
                If any provision of these Terms is found to be unenforceable, the remaining
                provisions shall continue in full force.
              </p>
            </div>
          </section>

          {/* Updates */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">9</span>
              Terms Updates
            </h2>

            <div className="text-gray-600 text-sm">
              <p>
                We may update these Terms periodically. We will notify you of significant changes
                via email or through our service. Continued use after changes constitutes acceptance
                of the new Terms.
              </p>
            </div>
          </section>

          {/* Contact */}
          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Us</h2>
            <div className="text-gray-600 space-y-2 text-sm">
              <p>For questions about these Terms:</p>
              <p>
                <strong>Email:</strong>
                <a href="mailto:legal@ndaquickreview.com" className="text-blue-600 hover:underline ml-1">legal@ndaquickreview.com</a>
              </p>
              <p>
                <strong>Support:</strong>
                <a href="mailto:support@ndaquickreview.com" className="text-blue-600 hover:underline ml-1">support@ndaquickreview.com</a>
              </p>
            </div>
          </section>

          {/* Footer Links */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap gap-4 text-sm">
            <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>
            <Link href="/cookie-policy" className="text-blue-600 hover:underline">Cookie Policy</Link>
            <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}