import { Plus, Trash2, GripVertical } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { Experience } from '../../types';

export const ExperienceSection = () => {
  const { data, setData } = useResume();

  const handleAdd = () => {
    const newExp: Experience = {
      id: crypto.randomUUID(),
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
    };
    setData((prev) => ({
      ...prev,
      experience: [...prev.experience, newExp],
    }));
  };

  const handleRemove = (id: string) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  };

  const handleChange = (id: string, field: keyof Experience, value: any) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) => 
        exp.id === id ? { ...exp, [field]: value } : exp
      ),
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      {data.experience.map((exp, index) => (
        <div key={exp.id} className="p-4 bg-slate-50 rounded-xl flex flex-col gap-4 relative group">
          <button
            onClick={() => handleRemove(exp.id)}
            className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors"
            title="Remove Experience"
          >
            <Trash2 size={18} />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Experience Entry #{index + 1}</span>
            <div className="h-px flex-1 bg-zinc-200" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="bento-label">Company Name</label>
              <input
                type="text"
                value={exp.company}
                onChange={(e) => handleChange(exp.id, 'company', e.target.value)}
                placeholder="Google"
                className="input-field"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="bento-label">Position Title</label>
              <input
                type="text"
                value={exp.position}
                onChange={(e) => handleChange(exp.id, 'position', e.target.value)}
                placeholder="Software Engineer"
                className="input-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="bento-label">Start Date</label>
              <input
                type="text"
                value={exp.startDate}
                onChange={(e) => handleChange(exp.id, 'startDate', e.target.value)}
                placeholder="MM/YYYY"
                className="input-field"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="bento-label">End Date</label>
              <input
                type="text"
                value={exp.endDate}
                onChange={(e) => handleChange(exp.id, 'endDate', e.target.value)}
                disabled={exp.current}
                placeholder={exp.current ? 'Present' : 'MM/YYYY'}
                className="input-field disabled:bg-zinc-100 disabled:text-zinc-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 py-1">
            <input
              type="checkbox"
              id={`current-${exp.id}`}
              checked={exp.current}
              onChange={(e) => handleChange(exp.id, 'current', e.target.checked)}
              className="w-4 h-4 rounded border-zinc-300 text-black focus:ring-black"
            />
            <label htmlFor={`current-${exp.id}`} className="text-xs text-zinc-500 font-bold uppercase tracking-wider">Present Role</label>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="bento-label">Key Responsibilities</label>
            <textarea
              value={exp.description}
              onChange={(e) => handleChange(exp.id, 'description', e.target.value)}
              rows={4}
              placeholder="Describe your responsibilities and achievements..."
              className="input-field resize-none text-sm h-32"
            />
          </div>
        </div>
      ))}

      <button
        onClick={handleAdd}
        className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center gap-2 text-slate-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/30 transition-all group"
      >
        <Plus size={20} className="group-hover:scale-110 transition-transform" />
        <span className="font-semibold">Add Experience</span>
      </button>
    </div>
  );
};
