"use client";
import { useState } from 'react';
import { Check, X } from 'lucide-react';
import { motion } from "framer-motion";
import { useTheme } from 'next-themes';
import Navbar from '@/components/home/Navbar';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const { theme } = useTheme();
  const isDark = theme === 'dark';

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

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    }
  };

  return (
    <div
      className={`min-h-screen p-6 flex flex-col items-center transition-colors duration-300 ${
        isDark ? 'bg-black text-white' : 'bg-white text-black'
      }`}
    >
      <Navbar />

      <div className="w-full max-w-5xl mt-32">
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1
            className={`text-3xl font-semibold mb-3 ${
              isDark ? 'text-white' : 'text-gray-900'
            }`}
          >
            Upgrade your plan
          </h1>

          <div
            className={`inline-flex items-center gap-3 rounded-full p-1 backdrop-blur-md border ${
              isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'
            }`}
          >
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                !isAnnual
                  ? isDark
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : isDark
                    ? 'text-gray-300'
                    : 'text-gray-700'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                isAnnual
                  ? isDark
                    ? 'bg-white text-black'
                    : 'bg-black text-white'
                  : isDark
                    ? 'text-gray-300'
                    : 'text-gray-700'
              }`}
            >
              Annual
            </button>
          </div>

          {isAnnual && (
            <motion.p
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm text-amber-400 mt-2"
            >
              Save 20% with annual billing
            </motion.p>
          )}
        </motion.div>

        <motion.div 
          className="flex gap-6 justify-center flex-wrap"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className={`flex-1 max-w-sm rounded-xl p-6 transition-all relative backdrop-blur-sm border ${
                isDark
                  ? 'bg-white/5 border-white/10 hover:border-white/20'
                  : 'bg-black/5 border-black/10 hover:border-black/20'
              }`}
            >
              {plan.badge && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="absolute -top-3 left-1/2 transform -translate-x-1/2"
                >
                  <span className="bg-amber-400 text-black px-3 py-1 rounded-full text-xs font-medium">
                    {plan.badge}
                  </span>
                </motion.div>
              )}

              <h2
                className={`text-xl font-semibold mb-2 ${
                  isDark ? 'text-white' : 'text-black'
                }`}
              >
                {plan.name}
              </h2>

              <div className="mb-2">
                <div className="flex items-baseline gap-1">
                  {plan.originalPrice && (
                    <span
                      className={`text-lg line-through ${
                        isDark ? 'text-gray-400' : 'text-gray-500'
                      }`}
                    >
                      ${plan.originalPrice}
                    </span>
                  )}
                  <motion.span
                    key={plan.price}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`text-4xl font-bold ${
                      isDark ? 'text-white' : 'text-black'
                    }`}
                  >
                    ${plan.price}
                  </motion.span>
                  <span
                    className={`text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    / {plan.period}
                  </span>
                </div>
              </div>

              <p
                className={`text-sm mb-6 ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}
              >
                {plan.description}
              </p>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-2.5 rounded-lg font-medium transition-colors mb-6 ${
                  plan.buttonStyle === 'primary'
                    ? isDark
                      ? 'bg-white text-black hover:bg-gray-200'
                      : 'bg-black text-white hover:bg-gray-800'
                    : isDark
                      ? 'bg-white/10 text-gray-200 hover:bg-white/20'
                      : 'bg-black/10 text-gray-800 hover:bg-black/20'
                }`}
              >
                {plan.buttonText}
              </motion.button>

              <div className="space-y-3">
                {plan.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 * i }}
                    className="flex items-start gap-2"
                  >
                    {feature.included ? (
                      <Check className={`w-5 h-5 shrink-0 text-amber-400`} />
                    ) : (
                      <X className={`w-5 h-5 shrink-0 ${
                        isDark ? 'text-gray-500' : 'text-gray-400'
                      }`} />
                    )}
                    <span
                      className={`text-sm ${
                        feature.included
                          ? isDark
                            ? 'text-white'
                            : 'text-black'
                          : isDark
                            ? 'text-gray-500'
                            : 'text-gray-400'
                      }`}
                    >
                      {feature.text}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className={`text-center text-sm mt-8 ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}
        >
          Need help choosing?{' '}
          <a
            href="#"
            className={`underline ${
              isDark
                ? 'text-white/90 hover:text-white'
                : 'text-black/80 hover:text-black'
            }`}
          >
            Contact us
          </a>
        </motion.p>
      </div>
    </div>
  );
}