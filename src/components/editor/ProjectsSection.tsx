import { Plus, Trash2, ExternalLink } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { Project } from '../../types';

export const ProjectsSection = () => {
  const { data, setData } = useResume();

  const handleAdd = () => {
    const newProject: Project = {
      id: crypto.randomUUID(),
      name: '',
      link: '',
      description: '',
    };
    setData((prev) => ({
      ...prev,
      projects: [...prev.projects, newProject],
    }));
  };

  const handleRemove = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const handleChange = (id: string, field: keyof Project, value: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => 
        p.id === id ? { ...p, [field]: value } : p
      ),
    }));
  };

  return (
    <div className="flex flex-col gap-6 mt-4">
      {data.projects.map((project, index) => (
        <div key={project.id} className="p-4 bg-zinc-50 rounded-xl flex flex-col gap-4 relative group border border-zinc-100">
          <button
            onClick={() => handleRemove(project.id)}
            className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={18} />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Project #{index + 1}</span>
            <div className="h-px flex-1 bg-zinc-200" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="bento-label">Project Name</label>
              <input
                type="text"
                value={project.name}
                onChange={(e) => handleChange(project.id, 'name', e.target.value)}
                placeholder="E-commerce App"
                className="input-field"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="bento-label">Project Link</label>
              <div className="relative">
                <input
                  type="text"
                  value={project.link}
                  onChange={(e) => handleChange(project.id, 'link', e.target.value)}
                  placeholder="github.com/username/repo"
                  className="input-field pr-10"
                />
                <ExternalLink size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-400" />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="bento-label">Description</label>
            <textarea
              value={project.description}
              onChange={(e) => handleChange(project.id, 'description', e.target.value)}
              rows={3}
              placeholder="Describe the technologies used and what you achieved..."
              className="input-field resize-none text-sm"
            />
          </div>
        </div>
      ))}

      <button
        onClick={handleAdd}
        className="w-full py-4 border-2 border-dashed border-zinc-200 rounded-2xl flex items-center justify-center gap-2 text-zinc-500 hover:border-black hover:text-black hover:bg-zinc-100 transition-all group"
      >
        <Plus size={20} className="group-hover:scale-110 transition-transform" />
        <span className="font-semibold">Add Project</span>
      </button>
    </div>
  );
};
