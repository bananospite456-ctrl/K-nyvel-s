/** Egy űrlap mentésének eredménye: mezőnkénti hibaüzenetek. */
export type FormState = {
  errors?: Record<string, string>;
  message?: string;
};

/** Kis segéd az űrlapmezők beolvasásához és ellenőrzéséhez. */
export class FormReader {
  errors: Record<string, string> = {};

  constructor(private data: FormData) {}

  text(name: string, { required = true } = {}) {
    const value = String(this.data.get(name) ?? "").trim();
    if (required && !value) this.errors[name] = "Kötelező mező.";
    return value;
  }

  optionalText(name: string) {
    const value = this.text(name, { required: false });
    return value === "" ? null : value;
  }

  date(name: string, { required = true } = {}) {
    const value = this.text(name, { required });
    if (value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      this.errors[name] = "Érvénytelen dátum.";
    }
    return value === "" ? null : value;
  }

  /** Egész forint összeg. Elfogadja a szóközt és a pontot ezres elválasztóként. */
  amount(name: string) {
    const raw = this.text(name);
    if (!raw) return 0;
    const cleaned = raw.replace(/[\s.]/g, "").replace(/Ft$/i, "");
    const value = Number(cleaned);
    if (!Number.isInteger(value) || value < 0) {
      this.errors[name] = "Adj meg egy pozitív egész összeget forintban.";
      return 0;
    }
    return value;
  }

  integer(name: string) {
    const value = Number(this.text(name));
    if (!Number.isInteger(value)) this.errors[name] = "Érvénytelen érték.";
    return value;
  }

  checkbox(name: string) {
    return this.data.get(name) === "on";
  }

  get ok() {
    return Object.keys(this.errors).length === 0;
  }
}
