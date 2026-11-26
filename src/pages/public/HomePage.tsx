import React, { useEffect, useState } from 'react';
import { HeroSection } from '../../components/public/HeroSection';
import { AboutPreview } from '../../components/public/AboutPreview';
import { SkillsSection } from '../../components/public/SkillsSection';
import { FeaturedProjects } from '../../components/public/FeaturedProjects';
import { LatestBlog } from '../../components/public/LatestBlog';
import { ContactSection } from '../../components/public/ContactSection';
import { dataService, subscribeToData } from '../../services/dataService';
import { SiteSettings, Project, Skill, BlogPost } from '../../types';
import { initialSiteSettings } from '../../services/mockData';

export const HomePage: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [s, p, sk, b] = await Promise.all([
        dataService.getSettings(),
        dataService.getProjects(true),
        dataService.getSkills(),
        dataService.getBlogPosts(true)
      ]);
      setSettings(s);
      setProjects(p);
      setSkills(sk);
      setPosts(b);
    } catch (err) {
      console.error('Error loading home data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
    const unsub = subscribeToData('*', () => {
      loadData();
    });
    return unsub;
  }, []);

  return (
    <div className="space-y-0">
      <HeroSection settings={settings} />
      <AboutPreview settings={settings} />
      <SkillsSection skills={skills} />
      <FeaturedProjects projects={projects} />
      <LatestBlog posts={posts} />
      <ContactSection settings={settings} />
    </div>
  );
};
