import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  PenTool,
  ArrowLeft,
  Eye,
  Edit3,
  Image as ImageIcon,
  Tag,
  Clock,
  Sparkles,
  CheckCircle2,
  Bold,
  Italic,
  Heading2,
  Heading3,
  Code,
  Quote,
  List,
  Globe,
  Send,
  Save,
  Columns
} from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { dataService } from '../../services/dataService';
import { BlogPost } from '../../types';

const PRESET_IMAGES = [
  { label: 'Web Dev & Code', url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Algorithms & Math', url: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Campus & Learning', url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Artificial Intelligence', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80' },
  { label: 'Minimalist Workspace', url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80' }
];

const SUGGESTED_TAGS = ['React', 'TypeScript', 'Tailwind', 'Algorithms', 'Bangla NLP', 'Firebase', 'System Design', 'Student Journey', 'Open Source'];

export const WriteBlogPage: React.FC = () => {
  const { language, getContent, t } = useLanguage();
  const { user, isAdmin } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Form State
  const [activeLangTab, setActiveLangTab] = useState<'bn' | 'en'>('bn');
  const [viewMode, setViewMode] = useState<'edit' | 'preview' | 'split'>('edit');

  const [titleBn, setTitleBn] = useState('');
  const [titleEn, setTitleEn] = useState('');
  const [summaryBn, setSummaryBn] = useState('');
  const [summaryEn, setSummaryEn] = useState('');
  const [contentBn, setContentBn] = useState('');
  const [contentEn, setContentEn] = useState('');
  const [coverImage, setCoverImage] = useState(PRESET_IMAGES[0].url);
  const [tagInput, setTagInput] = useState('Tech, Student');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Word count & read time calculation
  const totalWords = (contentBn + ' ' + contentEn).trim().split(/\s+/).filter(Boolean).length;
  const estimatedMin = Math.max(1, Math.ceil(totalWords / 150));
  const readTime = `${estimatedMin} ${t('blogMinRead')}`;

  const insertMarkdown = (before: string, after = '') => {
    const isBn = activeLangTab === 'bn';
    const text = isBn ? contentBn : contentEn;
    const setText = isBn ? setContentBn : setContentEn;

    setText(prev => prev + before + (after ? ' ' + after : ''));
  };

  const addTag = (tag: string) => {
    const currentTags = tagInput.split(',').map(s => s.trim()).filter(Boolean);
    if (!currentTags.includes(tag)) {
      setTagInput([...currentTags, tag].join(', '));
    }
  };

  const handlePublish = async (asDraft = false) => {
    // Validate that at least one language has title and content
    const finalTitleBn = titleBn.trim() || titleEn.trim();
    const finalTitleEn = titleEn.trim() || titleBn.trim();
    const finalContentBn = contentBn.trim() || contentEn.trim();
    const finalContentEn = contentEn.trim() || contentBn.trim();

    if (!finalTitleBn || !finalContentBn) {
      showToast(
        language === 'bn'
          ? 'অনুগ্রহ করে নিবন্ধের শিরোনাম এবং মূল বিষয়বস্তু লিখুন।'
          : 'Please provide both title and content for your article.',
        'warning'
      );
      return;
    }

    const tagsArray = tagInput
      .split(',')
      .map(t => t.trim())
      .filter(Boolean);

    const slug = (titleEn.trim() || titleBn.trim())
      .toLowerCase()
      .replace(/[^a-z0-9\u0980-\u09FF]+/g, '-')
      .replace(/(^-|-$)/g, '') || `post-${Date.now()}`;

    setIsSubmitting(true);
    try {
      const newPost: Partial<BlogPost> = {
        slug,
        titleEn: finalTitleEn,
        titleBn: finalTitleBn,
        summaryEn: summaryEn.trim() || finalContentEn.slice(0, 140) + '...',
        summaryBn: summaryBn.trim() || finalContentBn.slice(0, 140) + '...',
        contentEn: finalContentEn,
        contentBn: finalContentBn,
        coverImage: coverImage.trim() || PRESET_IMAGES[0].url,
        tags: tagsArray.length > 0 ? tagsArray : ['Blog'],
        published: !asDraft,
        views: 1,
        readTime,
        createdAt: new Date().toISOString()
      };

      const saved = await dataService.saveBlogPost(
        newPost,
        user?.uid || 'author-amir-hamza',
        user?.email || 'amir.hamza@student.portfolio'
      );

      showToast(
        asDraft
          ? (language === 'bn' ? 'খসড়া হিসেবে সংরক্ষিত হয়েছে।' : 'Saved as draft!')
          : t('blogPublishSuccess'),
        'success'
      );

      navigate(`/blog/${saved.slug || saved.id}`);
    } catch (err: unknown) {
      console.error('Failed to publish blog:', err);
      showToast(err instanceof Error ? err.message : 'Failed to publish post', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="py-12 md:py-20 bg-neutral-50/60 dark:bg-neutral-950 transition-colors min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top bar with back button & publish CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <Link
              to="/blog"
              className="p-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white transition-colors"
              title="Back to Blog"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400">
                  <PenTool className="w-4 h-4" />
                </span>
                <h1 className="text-xl sm:text-2xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
                  {t('blogWriteTitle')}
                </h1>
              </div>
              <p className="text-xs text-neutral-500 mt-0.5">{t('blogWriteSubtitle')}</p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            {/* View Mode Toggle */}
            <div className="hidden md:flex items-center p-1 rounded-xl bg-neutral-200/60 dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs">
              <button
                type="button"
                onClick={() => setViewMode('edit')}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  viewMode === 'edit'
                    ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-sm font-semibold'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
                }`}
              >
                {t('blogWriteTab')}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('preview')}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  viewMode === 'preview'
                    ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-sm font-semibold'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
                }`}
              >
                {t('blogPreviewTab')}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`px-3 py-1 rounded-lg font-medium transition-colors ${
                  viewMode === 'split'
                    ? 'bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white shadow-sm font-semibold'
                    : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
                }`}
              >
                Split
              </button>
            </div>

            <button
              type="button"
              onClick={() => handlePublish(true)}
              disabled={isSubmitting}
              className="px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-xs font-semibold transition-colors flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{t('blogSaveDraft')}</span>
            </button>

            <button
              type="button"
              onClick={() => handlePublish(false)}
              disabled={isSubmitting}
              className="px-5 py-2 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 hover:opacity-90 font-bold text-xs shadow-md transition-opacity flex items-center gap-1.5 disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{isSubmitting ? 'Publishing...' : t('blogPublishNow')}</span>
            </button>
          </div>
        </div>

        {/* Language Tabs switcher for bilingual blogging */}
        <div className="flex items-center justify-between bg-white dark:bg-neutral-900 p-2 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveLangTab('bn')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeLangTab === 'bn'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>বাংলা ভার্সন (Bengali Content)</span>
              {contentBn.trim() && <span className="w-1.5 h-1.5 rounded-full bg-emerald-200" />}
            </button>
            <button
              type="button"
              onClick={() => setActiveLangTab('en')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeLangTab === 'en'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>English Version</span>
              {contentEn.trim() && <span className="w-1.5 h-1.5 rounded-full bg-emerald-200" />}
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-xs text-neutral-500 pr-3">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-neutral-400" />
              <span>{readTime}</span>
            </span>
            <span>{totalWords} words</span>
          </div>
        </div>

        {/* Main Editor & Preview Grid */}
        <div className={`grid gap-8 ${viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
          {/* EDITOR COLUMN */}
          {(viewMode === 'edit' || viewMode === 'split') && (
            <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 shadow-sm space-y-6">
              {/* Title Input */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wide">
                  {activeLangTab === 'bn' ? t('blogTitleBnLabel') : t('blogTitleEnLabel')} *
                </label>
                <input
                  type="text"
                  required
                  value={activeLangTab === 'bn' ? titleBn : titleEn}
                  onChange={e =>
                    activeLangTab === 'bn' ? setTitleBn(e.target.value) : setTitleEn(e.target.value)
                  }
                  placeholder={
                    activeLangTab === 'bn'
                      ? 'যেমন: ডিস্ট্রিবিউটেড সিস্টেম এবং ফায়ারস্টোর নিয়ে আমার ভাবনা...'
                      : 'e.g. Architecting Distributed Web Systems with TypeScript...'
                  }
                  className="w-full px-4 py-3 text-base sm:text-lg font-bold rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Summary Input */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wide">
                  {activeLangTab === 'bn' ? t('blogSummaryBnLabel') : t('blogSummaryEnLabel')}
                </label>
                <input
                  type="text"
                  value={activeLangTab === 'bn' ? summaryBn : summaryEn}
                  onChange={e =>
                    activeLangTab === 'bn' ? setSummaryBn(e.target.value) : setSummaryEn(e.target.value)
                  }
                  placeholder={
                    activeLangTab === 'bn'
                      ? 'এক বা দুই লাইনে নিবন্ধটির মূল বার্তা লিখুন...'
                      : 'A brief 1-2 sentence hook explaining the topic...'
                  }
                  className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              {/* Formatting Toolbar */}
              <div className="flex flex-wrap items-center gap-1 p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 text-xs">
                <button
                  type="button"
                  onClick={() => insertMarkdown('**bold text**')}
                  className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
                  title="Bold"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('*italic text*')}
                  className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
                  title="Italic"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('\n\n## Subheading\n')}
                  className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
                  title="Heading 2"
                >
                  <Heading2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('\n\n### Minor heading\n')}
                  className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
                  title="Heading 3"
                >
                  <Heading3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('\n\n> Blockquote\n')}
                  className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
                  title="Quote"
                >
                  <Quote className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('\n```ts\n// Code snippet\n```\n')}
                  className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
                  title="Code Block"
                >
                  <Code className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertMarkdown('\n- List item 1\n- List item 2\n')}
                  className="p-1.5 rounded-lg hover:bg-white dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300"
                  title="Bullet List"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Main Content Textarea */}
              <div>
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wide">
                  {activeLangTab === 'bn' ? t('blogContentBnLabel') : t('blogContentEnLabel')} *
                </label>
                <textarea
                  rows={14}
                  required
                  value={activeLangTab === 'bn' ? contentBn : contentEn}
                  onChange={e =>
                    activeLangTab === 'bn' ? setContentBn(e.target.value) : setContentEn(e.target.value)
                  }
                  placeholder={
                    activeLangTab === 'bn'
                      ? 'এখানে আপনার ব্লগ বিস্তারিত লিখুন... আপনি মার্কার বা প্যারাগ্রাফ ব্যবহার করতে পারেন।'
                      : 'Write your complete article here in full detail...'
                  }
                  className="w-full p-4 text-xs sm:text-sm rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-emerald-500 leading-relaxed font-sans resize-y"
                />
              </div>

              {/* Cover Image Selector */}
              <div className="space-y-3 pt-2">
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                  {t('blogCoverImageLabel')}
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={coverImage}
                    onChange={e => setCoverImage(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100"
                  />
                </div>

                {/* Preset image suggestions */}
                <div className="space-y-1.5">
                  <span className="text-[11px] text-neutral-500 font-medium">
                    {t('blogChoosePresetImage')}:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_IMAGES.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCoverImage(preset.url)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-medium border transition-colors ${
                          coverImage === preset.url
                            ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-neutral-900 dark:border-white font-semibold'
                            : 'border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-400'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tags Selector */}
              <div className="space-y-2 pt-2">
                <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 uppercase tracking-wide">
                  {t('blogTagsLabel')}
                </label>
                <input
                  type="text"
                  value={tagInput}
                  onChange={e => setTagInput(e.target.value)}
                  placeholder="React, TypeScript, Web Development"
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100"
                />

                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span className="text-[11px] text-neutral-400">Suggestions:</span>
                  {SUGGESTED_TAGS.map(st => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => addTag(st)}
                      className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                    >
                      +{st}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* LIVE PREVIEW COLUMN */}
          {(viewMode === 'preview' || viewMode === 'split') && (
            <div className="bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-200 dark:border-neutral-800">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Article Live Preview ({activeLangTab.toUpperCase()})</span>
                </span>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                  By Amir Hamza
                </span>
              </div>

              {/* Cover preview */}
              {coverImage && (
                <div className="aspect-video w-full rounded-2xl overflow-hidden bg-neutral-100 dark:bg-neutral-800 shadow-sm">
                  <img src={coverImage} alt="Cover preview" className="w-full h-full object-cover" />
                </div>
              )}

              {/* Title preview */}
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-[11px] text-neutral-400">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{readTime}</span>
                  </span>
                  <span>•</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white leading-tight">
                  {(activeLangTab === 'bn' ? titleBn : titleEn) || (language === 'bn' ? 'নিবন্ধের শিরোনাম এখানে দেখাবে' : 'Your article title will appear here')}
                </h2>

                <p className="text-sm font-medium text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  {(activeLangTab === 'bn' ? summaryBn : summaryEn) || (language === 'bn' ? 'সংক্ষিপ্ত সারসংক্ষেপ এখানে দেখাবে...' : 'Article summary preview...')}
                </p>
              </div>

              {/* Body Content preview */}
              <div className="prose prose-neutral dark:prose-invert max-w-none text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed whitespace-pre-line py-2 border-t border-neutral-100 dark:border-neutral-800">
                {(activeLangTab === 'bn' ? contentBn : contentEn) ||
                  (language === 'bn'
                    ? 'আপনার ব্লগের সম্পূর্ণ লেখা এখানে প্রিভিউ হবে। এডিটরে লেখা শুরু করুন।'
                    : 'Your full article content will be previewed here in real-time as you type.')}
              </div>

              {/* Tags preview */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-neutral-100 dark:border-neutral-800">
                {tagInput.split(',').map((t, idx) => {
                  const cleaned = t.trim();
                  if (!cleaned) return null;
                  return (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                    >
                      #{cleaned}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
