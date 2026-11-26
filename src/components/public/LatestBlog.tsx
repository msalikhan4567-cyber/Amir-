import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { BlogPost } from '../../types';

interface Props {
  posts: BlogPost[];
}

export const LatestBlog: React.FC<Props> = ({ posts }) => {
  const { language, getContent, t } = useLanguage();
  const displayPosts = posts.filter(p => p.published).slice(0, 3);

  return (
    <section className="py-20 bg-neutral-50/50 dark:bg-neutral-900/40 border-t border-neutral-200 dark:border-neutral-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-xs uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400 mb-2">
              {t('blogHeading')}
            </h2>
            <p className="text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
              {t('blogSubheading')}
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 group transition-colors self-start md:self-auto"
          >
            <span>{language === 'bn' ? 'সকল নিবন্ধ দেখুন' : 'View All Articles'}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {displayPosts.map(post => (
            <article
              key={post.id}
              className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-[16/9] w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                <img
                  src={post.coverImage}
                  alt={getContent(post.titleEn, post.titleBn)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-[11px] text-neutral-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{post.createdAt.split('T')[0]}</span>
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                    <Link to={`/blog/${post.slug || post.id}`}>
                      {getContent(post.titleEn, post.titleBn)}
                    </Link>
                  </h3>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {getContent(post.summaryEn, post.summaryBn)}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    to={`/blog/${post.slug || post.id}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"
                  >
                    <span>{t('blogReadArticle')}</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
