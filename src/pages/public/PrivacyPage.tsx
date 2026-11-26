import React from 'react';
import { Shield, Lock, Eye, FileText } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

export const PrivacyPage: React.FC = () => {
  const { language, t } = useLanguage();

  return (
    <div className="py-16 md:py-24 bg-white dark:bg-neutral-950 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <Shield className="w-3.5 h-3.5" />
            <span>{t('navPrivacy')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
            {language === 'bn' ? 'গোপনীয়তা ও নিরাপত্তা নীতি' : 'Privacy & Security Policy'}
          </h1>
          <p className="text-xs text-neutral-500">
            {language === 'bn' ? 'সর্বশেষ হালনাগাদ: নভেম্বর ২০২৪' : 'Last Updated: November 2024'}
          </p>
        </div>

        <div className="prose prose-neutral dark:prose-invert max-w-none text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 space-y-6 leading-relaxed">
          <section className="space-y-2">
            <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              {language === 'bn' ? '১. তথ্যের সংগ্রহ ও ব্যবহার' : '1. Information Collection & Usage'}
            </h2>
            <p>
              {language === 'bn'
                ? 'আমির হামজার ব্যক্তিগত ওয়েবসাইটে আপনি যখন নিবন্ধন করেন বা যোগাযোগ ফর্মের মাধ্যমে বার্তা পাঠান, তখন আপনার নাম, ইমেইল ঠিকানা এবং বার্তার বিষয়বস্তু সুরক্ষিত ফায়ারবেস ডেটাবেসে সংরক্ষিত হয়।'
                : 'When you register an account or submit inquiries through the contact form on Amir Hamza’s personal portfolio, we collect your name, email address, and message content stored securely within Cloud Firestore.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              {language === 'bn' ? '২. ডেটাবেস নিরাপত্তা ও রুলস' : '2. Firestore Security Rules & Access Control'}
            </h2>
            <p>
              {language === 'bn'
                ? 'আমরা রোল-বেসড এক্সেস কন্ট্রোল (RBAC) অনুসরণ করি। কোনো সাধারণ ব্যবহারকারী অন্য ব্যবহারকারীর ব্যক্তিগত বার্তা বা প্রোফাইল অ্যাক্সেস করতে পারেন না।'
                : 'We enforce strict Role-Based Access Control (RBAC). Standard users are cryptographically restricted from accessing another user’s messages, profile records, or administrative settings.'}
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100">
              {language === 'bn' ? '৩. তৃতীয় পক্ষের সাথে তথ্য শেয়ার না করা' : '3. Zero Third-Party Sharing'}
            </h2>
            <p>
              {language === 'bn'
                ? 'আপনার ব্যক্তিগত তথ্য কোনো বিজ্ঞাপনদাতা কিংবা তৃতীয় পক্ষের সাথে কখনোই বিক্রি বা শেয়ার করা হয় না।'
                : 'Your contact information, email, or messages are never shared or sold to marketing aggregators or third parties.'}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
