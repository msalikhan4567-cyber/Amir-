import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  sendPasswordResetEmail,
  sendEmailVerification,
  updateProfile as updateFirebaseProfile
} from 'firebase/auth';
import { auth, isFirebaseLive } from './firebase';
import { dataService } from './dataService';
import { UserProfile, UserRole } from '../types';

export class AuthService {
  // Sign in with Email and Password
  async loginWithEmail(email: string, pass: string): Promise<UserProfile> {
    if (isFirebaseLive && auth) {
      const cred = await signInWithEmailAndPassword(auth, email, pass);
      const user = cred.user;
      let profile = await dataService.getUser(user.uid);

      if (!profile) {
        // Bootstrap if matches initial admin
        const isAdmin = email.toLowerCase() === 'amir.hamza@student.portfolio';
        profile = await dataService.saveUserProfile({
          uid: user.uid,
          email: user.email || email,
          displayName: user.displayName || email.split('@')[0],
          photoURL: user.photoURL || undefined,
          role: isAdmin ? 'admin' : 'user',
          status: 'active',
          emailVerified: user.emailVerified
        });
      }

      if (profile.status === 'suspended') {
        await signOut(auth);
        throw new Error('Your account has been suspended by an administrator.');
      }

      await dataService.saveUserProfile({ ...profile, lastLoginAt: new Date().toISOString() });
      return profile;
    }

    // Local persistent auth fallback
    const users = await dataService.getUsers();
    const existing = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!existing) {
      throw new Error('No user account found with this email address.');
    }

    if (existing.status === 'suspended') {
      throw new Error('Your account has been suspended by an administrator.');
    }

    const updated = await dataService.saveUserProfile({
      ...existing,
      lastLoginAt: new Date().toISOString()
    });
    return updated;
  }

  // Register with Email and Password
  async registerWithEmail(email: string, pass: string, displayName: string): Promise<UserProfile> {
    if (pass.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }

    if (isFirebaseLive && auth) {
      const cred = await createUserWithEmailAndPassword(auth, email, pass);
      const user = cred.user;

      await updateFirebaseProfile(user, { displayName });
      try {
        await sendEmailVerification(user);
      } catch (e) {
        console.warn('Could not send email verification', e);
      }

      // Public registration ALWAYS grants 'user' role
      const profile = await dataService.saveUserProfile({
        uid: user.uid,
        email: user.email || email,
        displayName: displayName || email.split('@')[0],
        role: 'user',
        status: 'active',
        emailVerified: false,
        createdAt: new Date().toISOString()
      });

      return profile;
    }

    // Local fallback
    const users = await dataService.getUsers();
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account already exists with this email address.');
    }

    const uid = `user_${Date.now()}`;
    const newProfile: UserProfile = {
      uid,
      email,
      displayName: displayName || email.split('@')[0],
      role: 'user',
      status: 'active',
      emailVerified: false,
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    };

    await dataService.saveUserProfile(newProfile);
    return newProfile;
  }

  // Google Sign-In
  async loginWithGoogle(): Promise<UserProfile> {
    if (isFirebaseLive && auth) {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const cred = await signInWithPopup(auth, provider);
      const user = cred.user;

      let profile = await dataService.getUser(user.uid);
      if (!profile) {
        const isAdmin = user.email?.toLowerCase() === 'amir.hamza@student.portfolio';
        profile = await dataService.saveUserProfile({
          uid: user.uid,
          email: user.email || '',
          displayName: user.displayName || 'Google User',
          photoURL: user.photoURL || undefined,
          role: isAdmin ? 'admin' : 'user',
          status: 'active',
          emailVerified: user.emailVerified
        });
      }

      if (profile.status === 'suspended') {
        await signOut(auth);
        throw new Error('Your account has been suspended by an administrator.');
      }

      return profile;
    }

    // Fallback simulated Google popup
    const simulatedEmail = 'google.user@example.com';
    const users = await dataService.getUsers();
    let profile = users.find(u => u.email.toLowerCase() === simulatedEmail);

    if (!profile) {
      const uid = `google_${Date.now()}`;
      profile = {
        uid,
        email: simulatedEmail,
        displayName: 'Google Connected User',
        photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        role: 'user',
        status: 'active',
        emailVerified: true,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      };
      await dataService.saveUserProfile(profile);
    }

    return profile;
  }

  // Password Reset
  async sendPasswordReset(email: string): Promise<void> {
    if (isFirebaseLive && auth) {
      await sendPasswordResetEmail(auth, email);
      return;
    }
    // Local simulation: verify email exists
    const users = await dataService.getUsers();
    const found = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (!found) {
      throw new Error('No registered account found with that email address.');
    }
  }

  // Logout
  async logout(): Promise<void> {
    if (isFirebaseLive && auth) {
      await signOut(auth);
    }
  }
}

export const authService = new AuthService();
