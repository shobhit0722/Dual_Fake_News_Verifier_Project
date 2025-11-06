"use client";
import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import Navbar from '@/components/Navbar';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: 'Free',
      price: 0,
      period: 'forever',
      description: 'For casual use',
      features: [
        { text: 'Limited messages', included: true },
        { text: 'Basic AI model', included: true },
        { text: 'Standard response time', included: true },
        { text: 'Advanced features', included: false },
        { text: 'Priority support', included: false }
      ],
      buttonText: 'Current Plan',
      buttonStyle: 'secondary'
    },
    {
      name: 'Plus',
      price: isAnnual ? 16 : 20,
      period: 'month',
      originalPrice: isAnnual ? 20 : null,
      badge: 'Most Popular',
      description: 'Our most popular plan',
      features: [
        { text: 'Unlimited messages', included: true },
        { text: 'Advanced AI models', included: true },
        { text: 'Faster response times', included: true },
        { text: 'Early access to features', included: true },
        { text: 'Priority support', included: false }
      ],
      buttonText: 'Upgrade to Plus',
      buttonStyle: 'primary'
    },
    {
      name: 'Pro',
      price: isAnnual ? 160 : 200,
      period: 'month',
      originalPrice: isAnnual ? 200 : null,
      description: 'For power users',
      features: [
        { text: 'Everything in Plus', included: true },
        { text: 'Unlimited advanced features', included: true },
        { text: 'Custom integrations', included: true },
        { text: 'Dedicated support', included: true },
        { text: 'Team collaboration', included: true }
      ],
      buttonText: 'Upgrade to Pro',
      buttonStyle: 'primary'
    }
  ];

  return (
    <div className="min-h-screen bg-white p-6 flex items-center justify-center">
        <Navbar />
      <div className="w-full max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-900 mb-3">
            Upgrade your plan
          </h1>
          
          <div className="inline-flex items-center gap-3 bg-gray-100 rounded-full p-1">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                !isAnnual
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                isAnnual
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Annual
            </button>
          </div>
          {isAnnual && (
            <p className="text-sm text-green-600 mt-2">Save 20% with annual billing</p>
          )}
        </div>

        <div className="flex gap-4 justify-center">
          {plans.map((plan, index) => (
            <div
              key={index}
              className="flex-1 max-w-sm bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow relative"
            >
              {plan.badge && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
                    {plan.badge}
                  </span>
                </div>
              )}

              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                {plan.name}
              </h2>

              <div className="mb-2">
                <div className="flex items-baseline gap-1">
                  {plan.originalPrice && (
                    <span className="text-lg text-gray-400 line-through">
                      ${plan.originalPrice}
                    </span>
                  )}
                  <span className="text-4xl font-bold text-gray-900">
                    ${plan.price}
                  </span>
                  <span className="text-gray-600 text-sm">
                    / {plan.period}
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-6">
                {plan.description}
              </p>

              <button
                className={`w-full py-2.5 rounded-lg font-medium transition-colors mb-6 ${
                  plan.buttonStyle === 'primary'
                    ? 'bg-gray-900 text-white hover:bg-gray-800'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {plan.buttonText}
              </button>

              <div className="space-y-3">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-2">
                    {feature.included ? (
                      <Check className="w-5 h-5 text-green-600 shrink-0" />
                    ) : (
                      <X className="w-5 h-5 text-gray-300 shrink-0" />
                    )}
                    <span className={`text-sm ${
                      feature.included ? 'text-gray-700' : 'text-gray-400'
                    }`}>
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-gray-500 mt-8">
          Need help choosing? <a href="#" className="text-gray-900 underline">Contact us</a>
        </p>
      </div>
    </div>
  );
}