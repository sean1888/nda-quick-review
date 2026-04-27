import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-xl font-semibold text-white mb-2">NDA Quick Review</h3>
          <p className="text-gray-400 text-sm mb-6">
            AI-powered NDA analysis for freelancers
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 mb-6">
            <a href="#features" className="hover:text-white transition-colors">Product</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">Cookies</Link>
          </div>
          <p className="text-gray-500 text-xs">
            © 2026 NDA Quick Review. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-4 max-w-2xl mx-auto">
            Disclaimer: This tool provides AI-powered analysis for informational purposes only.
            It does not constitute legal advice. For important contracts, please consult a qualified attorney.
          </p>
        </div>
      </div>
    </footer>
  );
}