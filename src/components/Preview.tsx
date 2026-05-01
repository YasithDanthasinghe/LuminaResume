import { useResume } from '../context/ResumeContext';
import { TemplateEngine } from '../templates/TemplateEngine';
import { motion } from 'motion/react';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { useState } from 'react';

export const Preview = () => {
  const { data, template, theme } = useResume();
  const [zoom, setZoom] = useState(0.8);

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.1, 1.2));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.1, 0.4));
  const resetZoom = () => setZoom(0.8);

  return (
    <div className="flex-1 bg-slate-200/50 flex flex-col items-center justify-start overflow-auto p-8 relative hide-scrollbar">
      {/* Zoom Controls */}
      <div className="fixed bottom-8 right-8 flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl shadow-xl border border-slate-200 z-40 no-print">
        <button onClick={handleZoomOut} className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600" title="Zoom Out">
          <ZoomOut size={18} />
        </button>
        <button onClick={resetZoom} className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded-lg text-xs font-bold text-slate-600 transition-colors">
          {Math.round(zoom * 100)}%
        </button>
        <button onClick={handleZoomIn} className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600" title="Zoom In">
          <ZoomIn size={18} />
        </button>
      </div>

      <motion.div
        layout
        id="resume-preview"
        style={{ 
          transform: `scale(${zoom})`, 
          transformOrigin: 'top center',
          width: '21cm', // A4 Width
          minHeight: '29.7cm', // A4 Height
        }}
        className="bg-white shadow-2xl origin-top transition-shadow duration-500 hover:shadow-blue-500/10 mb-20"
      >
        <TemplateEngine templateId={template} data={data} theme={theme} />
      </motion.div>
    </div>
  );
};
