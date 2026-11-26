import React, { useEffect, useState } from 'react';
import { ExternalLink, Github, Search, Star, Layers, X, Code2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { dataService, subscribeToData } from '../../services/dataService';
import { Project } from '../../types';
import { Modal } from '../../components/common/Modal';

export const ProjectsPage: React.FC = () => {
  const { language, getContent, t } = useLanguage();
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    dataService.getProjects(true).then(setProjects);
    const unsub = subscribeToData('projects', () => {
      dataService.getProjects(true).then(setProjects);
    });
    return unsub;
  }, []);

  const allTags = ['All', ...Array.from(new Set(projects.flatMap(p => p.tags)))];

  const filtered = projects.filter(p => {
    const matchesTag = selectedTag === 'All' || p.tags.includes(selectedTag);
    const title = getContent(p.titleEn, p.titleBn).toLowerCase();
    const desc = getContent(p.descriptionEn, p.descriptionBn).toLowerCase();
    const matchesSearch = title.includes(search.toLowerCase()) || desc.includes(search.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <div className="py-16 md:py-24 bg-white dark:bg-neutral-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
            <Layers className="w-3.5 h-3.5" />
            <span>{t('projectsHeading')}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-950 dark:text-white tracking-tight">
            {t('projectsSubheading')}
          </h1>
        </div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedTag === tag
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                }`}
              >
                {tag === 'All' ? t('projectsAll') : tag}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={language === 'bn' ? 'প্রকল্প খুঁজুন...' : 'Search projects...'}
              className="w-full pl-9 pr-3 py-2 text-xs rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-neutral-500 text-sm">
            {t('projectsNoFound')}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map(project => (
              <div
                key={project.id}
                className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  onClick={() => setActiveProject(project)}
                  className="relative aspect-video w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800 cursor-pointer"
                >
                  <img
                    src={project.imageUrl}
                    alt={getContent(project.titleEn, project.titleBn)}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {project.featured && (
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-neutral-950/80 text-white backdrop-blur-md text-[10px] font-bold tracking-wider uppercase">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      <span>Featured</span>
                    </span>
                  )}
                </div>

                <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {project.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h3
                      onClick={() => setActiveProject(project)}
                      className="text-base font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1 cursor-pointer"
                    >
                      {getContent(project.titleEn, project.titleBn)}
                    </h3>

                    <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                      {getContent(project.descriptionEn, project.descriptionBn)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold">
                    <button
                      onClick={() => setActiveProject(project)}
                      className="text-neutral-900 dark:text-white hover:underline text-xs"
                    >
                      {t('projectsViewDetails')}
                    </button>

                    <div className="flex items-center gap-3">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-emerald-600"
                          title="Live Demo"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-neutral-700 dark:text-neutral-300 hover:text-emerald-600"
                          title="Source Code"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Project Detail Modal */}
        {activeProject && (
          <Modal
            isOpen={Boolean(activeProject)}
            onClose={() => setActiveProject(null)}
            title={getContent(activeProject.titleEn, activeProject.titleBn)}
            subtitle={`Created: ${activeProject.createdAt.split('T')[0]}`}
            maxWidth="max-w-3xl"
          >
            <div className="space-y-4">
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-neutral-100 dark:bg-neutral-800">
                <img
                  src={activeProject.imageUrl}
                  alt={getContent(activeProject.titleEn, activeProject.titleBn)}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {activeProject.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed whitespace-pre-line">
                {getContent(activeProject.descriptionEn, activeProject.descriptionBn)}
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                {activeProject.demoUrl && (
                  <a
                    href={activeProject.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{t('projectsLiveDemo')}</span>
                  </a>
                )}
                {activeProject.githubUrl && (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800"
                  >
                    <Github className="w-4 h-4" />
                    <span>{t('projectsSourceCode')}</span>
                  </a>
                )}
              </div>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
};
