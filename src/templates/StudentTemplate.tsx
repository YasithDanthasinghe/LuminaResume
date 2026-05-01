import { ResumeData, Theme } from '../types';

export const StudentTemplate = ({ data, theme }: { data: ResumeData; theme: Theme }) => {
  return (
    <div className="p-12 min-h-[29.7cm] flex flex-col gap-8" style={{ backgroundColor: theme.background, color: theme.text }}>
      <header className="flex flex-col items-center text-center gap-2 pb-8 border-b-4" style={{ borderColor: theme.primary }}>
        <h1 className="text-4xl font-black uppercase tracking-tight" style={{ color: theme.primary }}>{data.personalInfo.fullName}</h1>
        <div className="flex gap-4 text-xs font-bold uppercase tracking-widest opacity-40">
           <span>{data.personalInfo.address}</span>
           <span>•</span>
           <span>{data.personalInfo.email}</span>
           <span>•</span>
           <span>{data.personalInfo.phone}</span>
        </div>
      </header>

      <div className="flex flex-col gap-10">
        <section>
          <h2 className="text-sm font-black uppercase tracking-widest mb-4 inline-block bg-black text-white px-3 py-1" style={{ backgroundColor: theme.primary }}>Education</h2>
          <div className="flex flex-col gap-6">
            {data.education.map((edu) => (
              <div key={edu.id} className="border-l-4 pl-4" style={{ borderColor: theme.accent }}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-lg">{edu.school}</h3>
                  <span className="text-sm font-bold opacity-40">{edu.startDate} - {edu.endDate}</span>
                </div>
                <p className="font-bold opacity-70 underline underline-offset-4 decoration-2" style={{ decorationColor: theme.accent }}>{edu.degree}</p>
                <p className="text-sm mt-3 opacity-80">{edu.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-widest mb-4 inline-block bg-black text-white px-3 py-1" style={{ backgroundColor: theme.primary }}>Projects & Skills</h2>
          <div className="grid grid-cols-2 gap-8">
            <div className="flex flex-wrap gap-2">
              {data.skills.map(s => (
                <span key={s.id} className="px-3 py-1 bg-slate-100 text-xs font-bold rounded" style={{ color: theme.primary }}>{s.name}</span>
              ))}
            </div>
            <p className="text-sm italic opacity-70 leading-relaxed">
              {data.personalInfo.summary}
            </p>
          </div>
        </section>

        <section>
          <h2 className="text-sm font-black uppercase tracking-widest mb-4 inline-block bg-black text-white px-3 py-1" style={{ backgroundColor: theme.primary }}>Experience / Internships</h2>
          <div className="flex flex-col gap-6">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold text-base mb-1">
                  <span>{exp.position} | {exp.company}</span>
                  <span className="opacity-40 text-sm">{exp.startDate} - {exp.endDate}</span>
                </div>
                <p className="text-sm opacity-80">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
