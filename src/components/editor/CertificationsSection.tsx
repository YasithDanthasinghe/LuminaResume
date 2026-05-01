import { Plus, Trash2 } from 'lucide-react';
import { useResume } from '../../context/ResumeContext';
import { Certification } from '../../types';

export const CertificationsSection = () => {
  const { data, setData } = useResume();

  const handleAdd = () => {
    const newCert: Certification = {
      id: crypto.randomUUID(),
      name: '',
      issuer: '',
      date: '',
    };
    setData((prev) => ({
      ...prev,
      certifications: [...prev.certifications, newCert],
    }));
  };

  const handleRemove = (id: string) => {
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  const handleChange = (id: string, field: keyof Certification, value: string) => {
    setData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => 
        c.id === id ? { ...c, [field]: value } : c
      ),
    }));
  };

  return (
    <div className="flex flex-col gap-6 mt-4">
      {data.certifications.map((cert, index) => (
        <div key={cert.id} className="p-4 bg-zinc-50 rounded-xl flex flex-col gap-4 relative group border border-zinc-100">
          <button
            onClick={() => handleRemove(cert.id)}
            className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 transition-colors"
          >
            <Trash2 size={18} />
          </button>
          
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-black text-zinc-300 uppercase tracking-widest">Certification #{index + 1}</span>
            <div className="h-px flex-1 bg-zinc-200" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5 col-span-2">
              <label className="bento-label">Certification Name</label>
              <input
                type="text"
                value={cert.name}
                onChange={(e) => handleChange(cert.id, 'name', e.target.value)}
                placeholder="AWS Certified Solutions Architect"
                className="input-field"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="bento-label">Issuing Organization</label>
              <input
                type="text"
                value={cert.issuer}
                onChange={(e) => handleChange(cert.id, 'issuer', e.target.value)}
                placeholder="Amazon Web Services"
                className="input-field"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="bento-label">Date Earned</label>
              <input
                type="text"
                value={cert.date}
                onChange={(e) => handleChange(cert.id, 'date', e.target.value)}
                placeholder="MM/YYYY"
                className="input-field"
              />
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={handleAdd}
        className="w-full py-4 border-2 border-dashed border-zinc-200 rounded-2xl flex items-center justify-center gap-2 text-zinc-500 hover:border-black hover:text-black hover:bg-zinc-100 transition-all group"
      >
        <Plus size={20} className="group-hover:scale-110 transition-transform" />
        <span className="font-semibold">Add Certification</span>
      </button>
    </div>
  );
};
