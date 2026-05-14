
import { FaLayerGroup, FaTwitter, FaGithub, FaLinkedin, FaInstagram } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Product",
      links: ["Features", "Pricing", "Changelog", "Roadmap", "Status"]
    },
    {
      title: "Company",
      links: ["About", "Blog", "Careers", "Press", "Contact"]
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"]
    }
  ];

  return (
    <footer className="bg-[#03030a] border-t border-white/5 pt-[60px] pb-[30px] px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Top Row Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 text-white text-xl font-bold">
              <FaLayerGroup className="text-accent" />
              <span>Flowly</span>
            </div>
            <p className="text-gray-500 text-sm mt-3 max-w-xs leading-relaxed">
              Built for teams that ship. The unified platform for modern project management.
            </p>
            
            {/* Social Icons */}
            <div className="mt-6 flex gap-3">
              {[FaTwitter, FaGithub, FaLinkedin, FaInstagram].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-9 h-9 bg-[#0d0d18] rounded-lg border border-white/5 flex items-center justify-center text-gray-500 hover:border-accent hover:text-white transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="mt-4 space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors duration-200">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-white/5 w-full mt-16" />

        {/* Bottom Row */}
        <div className="mt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-600 text-xs">
            © {currentYear} Flowly, Inc. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs font-medium">
            Designed and built with React + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;