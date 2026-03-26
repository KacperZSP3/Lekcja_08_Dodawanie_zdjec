import { useState } from "react";

// =============================================================================
// Projekt interaktywny — Lekcja: Dodawanie zdjęć w React
//
// Plik demonstruje koncepty z sekcji:
//   2 — Folder public/ — ścieżka statyczna
//   3 — Folder src/assets/ — import ES6
//   4 — Zewnętrzne adresy URL
//   5 — Kiedy używać którego folderu?
// =============================================================================

// ── Symulowane dane użytkowników (sekcja 4 — dynamiczny URL) ─────────────────
const UZYTKOWNICY = [
  { id: "jan",  name: "Jan Kowalski",  role: "Frontend Dev" },
  { id: "jan2", name: "Jan Kowalski",    role: "Backend Dev"  },
  { id: "ewa",   name: "Ewa Zielińska",  role: "Design Lead"  },
];

// ── Główny komponent ─────────────────────────────────────────────────────────
export default function ProjektInteraktywny() {
  const [tab, setTab] = useState("public");

  const TABS = [
    { id: "public",  label: "2. Folder public/"      },
    { id: "assets",  label: "3. Folder src/assets/"  },
    { id: "url",     label: "4. Zewnętrzny URL"       },
    { id: "kiedy",   label: "5. Kiedy co używać?"     },
  ];

  return (
    <div style={s.root}>
      <header style={s.header}>
        <span style={s.badge}>Lekcja: Dodawanie zdjęć w React</span>
        <h1 style={s.h1}>Projekt interaktywny</h1>
        <p style={s.sub}>
          Demonstruje sekcje 2, 3, 4 i 5 lekcji — trzy metody ładowania obrazów w React.
        </p>
      </header>

      <nav style={s.nav}>
        {TABS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            style={tab === id ? s.tabOn : s.tabOff}
          >
            {label}
          </button>
        ))}
      </nav>

      <main style={s.main}>
        {tab === "public" && <TabPublic />}
        {tab === "assets" && <TabAssets />}
        {tab === "url"    && <TabUrl />}
        {tab === "kiedy"  && <TabKiedy />}
      </main>
    </div>
  );
}

// =============================================================================
// Tab 1: Folder public/ — sekcja 2
// =============================================================================
function TabPublic() {
  const [pokazPodfolder, setPokazPodfolder] = useState(false);

  const kodPodstawowy = `// Sekcja 2 — obraz z folderu public/
// Plik leży w: public/dog.jpg

function App() {
  return <img src="/dog.jpg" alt="Pies" />;
}

// Ścieżka zaczyna się od / — oznacza korzeń strony.
// Vite NIE przetwarza tego pliku — trafia prosto na serwer.`;

  const kodPodfolder = `// Sekcja 2 — podfolder w public/
// Plik leży w: public/images/dog.jpg

function App() {
  return <img src="/images/dog.jpg" alt="Pies" />;
}

// Możesz też sprawdzić URL bezpośrednio w przeglądarce:
// http://localhost:5173/images/dog.jpg`;

  return (
    <div>
      <div style={s.note}>
        <strong>Sekcja 2 —</strong> Pliki w folderze <code>public/</code> są dostępne
        pod ścieżką zaczynającą się od <code>/</code>. Vite nie przetwarza tych plików
        — trafiają na serwer bez zmian.
      </div>

      {/* Wizualizacja struktury folderów */}
      <div style={s.card}>
        <h3 style={s.cardTitle}>Struktura projektu</h3>
        <pre style={s.tree}>{`projekt/
├── public/
│   └── 📷 dog.jpg       ← tu wrzucamy plik
├── src/
│   └── App.jsx
└── index.html`}
        </pre>
      </div>

      {/* Kod */}
      <h3 style={{ ...s.colHeader, marginTop: 20 }}>Kod — podstawowe użycie</h3>
      <pre style={s.code}>{kodPodstawowy}</pre>

      {/* Podgląd obrazu */}
      <div style={s.card}>
        <h3 style={s.cardTitle}>Podgląd efektu</h3>
        <p style={s.hint}>
          Poniżej symulujemy obraz z zewnętrznego URL — w prawdziwym projekcie to byłby
          plik z folderu <code>public/</code>.
        </p>
        <img
          src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=250&fit=crop"
          alt="Przykładowy pies"
          style={{ width: "100%", maxWidth: 400, height: 220, objectFit: "cover", borderRadius: 8, display: "block" }}
        />
        <p style={s.hint}>Odpowiednik: <code>&lt;img src="/dog.jpg" alt="Pies" /&gt;</code></p>
      </div>

      <button style={s.toggleBtn} onClick={() => setPokazPodfolder(!pokazPodfolder)}>
        {pokazPodfolder ? "Ukryj" : "Pokaż"} — co gdy obraz jest w podfolderze?
      </button>

      {pokazPodfolder && (
        <>
          <pre style={{ ...s.code, marginTop: 12 }}>{kodPodfolder}</pre>
          <div style={s.infoBox}>
            💡 Każdy podfolder w <code>public/</code> odzwierciedla się w ścieżce URL.
            Folder <code>public/images/</code> → ścieżka <code>/images/</code>.
          </div>
        </>
      )}
    </div>
  );
}

// =============================================================================
// Tab 2: Folder src/assets/ — sekcja 3
// =============================================================================
function TabAssets() {
  const [krok, setKrok] = useState(0);

  const KROKI = [
    {
      tytul: "Krok 1 — Umieść plik w src/assets/",
      kod: `// Sekcja 3 — struktura projektu
projekt/
├── src/
│   ├── assets/
│   │   └── 📷 dog.jpg    ← tu wrzucamy plik
│   └── App.jsx
└── public/`,
      opis: "Plik graficzny ląduje w folderze src/assets/ — razem z resztą kodu źródłowego.",
    },
    {
      tytul: "Krok 2 — Zaimportuj plik jak moduł",
      kod: `// Sekcja 3 — default import pliku graficznego
import dogImg from './assets/dog.jpg';

// dogImg to teraz zmienna zawierająca przetworzony URL,
// np. "/assets/dog-a3f4b2.jpg" (Vite dodaje hash dla cache)`,
      opis: "Import ES6 — importujesz plik jak moduł JavaScript. Nazwa zmiennej (dogImg) jest dowolna.",
    },
    {
      tytul: "Krok 3 — Użyj w JSX w klamrach",
      kod: `// Sekcja 3 — użycie zaimportowanego obrazu w JSX
import dogImg from './assets/dog.jpg';

function App() {
  return (
    <img src={dogImg} alt="Pies" />
    //       ^^^^^^^^
    //       klamry! — to wyrażenie JS, nie string
  );
}

// ❌ To NIE zadziała:
// <img src="dogImg" alt="Pies" />
// React szuka pliku o nazwie "dogImg"`,
      opis: "Wartość dogImg przekazujesz przez klamry {} — to wyrażenie JavaScript. Gdybyś napisał src=\"dogImg\", React szukałby pliku o tej dosłownej nazwie.",
    },
  ];

  return (
    <div>
      <div style={s.note}>
        <strong>Sekcja 3 —</strong> Obrazy z folderu <code>src/assets/</code> muszą
        być <strong>zaimportowane</strong> przez ES6 import i użyte w <strong>klamrach JSX</strong>.
        Vite przetwarza te pliki i dodaje hash do nazwy (np. <code>dog-a3f4b2.jpg</code>),
        co zapobiega problemom z cache przeglądarki.
      </div>

      <div style={s.stepNav}>
        {KROKI.map((k, i) => (
          <button key={i} onClick={() => setKrok(i)} style={krok === i ? s.stepBtnOn : s.stepBtnOff}>
            Krok {i + 1}
          </button>
        ))}
      </div>

      <div style={s.stepCard}>
        <h3 style={s.stepTitle}>{KROKI[krok].tytul}</h3>
        <p style={s.stepOpis}>{KROKI[krok].opis}</p>
        <pre style={s.code}>{KROKI[krok].kod}</pre>
      </div>

      <div style={s.navRow}>
        <button
          style={{ ...s.navBtn, opacity: krok === 0 ? 0.4 : 1 }}
          onClick={() => setKrok(Math.max(0, krok - 1))}
          disabled={krok === 0}
        >← Poprzedni</button>
        <span style={{ color: "#adb5bd", fontSize: "0.85rem", alignSelf: "center" }}>
          {krok + 1} / {KROKI.length}
        </span>
        <button
          style={{ ...s.navBtn, opacity: krok === KROKI.length - 1 ? 0.4 : 1 }}
          onClick={() => setKrok(Math.min(KROKI.length - 1, krok + 1))}
          disabled={krok === KROKI.length - 1}
        >Następny →</button>
      </div>

      <div style={{ ...s.infoBox, marginTop: 20 }}>
        💡 <strong>Pamiętaj:</strong> <code>src/assets/</code> → import + klamry.
        <code style={{ marginLeft: 8 }}>public/</code> → ścieżka w cudzysłowie.
      </div>
    </div>
  );
}

// =============================================================================
// Tab 3: Zewnętrzny URL — sekcja 4
// =============================================================================
function TabUrl() {
  const [aktywny, setAktywny] = useState(null);

  const kodStatyczny = `// Sekcja 4 — zewnętrzny URL jako string
function App() {
  return (
    <img
      src="https://images.unsplash.com/photo-1587300003388"
      alt="Pies"
    />
  );
}`;

  const kodDynamiczny = `// Sekcja 4 — dynamiczny URL (JSX Expression)
// Np. awatar użytkownika generowany na podstawie jego ID

function UserAvatar({ userId, name }) {
  const avatarUrl = \`https://i.pravatar.cc/60?u=\${userId}\`;

  return <img src={avatarUrl} alt={name} />;
}`;

  return (
    <div>
      <div style={s.note}>
        <strong>Sekcja 4 —</strong> Gdy obraz nie leży w projekcie, tylko w internecie,
        podajesz adres URL bezpośrednio jako string lub — dzięki JSX — dynamicznie
        generujesz go z zmiennej.
      </div>

      <div style={s.splitGrid}>
        <div>
          <h3 style={s.colHeader}>URL statyczny (string)</h3>
          <pre style={s.code}>{kodStatyczny}</pre>
        </div>
        <div>
          <h3 style={s.colHeader}>URL dynamiczny (klamry)</h3>
          <pre style={s.code}>{kodDynamiczny}</pre>
        </div>
      </div>

      {/* Demo: avatary użytkowników z dynamicznym URL */}
      <h3 style={{ ...s.colHeader, marginTop: 24 }}>
        Demo — lista avatarów z dynamicznym URL (sekcja 4)
      </h3>
      <p style={s.hint}>
        Każdy awatar generowany jest przez <code>{`https://i.pravatar.cc/60?u={user.id}`}</code>.
        Kliknij kartę, żeby zobaczyć wygenerowany URL.
      </p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {UZYTKOWNICY.map(user => {
          const avatarUrl = `https://i.pravatar.cc/80?u=${user.id}`;
          return (
            <div
              key={user.id}
              style={{
                ...s.card,
                width: 160,
                cursor: "pointer",
                borderColor: aktywny === user.id ? "#0d6efd" : "#dee2e6",
                boxShadow: aktywny === user.id ? "0 0 0 3px #cfe2ff" : "none",
              }}
              onClick={() => setAktywny(aktywny === user.id ? null : user.id)}
            >
              <img
                src={avatarUrl}
                alt={user.name}
                style={{ width: 60, height: 60, borderRadius: "50%", display: "block", margin: "0 auto 8px" }}
              />
              <p style={{ margin: 0, fontWeight: 600, fontSize: "0.85rem", textAlign: "center" }}>{user.name}</p>
              <p style={{ margin: 0, color: "#6c757d", fontSize: "0.75rem", textAlign: "center" }}>{user.role}</p>
            </div>
          );
        })}
      </div>

      {aktywny && (
        <div style={{ ...s.infoBox, marginTop: 16 }}>
          💡 Wygenerowany URL: <code>{`https://i.pravatar.cc/80?u=${aktywny}`}</code>
        </div>
      )}
    </div>
  );
}

// =============================================================================
// Tab 4: Kiedy co używać? — sekcja 5
// =============================================================================
function TabKiedy() {
  const [zaznaczony, setZaznaczony] = useState(null);

  const PRZYPADKI = [
    {
      id: "comp",
      scenariusz: "Zdjęcie produktu wyświetlane w komponencie",
      folder: "src/assets/",
      kolor: "#0d6efd",
      tlo: "#e7f1ff",
      wytlumaczenie: "Sekcja 5 — obraz jest częścią kodu JSX, importujesz go jak moduł. Vite zoptymalizuje plik i doda hash zapobiegający problemom z cache.",
      kod: `import productImg from './assets/product.jpg';\n\nfunction ProductCard() {\n  return <img src={productImg} alt="Produkt" />;\n}`,
    },
    {
      id: "favicon",
      scenariusz: "favicon.ico strony",
      folder: "public/",
      kolor: "#198754",
      tlo: "#d1e7dd",
      wytlumaczenie: "Sekcja 5 — favicon nie jest importowany w kodzie JSX. Przeglądarka sama go pobiera pod adresem /favicon.ico. Folder public/ idealny.",
      kod: `<!-- index.html -->\n<link rel="icon" href="/favicon.ico" />\n\n// W kodzie React nie musisz nic importować!`,
    },
    {
      id: "font",
      scenariusz: "Czcionka hostowana lokalnie",
      folder: "public/",
      kolor: "#198754",
      tlo: "#d1e7dd",
      wytlumaczenie: "Sekcja 5 — czcionki nie są importowane przez kod React. Podajesz ścieżkę w CSS przez /fonts/... — folder public/ to właściwe miejsce.",
      kod: `/* index.css */\n@font-face {\n  font-family: 'MojFont';\n  src: url('/fonts/font.woff2');\n}`,
    },
    {
      id: "avatar",
      scenariusz: "Awatar użytkownika (dynamiczny URL z bazy danych)",
      folder: "Zewnętrzny URL",
      kolor: "#6f42c1",
      tlo: "#ede9fe",
      wytlumaczenie: "Sekcja 4 — URL pochodzi z danych (API, baza danych), nie z pliku lokalnego. Używasz klamr z dynamiczną wartością.",
      kod: `function UserAvatar({ avatarUrl, name }) {\n  return <img src={avatarUrl} alt={name} />;\n}`,
    },
    {
      id: "gallery",
      scenariusz: "Galeria zdjęć importowanych w kodzie",
      folder: "src/assets/",
      kolor: "#0d6efd",
      tlo: "#e7f1ff",
      wytlumaczenie: "Sekcja 5 — importujesz każde zdjęcie w kodzie JSX. Vite bundluje je razem z resztą projektu.",
      kod: `import foto1 from './assets/foto1.jpg';\nimport foto2 from './assets/foto2.jpg';\n\nconst zdjecia = [foto1, foto2];\n\nfunction Galeria() {\n  return zdjecia.map((src, i) => (\n    <img key={i} src={src} alt={""} />\n  ));\n}`,
    },
  ];

  return (
    <div>
      <div style={s.note}>
        <strong>Sekcja 5 —</strong> Kliknij scenariusz, żeby zobaczyć rekomendację
        i przykład kodu. Niebieski = <code>src/assets/</code>, zielony = <code>public/</code>,
        fioletowy = zewnętrzny URL.
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {PRZYPADKI.map(p => (
          <div key={p.id}>
            <div
              style={{
                background: zaznaczony === p.id ? p.tlo : "#fff",
                border: `2px solid ${zaznaczony === p.id ? p.kolor : "#dee2e6"}`,
                borderRadius: 8,
                padding: "0.85rem 1rem",
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
              onClick={() => setZaznaczony(zaznaczony === p.id ? null : p.id)}
            >
              <span style={{ fontSize: "0.9rem" }}>{p.scenariusz}</span>
              <span style={{
                background: p.kolor,
                color: "#fff",
                fontSize: "0.72rem",
                padding: "0.2rem 0.6rem",
                borderRadius: 999,
                fontWeight: 600,
                whiteSpace: "nowrap",
              }}>{p.folder}</span>
            </div>

            {zaznaczony === p.id && (
              <div style={{ background: p.tlo, border: `1px solid ${p.kolor}`, borderTop: "none", borderRadius: "0 0 8px 8px", padding: "1rem" }}>
                <p style={{ margin: "0 0 12px", fontSize: "0.875rem", lineHeight: 1.6 }}>{p.wytlumaczenie}</p>
                <pre style={s.code}>{p.kod}</pre>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// =============================================================================
// Style
// =============================================================================
const s = {
  root:       { fontFamily: "system-ui, sans-serif", background: "#f0f2f5", minHeight: "100vh", padding: "2rem", color: "#333" },
  header:     { maxWidth: 900, margin: "0 auto 1.5rem" },
  badge:      { display: "inline-block", background: "#cfe2ff", border: "1px solid #9ec5fe", color: "#084298", fontSize: "0.75rem", padding: "0.2rem 0.7rem", borderRadius: 999, marginBottom: "0.75rem" },
  h1:         { fontSize: "1.6rem", margin: "0 0 0.3rem" },
  sub:        { color: "#6c757d", margin: 0, fontSize: "0.9rem" },
  nav:        { maxWidth: 900, margin: "0 auto 1.5rem", display: "flex", gap: 8, flexWrap: "wrap" },
  tabOn:      { padding: "0.45rem 1rem", borderRadius: 6, border: "1px solid #0d6efd", background: "#0d6efd", color: "#fff", cursor: "pointer", fontSize: "0.85rem", fontWeight: 600 },
  tabOff:     { padding: "0.45rem 1rem", borderRadius: 6, border: "1px solid #dee2e6", background: "#fff", color: "#495057", cursor: "pointer", fontSize: "0.85rem" },
  main:       { maxWidth: 900, margin: "0 auto" },
  note:       { background: "#fff3cd", borderLeft: "4px solid #ffc107", padding: "0.9rem 1.2rem", borderRadius: 4, fontSize: "0.875rem", lineHeight: 1.6, marginBottom: 20 },
  card:       { background: "#fff", border: "1px solid #dee2e6", borderRadius: 10, padding: "1.2rem", marginBottom: 16 },
  cardTitle:  { fontSize: "1rem", margin: "0 0 10px" },
  colHeader:  { fontSize: "1rem", margin: "0 0 10px" },
  code:       { background: "#1e1e2e", color: "#cdd6f4", padding: "1rem 1.2rem", borderRadius: 8, fontSize: "0.78rem", lineHeight: 1.75, overflowX: "auto", whiteSpace: "pre", margin: 0 },
  tree:       { background: "#f8f9fa", border: "1px solid #dee2e6", padding: "0.8rem 1rem", borderRadius: 6, fontSize: "0.82rem", lineHeight: 1.8, margin: 0 },
  hint:       { fontSize: "0.82rem", color: "#6c757d", margin: "8px 0", lineHeight: 1.5 },
  toggleBtn:  { marginTop: 14, padding: "0.45rem 0.9rem", border: "1px solid #0d6efd", borderRadius: 6, background: "#fff", color: "#0d6efd", cursor: "pointer", fontSize: "0.82rem" },
  infoBox:    { background: "#fff3cd", borderLeft: "3px solid #ffc107", padding: "0.7rem 1rem", borderRadius: 4, fontSize: "0.82rem", lineHeight: 1.6 },
  stepNav:    { display: "flex", gap: 8, marginBottom: 16 },
  stepBtnOn:  { padding: "0.4rem 0.9rem", borderRadius: 6, border: "1px solid #0d6efd", background: "#0d6efd", color: "#fff", cursor: "pointer", fontSize: "0.82rem", fontWeight: 600 },
  stepBtnOff: { padding: "0.4rem 0.9rem", borderRadius: 6, border: "1px solid #dee2e6", background: "#fff", color: "#495057", cursor: "pointer", fontSize: "0.82rem" },
  stepCard:   { background: "#fff", border: "1px solid #dee2e6", borderRadius: 10, padding: "1.4rem" },
  stepTitle:  { fontSize: "1rem", margin: "0 0 6px" },
  stepOpis:   { fontSize: "0.875rem", color: "#6c757d", margin: "0 0 14px", lineHeight: 1.6 },
  navRow:     { display: "flex", justifyContent: "space-between", marginTop: 16 },
  navBtn:     { padding: "0.45rem 1rem", borderRadius: 6, border: "1px solid #dee2e6", background: "#fff", color: "#495057", cursor: "pointer", fontSize: "0.85rem" },
  splitGrid:  { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 },
};
