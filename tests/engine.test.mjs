import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { STARTUP_IDEAS } from '../public/js/data.js';
import { getSectorBusinessPlanSteps, getSectorLabels, isRealEstateSector } from '../public/js/sector_profiles.js';
import { getTrainingCoursesForEmployee } from '../public/js/operations_and_growth.js';
import {
  createNewGame,
  incorporateCompany,
  upgradeToHoldingOrVvGmbh,
  computeMetrics,
  hireApplicant,
  updateEmployeeProfile,
  careForEmployee,
  trainEmployee,
  promoteEmployee,
  dismissEmployee,
  triggerTeamIdeaWorkshop,
  resolveEmployeeIdea,
  sellSpinoffStake,
  developApUpgrade,
  runAutomationApSprint,
  developCostUpgrade,
  searchForInvestors,
  resolveInvestorOffer,
  inspectPropertyDeal,
  negotiatePropertyDeal,
  acquirePortfolioBuilding,
  managePortfolioBuilding,
  startBautraegerProject,
  stepBautraegerProject,
  notifyEmployer,
  setJobHours,
  performEmployerDuty,
  quitDayJob,
  setCeoSalary,
  changePrivateHome,
  selectPrivateCar,
  advanceRelationshipAction,
  updateMarketingConfig,
  runAssistantDirectTask,
  upgradeAssistant,
  formIabTaxReserve,
  buyHqProperty,
  installBuildingUpgrade,
  advanceMonth
} from '../public/js/engine.js';

test('Keinerlei Namens-Hinweise auf die Referenz-Webseite in allen Modulen (inkl. v6)', async () => {
  const files = [
    'public/index.html',
    'public/js/data.js',
    'public/js/life_and_proptech.js',
    'public/js/realestate_company.js',
    'public/js/sector_profiles.js',
    'public/js/operations_and_growth.js',
    'public/js/scenes.js',
    'public/js/engine.js',
    'public/js/app.js',
    'public/js/avatars.js',
    'public/js/charts.js'
  ];
  const forbidden = [
    'startupgame',
    'squill',
    'böckenhoff',
    'boeckenhoff',
    'goldflügel',
    'neuronut',
    'alpha omega',
    'dr. bolt',
    'zazie',
    'the startup game'
  ];

  for (const f of files) {
    const raw = (await readFile(new URL(`../${f}`, import.meta.url), 'utf8')).toLowerCase();
    for (const word of forbidden) {
      assert.equal(raw.includes(word), false, `Verbotener Begriff "${word}" in ${f}`);
    }
  }
});

test('Investoren-Rhythmus (max. 1x pro Jahr von selbst) & gezielte aktive Investorensuche (inkl. Stille Beteiligung 0% Anteilsverlust)', () => {
  const g = createNewGame({
    mode: 'casual',
    ideaId: 'ki-suite',
    incorporateImmediate: true
  });
  g.cash = 500000;
  g.customers = 60;

  // 24 Monate simulieren: Es duerfen maximal 2 unaufgeforderte Jahres-Anfragen von Investoren kommen (Monat 12 & Monat 24)!
  let inboundCount = 0;
  for (let i = 0; i < 24; i++) {
    advanceMonth(g);
    if (g.pendingEventModal) g.pendingEventModal = null;
    if (g.pendingInvestorModal && g.pendingInvestorModal.inbound) {
      inboundCount += 1;
      resolveInvestorOffer(g, 'decline');
    }
  }
  assert.ok(inboundCount >= 1 && inboundCount <= 2, `Erwartet max. 1x/Jahr (1..2 in 24 Mon.), erhalten: ${inboundCount}`);

  // Gezielte aktive Suche nach Stiller Beteiligung / Mezzanine -> 0 % Anteilsverlust!
  const founderPctBefore = g.capTable.founderPct;
  const searchSilent = searchForInvestors(g, 'silent_mezzanine');
  assert.equal(searchSilent.ok, true);
  assert.equal(g.pendingInvestorModal.isSilent, true);
  resolveInvestorOffer(g, 'clean');
  assert.equal(g.capTable.founderPct, founderPctBefore);
  assert.ok(g.investorState.silentCapitalMonthlyShare > 0);

  // Gezielte aktive Suche nach Business Angel
  g.actionsLeft = 3;
  const searchAngel = searchForInvestors(g, 'angel');
  assert.equal(searchAngel.ok, true);
  resolveInvestorOffer(g, 'clean');
  assert.ok(g.capTable.founderPct < founderPctBefore);
});

test('Positions- & rollenspezifische Weiterbildungen + Mitarbeiter-Ideen (Features, Spin-off-Tochterfirma & Verkauf)', () => {
  const g = createNewGame({
    mode: 'casual',
    ideaId: 'immo-bestand',
    incorporateImmediate: true
  });
  g.cash = 400000;

  const devApp = g.applicantPool.find((a) => a.role === 'dev');
  const supApp = g.applicantPool.find((a) => a.role === 'support');
  hireApplicant(g, devApp.id);
  g.actionsLeft = 2;
  hireApplicant(g, supApp.id);

  const devEmp = g.employees[0];
  const supEmp = g.employees[1];
  devEmp.seniority = 0; // Junior
  supEmp.seniority = 2; // Senior

  const devCourses = getTrainingCoursesForEmployee(devEmp, g.ideaId);
  const supCourses = getTrainingCoursesForEmployee(supEmp, g.ideaId);
  assert.notDeepEqual(
    devCourses.map((c) => c.id),
    supCourses.map((c) => c.id)
  );
  assert.ok(devCourses.some((c) => c.id === 'pos_junior_bootcamp'));
  assert.ok(supCourses.some((c) => c.id === 'pos_exec_intrapreneur'));

  // Executive-MBA loest garantiert eine eigene Mitarbeiter-Idee aus!
  const trRes = trainEmployee(g, supEmp.id, 'pos_exec_intrapreneur');
  assert.equal(trRes.ok, true);
  assert.ok(g.employeeIdeas.length >= 1);

  // Zusaetzlich Team-Ideen-Werkstatt testen
  g.month = 5;
  const wsRes = triggerTeamIdeaWorkshop(g);
  assert.equal(wsRes.ok, true);

  // Einen Spin-off-Vorschlag erzwingen & als 45%-Tochterfirma ausgruenden
  g.employeeIdeas.unshift({
    id: 'test_spinoff_1',
    empId: devEmp.id,
    empName: devEmp.name,
    empRole: 'dev',
    kind: 'spinoff',
    badge: '🚀 Tochter-Firma (Spin-off)',
    title: 'Test-PropTech Spin-off GmbH',
    spinoffName: 'TestProp GmbH',
    pitch: 'Spin-off Test',
    spinoffSeedCost: 20000,
    internalCost: 9000,
    monthlyProfitShare: 2000,
    initialSpinoffVal: 100000
  });
  const launchSp = resolveEmployeeIdea(g, 'test_spinoff_1', 'spinoff-launch');
  assert.equal(launchSp.ok, true);
  assert.equal(g.spinoffs.length, 1);
  assert.ok(computeMetrics(g).spinoffMonthlyIncome >= 2000);

  // 45%-Beteiligung an der Tochterfirma spaeter gewinnbringend verkaufen
  const cashBeforeSale = g.cash;
  const sellSp = sellSpinoffStake(g, g.spinoffs[0].id);
  assert.equal(sellSp.ok, true);
  assert.ok(g.cash > cashBeforeSale + 40000);
});

test('Zusaetzliche AP durch F&E-Entwicklung & exaktes Monatskosten-Cockpit mit Direkt-Senkung', () => {
  const g = createNewGame({
    mode: 'casual',
    ideaId: 'ki-suite',
    incorporateImmediate: true
  });
  g.cash = 350000;
  g.customers = 80;
  g.productLevel = 6;

  const m0 = computeMetrics(g);
  const baseMaxAp = m0.maxAp;

  // 1) Dauerhaft +1 AP/Monat entwickeln
  const apUp = developApUpgrade(g);
  assert.equal(apUp.ok, true);
  assert.equal(computeMetrics(g).maxAp, baseMaxAp + 1);

  // 2) Sofort-AP-Sprint (+1 AP im laufenden Monat)
  const apNowBefore = g.actionsLeft;
  const spRes = runAutomationApSprint(g);
  assert.equal(spRes.ok, true);
  assert.equal(g.actionsLeft, apNowBefore + 1);

  // 3) Exakte Kostenaufschluesselung pruefen (Summe == totalCashOutflow!)
  hireApplicant(g, g.applicantPool[0].id);
  buyHqProperty(g, 'loft');
  const mBeforeCut = computeMetrics(g);
  const cb = mBeforeCut.costBreakdown;
  const sumParts =
    cb.fixedOverhead +
    cb.variableCosts +
    cb.totalPersonnelCost +
    cb.hqRent +
    cb.hqOperatingCost +
    cb.esgTotalCost +
    cb.co2Tax +
    cb.advisorCost +
    cb.marketingRecurring +
    cb.abTestingFee +
    cb.bankLoanInterest +
    cb.silentMezzanineFee +
    cb.mortgageInterest +
    cb.mortgagePrincipal +
    cb.estimatedMonthlyTax;
  assert.equal(sumParts, mBeforeCut.totalCashOutflow);

  // 4) Kosten direkt senken durch: a) F&E Overhead-Verschlankung, b) F&E Stueckkosten, c) Gebaeude-Upgrade, d) Entlassung!
  developCostUpgrade(g, 'lean_overhead');
  developCostUpgrade(g, 'unit_efficiency');
  installBuildingUpgrade(g, 'heatpump');
  const mAfterRd = computeMetrics(g);
  assert.ok(mAfterRd.totalCashOutflow < mBeforeCut.totalCashOutflow);

  dismissEmployee(g, g.employees[0].id);
  const mAfterDismiss = computeMetrics(g);
  assert.ok(mAfterDismiss.totalCashOutflow < mAfterRd.totalCashOutflow);
});

test('Realistisches Bestands-Immobilienunternehmen & 5-Phasen-Bautraeger weiterhin voll funktionsfaehig', () => {
  const g = createNewGame({
    mode: 'ceo',
    founderName: 'Klara',
    companyName: 'WohnWert Bestand',
    archetypeId: 'bilanz-stratege',
    ideaId: 'immo-bestand',
    incorporateImmediate: false
  });
  incorporateCompany(g, 'vvgmbh');
  assert.equal(computeMetrics(g).gewstRate, 0);

  const deal = g.realEstate.marketDeals[0];
  inspectPropertyDeal(g, deal.dealId);
  negotiatePropertyDeal(g, deal.dealId);
  g.cash = 450000;
  acquirePortfolioBuilding(g, deal.dealId, 'balanced');
  const b = g.realEstate.portfolioBuildings[0];
  g.cash = 400000;
  assert.equal(managePortfolioBuilding(g, b.id, 'geg-renovate').ok, true);
  assert.equal(managePortfolioBuilding(g, b.id, 'build-attic').ok, true);
  assert.equal(upgradeToHoldingOrVvGmbh(g, 'holding').ok, true);

  const st = startBautraegerProject(g, 'baufeld-lücke');
  assert.equal(st.ok, true);
  const p = g.realEstate.devProjects[0];
  stepBautraegerProject(g, p.uid, 'soil-report');
  stepBautraegerProject(g, p.uid, 'citizen-dialog');
  // Phase 3: Vorvertrieb ueber 30 % heben -> Spieler kann dann frei zwischen GU & Einzelvergabe waehlen!
  stepBautraegerProject(g, p.uid, 'presale-push');
  assert.equal(p.phase, 3);
  assert.ok(p.presalePct >= 30);
  stepBautraegerProject(g, p.uid, 'einzel');
  assert.equal(p.phase, 4);
  assert.equal(p.contractingMode, 'einzel');
  advanceMonth(g);
  advanceMonth(g);
  assert.equal(p.phase, 5);
  assert.equal(stepBautraegerProject(g, p.uid, 'hold-portfolio').ok, true);
});

test('Audit-Regressionsschutz: IAB-Verbrauch, Autokauf-Kosten, Objektverkauf-Einheiten & Insolvenz-Bewertung', () => {
  const g = createNewGame({
    mode: 'casual',
    ideaId: 'immo-bestand',
    incorporateImmediate: true
  });
  // 1) Privater Autokauf zieht Kaufpreis ab und verhindert Doppelkauf
  g.privateLife.savings = 50000;
  const buyCar = selectPrivateCar(g, 'compact');
  assert.equal(buyCar.ok, true);
  assert.equal(g.privateLife.carOwned, true);
  assert.ok(g.privateLife.savings < 50000);
  assert.equal(selectPrivateCar(g, 'compact').ok, false);

  // 2) Hauskauf + Verkauf zieht Einheiten wieder sauber von customers ab
  g.cash = 500000;
  const custBefore = g.customers;
  const deal = g.realEstate.marketDeals[0];
  acquirePortfolioBuilding(g, deal.dealId, 'balanced');
  assert.equal(g.customers, custBefore + deal.units);
  managePortfolioBuilding(g, g.realEstate.portfolioBuildings[0].id, 'sell-building');
  assert.equal(g.customers, custBefore);

  // 3) IAB wird bei Gewinn tatsaechlich verbraucht (kein unendlicher Steuerschild)
  formIabTaxReserve(g, 15000);
  assert.equal(g.taxes.iabReserve, 15000);
  g.customers = 400;
  advanceMonth(g);
  assert.ok(g.taxes.iabReserve < 15000);

  // 4) Bei Insolvenz zaehlt der Firmenanteil nicht zum Endvermoegen
  g.gameOver = true;
  g.gameOverReason = 'bankrupt';
  const mBankrupt = computeMetrics(g);
  assert.equal(mBankrupt.totalFounderWealth, mBankrupt.priv.privateNetWorth);
});
