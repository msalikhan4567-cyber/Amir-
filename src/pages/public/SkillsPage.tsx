import React, { useEffect, useState } from 'react';
import { Cpu, Search, Sparkles } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { dataService, subscribeToData } from '../../services/dataService';
import { Skill } from '../../types';
import { SkillsSection } from '../../components/public/SkillsSection';

export const SkillsPage: React.FC = () => {
  const { language, t } = useLanguage();
  const [skills, setSkills] = useState<Skill[]>([]);

  useEffect(() => {
    dataService.getSkills().then(setSkills);
    const unsub = subscribeToData('skills', () => {
      dataService.getSkills().then(setSkills);
    });
    return unsub;
  }, []);

  return (
    <div className="py-12 bg-white dark:bg-neutral-950 transition-colors">
      <SkillsSection skills={skills} />
    </div>
  );
};
