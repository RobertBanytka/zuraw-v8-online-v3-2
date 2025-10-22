'use client';
import { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState<'login'|'register'>('login');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError(null);
    try {
      if (mode === 'login') await signInWithEmailAndPassword(auth, email, password);
      else await createUserWithEmailAndPassword(auth, email, password);
    } catch (err: any) { setError(err.message ?? 'Błąd logowania'); }
    finally { setLoading(false); }
  };

  return (
    <div className="container">
      <div className="card">
        <h1 className="text-2xl font-semibold mb-4">Żuraw-V8-Online</h1>
        <p className="opacity-80 mb-6">Zaloguj się (e-mail + hasło)</p>
        <form onSubmit={onSubmit} className="space-y-4">
          <div><label className="block text-sm mb-2">E-mail</label>
            <input className="input" type="email" required value={email} onChange={(e)=>setEmail(e.target.value)} /></div>
          <div><label className="block text-sm mb-2">Hasło</label>
            <input className="input" type="password" required value={password} onChange={(e)=>setPassword(e.target.value)} /></div>
          {error && <div className="text-red-400 text-sm">{error}</div>}
          <button disabled={loading} className="btn btn-primary w-full">{loading ? 'Przetwarzanie…' : (mode==='login' ? 'Zaloguj' : 'Zarejestruj')}</button>
        </form>
        <div className="text-sm mt-4">
          {mode==='login' ? (
            <span>Nie masz konta? <button className="link" onClick={()=>setMode('register')}>Zarejestruj</button></span>
          ) : (
            <span>Masz konto? <button className="link" onClick={()=>setMode('login')}>Zaloguj</button></span>
          )}
        </div>
      </div>
      <div className="text-xs opacity-70 mt-6">Ustaw <code>NEXT_PUBLIC_ADMIN_EMAIL</code>, aby widzieć link „Admin”.</div>
    </div>
  );
}
