import './globals.css'
import AuthProvider from '@/context/AuthContext'

export const metadata = {
  title: 'Żuraw-V8-Online v3.2',
  description: 'Logowanie e-mail + Raport dzienny operatora'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  )
}
