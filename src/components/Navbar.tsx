import { Download, Layout, Palette, Printer, Share2 } from 'lucide-react';
import { useResume } from '../context/ResumeContext';
import { TEMPLATES, THEMES } from '../constants';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export const Navbar = () => {
  const { template, setTemplate, theme, setTheme } = useResume();
  const [showTemplates, setShowTemplates] = useState(false);
  const [showThemes, setShowThemes] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <nav className="h-16 border-b border-zinc-200 bg-white/80 backdrop-blur-md sticky top-0 z-50 px-6 flex items-center justify-between no-print">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 border-2 border-white rounded-sm"></div>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-zinc-900 tracking-tight text-lg">Lumina</span>
          <span className="px-2 py-0.5 bg-zinc-100 border border-zinc-200 rounded text-[10px] font-bold uppercase tracking-wider text-zinc-500">PRO</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex bg-zinc-100 p-1 rounded-xl border border-zinc-200">
          <div className="relative">
            <button 
              onClick={() => { setShowTemplates(!showTemplates); setShowThemes(false); }}
              className={cn(
                "px-4 py-1.5 rounded-lg text-sm font-medium transition-all",
                showTemplates ? "bg-white shadow-sm text-zinc-900" : "text-zinc-500 hover:text-zinc-900"
              )}
            >
              Template: {TEMPLATES.find(t => t.id === template)?.name}
            </button>
            <AnimatePresence>
              {showTemplates && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full mt-2 left-0 w-64 glass p-2 grid grid-cols-1 gap-1"
                >
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => { setTemplate(t.id); setShowTemplates(false); }}
                      className={cn(
                        "w-full text-left px-4 py-2 rounded-xl text-sm font-medium transition-all",
                        template === t.id ? "bg-black text-white" : "hover:bg-zinc-100 text-zinc-700"
                      )}
                    >
                      {t.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button 
              onClick={() => { setShowThemes(!showThemes); setShowTemplates(false); }}
              className={cn(
                "px-4 py-1.5 rounded-lg text-sm font-medium transition-all",
                showThemes ? "bg-white shadow-sm text-zinc-900" : "text-zinc-500 hover:text-zinc-900"
              )}
            >
              Theme: {theme.name}
            </button>
            <AnimatePresence>
              {showThemes && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full mt-2 right-0 w-64 glass p-3 grid grid-cols-2 gap-2"
                >
                  {THEMES.map((th) => (
                    <button
                      key={th.id}
                      onClick={() => { setTheme(th); setShowThemes(false); }}
                      className={cn(
                        "group relative h-10 rounded-xl overflow-hidden border-2 transition-all p-1",
                        theme.id === th.id ? "border-black" : "border-transparent hover:border-zinc-300"
                      )}
                      style={{ backgroundColor: th.background }}
                    >
                      <div className="flex gap-1 h-full w-full rounded-lg overflow-hidden">
                        <div className="flex-1" style={{ backgroundColor: th.primary }} />
                        <div className="flex-1 opacity-50" style={{ backgroundColor: th.accent }} />
                      </div>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <button 
          onClick={handlePrint}
          className="btn-primary"
        >
          <span>Export PDF</span>
          <Download size={16} />
        </button>
      </div>
    </nav>
  );
};
