import { motion } from 'framer-motion';
import * as Icons from 'react-icons/fa';
import { FaArrowRight } from 'react-icons/fa';
import { features } from '../data/features';

const Features = () => {
  return (
    <section id="features" className="bg-[#07070f] py-[100px] px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading Block */}
        <div className="text-center mb-16">
          <span className="text-accent uppercase tracking-[0.2em] text-sm font-semibold">
            Features
          </span>
          <h2 className="text-white text-4xl md:text-5xl font-bold mt-4">
            Everything your team needs
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto mt-4 leading-relaxed">
            No bloat. No learning curve. Just the tools that move work forward.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const IconComponent = Icons[feature.icon];
            
            return (
              <motion.div
                key={feature.id}
                initial={{ y: 40, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.5, 
                  delay: index * 0.08, 
                  ease: "easeOut" 
                }}
                style={{ 
                  '--hover-color': `${feature.color}66`, // 40% opacity hex
                  '--glow-color': `${feature.color}1a`  // 10% opacity hex
                }}
                className="group relative bg-[#0d0d18] border border-white/5 rounded-2xl p-8 transition-all duration-300 hover:border-[var(--hover-color)] hover:shadow-[0_0_30px_0_var(--glow-color)]"
              >
                {/* Icon Container */}
                <div 
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  style={{ 
                    backgroundColor: `${feature.color}26`, // 15% opacity
                    color: feature.color 
                  }}
                >
                  {IconComponent && <IconComponent size="1.4rem" />}
                </div>

                {/* Content */}
                <h3 className="text-white text-xl font-semibold mt-5">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm mt-2 leading-relaxed">
                  {feature.description}
                </p>

                {/* Bottom Arrow */}
                <div 
                  className="mt-6 flex items-center gap-2 opacity-0 -translateX-1 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 font-medium text-sm"
                  style={{ color: feature.color }}
                >
                  Learn more <FaArrowRight />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;