import { create } from 'zustand';
import { UserProfile } from '../types/auth';
import { auth, FirebaseUser, onAuthStateChanged } from '../lib/firebase';
import { authService } from '../services/authService';
import { useBusinessProfileStore } from './useBusinessProfileStore';

interface AuthState {
  firebaseUser: FirebaseUser | null;
  userProfile: UserProfile | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  isDemoMode: boolean;
  isGuestMode: boolean;
  guestUid: string | null;

  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  initAuth: () => () => void;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  signUpWithEmail: (email: string, pass: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  enterDemoMode: () => void;
  exitDemoMode: () => void;
  startGuestOnboarding: () => void;
  startMyBusinessFromDemo: () => void;
}

function formatAuthError(err: any): string {
  const code = err?.code || '';
  const message = err?.message || String(err || '');

  if (code === 'auth/invalid-credential' || message.includes('auth/invalid-credential')) {
    return 'Invalid user credentials. Please check your email and password.';
  }
  if (code === 'auth/user-not-found' || message.includes('user-not-found')) {
    return 'User account not found. Please check your email or sign up.';
  }
  if (code === 'auth/wrong-password' || message.includes('wrong-password')) {
    return 'Invalid password. Please try again.';
  }
  if (code === 'auth/invalid-email' || message.includes('invalid-email')) {
    return 'Invalid email address format. Please enter a valid email.';
  }
  if (code === 'auth/email-already-in-use' || message.includes('email-already-in-use')) {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (code === 'auth/weak-password' || message.includes('weak-password')) {
    return 'Password is too weak. Please use at least 6 characters.';
  }
  if (code === 'auth/popup-closed-by-user' || message.includes('popup-closed-by-user')) {
    return 'Google sign-in was cancelled.';
  }
  if (code === 'auth/too-many-requests' || message.includes('too-many-requests')) {
    return 'Too many failed attempts. Please wait a moment and try again.';
  }
  if (code === 'auth/network-request-failed' || message.includes('network-request-failed')) {
    return 'Network error. Please check your internet connection and try again.';
  }

  if (message.toLowerCase().includes('auth') || message.toLowerCase().includes('firebase') || message.toLowerCase().includes('invalid')) {
    return 'Invalid user details. Please check your information and try again.';
  }

  return message || 'Unable to sign in. Please verify your details and try again.';
}

export const useAuthStore = create<AuthState>((set, get) => ({
  firebaseUser: null,
  userProfile: null,
  token: null,
  loading: true,
  error: null,
  isDemoMode: false,
  isGuestMode: false,
  guestUid: null,

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  initAuth: () => {
    set({ loading: true });

    // Restore persisted demo or guest session mode immediately
    try {
      const savedMode = localStorage.getItem('growz_session_mode');
      const savedGuestUid = localStorage.getItem('growz_guest_uid');

      if (savedMode === 'demo') {
        get().enterDemoMode();
        set({ loading: false });
      } else if (savedMode === 'guest' && savedGuestUid) {
        get().startGuestOnboarding();
        set({ loading: false });
      }
    } catch (e) {
      console.warn('Could not read saved session mode from localStorage:', e);
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const token = await user.getIdToken();
          const profile = await authService.getMe(token);
          try {
            localStorage.setItem('growz_session_mode', 'auth');
          } catch (e) {}
          set({ 
            firebaseUser: user, 
            userProfile: profile, 
            token, 
            loading: false, 
            error: null, 
            isDemoMode: false,
            isGuestMode: false,
            guestUid: null
          });
          useBusinessProfileStore.getState().hydrateForUser(user.uid, false);
        } catch (err: any) {
          console.error('Failed to load user backend profile:', err);
          set({ firebaseUser: user, userProfile: null, token: null, loading: false, error: formatAuthError(err), isDemoMode: false });
          useBusinessProfileStore.getState().hydrateForUser(null, false);
        }
      } else {
        const isDemo = get().isDemoMode;
        const isGuest = get().isGuestMode;
        if (!isDemo && !isGuest) {
          set({ firebaseUser: null, userProfile: null, token: null, loading: false, error: null });
          useBusinessProfileStore.getState().hydrateForUser(null, false);
        } else {
          set({ loading: false });
        }
      }
    });
    return unsubscribe;
  },

  loginWithEmail: async (email, pass) => {
    set({ loading: true, error: null, isDemoMode: false, isGuestMode: false });
    try {
      await authService.loginWithEmail(email, pass);
    } catch (err: any) {
      set({ error: formatAuthError(err), loading: false });
    }
  },

  signUpWithEmail: async (email, pass) => {
    set({ loading: true, error: null, isDemoMode: false, isGuestMode: false });
    try {
      await authService.signUpWithEmail(email, pass);
    } catch (err: any) {
      set({ error: formatAuthError(err), loading: false });
    }
  },

  loginWithGoogle: async () => {
    set({ loading: true, error: null, isDemoMode: false, isGuestMode: false });
    try {
      await authService.loginWithGoogle();
    } catch (err: any) {
      set({ error: formatAuthError(err), loading: false });
    }
  },

  logout: async () => {
    set({ loading: true });
    try {
      localStorage.removeItem('growz_session_mode');
      localStorage.removeItem('growz_guest_uid');
      if (!get().isDemoMode && !get().isGuestMode) {
        await authService.logout();
      }
      set({ 
        firebaseUser: null, 
        userProfile: null, 
        token: null, 
        loading: false, 
        error: null, 
        isDemoMode: false,
        isGuestMode: false,
        guestUid: null
      });
      useBusinessProfileStore.getState().hydrateForUser(null, false);
    } catch (err: any) {
      set({ error: formatAuthError(err), loading: false });
    }
  },

  startGuestOnboarding: () => {
    let guestUid: string | null = null;
    try {
      guestUid = localStorage.getItem('growz_guest_uid');
      if (!guestUid) {
        guestUid = `guest-${Math.random().toString(36).substring(2, 9)}-${Date.now()}`;
        localStorage.setItem('growz_guest_uid', guestUid);
      }
      localStorage.setItem('growz_session_mode', 'guest');
    } catch (e) {
      guestUid = guestUid || `guest-session-${Date.now()}`;
    }

    const guestProfile: UserProfile = {
      id: guestUid,
      firebase_uid: guestUid,
      email: 'guest@growz.app',
      full_name: 'Guest Business Owner',
      is_active: true,
      organizations: [
        {
          id: `${guestUid}-org`,
          name: 'My Business Workspace',
          slug: 'my-business-workspace',
          business_type: 'MSME Business',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
      ],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    set({
      isDemoMode: false,
      isGuestMode: true,
      guestUid,
      firebaseUser: null,
      userProfile: guestProfile,
      token: null,
      loading: false,
      error: null
    });

    useBusinessProfileStore.getState().hydrateForUser(guestUid, false);
  },

  startMyBusinessFromDemo: () => {
    try {
      localStorage.removeItem('growz_session_mode');
    } catch (e) {}
    get().startGuestOnboarding();
    const guestUid = get().guestUid;
    useBusinessProfileStore.getState().resetOnboarding(guestUid);
  },

  enterDemoMode: () => {
    try {
      localStorage.setItem('growz_session_mode', 'demo');
    } catch (e) {}

    const demoUserProfile: UserProfile = {
      id: '00000000-0000-0000-0000-000000000000',
      firebase_uid: 'demo-user-uid',
      email: 'owner@nishcafe.in',
      full_name: 'Nishita Sri (Demo Owner)',
      is_active: true,
      organizations: [
        {
          id: '00000000-0000-0000-0000-000000000001',
          name: 'Nish Cafe & Artisan Kitchen (Demo)',
          slug: 'nish-cafe-demo',
          business_type: 'Restaurant & Cafe',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        }
      ],
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    set({
      isDemoMode: true,
      isGuestMode: false,
      guestUid: null,
      firebaseUser: null,
      userProfile: demoUserProfile,
      token: null,
      loading: false,
      error: null
    });
    useBusinessProfileStore.getState().hydrateForUser('demo-user', true);
  },

  exitDemoMode: () => {
    try {
      localStorage.removeItem('growz_session_mode');
    } catch (e) {}
    set({
      isDemoMode: false,
      isGuestMode: false,
      guestUid: null,
      firebaseUser: null,
      userProfile: null,
      token: null,
      loading: false,
      error: null
    });
    useBusinessProfileStore.getState().hydrateForUser(null, false);
  }
}));
