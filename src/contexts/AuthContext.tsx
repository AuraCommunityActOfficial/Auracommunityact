import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import {
  auth,
  db,
  googleProvider,
  googleSignIn,
  getAccessToken,
  setCachedAccessToken,
  ADMIN_EMAILS,
  OperationType,
  handleFirestoreError,
  normalizeTimestamps,
} from '../lib/firebase';
import { Profile } from '../types/models';

interface AuthContextType {
  user: User | null;
  profile: Profile | null;
  isAdmin: boolean;
  loading: boolean;
  accessToken: string | null;
  refreshProfile: () => Promise<void>;
  signInWithGoogle: () => Promise<User>;
  connectGoogleChat: () => Promise<{ user: User; accessToken: string } | null>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  profile: null,
  isAdmin: false,
  loading: true,
  accessToken: null,
  refreshProfile: async () => {},
  signInWithGoogle: async () => {
    throw new Error('AuthProvider not initialized');
  },
  connectGoogleChat: async () => null,
  logout: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const ensureProfile = async (firebaseUser: User): Promise<Profile | null> => {
    const profilePath = `profiles/${firebaseUser.uid}`;
    const profileRef = doc(db, 'profiles', firebaseUser.uid);

    let snap;
    try {
      snap = await getDoc(profileRef);
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, profilePath);
    }

    if (snap.exists()) {
      const normalized = normalizeTimestamps(snap.data()) as Profile;
      setProfile(normalized);
      return normalized;
    }

    const email = (firebaseUser.email || '').slice(0, 254);
    const defaultName = (firebaseUser.displayName || email.split('@')[0] || 'User').slice(0, 120);
    const defaultUsername =
      (email.split('@')[0] || 'user')
        .replace(/[^a-zA-Z0-9_\-.]/g, '')
        .slice(0, 60) || 'user';

    const newProfilePayload = {
      id: firebaseUser.uid,
      full_name: defaultName,
      username: defaultUsername,
      email,
      country: '',
      age_group: '',
      role: '',
      skills_interests: '',
      about: '',
      status: 'not_applied' as const,
      avatar_url: (firebaseUser.photoURL || '').slice(0, 300000),
      banner_url: '',
      is_admin: false,
      created_at: serverTimestamp(),
      updated_at: serverTimestamp(),
    };

    try {
      await setDoc(profileRef, newProfilePayload);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, profilePath);
    }

    const localFallback: Profile = {
      ...newProfilePayload,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    setProfile(localFallback);
    return localFallback;
  };

  const refreshProfile = async () => {
    if (user) {
      await ensureProfile(user);
    }
  };

  const signInWithGoogle = async (): Promise<User> => {
    const result = await signInWithPopup(auth, googleProvider);
    const credential = GoogleAuthProvider.credentialFromResult(result);
    if (credential?.accessToken) {
      setCachedAccessToken(credential.accessToken);
      setAccessToken(credential.accessToken);
    }
    await ensureProfile(result.user);
    return result.user;
  };

  const connectGoogleChat = async (): Promise<{ user: User; accessToken: string } | null> => {
    const res = await googleSignIn();
    if (res) {
      setAccessToken(res.accessToken);
      await ensureProfile(res.user);
    }
    return res;
  };

  const logout = async () => {
    await signOut(auth);
    setCachedAccessToken(null);
    setAccessToken(null);
    setProfile(null);
  };

  useEffect(() => {
    let mounted = true;
    const loadingTimeout = window.setTimeout(() => {
      if (mounted) {
        setLoading(false);
      }
    }, 6000);

    const unsubscribe = onAuthStateChanged(
      auth,
      async (firebaseUser) => {
        if (!mounted) return;
        window.clearTimeout(loadingTimeout);
        setUser(firebaseUser);
        if (firebaseUser) {
          const memToken = await getAccessToken();
          if (mounted) {
            setAccessToken(memToken);
          }
          try {
            await ensureProfile(firebaseUser);
          } catch (err) {
            console.error('Error loading user profile:', err);
          }
        } else {
          setCachedAccessToken(null);
          setAccessToken(null);
          setProfile(null);
        }
        if (mounted) {
          setLoading(false);
        }
      },
      (authErr) => {
        console.error('Firebase Auth state observer error:', authErr);
        if (mounted) {
          window.clearTimeout(loadingTimeout);
          setLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      window.clearTimeout(loadingTimeout);
      unsubscribe();
    };
  }, []);

  const isAdmin = Boolean(
    user &&
      user.emailVerified &&
      (ADMIN_EMAILS.includes(user.email || '') || profile?.is_admin === true)
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isAdmin,
        loading,
        accessToken,
        refreshProfile,
        signInWithGoogle,
        connectGoogleChat,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
