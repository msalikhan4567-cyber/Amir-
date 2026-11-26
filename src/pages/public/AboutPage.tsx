import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { User, Award, BookOpen, Heart, Code2, ArrowRight, Download, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { dataService, subscribeToData } from '../../services/dataService';
import { SiteSettings } from '../../types';
import { initialSiteSettings } from '../../services/mockData';

export const AboutPage: React.FC = () => {
  const { language, getContent, t } = useLanguage();
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);

  useEffect(() => {
    dataService.getSettings().then(setSettings);
    const unsub = subscribeToData('settings', () => {
      dataService.getSettings().then(setSettings);
    });
    return unsub;
  }, []);

  return (
    <div className="py-16 md:py-24 bg-white dark:bg-neutral-950 transition-colors">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <User className="w-3.5 h-3.5" />
            <span>{getContent(settings.ownerNameEn, settings.ownerNameBn)}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
            {t('aboutFullBioTitle')}
          </h1>
          <p className="text-base text-neutral-600 dark:text-neutral-400">
            {getContent(settings.professionEn, settings.professionBn)}
          </p>
        </div>

        {/* Profile Card & Bio Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5 flex justify-center">
            <div className="w-full max-w-sm rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 shadow-xl bg-neutral-50 dark:bg-neutral-900 p-4 space-y-4">
              <div className="aspect-[4/5] rounded-xl overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                <img
                  src={settings.profilePhotoUrl}
                  alt={getContent(settings.ownerNameEn, settings.ownerNameBn)}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-neutral-200 dark:border-neutral-800">
                  <span className="text-neutral-500">{t('aboutName')}</span>
                  <span className="font-bold text-neutral-900 dark:text-neutral-100">
                    {getContent(settings.ownerNameEn, settings.ownerNameBn)}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-neutral-200 dark:border-neutral-800">
                  <span className="text-neutral-500">{t('aboutProfession')}</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100 text-right">
                    {getContent(settings.professionEn, settings.professionBn)}
                  </span>
                </div>
                <div className="flex justify-between py-1.5 border-b border-neutral-200 dark:border-neutral-800">
                  <span className="text-neutral-500">{t('aboutLocation')}</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {getContent(settings.contactLocationEn, settings.contactLocationBn)}
                  </span>
                </div>
                <div className="flex justify-between py-1.5">
                  <span className="text-neutral-500">{t('aboutEmail')}</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {settings.contactEmail}
                  </span>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <Link
                  to="/contact"
                  className="w-full py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-center text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  {t('heroContactMe')}
                </Link>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 space-y-6">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              {language === 'bn' ? 'আমার ব্যাকগ্রাউন্ড ও অনুপ্রেরণা' : 'Background & Motivation'}
            </h2>

            <div className="prose prose-neutral dark:prose-invert text-sm leading-relaxed text-neutral-600 dark:text-neutral-300 space-y-4 whitespace-pre-line">
              {getContent(settings.aboutTextEn, settings.aboutTextBn)}
            </div>

            {/* Philosophy Cards */}
            <div className="pt-4 space-y-4">
              <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                {t('aboutPhilosophyTitle')}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-xs text-neutral-900 dark:text-neutral-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{language === 'bn' ? 'টাইপ-নিরাপত্তা ও আর্কিটেকচার' : 'Type-Safe Architecture'}</span>
                  </div>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    {language === 'bn'
                      ? 'টাইপস্ক্রিপ্ট ও মডুলার কাঠামোর মাধ্যমে বাগহীন ও রক্ষণাবেক্ষণযোগ্য কোড।'
                      : 'Eliminating runtime issues with strict TypeScript and deterministic schemas.'}
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-xs text-neutral-900 dark:text-neutral-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{language === 'bn' ? 'ব্যবহারকারী-বান্ধব ডিজাইন' : 'Zero-Jank UX'}</span>
                  </div>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    {language === 'bn'
                      ? 'মসৃণ ইন্টারঅ্যাকশন, এক্সেসিবিলিটি এবং দ্রুত লোডিং নিশ্চিত করা।'
                      : 'Sub-second rendering, instant feedback, and accessible interfaces.'}
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-xs text-neutral-900 dark:text-neutral-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{language === 'bn' ? 'উন্মুক্ত সোর্স অবদান' : 'Open Source Spirit'}</span>
                  </div>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    {language === 'bn'
                      ? 'জ্ঞান ভাগাভাগি এবং কমিউনিটি চালিত প্রকল্পের প্রতি দৃঢ় বিশ্বাস।'
                      : 'Sharing knowledge and developing accessible tools for the developer community.'}
                  </p>
                </div>

                <div className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50 space-y-1">
                  <div className="flex items-center gap-2 font-bold text-xs text-neutral-900 dark:text-neutral-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>{language === 'bn' ? 'অবিরাম নতুন কিছু শেখা' : 'Continuous Learning'}</span>
                  </div>
                  <p className="text-[11px] text-neutral-500 leading-relaxed">
                    {language === 'bn'
                      ? 'প্রতিদিন নতুন প্রযুক্তি, গবেষণা পেপার এবং অ্যালগরিদম শেখার আগ্রহ।'
                      : 'Constantly exploring cutting-edge distributed backends and AI paradigms.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
