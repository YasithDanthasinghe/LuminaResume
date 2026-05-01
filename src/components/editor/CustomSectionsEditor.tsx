import { Plus, Trash2 } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { CustomSection } from '../../types';

export const CustomSectionsEditor = () => {
  const { data, setData } = useResume();

  const handleAdd = () => {
    const newSection: CustomSection = {
      id: crypto.randomUUID(),
      title: 'New Section',
      content: '',
    };
    setData((prev) => ({
      ...prev,
      customSections: [...prev.customSections, newSection],
    }));
  };

  const handleRemove = (id: string) => {
    setData((prev) => ({
      ...prev,
      customSections: prev.customSections.filter((s) => s.id !== id),
    }));
  };

  const handleChange = (id: string, field: keyof CustomSection, value: string) => {
    setData((prev) => ({
      ...prev,
      customSections: prev.customSections.map((s) => 
        s.id === id ? { ...s, [field]: value } : s
      ),
    }));
  };

  return (
    <div className="flex flex-col gap-6 mt-4">
      {data.customSections.map((section, index) => (
        <div key={section.id} className="p-4 bg-zinc-50 rounded-xl flex flex-col gap-4 relative group border border-zinc-100">
          <button
            onClick={() => handleRemove(section.id)}
            className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={18} />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Custom Section #{index + 1}</span>
            <div className="h-px flex-1 bg-zinc-200" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="bento-label">Section Title</label>
            <input
              type="text"
              value={section.title}
              onChange={(e) => handleChange(section.id, 'title', e.target.value)}
              placeholder="e.g. Volunteer Work"
              className="input-field font-bold"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="bento-label">Content</label>
            <textarea
              value={section.content}
              onChange={(e) => handleChange(section.id, 'content', e.target.value)}
              rows={4}
              placeholder="Add details about this section..."
              className="input-field resize-none text-sm h-32"
            />
          </div>
        </div>
      ))}

      <button
        onClick={handleAdd}
        className="w-full py-4 border-2 border-dashed border-zinc-200 rounded-2xl flex items-center justify-center gap-2 text-zinc-500 hover:border-black hover:text-black hover:bg-zinc-100 transition-all group"
      >
        <Plus size={20} className="group-hover:scale-110 transition-transform" />
        <span className="font-semibold">Add Custom Section</span>
      </button>
    </div>
  );
};
