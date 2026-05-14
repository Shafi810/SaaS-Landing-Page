import  { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCheck } from 'react-icons/fa';
import { pricingPlans } from '../data/pricing';

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="bg-[#07070f] py-[100px] px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading Block */}
        <div className="text-center mb-12">
          <span className="text-accent uppercase tracking-[0.2em] text-sm font-semibold">
            Pricing
          </span>
          <h2 className="text-white text-4xl md:text-5xl font-bold mt-4">
            Simple, transparent pricing
          </h2>
          <p className="text-gray-400 text-lg mt-4 max-w-xl mx-auto">
            No hidden fees. Downgrade or cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="mt-10 flex items-center justify-center gap-4">
            <div className="bg-[#0d0d18] border border-white/10 rounded-full p-1 flex relative">
              <button
                onClick={() => setIsYearly(false)}
                className={`relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-300 ${!isYearly ? 'text-white' : 'text-gray-400'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsYearly(true)}
                className={`relative z-10 px-6 py-2 text-sm font-medium transition-colors duration-300 ${isYearly ? 'text-white' : 'text-gray-400'}`}
              >
                Yearly
              </button>
              {/* Animated Switcher Background */}
              <motion.div
                initial={false}
                animate={{ x: isYearly ? '100%' : '0%' }}
                className="absolute top-1 left-1 bottom-1 w-[calc(50%-4px)] bg-accent rounded-full z-0"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            </div>
            <span className="text-green-400 text-xs font-bold uppercase tracking-wide bg-green-400/10 px-2 py-1 rounded">
              Save 35%
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mt-16">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative bg-[#0d0d18] rounded-2xl p-8 flex flex-col transition-all duration-300 ${
                plan.highlight 
                  ? 'border border-accent shadow-[0_0_40px_rgba(124,58,237,0.2)] md:scale-105 z-10' 
                  : 'border border-white/5'
              }`}
            >
              {plan.badge && (
                <div className="absolute top-4 right-4 bg-accent text-white text-[10px] font-bold uppercase px-3 py-1 rounded-full">
                  {plan.badge}
                </div>
              )}

              <span className="text-gray-400 text-xs uppercase tracking-[0.2em] font-bold">
                {plan.name}
              </span>

              <div className="flex items-end gap-1 mt-4">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={isYearly}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-white text-6xl font-extrabold tracking-tight"
                  >
                    ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                  </motion.span>
                </AnimatePresence>
                <span className="text-gray-500 text-lg font-medium mb-2">/mo</span>
              </div>
              
              {isYearly && (
                <span className="text-green-400 text-xs font-medium mt-1">Billed yearly</span>
              )}

              <p className="text-gray-400 text-sm mt-4 leading-relaxed">
                {plan.description}
              </p>

              <div className="h-px bg-white/5 w-full my-8" />

              {/* Features List */}
              <ul className="space-y-4 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <FaCheck className="text-accent text-sm flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <button 
                className={`mt-10 w-full py-4 rounded-xl font-bold transition-all duration-200 ${
                  plan.highlight 
                    ? 'bg-gradient-to-r from-accent to-accent-2 text-white hover:opacity-90' 
                    : 'border border-white/10 text-white hover:bg-white/5'
                }`}
              >
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;