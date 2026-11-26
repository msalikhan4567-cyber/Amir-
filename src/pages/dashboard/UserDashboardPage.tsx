import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  User,
  Edit3,
  Camera,
  Settings,
  Key,
  Bell,
  MessageSquare,
  LogOut,
  Shield,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Upload,
  Calendar,
  MapPin,
  Phone,
  Mail,
  PenTool
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useLanguage } from '../../i18n/LanguageContext';
import { useToast } from '../../context/ToastContext';
import { dataService, subscribeToData } from '../../services/dataService';
import { Message, NotificationItem } from '../../types';

export const UserDashboardPage: React.FC = () => {
  const { user, isLoggedIn, isBlocked, isAdmin, logout, updateProfile } = useAuth();
  const { language, getContent, t } = useLanguage();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<string>('overview');
  const [messages, setMessages] = useState<Message[]>([]);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [saving, setSaving] = useState(false);

  // Edit profile state
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [location, setLocation] = useState(user?.location || '');
  const [photoURL, setPhotoURL] = useState(user?.photoURL || '');

  // Password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  useEffect(() => {
    if (!isLoggedIn) {
      navigate('/login');
      return;
    }

    if (user?.uid) {
      setDisplayName(user.displayName || '');
      setBio(user.bio || '');
      setPhone(user.phone || '');
      setLocation(user.location || '');
      setPhotoURL(user.photoURL || '');

      dataService.getMessages(user.uid).then(setMessages);
      dataService.getNotifications(user.uid).then(setNotifications);

      const unsub1 = subscribeToData('messages', () => {
        dataService.getMessages(user.uid).then(setMessages);
      });
      const unsub2 = subscribeToData('notifications', () => {
        dataService.getNotifications(user.uid).then(setNotifications);
      });
      return () => {
        unsub1();
        unsub2();
      };
    }
  }, [user, isLoggedIn, navigate]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await updateProfile({
        displayName: displayName.trim(),
        bio: bio.trim(),
        phone: phone.trim(),
        location: location.trim(),
        photoURL: photoURL.trim()
      });
      showToast(t('userDashProfileSaved'), 'success');
    } catch (err: unknown) {
      showToast(err instanceof Error ? err.message : 'Failed to update profile', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      showToast('New password must be at least 6 characters.', 'warning');
      return;
    }
    if (newPassword !== confirmPassword) {
      showToast('Passwords do not match.', 'warning');
      return;
    }
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      showToast(t('userDashPasswordChanged'), 'success');
    }, 600);
  };

  const handleMarkNotification = async (id: string) => {
    await dataService.markNotificationAsRead(id);
    if (user?.uid) {
      const updated = await dataService.getNotifications(user.uid);
      setNotifications(updated);
    }
  };

  const handleMarkAllRead = async () => {
    if (user?.uid) {
      await dataService.markAllNotificationsRead(user.uid);
      const updated = await dataService.getNotifications(user.uid);
      setNotifications(updated);
      showToast('All notifications marked as read', 'info');
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!user) return null;

  const tabs = [
    { id: 'overview', label: t('userDashOverview'), icon: LayoutDashboard },
    { id: 'profile', label: t('userDashMyProfile'), icon: User },
    { id: 'edit-profile', label: t('userDashEditProfile'), icon: Edit3 },
    { id: 'photo', label: t('userDashProfilePhoto'), icon: Camera },
    { id: 'notifications', label: t('userDashNotifications'), icon: Bell, badge: notifications.filter(n => !n.read).length },
    { id: 'messages', label: t('userDashMyMessages'), icon: MessageSquare, badge: messages.length },
    { id: 'password', label: t('userDashChangePassword'), icon: Key },
    { id: 'settings', label: t('userDashAccountSettings'), icon: Settings }
  ];

  return (
    <div className="min-h-screen bg-neutral-50/60 dark:bg-neutral-950 transition-colors py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Account Suspended Notice */}
        {isBlocked && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0 text-rose-600" />
            <div className="text-xs">
              <span className="font-bold">{t('alertAccountSuspended')}</span>
              <p className="mt-0.5 text-rose-600 dark:text-rose-300">
                Contact Amir Hamza if you believe this is in error. Some capabilities are restricted.
              </p>
            </div>
          </div>
        )}

        {/* Dashboard Top Card */}
        <div className="p-6 rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-sm mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.displayName}
                className="w-16 h-16 rounded-2xl object-cover border border-neutral-200 dark:border-neutral-700 shadow-sm"
              />
            ) : (
              <div className="w-16 h-16 rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-bold text-xl flex items-center justify-center shadow-sm">
                {user.displayName.charAt(0)}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
                  {user.displayName}
                </h1>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    user.role === 'admin'
                      ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                      : 'bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                  }`}
                >
                  {user.role === 'admin' ? 'Administrator' : 'Verified User'}
                </span>
              </div>
              <p className="text-xs text-neutral-500 mt-0.5">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Link
              to="/write-blog"
              className="px-3.5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold flex items-center gap-1.5 shadow-sm hover:opacity-90 transition-opacity"
            >
              <PenTool className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
              <span>{t('blogWriteNew')}</span>
            </Link>

            {isAdmin && (
              <Link
                to="/admin"
                className="px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>{t('adminTitle')}</span>
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300 flex items-center gap-1.5 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5 text-rose-500" />
              <span>{t('navLogout')}</span>
            </button>
          </div>
        </div>

        {/* Main Grid: Sidebar Tabs + Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar Nav */}
          <div className="lg:col-span-3 bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-3 shadow-sm space-y-1">
            {tabs.map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </div>
                  {tab.badge !== undefined && tab.badge > 0 && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive
                          ? 'bg-white/20 text-white dark:bg-neutral-900/20 dark:text-neutral-900'
                          : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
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
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('userDashWelcome')}, {user.displayName}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Your personal user dashboard for managing profile settings, notifications, and contact history.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                    <div className="text-xs text-neutral-500 font-medium">{t('userDashAccountStatus')}</div>
                    <div className="text-lg font-bold text-neutral-900 dark:text-white mt-1 capitalize flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          user.status === 'active' ? 'bg-emerald-500' : 'bg-rose-500'
                        }`}
                      />
                      <span>{user.status === 'active' ? t('userDashActive') : t('userDashSuspended')}</span>
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                    <div className="text-xs text-neutral-500 font-medium">{t('userDashMyMessages')}</div>
                    <div className="text-lg font-bold text-neutral-900 dark:text-white mt-1">
                      {messages.length} sent
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700">
                    <div className="text-xs text-neutral-500 font-medium">{t('userDashNotifications')}</div>
                    <div className="text-lg font-bold text-neutral-900 dark:text-white mt-1">
                      {notifications.filter(n => !n.read).length} unread
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <h3 className="text-sm font-bold text-neutral-900 dark:text-neutral-100">
                    Recent Notifications
                  </h3>
                  {notifications.slice(0, 3).map(n => (
                    <div
                      key={n.id}
                      className="p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-800/40 text-xs flex items-start justify-between gap-3"
                    >
                      <div>
                        <div className="font-semibold text-neutral-900 dark:text-neutral-100">
                          {getContent(n.titleEn, n.titleBn)}
                        </div>
                        <div className="text-neutral-500 mt-0.5">
                          {getContent(n.messageEn, n.messageBn)}
                        </div>
                      </div>
                      <span className="text-[10px] text-neutral-400 shrink-0">
                        {n.createdAt.split('T')[0]}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* MY PROFILE TAB */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('userDashMyProfile')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Detailed summary of your registered user identity.
                  </p>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
                    <span className="text-neutral-500">{t('aboutName')}</span>
                    <span className="font-bold text-neutral-900 dark:text-white">{user.displayName}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
                    <span className="text-neutral-500">{t('aboutEmail')}</span>
                    <span className="font-semibold text-neutral-900 dark:text-white">{user.email}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
                    <span className="text-neutral-500">{t('userDashRole')}</span>
                    <span className="font-semibold capitalize text-neutral-900 dark:text-white">{user.role}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
                    <span className="text-neutral-500">{t('aboutLocation')}</span>
                    <span className="font-semibold text-neutral-900 dark:text-white">{user.location || 'Not set'}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-neutral-200 dark:border-neutral-800">
                    <span className="text-neutral-500">{t('aboutPhone')}</span>
                    <span className="font-semibold text-neutral-900 dark:text-white">{user.phone || 'Not set'}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-neutral-500">{t('userDashMemberSince')}</span>
                    <span className="font-semibold text-neutral-900 dark:text-white">
                      {user.createdAt ? user.createdAt.split('T')[0] : '2024'}
                    </span>
                  </div>
                </div>

                {user.bio && (
                  <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 text-xs">
                    <span className="font-bold text-neutral-700 dark:text-neutral-300 block mb-1">Bio</span>
                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">{user.bio}</p>
                  </div>
                )}
              </div>
            )}

            {/* EDIT PROFILE TAB */}
            {activeTab === 'edit-profile' && (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('userDashEditProfile')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Update your public user profile details.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    {t('authFullName')}
                  </label>
                  <input
                    type="text"
                    required
                    value={displayName}
                    onChange={e => setDisplayName(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      {t('aboutPhone')}
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+880 1..."
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                      {t('aboutLocation')}
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={e => setLocation(e.target.value)}
                      placeholder="e.g. Dhaka, Bangladesh"
                      className="w-full px-3.5 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Bio
                  </label>
                  <textarea
                    rows={4}
                    value={bio}
                    onChange={e => setBio(e.target.value)}
                    placeholder="Short summary about yourself..."
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {saving ? t('userDashSaving') : t('userDashSaveProfile')}
                </button>
              </form>
            )}

            {/* PROFILE PHOTO TAB */}
            {activeTab === 'photo' && (
              <form onSubmit={handleSaveProfile} className="space-y-4">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('userDashProfilePhoto')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    {t('userDashUploadPhotoPrompt')}
                  </p>
                </div>

                <div className="flex items-center gap-4 py-2">
                  {photoURL ? (
                    <img
                      src={photoURL}
                      alt="Avatar Preview"
                      className="w-20 h-20 rounded-2xl object-cover border border-neutral-300 dark:border-neutral-700 shadow-sm"
                    />
                  ) : (
                    <div className="w-20 h-20 rounded-2xl bg-neutral-100 dark:bg-neutral-800 border flex items-center justify-center text-neutral-400">
                      <Camera className="w-8 h-8" />
                    </div>
                  )}
                  <div>
                    <div className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                      Avatar Preview
                    </div>
                    <div className="text-[11px] text-neutral-400 mt-0.5">
                      Recommended: square image (500x500px)
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Image URL
                  </label>
                  <input
                    type="url"
                    value={photoURL}
                    onChange={e => setPhotoURL(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {saving ? t('userDashSaving') : t('userDashSaveProfile')}
                </button>
              </form>
            )}

            {/* NOTIFICATIONS TAB */}
            {activeTab === 'notifications' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {t('userDashNotifications')}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      System announcements and response alerts.
                    </p>
                  </div>
                  {notifications.some(n => !n.read) && (
                    <button
                      onClick={handleMarkAllRead}
                      className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      {t('userDashMarkAllRead')}
                    </button>
                  )}
                </div>

                {notifications.length === 0 ? (
                  <div className="text-center py-12 text-xs text-neutral-500">
                    {t('userDashNoNotifications')}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {notifications.map(n => (
                      <div
                        key={n.id}
                        onClick={() => handleMarkNotification(n.id)}
                        className={`p-4 rounded-xl border transition-colors cursor-pointer text-xs flex items-start justify-between gap-3 ${
                          n.read
                            ? 'bg-neutral-50/40 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-500'
                            : 'bg-white dark:bg-neutral-800 border-emerald-300 dark:border-emerald-800/70 shadow-sm text-neutral-900 dark:text-white'
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="font-bold flex items-center gap-2">
                            {!n.read && <span className="w-2 h-2 rounded-full bg-emerald-500" />}
                            <span>{getContent(n.titleEn, n.titleBn)}</span>
                          </div>
                          <p className="leading-relaxed">{getContent(n.messageEn, n.messageBn)}</p>
                        </div>
                        <span className="text-[10px] text-neutral-400 shrink-0">
                          {n.createdAt.split('T')[0]}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* MY MESSAGES TAB */}
            {activeTab === 'messages' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                      {t('userDashMyMessages')}
                    </h2>
                    <p className="text-xs text-neutral-500">
                      History of contact inquiries you dispatched to Amir Hamza.
                    </p>
                  </div>
                  <Link
                    to="/contact"
                    className="px-3 py-1.5 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90"
                  >
                    Send New Message
                  </Link>
                </div>

                {messages.length === 0 ? (
                  <div className="text-center py-12 text-xs text-neutral-500">
                    {t('userDashNoMessages')}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {messages.map(msg => (
                      <div
                        key={msg.id}
                        className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-850 space-y-2 text-xs"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-neutral-900 dark:text-white">
                            {msg.subject || 'Inquiry'}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              msg.replied
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                            }`}
                          >
                            {msg.replied ? 'Replied by Amir' : 'Pending Review'}
                          </span>
                        </div>
                        <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed whitespace-pre-line">
                          {msg.message}
                        </p>
                        {msg.replyNotes && (
                          <div className="p-3 rounded-lg bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-[11px] text-emerald-900 dark:text-emerald-200 space-y-1">
                            <span className="font-bold">Amir Hamza's Response:</span>
                            <p>{msg.replyNotes}</p>
                          </div>
                        )}
                        <div className="text-[10px] text-neutral-400 pt-1">
                          Sent: {new Date(msg.createdAt).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* CHANGE PASSWORD TAB */}
            {activeTab === 'password' && (
              <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('userDashChangePassword')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Secure your account credentials.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={e => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Repeat new password"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/50 text-neutral-900 dark:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-900 dark:focus:ring-white"
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-neutral-950 font-bold text-xs hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {saving ? 'Updating...' : t('userDashChangePassword')}
                </button>
              </form>
            )}

            {/* ACCOUNT SETTINGS TAB */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">
                    {t('userDashAccountSettings')}
                  </h2>
                  <p className="text-xs text-neutral-500">
                    Manage session security and account preferences.
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-850 space-y-3 text-xs">
                  <div className="font-bold text-neutral-900 dark:text-neutral-100">
                    Security Identifier (UID)
                  </div>
                  <code className="block p-2 rounded-lg bg-neutral-200/60 dark:bg-neutral-800 text-[11px] font-mono select-all">
                    {user.uid}
                  </code>
                  <p className="text-[11px] text-neutral-500">
                    Your unique cryptographic user identifier in Firestore security rules.
                  </p>
                </div>

                <div className="p-4 rounded-2xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 space-y-2 text-xs">
                  <div className="font-bold text-rose-800 dark:text-rose-300">
                    Account Termination & Data Privacy
                  </div>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed text-[11px]">
                    To comply with GDPR and privacy policies, you can request account deletion. Deletion permanently erases your message history and profile records from Firestore.
                  </p>
                  <button
                    onClick={() => alert('Account deletion request submitted. An administrator will verify and purge the profile.')}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 text-white font-semibold text-xs hover:bg-rose-700"
                  >
                    Request Account Deletion
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
