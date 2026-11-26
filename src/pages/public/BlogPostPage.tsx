import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Share2, Tag, Check, Copy } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { dataService } from '../../services/dataService';
import { BlogPost } from '../../types';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { language, getContent, t } = useLanguage();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    dataService.getBlogPosts().then(posts => {
      const found = posts.find(p => p.slug === slug || p.id === slug);
      if (found) {
        setPost(found);
      }
      setLoading(false);
    });
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="py-24 max-w-xl mx-auto text-center px-4 space-y-4">
        <h2 className="text-xl font-bold">Article not found</h2>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold text-emerald-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Articles</span>
        </Link>
      </div>
    );
  }

  return (
    <article className="py-16 md:py-24 bg-white dark:bg-neutral-950 transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 hover:text-neutral-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{language === 'bn' ? 'সকল ব্লগে ফিরুন' : 'Back to all articles'}</span>
        </Link>

        {/* Title & Metadata */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{post.createdAt.split('T')[0]}</span>
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{post.readTime}</span>
            </span>
            <span>•</span>
            <span>By Amir Hamza</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-950 dark:text-white tracking-tight leading-tight">
            {getContent(post.titleEn, post.titleBn)}
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-300 font-medium leading-relaxed">
            {getContent(post.summaryEn, post.summaryBn)}
          </p>
        </div>

        {/* Cover image */}
        <div className="rounded-2xl overflow-hidden aspect-[16/9] w-full bg-neutral-100 dark:bg-neutral-900 shadow-md">
          <img
            src={post.coverImage}
            alt={getContent(post.titleEn, post.titleBn)}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Article Body */}
        <div className="prose prose-neutral dark:prose-invert max-w-none text-neutral-800 dark:text-neutral-200 text-sm sm:text-base leading-relaxed whitespace-pre-line py-4">
          {getContent(post.contentEn, post.contentBn)}
        </div>

        {/* Tags & Sharing footer */}
        <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-neutral-500">{t('blogTags')}:</span>
            {post.tags.map(tag => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-md text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
              >
                #{tag}
              </span>
            ))}
          </div>

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied!' : t('blogShare')}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
