import React from 'react';
import { useResume } from '../../context/ResumeContext';

export const PersonalInfo = () => {
  const { data, setData } = useResume();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [name]: value,
      },
    }));
  };

  return (
    <div className="flex flex-col gap-4 mt-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="bento-label">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={data.personalInfo.fullName}
            onChange={handleChange}
            placeholder="John Doe"
            className="input-field"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="bento-label">Job Title</label>
          <input
            type="text"
            name="jobTitle"
            value={data.personalInfo.jobTitle}
            onChange={handleChange}
            placeholder="Software Engineer"
            className="input-field"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-1.5">
          <label className="bento-label">Email Address</label>
          <input
            type="email"
            name="email"
            value={data.personalInfo.email}
            onChange={handleChange}
            placeholder="john@example.com"
            className="input-field"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="bento-label">Phone Number</label>
          <input
            type="text"
            name="phone"
            value={data.personalInfo.phone}
            onChange={handleChange}
            placeholder="+1 (555) 000-0000"
            className="input-field"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="bento-label">Location</label>
        <input
          type="text"
          name="address"
          value={data.personalInfo.address}
          onChange={handleChange}
          placeholder="City, Country"
          className="input-field"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label className="bento-label">Professional Summary</label>
        <textarea
          name="summary"
          value={data.personalInfo.summary}
          onChange={handleChange}
          rows={4}
          placeholder="Briefly describe your career and goals..."
          className="input-field resize-none h-32"
        />
      </div>
    </div>
  );
};
