
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  onReset?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, onReset }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#fcfbf7] text-stone-900">
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={onReset}
          >
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold group-hover:scale-110 transition-transform">
              S
            </div>
            <div className="flex flex-col -gap-1">
              <span className="font-display text-lg font-bold tracking-tight text-emerald-900 leading-none">SoilMicrobe AI</span>
              <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest">RPCAU Research</span>
            </div>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={onReset}
              className="text-xs font-bold uppercase tracking-widest text-emerald-700 px-4 py-2 border border-emerald-100 rounded-full hover:bg-emerald-50 transition-all"
            >
              Analyze Field
            </button>
          </div>
        </div>
      </nav>
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-stone-950 text-stone-500 py-16 px-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="mb-8">
            <h5 className="font-display text-2xl text-white mb-2">Rajendra Prasad Central Agricultural University</h5>
            <p className="text-sm text-stone-400">Pusa, Samastipur, Bihar - 848125, India</p>
          </div>
          <div className="w-24 h-px bg-stone-800 mb-8"></div>
          <p className="text-xs leading-relaxed max-w-lg mb-8">
            Empowering sustainable farming through data-driven precision agriculture and advanced bioinformatics.
            All AI predictions are validated against regional climatic datasets.
          </p>
          <p className="text-xs font-bold text-stone-600 uppercase tracking-[0.2em]">
            © 2025 RPCAU • Made with Research Excellence by <span className="text-emerald-500">Toufik Mahata</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
