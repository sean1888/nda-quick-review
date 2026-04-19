export default function HowItWorks() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Simple. Fast. Safe.
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex-1 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 01 1 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Upload PDF</h3>
              <p className="text-gray-600">5 seconds</p>
            </div>
            <div className="hidden md:block">
              <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
            <div className="flex-1 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.959-.627-1.825-1.548-2.187l-.547-.547a5 5 0 017.072 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">AI Analysis</h3>
              <p className="text-gray-600">10 seconds</p>
            </div>
            <div className="hidden md:block">
              <svg className="w-12 h-12 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </div>
            <div className="flex-1 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-full mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Get Report</h3>
              <p className="text-gray-600">Summary + Risks + Advice</p>
            </div>
          </div>
          <div className="mt-12 bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="text-sm font-mono">
              <div className="border-b pb-4 mb-4">
                <span className="text-gray-500">━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━</span>
              </div>
              <div className="space-y-4">
                <div>
                  <span className="text-blue-600 font-semibold">📋 SUMMARY</span>
                  <div className="mt-2 text-gray-700">
                    Confidentiality Period: <span className="text-gray-900">5 years</span>
                    <br />
                    Your Role: <span className="text-gray-900">Receiving Party</span>
                    <br />
                    Jurisdiction: <span className="text-gray-900">New York</span>
                  </div>
                </div>
                <div>
                  <span className="text-orange-600 font-semibold">⚠️ RISKS FOUND (2)</span>
                  <div className="mt-2 space-y-2">
                    <div className="bg-red-50 p-2 rounded">
                      <span className="text-red-600">🔴 HIGH: Clause 8 - Unlimited Liability</span>
                      <br />
                      <span className="text-gray-600 text-xs">→ Risk: You could be liable for unlimited damages</span>
                    </div>
                    <div className="bg-yellow-50 p-2 rounded">
                      <span className="text-yellow-600">🟡 MEDIUM: Clause 12 - Broad Definition</span>
                      <br />
                      <span className="text-gray-600 text-xs">→ Risk: Too vague, could include public knowledge</span>
                    </div>
                  </div>
                </div>
                <div>
                  <span className="text-green-600 font-semibold">✅ RECOMMENDATION</span>
                  <div className="mt-2 bg-orange-100 p-2 rounded">
                    <span className="text-orange-800 font-medium">Action: MODIFY BEFORE SIGNING</span>
                    <br />
                    <span className="text-gray-600 text-xs">Request changes to Clause 8 and 12 before signing.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}