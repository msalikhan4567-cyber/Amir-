import React, { useEffect, useState } from 'react';
import { Award, Trophy, Calendar, CheckCircle, ExternalLink, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useLanguage } from '../../i18n/LanguageContext';
import { dataService, subscribeToData } from '../../services/dataService';
import { Achievement } from '../../types';

export const AchievementsPage: React.FC = () => {
  const { language, getContent, t } = useLanguage();
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  useEffect(() => {
    dataService.getAchievements().then(setAchievements);
    const unsub = subscribeToData('achievements', () => {
      dataService.getAchievements().then(setAchievements);
    });
    return unsub;
  }, []);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch {
      // ignore
    }
  };

  return (
    <div className="py-16 md:py-24 bg-white dark:bg-neutral-950 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <Trophy className="w-3.5 h-3.5" />
            <span>{t('achievementsHeading')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
            {t('achievementsSubheading')}
          </h1>
          <p className="text-xs text-neutral-500 pt-1">
            <button
              onClick={triggerConfetti}
              className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold hover:underline"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'উদযাপন করুন (কনফেটি)' : 'Celebrate milestones (Confetti)'}</span>
            </button>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map(item => (
            <div
              key={item.id}
              className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 shadow-sm hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.date}</span>
                  </span>
                  {item.badge && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300">
                      {item.badge}
                    </span>
                  )}
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-neutral-800 text-amber-500 shadow-sm shrink-0 border border-neutral-200 dark:border-neutral-700">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
                      {getContent(item.titleEn, item.titleBn)}
                    </h3>
                    <div className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      {getContent(item.issuerEn, item.issuerBn)}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {getContent(item.descriptionEn, item.descriptionBn)}
                </p>
              </div>

              {item.certificateUrl && (
                <div className="pt-2">
                  <a
                    href={item.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-neutral-100 hover:text-emerald-600"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{t('achievementsViewCert')}</span>
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
