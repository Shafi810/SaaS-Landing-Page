
import { motion } from 'framer-motion';
import { FaUserPlus, FaTasks, FaRocket } from 'react-icons/fa';

const steps = [
  {
    id: "01",
    icon: FaUserPlus,
    title: "Create Your Workspace",
    desc: "Sign up free and invite your team in under 2 minutes.",
  },
  {
    id: "02",
    icon: FaTasks,
    title: "Add Your Projects",
    desc: "Create boards, assign tasks, and set deadlines instantly.",
  },
  {
    id: "03",
    icon: FaRocket,
    title: "Ship Faster",
    desc: "Track progress, hit deadlines, and celebrate wins together.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="bg-[#05050a] py-[100px] px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading Block */}
        <div className="text-center mb-20">
          <span className="text-accent uppercase tracking-[0.2em] text-sm font-semibold">
            How it works
          </span>
          <h2 className="text-white text-4xl md:text-5xl font-bold mt-4">
            Up and running in 3 steps
          </h2>
          <p className="text-gray-400 text-lg mt-4">
            No lengthy setup. No IT team required.
          </p>
        </div>

        {/* Steps Container */}
        <div className="relative mt-20 flex flex-col md:flex-row items-center justify-between gap-12 md:gap-6">
          
          {/* Connecting Dashed Lines (Desktop only) */}
          <div className="hidden md:block absolute top-1/2 left-[15%] right-[15%] h-px border-t-2 border-dashed border-white/10 -translate-y-12 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative flex-1 flex flex-col items-center text-center group z-10"
            >
              {/* Large Background Number */}
              <span className="absolute top-[-40px] font-extrabold text-8xl bg-gradient-to-br from-accent to-accent-2 bg-clip-text text-transparent opacity-15 select-none z-0">
                {step.id}
              </span>

              {/* Step Label */}
              <span className="relative z-10 text-violet-400 text-xs uppercase tracking-[0.2em] font-bold mb-4">
                Step {step.id}
              </span>

              {/* Icon Container */}
              <div className="relative z-10 w-[72px] h-[72px] rounded-2xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform duration-300">
                <step.icon className="text-white text-[1.8rem]" />
              </div>

              {/* Text Content */}
              <h3 className="text-white text-2xl font-bold mt-6">
                {step.title}
              </h3>
              <p className="text-gray-400 text-sm max-w-xs mt-2 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;