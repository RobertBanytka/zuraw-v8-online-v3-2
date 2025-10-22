'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function NavBar() {
  const { user } = useAuth();
  const isAdmin = user?.email && user.email === process.env.NEXT_PUBLIC_ADMIN_EMAIL;
  return (
    <nav className="flex items-center justify-between px-6 py-4 border-b border-[#1c2430]">
      <Link href="/dashboard" className="font-semibold">Żuraw-V8-Online</Link>
      <div className="flex items-center gap-4 text-sm">
        {isAdmin && <Link href="/admin">Admin</Link>}
        <Link href="/reports">Raporty</Link>
        {user?.email && <span className="opacity-75">{user.email}</span>}
        <button onClick={() => signOut(auth)} className="btn btn-primary">Wyloguj</button>
      </div>
    </nav>
  );
}
