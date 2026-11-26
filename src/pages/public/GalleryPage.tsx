import React, { useEffect, useState } from 'react';
import { Camera, Calendar, Maximize2, Tag } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { dataService, subscribeToData } from '../../services/dataService';
import { GalleryItem } from '../../types';
import { Modal } from '../../components/common/Modal';

export const GalleryPage: React.FC = () => {
  const { language, getContent, t } = useLanguage();
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  useEffect(() => {
    dataService.getGallery().then(setGallery);
    const unsub = subscribeToData('gallery', () => {
      dataService.getGallery().then(setGallery);
    });
    return unsub;
  }, []);

  const categories = ['All', ...Array.from(new Set(gallery.map(g => g.category)))];

  const filtered = gallery.filter(item => {
    return activeCategory === 'All' || item.category === activeCategory;
  });

  return (
    <div className="py-16 md:py-24 bg-white dark:bg-neutral-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <Camera className="w-3.5 h-3.5" />
            <span>{t('galleryHeading')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
            {t('gallerySubheading')}
          </h1>
        </div>

        {/* Filter categories */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeCategory === cat
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                  : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
              }`}
            >
              {cat === 'All' ? t('galleryAll') : cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className="group relative rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900 aspect-square cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <img
                src={item.imageUrl}
                alt={getContent(item.captionEn, item.captionBn)}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">
                  {item.category} • {item.date}
                </span>
                <p className="text-xs font-semibold line-clamp-2 mt-1">
                  {getContent(item.captionEn, item.captionBn)}
                </p>
                <div className="mt-2 flex items-center gap-1 text-[11px] text-neutral-300 font-medium">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'পূর্ণাঙ্গ দেখুন' : 'View Full Image'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activePhoto && (
          <Modal
            isOpen={Boolean(activePhoto)}
            onClose={() => setActivePhoto(null)}
            title={getContent(activePhoto.captionEn, activePhoto.captionBn)}
            subtitle={`${activePhoto.category} • ${activePhoto.date}`}
            maxWidth="max-w-4xl"
          >
            <div className="space-y-4">
              <div className="rounded-xl overflow-hidden max-h-[70vh] bg-black flex items-center justify-center">
                <img
                  src={activePhoto.imageUrl}
                  alt={getContent(activePhoto.captionEn, activePhoto.captionBn)}
                  className="max-h-[70vh] w-auto object-contain mx-auto"
                />
              </div>
              <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {getContent(activePhoto.captionEn, activePhoto.captionBn)}
              </p>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
};
