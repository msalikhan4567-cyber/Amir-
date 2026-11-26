import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight, Star, Code2 } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';
import { Project } from '../../types';

interface Props {
  projects: Project[];
}

export const FeaturedProjects: React.FC<Props> = ({ projects }) => {
  const { language, getContent, t } = useLanguage();

  const featured = projects.filter(p => p.featured && p.published).slice(0, 3);
  const displayList = featured.length > 0 ? featured : projects.filter(p => p.published).slice(0, 3);

  return (
    <section className="py-20 bg-white dark:bg-neutral-950 border-t border-neutral-100 dark:border-neutral-900 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-xs uppercase tracking-widest font-bold text-emerald-600 dark:text-emerald-400 mb-2">
              {t('projectsHeading')}
            </h2>
            <p className="text-3xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
              {t('projectsSubheading')}
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 group transition-colors self-start md:self-auto"
          >
            <span>{t('projectsAll')}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayList.map(project => (
            <div
              key={project.id}
              className="group flex flex-col rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image banner */}
              <div className="relative aspect-video w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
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

              {/* Card Body */}
              <div className="flex-1 p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {project.tags.slice(0, 3).map(tag => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-base font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                    {getContent(project.titleEn, project.titleBn)}
                  </h3>

                  <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-3 leading-relaxed">
                    {getContent(project.descriptionEn, project.descriptionBn)}
                  </p>
                </div>

                {/* Action Links */}
                <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between text-xs font-semibold">
                  {project.demoUrl ? (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>{t('projectsLiveDemo')}</span>
                    </a>
                  ) : <div />}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>{t('projectsSourceCode')}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
