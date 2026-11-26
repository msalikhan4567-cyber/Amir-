import React from 'react';
import { FileText, CheckCircle } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export const TermsPage: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <div className="py-16 md:py-24 bg-white dark:bg-neutral-950 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <FileText className="w-3.5 h-3.5" />
            <span>{t('navTerms')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
            {language === 'bn' ? 'ব্যবহারের শর্তাবলী ও নিয়মাবলী' : 'Terms & Conditions of Service'}
          </h1>
          <p className="text-xs text-neutral-500">
            {language === 'bn' ? 'সর্বশেষ হালনাগাদ: নভেম্বর ২০২৪' : 'Last Updated: November 2024'}
          </p>
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 space-y-6 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              {language === 'bn' ? '১. সেবার উদ্দেশ্য' : '1. Purpose of Platform'}
            </h2>
            <p>
              {language === 'bn'
                ? 'এই প্ল্যাটফর্মটি আমির হামজার ব্যক্তিগত পোর্টফোলিও, প্রকল্প প্রদর্শনী এবং গবেষণা কার্যক্রম বিনিময়ের উদ্দেশ্যে পরিচালিত।'
                : 'This platform serves as Amir Hamza’s official portfolio, showcasing open-source projects, academic achievements, research publications, and direct communication channels.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              {language === 'bn' ? '২. ব্যবহারকারীর আচরণ ও একাউন্ট নিয়মাবলী' : '2. User Conduct & Security Rules'}
            </h2>
            <p>
              {language === 'bn'
                ? 'অননুমোদিত ডেটা পরিবর্তন, অনধিকার প্রবেশ বা আপত্তিজনক বার্তা প্রেরণের চেষ্টা করলে অ্যাডমিনিস্ট্রেটর কর্তৃক যেকোনো ব্যবহারকারীর অ্যাকাউন্ট স্থগিত (Suspend) বা মুছে ফেলা হতে পারে।'
                : 'Any attempt to bypass security boundaries, spoof identities, or inject malicious payloads will result in immediate account suspension by system administrators.'}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
