// Dynamische Branchen-Anpassung fuer JEDES Startup:
// Passt die 6 Gruendungsschritte, Rechtsformen, Raum-Namen, Raum-Aktionen, Fachrollen, Marketing-Kanaele und KPI-Begriffe exakt an das gewaehlte Geschaeftsmodell an!

export function getSectorType(ideaId) {
  if (ideaId === 'immo-bestand') return 'immo_bestand';
  if (ideaId === 'immo-dev') return 'immo_dev';
  if (ideaId === 'proptech-living') return 'immo_operator';
  if (ideaId === 'logistik-spedition') return 'logistics';
  if (ideaId === 'bitcoin-mining') return 'bitcoin_mining';
  if (['frisoer-salon', 'autohandel', 'taxi-zentrale', 'landwirtschaft'].includes(ideaId)) return ideaId;
  if (['energie-netz', 'mehrweg-netz', 'kultur-food', 'pflege-sensorik', 'orbital-space', 'ev-gigafactory', 'neuro-link', 'tunnel-mobility', 'humanoid-ai'].includes(ideaId)) {
    return 'hardware_green';
  }
  return 'software_saas';
}

export function isRealEstateSector(ideaId) {
  return ['immo-bestand', 'immo-dev', 'proptech-living'].includes(ideaId);
}

// Branchenspezifische 6-stufige Gruendungsplan-Werkstatt!
export function getSectorBusinessPlanSteps(idea) {
  const sector = getSectorType(idea.id);

  // ==================== A) REALISTISCHE IMMOBILIEN-WERKSTATT ====================
  if (isRealEstateSector(idea.id)) {
    return [
      {
        step: 1,
        title: 'Schritt 1/6 · Standort- & Ankaufsprofil',
        question: `„Willkommen! Für euer Immobilienunternehmen ${idea.defaultCompany} entscheidet der Einkauf über den Gewinn. In welchen Lagen kauft ihr ein?“`,
        options: [
          {
            id: 'b-cities',
            label: '🏘️ Wachsende B-Städte & Unistandorte (5,5–7,0 % Mietrendite)',
            desc: 'Gesundes Verhältnis aus laufendem Miet-Cashflow, Wertsteigerung und bezahlbarem Einkaufsfaktor (~15x).',
            score: 2,
            feedback: 'Goldrichtig! Im Einkauf liegt der Gewinn: B-Städte tragen Zins und Tilgung ab Tag 1 aus der laufenden Miete.',
            effects: { demandBonus: 0.14, knowledge: 1 }
          },
          {
            id: 'trophy-a',
            label: '💎 Reine Luxus-A-Metropolen zum 32-fachen Jahresmiet-Faktor',
            desc: 'Prestigeträchtig, aber kaum laufende Mietrendite (3,1 %) bei ~4 % Bankzins.',
            score: 1,
            feedback: 'Vorsicht vor negativer Zinsdifferenz! Bei Faktor 32 frisst der Kapitaldienst jeden Monat Liquidität.',
            effects: { hype: 8 }
          },
          {
            id: 'blind-auction',
            label: '🎲 Ungesehene Problem-Immobilien ohne Besichtigung ersteigern',
            desc: 'Billiger Quadratmeterpreis, aber hohes Risiko für Hausschwamm und Leerstand.',
            score: 0,
            feedback: 'Dr. Thaler warnt dringend: Ohne technische Due Diligence wird ein vermeintliches Schnäppchen schnell zum Millionengrab!',
            effects: { devCostPenalty: 0.1 }
          }
        ]
      },
      {
        step: 2,
        title: 'Schritt 2/6 · Wertschöpfungs-Hebel am Objekt',
        question: '„Wie steigert ihr den Wert und Ertrag eurer Immobilien konkret — ohne Mieter:innen unfair zu verdrängen?“',
        options: [
          {
            id: 'geg-kfw-attic',
            label: '☀️ Energetische Sanierung (Wärmepumpe/PV + KfW) & Dachgeschoss-Ausbau',
            desc: 'Senkt Heizkosten für Mieter:innen, holt bis zu 25 % Tilgungszuschuss und schafft neue Wohnfläche.',
            score: 2,
            feedback: 'Brillante Strategie! Das hebt den Bewertungs-Faktor, schützt vor CO₂-Abgaben und schafft echten Wohnraum.',
            effects: { demandBonus: 0.12, churnBonus: 0.015, knowledge: 1 }
          },
          {
            id: 'cosmetic-flip',
            label: '🖌️ Nur Fassade streichen und sofort teuer weiterverkaufen',
            desc: 'Schneller Umschlag, löst aber weder Heizungs- noch Substanzprobleme.',
            score: 1,
            feedback: 'Achtung Steuerfalle: Ab mehr als 3 Objektverkäufen in 5 Jahren stuft das Finanzamt euch als gewerblichen Grundstückshandel ein!',
            effects: { hype: 4 }
          },
          {
            id: 'zero-maint',
            label: '🏚️ Instandhaltung auf null streichen, um Cash zu sparen',
            desc: 'Kurzfristig mehr Überschuss, langfristig Mietminderungen und Substanzverlust.',
            score: 0,
            feedback: 'Schlechte Idee: Instandhaltungsstau führt zu Mietminderungen, Leerstand und sinkenden Beleihungswerten!',
            effects: { demandBonus: -0.06 }
          }
        ]
      },
      {
        step: 3,
        title: 'Schritt 3/6 · Mietspiegel & Preiskalkulation',
        question: '„Der örtliche Mietspiegel liegt im Schnitt bei 9,50 € bis 11,50 €/m² Nettokaltmiete. Wie kalkuliert ihr eure Neuvermietung & Verwaltung?“',
        options: [
          {
            id: 'social-low',
            label: '🌱 Bewusst günstig unter Mietspiegel (8,20 €/m²)',
            desc: 'Null Leerstand und sehr treue Hausgemeinschaft, aber knapperer Puffer für Zinsen.',
            score: 1,
            feedback: 'Sehr sozial und 0 % Fluktuation — achtet beim Einkauf umso strenger auf niedrige Kaufpreise!',
            effects: { chosenPrice: Math.round(idea.fairPrice * 0.85), churnBonus: 0.02 }
          },
          {
            id: 'fair-index',
            label: '⚖️ Fairer Mietspiegel + transparente Modernisierungsumlage',
            desc: 'Nachhaltig tragfähige Mieteinnahmen bei niedrigen Nebenkosten durch grünen Umbau.',
            score: 2,
            feedback: 'Saubere kaufmännische Kalkulation! Banken finanzieren diesen nachhaltigen Ertragswert bevorzugt.',
            effects: { chosenPrice: idea.fairPrice, knowledge: 1 }
          },
          {
            id: 'max-squeeze',
            label: '🦈 Maximale Reizgrenze über Mietpreisbremse ausreizen',
            desc: 'Kurzfristig hohe Soll-Miete, provoziert aber Rechtsstreitigkeiten und Auszüge.',
            score: 0,
            feedback: 'Rechtlich riskant: Verstöße gegen die Mietpreisbremse führen zu Rückforderungen und Rufschaden!',
            effects: { chosenPrice: Math.round(idea.fairPrice * 1.22) }
          }
        ]
      },
      {
        step: 4,
        title: 'Schritt 4/6 · Fremdkapital, Zinsbindung & Banken-Hebel',
        question: '„Immobilien leben vom Fremdkapital-Hebel (Leverage). Welche Finanzierungsarchitektur wählt ihr?“',
        options: [
          {
            id: 'dscr-solid',
            label: '🏦 20 % Eigenkapital, 10 Jahre Zinsbindung & KfW-Förderbaustein',
            desc: 'Planbare Annuität (Zins + 2 % Tilgung) und Schutz vor Zinsanstiegen.',
            score: 2,
            feedback: 'Genau das will der Kreditausschuss hören! Stabile Kapitaldienstfähigkeit (DSCR > 1,2x) sichert euer Wachstum.',
            effects: { knowledge: 2 }
          },
          {
            id: 'full-cash',
            label: '💶 Immobilien nur zu 100 % bar aus Eigenkapital bezahlen',
            desc: 'Keinerlei Schulden, aber ihr könnt jahrelang kaum ein zweites Haus kaufen.',
            score: 1,
            feedback: 'Extrem sicher, verschenkt aber den Eigenkapital-Hebel und den steuerlichen Schuldzinsenabzug!',
            effects: {}
          },
          {
            id: 'variable-110',
            label: '🔥 110 %-Vollfinanzierung (inkl. Nebenkosten) mit variablem Kurzfrist-Zins',
            desc: 'Maximaler Kaufrausch, aber schon +1 % Zinsanstieg drückt den Cashflow tief ins Minus.',
            score: 0,
            feedback: 'Genau daran sind in Zinswenden schon große Immobilienkonzerne gescheitert!',
            effects: { hype: 5 }
          }
        ]
      },
      {
        step: 5,
        title: 'Schritt 5/6 · Immobilien-Rechenprobe (Kapitaldienstfähigkeit)',
        question: '„Prüfungsfrage der kreditgebenden Bank: Ein Mehrfamilienhaus kostet 1.000.000 € und bringt 60.000 € Jahresnettokaltmiete. Wie hoch sind Bruttomietrendite und Kaufpreis-Faktor?“',
        options: [
          {
            id: 'wrong-immo-1',
            label: '🧮 12,0 % Mietrendite · Faktor 8,3',
            desc: 'Schätzung ohne Nachrechnen.',
            score: 0,
            feedback: 'Nicht ganz: 60.000 € ÷ 1.000.000 € = 6,0 % Bruttomietrendite, und 1.000.000 € ÷ 60.000 € = Faktor 16,7!',
            effects: {}
          },
          {
            id: 'correct-immo',
            label: '✅ 6,0 % Bruttomietrendite · Kaufpreis-Faktor 16,7',
            desc: '60.000 € ÷ 1 Mio. € = 6,0 % (Kehrwert: 16,7 Jahresmieten).',
            score: 2,
            feedback: 'Perfekt! Mit 6,0 % Anfangsrendite sind 3,9 % Zins + 2,0 % Tilgung aus den Mieten sauber darstellbar (+2 Wissen)!',
            effects: { knowledge: 2 }
          },
          {
            id: 'wrong-immo-2',
            label: '📉 3,0 % Mietrendite · Faktor 33,3',
            desc: 'Um den Faktor zwei verrechnet.',
            score: 1,
            feedback: 'Knapp vorbei: Bei 60.000 € Jahresmiete auf 1 Mio. € Kaufpreis liegt ihr bei starken 6,0 % (Faktor 16,7).',
            effects: { knowledge: 1 }
          }
        ]
      },
      {
        step: 6,
        title: 'Schritt 6/6 · Steuer-Struktur im Immobilienbereich',
        question: '„Letzte Weichenstellung: Worauf achtet ihr steuerlich beim Aufbau eures Immobilienbestands?“',
        options: [
          {
            id: 'vvgmbh-holding',
            label: '🏛️ Trennung von Bestand (vvGmbH: 0 % Gewerbesteuer § 9 Nr. 1) & Bauträger-Handel',
            desc: 'Mietgewinne nur mit ~15,8 % Körperschaftsteuer versteuern und Gebäude-AfA voll nutzen!',
            score: 2,
            feedback: 'Meisterklasse! Wer Bestandsvermietung sauber vom Bauträger-Verkauf trennt, spart jedes Jahr massiv Gewerbesteuer!',
            effects: { sixMonthGoal: 30, knowledge: 2 }
          },
          {
            id: 'mix-everything',
            label: '🗃️ Vermietung, Hausmeisterservice, Stromverkauf & schnellen Handel wild mischen',
            desc: 'Alles ungeprüft in einen Topf werfen.',
            score: 1,
            feedback: 'Vorsicht vor „gewerblicher Infizierung“: Schon kleine gewerbliche Nebeneinnahmen können das 0-%-Gewerbesteuerprivileg kosten!',
            effects: { sixMonthGoal: 40 }
          },
          {
            id: 'ignore-afa',
            label: '🙈 Abschreibungen (AfA) und Kaufpreisaufteilung komplett ignorieren',
            desc: 'Steuerformulare füllen sich schon irgendwie von selbst aus.',
            score: 0,
            feedback: 'Teurer Verzicht: Allein eine saubere Kaufpreisaufteilung (Gebäude vs. Grund & Boden) spart tausende Euro Steuern!',
            effects: { sixMonthGoal: 50 }
          }
        ]
      }
    ];
  }

  // ==================== A2) REALISTISCHE LOGISTIK- & SPEDITIONS-WERKSTATT ====================
  if (sector === 'logistics') {
    return [
      {
        step: 1,
        title: 'Schritt 1/6 · Logistik-Geschäftsmodell',
        question: `„Willkommen bei ${idea.defaultCompany}! Welche Frachten und Aufträge übernimmt deine Spedition?“`,
        options: [
          { id: 'b2b-contract', label: '🏭 B2B-Kontraktlogistik & regionale Linienverkehre', desc: 'Planbare Rahmenverträge mit Industrie & Handel, hohe Termintreue und stabile Margen.', score: 2, feedback: 'Stark! Wiederkehrende B2B-Linien sichern dir feste Auslastung statt Preiskampf.', effects: { demandBonus: 0.14, knowledge: 1 } },
          { id: 'cold-chain', label: '❄️ Spezial- & Kühltransporte (Pharma / Lebensmittel)', desc: 'Höhere Frachtraten pro Tour, aber strengere Hygiene- und Technik-Auflagen.', score: 2, feedback: 'Lukrativ! Wer Kühlketten beherrscht, hat kaum Billig-Konkurrenz.', effects: { demandBonus: 0.1, hype: 6, knowledge: 1 } },
          { id: 'cheap-parcel', label: '📦 Billigste Paket-Letzte-Meile im Preiskampf', desc: 'Viele Sendungen, aber hauchdünne Marge und hoher Fahrer-Verschleiß.', score: 0, feedback: 'Vorsicht: Ohne eigene Effizienz fressen Retouren und Personalkosten den Gewinn auf.', effects: { devCostPenalty: 0.1 } }
        ]
      },
      {
        step: 2,
        title: 'Schritt 2/6 · Fuhrpark & Antrieb',
        question: '„LKW-Maut, CO₂-Aufschlag und Kraftstoff sind deine größten Kostenblöcke. Wie stellst du deine Flotte auf?“',
        options: [
          { id: 'e-fleet', label: '⚡ E-Transporter & E-LKW mit eigenem Depot-Laden (Maut-befreit!)', desc: 'Höhere Anschaffung, aber 0 € CO₂-Maut, geringe Wartung und starke ESG-Punkte.', score: 2, feedback: 'Zukunftssicher! Die Maut-Ersparnis und grüne Ausschreibungen zahlen sich schnell aus.', effects: { demandBonus: 0.12, churnBonus: 0.015, knowledge: 1 } },
          { id: 'mixed-lease', label: '🚛 Leasing-Mix aus Euro-6-LKW & ersten E-Sprintern', desc: 'Flexibel skalierbar ohne hohe Kapitalbindung zum Start.', score: 1, feedback: 'Solider Start — behalte aber die CO₂-Maut im Blick.', effects: { demandBonus: 0.06 } },
          { id: 'old-diesel', label: '💨 Gebrauchte Alt-Diesel ohne Telematik', desc: 'Billig im Einkauf, aber hohe Werkstattkosten, Ausfälle und Maximal-Maut.', score: 0, feedback: 'Riskant: Ein einziger Motorschaden auf der Autobahn sprengt deinen Wochenplan.', effects: { devCostPenalty: 0.12 } }
        ]
      },
      {
        step: 3,
        title: 'Schritt 3/6 · Lager-Hub & Umschlag',
        question: '„Wie organisierst du Umschlag und Lagerhaltung für deine Kunden?“',
        options: [
          { id: 'cross-dock', label: '🏗️ Autobahn-Hub mit Cross-Docking & Scanner-Erfassung', desc: 'Ware wird direkt umgeschlagen statt teuer gelagert — minimale Liegezeit.', score: 2, feedback: 'Lehrbuch-Logistik! Schneller Umschlag bedeutet mehr Touren pro Woche.', effects: { demandBonus: 0.1, knowledge: 1 } },
          { id: 'partner-hub', label: '🤝 Kooperation mit mittelständischem Stückgut-Netzwerk', desc: 'Sofort deutschlandweite Abdeckung ohne eigenes Riesenlager.', score: 1, feedback: 'Clever für den Start, später lohnt ein eigener Hub.', effects: { hype: 5 } },
          { id: 'city-storage', label: '🏙️ Teures Innenstadt-Lager mit enger Zufahrt', desc: 'Hohe Miete und ständig Staus für 40-Tonner.', score: 0, feedback: 'Unwirtschaftlich: Speditionen gehören an Verkehrsknotenpunkte.', effects: { devCostPenalty: 0.08 } }
        ]
      },
      {
        step: 4,
        title: 'Schritt 4/6 · Disposition & Vermeidung von Leerfahrten',
        question: '„Jeder leere Kilometer verbrennt bares Geld. Wie disponierst du deine Touren?“',
        options: [
          { id: 'ai-route', label: '🗺️ Digitale Telematik, Live-ETA & automatische Rückfracht-Suche', desc: 'Senkt Leerfahrten unter 8 % und begeistert Kunden durch sekundengenaue Ankunftszeiten.', score: 2, feedback: 'Volltreffer! Weniger Leerfahrten sind der schnellste Hebel für deinen Gewinn.', effects: { demandBonus: 0.12, churnBonus: 0.01, knowledge: 1 } },
          { id: 'phone-excel', label: '📋 Disposition per Telefon & Excel-Liste', desc: 'Funktioniert bei 3 Fahrzeugen, bricht aber ab 10 LKW im Chaos zusammen.', score: 0, feedback: 'Bei Wachstum verlierst du schnell den Überblick über Lenkzeiten und Rampen-Slots.', effects: { devCostPenalty: 0.08 } }
        ]
      },
      {
        step: 5,
        title: 'Schritt 5/6 · Frachtraten & Maut-Absicherung',
        question: '„Wie gestaltest du deine Frachtverträge mit den Kunden?“',
        options: [
          { id: 'floater', label: '📑 Rahmenverträge mit Energie- & Maut-Gleitklausel (95 €/Tour)', desc: 'Steigen Diesel oder Maut, passen sich die Raten fair an — Marge bleibt geschützt.', score: 2, feedback: 'Professionell! Genau so schützen sich echte Top-Speditionen.', effects: { chosenPrice: 95, demandBonus: 0.08, knowledge: 1 } },
          { id: 'dumping', label: '🏷️ Kampfpreis-Festvertrag ohne Klausel (69 €/Tour)', desc: 'Schnelle Aufträge, aber jeder Maut-Anstieg drückt dich sofort ins Minus.', score: 0, feedback: 'Gefährlich: Umsatz ohne Marge macht eine Spedition schneller pleite als Auftragsmangel.', effects: { chosenPrice: 69 } }
        ]
      },
      {
        step: 6,
        title: 'Schritt 6/6 · 6-Monats-Ziel für deine Spedition',
        question: '„Welches Ziel setzt du dir für die ersten 6 Monate auf der Straße?“',
        options: [
          { id: 'goal-solid', label: '🎯 35 feste Frachtkunden & 98 % Termintreue', desc: 'Realistisches, stabiles Fundament für die erste eigene Lagerhalle.', score: 2, feedback: 'Perfekter Plan — auf geht’s auf die Autobahn!', effects: { sixMonthGoal: 35, knowledge: 1 } },
          { id: 'goal-bold', label: '🚀 65 Frachtkunden & sofortige Expansion', desc: 'Ehrgeizig — erfordert konsequente Disposition und starkes Team.', score: 1, feedback: 'Mutig! Achte darauf, dass Fuhrpark und Fahrer mitwachsen.', effects: { sixMonthGoal: 65, hype: 6 } }
        ]
      }
    ];
  }

  // ==================== A3) REALISTISCHE BITCOIN-MINING- & RECHENZENTRUMS-WERKSTATT ====================
  if (sector === 'bitcoin_mining') {
    return [
      {
        step: 1,
        title: 'Schritt 1/6 · Strompreis & Energiequelle (Überlebensfrage!)',
        question: `„Beim Bitcoin-Mining entscheidet fast allein der Strompreis in Cent/kWh über Gewinn oder Pleite. Wo betreibst du ${idea.defaultCompany}?“`,
        options: [
          { id: 'ppa-curtailed', label: '🌬️ Direkt-PPA an Wind-/Wasserkraft-Überschuss (abgeregelter Strom)', desc: 'Du nutzt Strom, der sonst verloren ginge — extrem günstig (3–5 ct/kWh) und netzdienlich!', score: 2, feedback: 'Genial! Überschussstrom + Netzstabilisierung ist das Erfolgsgeheimnis profitabler Miner.', effects: { demandBonus: 0.16, knowledge: 1 } },
          { id: 'industrial-grid', label: '🏭 Normaler deutscher Industriestrom aus dem Netz (~18 ct/kWh)', desc: 'Sofort verfügbar, aber bei steigender Difficulty kaum profitabel.', score: 0, feedback: 'Warnung: Bei 18 ct/kWh fressen die Stromkosten nach dem nächsten Halving den gesamten Ertrag auf!', effects: { devCostPenalty: 0.15 } }
        ]
      },
      {
        step: 2,
        title: 'Schritt 2/6 · ASIC-Hardware & Kühlung',
        question: '„Welche Mining-Hardware und Kühltechnik installierst du in deinen Containern?“',
        options: [
          { id: 'immersion-new', label: '❄️ Aktuelle Effizienz-ASICs (<18 J/TH) mit Immersionskühlung', desc: 'Längere Lebensdauer, übertaktbar, flüsterleise und perfekt für Abwärme-Nutzung.', score: 2, feedback: 'Top-Setup! Höchste Effizienz pro Watt schützt dich in Bärenmärkten.', effects: { demandBonus: 0.12, churnBonus: 0.015, knowledge: 1 } },
          { id: 'used-air', label: '🌀 Gebrauchte Alt-Miner mit Luftkühlung', desc: 'Billig in der Anschaffung, aber hoher Stromverbrauch und laute Lüfter.', score: 1, feedback: 'Günstiger Einstieg, aber bei steigender Difficulty schnell veraltet.', effects: { hype: 4 } }
        ]
      },
      {
        step: 3,
        title: 'Schritt 3/6 · Abwärme-Verwertung & ESG',
        question: '„Deine Rechenzentren erzeugen rund um die Uhr 55–65 °C warme Abwärme. Was machst du damit?“',
        options: [
          { id: 'district-heat', label: '🌿 Einspeisung ins lokale Fernwärmenetz / Gewächshäuser', desc: 'Zweite stabile Einnahmequelle in Euro, Top-Image bei Gemeinden und echtes Gemeinwohl!', score: 2, feedback: 'Brillant! So wird dein Rechenzentrum zum gefeierten kommunalen Wärme-Partner.', effects: { demandBonus: 0.12, hype: 8, knowledge: 1 } },
          { id: 'vent-out', label: '💨 Wärme ungenutzt über Dachlüfter abblasen', desc: 'Kein Zusatzaufwand, aber verschenkte Einnahmen und Kritik vor Ort.', score: 0, feedback: 'Verschenktes Potenzial — moderne Rechenzentren verkaufen ihre Wärme!', effects: { devCostPenalty: 0.06 } }
        ]
      },
      {
        step: 4,
        title: 'Schritt 4/6 · Geschäftsmodell: Eigen-Mining vs. Hosting',
        question: '„Wie stabilisierst du deine monatlichen Cashflows trotz schwankendem Bitcoin-Kurs?“',
        options: [
          { id: 'hybrid-host', label: '⚖️ Hybrid: 60 % Eigen-Mining + 40 % B2B-Colocation-Hosting', desc: 'Hosting-Kunden zahlen planbare Euro-Gebühren, Eigen-Mining liefert den Kurs-Hebel.', score: 2, feedback: 'Sehr reif! So zahlst du Strom & Team immer sicher, auch im Krypto-Winter.', effects: { demandBonus: 0.12, churnBonus: 0.01, knowledge: 1 } },
          { id: 'all-in-hodl', label: '🎲 100 % Eigen-Mining & alles auf Kredit halten', desc: 'Maximaler Gewinn im Bullenmarkt, aber akute Pleitegefahr bei Kursrückgang.', score: 0, feedback: 'Riskant: Viele große Miner sind im Bärenmarkt genau an dieser Hebel-Strategie gescheitert.', effects: { hype: 10, devCostPenalty: 0.1 } }
        ]
      },
      {
        step: 5,
        title: 'Schritt 5/6 · Pool- & Ertragsmodell',
        question: '„Welches Ertragsziel pro aktivem Rack/Vertrag kalkulierst du?“',
        options: [
          { id: 'rate-solid', label: '⚡ Fairer Hosting- & Pool-Satz (118 €/Rack & Monat)', desc: 'Deckt Strom, Wartung und Firmware-Optimierung mit gesunder Marge.', score: 2, feedback: 'Sauber kalkuliert — stabile Cashflows ab dem ersten Container.', effects: { chosenPrice: 118, demandBonus: 0.08, knowledge: 1 } },
          { id: 'rate-high', label: '💎 Premium-Hosting inkl. KI-Compute-Umschaltung (145 €/Rack)', desc: 'Höherer Ertrag pro Einheit, aber anspruchsvollere Großkunden.', score: 1, feedback: 'Spannende Kombi aus Mining und KI-Rechenleistung!', effects: { chosenPrice: 145, hype: 5 } }
        ]
      },
      {
        step: 6,
        title: 'Schritt 6/6 · 6-Monats-Ausbauziel',
        question: '„Wie viele Racks / Hosting-Einheiten sollen in 6 Monaten stabil am Netz laufen?“',
        options: [
          { id: 'goal-rack-30', label: '🎯 30 effiziente Racks mit 99,5 % Uptime', desc: 'Solides, halving-sicheres Fundament.', score: 2, feedback: 'Starkes Fundament — schalte die Racks ans Netz!', effects: { sixMonthGoal: 30, knowledge: 1 } },
          { id: 'goal-rack-60', label: '🚀 60 Racks & eigenes Umspannwerk anpeilen', desc: 'Schnelles Wachstum mit hohem Kapitalbedarf.', score: 1, feedback: 'Ambitioniert — halte deine Stromkosten eisern im Griff!', effects: { sixMonthGoal: 60, hype: 6 } }
        ]
      }
    ];
  }

  // ==================== B) HARDWARE / PRODUKTION / GREENTECH WERKSTATT ====================
  if (sector === 'hardware_green') {
    const contrib = Math.round(idea.fairPrice * (1 - idea.varCostPct));
    const exactBreakEven = Math.ceil(idea.fixedBase / Math.max(1, contrib));
    return [
      {
        step: 1,
        title: 'Schritt 1/6 · Produkt- & Materialnutzen',
        question: `„Ihr baut mit ${idea.defaultCompany} ein greifbares physisches Produkt. Was überzeugt erste Pilotkunden sofort?“`,
        options: [
          { id: 'roi-hw', label: '⚙️ Messbare Einsparung bei Energie, Material & Betriebskosten', desc: 'Die Anschaffung rechnet sich für Kunden in wenigen Monaten.', score: 2, feedback: 'Stark! Physische Produkte mit klarem Kostenvorteil setzen sich auch in schwierigen Märkten durch.', effects: { demandBonus: 0.14, knowledge: 1 } },
          { id: 'gadget', label: '✨ Verspieltes Design-Objekt mit 12 Zusatzsensoren', desc: 'Sieht schick aus, verteuert aber die Stückliste erheblich.', score: 1, feedback: 'Achtet auf eure Stückkosten (BOM) — jedes unnötige Bauteil drückt eure Rohmarge!', effects: { devCostPenalty: 0.08 } },
          { id: 'untested', label: '📦 Ungetesteten Prototyp sofort in Massenproduktion geben', desc: 'Volles Risiko ohne Feldtest.', score: 0, feedback: 'Rückrufaktionen im Hardware-Bereich sind lebensgefährlich für junge Firmen!', effects: { hype: 5 } }
        ]
      },
      {
        step: 2,
        title: 'Schritt 2/6 · Fertigung & Lieferkette',
        question: '„Wo und wie lasst ihr die ersten Serien produzieren?“',
        options: [
          { id: 'eu-partner', label: '🏭 Europäischer Auftragsfertiger in Kleinserien + eigene Endmontage', desc: 'Kurze Lieferwege, hohe Qualität und kein Zoll-/Container-Risiko.', score: 2, feedback: 'Kluge Wahl! Schnelle Iterationszyklen und saubere Ökobilanz.', effects: { demandBonus: 0.12, churnBonus: 0.015, knowledge: 1 } },
          { id: 'own-factory', label: '🏗️ Sofort eine eigene Riesenfabrik auf der grünen Wiese bauen', desc: 'Enorme Fixkosten noch vor dem zehnten Kunden.', score: 0, feedback: 'Viel zu hohe Kapitalbindung am Tag 1 — startet schlank!', effects: {} },
          { id: 'cheap-far', label: '🚢 Billigst-Import mit 6 Monaten Vorlaufzeit', desc: 'Niedrige Stückkosten, aber gebundenes Kapital und Reklamationsrisiko.', score: 1, feedback: 'Kann später bei hohen Stückzahlen klappen, bremst aber schnelle Produktverbesserungen.', effects: {} }
        ]
      },
      {
        step: 3,
        title: 'Schritt 3/6 · Miet-/Service-Modell & Preis',
        question: `„Statt Einmalverkauf setzt ihr auf ein laufendes Service-/Mietmodell (Richtwert ~${idea.fairPrice} €/Mon.). Wie kalkuliert ihr?“`,
        options: [
          { id: 'low-hw', label: `🏷️ Kampfpreis (${Math.round(idea.fairPrice * 0.75)} €/Mon.)`, desc: 'Dünne Marge nach Material- und Wartungskosten.', score: 1, feedback: 'Bei physischen Gütern braucht ihr genug Puffer für Verschleiß und Logistik!', effects: { chosenPrice: Math.round(idea.fairPrice * 0.75) } },
          { id: 'fair-hw', label: `⚖️ Vollkosten-deckender Servicepreis (${idea.fairPrice} €/Mon.)`, desc: `Gesunder Deckungsbeitrag (${contrib} €) inklusive Wartung.`, score: 2, feedback: 'Tragfähig kalkuliert!', effects: { chosenPrice: idea.fairPrice, knowledge: 1 } },
          { id: 'high-hw', label: `💎 Hochpreis-Segment (${Math.round(idea.fairPrice * 1.25)} €/Mon.)`, desc: 'Verlangt zertifizierte Industriequalität.', score: 1, feedback: 'Sorgt in der Serien-Werkstatt rasch für entsprechende Reife!', effects: { chosenPrice: Math.round(idea.fairPrice * 1.25) } }
        ]
      },
      {
        step: 4,
        title: 'Schritt 4/6 · Zulassung & Schutzrechte',
        question: `„Wie schützt ihr euch gegen Nachbauten von ${idea.rivalName}?“`,
        options: [
          { id: 'cert-service', label: '🛡️ CE-/Qualitäts-Zertifizierung, Patentanmeldung & starkes Servicenetz', desc: 'Hohe Eintrittsbarriere für Nachahmer.', score: 2, feedback: 'Echter Wettbewerbsvorteil im Realgeschäft!', effects: { churnBonus: 0.015, knowledge: 1 } },
          { id: 'secret', label: '🕵️ Produkt vor niemandem zeigen', desc: 'Kein Kundenfeedback aus dem echten Einsatz.', score: 0, feedback: 'Praxistests beim Kunden sind unersetzlich!', effects: {} },
          { id: 'ads', label: '📣 Nur über Werbedruck wachsen', desc: 'Teuer ohne technische Überlegenheit.', score: 1, feedback: 'Bei Technikprodukten zählt Zuverlässigkeit mehr als laute Werbung.', effects: { hype: 5 } }
        ]
      },
      {
        step: 5,
        title: 'Schritt 5/6 · Gewinnschwelle (Stück-Deckungsbeitrag)',
        question: `„Rechenprobe: ${idea.fixedBase} € Basis-Fixkosten ÷ ${contrib} € Deckungsbeitrag je Einheit — ab wie vielen aktiven Einheiten seid ihr über der Schwelle?“`,
        options: [
          { id: 'w1', label: `🧮 Ab ${Math.max(2, Math.round(exactBreakEven * 0.4))} Einheiten`, desc: 'Zu knapp geschätzt.', score: 0, feedback: `Rechnerisch sind es aufgerundet ${exactBreakEven} Einheiten.`, effects: {} },
          { id: 'ok', label: `✅ Aufgerundet ${exactBreakEven} aktive Einheiten`, desc: 'Sauber durchgerechnet.', score: 2, feedback: `Exakt! Ab ${exactBreakEven} Einheiten deckt ihr die Basis-Fixkosten (+2 Wissen).`, effects: { knowledge: 2 } },
          { id: 'w2', label: `📈 Erst ab ${exactBreakEven * 6} Einheiten`, desc: 'Sehr konservativ.', score: 1, feedback: `Schon ab ${exactBreakEven} Einheiten sind die reinen Grundkosten gedeckt.`, effects: { knowledge: 1 } }
        ]
      },
      {
        step: 6,
        title: 'Schritt 6/6 · Rollout-Ziel für die ersten 6 Monate',
        question: '„Welches realistische Auslieferungsziel setzt ihr euch für das erste Halbjahr?“',
        options: [
          { id: 'g35', label: '🌱 35 zuverlässig laufende Referenz-Installationen', desc: 'Solider Serienanlauf ohne Qualitätsrisiko.', score: 2, feedback: 'Glaubwürdig und bankfähig!', effects: { sixMonthGoal: 35, knowledge: 1 } },
          { id: 'g70', label: '🚀 70 ausgelieferte Systeme mit Vertriebspartnern', desc: 'Sportlicher Hochlauf.', score: 2, feedback: 'Ambitioniert, aber machbar!', effects: { sixMonthGoal: 70, hype: 4 } },
          { id: 'g500k', label: '🦄 100.000 Geräte aus dem Stand!', desc: 'Logistisch unmöglich.', score: 0, feedback: 'Lieferketten wachsen schrittweise, nicht per Zauberstab.', effects: { sixMonthGoal: 400 } }
        ]
      }
    ];
  }

  // ==================== C) SOFTWARE / KI / PLATTFORM WERKSTATT ====================
  const contrib = Math.round(idea.fairPrice * (1 - idea.varCostPct));
  const exactBreakEven = Math.ceil(idea.fixedBase / Math.max(1, contrib));
  const lowPrice = Math.round(idea.fairPrice * 0.72);
  const highPrice = Math.round(idea.fairPrice * 1.28);

  return [
    {
      step: 1,
      title: 'Schritt 1/6 · Kernproblem & Software-Nutzen',
      question: `„Willkommen! Welches konkrete Alltagsproblem löst eure Plattform ${idea.defaultCompany}?“`,
      options: [
        { id: 'painkiller', label: '🎯 Messbarer Engpass-Löser im Tagesgeschäft', desc: 'Spart Nutzer:innen jede Woche sofort Zeit und Geld.', score: 2, feedback: 'Ausgezeichnet! Ein klar bezifferbarer ROI überzeugt sofort.', effects: { demandBonus: 0.12, knowledge: 1 } },
        { id: 'overload', label: '🧰 Überfrachtete Suite mit 25 Nebenfunktionen', desc: 'Komplizierte Bedienung und hohe Entwicklungskosten.', score: 1, feedback: 'Fokus schlägt Feature-Friedhof!', effects: { devCostPenalty: 0.08 } },
        { id: 'buzz', label: '✨ Reine Trend-Schlagworte ohne klaren Anwendungsfall', desc: 'Klingt spannend, löst aber kein echtes Problem.', score: 0, feedback: 'Schlagworte kündigen nach dem ersten Probemonat wieder.', effects: { hype: 8, demandBonus: -0.05 } }
      ]
    },
    {
      step: 2,
      title: 'Schritt 2/6 · Pilot-Zielgruppe',
      question: '„Welche Kundengruppe gewinnt ihr zuerst?“',
      options: [
        { id: 'niche', label: '🏢 Klar definierte Fachbranche mit kurzem Entscheidungsweg', desc: 'Schnelles Onboarding und starke Weiterempfehlung.', score: 2, feedback: 'Genau richtig — spitze Positionierung senkt den CAC!', effects: { demandBonus: 0.15, knowledge: 1 } },
        { id: 'all', label: '🌍 Ungefiltert den gesamten Massenmarkt', desc: 'Hohe Streuverluste im Marketing.', score: 0, feedback: 'Wer alle anspricht, überzeugt niemanden gezielt.', effects: { demandBonus: -0.05 } },
        { id: 'corp', label: '🏛️ Nur Großkonzerne ab Tag 1', desc: 'Lange Sicherheits- und Einkaufsprüfungen.', score: 1, feedback: 'Verlangt rasch hohe Produktreife im Labor.', effects: { hype: 4, knowledge: 1 } }
      ]
    },
    {
      step: 3,
      title: 'Schritt 3/6 · Abo-Preismodell (SaaS)',
      question: `„Der Markt-Richtwert liegt bei ${idea.fairPrice} €/Monat. Wie bepreist ihr eure Lizenz?“`,
      options: [
        { id: 'low', label: `🏷️ Einstiegstarif (${lowPrice} €/Monat)`, desc: 'Schnelle Registrierungen, kleinerer Deckungsbeitrag.', score: 1, feedback: 'Achtet bei niedrigem Preis streng auf eure Akquisekosten.', effects: { chosenPrice: lowPrice } },
        { id: 'fair', label: `⚖️ Wertorientierter Tarif (${idea.fairPrice} €/Monat)`, desc: `${contrib} € Deckungsbeitrag je Lizenz.`, score: 2, feedback: 'Gesunde SaaS-Unit-Economics!', effects: { chosenPrice: idea.fairPrice, knowledge: 1 } },
        { id: 'high', label: `💎 Enterprise-Tarif (${highPrice} €/Monat)`, desc: 'Hoher Umsatz pro Kunde, erfordert Top-Stabilität.', score: 1, feedback: 'Liefert zügig Produktstufen nach!', effects: { chosenPrice: highPrice } }
      ]
    },
    {
      step: 4,
      title: 'Schritt 4/6 · Technischer Schutzwall',
      question: `„Wie verteidigt ihr euch gegen ${idea.rivalName}?“`,
      options: [
        { id: 'workflow', label: '🔗 Tiefe Integration in Kundenabläufe & exzellenter Support', desc: 'Hohe Wechselhürde und treue Bestandskunden.', score: 2, feedback: 'Stark: Wer fest im Arbeitsalltag verankert ist, wird kaum gekündigt!', effects: { churnBonus: 0.015, knowledge: 1 } },
        { id: 'stealth', label: '🕵️ Jahrelang ohne echte Nutzer:innen programmieren', desc: 'Gefahr, am Markt vorbeizubauen.', score: 0, feedback: 'Frühes Kundenfeedback ist Gold wert!', effects: { hype: -4 } },
        { id: 'ads', label: '📡 Rein über Werbebudget übertönen', desc: 'Kostspielig ohne Produktvorsprung.', score: 1, feedback: 'Produktqualität muss mitwachsen.', effects: { hype: 5 } }
      ]
    },
    {
      step: 5,
      title: 'Schritt 5/6 · SaaS-Gewinnschwelle',
      question: `„${idea.fixedBase} € Basis-Fixkosten ÷ ${contrib} € Deckungsbeitrag: Ab wie vielen Kunden sind die Grundkosten gedeckt?“`,
      options: [
        { id: 'w1', label: `🧮 Schon ab ${Math.max(2, Math.round(exactBreakEven * 0.4))} Kunden`, desc: 'Bauchgefühl.', score: 0, feedback: `Aufgerundet sind es ${exactBreakEven} Kunden.`, effects: {} },
        { id: 'ok', label: `✅ Aufgerundet ${exactBreakEven} zahlende Kunden`, desc: 'Exakte Division.', score: 2, feedback: `Punktlandung (+2 Wissen)!`, effects: { knowledge: 2 } },
        { id: 'w2', label: `📈 Erst ab ${exactBreakEven * 7} Kunden`, desc: 'Großer Puffer.', score: 1, feedback: `Für die Grundkosten reichen bereits ${exactBreakEven} Kunden.`, effects: { knowledge: 1 } }
      ]
    },
    {
      step: 6,
      title: 'Schritt 6/6 · 6-Monats-Meilenstein',
      question: '„Welches Kundenziel tragt ihr für die ersten 6 Monate ein?“',
      options: [
        { id: 's35', label: '🌱 Verlässliche 35 Stammkunden', desc: 'Solide und glaubwürdig.', score: 2, feedback: 'Bestnote für realistische Planung!', effects: { sixMonthGoal: 35, knowledge: 1 } },
        { id: 's70', label: '🚀 Sportliche 70 Kunden', desc: 'Ehrgeiziger Wachstumspfad.', score: 2, feedback: 'Stimmig hergeleitet!', effects: { sixMonthGoal: 70, hype: 4 } },
        { id: 's1m', label: '🦄 1 Million zahlende Kunden sofort!', desc: 'Wunschdenken.', score: 0, feedback: 'Bleibt auf dem Teppich der Realität!', effects: { sixMonthGoal: 400 } }
      ]
    }
  ];
}

// Branchenspezifische Raum-, Rollen-, Produkt- & Marketing-Bezeichnungen!
export function getSectorLabels(ideaId) {
  if (isRealEstateSector(ideaId)) {
    return {
      isImmo: true,
      customerNoun: 'Miet-/Verwaltungseinheiten',
      priceNoun: 'Verwaltungs-/Miet-Satz',
      productNoun: 'Bau- & Sanierungskompetenz',
      capacityNoun: 'Verwaltungs-Kapazität',
      rooms: {
        chef: { name: 'Miet- & Bestandssteuerung', sub: 'Mietspiegel & Rendite' },
        scale: { name: 'Ankaufs- & Bauleitstand', sub: 'Objekt-Exposés & Bauträger' },
        studio: { name: 'Standort- & Richtfest-PR', sub: 'Bürgerdialog & Presse' },
        lab: { name: 'Planungs- & Sanierungsbüro', sub: 'BIM, Wärmepumpe & Modulbau' },
        hype: { name: 'Vermarktungs- & Maklerstudio', sub: 'Portale, Off-Market & Exposé' },
        people: { name: 'Bau- & Hausverwaltungs-Team', sub: 'Bauleitung, Verwaltung & Energie' },
        cafe: { name: 'Eigentümer- & Mieter-Treff', sub: 'Off-Market-Kontakte & Dialog' },
        impact: { name: 'Quartiers- & Klima-Werkstatt', sub: 'Mieterstrom, GEG & Sozialquote' },
        bank: { name: 'Objektfinanzierung & Kanzlei', sub: 'vvGmbH, Sonder-AfA & Bankhebel' }
      },
      labMethods: {
        'quick-hack': { title: 'Pinsel- & Oberflächen-Renovierung', desc: 'Schnell & günstig (+1 Kompetenzstufe), 25 % Mängelrisiko.' },
        'solid-build': { title: 'Solide Strang- & Gebäudestandards', desc: '+1 Kompetenzstufe, null Baumängel-Risiko.' },
        research: { title: 'Serielle Holz- & Wärmepumpen-Planung', desc: 'Chance auf +2 Stufen & höhere KfW-Effizienzklassen!' },
        vibecoding: { title: 'KI-Grundriss- & Baukalkulation', desc: 'Spottbillige Vorplanung (+1 Stufe & +6 Strahlkraft).' }
      },
      roles: {
        dev: { name: 'Bauleiter:in / Architekt:in', short: 'Bau & Planung' },
        marketer: { name: 'Vermarktungs- & Exposé-Profi', short: 'Vermarktung' },
        support: { name: 'Immobilienverwalter:in (WEG/Miet)', short: 'Hausverwaltung' },
        sales: { name: 'Ankaufs-Scout & Makler:in', short: 'Ankauf & Vertrieb' },
        ai: { name: 'Energieberater:in (dena) & BIM', short: 'Energie & KfW' }
      },
      channels: {
        search: '🏠 Immobilienportale & 3D-Exposés',
        social: '📱 Quartiers-Einblicke & Kurzvideos',
        b2b: '🤝 Off-Market Eigentümer- & Maklernetz',
        retention: '🔑 Mieter-Service & Weiterempfehlung'
      }
    };
  }

  if (getSectorType(ideaId) === 'logistics') {
    return {
      isImmo: false,
      customerNoun: 'Aktive Frachtkunden',
      priceNoun: 'Frachtrate / Tour',
      productNoun: 'Flotten- & Hub-Reife',
      capacityNoun: 'Flotten- & Umschlagkapazität',
      rooms: {
        chef: { name: 'Disposition & Frachtraten', sub: 'Touren & Gleitklausel' },
        scale: { name: 'Hub- & Linien-Ausbau', sub: 'Neue Regionen & Depots' },
        studio: { name: 'Branchen- & Messe-PR', sub: 'Verlader-Vertrauen & Presse' },
        lab: { name: 'Flotten- & Routen-Technik', sub: 'Telematik, E-LKW & Scanner' },
        hype: { name: 'Fracht-Börsen & Vertrieb', sub: 'Ausschreibungen & B2B' },
        people: { name: 'Fahrer- & Lager-Team', sub: 'Dispo, Fahrer & Umschlag' },
        cafe: { name: 'Verlader-Stammtisch', sub: 'Stammkunden & Termintreue' },
        impact: { name: 'Grüne Logistik & E-Flotte', sub: '0 € CO₂-Maut & Depot-PV' },
        bank: { name: 'Leasing, Maut & Kanzlei', sub: 'Flotten-Finanzierung & Steuern' }
      },
      labMethods: {
        'quick-hack': { title: 'Schnell-Update der Tourenlisten', desc: '+1 Flottenstufe zum Sparpreis, 25 % Verspätungs-Risiko.' },
        'solid-build': { title: 'Saubere Telematik & Rampen-Slot-Steuerung', desc: '+1 Stufe, zuverlässige 99 %-Termintreue.' },
        research: { title: 'KI-Rückfracht- & E-LKW-Lademanagement', desc: 'Chance auf +2 Stufen & minimale Leerfahrten!' },
        vibecoding: { title: 'Automatisierte Zoll- & Frachtpapiere (eCMR)', desc: 'Schneller Digital-Boost (+1 Stufe & +6 Strahlkraft).' }
      },
      roles: {
        dev: { name: 'Disponent:in & Routen-Planer', short: 'Disposition' },
        marketer: { name: 'Ausschreibungs- & B2B-Profi', short: 'Akquise' },
        support: { name: 'Lager- & Umschlag-Leitung', short: 'Lager & Hub' },
        sales: { name: 'Key-Account Frachtvertrieb', short: 'Frachtvertrieb' },
        ai: { name: 'Telematik- & E-Flotten-Profi', short: 'Telematik' }
      },
      channels: {
        search: '🚚 Frachtbörsen & B2B-Ausschreibungen',
        social: '📱 Einblicke aus Hub & E-LKW-Flotte',
        b2b: '🤝 Industrie- & Handels-Rahmenverträge',
        retention: '⏱️ 99 %-Termintreue & Weiterempfehlung'
      }
    };
  }

  if (getSectorType(ideaId) === 'bitcoin_mining') {
    return {
      isImmo: false,
      customerNoun: 'Aktive Racks / Hosting-Kunden',
      priceNoun: 'Ertrag / Rack',
      productNoun: 'ASIC- & Effizienz-Stufe',
      capacityNoun: 'Strom- & Rack-Kapazität',
      rooms: {
        chef: { name: 'Hashrate & Pool-Steuerung', sub: 'Difficulty & Ertrag' },
        scale: { name: 'Container- & Standort-Ausbau', sub: 'Neue Wind-/Wasser-Standorte' },
        studio: { name: 'Energie- & Krypto-PR', sub: 'Transparenz & Gemeinden' },
        lab: { name: 'ASIC- & Kühlungs-Labor', sub: 'Immersionskühlung & J/TH' },
        hype: { name: 'Hosting- & Partner-Vertrieb', sub: 'Colocation & Großkunden' },
        people: { name: 'Rechenzentrums-Team', sub: 'Elektrotechnik & 24/7-Betrieb' },
        cafe: { name: 'Node- & Energie-Treff', sub: 'Stadtwerke & Partner-Dialog' },
        impact: { name: 'Ökostrom & Abwärme-Netz', sub: 'Fernwärme & Überschussstrom' },
        bank: { name: 'Treasury, Strom-PPA & Kanzlei', sub: 'Absicherung & Steuern' }
      },
      labMethods: {
        'quick-hack': { title: 'Schnelles Firmware-Overclocking', desc: '+1 Effizienzstufe günstig, 25 % Hitze-Ausfallrisiko.' },
        'solid-build': { title: 'Industrie-Immersionskühlung & Wartung', desc: '+1 Stufe, 99,8 % Uptime & längere ASIC-Lebensdauer.' },
        research: { title: 'Next-Gen Chips & Netzfrequenz-Steuerung', desc: 'Chance auf +2 Stufen & Extra-Erlös durch Netzstabilisierung!' },
        vibecoding: { title: 'KI-Strompreis- & Auto-Curtailment-Bot', desc: 'Schaltet bei Stromspitzen automatisch ab (+1 Stufe & +6 Strahlkraft).' }
      },
      roles: {
        dev: { name: 'ASIC- & Cooling-Ingenieur:in', short: 'Hardware' },
        marketer: { name: 'Hosting- & Marken-Profi', short: 'Hosting-PR' },
        support: { name: 'Rechenzentrums-Techniker:in', short: '24/7-Betrieb' },
        sales: { name: 'Strom-PPA & Colocation-Vertrieb', short: 'PPA & Sales' },
        ai: { name: 'Firmware- & Pool-Optimierer:in', short: 'Effizienz' }
      },
      channels: {
        search: '⚡ Hosting-Portale & Rechenzentrums-Verzeichnisse',
        social: '📱 Live-Hashrate & Abwärme-Projekte',
        b2b: '🤝 Stadtwerke, Windparks & B2B-Hosting',
        retention: '❄️ 99,8 %-Uptime & transparente Abrechnung'
      }
    };
  }

  if (ideaId === 'frisoer-salon') {
    return {
      isImmo: false, customerNoun: 'Stammkundschaft', priceNoun: 'Schnitt-/Paketpreis', productNoun: 'Salon- & Styling-Stufe', capacityNoun: 'Stuhl-Kapazität',
      rooms: {
        chef: { name: 'Salon-Leitung & Preise', sub: 'Paketpreise & Auslastung' },
        scale: { name: 'Filial- & Stuhl-Ausbau', sub: 'Neue Standorte' },
        studio: { name: 'Style- & Social-PR', sub: 'Vorher-Nachher-Videos' },
        lab: { name: 'Pflegeserie & Technik', sub: 'Eigene Produkte & Bio-Farben' },
        hype: { name: 'Online-Buchung & Werbung', sub: 'No-Show-Schutz & Bewertungen' },
        people: { name: 'Stylisten- & Meister-Team', sub: 'Meisterbrief & Ausbildung' },
        cafe: { name: 'Salon-Lounge & Kaffee', sub: 'Stammkunden-Pflege' },
        impact: { name: 'Bio-Salon & Nachhaltigkeit', sub: 'Naturkosmetik & Ökostrom' },
        bank: { name: 'Kasse, Steuer & Kanzlei', sub: 'TSE-Kasse & Finanzamt' }
      },
      labMethods: null, roles: null, channels: null
    };
  }
  if (ideaId === 'autohandel') {
    return {
      isImmo: false, customerNoun: 'Fahrzeug-Käufer', priceNoun: 'Marge / Service-Satz', productNoun: 'Autohaus-Qualität', capacityNoun: 'Stellplatz-Kapazität',
      rooms: {
        chef: { name: 'Einkauf & Kalkulation', sub: 'Standzeit & Marge' },
        scale: { name: 'Hof- & Filial-Ausbau', sub: 'Mehr Stellplätze & E-Lader' },
        studio: { name: 'Probefahrt- & Video-PR', sub: 'Fahrzeug-Präsentation' },
        lab: { name: 'Aufbereitung & Werkstatt', sub: 'Smart-Repair & Dekra-Check' },
        hype: { name: 'Auto-Portale & Inserate', sub: '360°-Fotos & Finanzierung' },
        people: { name: 'Verkaufs- & Werkstatt-Team', sub: 'Kfz-Meister & Berater' },
        cafe: { name: 'Kunden-Lounge & Übergabe', sub: 'Weiterempfehlung & Service' },
        impact: { name: 'E-Mobilität & Wallbox-Park', sub: 'Gebrauchte E-Autos & Solar' },
        bank: { name: 'Einkaufs-Finanzierung & Bank', sub: 'Händler-Kredit & Steuern' }
      },
      labMethods: null, roles: null, channels: null
    };
  }
  if (ideaId === 'taxi-zentrale') {
    return {
      isImmo: false, customerNoun: 'Stammfahrgäste & Firmen', priceNoun: 'Fahrt-Tarif / Pauschale', productNoun: 'Flotten- & App-Qualität', capacityNoun: 'Fahrzeug-Kapazität',
      rooms: {
        chef: { name: 'Zentrale & Disposition', sub: 'Schichten & Tarife' },
        scale: { name: 'Konzessionen & Regionen', sub: 'Flughafen & Nachbarstädte' },
        studio: { name: 'Hotel- & Messe-PR', sub: 'VIP-Partnerschaften' },
        lab: { name: 'Buchungs-App & E-Flotte', sub: 'Fiskaltaxameter & Schnellladen' },
        hype: { name: 'Firmenkunden & Kassen', sub: 'Krankenfahrten & Business' },
        people: { name: 'Fahrer- & Schicht-Team', sub: 'P-Schein & Servicequalität' },
        cafe: { name: 'Fahrer-Treff & Dialog', sub: 'Zufriedenheit & Pünktlichkeit' },
        impact: { name: '100 % E-Taxi-Flotte', sub: 'Emissionsfrei in der Stadt' },
        bank: { name: 'Leasing, Versicherung & Kanzlei', sub: 'Konzessions-Finanzierung' }
      },
      labMethods: null, roles: null, channels: null
    };
  }
  if (ideaId === 'landwirtschaft') {
    return {
      isImmo: false, customerNoun: 'Abo-Kisten & Händler', priceNoun: 'Ernte- / Kistenpreis', productNoun: 'Hof- & Boden-Qualität', capacityNoun: 'Hektar- & Lagerkapazität',
      rooms: {
        chef: { name: 'Hof-Steuerung & Anbauplan', sub: 'Fruchtfolge & Preise' },
        scale: { name: 'Flächen- & Pacht-Ausbau', sub: 'Neue Hektar & Gewächshäuser' },
        studio: { name: 'Hof-Fest & Direkt-PR', sub: 'Tag des offenen Hofes' },
        lab: { name: 'GPS-Agrartechnik & Zucht', sub: 'Präzisions-Saat & Drohnen' },
        hype: { name: 'Hofladen & Abo-Kisten', sub: 'Direktvermarktung & Supermärkte' },
        people: { name: 'Hof- & Ernte-Team', sub: 'Agrarwirte & Saisonkräfte' },
        cafe: { name: 'Hofladen-Café', sub: 'Regionale Stammkunden' },
        impact: { name: 'Bio-Anbau, Agri-PV & Biogas', sub: 'Humusaufbau & grüne Energie' },
        bank: { name: 'Agrar-Förderung & Kanzlei', sub: 'EU-Prämien, Pacht & Steuern' }
      },
      labMethods: null, roles: null, channels: null
    };
  }

  if (getSectorType(ideaId) === 'hardware_green') {
    return {
      isImmo: false,
      customerNoun: 'Aktive Anlagen / Kunden',
      priceNoun: 'Monatspauschale',
      productNoun: 'Serien- & Technikreife',
      capacityNoun: 'Liefer- & Fertigungskapazität',
      rooms: {},
      labMethods: {
        'quick-hack': { title: 'Schnell-Prototyp aus der Werkstatt', desc: '+1 Stufe zum Sparpreis, 25 % Nachbesserungs-Risiko.' },
        'solid-build': { title: 'Industriereife Serien-Konstruktion', desc: '+1 Stufe, null Ausfallrisiko & förderfähig.' },
        research: { title: 'Material- & Effizienz-Forschung', desc: 'Chance auf +2 Stufen-Durchbruch & Forschungszulage!' },
        vibecoding: { title: 'KI-gestützte CAD-Simulation', desc: 'Schnelle digitale Erprobung (+1 Stufe & +6 Strahlkraft).' }
      },
      roles: {
        dev: { name: 'Entwicklungs-Ingenieur:in', short: 'Konstruktion' },
        marketer: { name: 'Produkt- & Marken-Profi', short: 'Marketing' },
        support: { name: 'Service- & Wartungs-Techniker:in', short: 'Service' },
        sales: { name: 'Partner- & Direktvertrieb', short: 'Vertrieb' },
        ai: { name: 'Automatisierungs- & Prüf-Spezialist:in', short: 'Qualität & KI' }
      },
      channels: null
    };
  }

  return {
    isImmo: false,
    customerNoun: 'Aktive Kundschaft',
    priceNoun: 'Monats-Lizenz',
    productNoun: 'Produkt-Stufe',
    capacityNoun: 'Server-Kapazität',
    rooms: {},
    labMethods: null,
    roles: null,
    channels: null
  };
}
