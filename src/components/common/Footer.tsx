import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Twitter, Facebook, Heart, ArrowUp, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { FirebaseStatusBadge } from './FirebaseStatusBadge';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/80 text-neutral-600 dark:text-neutral-400 text-xs transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Col 1: Bio */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center font-bold text-xs">
                AH
              </div>
              <span className="font-bold text-sm text-neutral-900 dark:text-neutral-100">
                {language === 'bn' ? 'আমির হামজা' : 'Amir Hamza'}
              </span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              {language === 'bn'
                ? 'কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং শিক্ষার্থী ও সফটওয়্যার নির্মাতা। পরিচ্ছন্ন কোড ও বাস্তবভিত্তিক সমস্যা সমাধানে আগ্রহী।'
                : 'Computer Science & Engineering Student & Software Engineer crafting high-performance, accessible digital experiences.'}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:text-neutral-950 dark:hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3 uppercase tracking-wider text-[11px]">
              {language === 'bn' ? 'মূল নেভিগেশন' : 'Navigation'}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navHome')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navAbout')}
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navProjects')}
                </Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navSkills')}
                </Link>
              </li>
              <li>
                <Link to="/education" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navEducation')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Discover & Portal */}
          <div>
            <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3 uppercase tracking-wider text-[11px]">
              {language === 'bn' ? 'পোর্টাল ও সেবা' : 'Portal & Media'}
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/achievements" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navAchievements')}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navGallery')}
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navBlog')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navContact')}
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-blue-600 dark:text-blue-400 hover:underline">
                  {t('userDashTitle')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Direct Info */}
          <div>
            <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3 uppercase tracking-wider text-[11px]">
              {language === 'bn' ? 'নীতি ও যোগাযোগ' : 'Legal & Contact'}
            </h4>
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-neutral-500">
                <MapPin className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span>{language === 'bn' ? 'ঢাকা, বাংলাদেশ' : 'Dhaka, Bangladesh'}</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-500">
                <Mail className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <a href="mailto:amir.hamza@student.portfolio" className="hover:underline">
                  amir.hamza@student.portfolio
                </a>
              </div>
              <div className="pt-2 flex flex-col gap-1.5">
                <Link to="/privacy" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navPrivacy')}
                </Link>
                <Link to="/terms" className="hover:text-neutral-950 dark:hover:text-white transition-colors">
                  {t('navTerms')}
                </Link>
              </div>
              <div className="pt-2">
                <FirebaseStatusBadge />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-neutral-500 text-xs">
            © {new Date().getFullYear()} {language === 'bn' ? 'আমির হামজা' : 'Amir Hamza'}. {t('footerRights')}
          </p>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-neutral-400">
              {t('footerDesignedFor')}
            </span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
              title="Scroll to Top"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
