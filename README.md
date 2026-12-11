# Könyvelés

Egyszerű könyvelő webalkalmazás (számlák, kiadások, áfa), magyar felülettel.
Az oldal a Vercelen fut, a kód itt, a GitHubon van.

## Mit tud most?

- **Számlák**: kiállított számlák felvétele, listázása, szerkesztése, törlése. Nettóból számolja az áfát és a bruttót, jelöli a kifizetetlen számlákat.
- **Kiadások**: költségek rögzítése (bruttó összeg, kategória, áfakulcs), szerkesztés, törlés.
- **Áfa**: havi bontásban a fizetendő (számlákból) és levonható (kiadásokból) áfa, és az egyenleg.
- **Áttekintés**: idei bevétel, kiadás, eredmény, e havi áfa egyenleg, kifizetetlen számlák.

Egyelőre egy felhasználós, bejelentkezés nincs.

## Miből áll?

- **Next.js 16** (App Router): a weboldal kerete, minden oldal egy mappa a `src/app` alatt.
- **TypeScript**: JavaScript típusokkal, így a hibák nagy része már írás közben kiderül.
- **Tailwind CSS**: a kinézetet közvetlenül az elemekre írt osztályokkal adjuk meg (pl. `text-2xl font-semibold`).
- **Postgres adatbázis + Drizzle ORM**: az adatok tárolása. A Vercelen egy Neon adatbázis, a saját gépeden egy beépített (PGlite) adatbázis a `.pglite` mappában, így helyben semmit nem kell külön telepíteni.

## Helyi futtatás a saját gépeden

1. Telepítsd a **Node.js**-t (LTS verzió): https://nodejs.org
2. Töltsd le a kódot (GitHubon a zöld **Code** gomb → *Download ZIP*, vagy `git clone`).
3. Nyiss egy terminált a mappában, és futtasd:

   ```bash
   npm install   # csak először kell, letölti a csomagokat
   npm run dev   # elindítja a fejlesztői szervert
   ```

4. Nyisd meg a böngészőben: http://localhost:3000

Ha mentesz egy fájlt, az oldal magától frissül.

Hasznos parancsok:

| Parancs         | Mit csinál                                             |
| --------------- | ------------------------------------------------------ |
| `npm run dev`   | Fejlesztői szerver indítása                            |
| `npm run build` | Éles változat elkészítése (a Vercel is ezt futtatja)   |
| `npm run lint`  | Kódhibák és stílushibák keresése                       |
| `npm run db:generate` | Új adatbázis-migráció a `schema.ts` változásai alapján |
| `npm run db:studio`   | Adatbázis böngésző                                     |

## Hol mi van?

```
src/
  app/
    layout.tsx            ← közös keret: oldalsó menü + tartalom helye
    page.tsx              ← Áttekintés (főoldal, "/")
    error.tsx             ← hibaoldal
    szamlak/
      page.tsx            ← számlák listája ("/szamlak")
      uj/page.tsx         ← új számla ("/szamlak/uj")
      [id]/page.tsx       ← számla szerkesztése, törlése ("/szamlak/12")
      invoice-form.tsx    ← a számla űrlap
      actions.ts          ← mentés, módosítás, törlés (szerveren fut)
    kiadasok/             ← ugyanez a kiadásokra
    afa/page.tsx          ← havi áfa összesítő
  components/             ← újrahasznosítható elemek (menü, űrlapmezők, gombok)
  db/
    schema.ts             ← az adatbázis táblái (milyen adatot tárolunk)
    index.ts              ← adatbázis kapcsolat
  lib/
    money.ts              ← áfa számítás, forint és dátum formázás
    reports.ts            ← havi összesítők
    form.ts               ← űrlapadatok ellenőrzése
drizzle/                  ← adatbázis migrációk (automatikusan készülnek)
```

## Hogyan bővítsd?

### Új oldal hozzáadása

Példa: egy „Partnerek” oldal a `/partnerek` címen.

1. Hozd létre a `src/app/partnerek/page.tsx` fájlt:

   ```tsx
   import { PageHeader } from "@/components/page-header";

   export default function PartnerekPage() {
     return <PageHeader title="Partnerek" description="Vevők és szállítók listája." />;
   }
   ```

2. Vedd fel a menübe a `src/components/nav-items.ts` fájlban:

   ```ts
   { href: "/partnerek", label: "Partnerek", icon: "👥" },
   ```

### Új adat (mező vagy tábla) hozzáadása

Példa: a számlához egy „Fizetési mód” mező.

1. A `src/db/schema.ts` fájlban az `invoices` táblához add hozzá:
   `paymentMethod: text("payment_method"),`
2. Futtasd: `npm run db:generate`. Ez a `drizzle` mappába készít egy új migrációs fájlt.
3. Tedd bele a mezőt az űrlapba (`invoice-form.tsx`) és a mentésbe (`actions.ts`, a `readInvoice` függvény).
4. Commitold a `drizzle` mappát is. A migráció az első kéréskor magától lefut, helyben és a Vercelen is.

### Adatok böngészése

`npm run db:studio` egy böngészős felületet nyit, ahol közvetlenül látod a táblákat (ehhez a `DATABASE_URL` környezeti változónak a Neon adatbázisra kell mutatnia).

## Fontos egyszerűsítések

- Az összegek egész forintban vannak, fillér nélkül.
- Az áfa sorösszesítéssel, kerekítve számolódik; a számla a teljesítés dátuma szerinti hónapba kerül.
- Az áfa oldal tájékoztató jellegű, a bevallás előtt egyeztess a könyvelőddel.

## Telepítés (Vercel)

A repó egyszer be van kötve a Vercelbe, onnantól:

- minden, ami a **`main`** ágra kerül, automatikusan élesbe megy;
- minden Pull Requesthez a Vercel külön előnézeti linket készít, így élesítés előtt megnézheted a változást.

Első beállítás: vercel.com → **Add New… → Project** → válaszd a `k-nyvel-s` repót → **Deploy**.

### Adatbázis a Vercelen (egyszer kell)

1. A Vercelen nyisd meg a projektet, majd fent a **Storage** fület.
2. **Create Database** → válaszd a **Neon** (Serverless Postgres) lehetőséget → **Continue**.
3. Régiónak a **Frankfurt** (eu-central-1) a legközelebbi. A csomag maradhat **Free**. → **Create**.
4. Ha megkérdezi, kösd a projekthez (Connect project), minden környezettel.
5. A **Deployments** fülön a legfelső sor melletti **⋯** menüben **Redeploy**.

Ezzel a Vercel beállítja a `DATABASE_URL` változót, és az alkalmazás az első betöltéskor létrehozza a táblákat.

## Mire figyelj?

- Jelszót, API-kulcsot **soha ne** tegyél a kódba. Ezek `.env.local` fájlba (helyben) és a Vercel *Settings → Environment Variables* részébe valók. A `.env*` fájlokat a git szándékosan figyelmen kívül hagyja.
- Az `AGENTS.md` fájl MI-asszisztenseknek szól (a Next.js hozza létre), nyugodtan hagyd benne.
