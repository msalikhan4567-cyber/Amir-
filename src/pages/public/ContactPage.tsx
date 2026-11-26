import React, { useEffect, useState } from 'react';
import { ContactSection } from '../../components/public/ContactSection';
import { dataService, subscribeToData } from '../../services/dataService';
import { SiteSettings } from '../../types';
import { initialSiteSettings } from '../../services/mockData';

export const ContactPage: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings>(initialSiteSettings);

  useEffect(() => {
    dataService.getSettings().then(setSettings);
    const unsub = subscribeToData('settings', () => {
      dataService.getSettings().then(setSettings);
    });
    return unsub;
  }, []);

  return (
    <div className="py-12 bg-white dark:bg-neutral-950 transition-colors">
      <ContactSection settings={settings} />
    </div>
  );
};
