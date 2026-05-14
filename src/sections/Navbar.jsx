import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLayerGroup } from 'react-icons/fa';
import { HiMenuAlt3, HiX } from 'react-icons/hi';

const navLinks = [
  { name: 'Features', to: 'features' },
  { name: 'How it Works', to: 'how-it-works' },
  { name: 'Pricing', to: 'pricing' },
  { name: 'FAQ', to: 'faq' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle background change on scroll 
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-in-out ${
        scrolled 
          ? 'bg-[#05050a] border-b border-[#ffffff0f] backdrop-blur-md py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* Left Side: Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="bg-accent p-2 rounded-lg"> {/*  */}
            <FaLayerGroup className="text-white text-lg" />
          </div>
          <span className="text-white font-bold text-xl tracking-tight font-plus-jakarta">
            Flowly
          </span>
        </div>

        {/* Center: Desktop Nav  */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              spy={true}
              smooth={true}
              offset={-80}
              duration={500}
              activeClass="text-white"
              className="text-gray-400 hover:text-white cursor-pointer transition-colors duration-200 text-sm font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Side: Actions */}
        <div className="flex items-center gap-6">
          {/* Placeholder for DarkModeToggle */}
          <div className="w-5 h-5 rounded-full border border-white/10 hidden sm:block" />

          <a href="#login" className="hidden md:block text-gray-400 hover:text-white transition-colors text-sm">
            Log in
          </a>

          <button className="bg-violet-600 hover:bg-violet-500 text-white rounded-full px-5 py-2 text-sm font-medium transition-all">
            Get Started <span className="hidden sm:inline">Free</span>
          </button>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer  */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-[#0d0d14] border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  spy={true}
                  smooth={true}
                  offset={-80}
                  duration={500}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-300 py-3 border-b border-white/5 text-base font-medium"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 pb-2">
                <a href="#login" className="text-gray-400 text-sm">Already have an account? Log in</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;