import React from 'react';

export default function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/10 bg-[#050816] pt-16 pb-8 overflow-hidden">
      {/* Animated SVG Wave */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-0" style={{ transform: 'translateY(-99%)' }}>
        <svg className="relative block w-full h-[100px] md:h-[150px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path fill="#00C2FF" fillOpacity="0.05" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,218.7C672,235,768,245,864,240C960,235,1056,213,1152,197.3C1248,181,1344,171,1392,165.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
          <path fill="#00C2FF" fillOpacity="0.1" d="M0,160L48,165.3C96,171,192,181,288,165.3C384,149,480,107,576,106.7C672,107,768,149,864,154.7C960,160,1056,128,1152,112C1248,96,1344,96,1392,96L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-xl font-bold text-white mb-4 tracking-tight">AquaSmart<span className="text-[#00C2FF]">.</span></h3>
          <p className="text-gray-400 text-sm leading-relaxed">Building a sustainable future, drop by drop through IoT automation.</p>
        </div>
        
        <div>
          <h4 className="font-semibold text-white mb-4">Quick Links</h4>
          <ul className="flex flex-col gap-2">
            <li><a href="#" className="text-gray-400 hover:text-[#00C2FF] transition-colors text-sm">Documentation</a></li>
            <li><a href="#" className="text-gray-400 hover:text-[#00C2FF] transition-colors text-sm">GitHub</a></li>
            <li><a href="#" className="text-gray-400 hover:text-[#00C2FF] transition-colors text-sm">Privacy Policy</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-white mb-4">Contact</h4>
          <p className="text-gray-400 text-sm mb-4">hello@aquasmart.io</p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              <span className="sr-only">Twitter</span>
              𝕏
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-all">
              <span className="sr-only">LinkedIn</span>
              in
            </a>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-white/10 text-center">
        <p className="text-gray-500 text-sm">&copy; 2026 AquaSmart. All rights reserved.</p>
      </div>
    </footer>
  );
}
