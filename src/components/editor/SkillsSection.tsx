import { Plus, Trash2, Star } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { Skill } from '../../types';

export const SkillsSection = () => {
  const { data, setData } = useResume();

  const handleAdd = () => {
    const newSkill: Skill = {
      id: crypto.randomUUID(),
      name: '',
      level: 3,
    };
    setData((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill],
    }));
  };

  const handleRemove = (id: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill.id !== id),
    }));
  };

  const handleChange = (id: string, field: keyof Skill, value: any) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((skill) => 
        skill.id === id ? { ...skill, [field]: value } : skill
      ),
    }));
  };

  return (
    <div className="flex flex-col gap-4 mt-2">
      <div className="grid grid-cols-1 gap-2">
        {data.skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-3 bg-zinc-50 p-3 rounded-xl border border-zinc-100 group transition-all">
            <input
              type="text"
              value={skill.name}
              onChange={(e) => handleChange(skill.id, 'name', e.target.value)}
              placeholder="e.g. React"
              className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold text-zinc-700 p-0"
            />
            
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((level) => (
                <button
                  key={level}
                  onClick={() => handleChange(skill.id, 'level', level)}
                  className={`w-3.5 h-3.5 transition-all duration-200 ${
                    level <= skill.level ? 'text-zinc-900 fill-zinc-900' : 'text-zinc-200'
                  }`}
                >
                  <Star size={14} />
                </button>
              ))}
            </div>

            <button
              onClick={() => handleRemove(skill.id)}
              className="text-zinc-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100 ml-2"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={handleAdd}
        className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl flex items-center justify-center gap-2 text-slate-400 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50/30 transition-all group"
      >
        <Plus size={18} />
        <span className="text-sm font-semibold">Add Skill</span>
      </button>
    </div>
  );
};
