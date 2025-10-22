# Żuraw-V8-Online v3.2
Next.js 14 + Firebase Auth (e-mail) + Firestore. Role: Admin/Kierownik/Operator. Formularz **Dziennego Raportu Pracy**.

## Start
npm i
cp .env.example .env.local
npm run dev

## Firestore kolekcje
users/{uid}: { email, role }
reports/{autoId}: { date, site, description, problems, hours, operatorUid, operatorEmail, createdAt }
