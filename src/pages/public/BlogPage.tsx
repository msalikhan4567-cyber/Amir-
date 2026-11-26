import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Calendar, Clock, Search, ArrowRight, Tag, PenTool, Sparkles } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { dataService, subscribeToData } from '../../services/dataService';
import { BlogPost } from '../../types';

export const BlogPage: React.FC = () => {
  const { language, getContent, t } = useLanguage();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [search, setSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('All');

  useEffect(() => {
    dataService.getBlogPosts(true).then(setPosts);
    const unsub = subscribeToData('blog', () => {
      dataService.getBlogPosts(true).then(setPosts);
    });
    return unsub;
  }, []);

  const tags = ['All', ...Array.from(new Set(posts.flatMap(p => p.tags)))];

  const filtered = posts.filter(post => {
    const matchesTag = selectedTag === 'All' || post.tags.includes(selectedTag);
    const title = getContent(post.titleEn, post.titleBn).toLowerCase();
    const summary = getContent(post.summaryEn, post.summaryBn).toLowerCase();
    const matchesSearch = title.includes(search.toLowerCase()) || summary.includes(search.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="py-16 md:py-24 bg-white dark:bg-neutral-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-neutral-100 dark:border-neutral-900">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t('blogHeading')}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
              {t('blogSubheading')}
            </h1>
            <p className="text-xs text-neutral-500">
              {language === 'bn'
                ? 'কম্পিউটার সায়েন্স, সফটওয়্যার আর্কিটেকচার এবং প্রযুক্তি ভাবনার উন্মুক্ত সংকলন।'
                : 'Articles on distributed systems, software engineering, and student research.'}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-auto">
            <Link
              to="/write-blog"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs shadow-md hover:opacity-90 hover:shadow-lg transition-all"
            >
              <PenTool className="w-4 h-4 text-emerald-400 dark:text-emerald-600" />
              <span>{t('blogWriteNew')}</span>
            </Link>
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            {tags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedTag === tag
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={language === 'bn' ? 'নিবন্ধ অনুসন্ধান করুন...' : 'Search articles...'}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
            />
          </div>
        </div>

        {/* Blog Posts Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-neutral-500 text-sm">
            {t('blogNoPosts')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(post => (
              <article
                key={post.id}
                className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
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

                    <h2 className="text-base font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-2">
                      <Link to={`/blog/${post.slug || post.id}`}>
                        {getContent(post.titleEn, post.titleBn)}
                      </Link>
                    </h2>

                    <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                      {getContent(post.summaryEn, post.summaryBn)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold">
                    <div className="flex gap-1.5">
                      {post.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[10px] text-neutral-500">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={`/blog/${post.slug || post.id}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors"
                    >
                      <span>{t('blogReadArticle')}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
