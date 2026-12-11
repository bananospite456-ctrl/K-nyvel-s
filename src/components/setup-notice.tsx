/** Ez jelenik meg minden oldal helyett, amíg a Vercelen nincs adatbázis. */
export function SetupNotice() {
  return (
    <div className="max-w-2xl rounded-lg border border-amber-300 bg-amber-50 p-6 text-amber-950">
      <h1 className="text-xl font-semibold">Még nincs adatbázis bekötve</h1>
      <p className="mt-2 text-sm">
        Az oldal működik, de amíg nincs hova menteni a számlákat és kiadásokat,
        addig nem lehet adatot felvenni. Ez egyszeri beállítás, kb. 2 perc:
      </p>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm">
        <li>
          Nyisd meg a <strong>vercel.com</strong> oldalt, és lépj be a{" "}
          <strong>k-nyvel-s</strong> projektbe.
        </li>
        <li>
          Fent kattints a <strong>Storage</strong> fülre, majd a{" "}
          <strong>Create Database</strong> gombra.
        </li>
        <li>
          Válaszd a <strong>Neon</strong> lehetőséget, majd{" "}
          <strong>Continue</strong>.
        </li>
        <li>
          Régió: <strong>Frankfurt</strong>, csomag: <strong>Free</strong>,
          aztán <strong>Create</strong>. Ha kéri, fogadd el a feltételeket.
        </li>
        <li>
          Ha megkérdezi, melyik projekthez kösse, válaszd a{" "}
          <strong>k-nyvel-s</strong>-t, és nyomd meg a{" "}
          <strong>Connect</strong> gombot.
        </li>
        <li>
          Menj a <strong>Deployments</strong> fülre, a legfelső sor végén
          kattints a <strong>⋯</strong> gombra, majd{" "}
          <strong>Redeploy</strong>.
        </li>
      </ol>
      <p className="mt-4 text-sm">
        Kb. egy perc múlva frissítsd ezt az oldalt, és ez az üzenet eltűnik.
      </p>
    </div>
  );
}
