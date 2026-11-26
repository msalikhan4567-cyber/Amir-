import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

export const NotFoundPage: React.FC = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-4">
        <div className="text-6xl font-extrabold text-neutral-900 dark:text-white">404</div>
        <h1 className="text-xl font-bold text-neutral-800 dark:text-neutral-200">
          {language === 'bn' ? 'পৃষ্ঠাটি পাওয়া যায়নি' : 'Page Not Found'}
        </h1>
        <p className="text-xs text-neutral-500">
          {language === 'bn'
            ? 'আপনি যে পৃষ্ঠাটি খুঁজছেন তা স্থানান্তরিত বা মুছে ফেলা হয়েছে।'
            : 'The page you are looking for might have been removed or relocated.'}
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90"
          >
            <Home className="w-4 h-4" />
            <span>{language === 'bn' ? 'হোমে ফিরুন' : 'Return Home'}</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
