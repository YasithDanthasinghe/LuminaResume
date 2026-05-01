import { ResumeData, Theme } from '../types';

export const ElegantTemplate = ({ data, theme }: { data: ResumeData; theme: Theme }) => {
  return (
    <div className="p-20 min-h-[29.7cm] flex flex-col gap-12 font-serif text-center" style={{ backgroundColor: theme.background, color: theme.text }}>
      <header className="flex flex-col gap-4 items-center">
        <h1 className="text-5xl font-light tracking-[0.2em] uppercase" style={{ color: theme.primary }}>
          {data.personalInfo.fullName}
        </h1>
        <div className="h-px w-24 bg-slate-300" style={{ backgroundColor: theme.accent }} />
        <p className="text-lg font-medium tracking-widest uppercase opacity-60">
          {data.personalInfo.jobTitle}
        </p>
        <div className="flex justify-center gap-6 text-sm tracking-wide opacity-50 italic">
          <span>{data.personalInfo.email}</span>
          <span>•</span>
          <span>{data.personalInfo.phone}</span>
          <span>•</span>
          <span>{data.personalInfo.address}</span>
        </div>
      </header>

      <section className="max-w-2xl mx-auto">
        <p className="text-base leading-relaxed italic opacity-80">{data.personalInfo.summary}</p>
      </section>

      <section className="text-left">
        <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-center mb-10 border-b pb-4 opacity-40">Professional Experience</h2>
        <div className="flex flex-col gap-12">
          {data.experience.map((exp) => (
            <div key={exp.id} className="grid grid-cols-12 gap-8 items-start">
              <div className="col-span-3 text-right">
                <span className="text-xs font-bold uppercase tracking-widest opacity-40">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <div className="col-span-9 flex flex-col gap-2 border-l border-slate-100 pl-8" style={{ borderLeftColor: theme.accent + '30' }}>
                <h3 className="text-xl font-medium tracking-tight" style={{ color: theme.primary }}>{exp.position}</h3>
                <p className="text-sm font-bold opacity-60 uppercase">{exp.company}</p>
                <p className="text-sm leading-relaxed mt-2 opacity-80">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-16 text-left mt-10">
        <section>
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-8 border-b pb-4 opacity-40 text-center">Education</h2>
          <div className="flex flex-col gap-6">
            {data.education.map((edu) => (
              <div key={edu.id} className="text-center">
                <h3 className="font-medium text-lg" style={{ color: theme.primary }}>{edu.degree}</h3>
                <p className="text-sm opacity-60 capitalize mt-1">{edu.school}</p>
                <p className="text-xs opacity-40 mt-1">{edu.endDate}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-8 border-b pb-4 opacity-40 text-center">Core Strengths</h2>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {data.skills.map((skill) => (
              <span 
                key={skill.id} 
                className="text-sm font-medium tracking-wide"
                style={{ color: theme.primary }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      </div>

      {data.projects.length > 0 && (
        <section className="text-left mt-10">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-center mb-10 border-b pb-4 opacity-40">Featured Projects</h2>
          <div className="grid grid-cols-2 gap-12">
            {data.projects.map((project) => (
              <div key={project.id} className="flex flex-col gap-2">
                <h3 className="text-lg font-medium tracking-tight" style={{ color: theme.primary }}>{project.name}</h3>
                {project.link && <p className="text-[10px] opacity-40 italic tracking-wider">{project.link}</p>}
                <p className="text-sm opacity-80 leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {(data.certifications.length > 0 || data.languages.length > 0) && (
        <div className="grid grid-cols-2 gap-16 text-left mt-10">
          {data.certifications.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-8 border-b pb-4 opacity-40 text-center">Certifications</h2>
              <div className="flex flex-col gap-4 text-center">
                {data.certifications.map(c => (
                  <div key={c.id}>
                    <p className="text-base font-medium" style={{ color: theme.primary }}>{c.name}</p>
                    <p className="text-xs opacity-50 uppercase tracking-widest">{c.issuer} • {c.date}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
          {data.languages.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-[0.3em] mb-8 border-b pb-4 opacity-40 text-center">Languages</h2>
              <div className="flex flex-wrap justify-center gap-6">
                {data.languages.map(l => (
                  <div key={l.id} className="text-center">
                    <p className="text-base font-medium" style={{ color: theme.primary }}>{l.name}</p>
                    <p className="text-[10px] opacity-40 uppercase tracking-[0.2em]">{l.proficiency}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {data.customSections.map(s => (
        <section key={s.id} className="text-left mt-10">
          <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-center mb-8 border-b pb-4 opacity-40">{s.title}</h2>
          <p className="text-sm text-center leading-relaxed whitespace-pre-line opacity-80 max-w-2xl mx-auto">{s.content}</p>
        </section>
      ))}
    </div>
  );
};
