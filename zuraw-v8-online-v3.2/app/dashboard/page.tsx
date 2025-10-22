'use client';
import Protected from '@/components/Protected';
import NavBar from '@/components/NavBar';
import { useAuth } from '@/context/AuthContext';
import ReportForm from '@/components/ReportForm';

function Card({ title, children }: any) {
  return (<div className="card"><h3 className="text-lg font-semibold mb-2">{title}</h3><div className="opacity-90">{children}</div></div>);
}

export default function Dashboard() {
  const { user } = useAuth();
  const role = user?.role ?? 'Operator';

  return (
    <Protected>
      <NavBar />
      <main className="container grid md:grid-cols-2 gap-6 mt-6">
        <Card title="Mój profil">
          <div>E-mail: <b>{user?.email}</b></div>
          <div>Rola: <b>{role}</b></div>
        </Card>

        <Card title="Panel Operatora – Dzisiejszy raport">
          <ReportForm />
        </Card>

        {(role === 'Admin' || role === 'Kierownik') && (
          <Card title="Panel Kierownika – skrót">
            <ul className="list-disc pl-5 space-y-1">
              <li>Podgląd ostatnich raportów (zakładka <b>Raporty</b>)</li>
              <li>Przypisz operatora do budowy (do zrobienia)</li>
            </ul>
          </Card>
        )}

        {role === 'Admin' && (
          <Card title="Administracja">
            <p>Role użytkowników i panel <a href="/admin" className="link">Admin</a>.</p>
          </Card>
        )}
      </main>
    </Protected>
  );
}
