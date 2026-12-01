// Dynamische Branchen-Anpassung fuer JEDES Startup:
// Passt die 6 Gruendungsschritte, Rechtsformen, Raum-Namen, Raum-Aktionen, Fachrollen, Marketing-Kanaele und KPI-Begriffe exakt an das gewaehlte Geschaeftsmodell an!

export function getSectorType(ideaId) {
  if (ideaId === 'immo-bestand') return 'immo_bestand';
  if (ideaId === 'immo-dev') return 'immo_dev';
  if (ideaId === 'proptech-living') return 'immo_operator';
  if (['energie-netz', 'mehrweg-netz', 'kultur-food', 'pflege-sensorik'].includes(ideaId)) {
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
