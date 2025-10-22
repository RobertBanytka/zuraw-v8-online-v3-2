'use client';
import { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/context/AuthContext';

export default function ReportForm() {
  const { user } = useAuth();
  const [date, setDate] = useState<string>('');
  const [site, setSite] = useState('');
  const [description, setDescription] = useState('');
  const [problems, setProblems] = useState('');
  const [hours, setHours] = useState<number>(8);
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setMsg(null);
    try {
      await addDoc(collection(db, 'reports'), {
        date, site, description, problems, hours,
        operatorUid: user?.uid, operatorEmail: user?.email, createdAt: serverTimestamp()
      });
      setMsg('Raport zapisany.');
      setDate(''); setSite(''); setDescription(''); setProblems(''); setHours(8);
    } catch (err: any) { setMsg('Błąd zapisu: ' + (err?.message ?? '')); }
    finally { setLoading(false); }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div><label className="block text-sm mb-2">Data</label>
        <input type="date" className="input" value={date} onChange={e=>setDate(e.target.value)} required /></div>
      <div><label className="block text-sm mb-2">Budowa</label>
        <input className="input" value={site} onChange={e=>setSite(e.target.value)} placeholder="Nazwa budowy" required /></div>
      <div><label className="block text-sm mb-2">Opis</label>
        <textarea className="input h-28" value={description} onChange={e=>setDescription(e.target.value)} placeholder="Opis prac..." required /></div>
      <div><label className="block text-sm mb-2">Problemy / Notatki</label>
        <textarea className="input h-20" value={problems} onChange={e=>setProblems(e.target.value)} placeholder="Problemy, uwagi..." /></div>
      <div><label className="block text-sm mb-2">Czas pracy (h)</label>
        <input type="number" min={0} max={24} className="input" value={hours} onChange={e=>setHours(parseFloat(e.target.value || '0'))} /></div>
      <button className="btn btn-primary" disabled={loading}>{loading ? 'Zapisywanie…' : 'Wyślij raport'}</button>
      {msg && <div className="text-sm opacity-80">{msg}</div>}
    </form>
  );
}
