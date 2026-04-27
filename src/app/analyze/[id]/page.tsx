'use client';

import Navbar from '@/components/Navbar';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

interface AnalysisResult {
  summary: {
    confidentialScope: string;
    duration: string;
    disclosingParty: string;
    receivingParty: string;
    breachTerms: string;
  };
  risks: Array<{
    type: string;
    clause: string;
    content: string;
    severity: string;
    suggestion: string;
  }>;
  recommendation: {
    action: string;
    reason: string;
    modificationsNeeded: string[];
  };
}

export default function AnalyzePage() {
  const params = useParams();
  const router = useRouter();
  const { status } = useSession();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login');
      return;
    }

    const fetchResult = async () => {
      try {
        const response = await fetch(`/api/analyze/${params.id}`);
        const data = await response.json();

        if (response.ok) {
          try {
            setResult(JSON.parse(data.result));
          } catch {
            setError('Failed to parse analysis result. The AI response was invalid.');
          }
        } else {
          setError(data.error || 'Failed to load result');
        }
        setLoading(false);
      } catch {
        setError('Something went wrong');
        setLoading(false);
      }
    };

    if (params.id) {
      fetchResult();
    }
  }, [params.id, status, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-12">
          <div className="text-gray-500">Loading analysis result...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-12 px-4">
          <div className="bg-white rounded-xl shadow-sm p-8 text-center">
            <div className="text-red-500 mb-4">{error}</div>
            <button
              onClick={() => router.push('/upload')}
              className="py-2 px-4 bg-blue-600 text-white rounded-lg"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-red-50 border-red-200 text-red-700';
      case 'medium':
        return 'bg-orange-50 border-orange-200 text-orange-700';
      case 'low':
        return 'bg-yellow-50 border-yellow-200 text-yellow-700';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-700';
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'can_sign':
        return 'bg-green-100 border-green-500 text-green-800';
      case 'modify_before_sign':
        return 'bg-orange-100 border-orange-500 text-orange-800';
      case 'do_not_sign':
        return 'bg-red-100 border-red-500 text-red-800';
      default:
        return 'bg-gray-100 border-gray-500 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">NDA Analysis Result</h2>

            {result && (
              <>
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Summary</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Confidentiality Scope:</span>
                      <span className="text-gray-900">{result.summary.confidentialScope}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Duration:</span>
                      <span className="text-gray-900">{result.summary.duration}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Disclosing Party:</span>
                      <span className="text-gray-900">{result.summary.disclosingParty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Receiving Party:</span>
                      <span className="text-gray-900">{result.summary.receivingParty}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Breach Terms:</span>
                      <span className="text-gray-900">{result.summary.breachTerms}</span>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Risks Found ({result.risks.length})
                  </h3>
                  <div className="space-y-4">
                    {result.risks.map((risk, index) => (
                      <div key={index} className={`rounded-lg border p-4 ${getSeverityColor(risk.severity)}`}>
                        <div className="flex items-center gap-2 mb-2">
                          <span className={`w-2 h-2 rounded-full ${
                            risk.severity === 'high' ? 'bg-red-500' :
                            risk.severity === 'medium' ? 'bg-orange-500' : 'bg-yellow-500'
                          }`}></span>
                          <span className="font-medium">{risk.type}</span>
                          <span className="text-sm">({risk.clause})</span>
                        </div>
                        <p className="text-sm mb-2">{risk.content}</p>
                        <p className="text-sm font-medium">Suggestion: {risk.suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`rounded-lg border-l-4 p-4 ${getActionColor(result.recommendation.action)}`}>
                  <h3 className="text-lg font-semibold mb-2">
                    Recommendation: {result.recommendation.action.replace('_', ' ').toUpperCase()}
                  </h3>
                  <p className="mb-2">{result.recommendation.reason}</p>
                  {result.recommendation.modificationsNeeded.length > 0 && (
                    <div>
                      <p className="font-medium mb-1">Modifications Needed:</p>
                      <ul className="list-disc list-inside text-sm">
                        {result.recommendation.modificationsNeeded.map((mod, i) => (
                          <li key={i}>{mod}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex gap-4">
                  <button
                    onClick={() => router.push('/upload')}
                    className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    Analyze Another NDA
                  </button>
                  <button
                    onClick={() => router.push('/dashboard')}
                    className="py-3 px-4 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 font-medium"
                  >
                    Back to Dashboard
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}