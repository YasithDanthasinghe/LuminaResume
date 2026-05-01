import { Plus, Trash2 } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { Language } from '../../types';

export const LanguagesSection = () => {
  const { data, setData } = useResume();

  const handleAdd = () => {
    const newLang: Language = {
      id: crypto.randomUUID(),
      name: '',
      proficiency: 'Native',
    };
    setData((prev) => ({
      ...prev,
      languages: [...prev.languages, newLang],
    }));
  };

  const handleRemove = (id: string) => {
    setData((prev) => ({
      ...prev,
      languages: prev.languages.filter((l) => l.id !== id),
    }));
  };

  const handleChange = (id: string, field: keyof Language, value: string) => {
    setData((prev) => ({
      ...prev,
      languages: prev.languages.map((l) => 
        l.id === id ? { ...l, [field]: value } : l
      ),
    }));
  };

  return (
    <div className="flex flex-col gap-4 mt-4">
      {data.languages.map((lang) => (
        <div key={lang.id} className="flex items-center gap-3 bg-zinc-50 p-3 rounded-xl border border-zinc-100 group">
          <input
            type="text"
            value={lang.name}
            onChange={(e) => handleChange(lang.id, 'name', e.target.value)}
            placeholder="e.g. English"
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-bold text-zinc-700 p-0"
          />
          
          <select
            value={lang.proficiency}
            onChange={(e) => handleChange(lang.id, 'proficiency', e.target.value)}
            className="bg-white border border-zinc-200 rounded-lg px-2 py-1 text-xs font-medium focus:ring-black"
          >
            <option value="Native">Native</option>
            <option value="Fluent">Fluent</option>
            <option value="Professional">Professional</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Beginner">Beginner</option>
          </select>

          <button
            onClick={() => handleRemove(lang.id)}
            className="text-zinc-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      <button
        onClick={handleAdd}
        className="w-full py-3 border-2 border-dashed border-zinc-200 rounded-xl flex items-center justify-center gap-2 text-zinc-400 hover:border-black hover:text-black hover:bg-zinc-100 transition-all group mt-2"
      >
        <Plus size={16} className="group-hover:scale-110 transition-transform" />
        <span className="text-sm font-semibold">Add Language</span>
      </button>
    </div>
  );
};
