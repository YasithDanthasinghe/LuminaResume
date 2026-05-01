import { ResumeData, Theme } from '../types';

export const CorporateTemplate = ({ data, theme }: { data: ResumeData; theme: Theme }) => {
  return (
    <div className="p-16 min-h-[29.7cm] flex flex-col gap-10 font-serif" style={{ backgroundColor: theme.background, color: theme.text }}>
      <header className="text-center border-b pb-8" style={{ borderColor: theme.primary + '20' }}>
        <h1 className="text-5xl font-black uppercase tracking-tight mb-2" style={{ color: theme.primary }}>
          {data.personalInfo.fullName}
        </h1>
        <div className="flex justify-center gap-4 text-xs font-bold tracking-widest uppercase opacity-60">
          <span>{data.personalInfo.address}</span>
          <span>•</span>
          <span>{data.personalInfo.phone}</span>
          <span>•</span>
          <span>{data.personalInfo.email}</span>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-8 flex flex-col gap-8">
          <section>
            <h2 className="text-lg font-black uppercase border-b-2 mb-4 pb-1" style={{ color: theme.primary, borderColor: theme.primary }}>
              Experience
            </h2>
            <div className="flex flex-col gap-8">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between font-bold mb-1">
                    <h3 className="text-lg uppercase">{exp.position}</h3>
                    <span>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <div className="flex justify-between text-sm italic opacity-80 mb-2">
                    <span>{exp.company}</span>
                    <span>{exp.location}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-justify">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-black uppercase border-b-2 mb-4 pb-1" style={{ color: theme.primary, borderColor: theme.primary }}>
              Education
            </h2>
            <div className="flex flex-col gap-4">
              {data.education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between font-bold">
                    <h3 className="uppercase">{edu.degree}</h3>
                    <span>{edu.endDate}</span>
                  </div>
                  <p className="text-sm opacity-80">{edu.school} | {edu.location}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-4 flex flex-col gap-8">
          <section>
            <h2 className="text-lg font-black uppercase border-b-2 mb-4 pb-1" style={{ color: theme.primary, borderColor: theme.primary }}>
              Summary
            </h2>
            <p className="text-sm leading-relaxed">{data.personalInfo.summary}</p>
          </section>

          <section>
            <h2 className="text-lg font-black uppercase border-b-2 mb-4 pb-1" style={{ color: theme.primary, borderColor: theme.primary }}>
              Expertise
            </h2>
            <div className="grid grid-cols-1 gap-2">
              {data.skills.map((skill) => (
                <div key={skill.id} className="flex justify-between items-center text-sm">
                  <span>{skill.name}</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div 
                        key={i} 
                        className="w-1.5 h-1.5 rotate-45"
                        style={{ backgroundColor: i <= skill.level ? theme.primary : theme.primary + '20' }}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {data.languages.length > 0 && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 mb-4 pb-1" style={{ color: theme.primary, borderColor: theme.primary }}>
                Languages
              </h2>
              <div className="flex flex-col gap-1 text-sm">
                {data.languages.map((lang) => (
                  <p key={lang.id}><span className="font-bold">{lang.name}:</span> {lang.proficiency}</p>
                ))}
              </div>
            </section>
          )}

          {data.achievements.length > 0 && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 mb-4 pb-1" style={{ color: theme.primary, borderColor: theme.primary }}>
                Achievements
              </h2>
              <ul className="list-disc list-inside text-sm space-y-1 opacity-80">
                {data.achievements.map((ach, i) => ach && <li key={i}>{ach}</li>)}
              </ul>
            </section>
          )}

          {data.extraActivities.length > 0 && (
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 mb-4 pb-1" style={{ color: theme.primary, borderColor: theme.primary }}>
                Activities
              </h2>
              <ul className="list-disc list-inside text-sm space-y-1 opacity-80">
                {data.extraActivities.map((act, i) => act && <li key={i}>{act}</li>)}
              </ul>
            </section>
          )}
        </div>
      </div>

      {data.projects.length > 0 && (
        <section>
          <h2 className="text-lg font-black uppercase border-b-2 mb-4 pb-1" style={{ color: theme.primary, borderColor: theme.primary }}>
            Key Projects
          </h2>
          <div className="grid grid-cols-2 gap-10">
            {data.projects.map(project => (
              <div key={project.id}>
                <div className="flex justify-between font-bold mb-1">
                  <h3 className="uppercase">{project.name}</h3>
                  {project.link && <span className="text-[10px] opacity-40">{project.link}</span>}
                </div>
                <p className="text-sm opacity-80 text-justify leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {data.customSections.map(s => (
        <section key={s.id}>
          <h2 className="text-lg font-black uppercase border-b-2 mb-4 pb-1" style={{ color: theme.primary, borderColor: theme.primary }}>
            {s.title}
          </h2>
          <p className="text-sm leading-relaxed whitespace-pre-line text-justify">{s.content}</p>
        </section>
      ))}
    </div>
  );
};
