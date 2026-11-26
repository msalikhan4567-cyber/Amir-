import {
  SiteSettings,
  Project,
  Skill,
  Education,
  Achievement,
  BlogPost,
  GalleryItem,
  UserProfile,
  Message,
  NotificationItem,
  ActivityLog,
  UserRole,
  UserStatus
} from '../types';
import {
  initialSiteSettings,
  initialProjects,
  initialSkills,
  initialEducation,
  initialAchievements,
  initialGallery,
  initialBlogPosts,
  initialUsers,
  initialMessages,
  initialNotifications,
  initialActivityLogs
} from './mockData';
import { db, isFirebaseLive, handleFirestoreError } from './firebase';
import {
  collection,
  getDocs,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy
} from 'firebase/firestore';

const STORAGE_PREFIX = 'amir_hamza_db_';

function getStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(STORAGE_PREFIX + key);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn(`Failed to parse stored ${key}:`, e);
  }
  return fallback;
}

function setStored<T>(key: string, data: T): void {
  try {
    localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(data));
    notifySubscribers(key);
  } catch (e) {
    console.error(`Failed to store ${key}:`, e);
  }
}

type Listener = () => void;
const listeners: Record<string, Set<Listener>> = {};

function notifySubscribers(key: string) {
  if (listeners[key]) {
    listeners[key].forEach(cb => cb());
  }
  if (listeners['*']) {
    listeners['*'].forEach(cb => cb());
  }
}

export function subscribeToData(key: string, callback: Listener): () => void {
  if (!listeners[key]) {
    listeners[key] = new Set();
  }
  listeners[key].add(callback);
  return () => {
    listeners[key]?.delete(callback);
  };
}

class DataService {
  // Settings
  async getSettings(): Promise<SiteSettings> {
    if (isFirebaseLive && db) {
      try {
        const snap = await getDoc(doc(db, 'siteSettings', 'main'));
        if (snap.exists()) return snap.data() as SiteSettings;
      } catch (err) {
        handleFirestoreError(err, 'read', 'siteSettings/main');
      }
    }
    return getStored<SiteSettings>('settings', initialSiteSettings);
  }

  async updateSettings(settings: Partial<SiteSettings>, adminUid?: string, adminEmail?: string): Promise<SiteSettings> {
    const current = await this.getSettings();
    const updated: SiteSettings = {
      ...current,
      ...settings,
      updatedAt: new Date().toISOString()
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'siteSettings', 'main'), updated, { merge: true });
      } catch (err) {
        handleFirestoreError(err, 'update', 'siteSettings/main');
      }
    }

    setStored('settings', updated);
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      'SETTINGS_UPDATED',
      'Site configuration and appearance settings modified.'
    );
    return updated;
  }

  // Projects
  async getProjects(onlyPublished = false): Promise<Project[]> {
    if (isFirebaseLive && db) {
      try {
        const q = onlyPublished
          ? query(collection(db, 'projects'), where('published', '==', true), orderBy('order', 'asc'))
          : query(collection(db, 'projects'), orderBy('order', 'asc'));
        const snap = await getDocs(q);
        const results = snap.docs.map(d => ({ ...d.data(), id: d.id } as Project));
        if (results.length > 0) return results;
      } catch (err) {
        handleFirestoreError(err, 'list', 'projects');
      }
    }
    const all = getStored<Project[]>('projects', initialProjects);
    return onlyPublished ? all.filter(p => p.published) : all;
  }

  async saveProject(project: Partial<Project>, adminUid?: string, adminEmail?: string): Promise<Project> {
    const all = await this.getProjects(false);
    let updated: Project;
    const isNew = !project.id || project.id.startsWith('new_') || !all.some(p => p.id === project.id);
    const id = isNew ? `proj_${Date.now()}` : project.id!;

    updated = {
      id,
      titleEn: project.titleEn || 'New Project',
      titleBn: project.titleBn || 'নতুন প্রকল্প',
      descriptionEn: project.descriptionEn || '',
      descriptionBn: project.descriptionBn || '',
      tags: project.tags || [],
      imageUrl: project.imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
      demoUrl: project.demoUrl || '',
      githubUrl: project.githubUrl || '',
      featured: Boolean(project.featured),
      published: project.published !== undefined ? project.published : true,
      order: project.order ?? (all.length + 1),
      createdAt: project.createdAt || new Date().toISOString()
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'projects', id), updated);
      } catch (err) {
        handleFirestoreError(err, isNew ? 'create' : 'update', `projects/${id}`);
      }
    }

    const newList = isNew ? [updated, ...all] : all.map(p => (p.id === id ? updated : p));
    setStored('projects', newList);
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      isNew ? 'PROJECT_CREATED' : 'PROJECT_EDITED',
      `Project "${updated.titleEn}" saved.`,
      id
    );
    return updated;
  }

  async deleteProject(id: string, adminUid?: string, adminEmail?: string): Promise<void> {
    if (isFirebaseLive && db) {
      try {
        await deleteDoc(doc(db, 'projects', id));
      } catch (err) {
        handleFirestoreError(err, 'delete', `projects/${id}`);
      }
    }
    const all = await this.getProjects(false);
    const target = all.find(p => p.id === id);
    setStored('projects', all.filter(p => p.id !== id));
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      'PROJECT_DELETED',
      `Deleted project "${target?.titleEn || id}".`,
      id
    );
  }

  // Skills
  async getSkills(): Promise<Skill[]> {
    if (isFirebaseLive && db) {
      try {
        const snap = await getDocs(query(collection(db, 'skills'), orderBy('order', 'asc')));
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id } as Skill));
        if (items.length > 0) return items;
      } catch (err) {
        handleFirestoreError(err, 'list', 'skills');
      }
    }
    return getStored<Skill[]>('skills', initialSkills);
  }

  async saveSkill(skill: Partial<Skill>, adminUid?: string, adminEmail?: string): Promise<Skill> {
    const all = await this.getSkills();
    const isNew = !skill.id || !all.some(s => s.id === skill.id);
    const id = isNew ? `skill_${Date.now()}` : skill.id!;

    const updated: Skill = {
      id,
      name: skill.name || 'Skill',
      category: skill.category || 'Frontend',
      proficiency: skill.proficiency ?? 80,
      icon: skill.icon || '',
      featured: Boolean(skill.featured),
      order: skill.order ?? (all.length + 1)
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'skills', id), updated);
      } catch (err) {
        handleFirestoreError(err, isNew ? 'create' : 'update', `skills/${id}`);
      }
    }

    const newList = isNew ? [...all, updated] : all.map(s => (s.id === id ? updated : s));
    setStored('skills', newList);
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      isNew ? 'SKILL_CREATED' : 'SKILL_UPDATED',
      `Skill "${updated.name}" saved.`,
      id
    );
    return updated;
  }

  async deleteSkill(id: string, adminUid?: string, adminEmail?: string): Promise<void> {
    if (isFirebaseLive && db) {
      try {
        await deleteDoc(doc(db, 'skills', id));
      } catch (err) {
        handleFirestoreError(err, 'delete', `skills/${id}`);
      }
    }
    const all = await this.getSkills();
    setStored('skills', all.filter(s => s.id !== id));
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      'SKILL_DELETED',
      `Deleted skill record with ID ${id}.`,
      id
    );
  }

  // Education
  async getEducation(): Promise<Education[]> {
    if (isFirebaseLive && db) {
      try {
        const snap = await getDocs(query(collection(db, 'education'), orderBy('order', 'asc')));
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id } as Education));
        if (items.length > 0) return items;
      } catch (err) {
        handleFirestoreError(err, 'list', 'education');
      }
    }
    return getStored<Education[]>('education', initialEducation);
  }

  async saveEducation(edu: Partial<Education>, adminUid?: string, adminEmail?: string): Promise<Education> {
    const all = await this.getEducation();
    const isNew = !edu.id || !all.some(e => e.id === edu.id);
    const id = isNew ? `edu_${Date.now()}` : edu.id!;

    const updated: Education = {
      id,
      degreeEn: edu.degreeEn || '',
      degreeBn: edu.degreeBn || '',
      institutionEn: edu.institutionEn || '',
      institutionBn: edu.institutionBn || '',
      year: edu.year || '',
      grade: edu.grade || '',
      descriptionEn: edu.descriptionEn || '',
      descriptionBn: edu.descriptionBn || '',
      current: Boolean(edu.current),
      order: edu.order ?? (all.length + 1)
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'education', id), updated);
      } catch (err) {
        handleFirestoreError(err, isNew ? 'create' : 'update', `education/${id}`);
      }
    }

    const newList = isNew ? [...all, updated] : all.map(e => (e.id === id ? updated : e));
    setStored('education', newList);
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      isNew ? 'EDUCATION_ADDED' : 'EDUCATION_UPDATED',
      `Academic entry "${updated.degreeEn}" saved.`,
      id
    );
    return updated;
  }

  async deleteEducation(id: string, adminUid?: string, adminEmail?: string): Promise<void> {
    if (isFirebaseLive && db) {
      try {
        await deleteDoc(doc(db, 'education', id));
      } catch (err) {
        handleFirestoreError(err, 'delete', `education/${id}`);
      }
    }
    const all = await this.getEducation();
    setStored('education', all.filter(e => e.id !== id));
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      'EDUCATION_DELETED',
      `Deleted education entry with ID ${id}.`,
      id
    );
  }

  // Achievements
  async getAchievements(): Promise<Achievement[]> {
    if (isFirebaseLive && db) {
      try {
        const snap = await getDocs(collection(db, 'achievements'));
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id } as Achievement));
        if (items.length > 0) return items;
      } catch (err) {
        handleFirestoreError(err, 'list', 'achievements');
      }
    }
    return getStored<Achievement[]>('achievements', initialAchievements);
  }

  async saveAchievement(ach: Partial<Achievement>, adminUid?: string, adminEmail?: string): Promise<Achievement> {
    const all = await this.getAchievements();
    const isNew = !ach.id || !all.some(a => a.id === ach.id);
    const id = isNew ? `ach_${Date.now()}` : ach.id!;

    const updated: Achievement = {
      id,
      titleEn: ach.titleEn || '',
      titleBn: ach.titleBn || '',
      issuerEn: ach.issuerEn || '',
      issuerBn: ach.issuerBn || '',
      date: ach.date || '',
      descriptionEn: ach.descriptionEn || '',
      descriptionBn: ach.descriptionBn || '',
      certificateUrl: ach.certificateUrl || '',
      badge: ach.badge || ''
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'achievements', id), updated);
      } catch (err) {
        handleFirestoreError(err, isNew ? 'create' : 'update', `achievements/${id}`);
      }
    }

    const newList = isNew ? [updated, ...all] : all.map(a => (a.id === id ? updated : a));
    setStored('achievements', newList);
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      isNew ? 'ACHIEVEMENT_ADDED' : 'ACHIEVEMENT_UPDATED',
      `Achievement "${updated.titleEn}" saved.`,
      id
    );
    return updated;
  }

  async deleteAchievement(id: string, adminUid?: string, adminEmail?: string): Promise<void> {
    if (isFirebaseLive && db) {
      try {
        await deleteDoc(doc(db, 'achievements', id));
      } catch (err) {
        handleFirestoreError(err, 'delete', `achievements/${id}`);
      }
    }
    const all = await this.getAchievements();
    setStored('achievements', all.filter(a => a.id !== id));
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      'ACHIEVEMENT_DELETED',
      `Deleted achievement entry with ID ${id}.`,
      id
    );
  }

  // Gallery
  async getGallery(): Promise<GalleryItem[]> {
    if (isFirebaseLive && db) {
      try {
        const snap = await getDocs(query(collection(db, 'gallery'), orderBy('order', 'asc')));
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id } as GalleryItem));
        if (items.length > 0) return items;
      } catch (err) {
        handleFirestoreError(err, 'list', 'gallery');
      }
    }
    return getStored<GalleryItem[]>('gallery', initialGallery);
  }

  async saveGalleryItem(item: Partial<GalleryItem>, adminUid?: string, adminEmail?: string): Promise<GalleryItem> {
    const all = await this.getGallery();
    const isNew = !item.id || !all.some(g => g.id === item.id);
    const id = isNew ? `gal_${Date.now()}` : item.id!;

    const updated: GalleryItem = {
      id,
      captionEn: item.captionEn || '',
      captionBn: item.captionBn || '',
      imageUrl: item.imageUrl || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
      category: item.category || 'General',
      date: item.date || '2024',
      order: item.order ?? (all.length + 1)
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'gallery', id), updated);
      } catch (err) {
        handleFirestoreError(err, isNew ? 'create' : 'update', `gallery/${id}`);
      }
    }

    const newList = isNew ? [updated, ...all] : all.map(g => (g.id === id ? updated : g));
    setStored('gallery', newList);
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      isNew ? 'GALLERY_ITEM_ADDED' : 'GALLERY_ITEM_UPDATED',
      `Gallery image "${updated.captionEn}" saved.`,
      id
    );
    return updated;
  }

  async deleteGalleryItem(id: string, adminUid?: string, adminEmail?: string): Promise<void> {
    if (isFirebaseLive && db) {
      try {
        await deleteDoc(doc(db, 'gallery', id));
      } catch (err) {
        handleFirestoreError(err, 'delete', `gallery/${id}`);
      }
    }
    const all = await this.getGallery();
    setStored('gallery', all.filter(g => g.id !== id));
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      'GALLERY_ITEM_DELETED',
      `Deleted gallery photo with ID ${id}.`,
      id
    );
  }

  // Blog
  async getBlogPosts(onlyPublished = false): Promise<BlogPost[]> {
    if (isFirebaseLive && db) {
      try {
        const q = onlyPublished
          ? query(collection(db, 'blog'), where('published', '==', true), orderBy('createdAt', 'desc'))
          : query(collection(db, 'blog'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id } as BlogPost));
        if (items.length > 0) return items;
      } catch (err) {
        handleFirestoreError(err, 'list', 'blog');
      }
    }
    const all = getStored<BlogPost[]>('blog', initialBlogPosts);
    return onlyPublished ? all.filter(b => b.published) : all;
  }

  async saveBlogPost(post: Partial<BlogPost>, adminUid?: string, adminEmail?: string): Promise<BlogPost> {
    const all = await this.getBlogPosts(false);
    const isNew = !post.id || !all.some(b => b.id === post.id);
    const id = isNew ? `blog_${Date.now()}` : post.id!;

    const slug = post.slug || (post.titleEn ? post.titleEn.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') : `post-${id}`);

    const updated: BlogPost = {
      id,
      slug,
      titleEn: post.titleEn || 'New Post',
      titleBn: post.titleBn || 'নতুন নিবন্ধ',
      summaryEn: post.summaryEn || '',
      summaryBn: post.summaryBn || '',
      contentEn: post.contentEn || '',
      contentBn: post.contentBn || '',
      coverImage: post.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
      tags: post.tags || ['Tech'],
      published: post.published !== undefined ? post.published : true,
      views: post.views || 0,
      readTime: post.readTime || '5 min',
      createdAt: post.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'blog', id), updated);
      } catch (err) {
        handleFirestoreError(err, isNew ? 'create' : 'update', `blog/${id}`);
      }
    }

    const newList = isNew ? [updated, ...all] : all.map(b => (b.id === id ? updated : b));
    setStored('blog', newList);
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      isNew ? 'BLOG_POST_PUBLISHED' : 'BLOG_POST_UPDATED',
      `Article "${updated.titleEn}" saved.`,
      id
    );
    return updated;
  }

  async deleteBlogPost(id: string, adminUid?: string, adminEmail?: string): Promise<void> {
    if (isFirebaseLive && db) {
      try {
        await deleteDoc(doc(db, 'blog', id));
      } catch (err) {
        handleFirestoreError(err, 'delete', `blog/${id}`);
      }
    }
    const all = await this.getBlogPosts(false);
    setStored('blog', all.filter(b => b.id !== id));
    await this.logActivity(
      adminUid || 'admin',
      adminEmail || 'admin@portfolio',
      'BLOG_POST_DELETED',
      `Deleted blog article with ID ${id}.`,
      id
    );
  }

  // Messages
  async getMessages(userUid?: string): Promise<Message[]> {
    if (isFirebaseLive && db) {
      try {
        const q = userUid
          ? query(collection(db, 'messages'), where('userId', '==', userUid), orderBy('createdAt', 'desc'))
          : query(collection(db, 'messages'), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id } as Message));
        if (items.length > 0) return items;
      } catch (err) {
        handleFirestoreError(err, 'list', 'messages');
      }
    }
    const all = getStored<Message[]>('messages', initialMessages);
    return userUid ? all.filter(m => m.userId === userUid) : all;
  }

  async sendMessage(msg: Omit<Message, 'id' | 'read' | 'archived' | 'replied' | 'createdAt'>): Promise<Message> {
    const id = `msg_${Date.now()}`;
    const newMsg: Message = {
      ...msg,
      id,
      read: false,
      archived: false,
      replied: false,
      createdAt: new Date().toISOString()
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'messages', id), newMsg);
      } catch (err) {
        handleFirestoreError(err, 'create', `messages/${id}`);
      }
    }

    const all = await this.getMessages();
    setStored('messages', [newMsg, ...all]);

    // Also notify admin
    await this.createNotification({
      userId: 'admin-amir-hamza',
      titleEn: `New message from ${newMsg.name}`,
      titleBn: `${newMsg.name}-এর কাছ থেকে নতুন বার্তা এসেছে`,
      messageEn: newMsg.subject || 'Inquiry sent via contact form',
      messageBn: newMsg.subject || 'যোগাযোগ ফর্মের মাধ্যমে পাঠানো বার্তা',
      type: 'message'
    });

    return newMsg;
  }

  async updateMessage(id: string, updates: Partial<Message>, adminUid?: string, adminEmail?: string): Promise<void> {
    if (isFirebaseLive && db) {
      try {
        await updateDoc(doc(db, 'messages', id), updates);
      } catch (err) {
        handleFirestoreError(err, 'update', `messages/${id}`);
      }
    }
    const all = await this.getMessages();
    setStored('messages', all.map(m => (m.id === id ? { ...m, ...updates } : m)));
    if (adminUid) {
      await this.logActivity(
        adminUid,
        adminEmail || 'admin@portfolio',
        'MESSAGE_UPDATED',
        `Message ${id} updated: ${Object.keys(updates).join(', ')}`,
        id
      );
    }
  }

  async deleteMessage(id: string, adminUid?: string, adminEmail?: string): Promise<void> {
    if (isFirebaseLive && db) {
      try {
        await deleteDoc(doc(db, 'messages', id));
      } catch (err) {
        handleFirestoreError(err, 'delete', `messages/${id}`);
      }
    }
    const all = await this.getMessages();
    setStored('messages', all.filter(m => m.id !== id));
    if (adminUid) {
      await this.logActivity(adminUid, adminEmail || 'admin@portfolio', 'MESSAGE_DELETED', `Deleted message ${id}`, id);
    }
  }

  // Notifications
  async getNotifications(userId?: string): Promise<NotificationItem[]> {
    if (isFirebaseLive && db && userId) {
      try {
        const q = query(collection(db, 'notifications'), where('userId', '==', userId), orderBy('createdAt', 'desc'));
        const snap = await getDocs(q);
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id } as NotificationItem));
        if (items.length > 0) return items;
      } catch (err) {
        handleFirestoreError(err, 'list', 'notifications');
      }
    }
    const all = getStored<NotificationItem[]>('notifications', initialNotifications);
    return userId ? all.filter(n => n.userId === userId || n.userId === 'all') : all;
  }

  async createNotification(notif: Omit<NotificationItem, 'id' | 'read' | 'createdAt'>): Promise<NotificationItem> {
    const id = `notif_${Date.now()}`;
    const newItem: NotificationItem = {
      ...notif,
      id,
      read: false,
      createdAt: new Date().toISOString()
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'notifications', id), newItem);
      } catch (err) {
        handleFirestoreError(err, 'create', `notifications/${id}`);
      }
    }

    const all = await this.getNotifications();
    setStored('notifications', [newItem, ...all]);
    return newItem;
  }

  async markNotificationAsRead(id: string): Promise<void> {
    if (isFirebaseLive && db) {
      try {
        await updateDoc(doc(db, 'notifications', id), { read: true });
      } catch (err) {
        handleFirestoreError(err, 'update', `notifications/${id}`);
      }
    }
    const all = await this.getNotifications();
    setStored('notifications', all.map(n => (n.id === id ? { ...n, read: true } : n)));
  }

  async markAllNotificationsRead(userId: string): Promise<void> {
    const all = await this.getNotifications();
    const updated = all.map(n => ((n.userId === userId || n.userId === 'all') ? { ...n, read: true } : n));
    setStored('notifications', updated);
  }

  // Users Management
  async getUsers(): Promise<UserProfile[]> {
    if (isFirebaseLive && db) {
      try {
        const snap = await getDocs(collection(db, 'users'));
        const items = snap.docs.map(d => ({ ...d.data(), uid: d.id } as UserProfile));
        if (items.length > 0) return items;
      } catch (err) {
        handleFirestoreError(err, 'list', 'users');
      }
    }
    return getStored<UserProfile[]>('users', initialUsers);
  }

  async getUser(uid: string): Promise<UserProfile | null> {
    if (isFirebaseLive && db) {
      try {
        const snap = await getDoc(doc(db, 'users', uid));
        if (snap.exists()) return snap.data() as UserProfile;
      } catch (err) {
        handleFirestoreError(err, 'read', `users/${uid}`);
      }
    }
    const all = await this.getUsers();
    return all.find(u => u.uid === uid) || null;
  }

  async saveUserProfile(profile: Partial<UserProfile>): Promise<UserProfile> {
    if (!profile.uid) throw new Error('User UID is required');
    const all = await this.getUsers();
    const existing = all.find(u => u.uid === profile.uid);

    const updated: UserProfile = {
      uid: profile.uid,
      email: profile.email || existing?.email || '',
      displayName: profile.displayName || existing?.displayName || 'User',
      photoURL: profile.photoURL !== undefined ? profile.photoURL : existing?.photoURL,
      role: profile.role || existing?.role || 'user',
      status: profile.status || existing?.status || 'active',
      bio: profile.bio !== undefined ? profile.bio : existing?.bio,
      phone: profile.phone !== undefined ? profile.phone : existing?.phone,
      location: profile.location !== undefined ? profile.location : existing?.location,
      emailVerified: profile.emailVerified ?? existing?.emailVerified ?? false,
      createdAt: existing?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      lastLoginAt: profile.lastLoginAt || existing?.lastLoginAt || new Date().toISOString()
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'users', profile.uid), updated, { merge: true });
      } catch (err) {
        handleFirestoreError(err, existing ? 'update' : 'create', `users/${profile.uid}`);
      }
    }

    const newList = existing ? all.map(u => (u.uid === profile.uid ? updated : u)) : [updated, ...all];
    setStored('users', newList);
    return updated;
  }

  async updateUserRole(uid: string, role: UserRole, adminUid: string, adminEmail: string): Promise<void> {
    const all = await this.getUsers();
    const target = all.find(u => u.uid === uid);
    if (!target) throw new Error('User not found');

    if (isFirebaseLive && db) {
      try {
        await updateDoc(doc(db, 'users', uid), { role });
      } catch (err) {
        handleFirestoreError(err, 'update', `users/${uid}`);
      }
    }

    setStored('users', all.map(u => (u.uid === uid ? { ...u, role, updatedAt: new Date().toISOString() } : u)));
    await this.logActivity(
      adminUid,
      adminEmail,
      'USER_ROLE_CHANGED',
      `Changed role of ${target.email} to "${role}".`,
      uid
    );
  }

  async updateUserStatus(uid: string, status: UserStatus, adminUid: string, adminEmail: string): Promise<void> {
    const all = await this.getUsers();
    const target = all.find(u => u.uid === uid);
    if (!target) throw new Error('User not found');

    if (isFirebaseLive && db) {
      try {
        await updateDoc(doc(db, 'users', uid), { status });
      } catch (err) {
        handleFirestoreError(err, 'update', `users/${uid}`);
      }
    }

    setStored('users', all.map(u => (u.uid === uid ? { ...u, status, updatedAt: new Date().toISOString() } : u)));
    await this.logActivity(
      adminUid,
      adminEmail,
      status === 'suspended' ? 'USER_SUSPENDED' : 'USER_ACTIVATED',
      `User ${target.email} account status set to "${status}".`,
      uid
    );
  }

  async deleteUser(uid: string, adminUid: string, adminEmail: string): Promise<void> {
    const all = await this.getUsers();
    const target = all.find(u => u.uid === uid);

    if (isFirebaseLive && db) {
      try {
        await deleteDoc(doc(db, 'users', uid));
      } catch (err) {
        handleFirestoreError(err, 'delete', `users/${uid}`);
      }
    }

    setStored('users', all.filter(u => u.uid !== uid));
    await this.logActivity(
      adminUid,
      adminEmail,
      'USER_DELETED',
      `Deleted user account "${target?.email || uid}".`,
      uid
    );
  }

  // Activity Logs
  async getActivityLogs(): Promise<ActivityLog[]> {
    if (isFirebaseLive && db) {
      try {
        const snap = await getDocs(query(collection(db, 'activityLogs'), orderBy('timestamp', 'desc')));
        const items = snap.docs.map(d => ({ ...d.data(), id: d.id } as ActivityLog));
        if (items.length > 0) return items;
      } catch (err) {
        handleFirestoreError(err, 'list', 'activityLogs');
      }
    }
    return getStored<ActivityLog[]>('activityLogs', initialActivityLogs);
  }

  async logActivity(
    adminId: string,
    adminEmail: string,
    action: string,
    details: string,
    recordId?: string
  ): Promise<ActivityLog> {
    const id = `log_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    const log: ActivityLog = {
      id,
      adminId,
      adminEmail,
      action,
      details,
      recordId,
      timestamp: new Date().toISOString(),
      ip: '127.0.0.1'
    };

    if (isFirebaseLive && db) {
      try {
        await setDoc(doc(db, 'activityLogs', id), log);
      } catch (err) {
        handleFirestoreError(err, 'create', `activityLogs/${id}`);
      }
    }

    const all = getStored<ActivityLog[]>('activityLogs', initialActivityLogs);
    setStored('activityLogs', [log, ...all]);
    return log;
  }
}

export const dataService = new DataService();
