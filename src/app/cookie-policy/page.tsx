import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-xl shadow-sm p-8 sm:p-12">
          {/* Header */}
          <div className="mb-8 border-b border-gray-200 pb-6">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Cookie Policy
            </h1>
            <p className="text-gray-500 text-sm">
              Last updated: April 22, 2026
            </p>
          </div>

          {/* Introduction */}
          <section className="mb-8">
            <p className="text-gray-600 leading-relaxed">
              This Cookie Policy explains how NDA Quick Review uses cookies and similar technologies
              on our website. By continuing to use our service, you consent to the use of cookies
              as described in this policy.
            </p>
          </section>

          {/* What Are Cookies */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">1</span>
              What Are Cookies?
            </h2>

            <div className="text-gray-600 space-y-4 text-sm">
              <p>
                Cookies are small text files that are stored on your device when you visit a website.
                They help the website remember your preferences and provide a better user experience.
              </p>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-medium text-gray-800 mb-2">Types of Tracking Technologies:</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li><strong>Cookies:</strong> Small files stored on your browser</li>
                  <li><strong>Session Cookies:</strong> Temporary cookies that expire when you close your browser</li>
                  <li><strong>Persistent Cookies:</strong> Cookies that remain until manually deleted or expire</li>
                  <li><strong>Local Storage:</strong> Data stored locally on your device</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Cookies We Use */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">2</span>
              Cookies We Use
            </h2>

            <div className="space-y-6">
              {/* Essential Cookies */}
              <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">Essential</span>
                  <h3 className="font-medium text-gray-800">Essential Cookies</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  These cookies are necessary for the website to function. They cannot be disabled.
                </p>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-red-300">
                      <th className="py-2 text-left">Cookie Name</th>
                      <th className="py-2 text-left">Purpose</th>
                      <th className="py-2 text-left">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-600">
                    <tr className="border-b border-red-100">
                      <td className="py-2">next-auth.session-token</td>
                      <td className="py-2">User authentication session</td>
                      <td className="py-2">Session</td>
                    </tr>
                    <tr className="border-b border-red-100">
                      <td className="py-2">csrf-token</td>
                      <td className="py-2">Security against CSRF attacks</td>
                      <td className="py-2">Session</td>
                    </tr>
                    <tr>
                      <td className="py-2">cookie-consent</td>
                      <td className="py-2">Stores your cookie preferences</td>
                      <td className="py-2">1 year</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Analytics Cookies */}
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">Analytics</span>
                  <h3 className="font-medium text-gray-800">Analytics Cookies</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  These cookies help us understand how visitors use our website. You can opt-out of these cookies.
                </p>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-blue-300">
                      <th className="py-2 text-left">Cookie Name</th>
                      <th className="py-2 text-left">Purpose</th>
                      <th className="py-2 text-left">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-600">
                    <tr className="border-b border-blue-100">
                      <td className="py-2">_ga</td>
                      <td className="py-2">Google Analytics - distinguishes users</td>
                      <td className="py-2">2 years</td>
                    </tr>
                    <tr className="border-b border-blue-100">
                      <td className="py-2">_ga_*</td>
                      <td className="py-2">Google Analytics - maintains session state</td>
                      <td className="py-2">2 years</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Security Cookies */}
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-medium">Security</span>
                  <h3 className="font-medium text-gray-800">Security Cookies</h3>
                </div>
                <p className="text-sm text-gray-600 mb-3">
                  These cookies help protect against bots and fraud. They are required for secure operations.
                </p>
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-green-300">
                      <th className="py-2 text-left">Cookie Name</th>
                      <th className="py-2 text-left">Purpose</th>
                      <th className="py-2 text-left">Duration</th>
                    </tr>
                  </thead>
                  <tbody className="text-gray-600">
                    <tr>
                      <td className="py-2">cf_clearance</td>
                      <td className="py-2">Cloudflare Turnstile - bot detection</td>
                      <td className="py-2">30 minutes</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* Third-Party Cookies */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">3</span>
              Third-Party Cookies
            </h2>

            <div className="text-gray-600 space-y-4 text-sm">
              <p>We use third-party services that may set their own cookies:</p>

              <div className="space-y-3">
                <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">G</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Google Analytics</p>
                    <p className="text-gray-500">Website traffic analysis</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded flex items-center justify-center">
                    <span className="text-orange-600 font-bold text-sm">P</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">PayPal</p>
                    <p className="text-gray-500">Payment processing (only during checkout)</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded flex items-center justify-center">
                    <span className="text-purple-600 font-bold text-sm">C</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Creem</p>
                    <p className="text-gray-500">Payment processing (only during checkout)</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 rounded flex items-center justify-center">
                    <span className="text-orange-600 font-bold text-sm">CF</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800">Cloudflare</p>
                    <p className="text-gray-500">Security and bot protection (Turnstile)</p>
                  </div>
                </div>
              </div>

              <p className="text-gray-500 mt-4">
                These third parties have their own privacy policies. We encourage you to review them.
              </p>
            </div>
          </section>

          {/* Managing Cookies */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">4</span>
              Managing Your Cookie Preferences
            </h2>

            <div className="text-gray-600 space-y-4 text-sm">
              <p>You can manage cookies in several ways:</p>

              {/* Cookie Banner */}
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h3 className="font-medium text-gray-800 mb-2">Our Cookie Banner</h3>
                <p>
                  When you first visit our website, a cookie consent banner appears.
                  You can choose to accept all cookies or decline non-essential cookies.
                  Your preference is stored for 1 year.
                </p>
              </div>

              {/* Browser Settings */}
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                <h3 className="font-medium text-gray-800 mb-2">Browser Settings</h3>
                <p className="mb-3">You can control cookies through your browser settings:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 p-2 bg-white rounded border border-gray-200 hover:border-blue-300 transition-colors">
                    <span className="text-blue-600">Chrome</span>
                  </a>
                  <a href="https://support.mozilla.org/en-US/kb/cookies-information-websites-store-on-your-computer" target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 p-2 bg-white rounded border border-gray-200 hover:border-blue-300 transition-colors">
                    <span className="text-blue-600">Firefox</span>
                  </a>
                  <a href="https://support.apple.com/guide/safari/manage-cookies-sfri11471/mac" target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 p-2 bg-white rounded border border-gray-200 hover:border-blue-300 transition-colors">
                    <span className="text-blue-600">Safari</span>
                  </a>
                  <a href="https://support.microsoft.com/en-us/microsoft-edge/delete-cookies-in-microsoft-edge" target="_blank" rel="noopener noreferrer"
                     className="flex items-center gap-2 p-2 bg-white rounded border border-gray-200 hover:border-blue-300 transition-colors">
                    <span className="text-blue-600">Edge</span>
                  </a>
                </div>
              </div>

              {/* Effects of Disabling */}
              <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                <h3 className="font-medium text-gray-800 mb-2">Effects of Disabling Cookies</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li>Essential cookies cannot be disabled - the website will not function without them</li>
                  <li>Disabling analytics cookies will not affect website functionality</li>
                  <li>Disabling security cookies may prevent access to certain features</li>
                  <li>Clearing cookies will require you to re-login and re-set preferences</li>
                </ul>
              </div>
            </div>
          </section>

          {/* GDPR Compliance */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">5</span>
              GDPR & ePrivacy Compliance
            </h2>

            <div className="text-gray-600 space-y-4 text-sm">
              <p>For users in the European Union, we comply with GDPR and ePrivacy Directive requirements:</p>

              <ul className="list-disc list-inside space-y-2">
                <li>We obtain consent before setting non-essential cookies</li>
                <li>We provide clear information about each cookie's purpose</li>
                <li>You can withdraw consent at any time via our cookie banner or browser settings</li>
                <li>We do not share cookie data with third parties beyond what is necessary</li>
              </ul>

              <p className="text-gray-500">
                For more details about your rights, see our <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>.
              </p>
            </div>
          </section>

          {/* Updates */}
          <section className="mb-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">6</span>
              Policy Updates
            </h2>

            <div className="text-gray-600 text-sm">
              <p>
                We may update this Cookie Policy periodically. The "Last updated" date at the top
                indicates the most recent revision. We encourage you to review this policy regularly.
              </p>
            </div>
          </section>

          {/* Contact */}
          <section className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Contact Us</h2>
            <div className="text-gray-600 space-y-2 text-sm">
              <p>For questions about our Cookie Policy:</p>
              <p>
                <strong>Email:</strong>
                <a href="mailto:privacy@ndaquickreview.com" className="text-blue-600 hover:underline ml-1">privacy@ndaquickreview.com</a>
              </p>
            </div>
          </section>

          {/* Footer Links */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap gap-4 text-sm">
            <Link href="/privacy" className="text-blue-600 hover:underline">Privacy Policy</Link>
            <Link href="/terms" className="text-blue-600 hover:underline">Terms of Service</Link>
            <Link href="/" className="text-blue-600 hover:underline">Back to Home</Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}