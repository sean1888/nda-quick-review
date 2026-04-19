'use client';

import { useState } from 'react';

interface HeroProps {
  onOpenModal: () => void;
}

export default function Hero({ onOpenModal }: HeroProps) {
  return (
    <section className="relative bg-gradient-to-b from-blue-50 to-white py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Don't Sign Blind.
            </h1>
            <p className="mt-6 text-xl sm:text-2xl text-gray-600">
              AI-powered NDA analysis for freelancers.
              <br />
              <span className="text-blue-600 font-medium">Spot hidden risks in 10 seconds.</span>
            </p>
            <p className="mt-4 text-lg text-gray-500 italic">
              "Client sent me a 15-page NDA and said 'sign it today'. 
              I had no idea what I was agreeing to."
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={onOpenModal}
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Analyze Your NDA - Free Trial
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                No credit card required
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                Files deleted after analysis
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                10-second analysis
              </span>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="relative bg-white rounded-xl shadow-2xl p-6 border border-gray-200">
              <div className="absolute -top-4 -right-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                RISK FOUND
              </div>
              <div className="space-y-4">
                <div className="border-b pb-4">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase">NDA Analysis Result</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm text-gray-700">Confidentiality Period: 5 years</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-sm text-gray-700">Your Role: Receiving Party</span>
                  </div>
                  <div className="flex items-center gap-2 bg-red-50 p-2 rounded">
                    <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                    <span className="text-sm text-red-700 font-medium">Clause 8: Unlimited Liability</span>
                  </div>
                  <div className="flex items-center gap-2 bg-yellow-50 p-2 rounded">
                    <span className="w-2 h-2 bg-yellow-500 rounded-full"></span>
                    <span className="text-sm text-yellow-700 font-medium">Clause 12: Broad Definition</span>
                  </div>
                </div>
                <div className="bg-orange-100 border-l-4 border-orange-500 p-3 rounded">
                  <p className="text-sm font-medium text-orange-800">
                    Recommendation: MODIFY BEFORE SIGNING
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}