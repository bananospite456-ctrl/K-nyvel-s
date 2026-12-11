"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="max-w-xl rounded-lg border border-red-200 bg-red-50 p-6">
      <h2 className="font-semibold text-red-800">Hiba történt</h2>
      <p className="mt-2 text-sm text-red-700">
        Valami nem sikerült. Próbáld újra, és ha ismét megjelenik, a pontos
        hiba a Vercelen a projekt <strong>Logs</strong> fülén látszik.
      </p>
      {error.digest && (
        <p className="mt-2 font-mono text-xs text-red-600">
          Hibakód: {error.digest}
        </p>
      )}
      <button
        onClick={reset}
        className="mt-4 rounded-md bg-red-700 px-4 py-2 text-sm text-white hover:bg-red-600"
      >
        Újrapróbálás
      </button>
    </div>
  );
}
