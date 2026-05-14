import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';
import { testimonials } from '../data/testimonials';

const Testimonials = () => {
  return (
    <section id="testimonials" className="bg-[#05050a] py-[100px] px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading Block */}
        <div className="text-center mb-16">
          <span className="text-accent uppercase tracking-[0.2em] text-sm font-semibold">
            Testimonials
          </span>
          <h2 className="text-white text-4xl md:text-5xl font-bold mt-4">
            Teams love Flowly
          </h2>
          <p className="text-gray-400 text-lg mt-4">
            Don't take our word for it.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              className="group relative bg-[#0d0d18] border border-white/5 rounded-2xl p-7 transition-all duration-300 hover:border-white/20"
            >
              {/* Decorative Quote Mark */}
              <span className="absolute top-4 right-4 text-6xl text-white/5 font-serif leading-none select-none">
                &ldquo;
              </span>

              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <FaStar key={i} className="text-[#f59e0b] text-[0.9rem]" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-gray-300 text-base leading-relaxed mt-4 italic relative z-10">
                {testimonial.text}
              </p>

              {/* Author Info */}
              <div className="mt-8 flex items-center gap-3">
                <div 
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: testimonial.avatarColor }}
                >
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="text-white font-medium text-sm">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-500 text-xs mt-0.5">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;