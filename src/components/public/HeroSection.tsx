import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Send, Sparkles, Terminal, Code2, Award, Laptop } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { SiteSettings } from '../../types';

interface Props {
  settings: SiteSettings;
}

export const HeroSection: React.FC<Props> = ({ settings }) => {
  const { language, getContent, t } = useLanguage();

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28 bg-gradient-to-b from-neutral-50/50 via-white to-white dark:from-neutral-950 dark:via-neutral-900/60 dark:to-neutral-950">
      {/* Subtle grid background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:28px_28px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Student badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 shadow-sm backdrop-blur-sm text-xs font-semibold text-neutral-800 dark:text-neutral-200">
              <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
              <Terminal className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span>{getContent(settings.professionEn, settings.professionBn)}</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <p className="text-sm md:text-base font-semibold text-neutral-500 dark:text-neutral-400 tracking-wide uppercase">
                {t('heroGreeting')}
              </p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-950 dark:text-white tracking-tight leading-[1.15]">
                {getContent(settings.ownerNameEn, settings.ownerNameBn)}
              </h1>
            </div>

            {/* Tagline / Bio */}
            <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 max-w-2xl font-normal leading-relaxed">
              {getContent(settings.heroTaglineEn, settings.heroTaglineBn)}
            </p>

            {/* Call to actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-950 hover:bg-neutral-800 text-white dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-100 font-semibold text-sm shadow-md transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              >
                <span>{t('heroViewProjects')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 font-semibold text-sm shadow-sm transition-all duration-200 hover:-translate-y-0.5"
              >
                <Send className="w-4 h-4 text-emerald-500" />
                <span>{t('heroContactMe')}</span>
              </Link>
              <a
                href="#resume"
                onClick={e => {
                  e.preventDefault();
                  alert(
                    language === 'bn'
                      ? 'জীবনবৃত্তান্ত ডাউনলোড লিংক অ্যাডমিন প্যানেল থেকে কনফিগারযোগ্য।'
                      : 'Resume document download link can be configured from the Admin Panel settings.'
                  );
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 font-medium text-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{t('heroDownloadResume')}</span>
              </a>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-neutral-200 dark:border-neutral-800">
              <div className="space-y-0.5">
                <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">3+</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">{t('heroQuickStatsYears')}</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">18+</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">{t('heroQuickStatsProjects')}</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">15+</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">{t('heroQuickStatsSkills')}</div>
              </div>
              <div className="space-y-0.5">
                <div className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">5+</div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400">{t('heroQuickStatsAwards')}</div>
              </div>
            </div>
          </div>

          {/* Right Profile Photo Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              {/* Outer soft glow card */}
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500/20 to-blue-500/20 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500" />

              <div className="relative w-72 sm:w-80 md:w-96 rounded-2xl overflow-hidden border border-neutral-200/80 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-2xl p-3">
                <div className="rounded-xl overflow-hidden aspect-[4/5] bg-neutral-100 dark:bg-neutral-800 relative">
                  <img
                    src={settings.profilePhotoUrl}
                    alt={getContent(settings.ownerNameEn, settings.ownerNameBn)}
                    className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-neutral-200/50 dark:border-neutral-800/50 shadow-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-xs font-bold text-neutral-900 dark:text-white">
                          {getContent(settings.ownerNameEn, settings.ownerNameBn)}
                        </div>
                        <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>{language === 'bn' ? 'উপলব্ধ ও সক্রিয়' : 'Open for Opportunities'}</span>
                        </div>
                      </div>
                      <Code2 className="w-5 h-5 text-neutral-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
