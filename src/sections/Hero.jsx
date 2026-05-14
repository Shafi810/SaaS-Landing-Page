import { motion } from 'framer-motion';
import { FaArrowRight, FaPlay } from 'react-icons/fa';

const Hero = () => {
  const fadeInUp = (delay) => ({
    initial: { y: -20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.5, delay, ease: "easeOut" }
  });

  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col items-center justify-center text-center pt-[120px] bg-[#05050a] overflow-hidden">
      
      {/* Background Orbs */}
      <div className="absolute top-[-100px] left-[-100px] w-[600px] h-[600px] bg-accent/20 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-accent-2/15 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="relative z-10 px-6 max-w-7xl mx-auto">
        
        {/* Badge */}
        <motion.div {...fadeInUp(0)} className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-violet-300 text-sm font-medium">Now in Public Beta - Try it Free</span>
        </motion.div>

        {/* Heading */}
        <motion.h1 {...fadeInUp(0.1)} className="text-4xl md:text-6xl font-extrabold text-white leading-tight mt-6 tracking-tight">
          Ship Projects <span className="text-accent">Faster.</span> Together.
        </motion.h1>

        {/* Subheading */}
        <motion.p {...fadeInUp(0.2)} className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mt-6 leading-relaxed">
          Flowly gives remote teams one place to plan, track, and deliver without the chaos.
        </motion.p>

        {/* Buttons */}
        <motion.div {...fadeInUp(0.3)} className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white rounded-full px-8 py-3.5 font-semibold transition-all group">
            Start for Free <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="flex items-center gap-2 border border-white/20 text-white rounded-full px-8 py-3.5 bg-white/5 hover:bg-white/10 transition-all text-sm font-medium">
            <FaPlay className="text-xs mr-1" /> Watch Demo
          </button>
        </motion.div>

        {/* Social Proof */}
        <motion.div {...fadeInUp(0.4)} className="mt-12 flex items-center justify-center gap-3">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className={`w-8 h-8 rounded-full border-2 border-[#05050a] ${['bg-pink-500', 'bg-blue-500', 'bg-violet-500', 'bg-emerald-500', 'bg-orange-500'][i - 1]}`} />
            ))}
          </div>
          <p className="text-gray-500 text-sm">Join 12,000+ teams already using Flowly</p>
        </motion.div>

        {/* Mockup Dashboard */}
        <motion.div 
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
          className="relative max-w-5xl mx-auto mt-16 rounded-2xl border border-white/10 bg-[#0d0d18] shadow-[0_0_50px_-12px_rgba(124,58,237,0.3)] overflow-hidden"
        >
          {/* Dashboard Header */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-white/2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
            </div>
            <div className="flex gap-4 ml-6">
              <div className="h-2 w-16 bg-white/10 rounded" />
              <div className="h-2 w-16 bg-white/5 rounded" />
            </div>
          </div>

          {/* Dashboard Body */}
          <div className="flex h-[400px]">
            <div className="w-16 border-r border-white/5 p-3 flex flex-col gap-4">
              <div className="w-full h-8 bg-white/5 rounded" />
              <div className="w-full h-8 bg-white/5 rounded" />
              <div className="w-full h-8 bg-white/5 rounded" />
            </div>
            <div className="flex-1 p-6 grid grid-cols-3 gap-4">
              {[1, 2, 3].map((col) => (
                <div key={col} className="flex flex-col gap-3">
                  <div className={`h-1 w-12 mb-2 ${col === 1 ? 'bg-accent' : 'bg-white/10'}`} />
                  <div className="bg-white/5 h-24 rounded-lg border border-white/5 p-3">
                    <div className="h-2 w-3/4 bg-white/10 rounded mb-2" />
                    <div className="h-2 w-1/2 bg-white/5 rounded" />
                    <div className={`mt-4 h-1.5 w-full rounded ${col === 1 ? 'bg-accent/40' : 'bg-accent-2/40'}`} />
                  </div>
                  <div className="bg-white/5 h-20 rounded-lg border border-white/5 p-3 opacity-50">
                    <div className="h-2 w-2/3 bg-white/10 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Fade Gradient */}
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#05050a] to-transparent" />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;