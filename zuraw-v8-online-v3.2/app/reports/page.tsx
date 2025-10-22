'use client';
import Protected from '@/components/Protected';
import NavBar from '@/components/NavBar';
import { collection, getDocs, limit, orderBy, query } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useEffect, useState } from 'react';

type Report = { id: string; date: string; site: string; description: string; problems?: string; hours?: number; operatorEmail?: string; createdAt?: any; };

export default function ReportsPage() {
  const [items, setItems] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const run = async () => {
      const q = query(collection(db, 'reports'), orderBy('createdAt', 'desc'), limit(50));
      const snap = await getDocs(q);
      setItems(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })));
      setLoading(false);
    };
    run();
  }, []);

  return (
    <Protected>
      <NavBar />
      <main className="container mt-6">
        <h1 className="text-xl font-semibold mb-4">Ostatnie raporty</h1>
        {loading ? <div>Ładowanie…</div> : (
          <div className="card overflow-x-auto">
            <table>
              <thead><tr>
                <th className="text-left">Data</th>
                <th className="text-left">Budowa</th>
                <th className="text-left">Operator</th>
                <th className="text-left">Godz.</th>
                <th className="text-left">Opis</th>
                <th className="text-left">Problemy</th>
              </tr></thead>
              <tbody>
              {items.map(r => (
                <tr key={r.id}>
                  <td>{r.date}</td>
                  <td>{r.site}</td>
                  <td>{r.operatorEmail}</td>
                  <td>{r.hours ?? '-'}</td>
                  <td className="max-w-[320px]">{r.description}</td>
                  <td className="max-w-[280px]">{r.problems ?? '-'}</td>
                </tr>
              ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </Protected>
  );
}
