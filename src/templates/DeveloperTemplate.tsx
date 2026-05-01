import { ResumeData, Theme } from '../types';

export const DeveloperTemplate = ({ data, theme }: { data: ResumeData; theme: Theme }) => {
  return (
    <div className="p-12 min-h-[29.7cm] flex flex-col gap-8 font-mono" style={{ backgroundColor: theme.background, color: theme.text }}>
      <header className="border-b-2 pb-6" style={{ borderColor: theme.primary }}>
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-2">
          <span className="text-blue-500">{'>'}</span> {data.personalInfo.fullName}
        </h1>
        <p className="text-xl opacity-80 mb-4">{'{'} {data.personalInfo.jobTitle} {'}'}</p>
        <div className="flex flex-wrap gap-4 text-sm opacity-60">
          <span>{data.personalInfo.email}</span>
          <span>{data.personalInfo.phone}</span>
          <span>{data.personalInfo.address}</span>
          {data.personalInfo.website && <span className="text-blue-400">{data.personalInfo.website}</span>}
        </div>
      </header>

      <div className="grid grid-cols-12 gap-10">
        <div className="col-span-8 flex flex-col gap-8">
          <section>
            <h2 className="text-lg font-bold border-b mb-4 pb-1 flex items-center gap-2">
              <span className="text-blue-500">##</span> experience
            </h2>
            <div className="flex flex-col gap-8">
              {data.experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-base font-bold text-blue-400">[{exp.company}] {exp.position}</h3>
                    <span className="text-xs opacity-50 underline">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                  </div>
                  <p className="text-sm mt-3 leading-relaxed opacity-80 whitespace-pre-line">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold border-b mb-4 pb-1 flex items-center gap-2">
              <span className="text-blue-500">##</span> education
            </h2>
            <div className="flex flex-col gap-4">
              {data.education.map((edu) => (
                <div key={edu.id} className="text-sm">
                  <p className="font-bold">{edu.degree}</p>
                  <p className="opacity-70">{edu.school} | {edu.endDate}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="col-span-4 flex flex-col gap-8">
          <section>
            <h2 className="text-lg font-bold border-b mb-4 pb-1 flex items-center gap-2">
              <span className="text-blue-500">##</span> summary
            </h2>
            <p className="text-sm leading-relaxed opacity-70 p-4 bg-slate-100 rounded-lg italic select-all border border-slate-200">
              "{data.personalInfo.summary}"
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold border-b mb-4 pb-1 flex items-center gap-2">
              <span className="text-blue-500">##</span> skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill) => (
                <span 
                  key={skill.id} 
                  className="px-2 py-1 text-xs border border-blue-500/30 text-blue-500 rounded bg-blue-500/5 hover:bg-blue-500/10 transition-colors cursor-default"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </section>
          
          <section>
             <h2 className="text-lg font-bold border-b mb-4 pb-1 flex items-center gap-2">
              <span className="text-blue-500">##</span> tech_stack
            </h2>
            <div className="text-[10px] grid grid-cols-5 gap-1 opacity-20">
              {Array.from({length: 40}).map((_, i) => (
                 <div key={i} className="h-4 bg-slate-200 rounded-sm" style={{ opacity: Math.random() }} />
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
