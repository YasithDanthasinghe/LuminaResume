import { ResumeData, Theme } from '../types';

export const ExecutiveTemplate = ({ data, theme }: { data: ResumeData; theme: Theme }) => {
  return (
    <div className="p-16 min-h-[29.7cm] flex flex-col gap-10 font-serif" style={{ backgroundColor: theme.background, color: theme.text }}>
      <header className="flex justify-between items-start border-b-8 pb-8" style={{ borderColor: theme.primary }}>
        <div className="flex flex-col gap-2">
          <h1 className="text-6xl font-black tracking-tight" style={{ color: theme.primary }}>{data.personalInfo.fullName}</h1>
          <p className="text-2xl font-light italic opacity-60 tracking-widest uppercase">{data.personalInfo.jobTitle}</p>
        </div>
        <div className="text-right flex flex-col gap-1 text-sm font-medium tracking-wide">
          <p>{data.personalInfo.phone}</p>
          <p>{data.personalInfo.email}</p>
          <p>{data.personalInfo.address}</p>
          <p className="font-bold underline" style={{ color: theme.accent }}>{data.personalInfo.website}</p>
        </div>
      </header>

      <section className="border-b pb-8" style={{ borderColor: theme.primary + '20' }}>
        <h2 className="text-xs font-black uppercase tracking-[0.4em] mb-4 opacity-40">Executive Summary</h2>
        <p className="text-lg leading-relaxed text-slate-700 text-justify italic">{data.personalInfo.summary}</p>
      </section>

      <section>
        <h2 className="text-xs font-black uppercase tracking-[0.4em] mb-8 opacity-40">Professional Milestones</h2>
        <div className="flex flex-col gap-12">
          {data.experience.map((exp) => (
            <div key={exp.id} className="flex flex-col gap-3">
              <div className="flex justify-between items-baseline">
                <h3 className="text-2xl font-black tracking-tight" style={{ color: theme.primary }}>{exp.position}</h3>
                <span className="text-sm font-bold opacity-40 uppercase tracking-widest">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <p className="text-lg font-bold opacity-60">{exp.company} | {exp.location}</p>
              <p className="text-base leading-relaxed opacity-90 mt-2">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-xs font-black uppercase tracking-[0.4em] mb-6 opacity-40">Core Expertise & Education</h2>
        <div className="grid grid-cols-2 gap-12">
          <div className="flex flex-wrap gap-x-4 gap-y-2">
            {data.skills.map(s => (
              <span key={s.id} className="text-sm font-bold uppercase tracking-tight border-b-2" style={{ borderColor: theme.accent + '40' }}>{s.name}</span>
            ))}
          </div>
          <div className="flex flex-col gap-4">
             {data.education.map(edu => (
               <div key={edu.id} className="flex flex-col gap-0.5">
                  <p className="font-bold text-base">{edu.degree}</p>
                  <p className="text-sm opacity-60 uppercase tracking-widest">{edu.school}</p>
               </div>
             ))}
          </div>
        </div>
      </section>
    </div>
  );
};
