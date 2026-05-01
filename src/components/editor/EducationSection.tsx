import { Plus, Trash2 } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { Education } from '../../types';

export const EducationSection = () => {
  const { data, setData } = useResume();

  const handleAdd = () => {
    const newEdu: Education = {
      id: crypto.randomUUID(),
      school: '',
      degree: '',
      location: '',
      startDate: '',
      endDate: '',
      description: '',
    };
    setData((prev) => ({
      ...prev,
      education: [...prev.education, newEdu],
    }));
  };

  const handleRemove = (id: string) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  const handleChange = (id: string, field: keyof Education, value: string) => {
    setData((prev) => ({
      ...prev,
      education: prev.education.map((edu) => 
        edu.id === id ? { ...edu, [field]: value } : edu
      ),
    }));
  };

  return (
    <div className="flex flex-col gap-6">
      {data.education.map((edu, index) => (
        <div key={edu.id} className="p-4 bg-slate-50 rounded-xl flex flex-col gap-4 relative">
          <button
            onClick={() => handleRemove(edu.id)}
            className="absolute top-4 right-4 text-slate-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={18} />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Academic Entry #{index + 1}</span>
            <div className="h-px flex-1 bg-zinc-200" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="bento-label">School / University</label>
            <input
              type="text"
              value={edu.school}
              onChange={(e) => handleChange(edu.id, 'school', e.target.value)}
              placeholder="Harvard University"
              className="input-field"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="bento-label">Degree / Field of Study</label>
            <input
              type="text"
              value={edu.degree}
              onChange={(e) => handleChange(edu.id, 'degree', e.target.value)}
              placeholder="B.Sc. in Computer Science"
              className="input-field"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="bento-label">Year Started</label>
              <input
                type="text"
                value={edu.startDate}
                onChange={(e) => handleChange(edu.id, 'startDate', e.target.value)}
                placeholder="2018"
                className="input-field"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="bento-label">Year Completed</label>
              <input
                type="text"
                value={edu.endDate}
                onChange={(e) => handleChange(edu.id, 'endDate', e.target.value)}
                placeholder="2022"
                className="input-field"
              />
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={handleAdd}
        className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl flex items-center justify-center gap-2 text-slate-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/30 transition-all group"
      >
        <Plus size={20} className="group-hover:scale-110 transition-transform" />
        <span className="font-semibold">Add Education</span>
      </button>
    </div>
  );
};
