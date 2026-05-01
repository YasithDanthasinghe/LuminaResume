import { ResumeData, Theme } from '../types';

export const CreativeTemplate = ({ data, theme }: { data: ResumeData; theme: Theme }) => {
  return (
    <div className="p-0 min-h-[29.7cm] flex flex-col relative" style={{ backgroundColor: theme.background, color: theme.text }}>
      <div className="h-48 w-full relative overflow-hidden" style={{ backgroundColor: theme.primary }}>
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: `radial-gradient(circle at 2px 2px, white 1px, transparent 0)`, backgroundSize: '24px 24px' }} />
        <div className="absolute -bottom-12 left-12 w-48 h-48 rounded-full border-8" style={{ backgroundColor: theme.accent, borderColor: theme.background }} />
      </div>

      <div className="mt-16 px-12 grid grid-cols-12 gap-12">
        <div className="col-span-12 flex flex-col gap-4">
          <h1 className="text-6xl font-black tracking-tighter uppercase italic -ml-1" style={{ color: theme.primary }}>
            {data.personalInfo.fullName}
          </h1>
          <p className="text-2xl font-bold tracking-tight opacity-80" style={{ color: theme.accent }}>
            {data.personalInfo.jobTitle}
          </p>
          <div className="flex gap-6 text-sm font-medium opacity-60">
            <span>{data.personalInfo.email}</span>
            <span>{data.personalInfo.phone}</span>
            <span>{data.personalInfo.address}</span>
          </div>
        </div>

        <div className="col-span-4 flex flex-col gap-10 py-8">
          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-6 inline-block pb-1 border-b-4" style={{ borderColor: theme.accent }}>About</h2>
            <p className="text-sm leading-relaxed text-justify opacity-80">{data.personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-6 inline-block pb-1 border-b-4" style={{ borderColor: theme.accent }}>Expertise</h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span 
                  key={skill.id} 
                  className="px-3 py-1.5 text-xs font-bold rounded-full bg-slate-100 border border-slate-200"
                  style={{ color: theme.primary }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-8 flex flex-col gap-10 py-8">
          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-8 inline-block pb-1 border-b-4" style={{ borderColor: theme.accent }}>Experience</h2>
            <div className="flex flex-col gap-10 border-l-2 pl-8 relative" style={{ borderColor: theme.primary + '20' }}>
              {data.experience.map((exp) => (
                <div key={exp.id} className="relative flex flex-col gap-2">
                  <div className="absolute -left-[41px] top-1.5 w-4 h-4 rounded-full" style={{ backgroundColor: theme.primary }} />
                  <span className="text-xs font-black opacity-40 uppercase tracking-widest">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                  <h3 className="text-xl font-black uppercase tracking-tight" style={{ color: theme.primary }}>{exp.position}</h3>
                  <p className="text-sm font-bold opacity-70" style={{ color: theme.accent }}>{exp.company}</p>
                  <p className="text-sm leading-relaxed mt-2 opacity-80">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xs font-black uppercase tracking-[0.2em] mb-8 inline-block pb-1 border-b-4" style={{ borderColor: theme.accent }}>Education</h2>
            <div className="grid grid-cols-2 gap-8">
              {data.education.map((edu) => (
                <div key={edu.id} className="flex flex-col gap-1">
                  <h3 className="font-black text-sm uppercase" style={{ color: theme.primary }}>{edu.degree}</h3>
                  <p className="text-xs font-bold opacity-60 uppercase">{edu.school}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
