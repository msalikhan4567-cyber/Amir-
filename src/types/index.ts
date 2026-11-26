export type UserRole = 'admin' | 'user';
export type UserStatus = 'active' | 'suspended' | 'pending';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: UserRole;
  status: UserStatus;
  bio?: string;
  phone?: string;
  location?: string;
  emailVerified?: boolean;
  createdAt: string;
  updatedAt?: string;
  lastLoginAt?: string;
}

export interface SiteSettings {
  websiteTitle: string;
  websiteTitleBn: string;
  professionEn: string;
  professionBn: string;
  ownerNameEn: string;
  ownerNameBn: string;
  heroTaglineEn: string;
  heroTaglineBn: string;
  aboutTextEn: string;
  aboutTextBn: string;
  profilePhotoUrl: string;
  resumeUrl: string;
  contactEmail: string;
  contactPhone: string;
  contactLocationEn: string;
  contactLocationBn: string;
  socialGithub: string;
  socialLinkedin: string;
  socialTwitter: string;
  socialFacebook: string;
  seoTitle: string;
  seoDescription: string;
  maintenanceMode: boolean;
  accentColor?: string;
  updatedAt?: string;
}

export interface Project {
  id: string;
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  tags: string[];
  imageUrl: string;
  demoUrl?: string;
  githubUrl?: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: string;
}

export type SkillCategory = 'Frontend' | 'Backend' | 'Database' | 'DevOps' | 'Tools' | 'Language' | 'Soft Skills';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: number;
  icon?: string;
  featured: boolean;
  order: number;
}

export interface Education {
  id: string;
  degreeEn: string;
  degreeBn: string;
  institutionEn: string;
  institutionBn: string;
  year: string;
  grade: string;
  descriptionEn: string;
  descriptionBn: string;
  current: boolean;
  order: number;
}

export interface Achievement {
  id: string;
  titleEn: string;
  titleBn: string;
  issuerEn: string;
  issuerBn: string;
  date: string;
  descriptionEn: string;
  descriptionBn: string;
  certificateUrl?: string;
  badge?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  titleEn: string;
  titleBn: string;
  summaryEn: string;
  summaryBn: string;
  contentEn: string;
  contentBn: string;
  coverImage: string;
  tags: string[];
  published: boolean;
  views: number;
  readTime: string;
  createdAt: string;
  updatedAt?: string;
}

export interface GalleryItem {
  id: string;
  captionEn: string;
  captionBn: string;
  imageUrl: string;
  category: string;
  date: string;
  order: number;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  archived: boolean;
  replied: boolean;
  replyNotes?: string;
  userId?: string;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  titleEn: string;
  titleBn: string;
  messageEn: string;
  messageBn: string;
  type: 'system' | 'message' | 'account' | 'announcement';
  read: boolean;
  createdAt: string;
}

export interface ActivityLog {
  id: string;
  adminId: string;
  adminEmail: string;
  action: string;
  details: string;
  recordId?: string;
  timestamp: string;
  ip?: string;
}

export type Language = 'en' | 'bn';
