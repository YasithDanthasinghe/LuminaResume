import { useState } from 'react';
import { useResume } from '../../context/ResumeContext';
import { 
  ChevronDown, 
  ChevronUp, 
  User, 
  Briefcase, 
  GraduationCap, 
  Code, 
  Globe, 
  Award, 
  Settings,
  Folder,
  Trophy,
  Heart,
  PlusCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';
import { PersonalInfo } from './PersonalInfo';
import { ExperienceSection } from './ExperienceSection';
import { EducationSection } from './EducationSection';
import { SkillsSection } from './SkillsSection';
import { ProjectsSection } from './ProjectsSection';
import { CertificationsSection } from './CertificationsSection';
import { LanguagesSection } from './LanguagesSection';
import { GenericListSection } from './GenericListSection';
import { CustomSectionsEditor } from './CustomSectionsEditor';
import { AdBanner } from '../ads/AdBanner';

const SECTIONS = [
  { id: 'personal', title: 'Personal Info', icon: User, component: PersonalInfo },
  { id: 'experience', title: 'Work Experience', icon: Briefcase, component: ExperienceSection },
  { id: 'education', title: 'Education', icon: GraduationCap, component: EducationSection },
  { id: 'skills', title: 'Skills', icon: Code, component: SkillsSection },
  { id: 'projects', title: 'Projects', icon: Folder, component: ProjectsSection },
  { id: 'certifications', title: 'Certifications', icon: Award, component: CertificationsSection },
  { id: 'languages', title: 'Languages', icon: Globe, component: LanguagesSection },
  { 
    id: 'achievements', 
    title: 'Achievements', 
    icon: Trophy, 
    component: () => <GenericListSection field="achievements" placeholder="e.g. Employee of the Month" buttonText="Add Achievement" /> 
  },
  { 
    id: 'extraActivities', 
    title: 'Extra Activities', 
    icon: Heart, 
    component: () => <GenericListSection field="extraActivities" placeholder="e.g. Volunteer Firefighter" buttonText="Add Activity" /> 
  },
  { id: 'custom', title: 'Custom Sections', icon: PlusCircle, component: CustomSectionsEditor },
];

export const Editor = () => {
  const [activeSection, setActiveSection] = useState<string | null>('personal');

  const toggleSection = (id: string) => {
    setActiveSection(activeSection === id ? null : id);
  };

  return (
    <div className="flex flex-col gap-6 p-6 overflow-y-auto hide-scrollbar h-full no-print bg-zinc-50">
      <div className="flex justify-between items-end mb-2">
        <div className="flex flex-col gap-1">
          <h2 className="text-xl font-bold tracking-tight text-zinc-900">Builder</h2>
          <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">SaaS Dashboard</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">RESUME PROGRESS</span>
          <div className="w-32 h-1 bg-zinc-200 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[85%]" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {SECTIONS.map((section) => {
          const Icon = section.icon;
          const Component = section.component;
          const isOpen = activeSection === section.id;
          const isLarge = section.id === 'personal' || section.id === 'experience' || section.id === 'projects' || section.id === 'custom';

          return (
            <div 
              key={section.id} 
              className={cn(
                "bg-white rounded-[20px] border border-zinc-200 overflow-hidden shadow-sm transition-all duration-500",
                isLarge ? "col-span-2" : "col-span-1",
                isOpen && !isLarge ? "col-span-2" : ""
              )}
            >
              <button
                onClick={() => toggleSection(section.id)}
                className="w-full px-5 py-4 flex items-center justify-between hover:bg-zinc-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    isOpen ? "bg-blue-500" : "bg-zinc-300"
                  )} />
                  <span className={cn(
                    "text-[11px] font-bold uppercase tracking-widest transition-colors",
                    isOpen ? "text-zinc-900" : "text-zinc-400"
                  )}>
                    {section.title}
                  </span>
                </div>
                {isOpen ? <ChevronUp size={14} className="text-zinc-400" /> : <ChevronDown size={14} className="text-zinc-400" />}
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-5 pb-5 pt-0 border-t border-zinc-50">
                      <Component />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
      
      <AdBanner slot="1234567890" />

      {/* AI Enhancement Bento Card */}
      <div className="mt-auto p-4 bg-blue-50 border border-blue-100 rounded-[20px] flex items-center gap-3">
        <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center text-white shrink-0">
          <Settings size={20} />
        </div>
        <div>
          <p className="text-[10px] font-bold text-blue-900 uppercase tracking-widest">AI Enhancement</p>
          <p className="text-[11px] text-blue-700 font-medium">Optimize content for ATS screening</p>
        </div>
      </div>
    </div>
  );
};
