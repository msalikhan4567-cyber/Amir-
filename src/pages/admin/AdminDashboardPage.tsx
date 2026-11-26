import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Shield,
  LayoutDashboard,
  Users,
  FileText,
  User,
  GraduationCap,
  Cpu,
  Layers,
  Award,
  Camera,
  BookOpen,
  MessageSquare,
  Bell,
  Globe,
  Image as ImageIcon,
  Search as SearchIcon,
  Palette,
  Settings,
  History,
  Rocket,
  Plus,
  Trash2,
  Edit2,
  Check,
  X,
  ExternalLink,
  Lock,
  Unlock,
  AlertTriangle,
  RefreshCw,
  Save,
  CheckCircle2
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { dataService, subscribeToData } from '../../services/dataService';
import {
  UserProfile,
  SiteSettings,
  Project,
  Skill,
  Education,
  Achievement,
  GalleryItem,
  BlogPost,
  Message,
  NotificationItem,
  ActivityLog,
  SkillCategory
} from '../../types';
import { Modal } from '../../components/common/Modal';
import { FirebaseConfigModal } from '../../components/common/FirebaseConfigModal';

export const AdminDashboardPage: React.FC = () => {
  const { user, isAdmin, isLoggedIn, switchDemoAccount } = useAuth();
  const { language, getContent, t } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [loading, setLoading] = useState(false);
  const [firebaseModalOpen, setFirebaseModalOpen] = useState(false);

  // Data states
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [education, setEducation] = useState<Education[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);

  // Search/Filter states
  const [userSearch, setUserSearch] = useState('');
  const [messageSearch, setMessageSearch] = useState('');

  // Editing Modals state
  const [editingProject, setEditingProject] = useState<Partial<Project> | null>(null);
  const [editingSkill, setEditingSkill] = useState<Partial<Skill> | null>(null);
  const [editingEdu, setEditingEdu] = useState<Partial<Education> | null>(null);
  const [editingAch, setEditingAch] = useState<Partial<Achievement> | null>(null);
  const [editingGallery, setEditingGallery] = useState<Partial<GalleryItem> | null>(null);
  const [editingBlog, setEditingBlog] = useState<Partial<BlogPost> | null>(null);
  const [replyingMessage, setReplyingMessage] = useState<Message | null>(null);
  const [replyText, setReplyText] = useState('');
  const [newNotifTitleEn, setNewNotifTitleEn] = useState('');
  const [newNotifTitleBn, setNewNotifTitleBn] = useState('');
  const [newNotifMsgEn, setNewNotifMsgEn] = useState('');
  const [newNotifMsgBn, setNewNotifMsgBn] = useState('');

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [u, s, p, sk, e, a, g, b, m, n, l] = await Promise.all([
        dataService.getUsers(),
        dataService.getSettings(),
        dataService.getProjects(false),
        dataService.getSkills(),
        dataService.getEducation(),
        dataService.getAchievements(),
        dataService.getGallery(),
        dataService.getBlogPosts(false),
        dataService.getMessages(),
        dataService.getNotifications(),
        dataService.getActivityLogs()
      ]);
      setUsers(u);
      setSettings(s);
      setProjects(p);
      setSkills(sk);
      setEducation(e);
      setAchievements(a);
      setGallery(g);
      setBlogPosts(b);
      setMessages(m);
      setNotifications(n);
      setActivityLogs(l);
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAllData();
    const unsub = subscribeToData('*', () => {
      loadAllData();
    });
    return unsub;
  }, []);

  // Access Denied guard
  if (!isAdmin || !user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-8 shadow-xl text-center space-y-5">
          <div className="w-14 h-14 rounded-2xl bg-rose-100 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
            <Lock className="w-7 h-7" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-neutral-900 dark:text-white">
              {t('alertAccessDenied')}
            </h2>
            <p className="text-xs text-neutral-500 mt-2 leading-relaxed">
              The Admin Control Center is restricted to verified administrators. Public registration does not grant administrative privileges.
            </p>
          </div>
          <div className="pt-2 flex flex-col gap-2.5">
            <button
              onClick={async () => {
                await switchDemoAccount('admin');
                showToast('Switched to Administrator (Amir Hamza)', 'success');
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <Shield className="w-4 h-4" />
              <span>Switch to Admin Persona (Amir Hamza)</span>
            </button>
            <Link
              to="/dashboard"
              className="w-full py-2.5 px-4 rounded-xl border border-neutral-300 dark:border-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
            >
              Return to User Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Admin Navigation Items (18 tabs + Deployment guide)
  const navTabs = [
    { id: 'dashboard', label: t('adminTabDashboard'), icon: LayoutDashboard },
    { id: 'users', label: t('adminTabUsers'), icon: Users, badge: users.length },
    { id: 'content', label: t('adminTabContent'), icon: FileText },
    { id: 'about', label: t('adminTabAbout'), icon: User },
    { id: 'education', label: t('adminTabEducation'), icon: GraduationCap },
    { id: 'skills', label: t('adminTabSkills'), icon: Cpu, badge: skills.length },
    { id: 'projects', label: t('adminTabProjects'), icon: Layers, badge: projects.length },
    { id: 'achievements', label: t('adminTabAchievements'), icon: Award },
    { id: 'gallery', label: t('adminTabGallery'), icon: Camera },
    { id: 'blog', label: t('adminTabBlog'), icon: BookOpen, badge: blogPosts.length },
    { id: 'messages', label: t('adminTabMessages'), icon: MessageSquare, badge: messages.filter(m => !m.read).length },
    { id: 'notifications', label: t('adminTabNotifications'), icon: Bell },
    { id: 'language', label: t('adminTabLanguage'), icon: Globe },
    { id: 'media', label: t('adminTabMedia'), icon: ImageIcon },
    { id: 'seo', label: t('adminTabSeo'), icon: SearchIcon },
    { id: 'appearance', label: t('adminTabAppearance'), icon: Palette },
    { id: 'general', label: t('adminTabGeneral'), icon: Settings },
    { id: 'logs', label: t('adminTabActivityLogs'), icon: History },
    { id: 'deployment', label: t('adminTabDeployment'), icon: Rocket }
  ];

  // User Actions
  const handleToggleBlock = async (u: UserProfile) => {
    const newStatus = u.status === 'suspended' ? 'active' : 'suspended';
    await dataService.updateUserStatus(u.uid, newStatus, user.uid, user.email);
    showToast(`User ${u.displayName} status set to ${newStatus}`, 'info');
  };

  const handleToggleRole = async (u: UserProfile) => {
    const newRole = u.role === 'admin' ? 'user' : 'admin';
    await dataService.updateUserRole(u.uid, newRole, user.uid, user.email);
    showToast(`User ${u.displayName} role set to ${newRole}`, 'info');
  };

  const handleDeleteUser = async (u: UserProfile) => {
    if (u.uid === user.uid) {
      showToast('You cannot delete your own admin account.', 'warning');
      return;
    }
    if (confirm(`Permanently delete user ${u.displayName} (${u.email})?`)) {
      await dataService.deleteUser(u.uid, user.uid, user.email);
      showToast('User deleted successfully', 'success');
    }
  };

  // Message Actions
  const handleToggleReadMessage = async (msg: Message) => {
    await dataService.updateMessage(msg.id, { read: !msg.read }, user.uid, user.email);
    showToast(`Message marked as ${!msg.read ? 'read' : 'unread'}`, 'info');
  };

  const handleSendReply = async () => {
    if (!replyingMessage) return;
    await dataService.updateMessage(
      replyingMessage.id,
      { replied: true, replyNotes: replyText.trim(), read: true },
      user.uid,
      user.email
    );
    showToast('Reply notes recorded and status updated.', 'success');
    setReplyingMessage(null);
    setReplyText('');
  };

  const handleDeleteMessage = async (id: string) => {
    if (confirm('Delete this contact message permanently?')) {
      await dataService.deleteMessage(id, user.uid, user.email);
      showToast('Message deleted', 'success');
    }
  };

  // Settings Save
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    await dataService.updateSettings(settings, user.uid, user.email);
    showToast('Website configuration successfully updated!', 'success');
  };

  // Broadcast Notification
  const handleBroadcastNotification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNotifTitleEn || !newNotifMsgEn) {
      showToast('Please enter notification title and message.', 'warning');
      return;
    }
    await dataService.createNotification({
      userId: 'all',
      titleEn: newNotifTitleEn.trim(),
      titleBn: newNotifTitleBn.trim() || newNotifTitleEn.trim(),
      messageEn: newNotifMsgEn.trim(),
      messageBn: newNotifMsgBn.trim() || newNotifMsgEn.trim(),
      type: 'announcement'
    });
    showToast('Broadcast notification dispatched to all registered users!', 'success');
    setNewNotifTitleEn('');
    setNewNotifTitleBn('');
    setNewNotifMsgEn('');
    setNewNotifMsgBn('');
  };

  return (
    <div className="min-h-screen bg-neutral-100/70 dark:bg-neutral-950 transition-colors py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Header Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-amber-500 text-white shadow-md">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                  {t('adminTitle')}
                </h1>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                  Full Control Mode
                </span>
              </div>
              <p className="text-xs text-neutral-500 mt-0.5">{t('adminSubtitle')}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setFirebaseModalOpen(true)}
              className="px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors flex items-center gap-1.5"
            >
              <Rocket className="w-3.5 h-3.5 text-amber-500" />
              <span>Firebase Config</span>
            </button>
            <button
              onClick={loadAllData}
              className="p-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300 transition-colors"
              title="Refresh Data"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            </button>
            <Link
              to="/"
              className="px-3.5 py-2 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 text-xs font-bold hover:opacity-90 transition-opacity"
            >
              View Public Site
            </Link>
          </div>
        </div>

        {/* 2-Column Layout: Responsive Tabs Bar + Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Nav */}
          <div className="lg:col-span-3 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-2 shadow-sm space-y-0.5 max-h-[82vh] overflow-y-auto">
            {navTabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-bold shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  <div className="flex items-center gap-2.5 truncate">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                        isActive
                          ? 'bg-white/20 text-white dark:bg-neutral-950/20 dark:text-neutral-950'
                          : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Tab Content Panel */}
          <div className="lg:col-span-9 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 shadow-sm">
            {/* 1. DASHBOARD OVERVIEW */}
            {activeTab === 'dashboard' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    System Analytics & Overview
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Key performance indicators and activity pulse across Amir Hamza's portal.
                  </p>
                </div>

                {/* 6 KPI Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                    <span className="text-[11px] text-neutral-500 font-medium">{t('adminKpiTotalUsers')}</span>
                    <div className="text-2xl font-extrabold text-neutral-900 dark:text-white mt-1">
                      {users.length}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                    <span className="text-[11px] text-neutral-500 font-medium">{t('adminKpiActiveUsers')}</span>
                    <div className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">
                      {users.filter(u => u.status === 'active').length}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                    <span className="text-[11px] text-neutral-500 font-medium">{t('adminKpiBlockedUsers')}</span>
                    <div className="text-2xl font-extrabold text-rose-600 dark:text-rose-400 mt-1">
                      {users.filter(u => u.status === 'suspended').length}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                    <span className="text-[11px] text-neutral-500 font-medium">{t('adminKpiTotalProjects')}</span>
                    <div className="text-2xl font-extrabold text-neutral-900 dark:text-white mt-1">
                      {projects.length}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                    <span className="text-[11px] text-neutral-500 font-medium">{t('adminKpiTotalMessages')}</span>
                    <div className="text-2xl font-extrabold text-neutral-900 dark:text-white mt-1">
                      {messages.length}
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                    <span className="text-[11px] text-neutral-500 font-medium">{t('adminKpiUnreadMessages')}</span>
                    <div className="text-2xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
                      {messages.filter(m => !m.read).length}
                    </div>
                  </div>
                </div>

                {/* Visual Analytics Bars */}
                <div className="p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-850 space-y-3">
                  <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
                    Content Distribution & Engagement
                  </h3>
                  <div className="space-y-2 text-xs">
                    <div>
                      <div className="flex justify-between text-neutral-600 dark:text-neutral-400 mb-1">
                        <span>Projects Published</span>
                        <span>{projects.filter(p => p.published).length} / {projects.length}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full"
                          style={{ width: `${projects.length ? (projects.filter(p => p.published).length / projects.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-neutral-600 dark:text-neutral-400 mb-1">
                        <span>Articles Published</span>
                        <span>{blogPosts.filter(b => b.published).length} / {blogPosts.length}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
                        <div
                          className="h-full bg-blue-500 rounded-full"
                          style={{ width: `${blogPosts.length ? (blogPosts.filter(b => b.published).length / blogPosts.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-neutral-600 dark:text-neutral-400 mb-1">
                        <span>Inquiries Replied</span>
                        <span>{messages.filter(m => m.replied).length} / {messages.length}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-neutral-200 dark:bg-neutral-700 overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full"
                          style={{ width: `${messages.length ? (messages.filter(m => m.replied).length / messages.length) * 100 : 0}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Recent Activities & Registrations Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
                      {t('adminKpiRecentRegistrations')}
                    </h3>
                    <div className="space-y-2">
                      {users.slice(0, 4).map(u => (
                        <div
                          key={u.uid}
                          className="p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-850 flex items-center justify-between text-xs"
                        >
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center font-bold text-[10px]">
                              {u.displayName.charAt(0)}
                            </div>
                            <div>
                              <div className="font-semibold text-neutral-900 dark:text-white">
                                {u.displayName}
                              </div>
                              <div className="text-[10px] text-neutral-400">{u.email}</div>
                            </div>
                          </div>
                          <span className="text-[10px] text-neutral-400">
                            {u.createdAt ? u.createdAt.split('T')[0] : '2024'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-100 uppercase tracking-wider">
                      {t('adminKpiRecentActivity')}
                    </h3>
                    <div className="space-y-2">
                      {activityLogs.slice(0, 4).map(log => (
                        <div
                          key={log.id}
                          className="p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-850 space-y-1 text-xs"
                        >
                          <div className="flex items-center justify-between font-semibold text-neutral-900 dark:text-white text-[11px]">
                            <span>{log.action}</span>
                            <span className="text-[10px] text-neutral-400 font-normal">
                              {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          <p className="text-[11px] text-neutral-500 line-clamp-1">{log.details}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2. USER MANAGEMENT */}
            {activeTab === 'users' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {t('adminTabUsers')}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Manage registered accounts, suspend access, toggle roles, or delete users.
                    </p>
                  </div>

                  <div className="relative w-full sm:w-64">
                    <SearchIcon className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
                    <input
                      type="text"
                      value={userSearch}
                      onChange={e => setUserSearch(e.target.value)}
                      placeholder="Search users..."
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto border border-neutral-200 dark:border-neutral-800 rounded-2xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-neutral-50 dark:bg-neutral-800/60 text-neutral-500 font-semibold border-b border-neutral-200 dark:border-neutral-800">
                      <tr>
                        <th className="p-3.5">User</th>
                        <th className="p-3.5">Role</th>
                        <th className="p-3.5">Status</th>
                        <th className="p-3.5">Joined</th>
                        <th className="p-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                      {users
                        .filter(u =>
                          u.displayName.toLowerCase().includes(userSearch.toLowerCase()) ||
                          u.email.toLowerCase().includes(userSearch.toLowerCase())
                        )
                        .map(u => (
                          <tr key={u.uid} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-850">
                            <td className="p-3.5">
                              <div className="flex items-center gap-2.5">
                                <div className="w-7 h-7 rounded-full bg-neutral-200 dark:bg-neutral-700 flex items-center justify-center font-bold text-xs shrink-0">
                                  {u.displayName.charAt(0)}
                                </div>
                                <div>
                                  <div className="font-semibold text-neutral-900 dark:text-white">
                                    {u.displayName}
                                  </div>
                                  <div className="text-[10px] text-neutral-400">{u.email}</div>
                                </div>
                              </div>
                            </td>
                            <td className="p-3.5">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                  u.role === 'admin'
                                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                                    : 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300'
                                }`}
                              >
                                {u.role}
                              </span>
                            </td>
                            <td className="p-3.5">
                              <span
                                className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                                  u.status === 'active'
                                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                    : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                                }`}
                              >
                                {u.status}
                              </span>
                            </td>
                            <td className="p-3.5 text-neutral-500">
                              {u.createdAt ? u.createdAt.split('T')[0] : '2024'}
                            </td>
                            <td className="p-3.5 text-right">
                              <div className="flex items-center justify-end gap-1.5">
                                <button
                                  onClick={() => handleToggleBlock(u)}
                                  className={`p-1.5 rounded-lg border text-xs font-semibold ${
                                    u.status === 'suspended'
                                      ? 'border-emerald-300 text-emerald-600 hover:bg-emerald-50'
                                      : 'border-amber-300 text-amber-600 hover:bg-amber-50'
                                  }`}
                                  title={u.status === 'suspended' ? 'Unblock user' : 'Block user'}
                                >
                                  {u.status === 'suspended' ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                                </button>
                                <button
                                  onClick={() => handleToggleRole(u)}
                                  className="p-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                  title="Toggle Role (Admin/User)"
                                >
                                  <Shield className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => handleDeleteUser(u)}
                                  className="p-1.5 rounded-lg border border-rose-300 dark:border-rose-900 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950"
                                  title="Delete user"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 3. WEBSITE CONTENT */}
            {activeTab === 'content' && settings && (
              <form onSubmit={handleSaveSettings} className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('adminTabContent')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Edit homepage hero headlines, owner titles, and taglines in English and Bengali.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Owner Name (English)
                    </label>
                    <input
                      type="text"
                      value={settings.ownerNameEn}
                      onChange={e => setSettings({ ...settings, ownerNameEn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Owner Name (বাংলা)
                    </label>
                    <input
                      type="text"
                      value={settings.ownerNameBn}
                      onChange={e => setSettings({ ...settings, ownerNameBn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Profession Badge (English)
                    </label>
                    <input
                      type="text"
                      value={settings.professionEn}
                      onChange={e => setSettings({ ...settings, professionEn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Profession Badge (বাংলা)
                    </label>
                    <input
                      type="text"
                      value={settings.professionBn}
                      onChange={e => setSettings({ ...settings, professionBn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Hero Tagline (English)
                    </label>
                    <textarea
                      rows={3}
                      value={settings.heroTaglineEn}
                      onChange={e => setSettings({ ...settings, heroTaglineEn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Hero Tagline (বাংলা)
                    </label>
                    <textarea
                      rows={3}
                      value={settings.heroTaglineBn}
                      onChange={e => setSettings({ ...settings, heroTaglineBn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 resize-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Profile Photo URL
                  </label>
                  <input
                    type="url"
                    value={settings.profilePhotoUrl}
                    onChange={e => setSettings({ ...settings, profilePhotoUrl: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs hover:opacity-90 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{t('actionSave')}</span>
                </button>
              </form>
            )}

            {/* 4. ABOUT ME MANAGEMENT */}
            {activeTab === 'about' && settings && (
              <form onSubmit={handleSaveSettings} className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('adminTabAbout')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Edit the comprehensive biography text for both English and Bengali audiences.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Full Biography (English)
                  </label>
                  <textarea
                    rows={8}
                    value={settings.aboutTextEn}
                    onChange={e => setSettings({ ...settings, aboutTextEn: e.target.value })}
                    className="w-full p-3 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 leading-relaxed font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    সম্পূর্ণ পরিচিতি ও জীবনী (বাংলা)
                  </label>
                  <textarea
                    rows={8}
                    value={settings.aboutTextBn}
                    onChange={e => setSettings({ ...settings, aboutTextBn: e.target.value })}
                    className="w-full p-3 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 leading-relaxed font-mono"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs hover:opacity-90 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{t('actionSave')}</span>
                </button>
              </form>
            )}

            {/* 5. EDUCATION MANAGEMENT */}
            {activeTab === 'education' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {t('adminTabEducation')}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Manage academic institutions, degrees, and GPA records.
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setEditingEdu({
                        degreeEn: '',
                        degreeBn: '',
                        institutionEn: '',
                        institutionBn: '',
                        year: '2024',
                        grade: 'GPA 5.00',
                        descriptionEn: '',
                        descriptionBn: '',
                        current: false
                      })
                    }
                    className="px-3.5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('actionAdd')}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {education.map(e => (
                    <div
                      key={e.id}
                      className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-850 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1 text-xs">
                        <div className="font-bold text-neutral-900 dark:text-white text-sm">
                          {e.degreeEn}
                        </div>
                        <div className="text-neutral-500 font-medium">
                          {e.institutionEn} • {e.year} • <span className="text-emerald-600 font-bold">{e.grade}</span>
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-400 text-[11px] pt-1">
                          {e.descriptionEn}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => setEditingEdu(e)}
                          className="p-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={async () => {
                            if (confirm('Delete this education entry?')) {
                              await dataService.deleteEducation(e.id, user.uid, user.email);
                              showToast('Education record deleted', 'success');
                            }
                          }}
                          className="p-1.5 rounded-lg border border-rose-300 dark:border-rose-900 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. SKILLS MANAGEMENT */}
            {activeTab === 'skills' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {t('adminTabSkills')}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Add, update, or remove technical proficiencies.
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setEditingSkill({
                        name: '',
                        category: 'Frontend',
                        proficiency: 85,
                        featured: true
                      })
                    }
                    className="px-3.5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('actionAdd')}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {skills.map(s => (
                    <div
                      key={s.id}
                      className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-850 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-neutral-900 dark:text-white">{s.name}</span>
                          <span className="font-semibold text-neutral-500">{s.proficiency}%</span>
                        </div>
                        <div className="text-[10px] text-neutral-400">{s.category}</div>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => setEditingSkill(s)}
                          className="p-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={async () => {
                            if (confirm(`Delete skill "${s.name}"?`)) {
                              await dataService.deleteSkill(s.id, user.uid, user.email);
                              showToast('Skill deleted', 'success');
                            }
                          }}
                          className="p-1.5 rounded-lg border border-rose-300 dark:border-rose-900 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. PROJECTS MANAGEMENT */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {t('adminTabProjects')}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Manage portfolio projects, demo URLs, and GitHub repos.
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setEditingProject({
                        titleEn: '',
                        titleBn: '',
                        descriptionEn: '',
                        descriptionBn: '',
                        tags: ['React', 'TypeScript'],
                        imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
                        demoUrl: '',
                        githubUrl: '',
                        featured: false,
                        published: true
                      })
                    }
                    className="px-3.5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('actionAdd')}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {projects.map(p => (
                    <div
                      key={p.id}
                      className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-850 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={p.imageUrl}
                          alt={p.titleEn}
                          className="w-16 h-12 object-cover rounded-lg shrink-0"
                        />
                        <div className="space-y-0.5 text-xs">
                          <div className="font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                            <span>{p.titleEn}</span>
                            {p.featured && (
                              <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                                Featured
                              </span>
                            )}
                            <span
                              className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                                p.published ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-200 text-neutral-700'
                              }`}
                            >
                              {p.published ? 'Published' : 'Draft'}
                            </span>
                          </div>
                          <div className="text-[11px] text-neutral-500 truncate max-w-md">
                            {p.descriptionEn}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 self-end sm:self-auto">
                        <button
                          onClick={() => setEditingProject(p)}
                          className="p-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={async () => {
                            if (confirm(`Delete project "${p.titleEn}"?`)) {
                              await dataService.deleteProject(p.id, user.uid, user.email);
                              showToast('Project deleted', 'success');
                            }
                          }}
                          className="p-1.5 rounded-lg border border-rose-300 dark:border-rose-900 text-rose-600 hover:bg-rose-50 text-xs"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. ACHIEVEMENTS MANAGEMENT */}
            {activeTab === 'achievements' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {t('adminTabAchievements')}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Manage awards, certifications, and competition records.
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setEditingAch({
                        titleEn: '',
                        titleBn: '',
                        issuerEn: '',
                        issuerBn: '',
                        date: '2024',
                        descriptionEn: '',
                        descriptionBn: '',
                        badge: 'Honors'
                      })
                    }
                    className="px-3.5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('actionAdd')}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {achievements.map(a => (
                    <div
                      key={a.id}
                      className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-850 flex items-start justify-between gap-4 text-xs"
                    >
                      <div className="space-y-1">
                        <div className="font-bold text-neutral-900 dark:text-white text-sm">
                          {a.titleEn}
                        </div>
                        <div className="text-emerald-600 font-medium">
                          {a.issuerEn} • {a.date}
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-400 text-[11px]">
                          {a.descriptionEn}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => setEditingAch(a)}
                          className="p-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={async () => {
                            if (confirm(`Delete achievement "${a.titleEn}"?`)) {
                              await dataService.deleteAchievement(a.id, user.uid, user.email);
                              showToast('Achievement deleted', 'success');
                            }
                          }}
                          className="p-1.5 rounded-lg border border-rose-300 dark:border-rose-900 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 9. GALLERY MANAGEMENT */}
            {activeTab === 'gallery' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {t('adminTabGallery')}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Upload and curate photos of campus life, workshops, and tech symposiums.
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setEditingGallery({
                        captionEn: '',
                        captionBn: '',
                        imageUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
                        category: 'Campus',
                        date: '2024'
                      })
                    }
                    className="px-3.5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('actionAdd')}</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {gallery.map(g => (
                    <div
                      key={g.id}
                      className="group relative rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-800 aspect-video bg-neutral-100 dark:bg-neutral-800"
                    >
                      <img src={g.imageUrl} alt={g.captionEn} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
                        <button
                          onClick={() => setEditingGallery(g)}
                          className="p-2 rounded-lg bg-white/90 text-neutral-900 hover:bg-white"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={async () => {
                            if (confirm('Delete this gallery photo?')) {
                              await dataService.deleteGalleryItem(g.id, user.uid, user.email);
                              showToast('Gallery image deleted', 'success');
                            }
                          }}
                          className="p-2 rounded-lg bg-rose-600 text-white hover:bg-rose-700"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 10. BLOG MANAGEMENT */}
            {activeTab === 'blog' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {t('adminTabBlog')}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Author and manage articles in both English and Bengali.
                    </p>
                  </div>
                  <button
                    onClick={() =>
                      setEditingBlog({
                        titleEn: '',
                        titleBn: '',
                        summaryEn: '',
                        summaryBn: '',
                        contentEn: '',
                        contentBn: '',
                        coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80',
                        tags: ['Software', 'CS'],
                        published: true,
                        readTime: '5 min'
                      })
                    }
                    className="px-3.5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('actionAdd')}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {blogPosts.map(b => (
                    <div
                      key={b.id}
                      className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-850 flex items-center justify-between gap-4 text-xs"
                    >
                      <div className="space-y-1 max-w-xl">
                        <div className="font-bold text-neutral-900 dark:text-white text-sm flex items-center gap-2">
                          <span>{b.titleEn}</span>
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              b.published ? 'bg-emerald-100 text-emerald-800' : 'bg-neutral-200 text-neutral-700'
                            }`}
                          >
                            {b.published ? 'Published' : 'Draft'}
                          </span>
                        </div>
                        <div className="text-neutral-500 text-[11px] truncate">{b.summaryEn}</div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          onClick={() => setEditingBlog(b)}
                          className="p-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={async () => {
                            if (confirm(`Delete post "${b.titleEn}"?`)) {
                              await dataService.deleteBlogPost(b.id, user.uid, user.email);
                              showToast('Article deleted', 'success');
                            }
                          }}
                          className="p-1.5 rounded-lg border border-rose-300 dark:border-rose-900 text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 11. CONTACT MESSAGES */}
            {activeTab === 'messages' && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {t('adminTabMessages')}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      Review incoming inquiries, record reply notes, or mark as read.
                    </p>
                  </div>
                  <div className="relative w-full sm:w-64">
                    <SearchIcon className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
                    <input
                      type="text"
                      value={messageSearch}
                      onChange={e => setMessageSearch(e.target.value)}
                      placeholder="Search messages..."
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {messages
                    .filter(
                      m =>
                        m.name.toLowerCase().includes(messageSearch.toLowerCase()) ||
                        m.email.toLowerCase().includes(messageSearch.toLowerCase()) ||
                        m.subject.toLowerCase().includes(messageSearch.toLowerCase())
                    )
                    .map(m => (
                      <div
                        key={m.id}
                        className={`p-4 rounded-xl border text-xs space-y-3 transition-colors ${
                          m.read
                            ? 'bg-neutral-50/50 dark:bg-neutral-850 border-neutral-200 dark:border-neutral-800'
                            : 'bg-white dark:bg-neutral-800 border-amber-300 dark:border-amber-700 shadow-sm'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-neutral-900 dark:text-white">{m.name}</span>
                            <span className="text-neutral-400">({m.email})</span>
                            {!m.read && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">
                                Unread
                              </span>
                            )}
                            {m.replied && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
                                Replied
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-neutral-400">
                            {new Date(m.createdAt).toLocaleString()}
                          </span>
                        </div>

                        <div className="font-semibold text-neutral-800 dark:text-neutral-200">
                          {m.subject}
                        </div>

                        <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed whitespace-pre-line bg-white/60 dark:bg-neutral-900/60 p-3 rounded-lg border border-neutral-100 dark:border-neutral-800">
                          {m.message}
                        </p>

                        {m.replyNotes && (
                          <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 text-[11px]">
                            <span className="font-bold">Reply note: </span>
                            {m.replyNotes}
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-2 border-t border-neutral-100 dark:border-neutral-800">
                          <button
                            onClick={() => handleToggleReadMessage(m)}
                            className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
                          >
                            {m.read ? 'Mark Unread' : 'Mark as Read'}
                          </button>

                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setReplyingMessage(m);
                                setReplyText(m.replyNotes || '');
                              }}
                              className="px-2.5 py-1 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold"
                            >
                              Reply / Notes
                            </button>
                            <button
                              onClick={() => handleDeleteMessage(m.id)}
                              className="p-1 rounded-lg text-rose-600 hover:bg-rose-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {/* 12. NOTIFICATIONS MANAGEMENT */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('adminTabNotifications')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Broadcast system alerts or announcements to registered users.
                  </p>
                </div>

                <form onSubmit={handleBroadcastNotification} className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-850 space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-800 dark:text-neutral-200">
                    Dispatch System Announcement
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        Title (English)
                      </label>
                      <input
                        type="text"
                        required
                        value={newNotifTitleEn}
                        onChange={e => setNewNotifTitleEn(e.target.value)}
                        placeholder="e.g. Scheduled Maintenance"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        Title (বাংলা)
                      </label>
                      <input
                        type="text"
                        value={newNotifTitleBn}
                        onChange={e => setNewNotifTitleBn(e.target.value)}
                        placeholder="যেমন: নতুন আপডেট প্রকাশ"
                        className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        Message (English)
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={newNotifMsgEn}
                        onChange={e => setNewNotifMsgEn(e.target.value)}
                        placeholder="Announcement content..."
                        className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                        বার্তা (বাংলা)
                      </label>
                      <textarea
                        rows={2}
                        value={newNotifMsgBn}
                        onChange={e => setNewNotifMsgBn(e.target.value)}
                        placeholder="বিজ্ঞপ্তি টেক্সট..."
                        className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 resize-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold"
                  >
                    Broadcast to All Users
                  </button>
                </form>

                <div className="space-y-2 pt-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Existing System Notifications
                  </h3>
                  {notifications.map(n => (
                    <div
                      key={n.id}
                      className="p-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-850 flex items-center justify-between text-xs"
                    >
                      <div>
                        <div className="font-semibold text-neutral-900 dark:text-white">
                          {n.titleEn}
                        </div>
                        <div className="text-neutral-500 text-[11px]">{n.messageEn}</div>
                      </div>
                      <span className="text-[10px] text-neutral-400">
                        {n.createdAt.split('T')[0]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 13. LANGUAGE MANAGEMENT */}
            {activeTab === 'language' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('adminTabLanguage')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Inspect the centralized English / Bengali dictionary and verification rules.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 space-y-3 text-xs">
                  <div className="flex items-center gap-2 font-bold text-neutral-900 dark:text-white">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Zero Untranslated Keys Policy Enforced</span>
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-[11px]">
                    Every UI element, button label, notification prompt, and database entity has distinct English and Bengali properties. Content is dynamically served based on user language preference and persistent in localStorage.
                  </p>
                </div>
              </div>
            )}

            {/* 14. MEDIA LIBRARY */}
            {activeTab === 'media' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('adminTabMedia')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Assets and image storage references across projects and gallery.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[...gallery.map(g => g.imageUrl), ...projects.map(p => p.imageUrl)].map((url, i) => (
                    <div
                      key={i}
                      className="group relative rounded-xl overflow-hidden aspect-square border border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-800"
                    >
                      <img src={url} alt={`media-${i}`} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2 text-center">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(url);
                            showToast('Media URL copied!', 'info');
                          }}
                          className="px-2 py-1 rounded bg-white text-neutral-900 font-bold text-[10px]"
                        >
                          Copy URL
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 15. SEO SETTINGS */}
            {activeTab === 'seo' && settings && (
              <form onSubmit={handleSaveSettings} className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('adminTabSeo')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Configure search engine meta tags, OpenGraph previews, and indexing.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={settings.seoTitle}
                    onChange={e => setSettings({ ...settings, seoTitle: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Meta Description
                  </label>
                  <textarea
                    rows={3}
                    value={settings.seoDescription}
                    onChange={e => setSettings({ ...settings, seoDescription: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs hover:opacity-90 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{t('actionSave')}</span>
                </button>
              </form>
            )}

            {/* 16. WEBSITE APPEARANCE */}
            {activeTab === 'appearance' && settings && (
              <form onSubmit={handleSaveSettings} className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('adminTabAppearance')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Customize brand colors, layout style, and dark mode presets.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Brand Accent Color
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="color"
                      value={settings.accentColor || '#10b981'}
                      onChange={e => setSettings({ ...settings, accentColor: e.target.value })}
                      className="w-10 h-10 rounded-lg cursor-pointer border-0"
                    />
                    <span className="text-xs font-mono text-neutral-600 dark:text-neutral-400">
                      {settings.accentColor || '#10b981'}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs hover:opacity-90 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{t('actionSave')}</span>
                </button>
              </form>
            )}

            {/* 17. GENERAL SETTINGS */}
            {activeTab === 'general' && settings && (
              <form onSubmit={handleSaveSettings} className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('adminTabGeneral')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Core site parameters, contact information, and maintenance status.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Website Title (English)
                    </label>
                    <input
                      type="text"
                      value={settings.websiteTitle}
                      onChange={e => setSettings({ ...settings, websiteTitle: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      ওয়েবসাইট শিরোনাম (বাংলা)
                    </label>
                    <input
                      type="text"
                      value={settings.websiteTitleBn}
                      onChange={e => setSettings({ ...settings, websiteTitleBn: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Contact Email
                    </label>
                    <input
                      type="email"
                      value={settings.contactEmail}
                      onChange={e => setSettings({ ...settings, contactEmail: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      Contact Phone
                    </label>
                    <input
                      type="text"
                      value={settings.contactPhone}
                      onChange={e => setSettings({ ...settings, contactPhone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <input
                    type="checkbox"
                    id="maint"
                    checked={settings.maintenanceMode}
                    onChange={e => setSettings({ ...settings, maintenanceMode: e.target.checked })}
                    className="w-4 h-4 rounded text-emerald-600"
                  />
                  <label htmlFor="maint" className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                    Maintenance Mode (Alerts public visitors of updates)
                  </label>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs hover:opacity-90 flex items-center gap-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{t('actionSave')}</span>
                </button>
              </form>
            )}

            {/* 18. ACTIVITY LOGS */}
            {activeTab === 'logs' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('adminTabActivityLogs')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Immutable security and audit trail recording all administrative operations.
                  </p>
                </div>

                <div className="space-y-2">
                  {activityLogs.map(log => (
                    <div
                      key={log.id}
                      className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-850 space-y-1 text-xs"
                    >
                      <div className="flex items-center justify-between font-bold text-neutral-900 dark:text-white">
                        <span className="font-mono text-emerald-600 dark:text-emerald-400">
                          {log.action}
                        </span>
                        <span className="text-[10px] text-neutral-400 font-normal">
                          {new Date(log.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-neutral-600 dark:text-neutral-300">{log.details}</p>
                      <div className="text-[10px] text-neutral-400 flex items-center gap-3 pt-1">
                        <span>Admin: {log.adminEmail}</span>
                        {log.recordId && <span>Record: {log.recordId}</span>}
                        <span>IP: {log.ip || '127.0.0.1'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 19. DEPLOYMENT & FIREBASE GUIDE */}
            {activeTab === 'deployment' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    Phase 12 — Production Deployment & Security Setup Guide
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Instructions for connecting live Firebase services and deploying hardened rules.
                  </p>
                </div>

                <div className="space-y-4 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 space-y-2">
                    <h3 className="font-bold text-neutral-900 dark:text-white">
                      1. Firebase Project Setup & Web App Creation
                    </h3>
                    <p>
                      Create a project in the <a href="https://console.firebase.google.com" target="_blank" rel="noreferrer" className="text-blue-500 underline">Firebase Console</a>, enable <strong>Cloud Firestore</strong> (Production mode), and register a Web App.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 space-y-2">
                    <h3 className="font-bold text-neutral-900 dark:text-white">
                      2. Authentication Providers
                    </h3>
                    <p>
                      Enable <strong>Email/Password</strong> and <strong>Google Sign-In</strong> in Firebase Console &gt; Authentication &gt; Sign-in method.
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 space-y-2">
                    <h3 className="font-bold text-neutral-900 dark:text-white">
                      3. Deploy Hardened Security Rules
                    </h3>
                    <p>
                      Run in your terminal to deploy the generated <code>firestore.rules</code> and <code>storage.rules</code>:
                    </p>
                    <pre className="p-2.5 rounded-lg bg-neutral-950 text-emerald-400 font-mono text-[11px] overflow-x-auto">
                      firebase deploy --only firestore:rules,storage
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Project Modal */}
      {editingProject && (
        <Modal
          isOpen={Boolean(editingProject)}
          onClose={() => setEditingProject(null)}
          title={editingProject.id ? 'Edit Project' : 'Add New Project'}
        >
          <form
            onSubmit={async e => {
              e.preventDefault();
              await dataService.saveProject(editingProject, user.uid, user.email);
              showToast('Project saved successfully!', 'success');
              setEditingProject(null);
            }}
            className="space-y-4 text-xs"
          >
            <div>
              <label className="block font-semibold mb-1">Title (English) *</label>
              <input
                type="text"
                required
                value={editingProject.titleEn || ''}
                onChange={e => setEditingProject({ ...editingProject, titleEn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Title (বাংলা) *</label>
              <input
                type="text"
                required
                value={editingProject.titleBn || ''}
                onChange={e => setEditingProject({ ...editingProject, titleBn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Description (English)</label>
              <textarea
                rows={3}
                value={editingProject.descriptionEn || ''}
                onChange={e => setEditingProject({ ...editingProject, descriptionEn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 resize-none"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Description (বাংলা)</label>
              <textarea
                rows={3}
                value={editingProject.descriptionBn || ''}
                onChange={e => setEditingProject({ ...editingProject, descriptionBn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 resize-none"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Image URL</label>
              <input
                type="url"
                value={editingProject.imageUrl || ''}
                onChange={e => setEditingProject({ ...editingProject, imageUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Demo URL</label>
                <input
                  type="url"
                  value={editingProject.demoUrl || ''}
                  onChange={e => setEditingProject({ ...editingProject, demoUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">GitHub URL</label>
                <input
                  type="url"
                  value={editingProject.githubUrl || ''}
                  onChange={e => setEditingProject({ ...editingProject, githubUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                />
              </div>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editingProject.featured}
                  onChange={e => setEditingProject({ ...editingProject, featured: e.target.checked })}
                />
                <span>Featured Project</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={editingProject.published}
                  onChange={e => setEditingProject({ ...editingProject, published: e.target.checked })}
                />
                <span>Published</span>
              </label>
            </div>
            <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingProject(null)}
                className="px-4 py-2 rounded-lg border text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold"
              >
                Save Project
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Edit Skill Modal */}
      {editingSkill && (
        <Modal
          isOpen={Boolean(editingSkill)}
          onClose={() => setEditingSkill(null)}
          title={editingSkill.id ? 'Edit Skill' : 'Add Skill'}
        >
          <form
            onSubmit={async e => {
              e.preventDefault();
              await dataService.saveSkill(editingSkill, user.uid, user.email);
              showToast('Skill saved', 'success');
              setEditingSkill(null);
            }}
            className="space-y-4 text-xs"
          >
            <div>
              <label className="block font-semibold mb-1">Skill Name *</label>
              <input
                type="text"
                required
                value={editingSkill.name || ''}
                onChange={e => setEditingSkill({ ...editingSkill, name: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Category</label>
              <select
                value={editingSkill.category}
                onChange={e => setEditingSkill({ ...editingSkill, category: e.target.value as SkillCategory })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              >
                {['Frontend', 'Backend', 'Database', 'DevOps', 'Tools', 'Language', 'Soft Skills'].map(c => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold mb-1">Proficiency ({editingSkill.proficiency}%)</label>
              <input
                type="range"
                min="10"
                max="100"
                value={editingSkill.proficiency || 80}
                onChange={e => setEditingSkill({ ...editingSkill, proficiency: Number(e.target.value) })}
                className="w-full"
              />
            </div>
            <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingSkill(null)}
                className="px-4 py-2 rounded-lg border text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold"
              >
                Save Skill
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Edit Education Modal */}
      {editingEdu && (
        <Modal
          isOpen={Boolean(editingEdu)}
          onClose={() => setEditingEdu(null)}
          title={editingEdu.id ? 'Edit Education' : 'Add Education'}
        >
          <form
            onSubmit={async e => {
              e.preventDefault();
              await dataService.saveEducation(editingEdu, user.uid, user.email);
              showToast('Education saved', 'success');
              setEditingEdu(null);
            }}
            className="space-y-4 text-xs"
          >
            <div>
              <label className="block font-semibold mb-1">Degree Title (English) *</label>
              <input
                type="text"
                required
                value={editingEdu.degreeEn || ''}
                onChange={e => setEditingEdu({ ...editingEdu, degreeEn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">ডিগ্রি শিরোনাম (বাংলা) *</label>
              <input
                type="text"
                required
                value={editingEdu.degreeBn || ''}
                onChange={e => setEditingEdu({ ...editingEdu, degreeBn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Institution (English) *</label>
                <input
                  type="text"
                  required
                  value={editingEdu.institutionEn || ''}
                  onChange={e => setEditingEdu({ ...editingEdu, institutionEn: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">প্রতিষ্ঠান (বাংলা)</label>
                <input
                  type="text"
                  value={editingEdu.institutionBn || ''}
                  onChange={e => setEditingEdu({ ...editingEdu, institutionBn: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Year</label>
                <input
                  type="text"
                  value={editingEdu.year || ''}
                  onChange={e => setEditingEdu({ ...editingEdu, year: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Grade / CGPA</label>
                <input
                  type="text"
                  value={editingEdu.grade || ''}
                  onChange={e => setEditingEdu({ ...editingEdu, grade: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                />
              </div>
            </div>
            <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingEdu(null)}
                className="px-4 py-2 rounded-lg border text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold"
              >
                Save Education
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Edit Achievement Modal */}
      {editingAch && (
        <Modal
          isOpen={Boolean(editingAch)}
          onClose={() => setEditingAch(null)}
          title={editingAch.id ? 'Edit Achievement' : 'Add Achievement'}
        >
          <form
            onSubmit={async e => {
              e.preventDefault();
              await dataService.saveAchievement(editingAch, user.uid, user.email);
              showToast('Achievement saved', 'success');
              setEditingAch(null);
            }}
            className="space-y-4 text-xs"
          >
            <div>
              <label className="block font-semibold mb-1">Title (English) *</label>
              <input
                type="text"
                required
                value={editingAch.titleEn || ''}
                onChange={e => setEditingAch({ ...editingAch, titleEn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Title (বাংলা) *</label>
              <input
                type="text"
                required
                value={editingAch.titleBn || ''}
                onChange={e => setEditingAch({ ...editingAch, titleBn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Issuer / Organization</label>
                <input
                  type="text"
                  value={editingAch.issuerEn || ''}
                  onChange={e => setEditingAch({ ...editingAch, issuerEn: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">Badge</label>
                <input
                  type="text"
                  value={editingAch.badge || ''}
                  onChange={e => setEditingAch({ ...editingAch, badge: e.target.value })}
                  placeholder="e.g. National Finalist"
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                />
              </div>
            </div>
            <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingAch(null)}
                className="px-4 py-2 rounded-lg border text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold"
              >
                Save Achievement
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Edit Gallery Modal */}
      {editingGallery && (
        <Modal
          isOpen={Boolean(editingGallery)}
          onClose={() => setEditingGallery(null)}
          title={editingGallery.id ? 'Edit Photo' : 'Add Photo'}
        >
          <form
            onSubmit={async e => {
              e.preventDefault();
              await dataService.saveGalleryItem(editingGallery, user.uid, user.email);
              showToast('Gallery item saved', 'success');
              setEditingGallery(null);
            }}
            className="space-y-4 text-xs"
          >
            <div>
              <label className="block font-semibold mb-1">Caption (English) *</label>
              <input
                type="text"
                required
                value={editingGallery.captionEn || ''}
                onChange={e => setEditingGallery({ ...editingGallery, captionEn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">ক্যাপশন (বাংলা)</label>
              <input
                type="text"
                value={editingGallery.captionBn || ''}
                onChange={e => setEditingGallery({ ...editingGallery, captionBn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div>
              <label className="block font-semibold mb-1">Image URL *</label>
              <input
                type="url"
                required
                value={editingGallery.imageUrl || ''}
                onChange={e => setEditingGallery({ ...editingGallery, imageUrl: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>
            <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingGallery(null)}
                className="px-4 py-2 rounded-lg border text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold"
              >
                Save Photo
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Edit Blog Modal */}
      {editingBlog && (
        <Modal
          isOpen={Boolean(editingBlog)}
          onClose={() => setEditingBlog(null)}
          title={editingBlog.id ? 'Edit Article' : 'Write New Article'}
          maxWidth="max-w-3xl"
        >
          <form
            onSubmit={async e => {
              e.preventDefault();
              await dataService.saveBlogPost(editingBlog, user.uid, user.email);
              showToast('Article published successfully!', 'success');
              setEditingBlog(null);
            }}
            className="space-y-4 text-xs"
          >
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold mb-1">Title (English) *</label>
                <input
                  type="text"
                  required
                  value={editingBlog.titleEn || ''}
                  onChange={e => setEditingBlog({ ...editingBlog, titleEn: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                />
              </div>
              <div>
                <label className="block font-semibold mb-1">শিরোনাম (বাংলা) *</label>
                <input
                  type="text"
                  required
                  value={editingBlog.titleBn || ''}
                  onChange={e => setEditingBlog({ ...editingBlog, titleBn: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
                />
              </div>
            </div>

            <div>
              <label className="block font-semibold mb-1">Summary (English)</label>
              <input
                type="text"
                value={editingBlog.summaryEn || ''}
                onChange={e => setEditingBlog({ ...editingBlog, summaryEn: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Full Content (English)</label>
              <textarea
                rows={5}
                value={editingBlog.contentEn || ''}
                onChange={e => setEditingBlog({ ...editingBlog, contentEn: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 font-mono"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">সম্পূর্ণ বিষয়বস্তু (বাংলা)</label>
              <textarea
                rows={5}
                value={editingBlog.contentBn || ''}
                onChange={e => setEditingBlog({ ...editingBlog, contentBn: e.target.value })}
                className="w-full p-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 font-mono"
              />
            </div>

            <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingBlog(null)}
                className="px-4 py-2 rounded-lg border text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold"
              >
                Save Article
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* Reply Message Modal */}
      {replyingMessage && (
        <Modal
          isOpen={Boolean(replyingMessage)}
          onClose={() => setReplyingMessage(null)}
          title={`Reply to ${replyingMessage.name}`}
          subtitle={replyingMessage.email}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 rounded-xl bg-neutral-50 dark:bg-neutral-800 border text-neutral-700 dark:text-neutral-300 whitespace-pre-line">
              <span className="font-bold block mb-1">Original Message:</span>
              {replyingMessage.message}
            </div>

            <div>
              <label className="block font-semibold mb-1">
                Your Response / Resolution Notes
              </label>
              <textarea
                rows={4}
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                placeholder="Write resolution notes or message reply..."
                className="w-full p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setReplyingMessage(null)}
                className="px-4 py-2 rounded-lg border"
              >
                Cancel
              </button>
              <button
                onClick={handleSendReply}
                className="px-4 py-2 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-bold"
              >
                Save & Mark Replied
              </button>
            </div>
          </div>
        </Modal>
      )}

      <FirebaseConfigModal isOpen={firebaseModalOpen} onClose={() => setFirebaseModalOpen(false)} />
    </div>
  );
};
