import { Plus, Trash2 } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';

interface GenericListSectionProps {
  field: 'achievements' | 'extraActivities';
  placeholder: string;
  buttonText: string;
}

export const GenericListSection = ({ field, placeholder, buttonText }: GenericListSectionProps) => {
  const { data, setData } = useResume();

  const handleAdd = () => {
    setData((prev) => ({
      ...prev,
      [field]: [...prev[field], ''],
    }));
  };

  const handleRemove = (index: number) => {
    setData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index),
    }));
  };

  const handleChange = (index: number, value: string) => {
    setData((prev) => ({
      ...prev,
      [field]: prev[field].map((item, i) => (i === index ? value : item)),
    }));
  };

  return (
    <div className="flex flex-col gap-3 mt-4">
      {data[field].map((item, index) => (
        <div key={index} className="flex items-center gap-3 bg-zinc-50 p-3 rounded-xl border border-zinc-100 group">
          <input
            type="text"
            value={item}
            onChange={(e) => handleChange(index, e.target.value)}
            placeholder={placeholder}
            className="flex-1 bg-transparent border-none focus:ring-0 text-sm font-medium text-zinc-700 p-0"
          />
          <button
            onClick={() => handleRemove(index)}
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
        <span className="text-sm font-semibold">{buttonText}</span>
      </button>
    </div>
  );
};
