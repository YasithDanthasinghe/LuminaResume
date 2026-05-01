import { ResumeData, Theme } from '../types';

export const TwoColumnTemplate = ({ data, theme }: { data: ResumeData; theme: Theme }) => {
  return (
    <div className="grid grid-cols-12 min-h-[29.7cm]" style={{ backgroundColor: theme.background, color: theme.text }}>
      {/* Sidebar */}
      <div className="col-span-4 p-8 flex flex-col gap-8 h-full" style={{ backgroundColor: theme.primary, color: '#FFFFFF' }}>
        <header className="flex flex-col gap-4">
          <h1 className="text-3xl font-bold leading-tight">{data.personalInfo.fullName}</h1>
          <p className="text-sm font-medium opacity-80">{data.personalInfo.jobTitle}</p>
        </header>

        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1 opacity-60">Contact</h2>
          <div className="flex flex-col gap-2 text-sm opacity-90">
            <p>{data.personalInfo.email}</p>
            <p>{data.personalInfo.phone}</p>
            <p>{data.personalInfo.address}</p>
            {data.personalInfo.website && <p>{data.personalInfo.website}</p>}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1 opacity-60">Skills</h2>
          <div className="flex flex-col gap-3">
            {data.skills.map((skill) => (
              <div key={skill.id} className="flex flex-col gap-1">
                <div className="flex justify-between text-xs">
                  <span>{skill.name}</span>
                </div>
                <div className="w-full h-1 bg-white/20 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-white" 
                    style={{ width: `${(skill.level / 5) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {data.languages.length > 0 && (
          <section className="flex flex-col gap-4">
            <h2 className="text-sm font-bold uppercase tracking-widest border-b pb-1 opacity-60">Languages</h2>
            <div className="flex flex-col gap-1 text-sm opacity-90">
              {data.languages.map((lang) => (
                <p key={lang.id}><span className="font-bold">{lang.name}:</span> {lang.proficiency}</p>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Main Content */}
      <div className="col-span-8 p-12 flex flex-col gap-8">
        <section>
          <h2 className="text-xl font-bold mb-4" style={{ color: theme.primary }}>Summary</h2>
          <p className="text-sm leading-relaxed opacity-80">{data.personalInfo.summary}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-6" style={{ color: theme.primary }}>Work Experience</h2>
          <div className="flex flex-col gap-8">
            {data.experience.map((exp) => (
              <div key={exp.id} className="flex flex-col gap-1">
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold text-lg">{exp.position}</h3>
                  <span className="text-xs font-medium opacity-60">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <p className="text-sm font-semibold opacity-70 mb-2">{exp.company}, {exp.location}</p>
                <p className="text-sm leading-relaxed opacity-80">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-6" style={{ color: theme.primary }}>Education</h2>
          <div className="flex flex-col gap-4">
            {data.education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h3 className="font-bold">{edu.degree}</h3>
                  <span className="text-xs font-medium opacity-60">{edu.endDate}</span>
                </div>
                <p className="text-sm opacity-70">{edu.school}, {edu.location}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
