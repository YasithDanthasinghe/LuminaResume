import { ResumeData, TemplateId, Theme } from '../types';
import { ModernTemplate } from './ModernTemplate';
import { CorporateTemplate } from './CorporateTemplate';
import { MinimalATSTemplate } from './MinimalATSTemplate';
import { TwoColumnTemplate } from './TwoColumnTemplate';
import { CreativeTemplate } from './CreativeTemplate';
import { ElegantTemplate } from './ElegantTemplate';
import { DeveloperTemplate } from './DeveloperTemplate';
import { StudentTemplate } from './StudentTemplate';
import { ExecutiveTemplate } from './ExecutiveTemplate';
import { CompactTemplate } from './CompactTemplate';

interface TemplateEngineProps {
  templateId: TemplateId;
  data: ResumeData;
  theme: Theme;
}

export const TemplateEngine = ({ templateId, data, theme }: TemplateEngineProps) => {
  switch (templateId) {
    case 'modern':
      return <ModernTemplate data={data} theme={theme} />;
    case 'corporate':
      return <CorporateTemplate data={data} theme={theme} />;
    case 'minimal-ats':
      return <MinimalATSTemplate data={data} theme={theme} />;
    case 'two-column':
      return <TwoColumnTemplate data={data} theme={theme} />;
    case 'creative':
      return <CreativeTemplate data={data} theme={theme} />;
    case 'elegant':
      return <ElegantTemplate data={data} theme={theme} />;
    case 'developer':
      return <DeveloperTemplate data={data} theme={theme} />;
    case 'student':
      return <StudentTemplate data={data} theme={theme} />;
    case 'executive':
      return <ExecutiveTemplate data={data} theme={theme} />;
    case 'compact':
      return <CompactTemplate data={data} theme={theme} />;
    // Fallback while we implement others
    default:
      return <ModernTemplate data={data} theme={theme} />;
  }
};
