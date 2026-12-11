# Könyvelés

Egyszerű könyvelő webalkalmazás (számlák, kiadások, áfa), magyar felülettel.
Az oldal a Vercelen fut, a kód itt, a GitHubon van.

## Miből áll?

- **Next.js 16** (App Router): a weboldal kerete, minden oldal egy mappa a `src/app` alatt.
- **TypeScript**: JavaScript típusokkal, így a hibák nagy része már írás közben kiderül.
- **Tailwind CSS**: a kinézetet közvetlenül az elemekre írt osztályokkal adjuk meg (pl. `text-2xl font-semibold`).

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

## Hol mi van?

```
src/
  app/
    layout.tsx        ← közös keret: oldalsó menü + tartalom helye
    page.tsx          ← Áttekintés (főoldal, "/")
    globals.css       ← általános stílusok
    szamlak/page.tsx  ← Számlák oldal ("/szamlak")
    kiadasok/page.tsx ← Kiadások oldal ("/kiadasok")
    afa/page.tsx      ← Áfa oldal ("/afa")
  components/
    sidebar.tsx       ← az oldalsó menü
    nav-items.ts      ← a menüpontok listája (név, ikon, cím)
    page-header.tsx   ← oldalcím és a "Hamarosan elkészül" doboz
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

Ennyi: a menüben megjelenik, és a főoldalon is lesz rá kártya.

### Meglévő oldal kitöltése

Nyisd meg például a `src/app/szamlak/page.tsx` fájlt, és a `<ComingSoon>` dobozt cseréld le a valódi tartalomra (táblázat, űrlap stb.).

### Következő nagyobb lépések (javaslat)

- **Adatok tárolása**: jelenleg nincs adatbázis. Vercelen egyszerű megoldás pl. a Neon (Postgres) vagy a Supabase.
- **Bejelentkezés**: ha többen is használjátok, pl. Auth.js vagy Clerk.
- **Számla űrlap**: partner, dátum, nettó összeg, áfakulcs (27%, 18%, 5%), bruttó automatikus számolása.

## Telepítés (Vercel)

A repó egyszer be van kötve a Vercelbe, onnantól:

- minden, ami a **`main`** ágra kerül, automatikusan élesbe megy;
- minden Pull Requesthez a Vercel külön előnézeti linket készít, így élesítés előtt megnézheted a változást.

Első beállítás: vercel.com → **Add New… → Project** → válaszd a `k-nyvel-s` repót → **Deploy**. Más beállítás nem kell.

## Mire figyelj?

- Jelszót, API-kulcsot **soha ne** tegyél a kódba. Ezek `.env.local` fájlba (helyben) és a Vercel *Settings → Environment Variables* részébe valók. A `.env*` fájlokat a git szándékosan figyelmen kívül hagyja.
- Az `AGENTS.md` fájl MI-asszisztenseknek szól (a Next.js hozza létre), nyugodtan hagyd benne.
