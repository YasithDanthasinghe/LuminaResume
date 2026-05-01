import { ResumeData, Theme } from '../types';

export const CompactTemplate = ({ data, theme }: { data: ResumeData; theme: Theme }) => {
  return (
    <div className="p-8 min-h-[29.7cm] flex flex-col gap-4 text-[10pt]" style={{ backgroundColor: theme.background, color: theme.text }}>
      <header className="flex justify-between items-end border-b-2 pb-3 mb-2" style={{ borderColor: theme.primary }}>
        <div>
          <h1 className="text-3xl font-bold uppercase tracking-tight" style={{ color: theme.primary }}>{data.personalInfo.fullName}</h1>
          <p className="text-sm font-bold opacity-70 italic">{data.personalInfo.jobTitle}</p>
        </div>
        <div className="text-right text-[9pt] opacity-60 leading-tight">
          <p>{data.personalInfo.email} | {data.personalInfo.phone}</p>
          <p>{data.personalInfo.address} | {data.personalInfo.website}</p>
        </div>
      </header>

      <section>
        <p className="italic text-justify border-b border-dashed pb-2 mb-2 border-slate-200">{data.personalInfo.summary}</p>
      </section>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12">
          <h2 className="text-xs font-bold uppercase tracking-widest bg-slate-100 px-2 py-0.5 mb-3 inline-block rounded" style={{ color: theme.primary }}>Experience</h2>
          <div className="flex flex-col gap-4">
            {data.experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between font-bold mb-0.5">
                  <span>{exp.position} @ {exp.company}</span>
                  <span className="text-[9pt] opacity-50">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                </div>
                <p className="leading-tight opacity-80">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12">
          <div className="grid grid-cols-2 gap-8">
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest bg-slate-100 px-2 py-0.5 mb-3 inline-block rounded" style={{ color: theme.primary }}>Education</h2>
              {data.education.map((edu) => (
                <div key={edu.id} className="mb-2">
                  <p className="font-bold">{edu.degree}</p>
                  <p className="opacity-70 text-[9pt]">{edu.school} ({edu.endDate})</p>
                </div>
              ))}
            </section>
            <section>
              <h2 className="text-xs font-bold uppercase tracking-widest bg-slate-100 px-2 py-0.5 mb-3 inline-block rounded" style={{ color: theme.primary }}>Skills</h2>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {data.skills.map((skill) => (
                  <span key={skill.id} className="font-medium underline decoration-blue-200 underline-offset-2">{skill.name}</span>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};
