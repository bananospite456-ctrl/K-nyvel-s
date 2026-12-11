import { defineConfig } from "drizzle-kit";

// A `npm run db:generate` parancs ez alapján készít új migrációt
// a `drizzle` mappába, ha módosítottad a src/db/schema.ts fájlt.
export default defineConfig({
  dialect: "postgresql",
  schema: "./src/db/schema.ts",
  out: "./drizzle",
});
