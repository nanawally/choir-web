import Link from "next/link";

export default function PrivacyPage() {
  return (
    <main className="p-6 max-w-2xl mx-auto flex flex-col gap-8">
      <div>
        <Link href="/" className="text-sm text-primary hover:underline">
          &larr; Tillbaka
        </Link>
      </div>

      {/* Swedish */}
      <section className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Integritetspolicy</h1>
        <p className="text-sm text-text-muted">Senast uppdaterad: 2026-12-03</p>

        <div className="flex flex-col gap-3 text-sm">
          <h2 className="text-lg font-bold">1. Personuppgiftsansvarig</h2>
          <p>
            Anna Wallström driver Melisma (&quot;Tjänsten&quot;). Vid frågor om
            personuppgifter, kontakta{" "}
            <a href="mailto:amj.wallstrom@gmail.com" className="text-primary hover:underline">
              amj.wallstrom@gmail.com
            </a>.
          </p>

          <h2 className="text-lg font-bold">2. Vilka uppgifter vi samlar in</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li><strong>Kontouppgifter:</strong> Användarnamn, lösenord (krypterat med bcrypt), e-postadress (valfritt).</li>
            <li><strong>Körmedlemskap:</strong> Vilken kör du tillhör, behörighetsgrupp(er).</li>
            <li><strong>Koristuppgifter:</strong> Förnamn, efternamn, stämtillhörighet, stämledare-status, anteckningar.</li>
            <li><strong>Musikdata:</strong> Konserter, uppställningar (placeringar på scen), stycken, sångböcker, terminsplaner.</li>
          </ul>

          <h2 className="text-lg font-bold">3. Rättslig grund (Art. 6 GDPR)</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li><strong>Berättigat intresse (Art. 6.1.f):</strong> Körorganisation, medlemsadministration, konsertplanering och repetitionsplanering.</li>
            <li><strong>Avtal (Art. 6.1.b):</strong> Tillhandahålla kontofunktionalitet (inloggning).</li>
          </ul>

          <h2 className="text-lg font-bold">4. Hur vi använder dina uppgifter</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>Hantera ditt konto och inloggning.</li>
            <li>Visa och organisera körmedlemmar i stämdelningar och uppställningar.</li>
            <li>Planera konserter, repetitioner och terminsscheman.</li>
            <li>Hantera repertoar och sångböcker.</li>
          </ul>

          <h2 className="text-lg font-bold">5. Tredjepartsleverantörer</h2>
          <p>Dina uppgifter behandlas av följande underleverantörer, alla med databehandlingsavtal:</p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li><strong>Neon</strong> — databasvärd (lagrar all kontodata och kördata).</li>
            <li><strong>Render</strong> — servervärd (behandlar API-förfrågningar).</li>
            <li><strong>Vercel</strong> — webbvärd (serverar applikationen).</li>
          </ul>

          <h2 className="text-lg font-bold">6. Lagringstid</h2>
          <p>
            Dina uppgifter sparas så länge du har ett aktivt konto. Om du raderar ditt konto
            tas dina inloggningsuppgifter bort permanent.
          </p>
          <p>
            När en korist raderas anonymiseras uppgifterna enligt GDPR: efternamnet förkortas
            till initial, anteckningar rensas, och posten markeras som raderad. Förnamn och
            scenplaceringar behålls för historisk konsertdata. Arkiverade korister behåller all
            data tills de raderas av en administratör.
          </p>

          <h2 className="text-lg font-bold">7. Dina rättigheter</h2>
          <p>Enligt GDPR har du rätt att:</p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li><strong>Få tillgång till dina uppgifter</strong> (Art. 15) — kontakta oss för att få en sammanställning.</li>
            <li><strong>Rätta dina uppgifter</strong> (Art. 16) — ändra lösenord via inställningssidan, eller kontakta oss.</li>
            <li><strong>Radera dina uppgifter</strong> (Art. 17) — radera ditt konto via inställningssidan eller kontakta oss.</li>
            <li><strong>Dataportabilitet</strong> (Art. 20) — kontakta oss för att få dina uppgifter i maskinläsbart format.</li>
            <li><strong>Invända mot behandling</strong> (Art. 21) — kontakta oss.</li>
          </ul>
          <p>
            Du kan också lämna klagomål till Integritetsskyddsmyndigheten (IMY) på{" "}
            <a href="https://www.imy.se" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
              imy.se
            </a>.
          </p>

          <h2 className="text-lg font-bold">8. Säkerhet</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>Lösenord lagras krypterade med bcrypt.</li>
            <li>All kommunikation sker via HTTPS.</li>
            <li>JWT-sessioner upphör efter 7 dagar.</li>
          </ul>

          <h2 className="text-lg font-bold">9. Kontakt</h2>
          <p>
            Vid frågor om denna policy eller dina personuppgifter, kontakta{" "}
            <a href="mailto:amj.wallstrom@gmail.com" className="text-primary hover:underline">
              amj.wallstrom@gmail.com
            </a>.
          </p>
        </div>
      </section>

      <hr className="border-border" />

      {/* English */}
      <section className="flex flex-col gap-4">
        <h1 className="text-2xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-text-muted">Last updated: 2026-12-03</p>

        <div className="flex flex-col gap-3 text-sm">
          <h2 className="text-lg font-bold">1. Data Controller</h2>
          <p>
            Melisma (&quot;the Service&quot;) is operated by Anna Wallström. For
            questions about personal data, contact{" "}
            <a href="mailto:amj.wallstrom@gmail.com" className="text-primary hover:underline">
              amj.wallstrom@gmail.com
            </a>.
          </p>

          <h2 className="text-lg font-bold">2. Data We Collect</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li><strong>Account details:</strong> Username, password (hashed with bcrypt), email address (optional).</li>
            <li><strong>Choir membership:</strong> Which choir you belong to, permission group(s).</li>
            <li><strong>Chorist data:</strong> First name, last name, voice part assignments, section leader status, notes.</li>
            <li><strong>Musical data:</strong> Concerts, formations (stage placements), songs, songbooks, term plans.</li>
          </ul>

          <h2 className="text-lg font-bold">3. Legal Basis (Art. 6 GDPR)</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li><strong>Legitimate interest (Art. 6.1.f):</strong> Choir organisation, member administration, concert planning, and rehearsal planning.</li>
            <li><strong>Contract (Art. 6.1.b):</strong> Providing account functionality (login).</li>
          </ul>

          <h2 className="text-lg font-bold">4. How We Use Your Data</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>Manage your account and login.</li>
            <li>Display and organise choir members in voice groups and formations.</li>
            <li>Plan concerts, rehearsals, and term schedules.</li>
            <li>Manage repertoire and songbooks.</li>
          </ul>

          <h2 className="text-lg font-bold">5. Third-Party Processors</h2>
          <p>Your data is processed by the following sub-processors, all with data processing agreements:</p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li><strong>Neon</strong> — database hosting (stores all account and choir data).</li>
            <li><strong>Render</strong> — server hosting (processes API requests).</li>
            <li><strong>Vercel</strong> — web hosting (serves the application).</li>
          </ul>

          <h2 className="text-lg font-bold">6. Data Retention</h2>
          <p>
            Your data is kept as long as you have an active account. If you delete your account,
            your login credentials are permanently removed.
          </p>
          <p>
            When a chorist is deleted, their data is anonymised in accordance with GDPR: last name
            is truncated to an initial, notes are cleared, and the record is marked as deleted. First
            name and stage placements are retained for historical concert data. Archived chorists
            retain all data until deleted by an administrator.
          </p>

          <h2 className="text-lg font-bold">7. Your Rights</h2>
          <p>Under GDPR, you have the right to:</p>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li><strong>Access your data</strong> (Art. 15) — contact us for a summary.</li>
            <li><strong>Rectify your data</strong> (Art. 16) — change your password via the settings page, or contact us.</li>
            <li><strong>Erase your data</strong> (Art. 17) — delete your account via the settings page or contact us.</li>
            <li><strong>Data portability</strong> (Art. 20) — contact us to receive your data in a machine-readable format.</li>
            <li><strong>Object to processing</strong> (Art. 21) — contact us.</li>
          </ul>
          <p>
            You may also file a complaint with the Swedish Authority for Privacy Protection (IMY) at{" "}
            <a href="https://www.imy.se" className="text-primary hover:underline" target="_blank" rel="noopener noreferrer">
              imy.se
            </a>.
          </p>

          <h2 className="text-lg font-bold">8. Security</h2>
          <ul className="list-disc pl-5 flex flex-col gap-1">
            <li>Passwords are stored hashed with bcrypt.</li>
            <li>All communication is over HTTPS.</li>
            <li>JWT sessions expire after 7 days.</li>
          </ul>

          <h2 className="text-lg font-bold">9. Contact</h2>
          <p>
            For questions about this policy or your personal data, contact{" "}
            <a href="mailto:amj.wallstrom@gmail.com" className="text-primary hover:underline">
              amj.wallstrom@gmail.com
            </a>.
          </p>
        </div>
      </section>
    </main>
  );
}
