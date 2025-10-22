'use client';
import Protected from '@/components/Protected';
import NavBar from '@/components/NavBar';
import { useAuth } from '@/context/AuthContext';
import { collection, getDocs, query, where, doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useEffect, useState } from 'react';

type Role = 'Admin' | 'Kierownik' | 'Operator';

export default function AdminPage() {
  const { user } = useAuth();
  const isAdmin = user?.email && user.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL;
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('Operator');
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => { if (!isAdmin) setMsg('Brak uprawnień.'); }, [isAdmin]);

  const changeRole = async (e: React.FormEvent) => {
    e.preventDefault();
    setMsg(null);
    if (!isAdmin) return;
    const q = query(collection(db, 'users'), where('email', '==', email));
    const snap = await getDocs(q);
    if (snap.empty) { setMsg('Nie znaleziono użytkownika (musi się najpierw zalogować).'); return; }
    const d = snap.docs[0];
    await updateDoc(doc(db, 'users', d.id), { role });
    setMsg('Zmieniono rolę.');
  };

  return (
    <Protected>
      <NavBar />
      <main className="container mt-6">
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Panel Admina – role</h2>
          {!isAdmin ? (
            <div>Brak uprawnień.</div>
          ) : (
            <form onSubmit={changeRole} className="grid md:grid-cols-3 gap-4 items-end">
              <div>
                <label className="block text-sm mb-2">E-mail użytkownika</label>
                <input className="input" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="user@domena.pl" />
              </div>
              <div>
                <label className="block text-sm mb-2">Rola</label>
                <select className="input" value={role} onChange={(e)=>setRole(e.target.value as Role)}>
                  <option>Admin</option>
                  <option>Kierownik</option>
                  <option>Operator</option>
                </select>
              </div>
              <button className="btn btn-primary">Zapisz</button>
              {msg && <div className="md:col-span-3 text-sm opacity-80">{msg}</div>}
            </form>
          )}
        </div>
      </main>
    </Protected>
  );
}
