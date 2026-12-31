/* Toki – Oberfläche */
(() => {
  'use strict';
  const C = Core;
  const KEY = 'takt-v1';
  const LOGO = '__LOGO__';
  /** Release Notes – neueste zuerst: [Version, Datum, Themen] */
  const RELEASES = [
    ['2.36', '31.12.2026', ['Startbildschirm: das Logo gleitet nach dem Laden an seinen Platz oben links, mit kurzem Klang (abschaltbar unter Design)']],
    ['2.35', '17.12.2026', ['Neuer Tag wird automatisch erkannt: bleibt Toki über Nacht offen, springt Feierabend auf heute mit leerem Beginn/Ende']],
    ['2.34', '15.12.2026', ['Zeitkonto zählt im laufenden Monat über 35 h weiter (Warnung im Reiter Mehrarbeit); gekürzt wird nur nach einem abgeschlossenen Monat']],
    ['2.33', '14.12.2026', ['PC: Nachtrag-Feld im Reiter Mehrarbeit kompakt']],
    ['2.32', '14.12.2026', ['„Urlaub in…“ zählt ab morgen', 'Ø Mehrarbeit pro Tag: heute zählt nicht mehr mit, sobald eine Zeit eingetragen ist', 'PC-Ansicht neu: klares Raster, Kalender bleibt stehen, nichts läuft mehr über den Rand']],
    ['2.31', '12.12.2026', ['Startseite: „(x verplant)“ unter Resturlaub entfernt – steht schon bei „Urlaub gepl.“']],
    ['2.30', '12.12.2026', ['Resturlaub zeigt den offiziellen Rest ab heute, darunter klein „(x verplant)“', 'Mehrarbeit: Tag antippen → „Bearbeiten“ öffnet die Startseite mit Datum und Zeiten']],
    ['2.29', '02.12.2026', ['Anonyme Nutzungsstatistik (ohne Cookies, ohne gespeicherte IP)']],
    ['2.28', '02.12.2026', ['Impressum vervollständigt']],
    ['2.27', '01.12.2026', ['Impressum, Datenschutz & Haftungshinweis', 'Neue Karten „Toki unterstützen“ und „Feedback & Probleme“', 'Update-Check und Sync sparen Datenvolumen']],
    ['2.26', '01.12.2026', ['„Als App installieren“ mit Bildern für iPhone & Android, per Link teilbar', 'Problem melden & Spenden dezent unten rechts', 'Startbildschirm wieder mit Ladebalken']],
    ['2.25', '01.12.2026', ['Neu: Erste Schritte – geführte Einrichtung', 'Menüpunkt „Erste Schritte & Hilfe“ (Walkthrough, Demo, Als App speichern)', 'Probleme & Wünsche melden, freiwillige Spende per PayPal', 'Kurzarbeit ohne Monatsauswahl; Mehrarbeit danach automatisch 3 Monate nur Zuschläge', 'Vergangene Sonderzahlung löschen – bleibt im Gehalt', 'FZA/T-Zug nur ganze Tage', 'Gehalt: Mehrarbeit-Details übersichtlicher', 'Splash: by Dani S.']],
    ['2.24', '01.12.2026', ['Designs in Ordnern sortiert (Klassisch, Rennsport, Bunt, Arbeit & Sport, Feiertage)', 'Kontenleiste: „Urlaub gepl.“ und „Urlaub in…“ mit pastellgelbem Punkt']],
    ['2.23', '01.12.2026', ['Kontenleiste läuft immer nach rechts durch, ohne Hüpfen', 'Wechselintervall 3 oder 5 s (unter den Designs)', '„Nächster Urlaub“ in T']],
    ['2.22', '01.12.2026', ['Feierabend: zweite Kontenleiste (Urlaub verplant, Nächster Urlaub, T-Zug) – wechselt alle 3 s oder per Wischen', 'Rennsport-Gelb in vier weiteren Farben', 'Entgeltabrechnung wird nur noch abgelegt (keine Kontrolle)']],
    ['2.21', '01.12.2026', ['Neue Designs: Giftlimette, Editorial, Spritzig, Rennsport-Gelb', 'Toki-Logo passt sich jedem Design farblich an', 'Designs Standard, Schwarz/Weiß, Blau, Grün und Rot-Weiß Arena entfernt']],
    ['2.20', '01.12.2026', ['Neue Designs: Racing Green und Creative Studio', 'Design-Probe: „Zurück“ führt direkt in die Design-Übersicht']],
    ['2.19', '01.12.2026', ['Mehrarbeit wieder voll (Grundvergütung + Zuschläge) inkl. Netto', 'Zeitkonto wird zum Monatsende auf maximal 35 h gekürzt']],
    ['2.18', '01.12.2026', ['Gehalt: Toki lernt nicht mehr aus Abrechnungen (nur noch Vergleich) – Netto wieder wie vorher', 'Zeitkonto: Tage bis zum Stichtag des Stands werden nie doppelt abgezogen', 'Monatswechsel in der Woche: ZK-Tage und Plus werden je Monat getrennt verrechnet']],
    ['2.17', '30.11.2026', ['Gehalt „Auszahlung“: Abrechnungs-Netto = Abschlag des Monats + Restzahlung des Vormonats', '„Nur Zuschläge“ wird zurückgesetzt, wenn eine Abrechnung die Mehrarbeit wieder voll zahlt', '„Lohnt sich Mehrarbeit?“ mit Lern-Korrektur repariert']],
    ['2.16', '30.11.2026', ['Abrechnungs-Kontrolle korrigiert: Mehrarbeit wird mit dem Abrechnungsmonat verglichen (nicht mit dem Vormonat)']],
    ['2.15', '26.11.2026', ['Manuelle Zeit wird nur einmalig als Ende eingetragen – „Gehen um …“ zeigt wieder 7/8/9/10 Std.']],
    ['2.14', '26.11.2026', ['Feierabend: Industriestunden antippen → eigene Zeit vorgeben, Toki rechnet die Gehen-Zeit']],
    ['2.13', '24.11.2026', ['Geheimtipp im Design „Auswechselspieler“: Resturlaub antippen 🐙']],
    ['2.12', '23.11.2026', ['Resturlaub: im Januar–März verplante Tage werden vom Vorjahresrest abgezogen']],
    ['2.11', '22.11.2026', ['Walkthrough für neue Nutzer', 'Designs Lebkuchen-Hütte, Weihnachtsmarkt, Nordpol-Express im Ordner „Feiertage“', 'Mehrarbeit Nachtrag als kleiner Schalter', 'Lustige Jahres-Statistiken', 'Urlaub-Kacheln: Überschriften immer auf gleicher Höhe', 'Dokumente im Gehalt standardmäßig zugeklappt']],
    ['2.10', '22.11.2026', ['Samstag-Bonus schlank direkt unter dem Samstag']],
    ['2.9', '21.11.2026', ['Samstag-Bonus korrigiert: erst Wochentage ins Kontingent, Rest vom Samstag ins Zeitkonto +25 %', 'Samstag-Aufteilung Mehrarbeit / Zeitkonto / Bonus im Balken']],
    ['2.8', '20.11.2026', ['Samstag-Bonus (25 %) fürs Zeitkonto als Balken und Zahl']],
    ['2.7', '20.11.2026', ['PDFs auf Wunsch auf dem Gerät speichern und unter „Dokumente“ anschauen']],
    ['2.6', '20.11.2026', ['Hinweis bei neuer Version – ein Tipp aktualisiert die App']],
    ['2.5', '20.11.2026', ['Dokumente zum Einklappen', 'Großer Upload-Knopf, mehrere PDFs auf einmal']],
    ['2.4', '20.11.2026', ['Urlaub-Kacheln nur noch mit dem Wichtigsten', 'Gehalt: ein Einlesen-Knopf erkennt Zeitnachweis oder Abrechnung', 'Größere Monatsnamen, kräftigere Dokument-Zeichen']],
    ['2.3', '20.11.2026', ['Neues Design „Goldene Weihnacht“', 'Gehalt: Dokumente unter der Netto-Berechnung, Export klein ganz unten', 'Einstellungen: Zeitkonten & Urlaub zusammengefasst, Synchronisation Endgeräte, Steuererklärung', 'Urlaub: größere Schrift in den Kacheln']],
    ['2.2', '20.11.2026', ['Entgeltabrechnung einlesen, vergleichen & daraus lernen', 'Gehalt: Jahresansicht', 'Steuererklärung mit Pendlerpauschale & Tarif-Tipp', 'Zeichen je Monat: Zeitnachweis / Abrechnung', 'Jahres-Statistik bei Mehrarbeit', 'Designs Light Mode, Premium Gold, Natur & Eco', 'Design als Standard merken oder nur probieren', 'Urlaub-Kacheln kompakter, FZA mit 2 Nachkommastellen', 'Demo ohne PIN, nur Rückfrage']],
    ['2.1', '19.11.2026', ['Kontingent-Karte neu: Zahl groß in der Mitte', 'Jedes Fenster mit ✕ zum Schließen', 'Zahlenfelder: 0 verschwindet beim Antippen']],
    ['2.0', '19.11.2026', ['Neue Designs „Bold Pop“ und „Doodle“ mit eigenen Schriften', 'God Mode: Mehrarbeit zur Verrechnung auszahlen', 'Release Notes', 'Seiten wackeln nicht mehr seitlich']],
    ['1.9', '18.11.2026', ['Kurzarbeit (60/67 %)', 'Konto Mehrarbeit zur Verrechnung', 'Urlaubs-Vorgriff aufs nächste Jahr, T-Zug-Sperre', 'Demo-Modus', 'Gehalt: Mehrarbeit zum Aufklappen']],
    ['1.8', '18.11.2026', ['Zeitnachweis-PDF einlesen & abgleichen', 'Vorab eingetragene Zeiten zählen sofort', 'God Mode: 0 h Mehrarbeit leert 25/50 %']],
    ['1.7', '18.11.2026', ['Gehalt: Aktuell / Auszahlung', 'PDF- & Excel-Export', 'Sync per QR-Code', 'Krankenkassen-Auswahl', 'Sonderzahlungen zur Mehrarbeit', 'PC-Ansicht']],
    ['1.6', '17.11.2026', ['Startbildschirm mit Logo', 'Kompakte Kontingent-Karte']],
    ['1.5', '17.11.2026', ['Sync-Code statt Login', 'Monatswechsel in der Woche', 'Urlaubsmail an den Chef', 'Netto im Detail', 'Neue Designs']],
    ['1.0', '17.11.2026', ['Erste Version: Feierabend, Mehrarbeit, Zeitkonto, Urlaub, Netto', 'Cloud-Sync', 'App-Symbol']],
  ];
  let storageOk = true;

  // ---------- Speicher ----------
  const norm = (d) => {
    const settings = C.merge(C.defaults(), d.settings || {});
    if (!THEME_IDS.includes(settings.theme)) settings.theme = 'dark';
    const absences = (d.absences || []).map((a) => (a.created ? a : { ...a, created: Date.now() }));
    const meta = d.meta || {};
    // Einmalig: „nur Zuschläge“ kam aus dem Lernen aus Abrechnungen (abgeschafft) → Mehrarbeit wieder voll rechnen
    if (!meta.nurZReset) { settings.lohn.mehrNurZuschlag = false; meta.nurZReset = 1; }
    return { meta, settings, entries: d.entries || {}, absences, kontingent: d.kontingent || {}, nach: d.nach || [], pref: d.pref || {}, abrechnungen: d.abrechnungen || {}, nachweise: d.nachweise || {}, sonderArchiv: d.sonderArchiv || [] };
  };
  const THEMES = [
    ['dark', 'Dark', 'linear-gradient(135deg,#2a2c31 0 50%,#1b1c20 50%)'],
    ['light', 'Light Mode', 'linear-gradient(135deg,#ffffff 0 55%,#2fae78 55%)'],
    ['gold', 'Premium Gold', 'linear-gradient(135deg,#151516 0 55%,#d4af5f 55% 70%,#151516 70%)'],
    ['eco', 'Natur & Eco', 'radial-gradient(circle at 85% 10%,#a9b99a 0 28%,transparent 29%),radial-gradient(circle at 5% 100%,#7b5d43 0 30%,transparent 31%),#ebe2ce'],
    ['neon', 'Neon City', 'radial-gradient(circle at 50% 75%,#ffcf5a 0 14%,transparent 15%),linear-gradient(#1a0b3a,#7a1d7a 60%,#ff6a3d)'],
    ['dorf', 'Auswechselspieler', 'linear-gradient(#8fd0ff 0 55%,#3f9b4b 55%)'],
    ['werk', 'Werkhalle', 'linear-gradient(#1b222c,#39434f 70%,#20252c 70%)'],
    ['schrank', 'Schaltschrank', 'linear-gradient(#d6d9d5,#cfd2cf)'],
    ['xmas', 'Weihnachten', 'linear-gradient(#0e1a3d,#3c5a8f)'],
    ['noel', 'Goldene Weihnacht', 'radial-gradient(90% 60% at 50% 0,rgb(212 175 95/.35),transparent 60%),linear-gradient(#0b2419,#04100b)'],
    ['limette', 'Giftlimette', 'radial-gradient(circle at 78% 70%,#d4ff1a 0 16%,transparent 17%),linear-gradient(135deg,#9a9d9b,#838684)'],
    ['editorial', 'Editorial', 'linear-gradient(90deg,#fdfdfd 0 58%,#060606 58% 59%,#fdfdfd 59% 79%,#060606 79% 80%,#fdfdfd 80%),#fdfdfd'],
    ['spritz', 'Spritzig', 'radial-gradient(120% 40% at 50% 110%,#fbf3e4 0 50%,transparent 51%),radial-gradient(circle at 80% 30%,#dff051 0 14%,transparent 15%),#fd5208'],
    ['drift', 'Rennsport-Gelb', 'linear-gradient(170deg,transparent 0 30%,#ffd21a 30% 32%,transparent 32%),linear-gradient(#2b2d31,#141414)'],
    ['drift-puder', 'Rennsport-Puderblau', 'linear-gradient(170deg,transparent 0 30%,#a9cbe8 30% 32%,transparent 32%),linear-gradient(#2b2d31,#141414)'],
    ['drift-champ', 'Rennsport-Champagner', 'linear-gradient(170deg,transparent 0 30%,#d8bf86 30% 32%,transparent 32%),linear-gradient(#2b2d31,#141414)'],
    ['drift-acid', 'Rennsport-Acid-Lime', 'linear-gradient(170deg,transparent 0 30%,#b6ff00 30% 32%,transparent 32%),linear-gradient(#2b2d31,#141414)'],
    ['drift-burgund', 'Rennsport-Burgund', 'linear-gradient(170deg,transparent 0 30%,#9b1b30 30% 32%,transparent 32%),linear-gradient(#2b2d31,#141414)'],
    ['racing', 'Racing Green', 'radial-gradient(40% 90% at 78% 40%,rgb(179 18 30/.75),transparent 70%),linear-gradient(#0b2a1c,#171717)'],
    ['studio', 'Creative Studio', 'radial-gradient(circle at 70% 80%,#8b3dff 0 22%,transparent 23%),#f6d906'],
    ['fryer', 'Airfryer', 'repeating-linear-gradient(0deg,#f8e2b5 0 14px,#f1d49c 14px 16px)'],
    ['pop', 'Bold Pop', 'linear-gradient(135deg,#fff1cf 0 60%,#ffe36e 60%)'],
    ['doodle', 'Doodle', 'repeating-linear-gradient(#fbf8ef 0 9px,#dbe6f5 9px 10px)'],
    ['lebkuchen', 'Lebkuchen-Hütte', 'radial-gradient(circle at 20% 30%,#fff 0 6%,transparent 7%),linear-gradient(135deg,#a4683a,#7a4a26)'],
    ['markt', 'Weihnachtsmarkt', 'radial-gradient(circle at 70% 25%,rgb(255 200 110/.7) 0 8%,transparent 20%),repeating-linear-gradient(90deg,#3a2a1d 0 22px,#2e2117 22px 24px)'],
    ['nordpol', 'Nordpol-Express', 'repeating-linear-gradient(-45deg,#d42a2a 0 8px,#fff 8px 16px)'],
  ];
  /** Designs im Unterordner „Feiertage“ */
  const FEST = ['xmas', 'noel', 'lebkuchen', 'markt', 'nordpol'];
  /** Design-Ordner in den Einstellungen (jedes Design genau einmal) */
  const THEME_GROUPS = [
    ['klassisch', '✨ Klassisch', ['dark', 'light', 'gold', 'eco', 'editorial']],
    ['rennsport', '🏁 Rennsport', ['drift', 'drift-puder', 'drift-champ', 'drift-acid', 'drift-burgund', 'racing']],
    ['bunt', '🎨 Bunt & verspielt', ['neon', 'studio', 'spritz', 'limette', 'pop', 'doodle', 'fryer']],
    ['arbeit', '🛠 Arbeit & Sport', ['werk', 'schrank', 'dorf']],
    ['fest', '🎄 Feiertage', FEST],
  ];
  const THEME_IDS = THEMES.map((t) => t[0]);
  /** Toki-Logo als Inline-SVG: Farben kommen je Design aus --logo-a/--logo-b (Kachel) und --logo-t (T) */
  const LOGO_SVG = '<svg class="logo" viewBox="15 3 90 88" aria-hidden="true"><defs><linearGradient id="logoShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs><rect x="19" y="6" width="82" height="80" rx="15" style="fill:var(--logo-a)"/><rect x="19" y="46" width="82" height="40" rx="15" style="fill:var(--logo-b)"/><rect x="19" y="40" width="82" height="20" style="fill:var(--logo-b);opacity:.5"/><rect x="19" y="6" width="82" height="80" rx="15" fill="url(#logoShade)"/><path d="M37.5 21H80.5V34H65.5V69H52.5V34H37.5Z" style="fill:var(--logo-t)"/></svg>';
  const themeName = (id) => (THEMES.find((x) => x[0] === id) || [])[1] || id;
  // Demo-Modus: erfundene Daten unter eigenem Schlüssel, echte Daten bleiben unberührt, kein Sync
  const DEMO_KEY = 'toki-demo';
  let demo = false;
  try { demo = localStorage.getItem(`${DEMO_KEY}-an`) === '1'; } catch { /* */ }
  function loadDemo() {
    try { const raw = localStorage.getItem(DEMO_KEY); if (raw) return norm(JSON.parse(raw)); } catch { /* */ }
    return norm(C.demoState(new Date().getFullYear()));
  }
  function load() {
    if (demo) return loadDemo();
    try { const raw = localStorage.getItem(KEY); return norm(raw ? JSON.parse(raw) : {}); }
    catch { storageOk = false; return norm({}); }
  }
  let st = load();
  const S = () => st.settings;
  function persist() {
    try { localStorage.setItem(demo ? DEMO_KEY : KEY, JSON.stringify(st)); storageOk = true; } catch { storageOk = false; }
  }
  function save() {
    st.pref = { ...st.pref, start: ui.start || st.pref.start, bz: ui.bz, mi: ui.mi };
    st.meta = { ...(st.meta || {}), updated: Date.now() };
    persist();
    schedulePush();
  }

  function setDemo(on) {
    try {
      if (on) { localStorage.setItem(`${DEMO_KEY}-an`, '1'); localStorage.removeItem(DEMO_KEY); }
      else { localStorage.removeItem(`${DEMO_KEY}-an`); localStorage.removeItem(DEMO_KEY); }
    } catch { /* */ }
    demo = on;
    st = on ? loadDemo() : load();
    ui.kmonth = C.ym(today); ui.nmonth = C.ym(today); ui.cal = C.ym(today); ui.sel = null;
    lastTheme = null; ui.tab = on ? 'mehrarbeit' : 'einstellungen';
    render(false); window.scrollTo({ top: 0 });
    toast(on ? '🎬 Demo-Modus aktiv – erfundene Daten' : '✓ Zurück bei deinen echten Daten', 2600, 'ok');
  }

  // ---------- Cloud-Sync (Sync-Code) ----------
  const sync = { status: Sync.code ? 'idle' : 'off', msg: '', busy: false };
  let pushT = null;
  function setSync(status, msg = '') {
    sync.status = status; sync.msg = msg;
    const el = document.getElementById('syncdot'); if (el) { el.className = `syncdot ${status}`; el.parentElement.title = syncLabel(); }
    const box = document.getElementById('syncinfo'); if (box) box.innerHTML = syncInfoHtml();
  }
  function syncLabel() {
    return { off: 'Sync aus', idle: 'Sync aktiv', busy: 'Synchronisiere …', ok: 'In der Cloud gespeichert', err: `Sync-Fehler: ${sync.msg}` }[sync.status] || '';
  }
  function schedulePush() {
    if (demo || !Sync.code || !Sync.available()) return;
    clearTimeout(pushT);
    pushT = setTimeout(() => pushNow(), 1200);
  }
  async function pushNow() {
    if (demo || !Sync.code) return;
    try { setSync('busy'); await Sync.push(st, st.meta.updated); st.meta.syncedAt = Date.now(); persist(); setSync('ok'); }
    catch (e) { setSync('err', e.message); }
  }
  async function syncNow(manual = false) {
    if (demo || !Sync.code || !Sync.available() || sync.busy) return;
    sync.busy = true; setSync('busy');
    try {
      // Sparsam: automatisch höchstens alle 60 s; erst nur den Zeitstempel fragen, Daten nur laden wenn neuer
      if (!manual && st.meta.syncedAt) {
        const now = Date.now();
        if (now - (sync.lastAuto || 0) < 60000) { setSync('ok'); return; }
        sync.lastAuto = now;
        const rUp = await Sync.stand();
        const lUp = Number(st.meta.updated) || 0;
        if (rUp !== undefined && rUp) {
          if (Math.abs(rUp - lUp) < 1000) { setSync('ok'); return; }
          if (lUp > rUp) { await Sync.push(st, lUp); st.meta.syncedAt = Date.now(); persist(); setSync('ok'); return; }
        } else if (rUp === undefined && now - (sync.lastFull || 0) < 10 * 60000) { setSync('ok'); return; } // ohne toki_stand: volle Abfrage höchstens alle 10 min
        sync.lastFull = now;
      }
      const remote = await Sync.pull();
      const localUp = Number(st.meta && st.meta.updated) || 0;
      const remoteUp = remote ? Date.parse(remote.aktualisiert) || 0 : 0;
      const localHasData = Object.keys(st.entries).length > 0 || st.absences.length > 0;
      if (!remote || !remote.daten || !remote.daten.settings) {
        if (!st.meta.updated) st.meta.updated = Date.now();
        await Sync.push(st, st.meta.updated);
        st.meta.syncedAt = Date.now(); persist(); setSync('ok');
      } else if (!st.meta.syncedAt && localHasData && Math.abs(remoteUp - localUp) > 1000) {
        sync.busy = false; setSync('idle');
        sheet(`<h3>Welche Daten behalten?</h3><p class="small">In der Cloud liegen schon Daten (Stand ${new Date(remoteUp).toLocaleString('de-DE')}), und auf diesem Gerät auch (Stand ${localUp ? new Date(localUp).toLocaleString('de-DE') : 'unbekannt'}).</p>
          <div class="grid2 mt"><button class="btn soft" id="useLocal">Dieses Gerät</button><button class="btn" id="useCloud">Cloud</button></div><p class="hint">Die andere Version wird überschrieben.</p>`, (el) => {
          el.querySelector('#useCloud').addEventListener('click', () => { closeSheet(); applyRemote(remote, remoteUp); toast('✓ Daten aus der Cloud übernommen', 2600, 'ok'); });
          el.querySelector('#useLocal').addEventListener('click', async () => { closeSheet(); st.meta.updated = Date.now(); persist(); await pushNow(); toast('✓ Daten dieses Geräts übernommen', 2600, 'ok'); });
        });
        return;
      } else if (remoteUp > localUp) {
        applyRemote(remote, remoteUp);
        if (manual) toast('✓ Neueste Daten geladen', 2200, 'ok');
      } else if (localUp > remoteUp) {
        await Sync.push(st, localUp); st.meta.syncedAt = Date.now(); persist(); setSync('ok');
        if (manual) toast('✓ In die Cloud gespeichert', 2200, 'ok');
      } else { st.meta.syncedAt = Date.now(); persist(); setSync('ok'); if (manual) toast('✓ Alles aktuell', 2000, 'ok'); }
    } catch (e) { setSync('err', e.message); if (manual) toast(`⚠ ${e.message}`, 4500); }
    finally { sync.busy = false; }
  }
  async function connectCode(c, created) {
    if (!Sync.available()) { toast('Sync geht nur unter sirchi88.github.io/Toki', 3500); return; }
    try {
      if (!created) {
        setSync('busy');
        const remote = await Sync.pull(c);
        if (!remote) { setSync('off'); toast('⚠ Zu diesem Code gibt es keine Daten – bitte Code prüfen', 4500); return; }
      }
      Sync.set(c); st.meta.syncedAt = 0; persist();
      if (created) { if (!st.meta.updated) st.meta.updated = Date.now(); await Sync.push(st, st.meta.updated); st.meta.syncedAt = Date.now(); persist(); setSync('ok'); ui.showCode = true; ui.showQR = true; toast('✓ Sync ist an – QR-Code mit dem anderen Gerät abscannen', 3500, 'ok'); }
      else { await syncNow(false); toast('✓ Verbunden', 2500, 'ok'); }
    } catch (e) { if (created) Sync.set(''); setSync(Sync.code ? 'err' : 'off', e.message); toast(`⚠ ${e.message}`, 6000); }
    render();
  }
  function applyRemote(remote, remoteUp) {
    const keepPref = st.pref;
    st = norm(remote.daten);
    st.pref = { ...keepPref, ...(remote.daten.pref || {}) };
    st.meta = { ...(st.meta || {}), updated: remoteUp, syncedAt: Date.now() };
    persist(); loadDate(ui.date); setSync('ok'); render();
  }
  function syncInfoHtml() {
    if (!Sync.available()) return '<div class="notice warn"><div>Der Sync funktioniert nur, wenn Toki unter seiner eigenen Adresse läuft: <b>sirchi88.github.io/Toki</b> – nicht in der Claude-Vorschau.</div></div>';
    if (!Sync.code) return `<p class="small">Mit einem <b>persönlichen Sync-Code</b> hast du am Handy und am Laptop dieselben Daten – ohne Anmeldung, ohne Passwort, ohne E-Mail.</p>
      <div class="steps"><div><span class="sn">1</span><div class="grow">Auf dem <b>ersten Gerät</b> (dort, wo deine Daten schon sind):<button class="btn mt-s" data-act="syncCreate">Sync-Code erstellen</button></div></div>
      <div><span class="sn">2</span><div class="grow">Auf dem <b>anderen Gerät</b> den Code eingeben oder den Sync-Link öffnen:<div class="grid2 mt-s"><input class="field" id="syncCode" placeholder="TOKI-XXXX-…" autocapitalize="characters" autocomplete="off" spellcheck="false"><button class="btn soft" data-act="syncJoin">Verbinden</button></div></div></div></div>`;
    const last = st.meta && st.meta.syncedAt ? new Date(st.meta.syncedAt).toLocaleString('de-DE', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '–';
    const shown = ui.showCode ? Sync.pretty(Sync.code) : Sync.pretty(Sync.code).replace(/(TOKI-\w{4})-.*/, '$1-••••-••••-••••');
    return `<div class="between"><div><b>☁ Sync aktiv</b><div class="xs muted">${esc(syncLabel())} · zuletzt ${last}</div></div><span class="syncdot ${sync.status}"></span></div>
      <div class="codebox mt"><span class="num">${shown}</span><button class="btn sm soft" data-act="syncShow">${ui.showCode ? 'Verbergen' : 'Anzeigen'}</button></div>
      <div class="qrbox ${ui.showQR ? 'on' : ''}">${ui.showQR ? `<div class="qr">${QR.svg(Sync.link(), { px: 200 })}</div><p class="small" style="margin:8px 0 0"><b>Mit dem anderen Handy abscannen</b> (Kamera-App) – der Link verbindet Toki sofort.</p>` : ''}<button class="btn ${ui.showQR ? 'ghost' : ''} sm" style="width:100%;margin-top:8px" data-act="syncQR">${ui.showQR ? 'QR-Code ausblenden' : '▦ QR-Code zum Abscannen'}</button></div>
      <div class="grid2 mt-s"><button class="btn soft sm" style="width:100%" data-act="syncCopy">Code kopieren</button><button class="btn soft sm" style="width:100%" data-act="syncMail">Sync-Link per Mail</button></div>
      <p class="hint">Auf dem anderen Gerät: Code bei „Verbinden“ eingeben oder den Link aus der Mail öffnen. <b>Code nicht weitergeben</b> – wer ihn kennt, sieht deine Daten.</p>
      <div class="grid2 mt"><button class="btn soft" data-act="syncNow">Jetzt synchronisieren</button><button class="btn ghost" data-act="syncOff">Sync ausschalten</button></div>`;
  }
  let today = C.todayIso();
  let curY = Number(today.slice(0, 4));
  const ui = {
    tab: 'feierabend', date: today, start: st.pref.start || '07:00', end: '', bz: st.pref.bz !== false, mi: st.pref.mi !== false, half: false,
    view: 'woche', kmonth: C.ym(today), cal: C.ym(today), sel: null, vyear: curY,
    nmonth: C.ym(today), year: curY, open: {}, setYear: curY, nmode: 'ist',
  };

  // ---------- Format ----------
  const nf = (n, d = 2) => (Number(n) || 0).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const H = (n, d = 2) => `${nf(n, d)} h`;
  const sH = (n) => `${n > 0.0001 ? '+' : n < -0.0001 ? '−' : '±'}${nf(Math.abs(n))} h`;
  const D1 = (n) => nf(n, Number.isInteger(Math.round(Number(n) * 1000) / 1000) ? 0 : 1);
  const EUR = (n) => (S().lohn.zeigen ? `${nf(n)} €` : '•••,•• €');
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
  const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  const dShort = (d) => `${d.slice(8, 10)}.${d.slice(5, 7)}.`;
  const dLong = (d) => `${WD[C.dow(d)]}. ${dShort(d)}${d.slice(0, 4)}`;
  const monthName = (m) => `${MON[Number(m.slice(5, 7)) - 1]} ${m.slice(0, 4)}`;
  const shiftMonth = (m, n) => { let [y, mo] = m.split('-').map(Number); mo += n; while (mo > 12) { mo -= 12; y++; } while (mo < 1) { mo += 12; y--; } return `${y}-${String(mo).padStart(2, '0')}`; };
  const uid = () => (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2));
  const num = (v) => {
    let t = String(v ?? '').trim().replace(/\s|€/g, '');
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(t)) t = t.replace(/\./g, '');
    const n = parseFloat(t.replace(',', '.'));
    return Number.isFinite(n) ? n : 0;
  };
  const deNum = (v) => (v === '' || v === null || v === undefined ? '' : String(v).replace('.', ','));
  const minToClock = (m) => C.fmtClock(m);

  const I = {
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 17l5-5 4 4 8-8"/><path d="M14 8h6v6"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 15h3"/></svg>',
    euro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6.5A7 7 0 1 0 18 17.5"/><path d="M4 10h10M4 14h10"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeoff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4M6.1 6.1C3.5 7.9 2 12 2 12s3.5 7 10 7c1.6 0 3-.4 4.3-1"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M15 6l-6 6 6 6"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
    chev: '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 9l6 6 6-6"/></svg>',
  };
  const TABS = [['feierabend', 'Feierabend', I.clock], ['mehrarbeit', 'Mehrarbeit', I.plus], ['urlaub', 'Urlaub', I.cal], ['netto', 'Gehalt', I.euro], ['einstellungen', 'Einstellungen', I.gear]];
  const NAV = TABS.slice(0, 4);
  const info = (k) => `<button class="ibtn" data-act="info" data-k="${k}" aria-label="Info">i</button>`;
  const INFO = {
    kv: ['KV-Zusatzbeitrag', `<p><b>Was bedeutet das?</b> Deine Krankenversicherung kostet 14,6 % vom Brutto (Hälfte zahlst du, Hälfte die Firma) <b>plus</b> einen Zusatzbeitrag, den jede Kasse selbst festlegt. Auch der wird halbiert.</p><p><b>Was auswählen?</b> Einfach deine Krankenkasse aus der Liste – der Zusatzbeitrag 2026 ist hinterlegt (z. B. TK 2,69 %, AOK Bayern 2,69 %). Fehlt deine Kasse oder hat sie den Beitrag geändert, wähle „Andere“ und trag den Wert selbst ein.</p><p>Jede gesetzliche Krankenkasse verlangt zusätzlich zum allgemeinen Satz von 14,6 % einen eigenen <b>Zusatzbeitrag</b>. 2026 liegt er im Schnitt bei 2,9 %.</p>
      <p><b>So findest du ihn:</b></p><ul><li><b>Lohnabrechnung:</b> Steht bei der Krankenversicherung ein Gesamtsatz (z. B. 17,29 %), ist der Zusatzbeitrag dieser Satz minus 14,6 (hier: 2,69 %). Steht dort dein Arbeitnehmeranteil (z. B. 8,65 %), rechne: Anteil × 2 − 14,6.</li><li><b>Webseite deiner Krankenkasse:</b> Suche nach „Beitragssatz“ oder „Zusatzbeitrag 2026“.</li><li><b>Mitgliedschreiben:</b> Die Kasse informiert dich bei jeder Änderung per Brief.</li></ul><p class="small muted">Eintragen bitte den vollen Satz (z. B. 2,69), die App rechnet die Hälfte für dich.</p>`],
    stkl: ['Welche Steuerklasse habe ich?', `<ul><li><b>I</b> – ledig, geschieden oder dauernd getrennt lebend.</li><li><b>II</b> – alleinerziehend mit mindestens einem Kind im Haushalt (Entlastungsbetrag).</li><li><b>III</b> – verheiratet, du verdienst deutlich mehr als dein Partner (der hat dann V).</li><li><b>IV</b> – verheiratet, beide verdienen ähnlich viel (auch IV mit Faktor möglich).</li><li><b>V</b> – verheiratet, Partner von jemandem in III.</li><li><b>VI</b> – für einen Zweit- oder Nebenjob.</li></ul><p class="small muted">Deine Steuerklasse steht oben auf jeder Lohnabrechnung (meist als „StKl“) und in deinem ELStAM-Ausdruck vom Finanzamt.</p>`],
    zk: ['Zeitkonto-Stand', '<p>Trag einmal den Stand von deiner Abrechnung oder dem Zeiterfassungs-Terminal ein. Ab dem Tag danach rechnet Toki jede gespeicherte Arbeitszeit und jeden Zeitkonto-Urlaub selbst dazu. Den Stand musst du nur ändern, wenn du ihn mit der Firma abgleichen willst.</p>'],
    alter: ['Warum das Alter?', '<p>Wer <b>kinderlos und mindestens 23</b> ist, zahlt in der Pflegeversicherung 0,6 % mehr. Dafür braucht der Rechner dein Geburtsjahr. Leer lassen = über 23.</p>'],
    urlaubsjahr: ['Urlaub pro Jahr', '<p>Für jedes Jahr kannst du Anspruch und T-Zug-Tage festlegen. Für das <b>aktuelle Jahr</b> trägst du am besten deinen <b>Stand heute</b> ein (z. B. 11 Tage frei, inkl. Rest aus dem Vorjahr). Alles, was du danach im Urlaubskalender planst, wird davon abgezogen.</p><p>Was am Jahresende übrig bleibt, nimmt Toki automatisch ins nächste Jahr mit – nutzbar <b>bis 31. März</b>, danach verfällt es.</p>'],
  };

  // ---------- Berechnung ----------
  let calc, vac;
  const recompute = () => { if (C.mavRollover(st, today)) save(); calc = C.compute(st, today); vac = C.vacation(st, today); };
  const opt = () => C.holOpt(S());
  const absAt = (d) => { const a = calc.absMap.get(d); return a && !a.fromEntry ? a : null; };

  // ---------- Toast, Dialog ----------
  /** Hinweis einmal je Kurzarbeits-Block: Mehrarbeit wird bis 3 Monate danach nur mit Zuschlägen ausgezahlt */
  function kurzHinweis(days, kmVor) {
    const neu = [...new Set(days.map((d) => d.slice(0, 7)))].filter((m) => !kmVor.has(m)).sort();
    const shown = (st.meta.kurzHinweis ||= []);
    // neuer Block = Monat, dessen Vormonat noch keine Kurzarbeit hatte und der noch nicht angekündigt wurde
    const block = neu.filter((m) => !shown.includes(m) && !kmVor.has(C.prevMonth(m)) && !neu.includes(C.prevMonth(m)));
    if (!block.length) return;
    shown.push(...neu); save();
    const last = [...new Set([...kmVor, ...neu])].sort().filter((m) => m >= block[0]).reduce((a, m) => (m === shiftMonth(a, 1) ? m : a), block[0]);
    const voll = shiftMonth(last, 3);
    setTimeout(() => sheet(`<h3>📉 Kurzarbeit eingetragen</h3>
      <p>Gut zu wissen: Nach Kurzarbeit wird genehmigte Mehrarbeit erst nach <b>3 Monaten</b> wieder voll ausgezahlt.</p>
      <p class="small">Bis dahin bekommst du nur die <b>Zuschläge</b> (25 % / 50 %). Die Grundstunden gehen aufs Konto <b>Mehrarbeit zur Verrechnung</b>. Toki stellt das automatisch um – voll gerechnet wird wieder ab <b>${monthName(voll)}</b>.</p>
      <button class="btn mt" data-act="close">Alles klar</button>`), 350);
  }
  function toast(msg, ms = 2200, cls = '') {
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    const t = document.createElement('div'); t.className = `toast ${cls}`; t.textContent = msg; document.body.appendChild(t);
    setTimeout(() => t.remove(), ms);
  }
  let pillT;
  function savedPill() {
    let p = document.getElementById('pill');
    if (!p) { p = document.createElement('div'); p.id = 'pill'; p.className = 'pill'; document.body.appendChild(p); }
    p.textContent = '✓ Gespeichert'; p.classList.add('on');
    clearTimeout(pillT); pillT = setTimeout(() => p.classList.remove('on'), 1400);
  }
  let sheetOnClose = null;
  function sheet(html, onMount) {
    const old = document.getElementById('scrim'); if (old) old.remove();
    const s = document.createElement('div'); s.className = 'scrim'; s.id = 'scrim';
    s.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><button class="sheetx" data-act="close" aria-label="Schließen" title="Schließen">✕</button>${html}</div>`;
    s.addEventListener('click', (e) => { if (e.target === s) closeSheet(); });
    document.body.appendChild(s);
    onMount && onMount(s.firstElementChild);
  }
  function closeSheet() {
    const s = document.getElementById('scrim'); if (s) s.remove(); if (sheetOnClose) { const f = sheetOnClose; sheetOnClose = null; f(); }
    // Mehrfach-Upload: nächstes Dokument, sobald das Fenster zu ist
    if (docQueue.length) setTimeout(() => { if (!document.getElementById('scrim') && docQueue.length) docImport(docQueue.shift()); }, 250);
  }
  const docQueue = [];
  function confirmBox(title, text, okLabel, onOk, danger = true) {
    sheet(`<h3>${esc(title)}</h3><p class="muted">${text}</p><div class="grid2 mt"><button class="btn ghost" data-act="close">Abbrechen</button><button class="btn ${danger ? 'danger' : ''}" id="okb">${esc(okLabel)}</button></div>`,
      (el) => el.querySelector('#okb').addEventListener('click', () => { closeSheet(); onOk(); }));
  }

  // ---------- PDF-Ablage nur auf diesem Gerät (IndexedDB, kein Sync) ----------
  const Ablage = (() => {
    let dbp = null; const keys = new Set();
    const db = () => (dbp ||= new Promise((res, rej) => { try { const r = indexedDB.open('toki-dokumente', 1); r.onupgradeneeded = () => r.result.createObjectStore('pdf'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); } catch (e) { rej(e); } }));
    const tx = (mode, fn) => db().then((d) => new Promise((res, rej) => { const t = d.transaction('pdf', mode); const out = fn(t.objectStore('pdf')); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); }));
    return {
      keys,
      init: () => tx('readonly', (o) => o.getAllKeys()).then((k) => { (k || []).forEach((x) => keys.add(x)); }).catch(() => {}),
      has: (art, m) => keys.has(`${demo ? 'demo-' : ''}${art}-${m}`),
      put: (art, m, buf) => tx('readwrite', (o) => o.put(new Blob([buf], { type: 'application/pdf' }), `${demo ? 'demo-' : ''}${art}-${m}`)).then(() => keys.add(`${demo ? 'demo-' : ''}${art}-${m}`)).catch(() => toast('⚠ PDF konnte auf diesem Gerät nicht gespeichert werden', 3000)),
      get: (art, m) => tx('readonly', (o) => o.get(`${demo ? 'demo-' : ''}${art}-${m}`)),
      del: (art, m) => tx('readwrite', (o) => o.delete(`${demo ? 'demo-' : ''}${art}-${m}`)).then(() => keys.delete(`${demo ? 'demo-' : ''}${art}-${m}`)).catch(() => {}),
      clear: () => tx('readwrite', (o) => o.clear()).then(() => keys.clear()).catch(() => {}),
      count: () => keys.size,
    };
  })();
  function zeigePdf(art, m) {
    Ablage.get(art, m).then((blob) => {
      if (!blob) { toast('PDF nicht mehr vorhanden', 2000); return; }
      const url = URL.createObjectURL(blob);
      sheet(`<h3>${art === 'lohn' ? 'Entgeltabrechnung' : 'Zeitnachweis'} ${monthName(m)}</h3>
        <iframe class="pdfview" src="${url}" title="PDF"></iframe>
        <div class="grid2 mt"><a class="btn ghost" href="${url}" target="_blank" rel="noopener">Öffnen / Teilen</a><button class="btn danger" id="pdfDel">Löschen</button></div>`, (el) => {
        el.querySelector('#pdfDel').addEventListener('click', () => confirmBox('PDF löschen?', 'Das gespeicherte PDF wird von diesem Gerät gelöscht. Die eingelesenen Werte bleiben.', 'Löschen', () => { Ablage.del(art, m).then(render); }));
      });
      sheetOnClose = () => setTimeout(() => URL.revokeObjectURL(url), 1000);
    }).catch(() => toast('⚠ PDF konnte nicht geladen werden', 2500));
  }


  // ---------- Erste Schritte: geführte Einrichtung aller wichtigen Einstellungen ----------
  const ERSTE = () => {
    const s = S(), y = Number(today.slice(0, 4)), m = C.ym(today), jc = () => ((s.urlaub.jahre ||= {})[y] ||= {});
    const wn = (s.lohn.sonder || []).find((x) => /weihnacht/i.test(x.name || ''));
    return [
      { e: '👋', t: 'Willkommen bei Toki!', x: 'In ca. 2 Minuten ist Toki startklar. Ich frag dich kurz das Wichtigste ab – jeden Schritt kannst du überspringen und später in den Einstellungen nachholen.', lock: 'Keine Sorge, alles bleibt nur auf deinem Handy.', f: [] },
      { e: '💶', t: 'Dein Grundgehalt', x: 'Brutto pro Monat <b>inklusive fester Zulagen</b> – steht oben auf deiner Abrechnung. Daraus rechnet Toki deinen Stundenlohn, die Mehrarbeit, das Urlaubsgeld und dein Netto.', lock: 'Ohne die Zahl bleibt der Gehaltsrechner leider stumm. 🙊', f: [{ l: 'Grundgehalt brutto (€/Monat)', k: 'num', ph: 'z. B. 3.600', get: () => s.lohn.grundlohn, set: (v) => (s.lohn.grundlohn = v) }] },
      { e: '⏱', t: 'Arbeitszeit', x: 'Deine Wochenstunden bestimmen das Tagessoll – alles darüber ist Mehrarbeit. Brotzeit und Mittag zieht Toki automatisch von der Anwesenheit ab.', f: [
        { l: 'Wochenstunden', k: 'num', ph: '35', get: () => s.arbeit.wochenstunden, set: (v) => (s.arbeit.wochenstunden = v) },
        { l: 'Brotzeit (min)', k: 'num', ph: '15', get: () => s.arbeit.brotzeit, set: (v) => (s.arbeit.brotzeit = v) },
        { l: 'Mittag (min)', k: 'num', ph: '30', get: () => s.arbeit.mittag, set: (v) => (s.arbeit.mittag = v) }] },
      { e: '🗺', t: 'Bundesland', x: 'Wegen der <b>Feiertage</b> (die zählen nicht als Arbeitstag) und dem Kirchensteuer-Satz.', lock: 'Bayern hat die meisten Feiertage – nur so als Fun Fact. 😉', f: [{ l: 'Bundesland', k: 'sel', opts: Object.entries(C.LAENDER), get: () => s.arbeit.land, set: (v) => (s.arbeit.land = v) }] },
      { e: '🧾', t: 'Steuer', x: 'Steuerklasse, Kinderfreibetrag und Kirchensteuer stehen auf deiner Abrechnung. Damit wird dein <b>Netto</b> fast auf den Euro genau. Ab Kinderfreibetrag 0,5 gibt’s bei Kurzarbeit 67 % statt 60 %.', f: [
        { l: 'Steuerklasse', k: 'sel', opts: [1, 2, 3, 4, 5, 6].map((k) => [k, ['I', 'II', 'III', 'IV', 'V', 'VI'][k - 1]]), num: true, get: () => s.steuer.klasse, set: (v) => (s.steuer.klasse = v) },
        { l: 'Kinderfreibetrag', k: 'num', ph: '0', get: () => s.steuer.kinderFB, set: (v) => (s.steuer.kinderFB = v) },
        { l: 'Kirchensteuer', k: 'bool', get: () => s.steuer.kirche, set: (v) => (s.steuer.kirche = v) }] },
      { e: '🏥', t: 'Krankenkasse', x: 'Jede Kasse hat einen eigenen <b>Zusatzbeitrag</b> – der macht im Netto schnell 10–20 € aus.', f: [{ l: 'Krankenkasse', k: 'sel', opts: [['', '– wählen –'], ...C.KASSEN.map(([n]) => [n, n])], get: () => s.steuer.kasse, set: (v) => { s.steuer.kasse = v; const k = C.KASSEN.find((x) => x[0] === v); if (k) s.steuer.kvZusatz = k[1]; s.steuer.geprueft = true; } }] },
      { e: '📈', t: 'Mehrarbeit (MEA-Kontingent)', x: `Wie viele Stunden Mehrarbeit sind dir für <b>${monthName(m)}</b> genehmigt? Bis zu dieser Grenze wird ausbezahlt (mit 25 %/50 % Zuschlag), alles darüber wandert ins Zeitkonto.`, lock: 'Jeden Monat neu – du findest es im Reiter Mehrarbeit.', f: [{ l: `Genehmigte Stunden ${monthName(m)}`, k: 'num', ph: 'z. B. 20', get: () => st.kontingent[m], set: (v) => (st.kontingent[m] = v) }] },
      { e: '⏳', t: 'Zeitkonto & FZA', x: 'Dein aktueller Stand von heute (z. B. vom letzten Zeitnachweis). Toki rechnet ab hier weiter – Plus und Minus jeden Tag automatisch.', f: [
        { l: 'Zeitkonto (h, Minus mit −)', k: 'num', ph: 'z. B. 12,5', get: () => s.zk.stand, set: (v) => { s.zk.stand = v; s.zk.datum = today; s.zk.setAt = Date.now(); } },
        { l: 'FZA-Konto (h)', k: 'num', ph: 'z. B. 8', get: () => s.urlaub.fzaStand, set: (v) => { s.urlaub.fzaStand = v; s.urlaub.fzaDatum = today; } }] },
      { e: '🌴', t: 'Urlaub', x: `Dein Jahresanspruch und was <b>${y}</b> noch frei ist. Tarifurlaub gilt bis 31.03. des Folgejahres, T-Zug nur im Kalenderjahr. Daraus kommen Resturlaub, Urlaubsgeld und die Krake 🐙 (Insider).`, f: [
        { l: 'Tarifurlaub pro Jahr (Tage)', k: 'num', ph: '30', get: () => s.urlaub.tarifTage, set: (v) => (s.urlaub.tarifTage = v) },
        { l: 'T-Zug pro Jahr (Tage)', k: 'num', ph: '8', get: () => s.urlaub.tzugTage, set: (v) => (s.urlaub.tzugTage = v) },
        { l: `Tarifurlaub ${y} noch frei`, k: 'num', ph: 'leer = ausrechnen', get: () => jc().rest, set: (v) => { jc().rest = v; jc().restDatum = today; } },
        { l: `T-Zug ${y} noch frei`, k: 'num', ph: 'leer = ausrechnen', get: () => jc().tzugRest, set: (v) => { jc().tzugRest = v; jc().restDatum ||= today; } }] },
      { e: '🎄', t: 'Sonderzahlungen – z. B. Weihnachtsgeld', x: 'Beispiel Weihnachtsgeld: kommt einmal im Jahr, meist im <b>November</b>, oft als Faktor vom Monatsentgelt (z. B. <b>0,55</b> = 55 %). Toki rechnet es im richtigen Monat ins Gehalt – inklusive der höheren Steuer auf Einmalzahlungen. Weitere Sonderzahlungen (Prämie, Ergebnisbeteiligung …) legst du später in den Einstellungen an.', lock: 'Spoiler: Vom Weihnachtsgeld bleibt weniger übrig, als man denkt. 🎅', f: [
        { l: 'Weihnachtsgeld als', k: 'sel', opts: [['faktor', 'Faktor (z. B. 0,55)'], ['betrag', 'Betrag in € (brutto)']], get: () => (wn && Number(wn.wert) ? wn.modus : 'faktor'), set: (v) => (wnGet().modus = v) },
        { l: 'Wert', k: 'num', ph: 'z. B. 0,55 oder 2.000', get: () => (wn ? wn.wert || '' : ''), set: (v) => (wnGet().wert = v) },
        { l: 'Monat', k: 'sel', opts: MON.map((mm, j) => [j + 1, mm]), num: true, get: () => (wn ? wn.monat : 11), set: (v) => (wnGet().monat = v) }] },
      { e: '🗓', t: 'Samstage', x: 'Samstagsstunden, die ins Zeitkonto laufen, zählen bei vielen Tarifen <b>×1,25</b>. Falls das bei dir nicht so ist: ausschalten.', f: [{ l: 'Samstag-Bonus 25 % fürs Zeitkonto', k: 'bool', get: () => s.zk.samstagBonus, set: (v) => (s.zk.samstagBonus = v) }] },
      { e: '🎉', t: 'Fertig!', x: 'Toki ist startklar und rechnet jetzt mit vollem Potenzial. Trag ab sofort einfach Kommen & Gehen ein – den Rest erledige ich.', lock: 'Tipp: Zeitnachweis-PDFs kannst du im Gehalt unter „Dokumente“ hochladen – dann füllt sich alles von selbst.', f: [], last: true },
    ];
    function wnGet() { let x = (s.lohn.sonder || []).find((z) => /weihnacht/i.test(z.name || '')); if (!x) { x = { id: uid(), name: 'Weihnachtsgeld', art: 'einmalig', monat: 11, modus: 'faktor', wert: 0, gruppe: 'grund' }; s.lohn.sonder.push(x); } return x; }
  };
  function ersteSchritte(i = 0) {
    const steps = ERSTE(), st0 = steps[i];
    const fld = (f, j) => {
      const v = f.get();
      if (f.k === 'bool') return `<label class="switch"><span>${f.l}</span><input type="checkbox" data-w="${j}" ${v ? 'checked' : ''}></label>`;
      if (f.k === 'sel') return `<div><label class="label">${f.l}</label><select class="field" data-w="${j}">${f.opts.map(([a, b]) => `<option value="${esc(String(a))}" ${String(v) === String(a) ? 'selected' : ''}>${esc(String(b))}</option>`).join('')}</select></div>`;
      return `<div><label class="label">${f.l}</label><input class="field" data-w="${j}" inputmode="decimal" placeholder="${esc(f.ph || '')}" value="${v === undefined || v === null || v === '' || (v === 0 && f.ph && !/^0$/.test(f.ph)) ? '' : esc(deNum(v))}"></div>`;
    };
    sheet(`<div class="wiz">
      <div class="wiz-prog"><i style="width:${Math.round(((i + 1) / steps.length) * 100)}%"></i></div>
      <p class="xs muted" style="margin:8px 0 0">Erste Schritte · ${i + 1} / ${steps.length}</p>
      <div class="wiz-e">${st0.e}</div>
      <h3 style="margin:4px 0 6px">${st0.t}</h3>
      <p class="small" style="margin:0 0 8px">${st0.x}</p>
      ${st0.lock ? `<p class="xs muted" style="margin:0 0 10px">${st0.lock}</p>` : ''}
      <div class="wiz-f">${st0.f.map(fld).join('')}</div>
      <div class="wiz-nav mt">${i > 0 && !st0.last ? '<button class="btn ghost" id="wzBack">← Zurück</button>' : '<span></span>'}
        ${st0.f.length ? '<button class="btn ghost" id="wzSkip">Überspringen</button>' : ''}
        <button class="btn" id="wzNext">${st0.last ? 'Los geht’s 🚀' : i === 0 ? 'Starten' : 'Weiter'}</button></div>
    </div>`, (el) => {
      const go = (k) => { closeSheet(); render(); if (k < steps.length) setTimeout(() => ersteSchritte(k), 80); };
      el.querySelector('#wzNext').addEventListener('click', () => {
        st0.f.forEach((f, j) => {
          const inp = el.querySelector(`[data-w="${j}"]`); if (!inp) return;
          if (f.k === 'bool') f.set(inp.checked);
          else if (f.k === 'sel') { if (inp.value !== '' || f.opts.some(([a]) => a === '')) f.set(f.num ? Number(inp.value) : inp.value); }
          else if (inp.value.trim() !== '') f.set(num(inp.value));
        });
        if (st0.f.length) save();
        if (st0.last) { st.meta.ersteFertig = 1; save(); closeSheet(); render(); toast('🎉 Toki ist eingerichtet', 2400, 'ok'); return; }
        go(i + 1);
      });
      const sk = el.querySelector('#wzSkip'); if (sk) sk.addEventListener('click', () => go(i + 1));
      const bk = el.querySelector('#wzBack'); if (bk) bk.addEventListener('click', () => go(i - 1));
    });
  }
  /** Zum Home-Bildschirm hinzufügen (iOS / Android) – bebildert, auch direkt per Link teilbar (…/Toki/#installieren) */
  const INSTALL_URL = 'https://sirchi88.github.io/Toki/#installieren';
  const ICON = (x, y, sz) => `<g transform="translate(${x} ${y})"><rect width="${sz}" height="${sz}" rx="${sz * 0.22}" fill="#2fae78"/><rect y="${sz / 2}" width="${sz}" height="${sz / 2}" rx="${sz * 0.22}" fill="#1d7650"/><rect y="${sz * 0.4}" width="${sz}" height="${sz * 0.2}" fill="#1d7650" opacity=".5"/><path d="M${sz * 0.22} ${sz * 0.2}H${sz * 0.78}V${sz * 0.36}H${sz * 0.58}V${sz * 0.8}H${sz * 0.42}V${sz * 0.36}H${sz * 0.22}Z" fill="#1d2025"/></g>`;
  const RING = (x, y, w, h, r = 10) => `<rect class="gd-hl" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="none" stroke="#ff3b6b" stroke-width="3"/>`;
  const FINGER = (x, y) => `<g class="gd-tap" transform="translate(${x} ${y})"><circle r="11" fill="#ff3b6b" opacity=".25"/><circle r="6" fill="#ff3b6b"/></g>`;
  const PHONE = (inner) => `<svg viewBox="0 0 180 300" class="gd-ph" aria-hidden="true"><rect x="2" y="2" width="176" height="296" rx="26" fill="#0d0e11" stroke="#3a3d45" stroke-width="2"/><rect x="10" y="10" width="160" height="280" rx="19" fill="#f4f5f7"/><rect x="66" y="14" width="48" height="10" rx="5" fill="#0d0e11"/>${inner}</svg>`;
  const APPSCREEN = `<rect x="10" y="30" width="160" height="200" fill="#17181c"/>${ICON(20, 44, 18)}<text x="44" y="58" fill="#e9e9ea" font-size="11" font-weight="700" letter-spacing="2">TOKI</text>${[0, 1, 2].map((i) => `<rect x="${20 + i * 48}" y="74" width="44" height="26" rx="6" fill="#26282e"/>`).join('')}<rect x="20" y="108" width="140" height="70" rx="10" fill="#26282e"/><rect x="20" y="186" width="140" height="34" rx="10" fill="#2fae78" opacity=".85"/>`;
  const G = {
    ios: [
      ['Öffne Toki in <b>Safari</b>', 'Das blaue Kompass-Symbol. Oben bzw. unten steht die Adresse <b>sirchi88.github.io/Toki</b>.', PHONE(`${APPSCREEN}<rect x="10" y="230" width="160" height="60" fill="#e9eaee"/><rect x="24" y="238" width="132" height="18" rx="9" fill="#fff"/><text x="90" y="251" text-anchor="middle" font-size="8.5" fill="#333">sirchi88.github.io/Toki</text>${RING(21, 235, 138, 24, 12)}<g fill="#2f7cf6"><path d="M40 270l-5 5 5 5" stroke="#2f7cf6" stroke-width="2" fill="none"/><path d="M60 270l5 5-5 5" stroke="#9aa" stroke-width="2" fill="none"/></g><g transform="translate(90 266)" stroke="#2f7cf6" stroke-width="2" fill="none"><path d="M-5 4v5h10v-5"/><path d="M0 -4v9M-3.5 -1L0 -4.5 3.5 -1"/></g><rect x="114" y="266" width="10" height="12" rx="2" fill="none" stroke="#2f7cf6" stroke-width="2"/><circle cx="145" cy="272" r="1.6" fill="#2f7cf6"/><circle cx="150" cy="272" r="1.6" fill="#2f7cf6"/><circle cx="140" cy="272" r="1.6" fill="#2f7cf6"/>`)],
      ['Tippe auf <b>Teilen</b>', 'Das Viereck mit dem Pfeil nach oben, unten in der Mitte. <br><small>Kein Teilen-Symbol zu sehen? Erst auf <b>···</b> unten rechts tippen, dann auf <b>Teilen</b>.</small>', PHONE(`${APPSCREEN}<rect x="10" y="230" width="160" height="60" fill="#e9eaee"/><rect x="24" y="238" width="132" height="18" rx="9" fill="#fff"/><text x="90" y="251" text-anchor="middle" font-size="8.5" fill="#333">sirchi88.github.io/Toki</text><g transform="translate(90 271)" stroke="#2f7cf6" stroke-width="2.2" fill="none"><path d="M-6 3v7h12v-7"/><path d="M0 -6v11M-4 -2L0 -6 4 -2"/></g>${RING(74, 258, 32, 28, 9)}${FINGER(100, 280)}<circle cx="145" cy="272" r="1.6" fill="#2f7cf6"/><circle cx="150" cy="272" r="1.6" fill="#2f7cf6"/><circle cx="140" cy="272" r="1.6" fill="#2f7cf6"/>`)],
      ['Wähle <b>„Zum Home-Bildschirm“</b>', 'Im Menü etwas nach unten wischen, bis du den Eintrag mit dem <b>⊞ Plus-Symbol</b> siehst.', PHONE(`<rect x="10" y="30" width="160" height="70" fill="#17181c" opacity=".5"/><rect x="10" y="90" width="160" height="200" rx="16" fill="#fff"/>${ICON(22, 102, 22)}<text x="52" y="112" font-size="9" font-weight="700" fill="#111">Toki</text><text x="52" y="123" font-size="7.5" fill="#888">sirchi88.github.io</text>${['Kopieren', 'Zur Leseliste', 'Lesezeichen hinzufügen', 'Zum Home-Bildschirm', 'Auf Seite suchen'].map((t, i) => `<rect x="20" y="${138 + i * 28}" width="140" height="24" rx="7" fill="${i === 3 ? '#fff' : '#f1f2f4'}"/><text x="28" y="${154 + i * 28}" font-size="8.5" fill="#111" font-weight="${i === 3 ? 700 : 400}">${t}</text>${i === 3 ? '<rect x="142" y="226" width="10" height="10" rx="2" fill="none" stroke="#111" stroke-width="1.3"/><path d="M147 228v6M144 231h6" stroke="#111" stroke-width="1.3"/>' : ''}`).join('')}${RING(17, 219, 146, 30, 9)}${FINGER(130, 236)}`)],
      ['Oben rechts auf <b>„Hinzufügen“</b>', 'Den Namen „Toki“ kannst du so lassen.', PHONE(`<rect x="10" y="30" width="160" height="260" fill="#f4f5f7"/><text x="22" y="48" font-size="8.5" fill="#2f7cf6">Abbrechen</text><text x="90" y="48" text-anchor="middle" font-size="9" font-weight="700" fill="#111">Zum Home-Bildschirm</text><text x="158" y="48" text-anchor="end" font-size="9" font-weight="700" fill="#2f7cf6">Hinzufügen</text>${RING(116, 36, 48, 18, 8)}${FINGER(150, 52)}<rect x="20" y="66" width="140" height="56" rx="10" fill="#fff"/>${ICON(28, 74, 38)}<text x="76" y="92" font-size="10" fill="#111">Toki</text><line x1="76" y1="97" x2="150" y2="97" stroke="#ddd"/><text x="76" y="110" font-size="7" fill="#999">sirchi88.github.io/Toki</text>`)],
      ['Fertig! 🎉', 'Toki liegt jetzt auf deinem Home-Bildschirm und startet wie eine App – im Vollbild, ohne Adressleiste.', PHONE(`<rect x="10" y="10" width="160" height="280" rx="19" fill="url(#gdBg)"/><defs><linearGradient id="gdBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5b7cfa"/><stop offset="1" stop-color="#c86dd7"/></linearGradient></defs>${Array.from({ length: 12 }, (_, i) => (i === 6 ? ICON(26 + (i % 4) * 34, 40 + Math.floor(i / 4) * 44, 26) : `<rect x="${26 + (i % 4) * 34}" y="${40 + Math.floor(i / 4) * 44}" width="26" height="26" rx="6" fill="#fff" opacity=".35"/>`)).join('')}<text x="${26 + 2 * 34 + 13}" y="${40 + 44 + 36}" text-anchor="middle" font-size="7" fill="#fff">Toki</text>${RING(90, 80, 34, 44, 9)}`)],
    ],
    android: [
      ['Öffne Toki in <b>Chrome</b>', 'Die Adresse lautet <b>sirchi88.github.io/Toki</b>.', PHONE(`<rect x="10" y="30" width="160" height="26" fill="#fff"/><rect x="18" y="35" width="128" height="16" rx="8" fill="#eef0f3"/><text x="82" y="46" text-anchor="middle" font-size="8" fill="#333">sirchi88.github.io/Toki</text>${RING(15, 32, 134, 22, 11)}<circle cx="160" cy="38" r="1.6" fill="#555"/><circle cx="160" cy="43" r="1.6" fill="#555"/><circle cx="160" cy="48" r="1.6" fill="#555"/><g transform="translate(0 26)">${APPSCREEN}</g>`)],
      ['Tippe oben rechts auf <b>⋮</b>', 'Die drei Punkte neben der Adresse öffnen das Menü.', PHONE(`<rect x="10" y="30" width="160" height="26" fill="#fff"/><rect x="18" y="35" width="128" height="16" rx="8" fill="#eef0f3"/><text x="82" y="46" text-anchor="middle" font-size="8" fill="#333">sirchi88.github.io/Toki</text><circle cx="160" cy="37" r="2" fill="#333"/><circle cx="160" cy="43" r="2" fill="#333"/><circle cx="160" cy="49" r="2" fill="#333"/>${RING(150, 31, 20, 24, 8)}${FINGER(164, 52)}<g transform="translate(0 26)">${APPSCREEN}</g>`)],
      ['Wähle <b>„Zum Startbildschirm hinzufügen“</b>', 'Je nach Handy heißt der Eintrag auch <b>„App installieren“</b>.', PHONE(`<g transform="translate(0 26)">${APPSCREEN}</g><rect x="64" y="34" width="104" height="176" rx="8" fill="#fff" stroke="#ddd"/>${['Neuer Tab', 'Verlauf', 'Downloads', 'Lesezeichen', 'Teilen …', 'Zum Startbildschirm hinzufügen', 'Einstellungen'].map((t, i) => `<text x="72" y="${54 + i * 22}" font-size="${i === 5 ? 7 : 7.5}" font-weight="${i === 5 ? 700 : 400}" fill="#111">${i === 5 ? '<tspan x="72">Zum Startbildschirm</tspan><tspan x="72" dy="8">hinzufügen</tspan>' : t}</text>`).join('')}${RING(66, 156, 100, 28, 7)}${FINGER(140, 178)}`)],
      ['Mit <b>„Hinzufügen“</b> bestätigen', 'Evtl. fragt das Handy noch einmal nach – einfach bestätigen.', PHONE(`<rect x="10" y="30" width="160" height="260" fill="#17181c" opacity=".55"/><rect x="22" y="100" width="136" height="96" rx="14" fill="#fff"/><text x="34" y="120" font-size="8.5" font-weight="700" fill="#111">Zum Startbildschirm</text>${ICON(34, 130, 26)}<text x="68" y="147" font-size="9" fill="#111">Toki</text><text x="104" y="184" font-size="8.5" fill="#1a73e8">Abbrechen</text><text x="150" y="184" text-anchor="end" font-size="8.5" font-weight="700" fill="#1a73e8">Hinzufügen</text>${RING(104, 172, 52, 18, 7)}${FINGER(140, 188)}`)],
      ['Fertig! 🎉', 'Toki ist jetzt auf deinem Startbildschirm und öffnet sich wie eine App.', PHONE(`<rect x="10" y="10" width="160" height="280" rx="19" fill="#1f3b33"/>${Array.from({ length: 12 }, (_, i) => (i === 5 ? ICON(26 + (i % 4) * 34, 40 + Math.floor(i / 4) * 44, 26) : `<circle cx="${39 + (i % 4) * 34}" cy="${53 + Math.floor(i / 4) * 44}" r="13" fill="#fff" opacity=".3"/>`)).join('')}<text x="${26 + 34 + 13}" y="${40 + 44 + 36}" text-anchor="middle" font-size="7" fill="#fff">Toki</text>${RING(56, 80, 34, 44, 9)}`)],
    ],
  };
  function homeAnleitung(pf) {
    pf = pf || ui.gdPf || (/android/i.test(navigator.userAgent) ? 'android' : 'ios');
    ui.gdPf = pf;
    sheet(`<h3>📲 Toki als App installieren</h3>
      <p class="small" style="margin-top:0">Dauert 20 Sekunden – danach startet Toki wie eine richtige App.</p>
      <div class="seg mt-s"><button data-gd="ios" aria-pressed="${pf === 'ios'}"> iPhone</button><button data-gd="android" aria-pressed="${pf === 'android'}">🤖 Android</button></div>
      <div class="gd-steps">${G[pf].map(([t, x, img], i) => `<div class="gd-step"><div class="gd-img">${img}</div><div class="gd-txt"><span class="gd-n">${i + 1}</span><span class="gd-t">${t}</span><p>${x}</p></div></div>`).join('')}</div>
      <p class="xs muted">Deine Daten bleiben auf dem Gerät – das Symbol ist nur eine Abkürzung zu Toki.</p>
      <div class="grid2 mt"><button class="btn ghost" id="gdShare">🔗 Anleitung teilen</button><button class="btn" data-act="close">Alles klar</button></div>`, (el) => {
      el.querySelectorAll('[data-gd]').forEach((b) => b.addEventListener('click', () => homeAnleitung(b.dataset.gd)));
      el.querySelector('#gdShare').addEventListener('click', anleitungTeilen);
    });
  }
  /** Link verschicken, der Toki direkt mit dieser Anleitung öffnet */
  async function anleitungTeilen() {
    const text = 'So installierst du Toki als App auf deinem Handy – einfach den Link öffnen und den Bildern folgen:';
    try { if (navigator.share) { await navigator.share({ title: 'Toki als App installieren', text, url: INSTALL_URL }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(`${text} ${INSTALL_URL}`); toast('✓ Link kopiert – jetzt einfach verschicken', 2600, 'ok'); }
    catch { sheet(`<h3>Link zur Anleitung</h3><p class="small">Einfach kopieren und verschicken:</p><input class="field" readonly value="${INSTALL_URL}" onclick="this.select()"><button class="btn mt" data-act="close">OK</button>`); }
  }
  // ---------- Nutzungsstatistik (nur für den Betreiber, mit Admin-Schlüssel; 5× auf die Version tippen) ----------
  async function statistikZeigen(neu) {
    let key = ''; try { key = localStorage.getItem('toki-admin') || ''; } catch {}
    if (!key || neu) {
      sheet(`<h3>📊 Statistik</h3><p class="small">Nur für den Betreiber: Admin-Schlüssel eingeben (wird nur auf diesem Gerät gemerkt).</p>
        <input class="field" id="admKey" type="password" autocomplete="current-password" placeholder="Admin-Schlüssel"><button class="btn mt" id="admOk">Anzeigen</button>`, (el) => {
        const go = () => { const k = el.querySelector('#admKey').value.trim(); if (!k) return; try { localStorage.setItem('toki-admin', k); } catch {} closeSheet(); statistikZeigen(); };
        el.querySelector('#admOk').addEventListener('click', go);
        el.querySelector('#admKey').addEventListener('keydown', (e) => { if (e.key === 'Enter') go(); });
      });
      return;
    }
    let d;
    try { d = await Sync.statistik(key); } catch (e) { toast(`⚠ ${e.message}`, 4500); return; }
    if (!d) { try { localStorage.removeItem('toki-admin'); } catch {} toast('⚠ Schlüssel falsch', 3000); statistikZeigen(true); return; }
    const tage = d.tage || [], max = Math.max(1, ...tage.map((t) => t.geraete));
    const vers = Object.entries(d.versionen || {}).sort((a, b) => b[1] - a[1]);
    sheet(`<h3>📊 Wer nutzt Toki?</h3>
      <div class="stat3"><div><b>${d.heute}</b><small>Geräte heute</small></div><div><b>${d.woche}</b><small>letzte 7 Tage</small></div><div><b>${d.monat}</b><small>diesen Monat</small></div></div>
      <p class="xs muted" style="margin:6px 0 12px">${d.aufrufe_heute} Aufrufe heute · ${d.sync} Sync-Nutzer (${d.sync_aktiv} aktiv in 7 Tagen)</p>
      <h4 style="margin:0 0 6px">Verschiedene Geräte pro Tag (30 Tage)</h4>
      <div class="statbars">${tage.map((t) => `<i style="height:${Math.max(4, Math.round((t.geraete / max) * 100))}%" title="${dShort(t.tag)}: ${t.geraete} Geräte, ${t.aufrufe} Aufrufe"></i>`).join('') || '<span class="xs muted">Noch keine Daten</span>'}</div>
      ${vers.length ? `<h4 style="margin:14px 0 6px">Versionen (7 Tage)</h4><p class="small" style="margin:0">${vers.map(([v, n]) => `v${esc(v)}: <b>${n}</b>`).join(' · ')}</p>` : ''}
      <p class="xs muted mt-s">Ungefähre Werte: gezählt werden Geräte über einen anonymen Tages-/Monats-Hash (ohne Cookies, ohne gespeicherte IP). Wechselt ein Handy die IP (z. B. WLAN ↔ Mobilfunk), kann es doppelt zählen.</p>
      <div class="grid2 mt"><button class="btn ghost" id="admOut">Schlüssel vergessen</button><button class="btn" data-act="close">Schließen</button></div>`, (el) => {
      el.querySelector('#admOut').addEventListener('click', () => { try { localStorage.removeItem('toki-admin'); } catch {} closeSheet(); });
    });
  }

  // ---------- Impressum, Datenschutz, Haftung ----------
  // Pflichtangaben: bitte vollständig ausfüllen (Name + ladungsfähige Anschrift sind fürs Impressum nötig)
  const IMPRESSUM = { name: 'Daniel Sirch', strasse: 'Gartenstraße 18', ort: '87719 Mindelheim', mail: 'sirchdani@gmail.com' };
  const SYNC_REGION = ''; // z. B. 'EU (Frankfurt)' – Region des Supabase-Projekts
  const RECHT = {
    impressum: () => ['Impressum', `<p class="small"><b>Angaben gemäß § 5 DDG</b></p>
      <p class="small">${esc(IMPRESSUM.name || '[Vor- und Nachname]')}<br>${esc(IMPRESSUM.strasse || '[Straße und Hausnummer]')}<br>${esc(IMPRESSUM.ort || '[PLZ Ort]')}</p>
      <p class="small"><b>Kontakt</b><br>E-Mail: <a href="mailto:${IMPRESSUM.mail}">${IMPRESSUM.mail}</a></p>
      <p class="small"><b>Verantwortlich für den Inhalt</b><br>${esc(IMPRESSUM.name || '[Vor- und Nachname]')}, Anschrift wie oben</p>
      <p class="xs muted">Toki ist ein privates, nicht-kommerzielles Projekt. Es steht in keiner Verbindung zu einem Arbeitgeber, einer Krankenkasse oder einer Behörde.</p>`],
    datenschutz: () => ['Datenschutz', `<p class="small"><b>Kurz gesagt:</b> Toki speichert deine Daten nur auf deinem Gerät. Kein Konto, keine Werbung, keine Cookies, kein Tracking über Geräte oder Tage hinweg – nur eine anonyme Zählung, wie oft Toki geöffnet wird.</p>
      <h4>1. Verantwortlicher</h4><p class="small">${esc(IMPRESSUM.name || '[Vor- und Nachname]')}, ${esc([IMPRESSUM.strasse, IMPRESSUM.ort].filter(Boolean).join(', ') || '[Anschrift]')}, ${IMPRESSUM.mail}</p>
      <h4>2. Daten auf deinem Gerät</h4><p class="small">Arbeitszeiten, Urlaub, Gehalts- und Steuerangaben speichert Toki im lokalen Speicher deines Browsers. Optional abgelegte PDFs bleiben ebenfalls nur auf diesem Gerät. Eingelesene PDFs (Zeitnachweis, Entgeltabrechnung) werden direkt auf dem Gerät ausgewertet und nicht hochgeladen. Löschen kannst du alles unter Einstellungen → Datentransport → „Alle Daten löschen“.</p>
      <h4>3. Hosting</h4><p class="small">Die App wird über GitHub Pages (GitHub Inc., USA) ausgeliefert. Beim Aufruf verarbeitet GitHub technisch notwendige Verbindungsdaten (z. B. IP-Adresse) zur Bereitstellung und Sicherheit. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO.</p>
      <h4>4. Synchronisation (optional)</h4><p class="small">Nur wenn du „Synchronisation Endgeräte“ einschaltest, werden deine Toki-Daten bei Supabase (Supabase Inc.)${SYNC_REGION ? `, Serverstandort ${esc(SYNC_REGION)},` : ''} gespeichert, damit sie auf deinen Geräten gleich sind. Es gibt kein Konto: zugeordnet wird nur über deinen Sync-Code, gespeichert wird lediglich dessen Hash. Wer den Code kennt, kann die Daten abrufen – gib ihn deshalb nicht weiter. Die Daten werden gelöscht, wenn du sie über den Sync löschst oder mich darum bittest. Rechtsgrundlage: Art. 6 Abs. 1 lit. a DSGVO (Einwilligung durch Einschalten).</p>
      <h4>5. Anonyme Nutzungsstatistik</h4><p class="small">Beim Start meldet Toki die Versionsnummer an meinen Supabase-Server, damit ich ungefähr sehe, wie viele Geräte die App nutzen. Dort wird aus IP-Adresse, Browserkennung und einem Zufallswert, der nur für den laufenden Tag bzw. Monat existiert, ein Hash gebildet. Die IP-Adresse selbst wird nicht gespeichert, auf deinem Gerät wird nichts abgelegt, und nach Ablauf des Tages bzw. Monats wird der Zufallswert gelöscht – eine Zuordnung zu dir ist dann nicht mehr möglich. Ausgewertet werden nur Summen. Rechtsgrundlage: Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Weiterentwicklung).</p>
      <h4>6. Kontakt per E-Mail</h4><p class="small">„Feedback & Probleme“ öffnet dein eigenes Mailprogramm. Ich verwende deine Nachricht nur zur Beantwortung.</p>
      <h4>7. Spenden</h4><p class="small">„Spenden“ führt zu PayPal. Dort gelten die Datenschutzbestimmungen von PayPal; Toki übermittelt keine Daten.</p>
      <h4>8. Schriften & Inhalte</h4><p class="small">Alle Schriften und Grafiken sind in der App enthalten – es werden keine externen Dienste wie Google Fonts geladen.</p>
      <h4>9. Deine Rechte</h4><p class="small">Du hast das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie auf Widerruf einer Einwilligung. Außerdem kannst du dich bei einer Datenschutz-Aufsichtsbehörde beschweren.</p>
      <p class="xs muted">Stand: ${RELEASES[0][1]}</p>`],
    haftung: () => ['Haftungsausschluss', `<p class="small">Toki rechnet mit den Angaben, die du einträgst, und mit vereinfachten Formeln (u. a. Lohnsteuer, Sozialversicherung, Zuschläge, Urlaubsansprüche). Alle Ergebnisse sind <b>Näherungen ohne Gewähr</b>.</p>
      <p class="small">Toki ist <b>keine Steuer-, Rechts- oder Lohnberatung</b>. Maßgeblich sind immer deine Entgeltabrechnung, dein Zeitnachweis, dein Arbeits- bzw. Tarifvertrag und die Auskunft deines Arbeitgebers.</p>
      <p class="small">Für Entscheidungen, die du auf Grundlage von Toki triffst, wird keine Haftung übernommen – außer bei Vorsatz oder grober Fahrlässigkeit.</p>
      <p class="small">Externe Links (z. B. PayPal) führen zu Angeboten Dritter, für deren Inhalte die jeweiligen Anbieter verantwortlich sind.</p>`],
  };
  /** Referenznummer für Rückmeldungen, z. B. TK-261201-4F7Q */
  const refNr = () => `TK-${today.slice(2, 4)}${today.slice(5, 7)}${today.slice(8, 10)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const SPENDE_URL = 'https://www.paypal.me/sirchdani';

  // ---------- Walkthrough (läuft im Demo-Modus über die echte App) ----------
  const WALK = [
    { tab: 'feierabend', icon: '👋', t: 'Willkommen bei Toki', x: 'Feierabend, Mehrarbeit, Urlaub und Gehalt – alles an einem Ort. In zwei Minuten zeige ich dir das Wichtigste. Alles, was du hier siehst, sind erfundene Demo-Daten.' },
    { tab: 'feierabend', sel: '#app section.card', icon: '⏱️', t: 'Zeiten eintragen', x: 'Beginn eintippen, Ende optional. Pausen rechnet Toki selbst (Samstag-Regel inklusive) und speichert sofort – ohne Speichern-Knopf.' },
    { tab: 'feierabend', sel: '#fa-tiles', icon: '🏃', t: 'Wann darf ich gehen?', x: 'Für 7, 8, 9 und 10 Stunden siehst du sofort deine Gehzeit. Antippen übernimmt sie als Ende.' },
    { tab: 'feierabend', sel: '.ampel', icon: '🚦', t: 'Alles im Blick', x: 'Zeitkonto, offene Mehrarbeit und Resturlaub – immer oben, auf jedem Reiter.' },
    { tab: 'mehrarbeit', view: 'woche', sel: '.ktrio', card: true, icon: '📊', t: 'MEA-Kontingent', x: 'Wie viel Mehrarbeit du diesen Monat noch machen darfst. Ist es voll, läuft alles automatisch ins Zeitkonto.' },
    { tab: 'mehrarbeit', view: 'woche', sel: '.days', card: true, icon: '📅', t: 'Deine Woche', x: 'Jeder Tag als Balken, Zuschläge 25 % / 50 % in Euro und der Samstag-Bonus fürs Zeitkonto. Tag antippen zum Bearbeiten.' },
    { tab: 'mehrarbeit', view: 'jahr', sel: '.stats', card: true, icon: '🏆', t: 'Statistiken', x: 'Stärkste Woche, längster Tag, Krankheitstage – und ein paar Zahlen just for fun.' },
    { tab: 'urlaub', sel: '.bal', icon: '🌴', t: 'Urlaub & Konten', x: 'Tarifurlaub, Zeitkonto, FZA, T-Zug, Sonderurlaub und Krank – je eine Zahl, fertig.' },
    { tab: 'urlaub', sel: '.kwcal', card: true, icon: '✍️', t: 'Urlaub eintragen', x: 'Ersten Tag antippen, letzten Tag antippen, Art wählen. Toki prüft deine Tage – und schreibt dir auf Wunsch die Mail an den Chef.' },
    { tab: 'netto', nmode: 'ist', sel: '.hero', card: true, icon: '💶', t: 'Dein Gehalt', x: 'Netto mit allen Abzügen. „Aktuell“ zeigt den Monat, „Auszahlung“ das, was wirklich aufs Konto kommt.' },
    { tab: 'netto', nmode: 'ist', sel: 'details.doccard', icon: '📄', t: 'Dokumente hochladen', x: 'Zeitnachweis und Entgeltabrechnung als PDF – Monat und Art erkennt Toki selbst, vergleicht und lernt daraus.' },
    { tab: 'netto', nmode: 'ist', sel: '.page .seg', icon: '🔮', t: 'Jahr & God Mode', x: 'Das ganze Jahr kumuliert – oder im God Mode durchspielen: Was bringt mir eine Gehaltserhöhung oder mehr Mehrarbeit?' },
    { tab: 'netto', nmode: 'ist', sel: '.exportmini', icon: '📤', t: 'Berichte', x: 'Jeden Monat als PDF oder Excel exportieren – ganz unten im Gehalt.' },
    { tab: 'einstellungen', open: 'design', sel: 'details[data-sec="design"]', icon: '🎨', t: 'Designs', x: 'Von Light Mode bis Goldene Weihnacht. Antippen und erst mal probieren – oder gleich als Standard merken.' },
    { tab: 'einstellungen', open: 'konto', sel: 'details[data-sec="konto"]', icon: '🔄', t: 'Handy & Laptop', x: 'Mit deinem persönlichen Sync-Code (oder QR) sind alle Geräte gleich – ganz ohne Login.' },
    { tab: 'einstellungen', icon: '🚀', t: 'Bereit!', x: 'Das war’s. Verlass die Demo und trag deinen ersten Tag ein – Toki macht den Rest.', last: true },
  ];
  let walkI = -1;
  function walkStart() { walkI = 0; walkShow(); }
  function walkEnd() { walkI = -1; document.querySelectorAll('.walk-hl').forEach((e) => e.classList.remove('walk-hl')); const c = document.getElementById('walk'); if (c) c.remove(); }
  function walkShow() {
    const w = WALK[walkI]; if (!w) return walkEnd();
    if (w.view) ui.view = w.view;
    if (w.nmode) ui.nmode = w.nmode;
    if (w.open) ui.setOpen = w.open;
    if (ui.tab !== w.tab) setTab(w.tab); else render(false);
    let c = document.getElementById('walk');
    if (!c) { c = document.createElement('div'); c.id = 'walk'; document.body.appendChild(c); }
    c.innerHTML = `<div class="walk-card"><div class="walk-top"><span class="walk-ic">${w.icon}</span><div class="walk-dots">${WALK.map((_, i) => `<i class="${i === walkI ? 'on' : i < walkI ? 'done' : ''}"></i>`).join('')}</div><button class="walk-x" data-w="end" aria-label="Beenden">✕</button></div>
      <h3>${w.t}</h3><p>${w.x}</p>
      <div class="walk-b">${w.last ? `<button class="btn ghost" data-w="stay">In der Demo bleiben</button><button class="btn" data-w="exit">Demo verlassen</button>` : `<button class="btn ghost" data-w="back" ${walkI ? '' : 'disabled'}>Zurück</button><button class="btn" data-w="next">Weiter <span class="xs">${walkI + 1}/${WALK.length}</span></button>`}</div></div>`;
    c.querySelectorAll('[data-w]').forEach((b) => b.addEventListener('click', () => {
      const a = b.dataset.w;
      if (a === 'next') { walkI++; walkShow(); } else if (a === 'back') { walkI--; walkShow(); }
      else if (a === 'exit') { walkEnd(); setDemo(false); } else { walkEnd(); }
    }));
    setTimeout(() => {
      document.querySelectorAll('.walk-hl').forEach((e) => e.classList.remove('walk-hl'));
      let el = w.sel ? document.querySelector(w.sel) : null;
      if (el && w.card) el = el.closest('section, details') || el;
      if (el) { el.classList.add('walk-hl'); const r = el.getBoundingClientRect(); window.scrollTo({ top: Math.max(0, window.scrollY + r.top - 90), behavior: 'smooth' }); }
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 120);
  }

  // ---------- Easter Egg (Design „Auswechselspieler“): Krake mit so vielen Armen wie Resturlaubstagen ----------
  function krake(n) {
    if (document.getElementById('krake')) return;
    const half = n % 1 >= 0.5;
    const full = Math.min(40, Math.max(0, Math.floor(n)));
    const N = full + (half ? 1 : 0); // ein halber Urlaubstag = ein halber Arm
    const w = N <= 8 ? 24 : N <= 16 ? 19 : 14;
    const cx = 300, cy = 250;
    const arms = [];
    for (let i = 0; i < N; i++) {
      // Arme fächern sich unten im Halbkreis auf (bei vielen Armen rundum)
      const spread = N <= 10 ? Math.PI * 0.95 : Math.PI * 1.6;
      const a = Math.PI / 2 + (N === 1 ? 0 : -spread / 2 + (spread * i) / (N - 1));
      const isHalf = half && i === Math.floor(N / 2);
      const L = (isHalf ? 0.5 : 1) * (250 + (i % 3) * 22);
      const bx = cx + Math.cos(a) * 70, by = cy + 40 + Math.sin(a) * 45;
      const ex = cx + Math.cos(a) * L, ey = cy + 40 + Math.sin(a) * (L * 0.9);
      const side = i % 2 ? 1 : -1;
      const c1x = bx + Math.cos(a + side * 0.9) * L * 0.45, c1y = by + Math.sin(a + side * 0.9) * L * 0.45;
      const c2x = ex + Math.cos(a - side * 1.4) * 70, c2y = ey + Math.sin(a - side * 1.4) * 70;
      const d = `M${bx - w * Math.sin(a)} ${by + w * Math.cos(a)} C${c1x} ${c1y} ${c2x} ${c2y} ${ex} ${ey} C${c2x + w * 0.7} ${c2y + w * 0.4} ${c1x + w * 1.2} ${c1y + w * 0.7} ${bx + w * Math.sin(a)} ${by - w * Math.cos(a)}Z`;
      // Saugnäpfe entlang der Mitte
      const cups = [0.25, 0.4, 0.55, 0.7, 0.83].map((t) => {
        const u = 1 - t;
        const x = u * u * u * bx + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * ex;
        const y = u * u * u * by + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t * t * t * ey;
        return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${((w / 2.4) * (1 - t * 0.7)).toFixed(1)}" fill="#ffd0d8" stroke="#c2376b" stroke-width="1.5"/>`;
      }).join('');
      arms.push(`<g class="kr-arm" style="transform-origin:${bx.toFixed(0)}px ${by.toFixed(0)}px;animation-delay:${(-i * 0.17).toFixed(2)}s;--sw:${side * (6 + (i % 4) * 2)}deg"><path d="${d}" fill="url(#krArm)" stroke="#8f1d4d" stroke-width="2.5" stroke-linejoin="round"/>${cups}</g>`);
    }
    const zahl = `${full}${half ? '½' : ''}`, tage = `${full}${half ? ',5' : ''}`;
    const ov = document.createElement('div');
    ov.id = 'krake';
    ov.innerHTML = `<div class="kr-wrap"><svg viewBox="20 40 560 620" class="kr-svg" aria-label="Krake mit ${N} Armen">
      <defs>
        <radialGradient id="krHead" cx="40%" cy="30%" r="75%"><stop offset="0" stop-color="#ff9ec2"/><stop offset=".55" stop-color="#e0457f"/><stop offset="1" stop-color="#8f1d4d"/></radialGradient>
        <linearGradient id="krArm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ec5a92"/><stop offset="1" stop-color="#b52a62"/></linearGradient>
      </defs>
      <g class="kr-arms">${arms.join('')}</g>
      <g class="kr-head">
        <ellipse cx="${cx}" cy="${cy - 40}" rx="150" ry="165" fill="url(#krHead)" stroke="#8f1d4d" stroke-width="4"/>
        <ellipse cx="${cx - 55}" cy="${cy - 120}" rx="36" ry="22" fill="#fff" opacity=".28" transform="rotate(-25 ${cx - 55} ${cy - 120})"/>
        ${[[-70, -60, 14], [60, -90, 10], [20, -150, 8], [-20, 10, 9], [95, 0, 7]].map(([x, y, r]) => `<circle cx="${cx + x}" cy="${cy + y}" r="${r}" fill="#c2376b" opacity=".45"/>`).join('')}
        <g class="kr-eyes"><ellipse cx="${cx - 55}" cy="${cy + 10}" rx="34" ry="40" fill="#fff" stroke="#8f1d4d" stroke-width="3"/><ellipse cx="${cx + 55}" cy="${cy + 10}" rx="34" ry="40" fill="#fff" stroke="#8f1d4d" stroke-width="3"/>
          <circle class="kr-pupil" cx="${cx - 48}" cy="${cy + 18}" r="17" fill="#1b1020"/><circle class="kr-pupil" cx="${cx + 62}" cy="${cy + 18}" r="17" fill="#1b1020"/>
          <circle cx="${cx - 54}" cy="${cy + 9}" r="6" fill="#fff"/><circle cx="${cx + 56}" cy="${cy + 9}" r="6" fill="#fff"/></g>
        <ellipse cx="${cx - 105}" cy="${cy + 62}" rx="22" ry="12" fill="#ff8fb0" opacity=".7"/><ellipse cx="${cx + 105}" cy="${cy + 62}" rx="22" ry="12" fill="#ff8fb0" opacity=".7"/>
        ${N > 0 ? `<path d="M${cx - 34} ${cy + 72} Q${cx} ${cy + 108} ${cx + 34} ${cy + 72}" fill="#5a0f2e" stroke="#8f1d4d" stroke-width="3"/><path d="M${cx - 16} ${cy + 88} Q${cx} ${cy + 100} ${cx + 16} ${cy + 88}" fill="#ff6f91"/>` : `<path d="M${cx - 30} ${cy + 92} Q${cx} ${cy + 66} ${cx + 30} ${cy + 92}" fill="none" stroke="#5a0f2e" stroke-width="6" stroke-linecap="round"/><path d="M${cx + 70} ${cy + 40} q-8 18 0 26 q8 -8 0 -26z" fill="#7fc8ff"/>`}
      </g>
      ${Array.from({ length: 9 }, (_, i) => `<circle class="kr-bub" cx="${60 + i * 60}" cy="${560 + (i % 3) * 25}" r="${6 + (i % 4) * 3}" fill="none" stroke="#bfe8ff" stroke-width="2" style="animation-delay:${(i * 0.23).toFixed(2)}s"/>`).join('')}
    </svg>
    <div class="kr-txt"><b>${zahl}</b> ${full === 1 && !half ? 'Arm' : 'Arme'} = ${tage} ${full === 1 && !half ? 'Tag' : 'Tage'} Resturlaub${N === 0 ? ' … die Krake ist traurig 🥲' : ' 🐙'}</div></div>`;
    document.body.appendChild(ov);
    const bye = () => { ov.classList.add('out'); setTimeout(() => ov.remove(), 600); };
    const t = setTimeout(bye, 3000);
    ov.addEventListener('click', () => { clearTimeout(t); bye(); });
  }

  // ---------- Hochgeladene Dokumente je Monat ----------
  function docBadges(m, labels = false) {
    const z = (st.nachweise || {})[m], a = (st.abrechnungen || {})[m];
    return `<span class="doc ${z ? 'on' : ''}" title="Zeitnachweis ${z ? 'eingelesen' : 'fehlt'}">🕒${labels ? ` Zeitnachweis ${z ? '✓' : '–'}` : ''}</span><span class="doc ${a ? 'on' : ''}" title="Entgeltabrechnung ${a ? 'eingelesen' : 'fehlt'}">💶${labels ? ` Abrechnung ${a ? '✓' : '–'}` : ''}</span>`;
  }
  function vglTable(zeilen) {
    return `<table class="vgl"><thead><tr><th></th><th>Abrechnung</th><th>Toki</th><th>Δ</th></tr></thead><tbody>${zeilen.map((z) => { const d = z.toki - z.real; const ok = Math.abs(d) < 0.5; return `<tr><td>${z.k}${z.info ? `<br><span class="xs muted">${z.info}</span>` : ''}</td><td class="num">${nf(z.real)}</td><td class="num">${nf(z.toki)}</td><td class="num ${ok ? 'pos' : 'neg'}">${ok ? '✓' : `${d > 0 ? '+' : '−'}${nf(Math.abs(d))}`}</td></tr>`; }).join('')}</tbody></table>`;
  }
  function docCard(m) {
    const z = (st.nachweise || {})[m], a = (st.abrechnungen || {})[m];
    const when = (x) => (x && x.importiert ? new Date(x.importiert).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit' }) : '');
    return `<details class="fold doccard" ${ui.docOpen ? 'open' : ''} data-fold="docOpen"><summary><span>Dokumente ${MON[Number(m.slice(5, 7)) - 1]} <span class="docs mini" style="display:inline-flex;vertical-align:middle">${docBadges(m)}</span></span>${I.chev}</summary><div class="body">
      <div class="docrow"><span>🕒 Zeitnachweis</span><span class="dstate ${z ? 'ok' : ''}">${z ? `✓ eingelesen ${when(z)}` : '– fehlt'}</span>${Ablage.has('zeit', m) ? `<button class="docview" data-act="pdfView" data-art="zeit" data-m="${m}">anschauen</button>` : ''}</div>
      <div class="docrow"><span>💶 Entgeltabrechnung</span><span class="dstate ${a ? 'ok' : ''}">${a ? `✓ eingelesen ${when(a)}` : '– fehlt'}</span>${Ablage.has('lohn', m) ? `<button class="docview" data-act="pdfView" data-art="lohn" data-m="${m}">anschauen</button>` : ''}</div>
      <label class="btn docbtn">⬆ Upload<input type="file" accept=".pdf,application/pdf" multiple data-act="docFile"></label>
      <p class="xs muted docnote">Monat und Art (Zeitnachweis oder Abrechnung) werden automatisch erkannt. Mehrere PDFs auf einmal möglich – sie kommen nacheinander zur Prüfung.</p>
      ${slipCard(m)}</div></details>`;
  }
  function slipCard(m) {
    // Abrechnung wird nur abgelegt – keine Kontrolle/kein Vergleich (Nutzerwunsch)
    const a = (st.abrechnungen || {})[m];
    if (!a) return '';
    const cls = S().lohn.zeigen ? '' : 'blur';
    const Mn = MON[Number(m.slice(5, 7)) - 1];
    return `<details class="fold slipcard mt-s" ${ui.slipOpen ? 'open' : ''} data-fold="slipOpen" style="margin-bottom:0;box-shadow:none"><summary><span>💶 Abrechnung ${Mn}: <b class="num ${cls}">${nf(a.netto + (a.kug || 0))} €</b> netto</span>${I.chev}</summary><div class="body ${cls}">
      <div class="kpis"><div class="kpi"><div class="k">Brutto</div><div class="v num">${nf(a.brutto, 0)}</div></div><div class="kpi"><div class="k">Steuern</div><div class="v num">${nf(a.steuer, 0)}</div></div><div class="kpi"><div class="k">SV</div><div class="v num">${nf(a.sv, 0)}</div></div></div>
      <p class="xs muted mt-s">Nur abgelegt – Toki rechnet ausschließlich mit deinen Einstellungen.</p>
      <button class="btn ghost sm mt-s" data-act="slipDel" data-m="${m}">Abrechnung entfernen</button></div></details>`;
  }
  /** Ein Knopf für beide Dokumente: erkennt Zeitnachweis oder Entgeltabrechnung selbst */
  async function docImport(buf) {
    let rows;
    try { rows = await PdfText.lines(buf); } catch (e) { sheet(`<h3>PDF nicht lesbar</h3><p class="muted">${esc(e.message || String(e))}</p><button class="btn mt" data-act="close">OK</button>`); return; }
    const txt = rows.map((r) => r.items.map((i) => i.s).join(' ')).join('\n');
    if (/Gesamtbrutto|Gesamt-Brutto|Verdienstabrechnung|Entgeltabrechnung/i.test(txt) && !/Beschreibung[\s\S]*Istz/i.test(txt)) return slipImport(buf);
    try { C.parseZeitnachweis(rows); return pdfImport(buf); } catch { return slipImport(buf); }
  }
  async function slipImport(buf) {
    // Entgeltabrechnung nur im richtigen Monat ablegen – ohne Kontrolle, ohne Lernen
    let a;
    try { a = C.parseAbrechnung(await PdfText.lines(buf)); }
    catch (e) { sheet(`<h3>PDF nicht lesbar</h3><p class="muted">${esc(e.message || String(e))}</p><button class="btn mt" data-act="close">OK</button>`); return; }
    const s = S();
    sheet(`<h3>Abrechnung ${monthName(a.month)}</h3>
      <p class="small">Erkannt: Entgeltabrechnung <b>${monthName(a.month)}</b> · Netto ${EUR(a.netto + (a.kug || 0))}</p>
      ${(st.abrechnungen || {})[a.month] ? '<p class="xs muted">Für diesen Monat ist schon eine Abrechnung abgelegt – sie wird ersetzt.</p>' : ''}
      <p class="xs muted mt-s">Wird nur abgelegt – Toki kontrolliert nichts und übernimmt nichts in die Berechnung. Das PDF wird nur auf deinem Gerät gelesen; gespeichert werden nur die Zahlen${s.dokumente.lohn ? ' und das PDF (nur auf diesem Gerät)' : ''}.</p>
      <div class="grid2 mt"><button class="btn ghost" data-act="close">Abbrechen</button><button class="btn" id="slipOk">Ablegen</button></div>`,
    (el) => el.querySelector('#slipOk').addEventListener('click', () => {
      const keep = { ...a }; delete keep.lines;
      st.abrechnungen = { ...(st.abrechnungen || {}), [a.month]: { ...keep, importiert: Date.now() } };
      if (s.dokumente.lohn) Ablage.put('lohn', a.month, buf).then(render);
      ui.nmonth = a.month; ui.nmode = 'ist';
      save(); closeSheet(); render();
      toast(`✓ Abrechnung ${monthName(a.month)} abgelegt`, 2600, 'ok');
    }));
  }
  function gehaltJahrView() {
    const y = ui.gyear || Number(ui.nmonth.slice(0, 4));
    const g = C.gehaltJahr(st, calc, y, today);
    const t = g.sum, cls = S().lohn.zeigen ? '' : 'blur';
    const rows = g.months.map((r) => `<button class="gjrow ${r.prognose ? 'prog' : ''}" data-act="gotoMonth" data-m="${r.m}"><span class="gm"><b>${MON[Number(r.m.slice(5, 7)) - 1]}</b><span class="docs mini">${docBadges(r.m)}</span></span><span class="gv"><small>Brutto</small><b class="num">${nf(r.brutto, 0)}</b></span><span class="gv"><small>Netto${r.echt ? ' ✓' : r.prognose ? ' ~' : ''}</small><b class="num">${nf(r.netto, 0)}</b></span></button>`).join('');
    return `<div class="between" style="margin-bottom:10px"><button class="iconbtn" data-act="gyear" data-d="-1">${I.left}</button><b class="onbg" style="font-family:var(--font-d);font-size:26px">${y}</b><button class="iconbtn" data-act="gyear" data-d="1">${I.right}</button></div>
    <section class="card ${cls}"><div class="hero"><div class="s">Netto ${y}${t.prognose ? ' (inkl. Prognose)' : ''}</div><div class="v num">${nf(t.netto, 0)} €</div><div class="s">Brutto ${nf(t.brutto, 0)} € · ${t.echt} ${t.echt === 1 ? 'Monat' : 'Monate'} laut Abrechnung</div></div>
      <div class="kpis"><div class="kpi"><div class="k">Steuern</div><div class="v num">${nf(t.steuer, 0)}</div></div><div class="kpi"><div class="k">Sozialvers.</div><div class="v num">${nf(t.sv, 0)}</div></div><div class="kpi hl"><div class="k">Mehrarbeit</div><div class="v num">${nf(t.mehr, 0)}</div></div></div>
      <dl class="money" style="margin-top:12px">
        <div><dt>Lohnsteuer</dt><dd>${nf(t.lst)} €</dd></div><div><dt>Solidaritätszuschlag</dt><dd>${nf(t.soli)} €</dd></div><div><dt>Kirchensteuer</dt><dd>${nf(t.kist)} €</dd></div>
        <div><dt>Rentenversicherung</dt><dd>${nf(t.rv)} €</dd></div><div><dt>Arbeitslosenversicherung</dt><dd>${nf(t.av)} €</dd></div><div><dt>Krankenversicherung</dt><dd>${nf(t.kv)} €</dd></div><div><dt>Pflegeversicherung</dt><dd>${nf(t.pv)} €</dd></div>
        <div class="grp"><dt>Mehrarbeit (brutto)</dt><dd>${nf(t.mehr)} €</dd></div><div><dt>Urlaubsgeld</dt><dd>${nf(t.ug)} €</dd></div><div><dt>Sonderzahlungen</dt><dd>${nf(t.sonder)} €</dd></div>${t.kug ? `<div><dt>Kurzarbeitergeld</dt><dd>${nf(t.kug)} €</dd></div>` : ''}
      </dl></section>
    <section class="card"><h2>Monate</h2><div class="gjlist ${cls}">${rows}</div><p class="xs muted mt-s">✓ = laut Abrechnung · ~ = Prognose · 🕒 Zeitnachweis · 💶 Abrechnung eingelesen. Monate ohne Abrechnung wie auf der Abrechnung: Grundlohn + Mehrarbeit desselben Monats (Ansicht „Aktuell“).</p></section>`;
  }
  function steuerHtml(y) {
    const k = C.steuerKlaerung(st, calc, y, today);
    const t = k.sum;
    const pct = (x) => `${nf(x * 100, 0)} %`;
    let tipp;
    if (k.zve <= k.grundfrei) tipp = `Dein zu versteuerndes Einkommen liegt unter dem Grundfreibetrag (${EUR(k.grundfrei)}) – keine Einkommensteuer.`;
    else if (k.bisGrenze > 0) tipp = `Grenzsteuersatz ca. <b>${pct(k.grenz)}</b>: von jedem zusätzlichen Euro gehen so viel an Lohnsteuer. Der <b>Spitzensteuersatz von 42 %</b> beginnt ${k.split ? '(Splitting, StKl III/IV) ' : ''}ab ${EUR(k.grenze42)} zu versteuerndem Einkommen – bei dir noch ca. <b>${EUR(k.bisGrenze)}</b> entfernt. Bis dahin steigt die Belastung mit jedem Euro langsam weiter.`;
    else tipp = `Du liegst im <b>Spitzensteuersatz (42 %)</b> – jeder zusätzliche Euro wird mit 42 % (plus ggf. Soli/KiSt) besteuert. Werbungskosten sparen hier besonders viel.`;
    return `<h3>Steuererklärung</h3>
      <div class="between" style="margin:2px 0 10px"><button class="iconbtn sm" data-stk="-1">${I.left}</button><b style="font-family:var(--font-d);font-size:24px">${y}</b><button class="iconbtn sm" data-stk="1">${I.right}</button></div>
      <p class="xs muted">Alles, was Toki für deine Einkommensteuererklärung ${y} weiß (Anlage N & Vorsorgeaufwand). Maßgeblich ist die Lohnsteuerbescheinigung deines Arbeitgebers.</p>
      <div class="notice info"><div>${k.bis ? `Januar–${MON[Number(k.bis.slice(5, 7)) - 1]}: <b>exakt</b> aus den Jahreswerten deiner Abrechnung ${monthName(k.bis)}${k.bis < `${y}-12` ? `; ab ${MON[Number(k.bis.slice(5, 7))]} Toki-Rechnung${k.gj.sum.prognose ? ' (teils Prognose)' : ''}` : ''}.` : `Noch keine Abrechnung aus ${y} eingelesen – alle Werte sind Toki-Rechnung${k.gj.sum.prognose ? ' (teils Prognose)' : ''}. Lies deine letzte Abrechnung ein, dann werden die Jahreswerte exakt.`}</div></div>
      <h4 class="stkh">Arbeitslohn & Steuern</h4><dl class="money">
        <div><dt>Bruttoarbeitslohn</dt><dd>${EUR(t.steuerBrutto)}</dd></div><div><dt>Lohnsteuer</dt><dd>${EUR(t.lst)}</dd></div><div><dt>Solidaritätszuschlag</dt><dd>${EUR(t.soli)}</dd></div><div><dt>Kirchensteuer</dt><dd>${EUR(t.kist)}</dd></div>
        ${t.kug ? `<div><dt>Kurzarbeitergeld <small>steuerfrei, aber Progressionsvorbehalt (Anlage N)</small></dt><dd>${EUR(t.kug)}</dd></div>` : ''}</dl>
      <h4 class="stkh">Vorsorge (Arbeitnehmer-Anteile)</h4><dl class="money">
        <div><dt>Rentenversicherung</dt><dd>${EUR(t.rv)}</dd></div><div><dt>Krankenversicherung</dt><dd>${EUR(t.kv)}</dd></div><div><dt>Pflegeversicherung</dt><dd>${EUR(t.pv)}</dd></div><div><dt>Arbeitslosenversicherung</dt><dd>${EUR(t.av)}</dd></div></dl>
      <h4 class="stkh">Werbungskosten</h4>
      <div class="grid2"><div><label class="label">Arbeitsweg einfach (km)</label><input class="field" id="stkKm" inputmode="decimal" value="${k.km ? deNum(k.km) : ''}" placeholder="z. B. 18"></div><div><span class="label">Arbeitstage ${y}</span><div class="field calc num">${k.arbeitstage}</div></div></div>
      <dl class="money"><div><dt>Entfernungspauschale <small>${k.arbeitstage} Tage × ${D1(k.km)} km × 0,38 €</small></dt><dd>${EUR(k.pendler)}</dd></div>
        <div><dt>Kontoführung <small>üblicher Pauschalbetrag</small></dt><dd>${EUR(16)}</dd></div>
        <div class="sum"><dt>über der Werbungskostenpauschale (${EUR(k.wkPausch)})</dt><dd>${EUR(k.wkMehr)}</dd></div></dl>
      <p class="xs muted">${k.wkMehr > 0 ? `Lohnt sich: ca. ${EUR(k.wkMehr)} mehr Werbungskosten als die Pauschale → grob ${EUR(k.wkMehr * k.grenz)} Steuer zurück.` : 'Ohne weitere Kosten (Arbeitsmittel, Fortbildung, Gewerkschaft, Arbeitskleidung …) reicht die Pauschale – sammle Belege!'}</p>
      <h4 class="stkh">Weitere Angaben</h4><dl class="money">
        <div><dt>Krankheitstage</dt><dd>${D1((vac[y] || {}).krank || 0)}</dd></div><div><dt>Urlaubstage genommen</dt><dd>${D1((vac[y] || {}).taken || 0)}</dd></div>${(vac[y] || {}).kurz ? `<div><dt>Kurzarbeitstage</dt><dd>${D1(vac[y].kurz)}</dd></div>` : ''}</dl>
      <h4 class="stkh">💡 Tipp</h4><p class="small">${tipp}</p>
      <p class="xs muted">Zu versteuerndes Einkommen grob geschätzt: ${EUR(k.zve)}. Werte 2026: Grundfreibetrag 12.348 € (Splitting 24.696 €), 42 % ab 69.879 € (Splitting 139.758 €), Entfernungspauschale 0,38 €/km ab dem 1. km. Keine Steuerberatung.</p>
      <button class="btn mt" data-act="close">Schließen</button>`;
  }

  // ---------- Zeitnachweis-PDF einlesen (nur lokal, nichts wird hochgeladen) ----------
  async function pdfImport(buf) {
    let plan;
    try {
      const rows = await PdfText.lines(buf);
      plan = C.importPlan(st, C.parseZeitnachweis(rows));
    } catch (e) { sheet(`<h3>PDF nicht lesbar</h3><p class="muted">${esc(e.message || String(e))}</p><button class="btn mt" data-act="close">OK</button>`); return; }
    const { pdf, diffs, konten, cnt } = plan;
    const wd = (d) => `${WD[C.dow(d)]} ${dShort(d)}`;
    const absTxt = Object.entries(cnt.abs).map(([k, v]) => `${v} × ${C.TYPES[k].label}`).join(' · ');
    const kv = (v) => (v === null || v === undefined ? '–' : H(v));
    const kRows = konten.map((k) => {
      const diff = k.toki === null || k.toki === undefined ? null : k.pdf - k.toki;
      const ok = diff !== null && Math.abs(diff) < 0.005;
      return `<div class="li"><span class="grow">${k.k}${k.info ? ' <span class="xs muted">(nur Kontrolle)</span>' : !k.uebernehmen ? ' <span class="xs muted">(dein Stand ist neuer – bleibt)</span>' : ''}<br><span class="xs muted">Toki ${kv(k.toki)} · Nachweis ${kv(k.pdf)}</span></span><b class="num ${ok ? 'pos' : 'neg'}">${ok ? '✓' : diff === null ? '' : `${diff > 0 ? '+' : ''}${nf(diff)} h`}</b></div>`;
    }).join('');
    const dRows = diffs.map((x) => `<div class="li"><span class="badge">${wd(x.date)}</span><span class="grow xs">Toki: ${esc(x.toki)}<br><b>Nachweis: ${esc(x.pdf)}</b></span></div>`).join('');
    sheet(`<h3>Zeitnachweis ${monthName(pdf.month)}</h3>
      <p class="small muted">${cnt.work} Arbeitstage${absTxt ? ` · ${absTxt}` : ''}${cnt.unbekannt ? ` · ${cnt.unbekannt} nicht erkannt` : ''}${pdf.ist !== null ? ` · Ist ${H(pdf.ist)}` : ''}</p>
      <h4 style="margin:12px 0 6px">${diffs.length ? `${diffs.length} ${diffs.length === 1 ? 'Tag weicht' : 'Tage weichen'} ab` : '✓ Alle Tage stimmen mit Toki überein'}</h4>
      ${diffs.length ? `<div class="list" style="max-height:38vh;overflow:auto">${dRows}</div>` : ''}
      <h4 style="margin:14px 0 6px">Konten</h4><div class="list">${kRows}</div>
      <p class="xs muted mt-s">Beim Übernehmen gilt der Nachweis für ${dShort(pdf.from)}–${dShort(pdf.to)}${pdf.to.slice(0, 4)}: Zeiten, Urlaub/Krank/Kur und die Kontostände werden ersetzt. Das PDF wird nur auf deinem Gerät gelesen und nicht gespeichert.</p>
      <div class="grid2 mt"><button class="btn ghost" data-act="close">Nur prüfen</button><button class="btn" id="pdfOk">Übernehmen</button></div>`,
    (el) => el.querySelector('#pdfOk').addEventListener('click', () => {
      C.applyImport(st, plan, Date.now(), uid);
      if (S().dokumente.zeit) Ablage.put('zeit', pdf.month, buf).then(render);
      save(); closeSheet(); render();
      toast(`✓ ${monthName(pdf.month)} aus dem Zeitnachweis übernommen`, 3000, 'ok');
    }));
  }

  // ---------- Hilfen ----------
  function kontInfo(m = C.ym(today)) {
    const mm = calc.months.get(m);
    const nach = st.nach.filter((n) => n.month === m).reduce((a, b) => a + num(b.hours), 0);
    const k = (Number(st.kontingent[m]) || 0) + nach;
    const used = mm ? mm.used : 0;
    return { k, used, open: k - used, has: k > 0 };
  }
  function tarifFrei(y, at = today) {
    const v = vac[y];
    if (!v) return { frei: Number(C.yearCfg(S(), y).tarif) || 0, carry: 0 };
    const carry = at <= `${y}-03-31` ? v.carryLeft : 0;
    // Jahr y: Rest abzüglich der Tage, die bis 31.03. des Folgejahres aus diesem Rest genommen werden
    const frei = (v.restFrei ?? v.rest) + carry, verplant = v.verplant || 0;
    // offen = was offiziell noch da ist (ab heute), davon schon verplant
    return { frei, carry, rest: v.rest, verplant, offen: frei + verplant };
  }

  // ---------- Konto-Ampel ----------
  function ampel() {
    const z = calc.zk, Z = S().zk;
    const zd = z > Z.max || z < Z.min ? 'r' : z > Z.max - 5 || z < Z.min + 5 ? 'y' : '';
    const k = kontInfo();
    const kd = !k.has ? 'n' : k.open <= 0 ? 'r' : k.open < 3 ? 'y' : '';
    const tfa = tarifFrei(curY), ut = tfa.frei, uo = tfa.offen;
    const ud = ut <= 0 ? 'r' : ut <= 3 ? 'y' : '';
    // Zweite Dreiergruppe: Urlaubs-Ausblick
    const au = C.urlaubAusblick(st, today);
    const tz = Math.max(0, (vac[curY] || {}).tzugRest ?? (Number(C.yearCfg(S(), curY).tzug) || 0));
    const nx = au.naechster === null ? '–' : au.naechster === today ? 'heute' : `${au.arbeitstage} T`;
    const i = ui.ampIdx || 0;
    const g1 = `<div class="ampel">
      <button class="amp" data-act="tab" data-tab="urlaub"><div class="k"><span class="dot ${zd}"></span>Zeitkonto</div><div class="v num">${z < -0.004 ? '-' : ''}${H(Math.abs(z))}</div></button>
      <button class="amp" data-act="tab" data-tab="mehrarbeit"><div class="k"><span class="dot ${kd}"></span>offene MEA</div><div class="v num">${k.has ? H(Math.max(0, k.open)) : '–'}</div></button>
      <button class="amp" ${curTheme() === 'dorf' && ui.tab === 'feierabend' ? `data-act="krake" data-n="${Math.max(0, uo)}"` : 'data-act="tab" data-tab="urlaub"'}><div class="k"><span class="dot ${ud}"></span>Resturlaub</div><div class="v num">${D1(uo)} T</div></button>
    </div>`;
    // Endlos nach rechts: Gruppe 1 | Gruppe 2 | Kopie von Gruppe 1 (danach unsichtbar zurück auf Anfang)
    return `<div class="ampwrap"><div class="amptrack" style="transform:translate3d(calc(${-i} * (100% + 12px)),0,0)">${g1}<div class="ampel">
      <button class="amp" data-act="tab" data-tab="urlaub" title="Verplante freie Tage bis 31.03.${Number(curY) + 1}"><div class="k"><span class="dot p"></span>Urlaub gepl.</div><div class="v num">${D1(au.verplant)} T</div></button>
      <button class="amp" data-act="tab" data-tab="urlaub" title="Arbeitstage bis zum nächsten Urlaubstag${au.naechster ? ' (' + dShort(au.naechster) + ')' : ''}"><div class="k"><span class="dot p"></span>Urlaub in…</div><div class="v num">${nx}</div></button>
      <button class="amp" data-act="tab" data-tab="urlaub"><div class="k"><span class="dot ${tz <= 0 ? 'r' : ''}"></span>T-Zug</div><div class="v num">${D1(tz)} T</div></button>
    </div>${g1.replace(/data-act="krake"[^>]*/, 'data-act="tab" data-tab="urlaub"').replace('<div class="ampel">', '<div class="ampel" aria-hidden="true">')}</div><div class="ampdots"><button data-act="ampGo" data-i="0" aria-label="Konten" class="${i === 0 ? 'on' : ''}"></button><button data-act="ampGo" data-i="1" aria-label="Urlaub" class="${i === 1 ? 'on' : ''}"></button></div></div>`;
  }
  // Kontenleiste wechseln: läuft immer nach rechts durch (Endlos-Schleife), per Zeit, Wischen oder Punkt
  let ampHold = 0, ampLast = Date.now();
  function ampMove(i, anim = true) {
    const tr = document.querySelector('.amptrack');
    ui.ampIdx = i;
    if (tr) {
      tr.style.transition = anim ? '' : 'none';
      tr.style.transform = `translate3d(calc(${-i} * (100% + 12px)),0,0)`;
      if (!anim) void tr.offsetWidth; // Sprung ohne Animation sofort anwenden
    }
    document.querySelectorAll('.ampdots button').forEach((b, k) => b.classList.toggle('on', k === i % 2));
  }
  function ampStep(dir) {
    ampLast = Date.now();
    const cur = ui.ampIdx || 0;
    if (dir > 0) {
      ampMove(cur + 1);
      if (cur + 1 === 2) setTimeout(() => { if (ui.ampIdx === 2) ampMove(0, false); }, 600); // Kopie → unsichtbar zurück auf Gruppe 1
    } else {
      if (cur === 0) { ampMove(2, false); ampMove(1); } else ampMove(cur - 1);
    }
  }
  setInterval(() => {
    const sek = Number(S().ampelSek) === 5 ? 5 : 3;
    if (S().ampelWechsel === false || document.hidden || Date.now() < ampHold || Date.now() - ampLast < sek * 1000 - 150 || document.querySelector('.sheet, #krake')) return;
    if (document.querySelector('.amptrack')) ampStep(1);
  }, 250);
  let ampX = null;
  document.addEventListener('touchstart', (e) => { ampX = e.target.closest && e.target.closest('.ampwrap') ? e.touches[0].clientX : null; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (ampX === null) return;
    const dx = e.changedTouches[0].clientX - ampX; ampX = null;
    if (Math.abs(dx) > 35) { ampHold = Date.now() + 6000; ampStep(dx < 0 ? 1 : -1); }
  }, { passive: true });

  // ---------- Manuelle Industriestunden → Gehen-Zeit ----------
  function manHSheet() {
    if (st.pref.manT !== undefined) { delete st.pref.manT; save(); } // frühere Dauer-Vorgabe (v2.14) aufräumen
    sheet(`<h3>Manuelle Zeit</h3>
      <label class="label" for="manIn">Industriestunden</label>
      <input id="manIn" class="field big" inputmode="decimal" placeholder="z. B. 7,75 oder 7:45" >
      <div class="notice info mt-s" id="manPrev">Gib die Stunden ein, die du arbeiten willst.</div>
      <div class="grid2 mt"><button class="btn ghost" data-act="close">Abbrechen</button><button class="btn" id="manOk" disabled>Übernehmen</button></div>`, (el) => {
      const inp = el.querySelector('#manIn'), prev = el.querySelector('#manPrev'), ok = el.querySelector('#manOk');
      const calc = () => {
        const h = C.parseStunden(inp.value);
        const at = h ? C.leaveAt(ui.start, faParts().pauseFor(h), h) : null;
        ok.disabled = !at;
        prev.innerHTML = at ? `Kommen <b>${esc(ui.start)}</b> + ${nf(h)} Std. + Pausen → <b>Gehen um ${at}</b>` : inp.value.trim() ? 'Bitte Stunden zwischen 0 und 10 eingeben (z. B. 7,75 oder 7:45).' : 'Gib die Stunden ein, die du arbeiten willst.';
        return at && { h, at };
      };
      inp.addEventListener('input', calc);
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') ok.click(); });
      ok.addEventListener('click', () => {
        const r = calc(); if (!r) return;
        ui.end = r.at; closeSheet(); render(); // nur einmalig als Ende eintragen
      });
      calc(); setTimeout(() => { inp.focus(); inp.select(); }, 60);
    });
  }

  // ---------- Seite: Feierabend ----------
  function dayPause(d) {
    const s = S(), w = C.dow(d);
    const special = w === 0 || w === 6 || !!C.holidayName(d, opt());
    if (special) { const pr = C.presence(ui.start, ui.end); return { pause: pr === null ? 0 : C.specialPause(pr), special }; }
    if (ui.half || C.halfDay(d, s)) return { pause: s.arbeit.brotzeit, special };
    return { pause: (ui.bz ? s.arbeit.brotzeit : 0) + (ui.mi ? s.arbeit.mittag : 0), special };
  }
  /** Teile des Feierabend-Reiters, die sich beim Tippen ändern (werden ohne Neuaufbau der Eingabefelder aktualisiert) */
  function faParts() {
    const s = S();
    const d = ui.date, w = C.dow(d);
    const hol = C.holidayName(d, opt());
    const ab = absAt(d);
    const halfD = C.halfDay(d, s);
    const { pause, special } = dayPause(d);
    const raw = C.workedRaw(ui.start, ui.end, pause);
    const res = raw === null ? null : C.capDay(raw);
    const soll = C.tagessoll(s);
    const half = ui.half || halfD || (ab && !ab.full);
    const targets = special ? [4, 6, 8, 10] : half ? [soll / 2] : [...new Set([soll, 8, 9, 10].filter((x) => x >= soll && x <= 10))];
    const pauseFor = (t) => (special ? (t > 6 ? 30 : 0) : pause);
    const entry = st.entries[d];
    const blocked = !!(ab && ab.full);
    let notes = '';
    if (blocked) notes += `<div class="notice warn">🌴 <div>Hier ist <b>${C.TYPES[ab.type].label}</b> eingetragen – Arbeitszeit für diesen Tag ist gesperrt.<br><button class="btn sm soft mt-s" data-act="tab" data-tab="urlaub">Im Urlaubskalender ansehen</button></div></div>`;
    else if (hol) notes += `<div class="notice info">🎉 <div><b>${esc(hol)}</b> – Feiertag. Arbeit zählt komplett als Mehrarbeit, ohne Pausenabzug.</div></div>`;
    else if (w === 6) notes += `<div class="notice info">Samstag: keine Brotzeit – erst ab 6 Std. werden 30 min Mittag abgezogen. Alles zählt als Mehrarbeit${s.zk.samstagBonus ? ' (läuft es ins Zeitkonto: +25 % Zeitzuschlag)' : ''}.</div>`;
    else if (w === 0) notes += '<div class="notice info">Sonntag: keine Brotzeit, ab 6 Std. 30 min Mittag. Alles zählt als Mehrarbeit.</div>';
    else if (halfD) notes += `<div class="notice info">${d.slice(5) === '12-24' ? 'Heiligabend' : 'Silvester'}: halber Arbeitstag (${D1(soll / 2)} Std.).</div>`;
    else if (ab && !ab.full) notes += `<div class="notice info">½ Tag ${C.TYPES[ab.type].label} eingetragen – Soll heute ${D1(soll / 2)} Std.</div>`;
    if (res && res.capped) notes += `<div class="notice danger">⚠ <div><b>Zeitverstoß:</b> mehr als 10 Std. gearbeitet (${nf(raw)} h). Gezählt werden nur 10 Std.</div></div>`;
    const pauseLbl = special ? `Wochenende: ${pause ? '30 min Mittag' : 'keine Pause'}` : `Pausen ${pause} min`;
    const modeLbl = ui.half ? '½ Urlaubstag' : 'normaler Tag';
    const live = `<button type="button" class="worked" data-act="manH" title="Antippen: eigene Zeit vorgeben"><span class="k">Gearbeitet (Industriestunden)</span><span class="v num">${res ? H(res.hours) : '– h'}</span></button>
      ${notes}
      <button class="btn mt" data-act="saveEntry" ${!res || blocked ? 'disabled' : ''}>${entry ? 'Eintrag aktualisieren' : 'Zeit speichern'}</button>`;
    const tiles = targets.map((t) => { const at = C.leaveAt(ui.start, pauseFor(t), t); return `<button type="button" class="tile ${targets.length === 1 ? 'single' : ''} ${at && at === ui.end ? 'on' : ''}" data-act="setEnd" data-t="${at || ''}" ${at ? '' : 'disabled'}><div class="k">${D1(t)} Std.</div><div class="v num">${at ?? '–'}</div></button>`; }).join('');
    return { s, d, w, special, soll, live, tiles, pauseFor, summary: `${pauseLbl} · ${modeLbl}` };
  }
  function updateFA() {
    if (ui.tab !== 'feierabend') return;
    recompute();
    const f = faParts();
    const a = document.getElementById('fa-live'), b = document.getElementById('fa-tiles'), c = document.getElementById('fa-sum');
    if (a) a.innerHTML = f.live; if (b) b.innerHTML = f.tiles; if (c) c.textContent = f.summary;
  }
  function pageFeierabend() {
    const { s, d, w, special, soll, live, tiles, summary } = faParts();
    return `${ampel()}
    <div class="fa-grid"><div class="fa-l">
    <section class="card">
      <label class="label" for="work-date">Arbeitstag</label>
      <button class="datebtn" id="work-date" data-act="pickDate"><span>${d === today ? `Heute · ${WD[w]}. ${dShort(d)}` : dLong(d)}</span>${I.cal.replace('<svg', '<svg width="20" height="20"')}</button>
      <div class="grid2 mt">
        <div><label class="label" for="work-start">Beginn</label><input id="work-start" class="field big" type="time" value="${esc(ui.start)}" data-bind="start"></div>
        <div><label class="label" for="work-end">Ende (Wunsch)</label><input id="work-end" class="field big" type="time" value="${esc(ui.end)}" data-bind="end"></div>
      </div>
      <div id="fa-live">${live}</div>
    </section>
    </div><div class="fa-r">
    <section class="card">
      <h2>Gehen um … <span class="xs muted" style="text-transform:none;letter-spacing:0;font-weight:500">· antippen übernimmt die Zeit</span></h2>
      <div class="tiles" id="fa-tiles">${tiles}</div>
    </section>
    <details class="fold" ${ui.foldOpen ? 'open' : ''} data-fold="foldOpen">
      <summary><span id="fa-sum">${summary}</span>${I.chev}</summary>
      <div class="body">
        <div class="minirow">
          <button class="chip" aria-pressed="${ui.bz && !ui.half}" data-act="toggle" data-k="bz" ${special || ui.half ? 'disabled' : ''}>Brotzeit ${s.arbeit.brotzeit}</button>
          <button class="chip" aria-pressed="${ui.mi && !ui.half}" data-act="toggle" data-k="mi" ${special || ui.half ? 'disabled' : ''}>Mittag ${s.arbeit.mittag}</button>
        </div>
        <label class="switch mt-s"><span><b>Halbtags Urlaub</b><br><span class="xs muted">${D1(soll / 2)} Std. arbeiten + Brotzeit, ½ Tag Tarifurlaub wird abgezogen</span></span><input type="checkbox" data-act="half" ${ui.half ? 'checked' : ''} ${special ? 'disabled' : ''}></label>
      </div>
    </details>
    </div></div>`;
  }

  // ---------- Seite: Mehrarbeit ----------
  /** Schlichte Aufstellung: wie sich die Mehrarbeit zusammensetzt (Stunden + €) */
  function zusTable(p, mehr, nach = 0) {
    if (!(mehr > 0)) return '';
    const show = S().lohn.zeigen;
    return `<div class="zus">
      <div class="zr"><span>Mehrarbeit${nach > 0 ? ` <span class="badge nach">${H(nach)} nachbeantragt</span>` : ''}</span><b class="num">${H(mehr)}</b>${show ? `<span class="num">${EUR(p.base)}</span>` : ''}</div>
      <div class="zr sub"><span>Zuschlag 25 %</span><b class="num">${H(p.h25)}</b>${show ? `<span class="num">${EUR(p.z25)}</span>` : ''}</div>
      ${p.h50 > 0 ? `<div class="zr sub"><span>Zuschlag 50 %</span><b class="num">${H(p.h50)}</b>${show ? `<span class="num">${EUR(p.z50)}</span>` : ''}</div>` : ''}
      ${show ? `<div class="zr tot"><span>Gesamt brutto</span><b></b><span class="num">${EUR(p.total)}</span></div>` : ''}
    </div>`;
  }
  function weekStats(w) {
    const es = w.days.filter((x) => x.entry && !(x.absence && x.absence.full));
    if (!es.length) return null;
    const st0 = es.map((x) => C.toMin(x.entry.start)), en = es.map((x) => { let e = C.toMin(x.entry.end); const s0 = C.toMin(x.entry.start); if (e < s0) e += 1440; return e; });
    const avg = (a) => a.reduce((p, c) => p + c, 0) / a.length;
    const longest = es.reduce((a, b) => (b.entry.hours > a.entry.hours ? b : a));
    return { es, st0, en, avgStart: avg(st0), avgEnd: avg(en), avgDur: avg(es.map((x) => x.entry.hours)), longest };
  }
  function weekChart(w, ws) {
    const s = S();
    const lo = Math.floor(Math.min(...ws.st0) / 60) * 60 - 30, hi = Math.ceil(Math.max(...ws.en) / 60) * 60 + 30;
    const W = 320, rowH = 22, top = 18, left = 34;
    const x = (m) => left + ((m - lo) / (hi - lo)) * (W - left - 6);
    const h = top + ws.es.length * rowH + 6;
    let grid = '';
    for (let m = Math.ceil(lo / 60) * 60; m <= hi; m += 60) grid += `<line x1="${x(m)}" x2="${x(m)}" y1="${top - 4}" y2="${h - 4}" stroke="currentColor" stroke-opacity=".12"/><text x="${x(m)}" y="11" font-size="9" text-anchor="middle" fill="currentColor" fill-opacity=".55">${String((m / 60) % 24).padStart(2, '0')}</text>`;
    const soll = C.tagessoll(s);
    const rows = ws.es.map((d, i) => {
      const y = top + i * rowH;
      const a = ws.st0[i], b = ws.en[i];
      const sollEnd = d.target > 0 ? a + d.target * 60 + (d.entry.pause || 0) : null;
      return `<text x="2" y="${y + 13}" font-size="10" font-weight="700" fill="currentColor">${WD[C.dow(d.date)]}</text>
        <rect x="${x(a)}" y="${y + 3}" width="${Math.max(2, x(Math.min(b, sollEnd ?? a)) - x(a))}" height="14" rx="4" fill="var(--primary)" opacity=".3"/>
        ${sollEnd !== null && b > sollEnd ? `<rect x="${x(sollEnd)}" y="${y + 3}" width="${x(b) - x(sollEnd)}" height="14" rx="4" fill="var(--primary)"/>` : ''}
        ${sollEnd === null ? `<rect x="${x(a)}" y="${y + 3}" width="${x(b) - x(a)}" height="14" rx="4" fill="var(--primary)"/>` : ''}
        <circle cx="${x(a)}" cy="${y + 10}" r="3" fill="var(--card)" stroke="var(--fg)" stroke-width="1.5"/><circle cx="${x(b)}" cy="${y + 10}" r="3" fill="var(--fg)"/>`;
    }).join('');
    const avgLine = `<line x1="${x(ws.avgStart)}" x2="${x(ws.avgStart)}" y1="${top}" y2="${h - 6}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="3 3"/><line x1="${x(ws.avgEnd)}" x2="${x(ws.avgEnd)}" y1="${top}" y2="${h - 6}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="3 3"/>`;
    // Dauer-Balken
    const maxD = Math.max(10, ...ws.es.map((d) => d.entry.hours));
    const bw = 300, bh = 90;
    const colW = bw / Math.max(5, ws.es.length);
    const by = (v) => bh - 14 - (v / maxD) * (bh - 24);
    const bars = ws.es.map((d, i) => { const v = d.entry.hours; const cx = i * colW + colW / 2; return `<rect x="${cx - colW * 0.3}" y="${by(v)}" width="${colW * 0.6}" height="${bh - 14 - by(v)}" rx="4" fill="var(--primary)" opacity="${v > (d.target || 0) ? 1 : 0.35}"/><text x="${cx}" y="${by(v) - 3}" font-size="9.5" text-anchor="middle" font-weight="700" fill="currentColor">${nf(v, 1)}</text><text x="${cx}" y="${bh - 2}" font-size="9.5" text-anchor="middle" fill="currentColor" fill-opacity=".6">${WD[C.dow(d.date)]}</text>`; }).join('');
    return `<div class="anal">
      <div class="label">Kommen &amp; Gehen</div>
      <svg viewBox="0 0 ${W} ${h}" width="100%" style="color:var(--fg)">${grid}${avgLine}${rows}</svg>
      <div class="legend"><span><i style="background:var(--card);border:1.5px solid var(--fg);border-radius:50%"></i>Kommen</span><span><i style="background:var(--fg);border-radius:50%"></i>Gehen</span><span><i style="background:var(--primary)"></i>über Soll</span><span>– – Durchschnitt</span></div>
      <div class="label mt">Stunden pro Tag</div>
      <svg viewBox="0 0 ${bw} ${bh}" width="100%" style="color:var(--fg)"><line x1="0" x2="${bw}" y1="${by(soll)}" y2="${by(soll)}" stroke="currentColor" stroke-opacity=".35" stroke-dasharray="4 3"/><text x="${bw}" y="${by(soll) - 3}" font-size="9" text-anchor="end" fill="currentColor" fill-opacity=".55">Soll ${D1(soll)} h</text>${bars}</svg>
      <div class="grid2 stats">
        <div><span>Ø Kommen</span><b>${minToClock(ws.avgStart)}</b></div><div><span>Ø Gehen</span><b>${minToClock(ws.avgEnd)}</b></div>
        <div><span>Ø Dauer</span><b>${nf(ws.avgDur, 1)} h</b></div><div><span>Längster</span><b>${WD[C.dow(ws.longest.date)]} ${nf(ws.longest.entry.hours, 1)}</b></div>
      </div>
    </div>`;
  }
  function weekCard(w, prev) {
    const s = S(), show = s.lohn.zeigen;
    const open = !!ui.open[w.monday];
    const maxH = 11;
    const pct = (h) => `${Math.max(0, Math.min(100, (h / maxH) * 100))}%`;
    if (!w.days.some((x) => x.entry)) {
      const ab = w.days.filter((x) => x.absence && !x.absence.fromEntry);
      const types = [...new Set(ab.map((x) => x.absence.type))];
      return `<section class="card" style="padding:12px 16px"><div class="between"><div><h3 style="font-size:24px">KW ${w.kw} <span class="kwr">${dShort(w.monday)}–${dShort(w.sunday)}</span></h3></div><div class="row" style="gap:6px;flex-wrap:wrap;justify-content:flex-end">${types.map((t) => `<span class="badge"><span class="tdot ${t}"></span>${C.TYPES[t].label} · ${D1(ab.filter((x) => x.absence.type === t).reduce((a, x) => a + x.absence.units, 0))} T</span>`).join('')}${w.zkChange ? `<span class="badge">${sH(w.zkChange)} ZK</span>` : ''}</div></div></section>`;
    }
    const days = w.days.map((day) => {
      const d = day.date, wd = C.dow(d), e = day.entry, ab = day.absence;
      if ((wd === 0 || wd === 6) && !e) return '';
      let bar, dv = '<span class="dv"></span>';
      if (ab && ab.full && !ab.fromEntry) bar = `<div class="bar abs" style="background:var(--c-${ab.type})">${C.TYPES[ab.type].label}${ab.type === 'zk' ? ` · −${H(ab.units * C.tagessoll(s))}` : ''}</div>`;
      else if (e) {
        const t = day.target, over = e.hours - t;
        bar = `<div class="bar"><div class="f" style="width:${pct(Math.min(e.hours, t || e.hours))}"></div>${t > 0 && over > 0 ? `<div class="o" style="left:${pct(t)};width:${pct(over)}"></div>` : ''}${t === 0 ? `<div class="o" style="left:0;width:${pct(e.hours)};border-radius:7px"></div>` : ''}${t > 0 && over < 0 ? `<div class="u" style="left:${pct(e.hours)};width:${pct(-over)}"></div>` : ''}${t > 0 ? `<div class="s" style="left:${pct(t)}"></div>` : ''}<div class="t">${esc(e.start)}–${esc(e.end)}${e.half ? ' · ½U' : ''}${e.capped ? ' · ⚠' : ''}</div></div>`;
        dv = `<span class="dv ${day.delta > 0 ? 'pos' : day.delta < 0 ? 'neg' : ''}">${sH(day.delta)}</span>`;
      } else if (day.holiday) bar = `<div class="bar hol">🎉 ${esc(day.holiday)}</div>`;
      else if (ab && !ab.full) bar = `<div class="bar abs" style="background:var(--c-${ab.type});opacity:.7">½ ${C.TYPES[ab.type].label}</div>`;
      else bar = '<div class="bar empty"></div>';
      return `<div class="day" ${e ? `data-act="dayMenu" data-date="${d}"` : ''}><div class="wd">${WD[wd]}<small>${dShort(d)}</small></div>${bar}${dv}</div>${wd === 6 && e ? satBonus(w) : ''}`;
    }).join('');
    const p = w.pay;
    const right = w.mehr > 0 ? (show ? EUR(p.total) : sH(w.mehr)) : w.zkChange ? `<span style="color:var(--c-zk)">${sH(w.zkChange)} ZK</span>` : '';
    const ws = open ? weekStats(w) : null;
    const diff = prev ? w.mehr - prev.mehr : null;
    return `<section class="card">
      <div class="wk-head" data-act="openWeek" data-w="${w.monday}">
        <div><h3>KW ${w.kw} <span class="kwr">${dShort(w.monday)}–${dShort(w.sunday)}</span></h3></div>
        <span class="big-r num">${right}</span>
      </div>
      <div class="kpis">
        <div class="kpi"><div class="k">Gearbeitet</div><div class="v num">${H(w.worked)}</div></div>
        <div class="kpi"><div class="k">Mehrarbeit</div><div class="v num acc">${H(w.mehr)}</div></div>
        <div class="kpi"><div class="k">Zeitkonto</div><div class="v num">${sH(w.zkChange)}</div></div>
      </div>
      ${zusTable(w.pay, w.mehr, w.mehrNach)}
      <div class="days">${days}</div>
      <button class="morebtn" data-act="openWeek" data-w="${w.monday}">${open ? 'Diagramme ausblenden ▲' : 'Diagramme ▼'}</button>
      ${open && ws ? `${weekChart(w, ws)}
        ${diff !== null ? `<p class="xs muted mt-s">Mehrarbeit ggü. Vorwoche (KW ${prev.kw}): <b class="${diff > 0 ? 'pos' : diff < 0 ? 'neg' : ''}">${sH(diff)}</b></p>` : ''}
        ${w.offset > 0 ? `<p class="xs muted mt-s">${H(w.offset)} Plus dieser Woche wurden mit dem Zeitkonto-Tag verrechnet (zählen nicht als Mehrarbeit).</p>` : ''}
` : ''}
    </section>`;
  }
  /** Samstag-Bonus: schmale Zeile direkt unter dem Samstag – nur wenn Bonus fürs Zeitkonto gewährt wurde */
  function satBonus(x) {
    if (!(x.bonus > 0)) return '';
    const sm = x.satMehr || 0, sz = x.satZK || x.bonus / 0.25, tot = sm + sz + x.bonus;
    const pct = (v) => `${(v / tot) * 100}%`;
    return `<div class="satb"><div class="satb-bar">${sm > 0 ? `<i class="b0" style="width:${pct(sm)}"></i>` : ''}<i class="b1" style="width:${pct(sz)}"></i><i class="b2" style="width:${pct(x.bonus)}"></i></div>
      <div class="satb-t">🎁 ${sm > 0 ? `${H(sm)} MA · ` : ''}${H(sz)} ZK · <b>+${H(x.bonus)} Bonus</b></div></div>`;
  }
  function monthCard(m) {
    const show = S().lohn.zeigen, p = m.pay;
    const K = m.kontingent + m.nach;
    const usedPct = K ? Math.min(100, (m.used / K) * 100) : 0;
    return `<section class="card">
      <div class="between"><h3>${monthName(m.month)}</h3><span class="big-r num">${show ? EUR(p.total) : H(m.mehr)}</span></div>
      <div class="kpis">
        <div class="kpi"><div class="k">Gearbeitet</div><div class="v num">${H(m.worked)}</div></div>
        <div class="kpi"><div class="k">Mehrarbeit</div><div class="v num acc">${H(m.mehr)}</div></div>
        <div class="kpi"><div class="k">Zeitkonto</div><div class="v num">${sH(m.zkChange)}</div></div>
      </div>
      ${zusTable(p, m.mehr, m.mehrNach)}
      ${K ? `<div class="mt"><div class="xs muted">MEA-Kontingent ${H(m.used)} von ${H(K)}${m.nach ? ` · inkl. <span class="badge nach">${H(m.nach)} nachbeantragt</span>` : ''}</div><div class="progress mt-s"><i style="width:${usedPct}%"></i></div></div>` : ''}
      <p class="xs muted mt-s">${m.days} Tage erfasst · Zuschläge werden je Woche berechnet</p>
    </section>`;
  }
  function yearView() {
    const y = ui.year;
    const ms = Array.from({ length: 12 }, (_, i) => calc.months.get(`${y}-${String(i + 1).padStart(2, '0')}`) || null);
    const tot = ms.reduce((a, m) => { if (m) { a.worked += m.worked; a.mehr += m.mehr; a.zk += m.zkChange; a.pay += m.pay.total; a.h25 += m.pay.h25; a.h50 += m.pay.h50; a.z25 += m.pay.z25; a.z50 += m.pay.z50; a.days += m.days; a.nach += m.nach; } return a; }, { worked: 0, mehr: 0, zk: 0, pay: 0, h25: 0, h50: 0, z25: 0, z50: 0, days: 0, nach: 0 });
    const max = Math.max(1, ...ms.map((m) => (m ? Math.max(m.mehr, Math.max(0, m.zkChange)) : 0)));
    return `<section class="card">
      <div class="between"><button class="iconbtn" data-act="year" data-d="-1">${I.left}</button><h3>Jahr ${y}</h3><button class="iconbtn" data-act="year" data-d="1">${I.right}</button></div>
      <div class="kpis">
        <div class="kpi"><div class="k">Gearbeitet</div><div class="v num">${H(tot.worked)}</div></div>
        <div class="kpi"><div class="k">Mehrarbeit</div><div class="v num acc">${H(tot.mehr)}</div></div>
        <div class="kpi"><div class="k">Ins Zeitkonto</div><div class="v num">${sH(tot.zk)}</div></div>
      </div>
      <div class="chart">${ms.map((m, i) => `<div class="c" title="${MON[i]}"><b style="height:${m ? (m.mehr / max) * 100 : 0}%"></b><b class="zk" style="height:${m && m.zkChange > 0 ? (m.zkChange / max) * 100 : 0}%;opacity:.7"></b><span>${MON[i].slice(0, 1)}</span></div>`).join('')}</div>
      <div class="legend"><span><i style="background:var(--primary)"></i>Mehrarbeit</span><span><i style="background:var(--c-zk)"></i>ins Zeitkonto</span></div>
      ${zusTable({ h25: tot.h25, h50: tot.h50, base: tot.pay - tot.z25 - tot.z50, z25: tot.z25, z50: tot.z50, total: tot.pay }, tot.mehr, tot.nach)}
      <p class="xs muted mt-s">${tot.days} Arbeitstage erfasst</p>
    </section>
    ${statsCard(y)}`;
  }
  function statsCard(y) {
    const t = C.yearStats(st, calc, y, vac);
    if (!t.arbeitstage && !t.krank && !t.urlaub) return '';
    const clk = (m) => (m === null || m === undefined ? '–' : `${String(Math.floor(m / 60) % 24).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`);
    const st1 = (icon, k, v, sub = '') => `<div class="stat"><div class="sk"><span class="si">${icon}</span>${k}</div><div class="sv num">${v}</div>${sub ? `<div class="ss">${sub}</div>` : ''}</div>`;
    return `<section class="card"><h2>Statistik ${y}</h2><div class="stats">
      ${st1('📅', 'Arbeitstage', `${t.arbeitstage}`, `von ${t.sollTage} möglichen · ${t.feiertage} Feiertage`)}
      ${st1('⏱️', 'Ø pro Arbeitstag', H(t.schnitt), `${clk(t.beginn)} – ${clk(t.ende)} im Schnitt`)}
      ${t.topWeek ? st1('🏆', 'Stärkste Woche', H(t.topWeek.hours), `KW ${t.topWeek.kw} · ${dShort(t.topWeek.monday)}–${dShort(t.topWeek.sunday)}`) : ''}
      ${t.longest ? st1('💪', 'Längster Tag', H(t.longest.hours), `${WD[C.dow(t.longest.date)]} ${dShort(t.longest.date)}`) : ''}
      ${t.topMonth ? st1('🔥', 'Meiste Mehrarbeit', H(t.topMonth.mehr), MON[Number(t.topMonth.month.slice(5, 7)) - 1]) : ''}
      ${t.earliest ? st1('🌅', 'Frühester Start', clk(t.earliest.min), `${WD[C.dow(t.earliest.date)]} ${dShort(t.earliest.date)}`) : ''}
      ${t.latest ? st1('🌙', 'Spätester Feierabend', clk(t.latest.min), `${WD[C.dow(t.latest.date)]} ${dShort(t.latest.date)}`) : ''}
      ${st1('🛠️', 'Samstage', `${t.samstage}`, `${H(t.samstagH)} gearbeitet`)}
      ${st1('🤒', 'Krankheitstage', D1(t.krank), 'in Summe')}
      ${st1('🌴', 'Frei genommen', D1(t.urlaub), 'Urlaub, ZK, FZA, T-Zug, Sonder')}
      ${t.kurz ? st1('📉', 'Kurzarbeit', D1(t.kurz), 'Tage') : ''}
      ${st1('☕', 'Pausen gesamt', H(t.pauseH), `${t.over9} Tage über 9 h${t.capped ? ` · ${t.capped}× 10-h-Deckel` : ''}`)}
    </div></section>
    ${t.arbeitstage ? (() => {
      const km = Number(S().steuer.km) || 0, weg = km * 2 * t.arbeitstage;
      return `<section class="card"><h2>Just for fun 🎉</h2><div class="stats fun">
        ${st1('🚽', 'Zeit auf dem Klo', H(t.arbeitstage * 0.25), '15 min pro Arbeitstag')}
        ${st1('☕', 'Kaffee getrunken', `${nf(t.arbeitstage * 2, 0)} Tassen`, `≈ ${nf(t.arbeitstage * 2 * 0.2, 0)} Liter`)}
        ${st1('⏰', 'Wecker überlebt', `${t.arbeitstage}×`, 'davon ehrlich gern: keine Angabe')}
        ${st1('👋', '„Moin!“ gesagt', `${nf(t.arbeitstage * 6, 0)}×`, '≈ 6 Kollegen am Tag')}
        ${st1('🎬', 'So viele Filme', `${nf(t.stunden / 2, 0)}`, 'hättest du stattdessen schauen können')}
        ${st1('🍝', 'Mittagspausen', `${t.arbeitstage}`, `= ${H(t.pauseH)} Futter-Zeit`)}
        ${weg ? st1('🚗', 'Arbeitsweg', `${nf(weg, 0)} km`, `${nf((weg / 40075) * 100, 1)} % einmal um die Erde`) : st1('📺', 'Serien-Staffeln', `${nf(t.stunden / 10, 0)}`, 'à 10 Stunden – nur so als Vergleich')}
        ${st1('🏖️', 'Wochenenden verdient', `${Math.floor(t.arbeitstage / 5)}`, 'jedes einzelne!')}
      </div></section>`;
    })() : ''}`;
  }
  function pageMehrarbeit() {
    const s = S();
    const m = ui.kmonth;
    const k = kontInfo(m);
    const mm = calc.months.get(m);
    const isCur = m === C.ym(today);
    let avg = '';
    if (isCur && k.has) {
      const end = `${m}-${String(new Date(Number(m.slice(0, 4)), Number(m.slice(5, 7)), 0).getDate()).padStart(2, '0')}`;
      // Ist heute schon eine Zeit eingetragen, gilt der Tag als erledigt (seine Mehrarbeit steckt schon in „Geleistet“)
      const heuteFertig = !!st.entries[today];
      const rest = C.workdaysBetween(heuteFertig ? C.addDays(today, 1) : today, end, opt(), (d) => !!absAt(d)).length;
      avg = k.open <= 0 ? '<p class="xs muted mt-s" style="text-align:center">Mehrarbeit erschöpft – ab sofort Befüllung Zeitkonto</p>' : rest ? `<p class="small mt-s"><b class="pos">Noch Ø ${nf(k.open / rest)} Std. Mehrarbeit pro Arbeitstag</b><br><span class="xs muted">${rest} verbleibende Arbeitstage im ${MON[Number(m.slice(5, 7)) - 1]} (ohne Feiertage & Urlaub, ${heuteFertig ? 'ab morgen' : 'inkl. heute'})</span></p>` : '<p class="small mt-s muted">Keine Arbeitstage mehr in diesem Monat.</p>';
    }
    const z = calc.zk;
    const curK = kontInfo();
    const showNach = z > s.zk.max && curK.open <= 0;
    const nachList = st.nach.slice().sort((a, b) => (a.month < b.month ? 1 : -1));
    let body = '';
    if (ui.view === 'woche') {
      // Wochen mit erfassten Zeiten immer (auch im Voraus eingetragene); reine Urlaubswochen erst, wenn ihre KW begonnen hat
      // angezeigt werden nur KWs, die (ganz oder teilweise) im oben gewählten Monat liegen
      const all = calc.weeks.filter((w) => w.days.some((d) => d.entry) || (w.monday <= today && w.days.some((d) => d.absence && !d.absence.fromEntry)));
      const shown = all.filter((w) => w.monday <= `${m}-31` && w.sunday >= `${m}-01`);
      body = shown.length ? shown.map((w) => { const p = all[all.indexOf(w) - 1]; return weekCard(w, p && p.days.some((x) => x.entry) ? p : null); }).reverse().join('') : `<p class="empty">Keine KW mit Einträgen im ${monthName(m)}.</p>`;
    } else if (ui.view === 'monat') {
      const ms = [...calc.months.values()].filter((x) => x.days || x.weeks.some((w) => w.mehr || w.zkChange)).sort((a, b) => (a.month < b.month ? 1 : -1));
      body = ms.length ? ms.map(monthCard).join('') : '<p class="empty">Noch keine Monate mit Einträgen.</p>';
    } else body = yearView();
    const fehlt = [];
    if (!k.has && !st.nach.some((n) => n.month === m)) fehlt.push(`MEA-Kontingent für ${MON[Number(m.slice(5, 7)) - 1]} (Feld hier drunter)`);
    if (!Number(s.lohn.grundlohn) && !Number(s.lohn.stundenlohn)) fehlt.push('Grundlohn bzw. Stundenlohn (für die €-Beträge)');
    if (!s.zk.datum) fehlt.push('Zeitkonto-Stand');
    const fehltNote = fehlt.length ? `<div class="notice warn" style="margin:0 0 14px"><div><b>Damit alles stimmt, fehlen noch:</b><ul style="margin:4px 0 0;padding-left:18px">${fehlt.map((x) => `<li>${x}</li>`).join('')}</ul>${fehlt.some((x) => !x.startsWith('MEA')) ? `<button class="btn sm soft mt-s" data-act="goSet" data-sec="${!s.zk.datum && Number(s.lohn.grundlohn) ? 'mehrarbeit' : 'verdienst'}">Zu den Einstellungen</button>` : ''}</div></div>` : '';
    return `<div class="between"><h1>Mehrarbeit</h1><button class="iconbtn" data-act="eye" title="Lohn ein-/ausblenden">${s.lohn.zeigen ? I.eye : I.eyeoff}</button></div>
    ${fehltNote}
    <section class="card kcard">
      <div class="krow"><button class="iconbtn sm" data-act="kmonth" data-d="-1">${I.left}</button><b>${monthName(m)}</b><button class="iconbtn sm" data-act="kmonth" data-d="1">${I.right}</button></div>
      ${st.kontingent[m] !== undefined && !ui.kEdit
        ? `<div class="ktrio"><div><span>Geleistet</span><b class="num">${H(mm ? mm.mehr : 0)}</b></div><button class="mid" data-act="kEdit" title="Kontingent korrigieren"><span>MEA-Kontingent ✎</span><b class="num">${H(Number(st.kontingent[m]) || 0)}</b></button><div><span>Offen</span><b class="num acc">${k.has ? H(Math.max(0, k.open)) : '–'}</b></div></div>`
        : `<div class="kline"><label for="kont">MEA-Kontingent (h)</label><input id="kont" class="field sm" inputmode="decimal" placeholder="z. B. 20" value="${deNum(st.kontingent[m] ?? '')}" data-kont="${m}"><button class="btn sm" data-act="kDone">OK</button></div>
      <div class="kmini"><span>Geleistet <b class="num">${H(mm ? mm.mehr : 0)}</b></span><span>Offen <b class="num acc">${k.has ? H(Math.max(0, k.open)) : '–'}</b></span></div>`}
      ${k.has ? `<div class="progress thin"><i style="width:${Math.min(100, (k.used / k.k) * 100)}%"></i></div>` : '<p class="hint" style="margin:6px 0 0">Ohne Kontingent laufen alle Überstunden ins Zeitkonto.</p>'}
      ${avg}
      ${z > s.zk.max ? `<div class="notice danger">⚠ <div><b>Vorsicht, Stundenkonto voll!</b> Zeitkonto ${sH(z)} – es wird weiter mitgezählt.</div></div>` : ''}
    </section>
    <div class="nachmini">
      <label class="switch sm"><span>Mehrarbeit Nachtrag?${showNach ? ' <span class="xs" style="color:var(--warn)">· Kontingent erschöpft, Zeitkonto über ' + s.zk.max + ' h</span>' : ''}</span><input type="checkbox" data-act="nachToggle" ${ui.nachOn ? 'checked' : ''}></label>
      ${ui.nachOn ? `<div class="nachin"><input class="field sm" id="nachH" inputmode="decimal" placeholder="genehmigte Stunden"><button class="btn sm" data-act="addNach">Eintragen</button></div><p class="xs muted" style="margin:4px 0 0">Zählt ins Kontingent ${monthName(C.ym(today))} und als Mehrarbeit (hervorgehoben).</p>` : ''}
    </div>
    ${nachList.length ? `<section class="card"><h2>Nachbeantragt</h2><div class="list">${nachList.map((n) => `<div class="li"><span class="badge nach">${H(num(n.hours))}</span><span class="grow">${monthName(n.month)}<br><span class="xs muted">eingetragen ${dShort(n.date)}${n.date.slice(0, 4)}</span></span><button class="btn sm danger" data-act="delNach" data-id="${n.id}">Löschen</button></div>`).join('')}</div></section>` : ''}
    <div class="seg" style="margin-bottom:14px">${[['woche', 'Wochen'], ['monat', 'Monate'], ['jahr', 'Jahr']].map(([kk, l]) => `<button aria-pressed="${ui.view === kk}" data-act="view" data-v="${kk}">${l}</button>`).join('')}</div>
    ${body}
    <p class="xs muted onbg" style="text-align:center">Mehrarbeit ab ${D1(C.tagessoll(s))} Std./Tag · Samstag komplett · Zuschläge je Woche: erste 6 h +25 %, danach +50 % · Tag antippen zum Löschen</p>`;
  }

  // ---------- Seite: Urlaub ----------
  function typeAvail(type, y) {
    const v = vac[y] || {};
    if (type === 'tarif') return `${D1(tarifFrei(y).frei)} Tage frei`;
    if (type === 'zk') return `${sH(calc.zkPlanned)} ≈ ${Math.floor(calc.zkPlanned / calc.soll)} Tage`;
    if (type === 'fza') return `${H(calc.fzaPlanned, 2)} ≈ ${Math.floor(calc.fzaPlanned / calc.soll)} Tage`;
    if (type === 'tzug') return `${D1(v.tzugRest ?? C.yearCfg(S(), y).tzug)} Tage frei`;
    if (type === 'krank') return `${D1(v.krank || 0)} Tage in ${y}`;
    if (type === 'kurz') return `${D1(v.kurz || 0)} Tage in ${y}`;
    return `${D1(v.sonder || 0)} Tage genommen`;
  }
  /** Monatskalender (mit KW-Spalte) – für Urlaub und Datumsauswahl */
  function monthGrid(m, cellFn) {
    const start = C.monday(`${m}-01`);
    let html = `<div class="cal kwcal"><div class="wh">KW</div>${['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'].map((x) => `<div class="wh">${x}</div>`).join('')}`;
    for (let r = 0; r < 6; r++) {
      const mon = C.addDays(start, r * 7);
      if (r > 3 && mon.slice(0, 7) !== m) break;
      html += `<div class="kwc">${C.isoWeek(mon)}</div>`;
      for (let i = 0; i < 7; i++) html += cellFn(C.addDays(mon, i));
    }
    return html + '</div>';
  }
  function dayCell(d, m, act) {
    const s = S();
    const a = calc.absMap.get(d);
    const hol = C.holidayName(d, opt());
    const wd = C.dow(d);
    const cls = ['cd'];
    if (d.slice(0, 7) !== m) cls.push('out');
    if (wd === 0 || wd === 6) cls.push('we');
    if (hol) cls.push('hol');
    if (a) { cls.push(`t-${a.type}`); if (!a.full) cls.push('half'); }
    else if (C.halfDay(d, s) && wd > 0 && wd < 6) cls.push('hd');
    if (d === today) cls.push('today');
    if (act === 'day') {
      const sel = ui.sel;
      if (sel && (d === sel.from || d === sel.to)) cls.push('sel');
      if (sel && sel.to && d > sel.from && d < sel.to) cls.push('inr');
    } else if (d === ui.date) cls.push('sel');
    const mark = a ? C.TYPES[a.type].short : hol ? 'FT' : '';
    return `<button class="${cls.join(' ')}" data-act="${act}" data-d="${d}" title="${esc(hol || (a ? C.TYPES[a.type].label : ''))}">${Number(d.slice(8))}${mark ? `<span class="m">${mark}</span>` : ''}${st.entries[d] && !(a && a.full) ? '<span class="w"></span>' : ''}</button>`;
  }
  function pageUrlaub() {
    const s = S(), y = ui.vyear, v = vac[y] || {};
    const cfg = C.yearCfg(s, y);
    const tf = tarifFrei(y, y === curY ? today : `${y}-01-01`);
    const tarifBasis = v.hasStand ? v.stand : (v.anspruch ?? cfg.tarif) + (v.carryIn || 0);
    const tarifGen = v.hasStand ? (v.taken || 0) - (v.vorStand || 0) : v.taken || 0;
    const zkDays = v.zkDays || 0, fzaDays = v.fzaDays || 0;
    const tile = (cls, name, val, sub, side = '') => `<div class="b ${cls}"><div class="tn"><span class="tdot ${cls}"></span>${name}</div><div class="v num">${val}</div>${sub ? `<div class="s">${sub}</div>` : ''}${side ? `<div class="side">${side}</div>` : ''}</div>`;
    const m = ui.cal;
    // Einträge des Jahres
    const items = [];
    for (const a of st.absences) {
      if (a.to.slice(0, 4) < String(y) || a.from.slice(0, 4) > String(y)) continue;
      const days = C.workdaysBetween(a.from, a.to, opt());
      const n = days.reduce((acc, d) => acc + (calc.absMap.get(d) && calc.absMap.get(d).id === a.id ? calc.absMap.get(d).units : 0), 0);
      items.push({ ...a, n });
    }
    for (const [d, e] of Object.entries(st.entries)) if (e.half && d.slice(0, 4) === String(y) && !absAt(d)) items.push({ id: null, from: d, to: d, type: 'tarif', n: 0.5, note: '½ Tag (aus Arbeitszeit)' });
    items.sort((a, b) => (a.from < b.from ? -1 : 1));
    const sums = {};
    for (const it of items) sums[it.type] = (sums[it.type] || 0) + it.n;
    const ugTag = (C.monatsentgelt(s) / (Number(s.urlaub.ugTeiler) || 21.75)) * (Number(s.urlaub.ugFaktor) || 0);
    // Jahresüberblick als Mini-Kalender je Monat (Wochentage in Spalten, Tage mit Zahl)
    const nextQ = st.absences.some((a) => a.to >= `${y + 1}-01-01` && a.from <= `${y + 1}-03-31`);
    const rows = Array.from({ length: 12 }, (_, i) => [y, i + 1]).concat(nextQ ? [[y + 1, 1], [y + 1, 2], [y + 1, 3]] : []);
    let grid = '<div class="ymonths">';
    for (const [yy, mo] of rows) {
      const mm = `${yy}-${String(mo).padStart(2, '0')}`;
      if (yy !== y && mo === 1) grid += `<div class="ysep">${yy} · Resturlaub nutzbar bis 31.03.</div>`;
      const first = `${mm}-01`, dim = new Date(yy, mo, 0).getDate();
      let cnt = 0, cells = '';
      for (let i = 0; i < (C.dow(first) + 6) % 7; i++) cells += '<i></i>';
      for (let d = 1; d <= dim; d++) {
        const iso = `${mm}-${String(d).padStart(2, '0')}`;
        const a = calc.absMap.get(iso), wd = C.dow(iso), hol = C.holidayName(iso, opt());
        if (a) cnt += a.units;
        const c = a ? `t-${a.type}${a.full ? '' : ' half'}` : hol ? 'hol' : wd === 0 || wd === 6 ? 'we' : '';
        cells += `<i class="${c} ${iso === today ? 'td' : ''}" title="${dShort(iso)}${a ? ' · ' + C.TYPES[a.type].label : hol ? ' · ' + esc(hol) : ''}">${d}</i>`;
      }
      grid += `<button class="ymon ${cnt ? 'has' : ''}" data-act="calTo" data-m="${mm}"><div class="ymh"><b>${MON[mo - 1].slice(0, 3)}${yy !== y ? ` ${String(yy).slice(2)}` : ''}</b>${cnt ? `<span>${D1(cnt)} T</span>` : ''}</div><div class="ydays">${cells}</div></button>`;
    }
    grid += '</div>';
    // Liste nach Typ gruppiert
    const groups = Object.keys(C.TYPES).filter((t) => items.some((it) => it.type === t)).map((t) => {
      const list = items.filter((it) => it.type === t);
      const open = ui.vopen && t in ui.vopen ? ui.vopen[t] : list.length <= 4;
      return `<details class="tgroup" style="--tc:var(--c-${t})" ${open ? 'open' : ''} data-vt="${t}"><summary><span class="tdot ${t}"></span><b>${C.TYPES[t].label}</b><span class="grow"></span><span class="tsum">${D1(sums[t])} T</span><span class="xs muted">${list.length}×</span>${I.chev}</summary>
        ${list.map((it) => {
          const past = it.to < today, now = it.from <= today && it.to >= today;
          const extra = [];
          if (it.type === 'zk' || it.type === 'fza') extra.push(`−${H(it.n * calc.soll, 1)}`);
          if (it.type === 'tarif' && s.lohn.zeigen && ugTag) extra.push(`UG ${EUR(it.n * ugTag)}`);
          if (it.note) extra.push(esc(it.note));
          return `<div class="tl ${past ? 'past' : ''}"><span class="tlr">${it.from === it.to ? `${WD[C.dow(it.from)]} ${dShort(it.from)}` : `${WD[C.dow(it.from)]} ${dShort(it.from)} – ${WD[C.dow(it.to)]} ${dShort(it.to)}`}${now ? ' <span class="badge" style="background:var(--success);color:#fff">läuft</span>' : ''}${extra.length ? `<small>${extra.join(' · ')}</small>` : ''}</span><b class="tln">${D1(it.n)} T</b>${it.id ? `<button class="del" data-act="delAbs" data-id="${it.id}" aria-label="Löschen">✕</button>` : '<span style="width:30px"></span>'}</div>`;
        }).join('')}</details>`;
    }).join('');
    const bisHeute = (type) => { let n = 0; for (const [d, x] of calc.absMap) if (x.type === type && !x.fromEntry && d.startsWith(String(y)) && d <= today) n += x.units || 1; return n; };
    const verpl = calc.zkVerplant > 0 ? `<b class="neg">${H(calc.zkVerplant, 0)} verplant</b>` : '';
    return `<div class="between"><h1>Urlaub</h1><div class="row yearnav"><button class="iconbtn" data-act="vyear" data-d="-1">${I.left}</button><b>${y}</b><button class="iconbtn" data-act="vyear" data-d="1">${I.right}</button></div></div>
    <div class="bal">
      ${tile('tarif', 'Tarifurlaub', D1(Math.max(0, tf.offen)), tf.verplant > 0 ? `<span class="plan soft">(${D1(tf.verplant)} verplant)</span>` : '')}
      ${tile('zk', 'Zeitkonto', `${calc.zk < 0 ? '−' : ''}${H(Math.abs(calc.zk))}`, calc.zkVerplant > 0 ? `<span class="plan">${H(calc.zkVerplant)} geplant</span>` : '')}
      ${tile('fza', 'FZA-Konto', `${calc.fza < 0 ? '−' : ''}${H(Math.abs(calc.fza))}`, '')}
      ${tile('tzug', 'T-Zug', D1(Math.max(0, v.tzugRest ?? cfg.tzug)), '')}
      ${tile('sonder', 'Sonderurlaub', D1(bisHeute('sonder')), '')}
      ${tile('krank', 'Krank', D1(bisHeute('krank')), '')}
      ${s.kurz.aktiv || v.kurz ? tile('kurz', 'Kurzarbeit', D1(bisHeute('kurz')), '') : ''}
    </div>
    <section class="card">
      <div class="cal-head"><button class="iconbtn" data-act="cal" data-d="-1">${I.left}</button><h3>${monthName(m)}</h3><button class="iconbtn" data-act="cal" data-d="1">${I.right}</button></div>
      ${monthGrid(m, (d) => dayCell(d, m, 'day'))}
      <p class="hint" style="text-align:center">${ui.sel ? `Start: <b>${dShort(ui.sel.from)}</b> – jetzt Endtag tippen (gleicher Tag = 1 Tag) · <a href="#" data-act="selClear">abbrechen</a>` : 'Tippe Start- und Endtag, um Urlaub zu planen. Tippe auf einen Urlaubstag zum Bearbeiten.'}</p>
      <div class="legend" style="justify-content:center">${Object.entries(C.TYPES).filter(([kk]) => kk !== 'kurz' || s.kurz.aktiv || v.kurz).map(([kk, t]) => `<span><i class="tdot ${kk}"></i>${t.label}</span>`).join('')}<span><i style="background:repeating-linear-gradient(135deg,var(--secondary) 0 3px,var(--accent) 3px 6px)"></i>Feiertag</span></div>
    </section>
    <section class="card"><div class="between"><h2 style="margin:0">Jahresüberblick ${y}</h2><span class="xs muted">${D1(Object.values(sums).reduce((a2, b2) => a2 + b2, 0))} Tage frei</span></div>
      ${grid}
      <p class="xs muted" style="margin:6px 0 0">Monat antippen = Kalender springt dorthin</p>
      ${groups || '<p class="empty" style="color:var(--muted)">Für dieses Jahr ist noch nichts eingetragen.</p>'}
    </section>
    <section class="card"><h2>Urlaubsplanung an den Chef</h2>
      <p class="small muted">Alle geplanten freien Tage ab heute (ohne Krankheitstage) als fertige Mail – mit Kategorie und Anzahl Tage.</p>
      <button class="btn" data-act="vacMail">📧 Urlaubsplanung als Mail</button>
      ${!S().mail.an ? '<p class="hint">Tipp: Anrede, Mail-Adresse und deinen Namen unter Mehr → Urlaub & Konten hinterlegen.</p>' : ''}
    </section>`;
  }
  function openAbsenceSheet(from, to) {
    const s = S();
    const days = C.workdaysBetween(from, to, opt());
    const y = Number(from.slice(0, 4));
    const clash = days.filter((d) => absAt(d));
    const worked = days.filter((d) => st.entries[d]);
    const f = { type: 'tarif', half: false, note: '' };
    const ugTag = (C.monatsentgelt(s) / (Number(s.urlaub.ugTeiler) || 21.75)) * (Number(s.urlaub.ugFaktor) || 0);
    const cost = () => days.reduce((a, d) => a + (f.half && days.length === 1 ? Math.min(0.5, C.dayNeed(d, s)) : C.dayNeed(d, s)), 0);
    const draw = (el) => {
      const n = cost();
      const warn = [];
      const err = [];
      if (f.type === 'tarif') { const free = Math.max(0, tarifFrei(y, from).frei); if (n > free + 1e-9) warn.push(`Vorsicht: Urlaub vom nächsten Jahr muss verwendet werden – ${D1(n - free)} ${n - free === 1 ? 'Tag wird' : 'Tage werden'} von deinem Tarifurlaub ${y + 1} einbehalten (nur noch ${D1(free)} Tage frei in ${y}).`); }
      if (f.type === 'tzug') { const free = (vac[y] || {}).tzugRest ?? C.yearCfg(s, y).tzug; if (from.slice(0, 4) !== to.slice(0, 4)) err.push('T-Zug-Tage gelten nur innerhalb eines Kalenderjahres.'); if (n > free + 1e-9) err.push(`Das geht nicht: Nur noch ${D1(Math.max(0, free))} T-Zug-${free === 1 ? 'Tag' : 'Tage'} in ${y} frei – ins Minus geht T-Zug nicht.`); }
      if (f.type === 'zk' && calc.zkPlanned - n * calc.soll < s.zk.min) warn.push(`Zeitkonto ginge unter ${s.zk.min} h (${sH(calc.zkPlanned - n * calc.soll)}).`);
      if (f.type === 'fza' && calc.fzaPlanned - n * calc.soll < 0) warn.push(`FZA-Konto reicht nicht (${H(calc.fzaPlanned - n * calc.soll, 2)}).`);
      const hard = clash.length > 0 || !days.length || err.length > 0;
      el.innerHTML = `<h3>Urlaub eintragen</h3>
        <p class="small"><b>${from === to ? dLong(from) : `${dLong(from)} – ${dLong(to)}`}</b><br><span class="muted">${D1(n)} Urlaubstag${n === 1 ? '' : 'e'} (ohne Wochenende & Feiertage${days.some((d) => C.halfDay(d, s)) ? ', Heiligabend/Silvester als ½ Tag' : ''})</span></p>
        <div class="typepick mt">${Object.entries(C.TYPES).filter(([k]) => k !== 'kurz' || s.kurz.aktiv).map(([k, t]) => `<button aria-pressed="${f.type === k}" data-t="${k}"><span class="tdot ${k}"></span><span>${t.label}<small>${typeAvail(k, y)}</small></span></button>`).join('')}</div>
        ${days.length === 1 && ['tarif', 'zk'].includes(f.type) ? `<label class="switch mt-s"><span>Nur halber Tag</span><input type="checkbox" id="halfc" ${f.half ? 'checked' : ''}></label>` : ''}
        <div id="halfErr"></div>
        <input class="field mt-s" id="note" placeholder="Notiz (optional)" value="${esc(f.note)}">
        ${f.type === 'tarif' && s.lohn.zeigen && ugTag ? `<p class="small mt-s">Urlaubsgeld: <b>${EUR(n * ugTag)}</b> (${D1(n)} × ${EUR(ugTag)})</p>` : ''}
        ${f.type !== 'tarif' ? '<p class="xs muted mt-s">Bezahlt werden je Tag die Sollstunden ohne Zuschläge, kein Urlaubsgeld.</p>' : ''}
        ${f.type === 'zk' ? `<p class="xs muted">${days[0] && days[0] < today ? 'Liegt in der Vergangenheit: wird direkt vom Zeitkonto abgezogen.' : `Die Wochen-Sollzeit sinkt um ${H(calc.soll, 0)} je Tag: Plus dieser Woche wird zuerst mit dem Zeitkonto verrechnet, erst über ${D1(s.arbeit.wochenstunden)} h zählt Mehrarbeit.`}</p>` : ''}
        ${clash.length ? `<div class="notice danger">An ${clash.length} Tag(en) ist schon Urlaub eingetragen.</div>` : ''}
        ${!days.length ? '<div class="notice danger">Im Zeitraum liegt kein Arbeitstag.</div>' : ''}
        ${worked.length ? `<div class="notice warn">An ${worked.length} Tag(en) ist schon Arbeitszeit gespeichert – die wird für diese Tage nicht mehr gezählt.</div>` : ''}
        ${err.map((w) => `<div class="notice danger">${esc(w)}</div>`).join('')}${warn.map((w) => `<div class="notice warn">${esc(w)}</div>`).join('')}
        <div class="grid2 mt"><button class="btn ghost" data-act="close">Abbrechen</button><button class="btn" id="saveAbs" ${hard ? 'disabled' : ''}>Eintragen</button></div>`;
      el.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => { f.type = b.dataset.t; if (!['tarif', 'zk'].includes(f.type)) f.half = false; f.note = el.querySelector('#note').value; draw(el); }));
      const hc = el.querySelector('#halfc'); if (hc) hc.addEventListener('change', () => { f.half = hc.checked; f.note = el.querySelector('#note').value; draw(el); });
      el.querySelector('#saveAbs').addEventListener('click', () => {
        if (f.half && days.length === 1 && !['tarif', 'zk'].includes(f.type)) {
          el.querySelector('#halfErr').innerHTML = '<div class="notice danger">Ein halber Tag geht nur bei <b>Tarifurlaub</b> oder <b>Zeitkonto</b>.</div>';
          return;
        }
        const note = el.querySelector('#note').value.trim();
        const doSave = () => {
          const kmVor = C.kurzMonate(calc.absMap);
          st.absences.push({ id: uid(), created: Date.now(), from, to, type: f.type, half: f.half && days.length === 1 && ['tarif', 'zk'].includes(f.type), note });
          ui.sel = null; save(); sheetOnClose = null; closeSheet(); toast(`✓ ${C.TYPES[f.type].label} eingetragen`); render();
          if (f.type === 'kurz') kurzHinweis(days, kmVor);
        };
        const free = Math.max(0, tarifFrei(y, from).frei), n = cost();
        if (f.type === 'tarif' && n > free + 1e-9) {
          return confirmBox('Vorsicht', `Urlaub vom nächsten Jahr muss verwendet werden: <b>${D1(n - free)} ${n - free === 1 ? 'Tag' : 'Tage'}</b> ${n - free === 1 ? 'wird' : 'werden'} direkt von deinem Tarifurlaub ${y + 1} einbehalten. Trotzdem eintragen?`, `Ja, aus ${y + 1} nehmen`, doSave, false);
        }
        doSave();
      });
    };
    sheetOnClose = () => { ui.sel = null; render(); };
    sheet('', draw);
  }
  function openAbsenceInfo(d) {
    const a = calc.absMap.get(d);
    const ab = st.absences.find((x) => x.id === a.id);
    if (!ab) return;
    const n = C.workdaysBetween(ab.from, ab.to, opt()).reduce((acc, x) => acc + ((calc.absMap.get(x) || {}).id === ab.id ? calc.absMap.get(x).units : 0), 0);
    sheet(`<h3><span class="tdot ${ab.type}" style="width:16px;height:16px"></span> ${C.TYPES[ab.type].label}</h3>
      <p>${ab.from === ab.to ? dLong(ab.from) : `${dLong(ab.from)} – ${dLong(ab.to)}`}<br><span class="muted">${D1(n)} Urlaubstag(e)${ab.note ? ` · ${esc(ab.note)}` : ''}</span></p>
      <div class="grid2 mt"><button class="btn ghost" data-act="close">Schließen</button><button class="btn danger" data-act="delAbs" data-id="${ab.id}">Löschen</button></div>`);
  }

  // ---------- Seite: Netto Rechner ----------
  function godDefaults() {
    const s = S();
    return { grundlohn: C.monatsentgelt(s) || 3800, mea: 40, h25: 24, zulage: 0, einmal: 0, utage: 0, klasse: Number(s.steuer.klasse) || 1, kirche: !!s.steuer.kirche, kasse: s.steuer.kasse || '', kvZusatz: Number(s.steuer.kvZusatz) || 2.9, kinderPV: Number(s.steuer.kinderPV) || 0, kinderFB: Number(s.steuer.kinderFB) || 0, land: s.arbeit.land || 'BY', alter: Number(s.steuer.geburtsjahr) ? new Date().getFullYear() - Number(s.steuer.geburtsjahr) : '' };
  }
  function nettoResult(lines, laufend, einmal, S2, mo, abzug, rate, cls, note = '', mehrG = 0) {
    const basis = typeof mehrG === 'object' && mehrG.basis !== undefined ? mehrG.basis : laufend;
    const n = C.netto(laufend, einmal, S2, mo, abzug, basis);
    // Block „Mehrarbeit“ = Mehrarbeit + Urlaubsgeld + Sonderzahlungen (außer Zahlungen mit dem Grundlohn, z. B. Weihnachtsgeld)
    const xl = typeof mehrG === 'object' ? mehrG.l : mehrG, xe = typeof mehrG === 'object' ? mehrG.e : 0;
    const inkl = typeof mehrG === 'object' && mehrG.inkl;
    const kurz = typeof mehrG === 'object' && mehrG.kurz ? mehrG.kurz : null;
    const kug = n.abzug < 0 ? -n.abzug : 0;
    const afterHero = typeof mehrG === 'object' && mehrG.afterHero ? mehrG.afterHero : '';
    const korr = typeof mehrG === 'object' && mehrG.korr ? mehrG.korr : 0, korrN = typeof mehrG === 'object' ? mehrG.korrN || 0 : 0;
    mehrG = xl + xe;
    const nOhne = mehrG > 0 ? C.netto(laufend - xl, einmal - xe, S2, mo, abzug, Math.min(basis, laufend - xl)) : n;
    if (korr) { n.net += korr; if (nOhne !== n) nOhne.net += korr; }
    const netMehr = n.net - nOhne.net;
    const n25 = C.netto(laufend + rate * 1.25, einmal, S2, mo, abzug, basis), n50 = C.netto(laufend + rate * 1.5, einmal, S2, mo, abzug, basis);
    const net25 = n25.net - (n.net - korr), net50 = n50.net - (n.net - korr); // Lern-Korrektur steckt nur in n, nicht in n25/n50
    const grenz = rate ? 1 - net25 / (rate * 1.25) : 0;
    const spitze = n.zveJahr >= 69879;
    let tipp;
    if (spitze) tipp = `Du liegst im <b>Spitzensteuersatz (42 %)</b>. Von jeder bezahlten Überstunde bleibt gut die Hälfte – Stunden ins <b>Zeitkonto oder FZA</b> zu schieben und später frei zu nehmen, ist oft attraktiver.`;
    else if (grenz > 0.5) tipp = `Deine Grenzbelastung liegt bei <b>${nf(grenz * 100, 0)} %</b>: von 1 € Mehrarbeit bleiben nur ${nf((1 - grenz) * 100, 0)} Cent. Freizeitausgleich lohnt sich hier oft mehr als Auszahlung.`;
    else if (grenz > 0.42) tipp = `Grenzbelastung <b>${nf(grenz * 100, 0)} %</b> – von 1 € Mehrarbeit bleiben ca. ${nf((1 - grenz) * 100, 0)} Cent. Die +50 %-Stunden (ab der 7. Überstunde der Woche) bringen netto am meisten.`;
    else tipp = `Grenzbelastung <b>${nf(grenz * 100, 0)} %</b> – von 1 € Mehrarbeit bleiben ca. ${nf((1 - grenz) * 100, 0)} Cent. Bezahlte Mehrarbeit lohnt sich bei dir noch gut.`;
    const parts = [[n.net, 'var(--success)', 'Netto'], [n.taxSum, 'var(--danger)', 'Steuern'], [n.svSum, 'var(--c-zk)', 'Sozialvers.']];
    return `<section class="card">
      <div class="hero"><div class="s">Netto (ca.)</div><div class="v num ${cls}">${nf(n.net)} €</div><div class="s ${cls}">Brutto ${nf(n.gross)} €${kug ? ` · inkl. ${nf(kug)} € Kurzarbeitergeld` : ''}</div></div>
      <div class="nsplit ${cls}"><div><span>Netto (Grundgehalt)</span><b class="num">${nf(nOhne.net)} €</b><small>aus ${nf(n.gross - mehrG)} € brutto</small></div><div class="m"><span>Netto (Mehrarbeit)</span><b class="num">${mehrG > 0 ? nf(netMehr) + ' €' : '–'}</b><small>${mehrG > 0 ? `aus ${nf(mehrG)} € brutto · ${nf((netMehr / mehrG) * 100, 0)} % bleiben${inkl ? '<br>inkl. Urlaubsgeld & Sonderzahlungen' : ''}` : 'keine Mehrarbeit'}</small></div></div>
      <div class="split ${cls}">${parts.map(([v, c]) => `<i style="width:${n.gross ? (v / n.gross) * 100 : 0}%;background:${c}"></i>`).join('')}</div>
      <div class="legend">${parts.map(([v, c, l]) => `<span><i style="background:${c}"></i>${l} ${nf(n.gross ? (v / n.gross) * 100 : 0, 0)} %</span>`).join('')}</div>
      ${note}
    </section>
    ${afterHero}
    <section class="card"><h2>Brutto</h2>
      <dl class="money ${cls}" style="margin-top:0">${lines.map((l) => (l.sub ? `<details class="mline ${l.cls || ''}"><summary><dt>${l.k} <span class="chev">▾</span></dt><dd>${nf(l.v)} €</dd></summary><div class="msub">${l.sub}</div></details>` : `<div class="${l.cls || ''}"><dt>${l.k}</dt><dd>${nf(l.v)} €</dd></div>`)).join('')}<div class="sum"><dt>Brutto gesamt</dt><dd>${nf(n.gross)} €</dd></div></dl>
      <h2 class="mt">Abzüge</h2>
      <dl class="money ${cls}" style="margin-top:0">
        <div class="grp"><dt>Steuern</dt><dd>−${nf(n.taxSum)} €</dd></div>
        <div><dt>Lohnsteuer <small>StKl ${['I', 'II', 'III', 'IV', 'V', 'VI'][S2.steuer.klasse - 1]}</small></dt><dd>−${nf(n.lst)} €</dd></div>
        <div><dt>Solidaritätszuschlag <small>${n.soli > 0.005 ? '5,5 % (Milderungszone)' : `0 € – unter Freigrenze ${nf(n.jahr.soliFrei, 0)} €/Jahr`}</small></dt><dd>−${nf(n.soli)} €</dd></div>
        <div><dt>Kirchensteuer <small>${S2.steuer.kirche ? `${nf(n.jahr.kistSatz * 100, 0)} % der Lohnsteuer` : 'keine'}</small></dt><dd>−${nf(n.kist)} €</dd></div>
        <div class="grp"><dt>Sozialversicherung</dt><dd>−${nf(n.svSum)} €</dd></div>
        <div><dt>Krankenvers. <small>${S2.steuer.freiwillig ? `freiwillig: Beitrag ${nf(n.sv.kv * 2)} € − AG-Zuschuss ${nf(n.sv.kv)} €` : `${nf(n.rates.kv * 100)} % von ${nf(n.kvBase, 0)} €`}</small></dt><dd>−${nf(n.sv.kv)} €</dd></div>
        <div><dt>Pflegevers. <small>${S2.steuer.freiwillig ? `freiwillig: Beitrag ${nf(n.sv.pv + n.kvBase * (S2.arbeit.land === 'SN' ? 0.013 : 0.018))} € − AG-Zuschuss ${nf(n.kvBase * (S2.arbeit.land === 'SN' ? 0.013 : 0.018))} €` : `${nf(n.rates.pv * 100)} %${Number(S2.steuer.kinderPV) === 0 ? ' inkl. Kinderlosen-Zuschlag' : ''}`}</small></dt><dd>−${nf(n.sv.pv)} €</dd></div>
        <div><dt>Rentenvers. <small>${nf(n.rates.rv * 100, 1)} % von ${nf(n.rvBase, 0)} €</small></dt><dd>−${nf(n.sv.rv)} €</dd></div>
        <div><dt>Arbeitslosenvers. <small>${nf(n.rates.av * 100, 1)} %</small></dt><dd>−${nf(n.sv.av)} €</dd></div>
        ${kug ? `<div class="sum"><dt>Netto aus Lohn</dt><dd>${nf(n.net - kug)} €</dd></div><div><dt>Kurzarbeitergeld <small>${kurz ? `${kurz.tage} ${kurz.tage === 1 ? 'Tag' : 'Tage'} × ${nf(kurz.tag)} € × ${nf(kurz.pct * 100, 0)} %` : ''} · steuer- & SV-frei</small></dt><dd>+${nf(kug)} €</dd></div>` : ''}
        ${korr ? `<div><dt>Korrektur aus deinen Abrechnungen <small>gelernt aus ${korrN} ${korrN === 1 ? 'Abrechnung' : 'Abrechnungen'}</small></dt><dd>${korr > 0 ? '+' : '−'}${nf(Math.abs(korr))} €</dd></div>` : ''}
        <div class="sum"><dt>Netto</dt><dd>${nf(n.net)} €</dd></div>
      </dl>
      <details class="mini mt"><summary>So wird gerechnet</summary>
        <dl class="money ${cls}">
          <div><dt>Laufender Lohn × 12 (Jahresbasis)</dt><dd>${nf(n.laufend * 12)} €</dd></div>
          ${n.einmal ? `<div><dt>Einmalzahlung (Jahreslohn-Methode)</dt><dd>${nf(n.einmal)} €</dd></div>` : ''}
          <div><dt>− Vorsorgepauschale</dt><dd>${nf(n.jahr.vors)} €</dd></div>
          <div><dt>− Arbeitnehmer- & Sonderausgaben-Pauschbetrag</dt><dd>${nf(n.jahr.pausch)} €</dd></div>
          ${n.jahr.entl ? `<div><dt>− Entlastungsbetrag Alleinerziehende</dt><dd>${nf(n.jahr.entl)} €</dd></div>` : ''}
          <div class="sum"><dt>Zu versteuerndes Einkommen (Jahr)</dt><dd>${nf(n.jahr.zve, 0)} €</dd></div>
          <div><dt>Lohnsteuer Jahr</dt><dd>${nf(n.jahr.lst, 0)} €</dd></div>
          <div><dt>Durchschnittssteuersatz</dt><dd>${nf(n.jahr.zve ? (n.jahr.lst / (n.laufend * 12)) * 100 : 0, 1)} %</dd></div>
          <div><dt>Grenzsteuersatz (nächster Euro)</dt><dd>${nf(n.jahr.grenz * 100, 1)} %</dd></div>
          <div><dt>Bundesland</dt><dd>${C.LAENDER[S2.arbeit.land]}</dd></div>
          <div><dt>Kinderfreibeträge / Kinder (PV)</dt><dd>${D1(Number(S2.steuer.kinderFB) || 0)} / ${Number(S2.steuer.kinderPV) || 0}</dd></div>
          <div><dt>Krankenkasse · Zusatzbeitrag</dt><dd>${S2.steuer.kasse && S2.steuer.kasse !== '__andere' ? `${esc(S2.steuer.kasse)} · ` : ''}${nf(S2.steuer.kvZusatz)} %</dd></div>
          <div><dt>Beitragsbemessungsgrenze KV/PV · RV/AV</dt><dd>${nf(C.P.bbgKV)} € · ${nf(C.P.bbgRV, 0)} €</dd></div>
        </dl>
        <p class="xs muted">Lohnsteuer nach § 32a EStG 2026 und Programmablaufplan (Vorsorgepauschale), SV-Werte 2026. Arbeitgeberanteile sind nicht abgezogen.</p>
      </details>
    </section>
    <section class="card"><h2>Lohnt sich Mehrarbeit?</h2>
      <div class="grid2 ${cls}">
        <div class="kpi hl"><div class="k">1 Std. +25 %</div><div class="v num">${nf(net25)} €</div><div class="xs muted">netto von ${nf(rate * 1.25)} € brutto</div></div>
        <div class="kpi hl"><div class="k">1 Std. +50 %</div><div class="v num">${nf(net50)} €</div><div class="xs muted">netto von ${nf(rate * 1.5)} € brutto</div></div>
      </div>
      <div class="notice ${spitze || grenz > 0.5 ? 'warn' : 'info'}"><div>${tipp}</div></div>
    </section>`;
  }
  function pageNetto() {
    const s = S(), show = s.lohn.zeigen;
    const cls = show ? '' : 'blur';
    const head = `<div class="between"><h1>Gehalt</h1><button class="iconbtn" data-act="eye" title="Lohn ein-/ausblenden">${show ? I.eye : I.eyeoff}</button></div>
      <div class="seg" style="margin-bottom:14px"><button aria-pressed="${ui.nmode === 'ist'}" data-act="nmode" data-v="ist">Monat</button><button aria-pressed="${ui.nmode === 'jahr'}" data-act="nmode" data-v="jahr">Jahr</button><button aria-pressed="${ui.nmode === 'god'}" data-act="nmode" data-v="god">⚡ God</button></div>`;
    const foot = (S2) => `<p class="xs muted onbg" style="text-align:center;padding:0 10px">Näherung nach Lohnsteuer-Tarif und SV-Werten 2026 (StKl ${['I', 'II', 'III', 'IV', 'V', 'VI'][S2.steuer.klasse - 1]}, ${C.LAENDER[S2.arbeit.land]}${S2.steuer.kirche ? ', mit KiSt' : ''}). Keine Gewähr – maßgeblich ist deine Lohnabrechnung.${S2.steuer.klasse >= 5 ? ' StKl V/VI nur grob angenähert.' : ''}</p>`;
    if (ui.nmode === 'god') {
      const g = { ...godDefaults(), ...(st.pref.god || {}) };
      const S2 = JSON.parse(JSON.stringify(s));
      Object.assign(S2.steuer, { klasse: Number(g.klasse), kirche: !!g.kirche, kvZusatz: Number(g.kvZusatz), kinderPV: Number(g.kinderPV), kinderFB: Number(g.kinderFB), geburtsjahr: g.alter ? new Date().getFullYear() - Number(g.alter) : 0 });
      S2.arbeit.land = g.land || 'BY';
      const rate = (Number(g.grundlohn) || 0) / ((Number(s.arbeit.wochenstunden) || 35) * 4.35);
      const tot = Math.max(0, Number(g.mea) || 0);
      const h25 = Math.min(tot, Math.max(0, Number(g.h25) || 0));
      const h50 = tot - h25;
      const mea = h25 * rate * 1.25 + h50 * rate * 1.5;
      const ug = Number(g.utage) * (Number(g.grundlohn) / (Number(s.urlaub.ugTeiler) || 21.75)) * (Number(s.urlaub.ugFaktor) || 0);
      const lines = [{ k: 'Grundlohn', v: Number(g.grundlohn) }];
      if (mea) lines.push({ k: `Mehrarbeit ${nf(h25, 1)} h à 125 % + ${nf(h50, 1)} h à 150 %`, v: mea, cls: 'hl25' });
      if (Number(g.zulage)) lines.push({ k: 'Zulagen (monatlich)', v: Number(g.zulage) });
      if (ug) lines.push({ k: `Urlaubsgeld (${D1(g.utage)} Tage)`, v: ug });
      if (Number(g.einmal)) lines.push({ k: 'Einmalzahlung', v: Number(g.einmal) });
      const mavH = C.kurzPlan(st, calc.absMap).rest, mavE = g.mav ? mavH * rate : 0;
      if (mavE) lines.push({ k: `Mehrarbeit zur Verrechnung (${H(mavH)})`, v: mavE, cls: 'hl25' });
      const manual = g.manuell !== undefined && g.manuell !== '' && g.manuell !== null && Number(g.manuell) > 0;
      if (manual) { lines.length = 0; lines.push({ k: 'Grundlohn + Mehrarbeit (manuell)', v: Number(g.manuell) }); if (Number(g.zulage)) lines.push({ k: 'Zulagen (monatlich)', v: Number(g.zulage) }); if (ug) lines.push({ k: `Urlaubsgeld (${D1(g.utage)} Tage)`, v: ug }); if (Number(g.einmal)) lines.push({ k: 'Einmalzahlung', v: Number(g.einmal) }); if (mavE) lines.push({ k: `Mehrarbeit zur Verrechnung (${H(mavH)})`, v: mavE, cls: 'hl25' }); }
      const laufend = (manual ? Number(g.manuell) : Number(g.grundlohn) + mea) + Number(g.zulage), einmal = ug + Number(g.einmal) + mavE;
      const gf = (k, l, attrs = 'inputmode="decimal"', hint = '') => `<div class="${manual && ['grundlohn', 'mea', 'h25'].includes(k) ? 'dim' : ''}"><label class="label">${l}</label><input class="field" data-god="${k}" value="${esc(deNum(g[k]))}" ${attrs}>${hint ? `<div class="hint">${hint}</div>` : ''}</div>`;
      return `${head}<section class="card"><h2>Spielwiese – alles frei eingeben</h2>
        <div class="grid2">${gf('grundlohn', 'Grundlohn (€ brutto)')}<div><span class="label">Stundenlohn</span><div class="field num" style="display:flex;align-items:center;background:var(--secondary)">${nf(rate)} €</div></div></div>
        <div class="hint">Stundenlohn = Grundlohn ÷ (${D1(s.arbeit.wochenstunden)} h × 4,35)</div>
        <div class="label mt ${manual ? 'dim' : ''}">Mehrarbeit im Monat&nbsp;<b class="mea-eur">(${nf(mea)} €)</b></div>
        <div class="grid3">${gf('mea', 'Gesamt (h)')}${gf('h25', 'davon 25 % (h)')}<div><span class="label">Rest 50 % (h)</span><div class="field num" style="display:flex;align-items:center;background:var(--secondary)">${nf(h50, 1)}</div></div></div>
        ${Number(g.h25) > tot ? '<div class="hint neg">25 %-Stunden können nicht mehr sein als die Gesamtstunden – auf Gesamt begrenzt.</div>' : ''}
        <div class="sumbox ${manual ? 'man' : ''}"><label class="label">Grundlohn + Mehrarbeit (€ brutto)</label>
          <input class="field big2" data-god="manuell" inputmode="decimal" value="${manual ? esc(deNum(g.manuell)) : ''}" placeholder="${nf(Number(g.grundlohn) + mea)}">
          ${manual ? `<div class="notice warn"><div>✋ <b>Manueller Wert aktiv:</b> Grundlohn und Mehrarbeit oben werden ignoriert, gerechnet wird mit ${nf(Number(g.manuell))} €.<br><button class="btn sm soft mt-s" data-act="godManualOff">Wieder automatisch rechnen</button></div></div>` : '<div class="hint">Automatisch = Grundlohn + Mehrarbeit. Eigenen Wert eintippen, um ihn direkt zu verwenden.</div>'}</div>
        <div class="grid2 mt"><div><label class="label">Steuerklasse ${info('stkl')}</label><select class="field" data-god="klasse">${[1, 2, 3, 4, 5, 6].map((k) => `<option value="${k}" ${Number(g.klasse) === k ? 'selected' : ''}>${['I', 'II', 'III', 'IV', 'V', 'VI'][k - 1]}</option>`).join('')}</select></div>
        <div style="grid-column:1/-1"><label class="label">Krankenkasse ${info('kv')}</label>${kasseSelect('data-kasse="g"', g.kasse || '')}<div class="hint">${kasseHint(g.kasse || '', g.kvZusatz)}</div></div>
        ${g.kasse === '__andere' ? gf('kvZusatz', 'KV-Zusatz (%)') : ''}
        <div><label class="label">Bundesland</label><select class="field" data-god="land" data-str="1">${Object.entries(C.LAENDER).map(([k, l]) => `<option value="${k}" ${(g.land || 'BY') === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
        ${gf('alter', `Alter ${info('alter')}`, 'inputmode="numeric" placeholder="z. B. 35"')}
        ${gf('kinderPV', 'Kinder (PV)', 'inputmode="numeric"')}${gf('kinderFB', 'Kinderfreibeträge')}</div>
        <label class="switch"><span>Kirchensteuer</span><input type="checkbox" data-god="kirche" ${g.kirche ? 'checked' : ''}></label>
        <label class="switch"><span>Mehrarbeit zur Verrechnung auszahlen<br><span class="xs muted">aktueller Stand ${H(mavH)} × ${nf(rate)} € = ${nf(mavH * rate)} € brutto (einmalig)</span></span><input type="checkbox" data-god="mav" ${g.mav ? 'checked' : ''} ${mavH > 0 ? '' : 'disabled'}></label>
        <details class="fold" style="margin:6px 0 0;box-shadow:none" ${ui.godSZ ? 'open' : ''} data-fold="godSZ"><summary><span>Sonderzulagen ${Number(g.zulage) || Number(g.einmal) || Number(g.utage) ? '· aktiv' : ''}</span>${I.chev}</summary><div class="body"><div class="grid2 even">${gf('zulage', 'Zulagen / Monat (€)')}${gf('einmal', 'Einmalzahlung (€)', 'inputmode="decimal" placeholder="z. B. Weihnachtsgeld"')}${gf('utage', 'Urlaubstage (für Urlaubsgeld)')}<div></div></div></div></details>
        <div class="grid2 mt"><button class="btn soft" data-act="godReset">Aus meinen Daten</button><button class="btn" data-act="godCalc">Berechnen</button></div>
      </section>
      ${nettoResult(lines, laufend, einmal, S2, 6, 0, rate, '', '', { l: manual ? 0 : mea, e: mavE, inkl: !!mavE, basis: laufend - (manual ? 0 : mea) })}
      ${foot(S2)}`;
    }
    if (ui.nmode === 'jahr') return `${head}${gehaltJahrView()}${foot(s)}`;
    const m = ui.nmonth;
    const gl = Number(s.lohn.grundlohn) || 0;
    if (!gl) return `${head}<section class="card"><p>Trag zuerst deinen <b>Grundlohn</b> und deine Steuerdaten ein – dann rechne ich dir jeden Monat dein Netto aus. Oder spiel im <b>God Mode</b> mit freien Werten.</p><button class="btn" data-act="goSet" data-sec="verdienst">Zu den Einstellungen</button></section>`;
    const modus = ui.gmode || 'aktuell';
    const mp = C.monthPay(st, calc, m, modus);
    const mo = Number(m.slice(5, 7));
    const kp = C.kurzPlan(st, calc.absMap);
    const mrow = (t, d, v, cls = '') => `<div class="mrow ${cls}"><div class="ml"><b>${t}</b>${d ? `<small>${d}</small>` : ''}</div><dd>${v}</dd></div>`;
    const mavRow = kp.rest > 0 ? mrow('Mehrarbeit zur Verrechnung', `Konto, noch nicht ausbezahlt · ${H(kp.rest)}`, `${nf(kp.rest * calc.rate)} €`, 'mav') : '';
    const lines = mp.lines.map((l) => ({
      k: esc(l.k), v: l.v, cls: l.extra ? 'hl25' : '',
      sub: l.mehr ? `${l.nurZ ? mrow('Grundstunden', `${H(l.mehr.mehr)} · nach Kurzarbeit nur Zuschläge`, '→ Konto') : mrow('Grundvergütung', `${H(l.mehr.mehr)} × ${nf(calc.rate)} €`, `${nf(l.mehr.pay.base)} €`)}${mrow('Zuschlag 25 %', H(l.mehr.pay.h25), `${nf(l.mehr.pay.z25)} €`)}${mrow('Zuschlag 50 %', H(l.mehr.pay.h50), `${nf(l.mehr.pay.z50)} €`)}${mavRow}` : '',
    }));
    if (mavRow && !mp.lines.some((l) => l.mehr)) lines.push({ k: 'Mehrarbeit', v: 0, cls: 'hl25', sub: `${mrow('In diesem Monat keine bezahlte Mehrarbeit', '', '')}${mavRow}` });
    // fehlende Angaben
    const miss = [];
    if (!s.steuer.geprueft) miss.push(`Steuerdaten noch nicht geprüft – gerechnet wird mit StKl ${['I', 'II', 'III', 'IV', 'V', 'VI'][s.steuer.klasse - 1]}, KV-Zusatz ${nf(s.steuer.kvZusatz, 2)} %, ${s.steuer.kirche ? 'mit' : 'ohne'} Kirchensteuer.`);
    else if (!s.steuer.kasse) miss.push('Krankenkasse noch nicht gewählt – gerechnet wird mit dem Durchschnitt 2,9 %.');
    const src = mp.src;
    const srcMo = Number(src.slice(5, 7));
    let missSec = s.steuer.geprueft && s.steuer.kasse ? '' : 'steuer';
    for (const x of s.lohn.sonder) if (x.art === 'einmalig' && Number(x.monat) === srcMo && !Number(x.wert)) { miss.push(`${esc(x.name || 'Sonderzahlung')} ist für ${MON[srcMo - 1]} angelegt, aber ohne Betrag.`); missSec = missSec || 'verdienst'; }
    const srcHas = Object.keys(st.entries).some((d) => d.startsWith(src));
    if (!srcHas) miss.push(`Für ${monthName(src)} sind keine Arbeitszeiten erfasst – Mehrarbeit ist deshalb nicht enthalten.`);
    const note = miss.length ? `<div class="notice warn"><div><b>Dafür fehlen mir noch Infos:</b><ul style="margin:4px 0 0;padding-left:18px">${miss.map((x) => `<li>${x}</li>`).join('')}</ul>${missSec ? `<button class="btn sm soft mt-s" data-act="goSet" data-sec="${missSec}">Zu den Einstellungen</button>` : ''}</div></div>` : '';
    // Jahr
    const y = Number(m.slice(0, 4));
    let yG = 0, yN = 0;
    for (let i = 1; i <= 12; i++) {
      const mm = `${y}-${String(i).padStart(2, '0')}`;
      const p = C.monthPay(st, calc, mm, modus);
      const ml = p.lines.find((l) => l.mehr);
      if (!ml) continue;
      yG += ml.v; yN += C.netto(p.laufend, p.einmal, s, i).net - C.netto(p.laufend - ml.v, p.einmal, s, i).net;
    }
    return `${head}
    <div class="between" style="margin-bottom:10px"><button class="iconbtn" data-act="nmonth" data-d="-1">${I.left}</button><span class="mhead"><b class="onbg mname">${monthName(m)}</b><span class="docs mini">${docBadges(m)}</span></span><button class="iconbtn" data-act="nmonth" data-d="1">${I.right}</button></div>
    <div class="gmode"><div class="seg mini"><button aria-pressed="${modus === 'aktuell'}" data-act="gmode" data-v="aktuell">Aktuell</button><button aria-pressed="${modus === 'auszahlung'}" data-act="gmode" data-v="auszahlung">Auszahlung</button></div></div>
    ${nettoResult(lines, mp.laufend, mp.einmal, s, mo, mp.abzug, calc.rate, cls, note, { l: mp.extraL, e: mp.extraE, inkl: mp.lines.some((l) => l.extra && !l.mehr), basis: mp.basis, kurz: mp.kurz, korr: 0, korrN: Math.min(3, Object.keys(st.abrechnungen || {}).length), afterHero: docCard(m) })}
    ${yG > 0 ? `<section class="card"><h2>Mehrarbeit ${y}</h2><dl class="money ${cls}" style="margin-top:0"><div><dt>Mehrarbeit brutto</dt><dd>${nf(yG)} €</dd></div><div class="sum"><dt>davon netto ca.</dt><dd>${nf(yN)} €</dd></div></dl></section>` : ''}
    <div class="exportmini"><span>Bericht ${monthName(m)}</span><button class="btn sm ghost" data-act="exportPdf">PDF</button><button class="btn sm ghost" data-act="exportXlsx">Excel</button></div>
    ${foot(s)}`;
  }

  /** Alle Werte eines Monats für PDF/Excel */
  function reportData() {
    const s = S(), m = ui.nmonth, modus = ui.gmode || 'aktuell', mo = Number(m.slice(5, 7));
    const mp = C.monthPay(st, calc, m, modus);
    const n = C.netto(mp.laufend, mp.einmal, s, mo, mp.abzug, mp.basis);
    const mehrG = mp.extra;
    const nOhne = mehrG ? C.netto(mp.laufend - mp.extraL, mp.einmal - mp.extraE, s, mo, mp.abzug, Math.min(mp.basis, mp.laufend - mp.extraL)) : n;
    const mm = calc.months.get(m);
    const keys = Object.keys(st.entries).filter((d) => d.startsWith(m)).sort();
    const days = keys.map((d) => {
      const e = st.entries[d], ab = calc.absMap.get(d);
      const t = C.dayTarget(d, e, s, calc.absMap);
      return { date: `${WD[C.dow(d)]} ${dShort(d)}`, start: e.start, end: e.end, pause: e.pause, time: `${e.start}–${e.end} · ${e.pause} min Pause`, hours: e.hours, delta: e.hours - t, note: [e.capped ? 'Zeitverstoß > 10 h' : '', e.half ? '½ Urlaubstag' : '', ab && !ab.full && !e.half ? `½ ${C.TYPES[ab.type].label}` : '', C.holidayName(d, opt()) || ''].filter(Boolean).join(' · ') };
    });
    const ent = keys.map((k) => st.entries[k]);
    const mins = ent.map((e) => C.toMin(e.start)), ends = ent.map((e) => { let b = C.toMin(e.end); if (b < C.toMin(e.start)) b += 1440; return b; });
    const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);
    const longest = days.reduce((a, b) => (!a || b.hours > a.hours ? b : a), null);
    const weeks = calc.weeks.filter((w) => w.days.some((d) => d.date.startsWith(m) && d.entry)).map((w) => ({ kw: w.kw, range: `${dShort(w.monday)}–${dShort(w.sunday)}`, worked: w.worked, mehr: w.mehr, h50: w.pay.h50, zk: w.zkChange, pay: w.pay.total }));
    const abw = st.absences.filter((a) => a.to >= `${m}-01` && a.from <= `${m}-31`).map((a) => ({ range: a.from === a.to ? `${WD[C.dow(a.from)]} ${dShort(a.from)}` : `${dShort(a.from)}–${dShort(a.to)}`, typ: C.TYPES[a.type].label, tage: C.workdaysBetween(a.from, a.to, opt()).filter((d) => d.startsWith(m)).reduce((acc, d) => acc + ((calc.absMap.get(d) || {}).id === a.id ? calc.absMap.get(d).units : 0), 0) }));
    const r = n.rates, stk = ['I', 'II', 'III', 'IV', 'V', 'VI'][s.steuer.klasse - 1];
    return {
      logo: LOGO, monat: monthName(m), monatKurz: monthName(m), modus: modus === 'aktuell' ? 'Ansicht „Aktuell“' : `Ansicht „Auszahlung“ (Mehrarbeit, Urlaubsgeld & Sonderzahlungen aus ${MON[Number(C.prevMonth(m).slice(5, 7)) - 1]})`,
      erstellt: new Date().toLocaleDateString('de-DE'), zeigen: true,
      brutto: n.gross, netto: n.net, nettoGrund: nOhne.net, nettoMehr: n.net - nOhne.net, mehrBrutto: mehrG,
      bruttoZeilen: mp.lines.map((l) => ({ k: l.k, n: l.v, v: `${nf(l.v)} €`, note: l.mehr ? `${nf(l.mehr.mehr)} h: ${nf(l.mehr.pay.h25)} h à 25 %, ${nf(l.mehr.pay.h50)} h à 50 %` : '' })),
      abzugZeilen: [
        { k: 'Steuern', n: n.taxSum, v: `−${nf(n.taxSum)} €`, cls: 'grp' },
        { k: 'Lohnsteuer', note: `Steuerklasse ${stk}`, n: n.lst, v: `−${nf(n.lst)} €` },
        { k: 'Solidaritätszuschlag', n: n.soli, v: `−${nf(n.soli)} €` },
        { k: 'Kirchensteuer', note: s.steuer.kirche ? `${nf(n.jahr.kistSatz * 100, 0)} %` : 'keine', n: n.kist, v: `−${nf(n.kist)} €` },
        { k: 'Sozialversicherung', n: n.svSum, v: `−${nf(n.svSum)} €`, cls: 'grp' },
        { k: 'Krankenversicherung', note: `${nf(r.kv * 100)} %`, n: n.sv.kv, v: `−${nf(n.sv.kv)} €` },
        { k: 'Pflegeversicherung', note: `${nf(r.pv * 100)} %`, n: n.sv.pv, v: `−${nf(n.sv.pv)} €` },
        { k: 'Rentenversicherung', note: `${nf(r.rv * 100, 1)} %`, n: n.sv.rv, v: `−${nf(n.sv.rv)} €` },
        { k: 'Arbeitslosenversicherung', note: `${nf(r.av * 100, 1)} %`, n: n.sv.av, v: `−${nf(n.sv.av)} €` },
        ...(mp.kug ? [{ k: 'Kurzarbeitergeld', note: `${nf(mp.kurz.pct * 100, 0)} % · steuer- & SV-frei`, n: mp.kug, v: `+${nf(mp.kug)} €` }] : []),
      ],
      stats: { gearbeitet: mm ? mm.worked : 0, tage: days.length, mehr: mm ? mm.mehr : 0, h25: mm ? mm.pay.h25 : 0, h50: mm ? mm.pay.h50 : 0, zk: mm ? mm.zkChange : 0, zkStand: calc.zk, kont: (Number(st.kontingent[m]) || 0) + (mm ? mm.nach : 0), used: mm ? mm.used : 0, avgStart: mins.length ? C.fmtClock(avg(mins)) : '–', avgEnd: ends.length ? C.fmtClock(avg(ends)) : '–', avgDur: avg(days.map((x) => x.hours)), longest: longest ? `${longest.date} · ${nf(longest.hours)} h` : '–' },
      weeks, days, abwesend: abw,
      grundlagen: `StKl ${stk}, ${C.LAENDER[s.arbeit.land]}, ${s.steuer.kirche ? 'mit' : 'ohne'} Kirchensteuer, ${s.steuer.kasse && s.steuer.kasse !== '__andere' ? `${s.steuer.kasse} ` : 'KV-Zusatz '}${nf(s.steuer.kvZusatz)} %, Kinder ${Number(s.steuer.kinderPV) || 0}, Grundlohn ${nf(s.lohn.grundlohn)} €, Stundenlohn ${nf(calc.rate)} €, ${D1(s.arbeit.wochenstunden)}-h-Woche`,
    };
  }
  async function saveFile(blob, filename) {
    try { if (window.claude && window.claude.use) { const dl = await window.claude.use('downloads'); if (dl) { await dl.save({ filename, data: blob }); return; } } } catch { /* Fallback */ }
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
  }

  /** Auswahlliste aller gesetzlichen Krankenkassen mit Zusatzbeitrag 2026 */
  function kasseSelect(attr, cur) {
    return `<select class="field" ${attr}><option value="" ${!cur ? 'selected' : ''}>– Krankenkasse wählen –</option>${C.KASSEN.map(([n, v]) => `<option value="${esc(n)}" ${cur === n ? 'selected' : ''}>${esc(n)} · ${nf(v)} %</option>`).join('')}<option value="__andere" ${cur === '__andere' ? 'selected' : ''}>Andere / Wert selbst eingeben</option></select>`;
  }
  const kasseHint = (name, kv) => (name && name !== '__andere' ? `Zusatzbeitrag ${nf(kv)} % · Gesamtbeitrag ${nf(14.6 + Number(kv))} % (du zahlst die Hälfte)` : !name ? 'Ohne Auswahl wird mit dem Durchschnitt 2,9 % gerechnet.' : '');

  // ---------- Seite: Einstellungen ----------
  const fld = (label, path, val, attrs = '', hint = '') => `<div><label class="label">${label}</label><input class="field" data-set="${path}" value="${esc(val)}" ${attrs}>${hint ? `<div class="hint">${hint}</div>` : ''}</div>`;
  const sw = (label, path, val, sub = '') => `<label class="switch"><span>${label}${sub ? `<br><span class="xs muted">${sub}</span>` : ''}</span><input type="checkbox" data-set="${path}" data-type="bool" ${val ? 'checked' : ''}></label>`;
  const sec = (id, title, body) => `<details class="fold set-sec" ${ui.setOpen === id ? 'open' : ''} data-sec="${id}"><summary><h2>${title}</h2>${I.chev}</summary><div class="body">${body}<div class="secfoot"><button class="secclose" data-act="secClose" data-sec="${id}" aria-label="Bereich schließen" title="Schließen"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 15l6-6 6 6"/></svg></button></div></div></details>`;
  const monthSel = (path, val, from, n) => { const opts = []; for (let i = 0; i < n; i++) { const m = shiftMonth(from, i); opts.push(`<option value="${m}" ${val === m ? 'selected' : ''}>${monthName(m)}</option>`); } return `<select class="field" data-set="${path}"><option value="" ${val ? '' : 'selected'}>Monat wählen …</option>${opts.join('')}</select>`; };
  function pageSettings() {
    const demoTop = demo ? '<button class="btn danger big" data-act="demoExit" style="width:100%;margin-bottom:14px">🎬 Demo-Modus verlassen</button>' : '';
    const s = S();
    const auto = !Number(s.lohn.stundenlohn) && Number(s.lohn.grundlohn) > 0;
    const sonder = s.lohn.sonder.map((x, i) => `<div class="sonderbox">
      <div class="between"><input class="field" style="height:40px" data-sonder="${i}.name" value="${esc(x.name)}" placeholder="Bezeichnung"><button class="btn sm danger" data-act="delSonder" data-i="${i}">✕</button></div>
      <div class="grid2"><select class="field sm" data-sonder="${i}.art" data-struct="1"><option value="einmalig" ${x.art === 'einmalig' ? 'selected' : ''}>Einmalig</option><option value="monatlich" ${x.art === 'monatlich' ? 'selected' : ''}>Monatlich</option></select>
      ${x.art === 'einmalig' ? `<select class="field sm" data-sonder="${i}.monat">${MON.map((mm, j) => `<option value="${j + 1}" ${Number(x.monat) === j + 1 ? 'selected' : ''}>im ${mm}</option>`).join('')}</select>` : '<span></span>'}</div>
      <div class="grid2"><select class="field sm" data-sonder="${i}.modus" data-struct="1"><option value="betrag" ${x.modus === 'betrag' ? 'selected' : ''}>Betrag in € (brutto)</option><option value="faktor" ${x.modus === 'faktor' ? 'selected' : ''}>Faktor × Grundlohn</option></select>
      <input class="field sm" inputmode="decimal" data-sonder="${i}.wert" value="${esc(deNum(x.wert))}" placeholder="${x.modus === 'faktor' ? 'z. B. 0,55' : 'z. B. 2.300'}"></div>
      ${x.art === 'einmalig' && Number(x.wert) && Number(x.monat) < Number(today.slice(5, 7)) ? `<div class="notice info" style="margin:0">✓ <div>${MON[Number(x.monat) - 1]} ${today.slice(0, 4)} ist vorbei. Du kannst die Sonderzahlung löschen – im Gehalt ${today.slice(0, 4)} bleibt sie gespeichert. <button class="btn sm soft mt-s" data-act="delSonder" data-i="${i}">Löschen, im Gehalt behalten</button></div></div>` : ''}
      <div><label class="label">Gezahlt mit</label><select class="field sm" data-sonder="${i}.gruppe" data-struct="1"><option value="mehr" ${C.sonderGruppe(x) === 'mehr' ? 'selected' : ''}>der Mehrarbeit (Netto Mehrarbeit)</option><option value="grund" ${C.sonderGruppe(x) === 'grund' ? 'selected' : ''}>dem Grundlohn (Netto Grundgehalt)</option></select></div>
      <div class="hint">${x.modus === 'faktor' ? `Faktor × Grundgehalt${C.monatsentgelt(s) ? ` = ${EUR(num(x.wert) * C.monatsentgelt(s))} brutto` : ''}` : 'Bruttobetrag in Euro'}</div>
    </div>`).join('');
    const Y = ui.setYear;
    const jc = (s.urlaub.jahre || {})[Y] || {};
    const yv = vac[Y] || {};
    const zkInfo = s.zk.datum ? `Stand am ${dShort(s.zk.datum)}${s.zk.datum.slice(0, 4)}: <b>${sH(Number(s.zk.stand) || 0)}</b> → heute: <b>${sH(calc.zk)}</b>` : 'Stand eintragen – das Datum wird automatisch auf heute gesetzt.';
    return `${demoTop}<h1>Einstellungen</h1>
    ${!storageOk ? '<div class="notice danger" style="margin-bottom:14px">Dein Browser erlaubt hier kein dauerhaftes Speichern. Sichere deine Daten unter „Datentransport“.</div>' : ''}
    ${(() => { const thBtn = ([id, l, bg]) => `<button class="th" aria-pressed="${curTheme() === id}" data-act="theme" data-id="${id}"><div class="pv" style="background:${bg}">${FX.preview(id)}</div><div class="nm">${l}${s.theme === id ? ' <span class="xs">★</span>' : ui.tryTheme === id ? ' <span class="xs">(Probe)</span>' : ''}</div></button>`; const ct = curTheme(); const byId = Object.fromEntries(THEMES.map((t) => [t[0], t]));
      const folder = ([key, title, ids]) => { const has = ids.includes(ct); const open = ui['thg_' + key] ?? has; return `<details class="fold festfold thg" ${open ? 'open' : ''} data-fold="thg_${key}"><summary><span>${title} <span class="xs muted">(${ids.length})</span>${has ? ' <span class="xs thg-on">● aktiv</span>' : ''}</span>${I.chev}</summary><div class="body"><div class="themes">${ids.filter((id) => byId[id]).map((id) => thBtn(byId[id])).join('')}</div></div></details>`; };
      return sec('design', 'Design', `<p class="xs muted" style="margin:0 0 4px">Aktuell: <b>${esc(themeName(ct))}</b></p>${THEME_GROUPS.map(folder).join('')}
      <div class="mt">${sw('Ton beim Start', 'startTon', s.startTon !== false, 'Kurzer Klang, wenn das Logo nach dem Laden nach oben gleitet – nur wo Browser/Handy Ton beim Öffnen erlauben.')}</div>
      <div class="mt">${sw('Kontenleiste automatisch wechseln', 'ampelWechsel', s.ampelWechsel !== false, 'Feierabend: Zeitkonto · MEA · Resturlaub → Urlaub gepl. · Urlaub in… · T-Zug. Aus = nur per Wischen.')}
      ${s.ampelWechsel !== false ? `<div class="switch"><span>Wechselintervall</span><div class="seg" style="width:auto">${[3, 5].map((v) => `<button data-act="ampSek" data-v="${v}" aria-pressed="${(Number(s.ampelSek) === 5 ? 5 : 3) === v}">${v} s</button>`).join('')}</div></div>` : ''}</div>`); })()}
    ${sec('arbeit', 'Arbeitszeit & Feiertage', `<div class="grid2"><div><label class="label">Wochenstunden</label><input class="field" data-set="arbeit.wochenstunden" value="${esc(deNum(s.arbeit.wochenstunden))}" inputmode="decimal"><div class="hint" id="tsoll">= ${D1(C.tagessoll(s))} Std./Tag</div></div><div></div>${fld('Brotzeit (min)', 'arbeit.brotzeit', s.arbeit.brotzeit, 'inputmode="numeric"')}${fld('Mittag (min)', 'arbeit.mittag', s.arbeit.mittag, 'inputmode="numeric"')}</div>
      <div class="mt"><label class="label">Bundesland (Feiertage)</label><select class="field" data-set="arbeit.land" data-struct="1">${Object.entries(C.LAENDER).map(([k, l]) => `<option value="${k}" ${s.arbeit.land === k ? 'selected' : ''}>${l}</option>`).join('')}</select></div>
      ${s.arbeit.land === 'BY' ? sw('Mariä Himmelfahrt (15.08.) frei', 'arbeit.mariae', s.arbeit.mariae, 'gilt in überwiegend katholischen Gemeinden') : ''}
      ${sw('Heiligabend = halber Arbeitstag', 'arbeit.halb24', s.arbeit.halb24, 'für den freien Tag ist nur ½ Urlaubstag nötig')}${sw('Silvester = halber Arbeitstag', 'arbeit.halb31', s.arbeit.halb31, 'für den freien Tag ist nur ½ Urlaubstag nötig')}`)}
    ${sec('verdienst', 'Verdienst', `
      <div class="subh">💶 Lohn</div>
      <div class="grid2">${fld('Grundgehalt / Monat (€ brutto)', 'lohn.grundlohn', deNum(s.lohn.grundlohn || ''), 'inputmode="decimal" placeholder="z. B. 4.200"', 'inkl. fester Zulagen')}
        <div><span class="label">Stundenlohn</span><div class="field calc num" id="slAuto">${nf(C.stundenlohn(s))} €</div><div class="hint" id="slHint">${Number(s.lohn.stundenlohn) ? 'eigener Wert' : `= Grundgehalt ÷ (${D1(s.arbeit.wochenstunden)} h × 4,35)`}</div></div></div>
      <details class="mini"><summary>Anderen Stundenlohn verwenden</summary>${fld('Eigener Stundenlohn (€) – leer = automatisch', 'lohn.stundenlohn', deNum(s.lohn.stundenlohn || ''), 'inputmode="decimal" placeholder="automatisch"')}</details>
      ${sw('€-Beträge in der App anzeigen', 'lohn.zeigen', s.lohn.zeigen, 'aus = alle Beträge versteckt, z. B. wenn du Kollegen die App zeigst')}
      <div class="subh">🎁 Sonderzahlungen</div>${sonder}<button class="btn soft sm" data-act="addSonder">+ Sonderzahlung</button>
      <div class="sonderbox mt-s">${(() => { const r = C.kurzPlan(st, calc.absMap).rest; return sw('Mehrarbeit zur Verrechnung auszahlen', 'mav.auszahlen', s.mav.auszahlen, `einmalig · ${H(r)} × ${nf(C.stundenlohn(s))} € = ${EUR(r * C.stundenlohn(s))} brutto · zählt zur Mehrarbeit`); })()}
        ${s.mav.auszahlen ? `<div><label class="label">Im Monat</label>${monthSel('mav.monat', s.mav.monat, C.ym(today), 13)}<div class="hint">Bleibt der Haken über diesen Monat hinaus gesetzt, gilt das Konto als ausbezahlt und wird auf 0 gesetzt.</div></div>` : ''}
        ${(s.mav.ausgezahlt || []).length ? `<div class="hint">Ausbezahlt: ${s.mav.ausgezahlt.map((x) => `${monthName(x.monat)} ${H(x.stunden)}`).join(' · ')}</div>` : ''}</div>
      <div class="subh">🌴 Urlaubsgeld je Tarifurlaubstag</div>
      <div class="grid3">${fld('Faktor', 'urlaub.ugFaktor', deNum(s.urlaub.ugFaktor), 'inputmode="decimal"')}${fld('Teiler', 'urlaub.ugTeiler', deNum(s.urlaub.ugTeiler), 'inputmode="decimal"')}<div><span class="label">pro Tag</span><div class="field calc num" id="ugTag">${nf((C.monatsentgelt(s) / (Number(s.urlaub.ugTeiler) || 21.75)) * (Number(s.urlaub.ugFaktor) || 0))} €</div></div></div>
      <div class="hint">Grundlohn ÷ Teiler × Faktor</div>`)}
    ${sec('mehrarbeit', 'Zeitkonten & Urlaub', `<div class="subh" style="margin-top:0">⏱️ Zeitkonto & FZA</div><div class="grid2">${fld(`Zeitkonto-Stand (h) ${info('zk')}`, 'zk.stand', deNum(s.zk.stand), 'inputmode="decimal"')}<div><label class="label">Stand vom</label><input class="field" type="date" data-set="zk.datum" value="${esc(s.zk.datum)}"></div></div>
      <div class="notice info">${zkInfo}</div>
      <div class="grid2 mt">${fld('Maximum (h)', 'zk.max', deNum(s.zk.max), 'inputmode="decimal"')}${fld('Minimum (h)', 'zk.min', deNum(s.zk.min), 'inputmode="decimal"')}</div>
      ${sw('Samstag-Zuschlag 25 % fürs Zeitkonto', 'zk.samstagBonus', s.zk.samstagBonus, 'Samstagsstunden, die ins Zeitkonto laufen, zählen ×1,25')}
      <div class="grid2">${fld('FZA-Konto (h)', 'urlaub.fzaStand', deNum(s.urlaub.fzaStand), 'inputmode="decimal"')}<div><label class="label">FZA Stand vom</label><input class="field" type="date" data-set="urlaub.fzaDatum" value="${esc(s.urlaub.fzaDatum)}"></div></div>
      <div class="subh">⏳ Konto Mehrarbeit zur Verrechnung</div>
      <div class="grid2">${fld('Stunden (h)', 'mav.stunden', deNum(s.mav.stunden || ''), 'inputmode="decimal" placeholder="z. B. 24"', s.mav.datum ? `Stand vom ${dShort(s.mav.datum)}${s.mav.datum.slice(0, 4)}` : '')}<div><span class="label">Aktuell</span><div class="field calc num">${H(C.kurzPlan(st, calc.absMap).rest)}</div><div class="hint">nach Kurzarbeitstagen</div></div></div>
      <div class="hint">Wird im Gehalt bei der Mehrarbeit angezeigt (Stunden × Stundenlohn). Bei Kurzarbeit werden zuerst je Tag 7 volle Stunden davon genommen. Auszahlen: unter <b>Verdienst</b>.</div>
      <div class="subh">📉 Kurzarbeit</div>
      ${sw('Kurzarbeit', 'kurz.aktiv', s.kurz.aktiv, 'Dann kannst du Kurzarbeit in der Urlaubsplanung eintragen')}
      ${s.kurz.aktiv ? `<div class="hint">Kurzarbeit trägst du tageweise in der Urlaubsplanung ein – auch über mehrere Monate. Danach wird Mehrarbeit automatisch 3 Monate lang nur mit Zuschlägen ausgezahlt.</div>
      <div class="hint">Je Kurzarbeitstag: ${Number(s.steuer.kinderFB) >= 0.5 ? '67 %' : '60 %'} vom Tagesgehalt (${nf(C.stundenlohn(s) * C.tagessoll(s))} €) – 67 % ab einem Kinderfreibetrag von 0,5. Steht auf dem Konto Mehrarbeit zur Verrechnung noch mindestens 7 h, werden stattdessen 7 h davon genommen.</div>` : ''}
      <div class="subh">🌴 Urlaub</div><div class="between"><span class="label" style="margin:0">Jahr wählen ${info('urlaubsjahr')}</span></div>
      <div class="minirow mt-s">${[curY - 1, curY, curY + 1, curY + 2].map((yy) => `<button class="chip" aria-pressed="${yy === Y}" data-act="setYear" data-y="${yy}">${yy}</button>`).join('')}</div>
      <div class="ybox mt">
        <div class="grid2">${fld(`Tarifurlaub ${Y} (Tage)`, `urlaub.jahre.${Y}.tarif`, deNum(jc.tarif ?? ''), `inputmode="decimal" placeholder="z. B. ${s.urlaub.tarifTage}"`)}${fld(`T-Zug ${Y} (Tage)`, `urlaub.jahre.${Y}.tzug`, deNum(jc.tzug ?? ''), `inputmode="decimal" placeholder="z. B. ${s.urlaub.tzugTage}"`)}</div>
        <div class="label mt">Stand (optional – z. B. heute)</div>
        <div class="grid2">${fld('Tarifurlaub noch frei', `urlaub.jahre.${Y}.rest`, deNum(jc.rest ?? ''), 'inputmode="decimal" placeholder="z. B. 11"')}${fld('T-Zug noch frei', `urlaub.jahre.${Y}.tzugRest`, deNum(jc.tzugRest ?? ''), 'inputmode="decimal" placeholder="z. B. 2"')}
        <div><label class="label">Stand vom</label><input class="field" type="date" data-set="urlaub.jahre.${Y}.restDatum" value="${esc(jc.restDatum || '')}"></div></div>
        <div class="hint">${jc.rest !== undefined && jc.rest !== '' ? `Ab ${jc.restDatum ? dShort(jc.restDatum) : 'heute'} wird jeder geplante Tarifurlaub von ${D1(jc.rest)} Tagen abgezogen → aktuell <b>${D1(yv.rest ?? 0)} T</b> frei. Rest wird bis 31.03.${Y + 1} mitgenommen.` : yv.carryIn ? `${D1(yv.carryIn)} T aus ${Y - 1} kommen dazu (nutzbar bis 31.03.${Y}).` : 'Ohne Stand: Anspruch minus geplanter Urlaub.'}</div>
      </div>
      <div class="label mt">Standard für alle Jahre</div>
      <div class="grid2">${fld('Tarifurlaub (Tage/Jahr)', 'urlaub.tarifTage', deNum(s.urlaub.tarifTage), 'inputmode="decimal"')}${fld('T-Zug (Tage/Jahr)', 'urlaub.tzugTage', deNum(s.urlaub.tzugTage), 'inputmode="decimal"')}</div>
      <div class="subh">📧 Urlaubsplanung per Mail</div>
      <div class="grid2">${fld('Chef (Name)', 'mail.anrede', s.mail.anrede, 'placeholder="z. B. Herr Maier"')}${fld('E-Mail Chef', 'mail.an', s.mail.an, 'type="email" inputmode="email" placeholder="chef@firma.de"')}</div>
      <div class="grid2 mt-s">${fld('Dein Name (Gruß)', 'mail.name', s.mail.name, 'placeholder="z. B. Daniel"')}<div></div></div>`)}
    ${sec('steuer', 'Steuer (für Gehalt)', `<div class="grid2"><div><label class="label">Steuerklasse ${info('stkl')}</label><select class="field" data-set="steuer.klasse" data-type="num">${[1, 2, 3, 4, 5, 6].map((k) => `<option value="${k}" ${Number(s.steuer.klasse) === k ? 'selected' : ''}>${['I', 'II', 'III', 'IV', 'V', 'VI'][k - 1]}</option>`).join('')}</select></div>
      <div style="grid-column:1/-1"><label class="label">Krankenkasse ${info('kv')}</label>${kasseSelect('data-kasse="s"', s.steuer.kasse)}<div class="hint">${kasseHint(s.steuer.kasse, s.steuer.kvZusatz)}</div></div>
      ${s.steuer.kasse === '__andere' ? fld('KV-Zusatzbeitrag (%)', 'steuer.kvZusatz', deNum(s.steuer.kvZusatz), 'inputmode="decimal" placeholder="z. B. 2,9"') : ''}
      ${fld('Kinderfreibeträge', 'steuer.kinderFB', deNum(s.steuer.kinderFB), 'inputmode="decimal"', 'laut Abrechnung, z. B. 0,5 / 1')}${fld('Kinder (Pflegevers.)', 'steuer.kinderPV', s.steuer.kinderPV, 'inputmode="numeric"', Number(s.steuer.kinderFB) > 0 && !Number(s.steuer.kinderPV) ? '⚠️ Kinder hier eintragen – sonst rechnet Toki den Kinderlosen-Zuschlag' : 'Anzahl Kinder – senkt den Pflegebeitrag')}</div>
      <div class="grid2">${fld(`Geburtsjahr ${info('alter')}`, 'steuer.geburtsjahr', s.steuer.geburtsjahr || '', 'inputmode="numeric" placeholder="z. B. 1990"')}<div></div></div>
      ${sw('Kirchensteuer', 'steuer.kirche', s.steuer.kirche)}${sw('Freiwillig gesetzlich versichert', 'steuer.freiwillig', s.steuer.freiwillig, 'Einkommen über der Versicherungspflichtgrenze: Beitrag wird abgeführt, Arbeitgeber zahlt Zuschuss – unterm Strich gleich, Anzeige wie auf deiner Abrechnung')}
      ${!s.steuer.geprueft ? '<button class="btn soft sm" data-act="steuerOk">✓ Angaben stimmen so</button>' : '<p class="xs muted">✓ Steuerdaten geprüft</p>'}
      ${(() => { const km = [...C.kurzMonate(calc.absMap)].sort(); const nz = C.nurZuschlag(st, C.ym(today), calc.absMap); return `<label class="switch"><span>Mehrarbeit: nur Zuschläge auszahlen<br><span class="xs muted">Automatisch: im Kurzarbeitsmonat und den 2 Monaten danach werden nur die Zuschläge ausgezahlt, die Grundstunden gehen aufs Konto Mehrarbeit zur Verrechnung. ${km.length ? `Kurzarbeit eingetragen: ${km.map(monthName).join(', ')}.` : 'Keine Kurzarbeit eingetragen – Mehrarbeit wird voll gerechnet.'}</span></span><input type="checkbox" disabled ${nz ? 'checked' : ''}></label>`; })()}
      <button class="btn mt" data-act="steuerKlaerung">🧾 Steuererklärung</button>`)}
    ${sec('konto', `${Sync.code ? '☁ ' : ''}Synchronisation Endgeräte${Sync.code ? ` <span class="syncdot ${sync.status}"></span>` : ''}`, '<div id="syncinfo">' + syncInfoHtml() + '</div>')}
    ${sec('daten', 'Datentransport', `<p class="small muted">Deine Daten liegen nur in diesem Browser auf diesem Gerät. Für Handy ↔ PC: hier exportieren und am anderen Gerät importieren.</p>
      <div class="grid2"><button class="btn" data-act="export">Exportieren</button><label class="btn soft" style="position:relative">Importieren<input type="file" accept=".json,application/json" data-act="importFile" style="position:absolute;inset:0;opacity:0"></label></div>
      <button class="btn ghost mt-s" data-act="importPaste">Aus Text einfügen</button>
      <label class="btn soft mt-s" style="position:relative;width:100%">💶 Entgeltabrechnung (PDF) einlesen<input type="file" accept=".pdf,application/pdf" data-act="slipFile" style="position:absolute;inset:0;opacity:0"></label>
      <button class="btn ghost mt-s" data-act="releases">📝 Release Notes</button>
      <label class="btn soft mt-s" style="position:relative;width:100%">📄 Zeitnachweis (PDF) einlesen<input type="file" accept=".pdf,application/pdf" data-act="pdfFile" style="position:absolute;inset:0;opacity:0"></label>
      <div class="subh">📁 PDFs auf diesem Gerät aufbewahren</div>
      ${sw('Zeitnachweise speichern', 'dokumente.zeit', s.dokumente.zeit, 'Beim Einlesen wird das PDF hier abgelegt – anschauen im Gehalt unter „Dokumente“')}
      ${sw('Entgeltabrechnungen speichern', 'dokumente.lohn', s.dokumente.lohn, 'Bleiben nur auf diesem Gerät, werden nicht synchronisiert')}
      ${Ablage.count() ? `<p class="xs muted">${Ablage.count()} PDF${Ablage.count() === 1 ? '' : 's'} gespeichert.</p><button class="btn ghost sm" data-act="pdfClear">Gespeicherte PDFs löschen</button>` : ''}
      <button class="btn danger mt" data-act="reset">Alle Daten löschen</button>`)}
    ${sec('start', 'Erste Schritte & Hilfe', `<div class="helpgrid">
        <button class="helpbtn" data-act="erste"><span>🧭</span><b>Erste Schritte</b><small>Alle wichtigen Einstellungen geführt einrichten</small></button>
        <button class="helpbtn" data-act="walk"><span>👀</span><b>Walkthrough</b><small>Kurze Tour durch alle Reiter (mit Demo-Daten)</small></button>
        ${demo ? '' : '<button class="helpbtn" data-act="demoLogin"><span>🎬</span><b>Demo-Modus</b><small>Toki mit erfundenen Daten ausprobieren</small></button>'}
        <button class="helpbtn" data-act="homeAnl"><span>📲</span><b>Als App installieren</b><small>Bebilderte Anleitung – auch zum Weiterschicken</small></button>
      </div>`)}
    ${demo ? '<button class="btn danger big mt" data-act="demoExit">🎬 Demo-Modus verlassen</button>' : ''}
    <div class="support2 mt">
      <a class="sp2 sp2-heart" href="${SPENDE_URL}" target="_blank" rel="noopener">
        <span class="sp2-ic"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.3 2.4.2.4.8.4 1 0 .7-1.3 2.2-2.4 4.3-2.4 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z"/></svg></span>
        <span class="sp2-t"><b>Toki unterstützen</b><small>Kostenlos & werbefrei – eine kleine Spende hilft bei der Weiterentwicklung.</small></span>
        <span class="sp2-cta">Spenden</span></a>
      <button class="sp2" data-act="feedback">
        <span class="sp2-ic sp2-ic2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.8A8 8 0 1 1 21 12z"/><path d="M8.5 11h7M8.5 14h4"/></svg></span>
        <span class="sp2-t"><b>Feedback & Probleme</b><small>Fehler gefunden oder eine Idee? Schreib mir.</small></span>
        <span class="sp2-chev">›</span></button>
    </div>
    <p class="legal onbg"><button data-act="verTap" class="vertap">Toki v${RELEASES[0][0]}</button> · <button data-act="rechtlich" data-r="impressum">Impressum</button> · <button data-act="rechtlich" data-r="datenschutz">Datenschutz</button> · <button data-act="rechtlich" data-r="haftung">Haftung</button></p>`;
  }

  // ---------- Render ----------
  const root = document.getElementById('app');
  function render(keepScroll = true) {
    recompute();
    const y = window.scrollY;
    const s = S();
    document.body.dataset.theme = curTheme();
    const page = { feierabend: pageFeierabend, mehrarbeit: pageMehrarbeit, urlaub: pageUrlaub, netto: pageNetto, einstellungen: pageSettings }[ui.tab] || pageFeierabend;
    const onSet = ui.tab === 'einstellungen';
    root.innerHTML = `${demo ? '<div class="demobar">🎬 DEMO-MODUS · erfundene Daten <button data-act="demoExit">Beenden</button></div>' : ''}${ui.tryTheme ? `<div class="trybar"><span>🎨 Probe: ${esc(themeName(ui.tryTheme))}</span><span class="bb"><button data-act="themeBack">Zurück</button><button class="go" data-act="themeKeep">Als Standard</button></span></div>` : ''}<div class="top"><div class="brand">${LOGO_SVG}<span>TOKI</span></div><button class="iconbtn gearbtn ${onSet ? 'on' : ''}" data-act="tab" data-tab="${onSet ? ui.lastTab || 'feierabend' : 'einstellungen'}" title="${onSet ? 'Einstellungen schließen' : 'Einstellungen'}" aria-label="Einstellungen">${onSet ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>' : I.gear}</button></div><div class="page page-${ui.tab}">${page()}</div>`;
    document.getElementById('nav').innerHTML = `<div class="in">${NAV.map(([id, l, ic]) => `<button data-act="tab" data-tab="${id}" ${ui.tab === id ? 'aria-current="page"' : ''}>${ic}<span>${l}</span></button>`).join('')}</div>`;
    if (keepScroll) window.scrollTo(0, y);
    applyTheme();
    walkRefresh();
  }
  let lastTheme = null;
  function walkRefresh() { if (walkI >= 0) { const w = WALK[walkI]; let el = w && w.sel ? document.querySelector(w.sel) : null; if (el && w.card) el = el.closest('section, details') || el; if (el) el.classList.add('walk-hl'); } }
  function curTheme() { return ui.tryTheme && THEME_IDS.includes(ui.tryTheme) ? ui.tryTheme : S().theme; }
  function applyTheme() {
    if (lastTheme === curTheme()) return;
    lastTheme = curTheme();
    // Statusleiste/Notch-Bereich: Meta-Tag neu setzen (Safari übernimmt Änderungen sonst nicht zuverlässig) und html einfärben
    const cs = getComputedStyle(document.body);
    const bg = cs.getPropertyValue('--bg').trim() || '#17181c';
    const old = document.querySelector('meta[name=theme-color]');
    const meta = document.createElement('meta'); meta.name = 'theme-color'; meta.content = bg;
    if (old) old.replaceWith(meta); else document.head.appendChild(meta);
    document.documentElement.style.background = bg;
    document.documentElement.style.colorScheme = cs.colorScheme && cs.colorScheme !== 'normal' ? cs.colorScheme : 'light';
    requestAnimationFrame(() => FX.set(lastTheme));
  }

  // ---------- Aktionen ----------
  const setTab = (t) => { if (t === 'einstellungen' && ui.tab !== 'einstellungen') ui.lastTab = ui.tab; ui.tab = t; try { if (location.hash !== `#${t}`) history.replaceState(null, '', `#${t}`); } catch { /* */ } render(false); window.scrollTo({ top: 0 }); };
  function loadDate(d) {
    ui.date = d;
    const e = st.entries[d];
    if (e) { ui.start = e.start; ui.end = e.end; ui.half = !!e.half; }
    else { ui.start = st.pref.start || ui.start; ui.end = ''; ui.half = false; }
  }
  function delEntry(d) {
    const e = st.entries[d];
    sheet(`<h3>${esc(dLong(d))}</h3><p class="muted">Arbeitszeit ${esc(e.start)}–${esc(e.end)} · ${H(e.hours || 0)}</p>
      <div class="grid3 mt"><button class="btn ghost" data-act="close">Abbrechen</button><button class="btn" id="edEntry">Bearbeiten</button><button class="btn danger" id="delEntry">Löschen</button></div>`, (el) => {
      el.querySelector('#edEntry').addEventListener('click', () => {
        // Startseite mit Datum + Zeiten dieses Tages öffnen
        closeSheet(); loadDate(d); setTab('feierabend'); window.scrollTo({ top: 0, behavior: 'smooth' });
        toast(`✎ ${dShort(d)} – Zeiten anpassen und „Eintrag aktualisieren“ tippen`, 3200);
      });
      el.querySelector('#delEntry').addEventListener('click', () => { closeSheet(); confirmBox('Eintrag löschen?', `Arbeitszeit vom ${dLong(d)} (${esc(e.start)}–${esc(e.end)}) wird gelöscht.`, 'Löschen', () => { delete st.entries[d]; save(); if (ui.date === d) loadDate(d); render(); toast('Eintrag gelöscht'); }); });
    });
  }
  const A = {
    tab: (t) => setTab(t.dataset.tab),
    syncCreate: () => connectCode(Sync.generate(), true),
    syncJoin: () => {
      const c = Sync.clean((document.getElementById('syncCode') || {}).value);
      if (!Sync.valid(c)) return toast('Bitte den kompletten Code eingeben (TOKI- und 16 Zeichen)', 3500);
      connectCode(c, false);
    },
    syncShow: () => { ui.showCode = !ui.showCode; setSync(sync.status, sync.msg); },
    syncQR: () => { ui.showQR = !ui.showQR; setSync(sync.status, sync.msg); },
    syncCopy: async () => { try { await navigator.clipboard.writeText(Sync.pretty(Sync.code)); toast('✓ Code kopiert', 1800, 'ok'); } catch { ui.showCode = true; setSync(sync.status, sync.msg); toast('Code angezeigt – bitte abschreiben', 2500); } },
    syncMail: () => { location.href = `mailto:?subject=${encodeURIComponent('Toki Sync-Link')}&body=${encodeURIComponent(`Diesen Link auf dem anderen Gerät öffnen, dann sind die Toki-Daten verbunden:\n\n${Sync.link()}\n\nSync-Code: ${Sync.pretty(Sync.code)}`)}`; },
    syncNow: () => syncNow(true),
    kEdit: () => { ui.kEdit = true; render(); const i = document.getElementById('kont'); if (i) { i.focus(); i.select(); } },
    kDone: () => { ui.kEdit = false; render(); },
    erste: () => ersteSchritte(0),
    verTap: () => { const n = (ui.verTaps = (Date.now() - (ui.verT || 0) < 1500 ? (ui.verTaps || 0) : 0) + 1); ui.verT = Date.now(); if (n >= 5) { ui.verTaps = 0; statistikZeigen(); } },
    rechtlich: (t) => { const [h, b] = RECHT[t.dataset.r](); sheet(`<h3>${h}</h3><div class="recht">${b}</div><button class="btn mt" data-act="close">Schließen</button>`); },
    homeAnl: () => homeAnleitung(),
    feedback: () => {
      const ref = refNr();
      const body = `Hallo Dani,\n\n[Beschreibe hier dein Problem oder deinen Wunsch]\n\n\n---\nReferenz: ${ref}\nToki v${RELEASES[0][0]} · Design: ${themeName(curTheme())} · ${navigator.userAgent.includes('iPhone') ? 'iPhone' : navigator.userAgent.includes('Android') ? 'Android' : 'Browser'}`;
      location.href = `mailto:sirchdani@gmail.com?subject=${encodeURIComponent(`Probleme & Wünsche Toki – ${ref}`)}&body=${encodeURIComponent(body)}`;
    },
    demoLogin: () => confirmBox('Demo-Modus', 'Wirklich in den fiktiven Demo-Modus wechseln? Deine echten Daten bleiben unberührt und kommen beim Verlassen zurück.', 'Ja, Demo starten', () => setDemo(true), false),
    demoExit: () => { walkEnd(); setDemo(false); },
    krake: (t) => krake(Number(t.dataset.n) || 0),
    walk: () => (demo ? walkStart() : confirmBox('Walkthrough', 'Ich zeige dir Toki in ein paar Schritten – mit erfundenen Demo-Daten. Deine echten Daten bleiben unberührt und kommen danach zurück.', 'Los geht’s', () => { setDemo(true); setTimeout(walkStart, 400); }, false)),
    gyear: (t) => { ui.gyear = (ui.gyear || Number(ui.nmonth.slice(0, 4))) + Number(t.dataset.d); render(); },
    gotoMonth: (t) => { ui.nmonth = t.dataset.m; ui.nmode = 'ist'; render(); window.scrollTo({ top: 0 }); },
    slipDel: (t) => confirmBox('Abrechnung entfernen', `Gespeicherte Werte der Abrechnung ${monthName(t.dataset.m)} löschen?`, 'Entfernen', () => { delete st.abrechnungen[t.dataset.m]; save(); render(); }),
    steuerKlaerung: () => {
      let y = Number(today.slice(0, 4));
      const draw = () => { const el = document.querySelector('.sheet'); if (!el) return; const x = el.querySelector('.sheetx'); el.innerHTML = steuerHtml(y); if (x) el.prepend(x); bind(el); };
      const bind = (el) => {
        el.querySelectorAll('[data-stk]').forEach((b) => b.addEventListener('click', () => { y += Number(b.dataset.stk); draw(); }));
        const km = el.querySelector('#stkKm');
        if (km) km.addEventListener('change', () => { S().steuer.km = num(km.value); save(); draw(); });
      };
      sheet(steuerHtml(y), bind);
    },
    releases: () => sheet(`<h3>Release Notes</h3><div class="rel">${RELEASES.map(([v, d, items]) => `<div class="relv"><div class="relh"><b>v${v}</b><span>${d}</span></div><ul>${items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div><button class="btn mt" data-act="close">Schließen</button>`),
    vacMail: () => {
      const s = S();
      const list = st.absences.filter((a) => a.to >= today && a.type !== 'krank' && a.type !== 'kurz').sort((a, b) => (a.from < b.from ? -1 : 1));
      const half = Object.entries(st.entries).filter(([d, e]) => e.half && d >= today).map(([d]) => ({ from: d, to: d, type: 'tarif', half: true, fromEntry: true }));
      const all = list.concat(half).sort((a, b) => (a.from < b.from ? -1 : 1));
      if (!all.length) return toast('Ab heute ist kein Urlaub geplant', 2500);
      const fmtD = (d) => `${WD[C.dow(d)]} ${dShort(d)}${d.slice(0, 4)}`;
      const sums = {};
      const lines = all.map((a) => {
        const n = a.fromEntry ? 0.5 : C.workdaysBetween(a.from < today ? today : a.from, a.to, opt()).reduce((acc, d) => acc + ((calc.absMap.get(d) || {}).id === a.id ? calc.absMap.get(d).units : 0), 0);
        sums[a.type] = (sums[a.type] || 0) + n;
        return `• ${a.from === a.to ? fmtD(a.from) : `${fmtD(a.from)} – ${fmtD(a.to)}`} · ${C.TYPES[a.type].label}${a.half || n === 0.5 ? ' (halber Tag)' : ''} · ${D1(n)} ${n === 1 ? 'Tag' : 'Tage'}${a.note ? ` (${a.note})` : ''}`;
      });
      const total = Object.values(sums).reduce((x, y2) => x + y2, 0);
      const an = (s.mail.anrede || '').trim();
      const gruss = !an ? 'Hallo' : /^(hallo|hi|hey|servus|moin|guten|sehr geehrte|liebe|grüß|griaß)/i.test(an) ? an : `Hallo ${an}`;
      const body = `${gruss},\n\nhier meine geplanten Urlaubstage ab ${dShort(today)}${today.slice(0, 4)}:\n\n${lines.join('\n')}\n\nGesamt: ${D1(total)} Tage (${Object.entries(sums).map(([k, v]) => `${C.TYPES[k].label} ${D1(v)}`).join(', ')})\n\nViele Grüße\n${s.mail.name || ''}`.trim();
      const subject = `Urlaubsplanung${s.mail.name ? ` ${s.mail.name}` : ''}`;
      const href = `mailto:${encodeURIComponent(s.mail.an || '')}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      sheet(`<h3>Urlaubsplanung</h3><p class="small muted">An: ${esc(s.mail.an || '– (in den Einstellungen hinterlegen)')} · Betreff: ${esc(subject)}</p><textarea class="field" style="height:220px;font-size:13px;padding:10px;line-height:1.45" readonly id="vm">${esc(body)}</textarea>
        <div class="grid2 mt"><button class="btn soft" id="vmc">Text kopieren</button><a class="btn" href="${href}" id="vmo">Mail öffnen</a></div>`, (el) => {
        el.querySelector('#vmc').addEventListener('click', async () => { try { await navigator.clipboard.writeText(body); toast('✓ Kopiert', 1800, 'ok'); } catch { el.querySelector('#vm').select(); toast('Text markiert – bitte kopieren'); } });
      });
    },
    syncOff: () => confirmBox('Sync ausschalten?', 'Die Daten bleiben auf diesem Gerät und in der Cloud. Mit dem Code kannst du dich jederzeit wieder verbinden – notier ihn dir vorher.', 'Ausschalten', () => { Sync.set(''); st.meta.syncedAt = 0; persist(); setSync('off'); render(); toast('Sync aus'); }, false),
    pickDate: () => { ui.pickM = ui.date.slice(0, 7); openPicker(); },
    pickDay: (t) => { loadDate(t.dataset.d); closeSheet(); render(); },
    pickNav: (t) => { ui.pickM = shiftMonth(ui.pickM, Number(t.dataset.d)); openPicker(); },
    pickToday: () => { loadDate(today); closeSheet(); render(); },
    calTo: (t) => { ui.cal = t.dataset.m; render(); const c = document.querySelector('.kwcal'); if (c) c.scrollIntoView({ behavior: 'smooth', block: 'center' }); },
    close: () => closeSheet(),
    info: (t) => { const [h, b] = INFO[t.dataset.k]; sheet(`<h3>${h}</h3><div class="infotext">${b}</div><button class="btn mt" data-act="close">Alles klar</button>`); },
    toggle: (t) => { ui[t.dataset.k] = !ui[t.dataset.k]; save(); render(); },
    manH: () => confirmBox('Manuelle Zeit', 'Möchtest du eine manuelle Zeit eingeben? Du gibst die Industriestunden vor – Toki ermittelt daraus anhand deiner Kommen-Zeit die Gehen-Zeit.', 'Ja, eingeben', manHSheet, false),
    setEnd: (t) => { if (!t.dataset.t) return; ui.end = t.dataset.t; const inp = document.getElementById('work-end'); if (inp) inp.value = ui.end; updateFA(); },
    saveEntry: () => {
      const d = ui.date;
      const { pause, special } = dayPause(d);
      const raw = C.workedRaw(ui.start, ui.end, pause);
      if (raw === null) return;
      const r = C.capDay(raw);
      st.entries[d] = { start: ui.start, end: ui.end, pause, hours: r.hours, raw, capped: r.capped, half: ui.half && !special };
      st.pref.start = ui.start;
      save(); render();
      toast(`✓ Gespeichert · ${WD[C.dow(d)]}. ${dShort(d)} · ${ui.start}–${ui.end} Uhr`, 3000, 'ok');
    },
    dayMenu: (t) => delEntry(t.dataset.date),
    openWeek: (t) => { const k = t.dataset.w; ui.open[k] = !ui.open[k]; render(); },
    view: (t) => { ui.view = t.dataset.v; render(); },
    kmonth: (t) => { ui.kmonth = shiftMonth(ui.kmonth, Number(t.dataset.d)); render(); },
    year: (t) => { ui.year += Number(t.dataset.d); render(); },
    eye: () => { S().lohn.zeigen = !S().lohn.zeigen; save(); render(); },
    addNach: () => {
      const v = num(document.getElementById('nachH').value);
      if (v <= 0) return toast('Bitte Stunden eintragen');
      st.nach.push({ id: uid(), month: C.ym(today), hours: v, date: today }); ui.nachOn = false; save(); toast('✓ Nachbeantragte Stunden eingetragen'); render();
    },
    delNach: (t) => confirmBox('Nachbeantragung löschen?', 'Die Stunden fallen wieder aus dem Kontingent.', 'Löschen', () => { st.nach = st.nach.filter((n) => n.id !== t.dataset.id); save(); render(); }),
    vyear: (t) => { ui.vyear += Number(t.dataset.d); render(); },
    cal: (t) => { ui.cal = shiftMonth(ui.cal, Number(t.dataset.d)); render(); },
    selClear: (t, e) => { e.preventDefault(); ui.sel = null; render(); },
    day: (t) => {
      const d = t.dataset.d;
      if (!ui.sel && absAt(d)) return openAbsenceInfo(d);
      if (!ui.sel) { ui.sel = { from: d }; render(); return; }
      let { from } = ui.sel; let to = d;
      if (to < from) [from, to] = [to, from];
      ui.sel = { from, to }; render(); openAbsenceSheet(from, to);
    },
    delAbs: (t) => {
      const a = st.absences.find((x) => x.id === t.dataset.id);
      if (!a) return;
      confirmBox('Urlaub löschen?', `${C.TYPES[a.type].label}: ${a.from === a.to ? dLong(a.from) : `${dLong(a.from)} – ${dLong(a.to)}`}`, 'Löschen', () => { st.absences = st.absences.filter((x) => x.id !== a.id); save(); render(); });
    },
    nmonth: (t) => { ui.nmonth = shiftMonth(ui.nmonth, Number(t.dataset.d)); render(); },
    nmode: (t) => { ui.nmode = t.dataset.v; render(); },
    nurZaus: () => { S().lohn.mehrNurZuschlag = false; save(); render(); toast('✓ Mehrarbeit wird wieder voll gerechnet', 2200, 'ok'); },
    gmode: (t) => { ui.gmode = t.dataset.v; render(); },
    exportPdf: () => { if (!Report.pdf(reportData())) toast('Bitte Pop-ups für Toki erlauben – dann öffnet sich der Bericht zum Speichern als PDF', 4500); },
    exportXlsx: async () => { const d = reportData(); await saveFile(Report.xlsx(d), `Toki-Gehalt-${ui.nmonth}.xlsx`); toast('✓ Excel-Datei erstellt', 2000, 'ok'); },
    godManualOff: () => { const g = { ...godDefaults(), ...(st.pref.god || {}) }; g.manuell = ''; st.pref.god = g; save(); render(); },
    godReset: () => { st.pref.god = godDefaults(); save(); render(); },
    godCalc: () => { render(); toast('✓ Berechnet'); },
    goSet: (t) => { ui.setOpen = t.dataset.sec === 'urlaub' ? 'mehrarbeit' : t.dataset.sec; setTab('einstellungen'); },
    theme: (t) => {
      const id = t.dataset.id;
      if (id === S().theme && !ui.tryTheme) return;
      sheet(`<h3>${esc(themeName(id))}</h3><div class="th" style="pointer-events:none;margin:6px 0 12px"><div class="pv" style="background:${(THEMES.find((x) => x[0] === id) || [])[2]};height:90px">${FX.preview(id)}</div></div>
        <p class="small muted">Als Standard-Design merken (gilt auch nach jedem Neustart) oder erst mal nur probieren?</p>
        <div class="grid2 mt"><button class="btn ghost" id="thTry">Probieren</button><button class="btn" id="thStd">Standard-Design</button></div>`, (el) => {
        el.querySelector('#thTry').addEventListener('click', () => { ui.tryTheme = id === S().theme ? null : id; ui.setOpen = null; closeSheet(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
        el.querySelector('#thStd').addEventListener('click', () => { S().theme = id; ui.tryTheme = null; ui.setOpen = null; save(); closeSheet(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); toast(`✓ ${themeName(id)} ist jetzt dein Standard-Design`, 2200, 'ok'); });
      });
    },
    themeKeep: () => { S().theme = ui.tryTheme; ui.tryTheme = null; save(); render(); toast('✓ Als Standard-Design gemerkt', 2000, 'ok'); },
    ampGo: (t) => { ampHold = Date.now() + 6000; const i = Number(t.dataset.i); if (i !== (ui.ampIdx || 0) % 2) ampStep(1); },
    ampSek: (t) => { S().ampelSek = Number(t.dataset.v); save(); render(); },
    themeBack: () => {
      // zurück direkt in die Design-Übersicht
      const was = ui.tryTheme; ui.tryTheme = null; ui.setOpen = 'design'; const g = THEME_GROUPS.find((x) => x[2].includes(was)); if (g) ui['thg_' + g[0]] = true;
      setTab('einstellungen');
      setTimeout(() => { const el = document.querySelector('details[data-sec="design"]'); if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 60);
    },
    secClose: (t) => { ui.setOpen = null; render(); const el = document.querySelector(`details[data-sec="${t.dataset.sec}"]`); if (el) el.scrollIntoView({ block: 'center', behavior: 'smooth' }); },
    setYear: (t) => { ui.setYear = Number(t.dataset.y); render(); },
    steuerOk: () => { S().steuer.geprueft = true; save(); render(); },
    saveAll: () => { save(); render(); toast(storageOk ? '✓ Alle Einstellungen gespeichert' : '⚠ Speichern im Browser nicht möglich – bitte exportieren', 2600, storageOk ? 'ok' : ''); },
    addSonder: () => { S().lohn.sonder.push({ id: uid(), name: '', art: 'einmalig', monat: 12, modus: 'betrag', wert: 0 }); save(); render(); },
    delSonder: (t) => {
      const x = S().lohn.sonder[Number(t.dataset.i)];
      // Einmalige Zahlung, deren Monat dieses Jahr schon vorbei ist: fürs Gehalt dieses Jahres archivieren
      if (x && x.art === 'einmalig' && Number(x.wert) && Number(x.monat) < Number(today.slice(5, 7))) {
        st.sonderArchiv = [...(st.sonderArchiv || []), { ...x, gruppe: C.sonderGruppe(x), jahr: Number(today.slice(0, 4)) }];
        toast(`✓ Gelöscht – im Gehalt ${today.slice(0, 4)} bleibt ${x.name || 'die Sonderzahlung'} erhalten`, 2800, 'ok');
      }
      S().lohn.sonder.splice(Number(t.dataset.i), 1); save(); render();
    },
    export: async () => {
      const data = JSON.stringify({ app: 'Toki', v: 1, exported: new Date().toISOString(), ...st }, null, 1);
      const filename = `toki-daten-${today}.json`;
      try {
        if (window.claude && window.claude.use) {
          const dl = await window.claude.use('downloads');
          if (dl) { await dl.save({ filename, data: new Blob([data], { type: 'application/json' }) }); return; }
        }
      } catch { /* Fallback */ }
      try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = filename; document.body.appendChild(a); a.click(); a.remove(); } catch { /* */ }
      sheet(`<h3>Export</h3><p class="small muted">Falls kein Download startet: Text kopieren und am anderen Gerät unter „Aus Text einfügen“ einfügen.</p><textarea class="field" style="height:160px;font-size:12px;padding:10px" readonly id="exp">${esc(data)}</textarea><div class="grid2 mt"><button class="btn ghost" data-act="close">Schließen</button><button class="btn" id="cp">Kopieren</button></div>`,
        (el) => el.querySelector('#cp').addEventListener('click', async () => { try { await navigator.clipboard.writeText(data); toast('✓ Kopiert'); } catch { el.querySelector('#exp').select(); toast('Text markiert – bitte kopieren'); } }));
    },
    importPaste: () => sheet(`<h3>Daten einfügen</h3><textarea class="field" style="height:160px;font-size:12px;padding:10px" id="imp" placeholder="Exportierten Text hier einfügen"></textarea><div class="grid2 mt"><button class="btn ghost" data-act="close">Abbrechen</button><button class="btn" id="go">Importieren</button></div>`,
      (el) => el.querySelector('#go').addEventListener('click', () => doImport(el.querySelector('#imp').value))),
    pdfView: (t) => zeigePdf(t.dataset.art, t.dataset.m),
    pdfClear: () => confirmBox('PDFs löschen?', 'Alle auf diesem Gerät gespeicherten PDFs werden gelöscht. Die eingelesenen Werte bleiben.', 'Löschen', () => Ablage.clear().then(render)),
    reset: () => confirmBox('Alles löschen?', 'Alle Arbeitszeiten, Urlaube und Einstellungen werden auf diesem Gerät gelöscht. Das lässt sich nicht rückgängig machen.', 'Endgültig löschen', () => { st = norm({}); save(); Ablage.clear(); loadDate(today); render(); toast('Alles gelöscht'); }),
  };
  let pvT;
  function showPreview() {
    closePreview();
    const name = themeName(curTheme());
    const pv = document.createElement('div'); pv.id = 'pv'; pv.className = 'pvwrap';
    pv.innerHTML = `<div class="pvbar"><span>👁 Vorschau · <b>${esc(name)}</b></span><span class="xs">tippen zum Schließen</span></div><div class="pvframe"><div class="pvapp"><div class="top"><div class="brand">${LOGO_SVG}<span>TOKI</span></div></div>${pageFeierabend()}</div></div>`;
    const fr = pv.querySelector('.pvframe');
    const fx = document.getElementById('fx');
    if (fx) { const c = fx.cloneNode(true); c.removeAttribute('id'); c.className = 'pvfx'; fr.prepend(c); }
    const ff = document.getElementById('fxf');
    if (ff) { const c2 = ff.cloneNode(true); c2.removeAttribute('id'); c2.removeAttribute('style'); c2.className = 'pvfx pvfront'; c2.querySelectorAll('canvas').forEach((x) => x.remove()); fr.append(c2); }
    pv.addEventListener('click', closePreview);
    document.body.appendChild(pv);
    requestAnimationFrame(() => pv.classList.add('on'));
    pvT = setTimeout(closePreview, 3500);
  }
  function closePreview() { clearTimeout(pvT); const pv = document.getElementById('pv'); if (pv) pv.remove(); }
  function openPicker() {
    const m = ui.pickM;
    sheet(`<div class="cal-head"><button class="iconbtn" data-act="pickNav" data-d="-1">${I.left}</button><h3 style="margin:0">${monthName(m)}</h3><button class="iconbtn" data-act="pickNav" data-d="1">${I.right}</button></div>
      ${monthGrid(m, (d) => dayCell(d, m, 'pickDay'))}
      <div class="legend" style="justify-content:center"><span><i style="background:var(--primary);border-radius:50%"></i>Zeit gespeichert</span><span><i class="tdot tarif"></i>Urlaub</span></div>
      <div class="grid2 mt"><button class="btn ghost" data-act="close">Schließen</button><button class="btn soft" data-act="pickToday">Heute</button></div>`);
  }
  function doImport(text) {
    try {
      const d = JSON.parse(text);
      if (!d || typeof d !== 'object' || !d.settings) throw new Error('x');
      confirmBox('Daten ersetzen?', 'Die Daten auf diesem Gerät werden durch den Import ersetzt.', 'Importieren', () => { st = norm(d); save(); loadDate(ui.date); render(); toast('✓ Import erfolgreich'); }, false);
    } catch { closeSheet(); toast('Das ist keine gültige Toki-Datei'); }
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-act]');
    if (!t || t.tagName === 'INPUT') return;
    const f = A[t.dataset.act];
    if (f) { e.preventDefault(); f(t, e); }
  });
  document.addEventListener('toggle', (e) => {
    const t = e.target;
    if (t.dataset && t.dataset.fold) ui[t.dataset.fold] = t.open;
    if (t.dataset && t.dataset.vt) { ui.vopen = ui.vopen || {}; ui.vopen[t.dataset.vt] = t.open; }
    if (t.dataset && t.dataset.sec) { if (t.open) ui.setOpen = t.dataset.sec; else if (ui.setOpen === t.dataset.sec) ui.setOpen = null; }
  }, true);
  function setPath(obj, path, val) {
    const ks = path.split('.'); let o = obj;
    for (let i = 0; i < ks.length - 1; i++) { if (o[ks[i]] === undefined || o[ks[i]] === null || typeof o[ks[i]] !== 'object') o[ks[i]] = {}; o = o[ks[i]]; }
    if (val === undefined) delete o[ks[ks.length - 1]]; else o[ks[ks.length - 1]] = val;
  }
  function getPath(obj, path) { return path.split('.').reduce((o, k) => (o ? o[k] : undefined), obj); }
  document.addEventListener('input', (e) => {
    const t = e.target;
    if (t.dataset.bind === 'start' || t.dataset.bind === 'end') {
      ui[t.dataset.bind] = t.value;
      if (t.dataset.bind === 'start') { st.pref.start = t.value; save(); }
      // nur abhängige Teile neu zeichnen – Eingabefelder bleiben stehen (Zeit-Auswahl am Handy schließt sich nicht)
      updateFA();
    }
  });
  /** Wert eines Eingabefelds übernehmen und speichern (ohne Neuzeichnen) */
  function applyField(t) {
    if (t.dataset.kont) { const v = t.value.trim(); if (v === '') delete st.kontingent[t.dataset.kont]; else st.kontingent[t.dataset.kont] = num(v); save(); return true; }
    if (t.dataset.god !== undefined && t.dataset.god !== '') {
      const g = { ...godDefaults(), ...(st.pref.god || {}) };
      g[t.dataset.god] = t.type === 'checkbox' ? t.checked : t.dataset.str ? t.value : t.tagName === 'SELECT' ? Number(t.value) : t.dataset.god === 'manuell' && t.value.trim() === '' ? '' : num(t.value);
      // Gesamt-Mehrarbeit gesenkt (z. B. auf 0) → 25 %-Stunden gleich mitziehen, 50 % ergibt sich daraus
      if (t.dataset.god === 'mea' && Number(g.h25) > Math.max(0, Number(g.mea) || 0)) g.h25 = Math.max(0, Number(g.mea) || 0);
      st.pref.god = g; save(); return true;
    }
    if (t.dataset.sonder) {
      const [i, k] = t.dataset.sonder.split('.'); const o = S().lohn.sonder[Number(i)];
      o[k] = k === 'wert' || k === 'monat' ? num(t.value) : t.value; save(); return true;
    }
    if (t.dataset.set) {
      const path = t.dataset.set;
      const cur = getPath(C.defaults(), path);
      let v;
      if (t.dataset.type === 'bool' || t.type === 'checkbox') v = t.checked;
      else if (t.type === 'date') v = t.value;
      else if (path.startsWith('urlaub.jahre.')) v = t.value.trim() === '' ? undefined : num(t.value);
      else if (typeof cur === 'number' || t.dataset.type === 'num') v = t.value.trim() === '' ? 0 : num(t.value);
      else v = t.value;
      setPath(S(), path, v);
      if (path.startsWith('steuer.')) S().steuer.geprueft = true;
      if (path === 'zk.stand' || path === 'zk.datum') { if (!S().zk.datum) S().zk.datum = today; S().zk.setAt = Date.now(); }
      if (path === 'mav.stunden') { S().mav.datum = today; }
      if (path === 'urlaub.fzaStand' || path === 'urlaub.fzaDatum') { if (!S().urlaub.fzaDatum) S().urlaub.fzaDatum = today; S().urlaub.fzaSetAt = Date.now(); }
      if (/^urlaub\.jahre\.\d+\.(rest|tzugRest)$/.test(path) && v !== undefined) { const yy = path.split('.')[2]; if (!S().urlaub.jahre[yy].restDatum) S().urlaub.jahre[yy].restDatum = today; }
      save(); return true;
    }
    return false;
  }
  /** Kleine Live-Anzeigen in den Einstellungen nachziehen */
  function liveHints() {
    const s = S();
    const sl = document.getElementById('slAuto'); if (sl) sl.textContent = `${nf(C.stundenlohn(s))} €`;
    const slh = document.getElementById('slHint'); if (slh) slh.textContent = Number(s.lohn.stundenlohn) ? 'eigener Wert' : `= Grundgehalt ÷ (${D1(s.arbeit.wochenstunden)} h × 4,35)`;
    const ug = document.getElementById('ugTag'); if (ug) ug.textContent = `${nf((C.monatsentgelt(s) / (Number(s.urlaub.ugTeiler) || 21.75)) * (Number(s.urlaub.ugFaktor) || 0))} €`;
    const ts = document.getElementById('tsoll'); if (ts) ts.textContent = `= ${D1(C.tagessoll(s))} Std./Tag`;
  }
  const isText = (t) => t.tagName === 'INPUT' && !['checkbox', 'date', 'file', 'time'].includes(t.type);
  document.addEventListener('input', (e) => { const t = e.target; if (isText(t) && applyField(t)) liveHints(); });
  // Zahlenfelder: eine stehende 0 verschwindet beim Antippen, sonst wird der Inhalt markiert – einfach drüberschreiben
  document.addEventListener('focusin', (e) => {
    const t = e.target;
    if (t.tagName !== 'INPUT' || !/decimal|numeric/.test(t.inputMode || t.getAttribute('inputmode') || '')) return;
    if (/^[-+]?0([.,]0*)?$/.test(t.value.trim())) { t.dataset.zero = t.value; t.value = ''; return; }
    setTimeout(() => { try { if (document.activeElement === t) t.select(); } catch { /* */ } }, 0);
  });
  document.addEventListener('focusout', (e) => { const t = e.target; if (t.dataset && t.dataset.zero !== undefined) { if (t.value.trim() === '') t.value = t.dataset.zero; delete t.dataset.zero; } });
  document.addEventListener('change', (e) => {
    const t = e.target;
    if (t.dataset.bind === 'date') { if (t.value) { loadDate(t.value); render(); } return; }
    if (t.dataset.act === 'half') { ui.half = t.checked; render(); return; }
    if (t.dataset.kasse) {
      const name = t.value, k = C.KASSEN.find(([n]) => n === name);
      if (t.dataset.kasse === 's') { S().steuer.kasse = name; if (k) S().steuer.kvZusatz = k[1]; else if (!name) S().steuer.kvZusatz = 2.9; S().steuer.geprueft = true; }
      else { const g = { ...godDefaults(), ...(st.pref.god || {}) }; g.kasse = name; if (k) g.kvZusatz = k[1]; else if (!name) g.kvZusatz = 2.9; st.pref.god = g; }
      save(); render(); return;
    }
    if (t.dataset.act === 'nachToggle') { ui.nachOn = t.checked; render(); return; }
    if (t.dataset.act === 'docFile') {
      const fs = [...(t.files || [])]; t.value = '';
      if (fs.length) Promise.all(fs.map((f) => f.arrayBuffer())).then((bufs) => { docQueue.push(...bufs.slice(1)); docImport(bufs[0]); });
      return;
    }
    if (t.dataset.act === 'slipFile') { const f = t.files && t.files[0]; if (f) f.arrayBuffer().then(slipImport); t.value = ''; return; }
    if (t.dataset.act === 'pdfFile') { const f = t.files && t.files[0]; if (f) f.arrayBuffer().then(pdfImport); t.value = ''; return; }
    if (t.dataset.act === 'importFile') { const f = t.files && t.files[0]; if (f) f.text().then(doImport); t.value = ''; return; }
    if (!applyField(t)) return;
    if (t.dataset.kont) ui.kEdit = false;
    liveHints();
    if (t.dataset.god === 'manuell' && t.value.trim() !== '') toast('✋ Manueller Wert – Grundlohn & Mehrarbeit werden ignoriert', 2800);
    // Neu zeichnen nur, wo sich sichtbar etwas ändert; das als Nächstes angetippte Feld behält den Fokus
    const path = t.dataset.set || '';
    const needs = t.dataset.kont || t.dataset.god !== undefined || t.dataset.struct || t.type === 'checkbox' || t.tagName === 'SELECT' || t.type === 'date' || path.startsWith('urlaub.jahre.') || path === 'zk.stand' || path === 'urlaub.fzaStand';
    if (!needs) return;
    const ae = document.activeElement;
    const key = ae && ae !== t && ae.dataset ? Object.entries(ae.dataset).find(([k]) => ['set', 'god', 'kont', 'sonder'].includes(k)) : null;
    render();
    if (key) { const n = document.querySelector(`[data-${key[0]}="${key[1]}"]`); if (n) n.focus({ preventScroll: true }); }
  });
  window.addEventListener('hashchange', () => {
    const lg = Sync.fromHash();
    if (lg) { if (typeof lg === 'string') connectCode(lg, false); else toast(`⚠ ${lg.error}`, 4000); return; }
    const h = location.hash.slice(1); if (TABS.some((x) => x[0] === h) && h !== ui.tab) { ui.tab = h; render(false); } });

  // Start
  const login = Sync.fromHash();
  if (login) ui.setOpen = 'konto';
  const h0 = location.hash.slice(1);
  if (TABS.some((x) => x[0] === h0)) ui.tab = h0;
  // Geteilter Link „…/Toki/#installieren“: Anleitung direkt zeigen; Hash entfernen, damit das Home-Symbol auf die normale App zeigt
  const zeigeInstall = h0 === 'installieren';
  if (zeigeInstall) { try { history.replaceState(null, '', location.pathname + location.search); } catch {} try { localStorage.setItem('toki-start-angeboten', '1'); } catch {} setTimeout(() => homeAnleitung(), 700); }
  loadDate(today);
  render(false);
  Ablage.init().then(() => { if (Ablage.count()) render(); });
  if (login && typeof login === 'string') { if (login !== Sync.code) connectCode(login, false); else syncNow(false); }
  else { if (login && login.error) toast(`⚠ ${login.error}`, 4000); if (Sync.code) syncNow(false); }
  // Update-Check: Startbildschirm-Apps und Browser halten die Seite gern im Cache – neue Version erkennen und anbieten
  const vnum = (v) => v.split('.').map(Number).reduce((a, x) => a * 1000 + x, 0);
  let updShown = false;
  let updLast = 0;
  function checkUpdate() {
    if (updShown || !/^https?:$/.test(location.protocol) || /claude|anthropic/.test(location.hostname)) return;
    if (Date.now() - updLast < 15 * 60000) return; // höchstens alle 15 min
    updLast = Date.now();
    const zeige = (v) => {
      if (!v || vnum(v) <= vnum(RELEASES[0][0])) return;
      updShown = true;
      const b = document.createElement('button'); b.className = 'updbar'; b.textContent = `✨ Neue Version ${v} – tippen zum Aktualisieren`;
      b.addEventListener('click', () => location.replace(`${location.pathname}?u=${Date.now()}${location.hash}`));
      document.body.appendChild(b);
    };
    // Nur die winzige version.json laden (statt der ganzen App mit ~800 KB)
    const base = location.pathname.replace(/[^/]*$/, '');
    fetch(`${base}version.json?v=${Date.now()}`, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((j) => zeige(j && j.version)).catch(() => {});
  }
  setTimeout(checkUpdate, 1500);
  if (!demo) setTimeout(() => Sync.ping(RELEASES[0][0]), 2000); // anonyme Zählung „App geöffnet“
  // Erstes Öffnen: Einrichtung/Tour anbieten (nur einmal; wer schon Daten hat, wird nicht gefragt)
  (() => {
    const K = 'toki-start-angeboten';
    let done; try { done = localStorage.getItem(K); } catch { done = '1'; }
    if (done || demo || login) return;
    try { localStorage.setItem(K, '1'); } catch {}
    const fresh = !Object.keys(st.entries).length && !st.absences.length && !Number(S().lohn.grundlohn);
    if (!fresh) return;
    setTimeout(() => sheet(`<div style="text-align:center"><div class="wiz-e">👋</div><h3 style="margin:6px 0">Hi, schön dass du da bist!</h3>
      <p class="small">Soll ich dir Toki kurz zeigen? Mit <b>Erste Schritte</b> richtest du in 2 Minuten alles ein, der <b>Walkthrough</b> zeigt dir die App mit Demo-Daten.</p></div>
      <button class="btn mt" id="ofErste">🧭 Erste Schritte</button><button class="btn soft mt-s" id="ofWalk">👀 Walkthrough</button><button class="btn ghost mt-s" id="ofNo">Nein danke</button>`, (el) => {
      el.querySelector('#ofErste').addEventListener('click', () => { closeSheet(); setTimeout(() => ersteSchritte(0), 80); });
      el.querySelector('#ofWalk').addEventListener('click', () => { closeSheet(); setDemo(true); setTimeout(walkStart, 400); });
      el.querySelector('#ofNo').addEventListener('click', () => { closeSheet(); setTimeout(() => sheet(`<h3>Kein Problem 👍</h3><p class="small">Du findest <b>Erste Schritte</b>, den <b>Walkthrough</b> und die Anleitung „Als App speichern“ jederzeit unter <b>Einstellungen → Erste Schritte & Hilfe</b>.</p><button class="btn mt" data-act="close">Alles klar</button>`), 80); });
    }), 2500);
  })();
  // Tageswechsel: bleibt Toki über Nacht offen (PC an, Tab offen), auf den neuen Tag springen
  function tagWechsel() {
    const neu = C.todayIso();
    if (neu === today) return;
    const alt = today, altM = C.ym(alt), altY = curY;
    const ae = document.activeElement;
    if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) && document.visibilityState === 'visible') return; // nicht mitten in einer Eingabe – beim nächsten Check
    today = neu; curY = Number(neu.slice(0, 4));
    for (const k of ['kmonth', 'nmonth', 'cal']) if (ui[k] === altM) ui[k] = C.ym(neu);
    for (const k of ['vyear', 'year', 'setYear']) if (ui[k] === altY) ui[k] = curY;
    if (ui.date === alt) { loadDate(neu); if (!st.entries[neu]) { ui.start = ''; ui.end = ''; } } // Beginn/Ende frei für den neuen Tag
    recompute(); render(false);
  }
  setInterval(tagWechsel, 60000);
  window.addEventListener('focus', tagWechsel);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { tagWechsel(); syncNow(false); checkUpdate(); } });
})();
