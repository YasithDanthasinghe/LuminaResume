import { ResumeData, Theme } from '../types';

export const MinimalATSTemplate = ({ data, theme }: { data: ResumeData; theme: Theme }) => {
  return (
    <div className="p-12 min-h-[29.7cm] flex flex-col gap-6 font-sans text-[11pt]" style={{ backgroundColor: '#FFFFFF', color: '#000000' }}>
      <header className="text-center">
        <h1 className="text-2xl font-bold uppercase tracking-wide mb-1">{data.personalInfo.fullName}</h1>
        <div className="flex justify-center gap-2 text-sm">
          <span>{data.personalInfo.address}</span> | 
          <span>{data.personalInfo.phone}</span> | 
          <span>{data.personalInfo.email}</span>
        </div>
        {data.personalInfo.website && <div className="text-sm mt-1">{data.personalInfo.website}</div>}
      </header>

      <section>
        <h2 className="text-sm font-bold uppercase border-b border-black mb-2 pb-0.5">Summary</h2>
        <p className="text-sm">{data.personalInfo.summary}</p>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase border-b border-black mb-2 pb-0.5">Experience</h2>
        <div className="flex flex-col gap-4">
          {data.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex justify-between font-bold text-sm">
                <span>{exp.company}</span>
                <span>{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
              </div>
              <div className="flex justify-between font-bold text-sm italic mb-1">
                <span>{exp.position}</span>
                <span>{exp.location}</span>
              </div>
              <p className="text-sm">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase border-b border-black mb-2 pb-0.5">Education</h2>
        {data.education.map((edu) => (
          <div key={edu.id} className="mb-2">
            <div className="flex justify-between font-bold text-sm">
              <span>{edu.school}</span>
              <span>{edu.endDate}</span>
            </div>
            <div className="text-sm italic">{edu.degree}</div>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-sm font-bold uppercase border-b border-black mb-2 pb-0.5">Skills</h2>
        <p className="text-sm">
          <span className="font-bold">Technical Skills:</span> {data.skills.map(s => s.name).join(', ')}
        </p>
      </section>
    </div>
  );
};
