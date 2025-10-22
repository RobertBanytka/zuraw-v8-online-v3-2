'use client';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, db } from '@/lib/firebase';
import { createContext, useContext, useEffect, useState } from 'react';
import { doc, getDoc, setDoc } from 'firebase/firestore';

type Role = 'Admin' | 'Kierownik' | 'Operator';
type AppUser = { uid: string; email: string | null; role: Role | null; };

const AuthCtx = createContext<{ user: AppUser | null; loading: boolean; }>({
  user: null, loading: true
});
export const useAuth = () => useContext(AuthCtx);

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (fbUser: User | null) => {
      if (!fbUser) { setUser(null); setLoading(false); return; }
      const ref = doc(db, 'users', fbUser.uid);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, { email: fbUser.email ?? '', role: 'Operator', createdAt: new Date() });
        setUser({ uid: fbUser.uid, email: fbUser.email, role: 'Operator' });
      } else {
        const data = snap.data() as any;
        setUser({ uid: fbUser.uid, email: fbUser.email, role: (data.role ?? 'Operator') as Role });
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  return <AuthCtx.Provider value={{ user, loading }}>{children}</AuthCtx.Provider>;
}
