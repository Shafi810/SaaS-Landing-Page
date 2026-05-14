const companies = ["Stripe", "Notion", "Linear", "Vercel", "Loom", "Figma"];
const tickerItems = [
  "99.9% Uptime", "SOC2 Certified", "GDPR Ready", "24/7 Support", 
  "API Access", "Free Migration", "No Credit Card", "Cancel Anytime"
];

const Logos = () => {
  return (
    <section id="logos" className="bg-[#05050a] border-y border-white/5 py-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Header Text */}
        <p className="text-gray-600 text-sm uppercase tracking-[0.2em] mb-8 font-medium">
          Trusted by teams at world-class companies 
        </p>

        {/* Static Company Logos */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-12">
          {companies.map((company) => (
            <span 
              key={company} 
              className="text-xl md:text-2xl font-bold text-[#3a3a4a] hover:text-[#6b6b80] cursor-default transition-colors duration-200"
            >
              {company} 
            </span>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/5 to-transparent mb-10" />

        {/* Infinite Scrolling Ticker */}
        <div className="relative flex overflow-x-hidden group">
          <div className="animate-scroll flex whitespace-nowrap gap-12 items-center">
            {/* First set of items */}
            {tickerItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <span className="text-gray-600 text-xs uppercase tracking-wider font-semibold">
                  {item} 
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-accent" /> {/* Violet dot using v4 accent */}
              </div>
            ))}
            
            {/* Duplicated set for seamless loop */}
            {tickerItems.map((item, idx) => (
              <div key={`dup-${idx}`} className="flex items-center gap-4">
                <span className="text-gray-600 text-xs uppercase tracking-wider font-semibold">
                  {item} 
                </span>
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scoped CSS for the animation */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}} />
    </section>
  );
};

export default Logos;