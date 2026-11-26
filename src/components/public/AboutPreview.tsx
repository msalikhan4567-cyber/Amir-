import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, User, BookOpen, MapPin, Mail, Award, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SiteSettings } from '../../types';

interface Props {
  settings: SiteSettings;
}

export const AboutPreview: React.FC<Props> = ({ settings }) => {
  const { language, getContent, t } = useLanguage();

  return (
    <section className="py-20 bg-white dark:bg-neutral-950 border-t border-neutral-100 dark:border-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <h2 className="text-xs uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400 mb-2">
            {t('aboutHeading')}
          </h2>
          <p className="text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
            {t('aboutSubheading')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
              {getContent(settings.ownerNameEn, settings.ownerNameBn)} — {getContent(settings.professionEn, settings.professionBn)}
            </h3>

            <div className="prose prose-neutral dark:prose-invert max-w-none text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed whitespace-pre-line">
              {getContent(settings.aboutTextEn, settings.aboutTextBn)}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                    {language === 'bn' ? 'অ্যালগরিদমিক চিন্তাভাবনা' : 'Algorithmic Thinking'}
                  </div>
                  <div className="text-[11px] text-neutral-500">
                    {language === 'bn' ? 'দক্ষ ও নির্ভরযোগ্য কোডিং' : 'Rigorous problem solving'}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/50">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                <div>
                  <div className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                    {language === 'bn' ? 'নিরাপদ ক্লাউড সিস্টেম' : 'Secure Cloud Systems'}
                  </div>
                  <div className="text-[11px] text-neutral-500">
                    {language === 'bn' ? 'ফায়ারবেস ও টাইপস্ক্রিপ্ট' : 'Production Firestore rules'}
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 group transition-colors"
              >
                <span>{t('aboutViewFull')}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Personal Details Card */}
          <div className="lg:col-span-5">
            <div className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60 shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider text-[11px] pb-2 border-b border-neutral-200 dark:border-neutral-800">
                {t('aboutPersonalDetails')}
              </h4>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between py-1 border-b border-neutral-100 dark:border-neutral-800/60">
                  <span className="text-neutral-500">{t('aboutName')}</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {getContent(settings.ownerNameEn, settings.ownerNameBn)}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-neutral-100 dark:border-neutral-800/60">
                  <span className="text-neutral-500">{t('aboutProfession')}</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100 text-right">
                    {getContent(settings.professionEn, settings.professionBn)}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-neutral-100 dark:border-neutral-800/60">
                  <span className="text-neutral-500">{t('aboutLocation')}</span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {getContent(settings.contactLocationEn, settings.contactLocationBn)}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1 border-b border-neutral-100 dark:border-neutral-800/60">
                  <span className="text-neutral-500">{t('aboutEmail')}</span>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    {settings.contactEmail}
                  </a>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-neutral-500">{t('aboutStatus')}</span>
                  <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-semibold text-[10px]">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    {language === 'bn' ? 'উপলব্ধ' : 'Available'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
