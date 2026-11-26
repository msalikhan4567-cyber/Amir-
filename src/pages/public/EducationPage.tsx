import React, { useEffect, useState } from 'react';
import { GraduationCap, Calendar, Award, MapPin, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { dataService, subscribeToData } from '../../services/dataService';
import { Education } from '../../types';

export const EducationPage: React.FC = () => {
  const { language, getContent, t } = useLanguage();
  const [educationList, setEducationList] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    dataService.getEducation().then(items => {
      setEducationList(items);
      setLoading(false);
    });
    const unsub = subscribeToData('education', () => {
      dataService.getEducation().then(setEducationList);
    });
    return unsub;
  }, []);

  return (
    <div className="py-16 md:py-24 bg-white dark:bg-neutral-950 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>{t('educationHeading')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
            {t('educationSubheading')}
          </h1>
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-neutral-200 dark:border-neutral-800 ml-4 sm:ml-8 pl-6 sm:pl-8 space-y-10">
          {educationList.map(edu => (
            <div key={edu.id} className="relative group">
              {/* Timeline marker */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-5 h-5 rounded-full border-4 border-white dark:border-neutral-950 ${
                  edu.current ? 'bg-emerald-500 ring-4 ring-emerald-500/20' : 'bg-neutral-400 dark:bg-neutral-600'
                }`}
              />

              <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 shadow-sm hover:shadow-md transition-shadow space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.year}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-neutral-200/70 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-bold self-start sm:self-auto">
                    <Award className="w-3 h-3 text-amber-500" />
                    <span>{edu.grade}</span>
                  </span>
                </div>

                <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                  {getContent(edu.degreeEn, edu.degreeBn)}
                </h3>

                <div className="text-xs font-semibold text-neutral-600 dark:text-neutral-400">
                  {getContent(edu.institutionEn, edu.institutionBn)}
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed pt-1">
                  {getContent(edu.descriptionEn, edu.descriptionBn)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
