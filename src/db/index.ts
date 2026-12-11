import path from "node:path";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import * as schema from "./schema";

/**
 * Adatbázis kapcsolat.
 *
 * - Ha van DATABASE_URL (Vercelen a Neon adatbázis ezt állítja be),
 *   akkor a felhős Postgres adatbázist használjuk.
 * - Ha nincs (pl. a saját gépeden), akkor egy beépített, fájlban tárolt
 *   Postgres (PGlite) indul a projekt `.pglite` mappájában. Így helyben
 *   semmit nem kell telepíteni.
 *
 * Az első használatkor a `drizzle` mappában lévő migrációk (táblák
 * létrehozása, módosítása) automatikusan lefutnak.
 */
export type Db = PgDatabase<PgQueryResultHKT, typeof schema>;

const migrationsFolder = path.join(process.cwd(), "drizzle");

const globalForDb = globalThis as unknown as { dbPromise?: Promise<Db> };

/**
 * Az adatbázis címe a környezeti változókból. A Vercel Neon integrációja
 * DATABASE_URL-t állít be, de ha más előtagot adtál meg
 * (pl. STORAGE_DATABASE_URL), azt is megtaláljuk.
 */
export function getDatabaseUrl(): string | undefined {
  const env = process.env;
  if (env.DATABASE_URL) return env.DATABASE_URL;
  if (env.POSTGRES_URL) return env.POSTGRES_URL;
  const key = Object.keys(env).find(
    (k) => k.endsWith("_DATABASE_URL") || k.endsWith("_POSTGRES_URL"),
  );
  return key ? env[key] : undefined;
}

/** Hiányzik-e az adatbázis? Vercelen kötelező, helyben a beépítettet használjuk. */
export function isDatabaseMissing() {
  return Boolean(process.env.VERCEL) && !getDatabaseUrl();
}

async function connect(): Promise<Db> {
  const url = getDatabaseUrl();

  if (url) {
    const { neon } = await import("@neondatabase/serverless");
    const { drizzle } = await import("drizzle-orm/neon-http");
    const { migrate } = await import("drizzle-orm/neon-http/migrator");
    const db = drizzle(neon(url), { schema });
    await migrate(db, { migrationsFolder });
    return db as unknown as Db;
  }

  if (process.env.VERCEL) {
    throw new Error(
      "Nincs beállítva adatbázis. A Vercelen a projekt Storage fülén hozz létre egy Neon adatbázist, majd telepítsd újra az oldalt.",
    );
  }

  const { PGlite } = await import("@electric-sql/pglite");
  const { drizzle } = await import("drizzle-orm/pglite");
  const { migrate } = await import("drizzle-orm/pglite/migrator");
  const client = new PGlite(path.join(process.cwd(), ".pglite"));
  const db = drizzle(client, { schema });
  await migrate(db, { migrationsFolder });
  return db as unknown as Db;
}

export function getDb(): Promise<Db> {
  if (!globalForDb.dbPromise) {
    globalForDb.dbPromise = connect().catch((error) => {
      globalForDb.dbPromise = undefined;
      throw error;
    });
  }
  return globalForDb.dbPromise;
}

export { schema };
