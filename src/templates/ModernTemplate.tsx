import { ResumeData, Theme } from '../types';

export const ModernTemplate = ({ data, theme }: { data: ResumeData; theme: Theme }) => {
  return (
    <div className="p-12 min-h-[29.7cm] flex flex-col gap-8" style={{ backgroundColor: theme.background, color: theme.text }}>
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-bold tracking-tight" style={{ color: theme.primary }}>
          {data.personalInfo.fullName}
        </h1>
        <p className="text-xl font-medium opacity-80" style={{ color: theme.secondary }}>
          {data.personalInfo.jobTitle}
        </p>
        <div className="flex flex-wrap gap-4 text-sm opacity-70 mt-2">
          <span>{data.personalInfo.email}</span>
          <span>{data.personalInfo.phone}</span>
          <span>{data.personalInfo.address}</span>
          {data.personalInfo.website && <span>{data.personalInfo.website}</span>}
        </div>
      </header>

      {data.personalInfo.summary && (
        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-3 border-b pb-1" style={{ borderBottomColor: theme.secondary + '40', color: theme.accent }}>
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed">{data.personalInfo.summary}</p>
        </section>
      )}

      <section>
        <h2 className="text-sm font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ borderBottomColor: theme.secondary + '40', color: theme.accent }}>
          Work Experience
        </h2>
        <div className="flex flex-col gap-6">
          {data.experience.map((exp) => (
            <div key={exp.id} className="flex flex-col gap-1">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-base" style={{ color: theme.primary }}>{exp.position}</h3>
                <span className="text-xs opacity-60 font-medium">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <div className="flex justify-between items-baseline text-sm">
                <span className="font-medium opacity-80">{exp.company}</span>
                <span className="text-xs opacity-60 italic">{exp.location}</span>
              </div>
              <p className="text-sm mt-2 whitespace-pre-line leading-relaxed opacity-90">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-2 gap-8">
        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ borderBottomColor: theme.secondary + '40', color: theme.accent }}>
            Education
          </h2>
          <div className="flex flex-col gap-4">
            {data.education.map((edu) => (
              <div key={edu.id} className="flex flex-col gap-1">
                <h3 className="font-bold text-sm" style={{ color: theme.primary }}>{edu.degree}</h3>
                <p className="text-xs font-medium opacity-80">{edu.school}</p>
                <span className="text-[10px] opacity-60">{edu.startDate} - {edu.endDate}</span>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ borderBottomColor: theme.secondary + '40', color: theme.accent }}>
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((skill) => (
              <span 
                key={skill.id} 
                className="px-2 py-1 text-xs rounded-md"
                style={{ backgroundColor: theme.primary + '10', color: theme.primary }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>

        {data.languages.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ borderBottomColor: theme.secondary + '40', color: theme.accent }}>
              Languages
            </h2>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {data.languages.map((lang) => (
                <div key={lang.id} className="flex flex-col">
                  <span className="text-sm font-bold" style={{ color: theme.primary }}>{lang.name}</span>
                  <span className="text-[10px] opacity-60 uppercase">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {data.certifications.length > 0 && (
          <section>
            <h2 className="text-sm font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ borderBottomColor: theme.secondary + '40', color: theme.accent }}>
              Certifications
            </h2>
            <div className="flex flex-col gap-3">
              {data.certifications.map((cert) => (
                <div key={cert.id} className="flex flex-col">
                  <span className="text-sm font-bold" style={{ color: theme.primary }}>{cert.name}</span>
                  <div className="flex justify-between items-center text-[10px] opacity-60 font-medium">
                    <span>{cert.issuer}</span>
                    <span>{cert.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {data.projects.length > 0 && (
        <section>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ borderBottomColor: theme.secondary + '40', color: theme.accent }}>
            Projects
          </h2>
          <div className="grid grid-cols-2 gap-6">
            {data.projects.map((project) => (
              <div key={project.id} className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm" style={{ color: theme.primary }}>{project.name}</h3>
                  {project.link && (
                    <span className="text-[10px] opacity-40 italic truncate max-w-[150px]">{project.link}</span>
                  )}
                </div>
                <p className="text-xs opacity-80 leading-relaxed">{project.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {(data.achievements.length > 0 || data.extraActivities.length > 0) && (
        <div className="grid grid-cols-2 gap-8">
          {data.achievements.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ borderBottomColor: theme.secondary + '40', color: theme.accent }}>
                Achievements
              </h2>
              <ul className="list-disc list-inside text-xs space-y-1 opacity-80">
                {data.achievements.map((ach, i) => ach && <li key={i}>{ach}</li>)}
              </ul>
            </section>
          )}

          {data.extraActivities.length > 0 && (
            <section>
              <h2 className="text-sm font-bold uppercase tracking-widest mb-4 border-b pb-1" style={{ borderBottomColor: theme.secondary + '40', color: theme.accent }}>
                Extra Activities
              </h2>
              <ul className="list-disc list-inside text-xs space-y-1 opacity-80">
                {data.extraActivities.map((act, i) => act && <li key={i}>{act}</li>)}
              </ul>
            </section>
          )}
        </div>
      )}

      {data.customSections.map((section) => (
        <section key={section.id}>
          <h2 className="text-sm font-bold uppercase tracking-widest mb-3 border-b pb-1" style={{ borderBottomColor: theme.secondary + '40', color: theme.accent }}>
            {section.title}
          </h2>
          <p className="text-xs leading-relaxed whitespace-pre-line opacity-90">{section.content}</p>
        </section>
      ))}
    </div>
  );
};
