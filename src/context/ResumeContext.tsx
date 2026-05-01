import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ResumeData, TemplateId, Theme } from '../types';
import { INITIAL_DATA, THEMES } from '../constants';

interface ResumeContextType {
  data: ResumeData;
  setData: React.Dispatch<React.SetStateAction<ResumeData>>;
  template: TemplateId;
  setTemplate: (id: TemplateId) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ResumeContext = createContext<ResumeContextType | undefined>(undefined);

export const ResumeProvider = ({ children }: { children: ReactNode }) => {
  const [data, setData] = useState<ResumeData>(() => {
    const saved = localStorage.getItem('resume-data');
    if (!saved) return INITIAL_DATA;
    try {
      const parsed = JSON.parse(saved);
      // Merge with INITIAL_DATA to ensure new fields are present
      return { ...INITIAL_DATA, ...parsed };
    } catch (e) {
      return INITIAL_DATA;
    }
  });

  const [template, setTemplate] = useState<TemplateId>(() => {
    return (localStorage.getItem('resume-template') as TemplateId) || 'modern';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('resume-theme');
    return saved ? JSON.parse(saved) : THEMES[0];
  });

  // Auto-save to localStorage
  useEffect(() => {
    localStorage.setItem('resume-data', JSON.stringify(data));
  }, [data]);

  useEffect(() => {
    localStorage.setItem('resume-template', template);
  }, [template]);

  useEffect(() => {
    localStorage.setItem('resume-theme', JSON.stringify(theme));
  }, [theme]);

  return (
    <ResumeContext.Provider value={{ data, setData, template, setTemplate, theme, setTheme }}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};
