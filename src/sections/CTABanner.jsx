
import { motion } from 'framer-motion';

const CTABanner = () => {
  return (
    <section id="cta" className="relative py-[100px] px-6 overflow-hidden bg-gradient-to-br from-[#1e0a3c] to-[#0a1628]">
      
      {/* Decorative Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent-2/20 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} 
      />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, staggerChildren: 0.1 }}
        >
          <motion.h2 className="text-white text-5xl md:text-6xl font-extrabold leading-tight">
            Ready to ship faster?
          </motion.h2>
          
          <motion.p className="text-gray-300 text-xl mt-4">
            Join 12,000+ teams. Start free. No credit card.
          </motion.p>

          <motion.div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="bg-white text-[#1e0a3c] font-bold rounded-full px-10 py-4 text-lg hover:bg-gray-100 transition-colors shadow-xl">
              Get Started Free
            </button>
            <button className="border border-white/30 text-white font-bold rounded-full px-10 py-4 text-lg hover:bg-white/10 transition-colors">
              Talk to Sales
            </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;