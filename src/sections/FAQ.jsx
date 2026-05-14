import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPlus, FaMinus } from 'react-icons/fa';
import { faqData } from '../data/faq';

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const toggleFAQ = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="bg-[#07070f] py-[100px] px-6">
      <div className="max-w-3xl mx-auto">
        
        {/* Heading Block */}
        <div className="text-center mb-16">
          <span className="text-accent uppercase tracking-[0.2em] text-sm font-semibold">
            FAQ
          </span>
          <h2 className="text-white text-4xl md:text-5xl font-bold mt-4">
            Common questions
          </h2>
          <p className="text-gray-400 text-lg mt-4">
            Answers to what teams ask most.
          </p>
        </div>

        {/* FAQ List */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-3"
        >
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            
            return (
              <div 
                key={item.id}
                className="bg-[#0d0d18] border border-white/5 rounded-2xl overflow-hidden hover:border-white/15 transition-colors duration-300"
              >
                {/* Question Row */}
                <button
                  onClick={() => toggleFAQ(item.id)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left cursor-pointer"
                >
                  <span className="text-white font-medium text-base">
                    {item.question}
                  </span>
                  <div className="text-accent flex-shrink-0 transition-transform duration-300">
                    {isOpen ? <FaMinus /> : <FaPlus />}
                  </div>
                </button>

                {/* Answer Box */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-5 pt-0 border-t border-white/5">
                        <p className="text-gray-400 text-sm leading-relaxed mt-4">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;