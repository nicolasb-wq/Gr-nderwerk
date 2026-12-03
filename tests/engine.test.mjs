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
  executeRoomAction,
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
  advanceMonth,
  advanceMonthsBatch,
  resolveWorldEvent,
  buildFounderDiploma,
  performSchoolStudy,
  performSchoolExtraTask,
  joinSchoolClub,
  chooseSchoolGraduation,
  interactWithParents,
  selectYouthSideJob,
  foundYouthStartup,
  runYouthStartupAction,
  transitionYouthStartup,
  setDreamCareer,
  takeTmsExam,
  startSecondChanceSchool,
  startCareerEducation,
  doEducationAction,
  startCareerJob,
  promoteCareerJob,
  launchBigCompanyFromLifecycle,
  doLifeWellnessAction,
  toggleCivicRole,
  enterRetirement,
  finishLifeLegacy,
  toggleSmartphoneOpen,
  switchSmartphoneApp,
  togglePhoneNightMode,
  interactPhoneContact,
  resolvePhoneChatPrompt,
  publishSocialPost,
  resolveSponsorDeal,
  runOnlineHustleAction,
  buySmartphoneOrGear,
  manageNeoDepot
} from '../public/js/engine.js';
import { MODERN_CAREERS, computeGpa, checkCareerEligibility, getAgeYears } from '../public/js/youth_and_lifecycle.js';

test('Keinerlei Namens-Hinweise auf die Referenz-Webseite in allen Modulen (inkl. v6)', async () => {
  const files = [
    'public/index.html',
    'public/js/data.js',
    'public/js/life_and_proptech.js',
    'public/js/youth_and_lifecycle.js',
    'public/js/lifecycle_views.js',
    'public/js/smartphone.js',
    'public/js/smartphone_views.js',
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

  g.applicantPool.push(
    { id: 't_dev', name: 'Dev Test', role: 'dev', seniority: 0, skill: 55, salary: 3200, trait: 'Teamplayer', wishId: 'remote', wishText: 'Home-Office', avatarSeed: 't1' },
    { id: 't_sup', name: 'Sup Test', role: 'support', seniority: 2, skill: 72, salary: 3400, trait: 'Teamplayer', wishId: 'remote', wishText: 'Home-Office', avatarSeed: 't2' }
  );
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

test('Ultimativer Lebensweg (Start mit 14): Elternhaus, Schule, Nebenjobs, Jugend-Startup & Skalierung ab 18', () => {
  const g = createNewGame({
    ultimateLifePath: true,
    lifecycleDifficulty: 'realistic',
    founderName: 'Mia'
  });

  // Startet mit 14 im Elternhaus (0 EUR Miete) in der 8. Klasse ohne grosse Firma
  assert.equal(g.lifecycle.enabled, true);
  assert.equal(getAgeYears(g.lifecycle.ageMonths), 14);
  assert.equal(g.lifecycle.hasBigCompany, false);
  assert.equal(g.privateLife.homeId, 'parents-home');
  assert.equal(g.lifecycle.school.gradeClass, 8);
  assert.equal(computeMetrics(g).priv.housingOutflow, 0);

  // Unter 18 darf man noch nicht ausziehen
  assert.equal(changePrivateHome(g, 'wg', false).ok, false);

  // Lernen verbessert Note, Referat & AG funktionieren
  const gpaBefore = computeGpa(g.lifecycle.school.grades);
  assert.equal(performSchoolStudy(g, 'math_it').ok, true);
  assert.ok(computeGpa(g.lifecycle.school.grades) < gpaBefore);
  assert.equal(joinSchoolClub(g, 'schuelerfirma').ok, true);
  assert.equal(performSchoolExtraTask(g, 'presentation').ok, true);

  // Nebenjob ab 14 klappt, ab 16 noch gesperrt
  assert.equal(selectYouthSideJob(g, 'local-social').ok, false);
  assert.equal(selectYouthSideJob(g, 'senior-tech').ok, true);
  advanceMonth(g);
  assert.ok(g.privateLife.savings > 300);

  // Eltern-Vertrauen & Startup-Einwilligung (§ 112 BGB) -> Jugend-Startup gruenden!
  assert.equal(interactWithParents(g, 'help-home').ok, true);
  assert.equal(interactWithParents(g, 'ask-startup-consent').ok, true);
  assert.equal(interactWithParents(g, 'ask-loan').ok, true);
  assert.equal(foundYouthStartup(g, 'indie-apps', 'TeenDev').ok, true);
  assert.equal(runYouthStartupAction(g, 'promote').ok, true);
  assert.equal(runYouthStartupAction(g, 'hire-friend').ok, true);

  // Mit 18 Jahren: Jugend-Startup ins grosse GruenderWerk-HQ skalieren!
  g.lifecycle.ageMonths = 18 * 12;
  const scaled = transitionYouthStartup(g, 'scale-big');
  assert.equal(scaled.ok, true);
  assert.equal(g.lifecycle.hasBigCompany, true);
  assert.equal(g.view, 'tower');
  assert.ok(g.cash > 10000);
});

test('Moderne Berufswelt, Schulabschluesse, 2. Bildungsweg, TMS & Karriere-Perks', () => {
  const g = createNewGame({
    ultimateLifePath: true,
    lifecycleDifficulty: 'realistic'
  });

  // Alle 13 modernen Berufe definiert und pruefbar
  assert.ok(MODERN_CAREERS.length >= 13);
  const med = MODERN_CAREERS.find((c) => c.id === 'medizin');
  const solar = MODERN_CAREERS.find((c) => c.id === 'solar-elektroniker');
  assert.equal(setDreamCareer(g, 'medizin').ok, true);

  // Mit 16 & Realschule (Schnitt 2.1): Solar-Elektroniker geht, Medizin noch nicht
  g.lifecycle.ageMonths = 17 * 12;
  g.lifecycle.school.gradeClass = 10;
  g.lifecycle.school.grades = { math_it: 2.0, languages: 2.0, science: 2.0, econ_law: 2.2, craft_art: 2.0 };
  assert.equal(chooseSchoolGraduation(g, 'graduate').ok, true);
  assert.equal(g.lifecycle.school.highestDegree, 'realschule');
  assert.equal(checkCareerEligibility(g.lifecycle, solar).eligible, true);
  assert.equal(checkCareerEligibility(g.lifecycle, med).eligible, false);

  // 2. Bildungsweg (Abitur nachholen) + TMS-Test schalten Medizin realistisch frei!
  g.privateLife.savings = 2000;
  assert.equal(takeTmsExam(g).ok, true);
  assert.equal(startSecondChanceSchool(g, 'abitur').ok, true);
  g.lifecycle.education.examScore = 95;
  g.lifecycle.education.monthsDone = g.lifecycle.education.monthsTotal - 1;
  advanceMonth(g);
  assert.equal(g.lifecycle.school.highestDegree, 'abitur');
  assert.equal(checkCareerEligibility(g.lifecycle, med).eligible, true);

  // Ausbildung zum Solar-Elektroniker abschliessen, arbeiten & befoerdern + Meisterbrief
  assert.equal(startCareerEducation(g, 'solar-elektroniker').ok, true);
  g.lifecycle.education.monthsDone = g.lifecycle.education.monthsTotal - 1;
  advanceMonth(g);
  assert.ok(g.lifecycle.education.completedCareers.includes('solar-elektroniker'));
  assert.equal(startCareerJob(g, 'solar-elektroniker').ok, true);
  assert.equal(g.job.employed, true);
  const salBefore = g.job.grossMonthlySalary;
  assert.equal(promoteCareerJob(g).ok, true);
  assert.ok(g.job.grossMonthlySalary > salBefore);
  g.privateLife.savings = 5000;
  g.actionsLeft = 2;
  assert.equal(doEducationAction(g, 'meister').ok, true);
  assert.equal(g.lifecycle.education.hasMeister, true);
});

test('Komplettes Leben (14 -> 85+): Vorspulen stoppt bei Events, Kinder wachsen mit, Fuehrerschein, Rente & Nachfolge', () => {
  const g = createNewGame({
    ultimateLifePath: true,
    lifecycleDifficulty: 'relaxed'
  });

  // Multi-Monats-Vorspulen funktioniert sauber
  const batch = advanceMonthsBatch(g, 3);
  assert.equal(batch.ok, true);
  assert.ok(batch.monthsAdvanced >= 1);

  // Mit 22: Fuehrerschein, Auszug, Partnerschaft, Kind mit eigenem Profil
  g.lifecycle.ageMonths = 22 * 12;
  g.privateLife.savings = 80000;
  g.actionsLeft = 3;
  assert.equal(doLifeWellnessAction(g, 'drivers-license').ok, true);
  assert.equal(changePrivateHome(g, 'city-apt', false).ok, true);
  assert.equal(selectPrivateCar(g, 'compact').ok, true);
  g.privateLife.relationshipStage = 3;
  assert.equal(advanceRelationshipAction(g, 'have-child').ok, true);
  assert.equal(g.lifecycle.childrenProfiles.length, 1);

  // Kind waechst auf 15 Jahre -> loest Jugend-Startup-Spiegel-Event aus!
  g.lifecycle.childrenProfiles[0].ageMonths = 15 * 12 - 1;
  advanceMonth(g);
  assert.ok(g.pendingEventModal && g.pendingEventModal.id.startsWith('child-startup-'));
  assert.equal(resolveWorldEvent(g, 0).ok, true);

  // Mit 46: Ehrenamt + Grossunternehmen gruenden
  g.lifecycle.ageMonths = 46 * 12;
  assert.equal(toggleCivicRole(g, 'local-council').ok, true);
  assert.equal(launchBigCompanyFromLifecycle(g, 'ki-suite', 'LebensWerk AI', 5000).ok, true);
  assert.equal(g.lifecycle.hasBigCompany, true);

  // Mit 67: Ruhestand inkl. Familien-Nachfolge an erwachsenes Kind & Lebens-Urkunde!
  g.lifecycle.ageMonths = 67 * 12;
  g.lifecycle.childrenProfiles[0].ageMonths = 25 * 12;
  g.lifecycle.careerContributionMonths = 35 * 12;
  const ret = enterRetirement(g, 'family');
  assert.equal(ret.ok, true);
  assert.equal(g.lifecycle.retired, true);
  assert.ok(g.lifecycle.pensionMonthly >= 2000);
  const fin = finishLifeLegacy(g);
  assert.equal(fin.gameOver, true);
  const dip = buildFounderDiploma(g);
  assert.ok(dip.summary.includes('Lebens-Chronik'));
});

test('Auto-Updater: Semver-Vergleich & lokale Installations-Erkennung funktionieren zuverlässig', async () => {
  const { compareSemver, getLocalVersionInfo } = await import('../bin/updater.mjs');
  assert.equal(compareSemver('8.4.0', '8.3.0'), 1);
  assert.equal(compareSemver('8.3.0', '8.4.0'), -1);
  assert.equal(compareSemver('8.4.0', '8.4.0'), 0);
  const info = await getLocalVersionInfo();
  assert.equal(info.currentVersion, '22.0.0');
  assert.ok(info.installMode === 'git' || info.installMode === 'npm');
  assert.ok(info.updateCommand.length > 5);
});

test('GruenderPhone v8: FunkChat & Co-Founder, ClipStrom Social Media, Online-Hustle, GearShop & NeoDepot', () => {
  const g = createNewGame({
    founderName: 'Mila Creator',
    companyName: 'KiezPuls',
    ideaId: 'ki-suite',
    archetypeId: 'reichweiten-profi',
    groupCode: 'PHONEV8',
    ultimateLifePath: true,
    lifecycleDifficulty: 'realistic'
  });

  // 1. Smartphone Drawer, Apps & Night-Mode
  assert.equal(g.smartphone.isOpen, false);
  assert.equal(toggleSmartphoneOpen(g).isOpen, true);
  assert.equal(switchSmartphoneApp(g, 'chat', 'parents').ok, true);
  assert.equal(togglePhoneNightMode(g).ok, true);
  assert.equal(g.smartphone.nightMode, true);

  // 2. Unter 18: NeoDepot erst gesperrt -> Junior-Depot ueber Eltern freischalten (+50 EUR ETF)
  g.privateLife.savings = 3500;
  assert.equal(manageNeoDepot(g, 'invest', 'etf', 200).ok, false);
  g.lifecycle.parents.trust = 75;
  const jd = interactPhoneContact(g, 'parents', 'junior-depot');
  assert.equal(jd.ok, true);
  assert.equal(g.smartphone.depot.unlocked, true);
  assert.equal(g.smartphone.depot.etfValue, 50);

  // Hochrisiko-Coins unter 18 gesperrt, Welt-ETF & Sparplan erlaubt
  assert.equal(manageNeoDepot(g, 'invest', 'coins', 100).ok, false);
  assert.equal(manageNeoDepot(g, 'invest', 'etf', 300).ok, true);
  assert.equal(manageNeoDepot(g, 'set-sparplan', 'etf', 50).ok, true);
  assert.equal(manageNeoDepot(g, 'withdraw', 'etf', 100).ok, true);

  // 3. GearShop: Smartphone Tier 2 (ab 15 J.) + Coding-Rig kaufen
  g.lifecycle.ageMonths = 15 * 12;
  assert.equal(buySmartphoneOrGear(g, 'phone', 2).ok, true);
  assert.equal(g.smartphone.tier, 2);
  assert.equal(buySmartphoneOrGear(g, 'gear', 'coding-rig').ok, true);
  assert.ok(g.smartphone.gearOwned.includes('coding-rig'));

  // 4. Online-Hustle: Kleinanzeigen-Flip, Freelance-Gig & Digitales Shop-Produkt (passives Einkommen)
  g.smartphone.freeActionsLeft = 4;
  const firstFlip = g.smartphone.hustle.availableFlips[0];
  assert.ok(firstFlip);
  assert.equal(runOnlineHustleAction(g, 'flip', firstFlip).ok, true);
  assert.equal(runOnlineHustleAction(g, 'freelance', 'discord-script').ok, true);
  g.actionsLeft = 3;
  assert.equal(runOnlineHustleAction(g, 'digital-product', 'study-notes').ok, true);
  const mAfterShop = computeMetrics(g);
  assert.ok(mAfterShop.priv.onlinePassiveIncome >= 38);

  // 5. ClipStrom Social Media + Jugend-Startup kostenlos mitpushen + Sponsoring + Scam-Schutz
  g.lifecycle.parents.startupConsent = true;
  assert.equal(foundYouthStartup(g, 'indie-apps', 'LernFunk').ok, true);
  const custBefore = g.lifecycle.youthStartup.customers;
  g.smartphone.freeActionsLeft = 4;
  assert.equal(publishSocialPost(g, 'deep-tutorial', true).ok, true);
  assert.ok(g.smartphone.social.followers > 30);
  assert.ok(g.lifecycle.youthStartup.customers > custBefore);

  g.smartphone.social.pendingSponsor = { brand: 'KiezTech', payout: 400, shady: false, desc: 'Test' };
  assert.equal(resolveSponsorDeal(g, true).ok, true);

  const knowBefore = g.knowledge;
  g.smartphone.pendingChatPrompt = { type: 'scam', sender: 'Fake', text: 'Gewinn!', lossAmount: 180 };
  assert.equal(resolvePhoneChatPrompt(g, 'report').ok, true);
  assert.equal(g.knowledge, knowBefore + 2);

  // 6. Freundschaft aufbauen & ab 18 als Co-Founder ins grosse Unternehmen holen
  for (let i = 0; i < 3; i++) {
    g.smartphone.freeActionsLeft = 4;
    assert.equal(interactPhoneContact(g, 'tariq', 'hangout').ok, true);
  }
  const tariq = g.smartphone.friends.find((f) => f.id === 'tariq');
  assert.ok(tariq.affinity >= 72);

  // Unter 18 noch kein Co-Founder-Equity moeglich
  assert.equal(interactPhoneContact(g, 'tariq', 'recruit-cofounder').ok, false);

  // Ab 19 + grosses Unternehmen -> Co-Founder steigt mit Rabatt-Gehalt & Equity ein!
  g.lifecycle.ageMonths = 19 * 12;
  g.privateLife.savings = 12000;
  assert.equal(launchBigCompanyFromLifecycle(g, 'ki-suite', 'KiezPuls AI', 5000).ok, true);
  const cf = interactPhoneContact(g, 'tariq', 'recruit-cofounder');
  assert.equal(cf.ok, true);
  assert.ok(g.employees.some((e) => e.name.includes('Tariq') && e.salary === 2200));

  // Monatswechsel fuehrt ETF-Sparplan & Zinseszins sauber aus
  advanceMonth(g);
  assert.ok(computeMetrics(g).priv.depotTotal > 0);
});


test('Engagement: Ziele, Serie, Onboarding und Ticker', async () => {
  const { initEngagement, snapshotForEngagement, processEngagementAfterMonth, markEngagementFlag, isOnboardingDone, getLiveTicker } = await import('../public/js/engagement.js');
  const g = createNewGame({ mode: 'casual', founderName: 'T', companyName: 'T GmbH', ideaId: STARTUP_IDEAS[0].id, archetypeId: 'visionary', groupCode: 'ENG1' });
  initEngagement(g);
  assert.equal(g.engagement.goals.length, 2);
  assert.ok(getLiveTicker(g).length >= 1);

  const before = snapshotForEngagement(g);
  g.cash += 5000;
  g.month += 1;
  const rep = processEngagementAfterMonth(g, before);
  assert.equal(rep.cashDelta, 5000);
  assert.equal(g.engagement.streak, 1);
  assert.equal(rep.onboarding.length, 1);
  assert.equal(g.engagement.goals.length, 2);

  const cashBefore = g.cash;
  assert.ok(markEngagementFlag(g, 'phone'));
  assert.equal(markEngagementFlag(g, 'phone'), null);
  assert.equal(g.cash, cashBefore + 300);
  markEngagementFlag(g, 'strategy');
  assert.ok(isOnboardingDone(g));

  const b2 = snapshotForEngagement(g);
  g.cash -= 100;
  g.month += 1;
  processEngagementAfterMonth(g, b2);
  assert.equal(g.engagement.streak, 0);
  assert.equal(g.engagement.bestStreak, 1);
});

test('Phase B: Glücks-/Krisenmomente, Risiko-Optionen, Wünsche, Ängste, Rückschau', async () => {
  const { initEngagement, snapshotForEngagement, processEngagementAfterMonth, getCharacterTicker } = await import('../public/js/engagement.js');
  const { describeFx, getMarketShare } = await import('../public/js/drama.js');

  for (const life of [false, true]) {
    const cfg = { mode: 'casual', founderName: 'T', companyName: 'T GmbH', ideaId: STARTUP_IDEAS[0].id, archetypeId: 'visionary', groupCode: life ? 'DRAMA-L' : 'DRAMA-C' };
    if (life) cfg.ultimateLifePath = true;
    const g = createNewGame(cfg);
    initEngagement(g);
    assert.ok(g.engagement.wish, 'Wunsch vorhanden');
    assert.ok(g.engagement.fear, 'Angst vorhanden');
    if (!life) assert.equal(typeof getMarketShare(g), 'number');
    let dramaSeen = 0;
    let gambleSeen = 0;
    for (let i = 0; i < 40 && !g.gameOver; i++) {
      if (!life) g.cash = Math.max(g.cash, 200000); // Firma am Leben halten
      const before = snapshotForEngagement(g);
      advanceMonth(g);
      const rep = processEngagementAfterMonth(g, before);
      assert.ok(g.engagement.lastReview, 'Rückschau erstellt');
      assert.ok(Array.isArray(g.engagement.lastReview.notes));
      if (rep.drama) dramaSeen++;
      while (g.pendingEventModal) {
        const ev = g.pendingEventModal;
        const idx = ev.choices.findIndex((c) => c.gamble);
        const res = resolveWorldEvent(g, Math.max(0, idx));
        assert.equal(res.ok, true);
        if (idx >= 0) {
          gambleSeen++;
          assert.equal(typeof res.gambleWin, 'boolean');
        }
        JSON.stringify(g); // muss serialisierbar bleiben
      }
      g.pendingInvestorModal = null;
    }
    assert.ok(dramaSeen >= 2, `Dramamomente ausgelöst (${life ? 'Leben' : 'CEO'}): ${dramaSeen}`);
    assert.ok(getCharacterTicker(g).length >= 1);
    if (!life) assert.ok(gambleSeen >= 1, 'Mindestens eine Risiko-Option gespielt');
  }

  const chips = describeFx({ cash: -1500, hype: 10, rivalCustomersPct: -0.1 });
  assert.equal(chips.length, 3);
  assert.equal(chips[0].good, false);
  assert.equal(chips[2].good, true);
});

test('Phase C: Phasen-Weggabelungen, Perk-Synergien, Mentor & Mitarbeiter-Geschichten', async () => {
  const { initEngagement, snapshotForEngagement, processEngagementAfterMonth } = await import('../public/js/engagement.js');
  const { buyPerkWithFame, getActiveSynergies, getMentorAdvice } = await import('../public/js/progression.js');

  const g = createNewGame({ mode: 'casual', founderName: 'Lina', companyName: 'Lina Tech GmbH', ideaId: STARTUP_IDEAS[0].id, archetypeId: 'visionary', groupCode: 'PHASE-C' });
  initEngagement(g);

  // 1) Perk-Kauf & Balatro-Synergien prüfen
  g.engagement.fame = 100;
  const r1 = buyPerkWithFame(g, 'social_boost');
  assert.equal(r1.ok, true);
  assert.equal(getActiveSynergies(g).length, 0);

  const r2 = buyPerkWithFame(g, 'code_forge'); // Marketing + Tech => Growth-Hacking
  assert.equal(r2.ok, true);
  assert.ok(r2.newSynergy, 'Kombi-Synergie ausgelöst');
  assert.equal(r2.newSynergy.id, 'syn_growth_hack');

  const r3 = buyPerkWithFame(g, 'campaign_pro'); // 2x Marketing => Viral-Maschine
  assert.equal(r3.ok, true);
  assert.ok(getActiveSynergies(g).some((s) => s.id === 'syn_viral'));

  // 2) Phasen-Übergang + Weggabelung auslösen
  g.cash = 300000;
  g.customers = 40;
  g.month = 6;
  const b1 = snapshotForEngagement(g);
  advanceMonth(g);
  const rep1 = processEngagementAfterMonth(g, b1);
  assert.ok(rep1.phaseUp, 'Phase-Up ausgelöst');
  assert.equal(g.engagement.phaseIdx, 1);
  assert.ok(g.pendingEventModal?.id === 'fork-office', 'Weggabelungs-Event offen');
  assert.ok(rep1.perkCash > 0, 'Perks/Synergien liefern monatlichen Bonus');

  // Entscheidung treffen -> Mentor merkt sich Wahl + Perk gewährt
  const resFork = resolveWorldEvent(g, 0);
  assert.equal(resFork.ok, true);
  assert.ok(g.engagement.perks.includes('cost_fox'));
  assert.ok(g.engagement.mentor.memory.cautious >= 1);
  assert.ok(getMentorAdvice(g).text.length > 10);

  // 3) Mitarbeiter-Geschichte (niedrige Moral -> Kündigungsgefahr)
  if (g.applicantPool?.length) hireApplicant(g, g.applicantPool[0].id);
  if (!g.employees.length) {
    g.employees.push({ id: 'emp_test', name: 'Max Muster', role: 'dev', seniority: 0, skill: 60, salary: 3200, morale: 35, trait: 'Teamplayer' });
  } else {
    g.employees[0].morale = 35;
  }
  let storySeen = false;
  for (let i = 0; i < 20 && !storySeen; i++) {
    g.cash = Math.max(g.cash, 250000);
    g.pendingEventModal = null;
    g.pendingInvestorModal = null;
    g.employees[0].morale = 35;
    const b = snapshotForEngagement(g);
    advanceMonth(g);
    const rep = processEngagementAfterMonth(g, b);
    if (rep.staffStory) {
      storySeen = true;
      assert.ok(g.pendingEventModal?.id.startsWith('staff-'));
      const rEmp = resolveWorldEvent(g, 0);
      assert.equal(rEmp.ok, true);
    }
  }
  assert.equal(storySeen, true, 'Mitarbeiter-Geschichte ausgelöst');
  JSON.stringify(g);
});

test('Phase D: Dynastie, Hall of Fame, Vermächtnis-Shop, Sammelalbum, Saison-Events & Wochen-Challenge', async () => {
  const { initEngagement, snapshotForEngagement, processEngagementAfterMonth } = await import('../public/js/engagement.js');
  const {
    loadDynasty,
    buyLegacyUpgrade,
    applyDynastyBonusesToNewGame,
    recordRunInHallOfFame,
    syncAlbumFromState,
    getAlbumStats,
    getWeeklyChallenge,
    buildWelcomeBackNote,
    buildShareSummaryText
  } = await import('../public/js/dynasty.js');

  // Mock-Storage für isolierten Test
  const memStore = new Map();
  const storage = { getItem: (k) => memStore.get(k) ?? null, setItem: (k, v) => memStore.set(k, v) };

  const dyn = loadDynasty(storage);
  assert.equal(dyn.legacyPoints, 0);

  // Saison-Event prüfen (Monat 4 -> Frühling)
  const g = createNewGame({ mode: 'casual', founderName: 'Clara', companyName: 'Clara GmbH', ideaId: STARTUP_IDEAS[0].id, archetypeId: 'visionary', groupCode: 'PHASE-D' });
  initEngagement(g);
  g.month = 3;
  g.cash = 40000; g.engagement.phaseIdx = 1;
  const b = snapshotForEngagement(g);
  advanceMonth(g); // -> Monat 4
  const rep = processEngagementAfterMonth(g, b);
  assert.equal(rep.seasonEvent, 'spring');
  assert.ok(g.pendingEventModal?.id.startsWith('season-spring'));
  assert.equal(resolveWorldEvent(g, 0).ok, true);

  // Hall of Fame + Vermächtnispunkte + Sammelalbum
  const rec = recordRunInHallOfFame(g, { rankTitle: 'Visionärin', grade: 'A', emoji: '🏆' }, dyn, storage);
  assert.ok(rec.earnedPoints >= 10);
  assert.equal(dyn.hallOfFame.length, 1);
  // Doppeltes Aufzeichnen wird verhindert
  const rec2 = recordRunInHallOfFame(g, { rankTitle: 'Visionärin', grade: 'A' }, dyn, storage);
  assert.equal(rec2.earnedPoints, 0);

  const st = getAlbumStats(dyn);
  assert.ok(st.done >= 2 && st.total >= 30);

  // Vermächtnis-Upgrade kaufen & auf neues Spiel anwenden
  dyn.legacyPoints = 60;
  const buy = buyLegacyUpgrade(dyn, 'leg_cash', storage);
  assert.equal(buy.ok, true);
  const g2 = createNewGame({ mode: 'casual', founderName: 'Clara II', companyName: 'Clara 2 GmbH', ideaId: STARTUP_IDEAS[1].id, archetypeId: 'visionary', groupCode: 'PHASE-D2' });
  initEngagement(g2);
  const cashBefore = g2.cash;
  applyDynastyBonusesToNewGame(g2, dyn);
  assert.equal(g2.cash, cashBefore + 5000);

  // Wochen-Challenge, Rückkehr-Hinweis & Share-Text
  const wc = getWeeklyChallenge(new Date('2026-12-02T12:00:00Z'));
  assert.ok(wc.code.startsWith('KW2026-'));
  const wb = buildWelcomeBackNote(g2, Date.now() - 3 * 3600 * 1000);
  assert.ok(wb.title.includes('Willkommen zurück'));
  const txt = buildShareSummaryText(g2, { rankTitle: 'Gründerin', grade: 'A' });
  assert.ok(txt.includes('Clara 2 GmbH'));
  syncAlbumFromState(g2, dyn, storage);
  assert.ok(dyn.album.ideas.includes(STARTUP_IDEAS[1].id));
});

test('v10.1 Fixes: Neubau-Eigenbestand behält Reserve, Jugend-Saison-Events & 4 AP + mehr Schul-Lernaktionen', async () => {
  const { initEngagement, snapshotForEngagement, processEngagementAfterMonth } = await import('../public/js/engagement.js');
  const { startBautraegerProject, stepBautraegerProject, performSchoolExtraTask } = await import('../public/js/engine.js');

  // 1) Neubau in Eigenbestand -> Firmenkonto darf NICHT auf 0 € fallen!
  const gImmo = createNewGame({ mode: 'ceo', founderName: 'Bau', companyName: 'Bau GmbH', ideaId: STARTUP_IDEAS[0].id, archetypeId: 'visionary', groupCode: 'NEUBAU' });
  gImmo.cash = 400000;
  const started = startBautraegerProject(gImmo, 'baufeld-lücke');
  assert.equal(started.ok, true);
  const proj = gImmo.realEstate.devProjects[0];
  proj.phase = 5;
  proj.monthsRemaining = 0;
  gImmo.cash = 80000; // Weniger als 15 % der Baukosten -> früher fiel Konto hier auf 0 €!
  const resHold = stepBautraegerProject(gImmo, proj.uid, 'hold-portfolio');
  assert.equal(resHold.ok, true);
  assert.ok(gImmo.cash >= 40000, `Firmenkonto muss Reserve behalten (ist ${gImmo.cash} €)`);

  // 2) Jugendlicher bekommt Sommerlager/Grillen statt Team-/Kundenfest
  const gYouth = createNewGame({ ultimateLifePath: true, lifecycleDifficulty: 'realistic', founderName: 'Leo', groupCode: 'YOUTH-FIX' });
  initEngagement(gYouth);
  gYouth.month = 6;
  const b = snapshotForEngagement(gYouth);
  advanceMonth(gYouth); // -> Monat 7 (Sommer)
  const rep = processEngagementAfterMonth(gYouth, b);
  assert.equal(rep.seasonEvent, 'summer');
  assert.ok(gYouth.pendingEventModal?.id.startsWith('season-summer-youth'));
  assert.ok(gYouth.pendingEventModal.choices.some((c) => c.label.includes('Sommerlager')));
  assert.ok(gYouth.pendingEventModal.choices.some((c) => c.label.includes('Grillen')));
  resolveWorldEvent(gYouth, 0);

  // 3) Schule: Hausaufgaben-Turbo (0 AP), Nachhilfe, Probe-Klausur & bis zu 4 AP
  gYouth.privateLife.savings = 100;
  gYouth.lifecycle.energy = 85;
  gYouth.actionsLeft = 3;
  const rFree = performSchoolExtraTask(gYouth, 'homework-sprint');
  assert.equal(rFree.ok, true);
  assert.equal(gYouth.actionsLeft, 3, 'Hausaufgaben-Turbo kostet 0 AP');

  const rTut = performSchoolExtraTask(gYouth, 'tutoring');
  assert.equal(rTut.ok, true);
  assert.equal(gYouth.privateLife.savings, 65);

  const rPrep = performSchoolExtraTask(gYouth, 'exam-prep');
  assert.equal(rPrep.ok, true);
  const mYouth = computeMetrics(gYouth);
  assert.equal(mYouth.maxAp, 4, 'Motivierter Jugendlicher mit Lernplan & Energie >= 70 bekommt 4 AP');
});

test('v10.2 Neue Branchen: Logistik & Spedition, Bitcoin-Mining, E-Commerce & Gaming-Studio', async () => {
  assert.ok(STARTUP_IDEAS.length >= 16);
  for (const id of ['logistik-spedition', 'bitcoin-mining', 'ecom-marke', 'gaming-studio']) {
    const idea = STARTUP_IDEAS.find((i) => i.id === id);
    assert.ok(idea, `Branche ${id} vorhanden`);
    const steps = getSectorBusinessPlanSteps(idea);
    assert.equal(steps.length, 6, `6 Businessplan-Schritte für ${id}`);
    const labels = getSectorLabels(id);
    assert.ok(labels.customerNoun && labels.priceNoun);
    const g = createNewGame({ mode: 'ceo', founderName: 'Tester', companyName: idea.defaultCompany, ideaId: id, archetypeId: 'visionary', groupCode: `SEC-${id}` });
    for (let m = 0; m < 6; m++) {
      g.cash = Math.max(g.cash, 100000);
      advanceMonth(g);
      if (g.pendingEventModal) resolveWorldEvent(g, 0);
    }
    const met = computeMetrics(g);
    assert.ok(Number.isFinite(met.valuation) && Number.isFinite(met.netCashflow));
  }
  assert.ok(getSectorLabels('logistik-spedition').rooms.chef.name.includes('Disposition'));
  assert.ok(getSectorLabels('bitcoin-mining').rooms.chef.name.includes('Hashrate'));
});

test('v11.0 Erweiterungen: Jahrhundert-Epochen, Stammbaum, Sieg-Ziele, Logistik- & Bitcoin-Mining-Mechaniken', async () => {
  const { initEngagement, snapshotForEngagement, processEngagementAfterMonth } = await import('../public/js/engagement.js');
  const {
    getCalendarYear,
    getCurrentEra,
    recordFamilyTreeMember,
    evaluateVictoryGoal,
    performSectorOpAction
  } = await import('../public/js/expansions.js');

  // 1) Jahrhundert-Epochen & Stammbaum
  const gLog = createNewGame({ mode: 'ceo', founderName: 'Hannah', companyName: 'NordFracht', ideaId: 'logistik-spedition', archetypeId: 'visionary', groupCode: 'EXP-LOG' });
  initEngagement(gLog);
  gLog.engagement.startYear = 2026;
  assert.equal(getCalendarYear(gLog), 2026);
  assert.equal(getCurrentEra(2026).id, 'ai_energy');
  assert.equal(getCurrentEra(2160).id, 'fusion');

  // 2) Logistik-Spezialaktionen (E-LKW, Hub, KI-Route)
  gLog.cash = 200000;
  assert.equal(performSectorOpAction(gLog, 'buy_etruck').ok, true);
  assert.equal(performSectorOpAction(gLog, 'build_hub').ok, true);
  assert.equal(performSectorOpAction(gLog, 'upgrade_route').ok, true);
  assert.equal(gLog.sectorOps.logistics.eTrucks, 1);
  assert.equal(gLog.sectorOps.logistics.hubs, 2);

  // 3) Bitcoin-Mining-Spezialaktionen (Rack, PPA, Fernwärme, Halving, BTC-Verkauf)
  const gBtc = createNewGame({ mode: 'ceo', founderName: 'Satoshi', companyName: 'HashKraft', ideaId: 'bitcoin-mining', archetypeId: 'visionary', groupCode: 'EXP-BTC' });
  initEngagement(gBtc);
  gBtc.cash = 200000;
  assert.equal(performSectorOpAction(gBtc, 'buy_rack').ok, true);
  assert.equal(performSectorOpAction(gBtc, 'sign_ppa').ok, true);
  assert.equal(performSectorOpAction(gBtc, 'build_heat').ok, true);
  assert.equal(gBtc.sectorOps.mining.ctPerKwh, 10);
  assert.equal(gBtc.sectorOps.mining.heatNetwork, true);
  gBtc.sectorOps.mining.halvingIn = 1;
  const b = snapshotForEngagement(gBtc);
  advanceMonth(gBtc);
  processEngagementAfterMonth(gBtc, b);
  assert.equal(gBtc.sectorOps.mining.halvings, 1, 'Halving ausgelöst');
  assert.ok(gBtc.sectorOps.mining.btcBalance > 0.08, 'Neue BTC geschürft');
  const cashBeforeSell = gBtc.cash;
  assert.equal(performSectorOpAction(gBtc, 'sell_btc_all').ok, true);
  assert.ok(gBtc.cash > cashBeforeSell, 'BTC erfolgreich in Euro verkauft');

  // 4) Sieg-Ziel (100-Jahre-Dynastie) & Stammbaum-Eintrag
  gLog.engagement.victoryGoal = 'century';
  gLog.engagement.startYear = 2126;
  assert.equal(evaluateVictoryGoal(gLog).achieved, true);
  const dyn = { familyTree: [] };
  recordFamilyTreeMember(gLog, dyn);
  assert.equal(dyn.familyTree.length, 1);
});

test('v12.0 Multiplayer (Konten, Koop-Firmen, Spieler-Chat), Suchtfaktor-Turbo & Changelog', async () => {
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { createMultiplayerStore } = await import('../bin/multiplayer.mjs');
  const { getFlowMultiplier, initEngagement } = await import('../public/js/engagement.js');
  const { getPrestigeLeague, getMarketCycle, claimFlashDeal, claimDailyCheckin } = await import('../public/js/expansions.js');
  const { CURRENT_APP_VERSION, RELEASE_NOTES } = await import('../public/js/changelog.js');

  // 1) Multiplayer-Store: 2 Spieler registrieren, Koop-Firma gründen, beitreten, handeln, chatten
  const store = createMultiplayerStore(join(tmpdir(), `gw-mp-test-${Date.now()}.json`));
  const u1 = await store.register({ username: 'Alice', password: 'secret1', avatar: '🦊' });
  assert.equal(u1.ok, true);
  assert.ok(u1.token);

  const u2 = await store.register({ username: 'Bob', password: 'secret2', avatar: '🦁' });
  assert.equal(u2.ok, true);

  const badLogin = await store.login({ username: 'Alice', password: 'wrong' });
  assert.equal(badLogin.ok, false);

  const goodLogin = await store.login({ username: 'Alice', password: 'secret1' });
  assert.equal(goodLogin.ok, true);

  const coop = await store.createCoop(u1.token, { name: 'NordAllianz', ideaId: 'logistik-spedition', initialDeposit: 10000 });
  assert.equal(coop.ok, true);
  assert.ok(coop.coop.joinCode.startsWith('COOP-'));

  const joined = await store.joinCoop(u2.token, { joinCode: coop.coop.joinCode, deposit: 5000 });
  assert.equal(joined.ok, true);
  assert.equal(joined.coop.members.length, 2);
  assert.equal(joined.coop.cash, 15000);

  const act = await store.coopAction(u2.token, { coopId: coop.coop.id, action: 'campaign' });
  assert.equal(act.ok, true);
  assert.equal(act.coop.cash, 7000);

  const msg = await store.sendMessage(u1.token, { channel: `coop:${coop.coop.id}`, text: 'Willkommen im Team, Bob!' });
  assert.equal(msg.ok, true);
  const inbox = await store.listMessages(u2.token, `coop:${coop.coop.id}`);
  assert.equal(inbox.ok, true);
  assert.equal(inbox.messages.length, 1);
  assert.equal(inbox.messages[0].text, 'Willkommen im Team, Bob!');

  // 2) Suchtfaktor-Turbo: Flow-Combo, Prestige-Liga, Konjunktur, Flash-Deal, Check-in & Changelog
  const g = createNewGame({ mode: 'ceo', founderName: 'Alice', companyName: 'Test AG', ideaId: 'bitcoin-mining', archetypeId: 'visionary', groupCode: 'TURBO' });
  initEngagement(g);
  g.engagement.streak = 6;
  assert.equal(getFlowMultiplier(g), 1.5);
  assert.equal(getPrestigeLeague(1500000).name, 'Platin');
  assert.ok(getMarketCycle(g).icon);
  g.cash = 5000;
  g.engagement.flashDeal = { id: 'fd_fame', icon: '🏆', title: 'Flash', desc: 'Test', cost: 800, expiresMonth: g.month };
  assert.equal(claimFlashDeal(g).ok, true);
  assert.equal(g.cash, 4200);
  const mockStore = new Map();
  const stObj = { getItem: (k) => mockStore.get(k) ?? null, setItem: (k, v) => mockStore.set(k, v) };
  assert.equal(claimDailyCheckin(g, stObj).fame, 10);
  assert.equal(claimDailyCheckin(g, stObj), null);
  assert.equal(CURRENT_APP_VERSION, '22.0.0');
  assert.ok(RELEASE_NOTES.length >= 3);
});

test('v13.0 45er-Masterplan komplett & Offline/Lokal-Multiplayer-Fallback', async () => {
  const { initEngagement, snapshotForEngagement, processEngagementAfterMonth } = await import('../public/js/engagement.js');
  const {
    computeCreditRating,
    toggleInsurance,
    activateEsop,
    toggleAutopilot,
    foundSubsidiary,
    executeHostileTakeover,
    runHighRiskDeal,
    claimWeeklyMission,
    localMpRequest
  } = await import('../public/js/masterplan.js');

  const g = createNewGame({ mode: 'ceo', founderName: 'Max', companyName: 'Max Holding', ideaId: 'logistik-spedition', archetypeId: 'visionary', groupCode: 'MP45' });
  initEngagement(g);
  g.cash = 400000;
  g.engagement.streak = 6;
  assert.ok(['AAA', 'AA', 'A'].includes(computeCreditRating(g).grade));

  // Versicherung, ESOP, Auto-Pilot, Tochterfirma, M&A, Risiko-Deal, Wochen-Mission
  assert.equal(toggleInsurance(g).ok, true);
  assert.equal(activateEsop(g).ok, true);
  assert.equal(toggleAutopilot(g).ok, true);
  assert.equal(foundSubsidiary(g, 'ecom-marke').ok, true);
  assert.equal(g.engagement.mp45.subsidiaries.length, 1);

  assert.equal(executeHostileTakeover(g).ok, true);
  assert.equal(g.rival.active, false);

  assert.equal(runHighRiskDeal(g).ok, true);
  g.month = 5;
  const dyn = { legacyPoints: 0 };
  assert.equal(claimWeeklyMission(g, dyn).ok, true);
  assert.equal(dyn.legacyPoints, 10);

  // Team-Superstar + Monatsverarbeitung
  g.employees.push({ id: 'sup1', name: 'Eva Top', role: 'dev', skill: 80, morale: 90, salary: 3500, seniority: 1 });
  const b = snapshotForEngagement(g);
  advanceMonth(g);
  const rep = processEngagementAfterMonth(g, b);
  assert.equal(g.employees.find((e) => e.id === 'sup1').isSuperstar, true);
  assert.ok(rep.subCash > 0, 'Tochterfirma zahlt Dividende');

  // Lokaler Multiplayer-Fallback (funktioniert komplett ohne Server!)
  const mem = new Map();
  const st = { getItem: (k) => mem.get(k) ?? null, setItem: (k, v) => mem.set(k, v) };
  const rReg = localMpRequest('/register', { method: 'POST', body: { username: 'Lokal1', password: 'pw12' } }, st);
  assert.equal(rReg.ok, true);
  const rCoop = localMpRequest('/coop/create', { method: 'POST', token: rReg.token, body: { name: 'LokalAG', ideaId: 'ki-suite' } }, st);
  assert.equal(rCoop.ok, true);
  const rMsg = localMpRequest('/messages', { method: 'POST', token: rReg.token, body: { channel: 'global', text: 'Hi Lokal!' } }, st);
  assert.equal(rMsg.ok, true);
  const rList = localMpRequest('/messages?channel=global', { method: 'GET', token: rReg.token }, st);
  assert.equal(rList.messages.length, 1);
});

test('v13.1 CrashGuard: Fehlerbericht aufzeichnen & formatieren', async () => {
  const { recordCrashReport, formatCrashReportForChat } = await import('../public/js/crashguard.js');
  const rep = recordCrashReport({ kind: 'test-crash', version: '13.1.0', screen: 'play', view: 'tower', message: 'Testfehler' });
  assert.equal(rep.kind, 'test-crash');
  const txt = formatCrashReportForChat(rep);
  assert.ok(txt.includes('Testfehler') && txt.includes('v13.1.0'));
});

test('v13.1.1 Fix: renderSmartphoneDrawer auf Homescreen & allen Apps ohne ReferenceError', async () => {
  const { renderSmartphoneDrawer } = await import('../public/js/smartphone_views.js');
  const g = createNewGame({ mode: 'casual', founderName: 'Fix', companyName: 'Fix GmbH', ideaId: STARTUP_IDEAS[0].id, archetypeId: 'visionary', groupCode: 'PHFIX' });
  const m = computeMetrics(g);
  g.smartphone.isOpen = true;
  for (const app of ['home', 'chat', 'mpchat', 'social', 'hustle', 'shop', 'depot', 'map']) {
    g.smartphone.activeApp = app;
    const html = renderSmartphoneDrawer(g, m, { user: null, coops: [], users: [], messages: [] });
    assert.ok(html.length > 50, `Handy-App ${app} rendert sauber`);
  }
});

test('v14.0 Tiefes Privatleben: Haushalt, Partner, Kinder-Erziehung, Routinen, Haustiere, Hobbys, Urlaub, ETF & Bucket-List', async () => {
  const { initEngagement, snapshotForEngagement, processEngagementAfterMonth } = await import('../public/js/engagement.js');
  const { performPrivateDeepAction, getHeirInheritanceBonuses, computeHouseholdBudget } = await import('../public/js/privatelife_deep.js');

  const g = createNewGame({ mode: 'casual', founderName: 'Clara', companyName: 'Clara GmbH', ideaId: STARTUP_IDEAS[0].id, archetypeId: 'visionary', groupCode: 'PRIV14' });
  g.privateLife.savings = 25000;
  g.privateLife.relationshipStage = 2;
  g.privateLife.children = 1;
  initEngagement(g);

  assert.ok(g.privateLife.deep.partner, 'Partner automatisch generiert');
  assert.equal(performPrivateDeepAction(g, 'set-lifestyle', 'upscale').ok, true);
  assert.equal(performPrivateDeepAction(g, 'toggle-routine', 'sport').ok, true);
  assert.equal(performPrivateDeepAction(g, 'adopt-pet', 'dog').ok, true);
  assert.equal(performPrivateDeepAction(g, 'practice-hobby', 'tennis').ok, true);
  assert.equal(performPrivateDeepAction(g, 'buy-home-upgrade', 'home_office').ok, true);
  assert.equal(performPrivateDeepAction(g, 'take-vacation', 'city').ok, true);
  assert.equal(performPrivateDeepAction(g, 'foster-child', 'coding_camp').ok, true);
  assert.equal(performPrivateDeepAction(g, 'set-etf', 1000).ok, true);
  assert.equal(performPrivateDeepAction(g, 'toggle-ins', 'bu').ok, true);
  assert.equal(performPrivateDeepAction(g, 'set-will', 'split').ok, true);

  const bud = computeHouseholdBudget(g);
  assert.ok(bud.partnerIncome > 0 && bud.etfMonthly === 1000);

  const b = snapshotForEngagement(g);
  advanceMonth(g);
  processEngagementAfterMonth(g, b);
  assert.ok(g.privateLife.deep.etfBalance >= 1000, 'ETF-Sparplan wächst automatisch');
  assert.ok(g.privateLife.deep.bucketDone.includes('bl_pet'), 'Bucket-List automatisch abgehakt');

  const heir = getHeirInheritanceBonuses(g);
  assert.ok(heir.extraKnowledge >= 1, 'Kinder-Förderung wird an Generation 2 vererbt');
});

test('v15.0 Global Empire: Billiarden-Formatierung, Weltkarte (7 Aktionen), M&A-Fusion, 5 Zukunfts-Branchen & Familien-Interaktionen', async () => {
  const { formatCompactEUR, formatEUR } = await import('../public/js/prng.js');
  const { initEngagement, snapshotForEngagement, processEngagementAfterMonth } = await import('../public/js/engagement.js');
  const { buyWorldProperty, manageWorldProperty, investInCompany, mergeCompany, fundMegaProject, performFamilyInteraction } = await import('../public/js/global_empire.js');

  // 1) Kontostand bis Billiarde (Brd.)
  assert.ok(formatCompactEUR(2_500_000_000).includes('Mrd. €'));
  assert.ok(formatCompactEUR(3_400_000_000_000).includes('Bio. €'));
  assert.ok(formatCompactEUR(1_250_000_000_000_000).includes('Brd. €'));
  assert.ok(formatEUR(2_000_000_000_000_000).includes('Brd. €'));

  // 2) 5 neue Zukunfts-Branchen vorhanden (insgesamt 21)
  assert.ok(STARTUP_IDEAS.length >= 21);
  for (const id of ['orbital-space', 'ev-gigafactory', 'neuro-link', 'tunnel-mobility', 'humanoid-ai']) {
    assert.ok(STARTUP_IDEAS.some((i) => i.id === id), `Branche ${id} vorhanden`);
  }

  // 3) Weltweite Immobilien: Kaufen, Sanieren, Abreißen, Neubauen, Übertragen, Verkaufen
  const g = createNewGame({ mode: 'ceo', founderName: 'Nova', companyName: 'AetherOrbit AG', ideaId: 'orbital-space', archetypeId: 'visionary', groupCode: 'V15' });
  g.cash = 50_000_000;
  g.privateLife.savings = 50000;
  g.privateLife.relationshipStage = 2;
  g.privateLife.children = 1;
  initEngagement(g);

  assert.equal(buyWorldProperty(g, 'eu', 'house', 'company').ok, true);
  const uid = g.globalEmpire.worldProps[0].uid;
  assert.equal(manageWorldProperty(g, uid, 'renovate').ok, true);
  assert.equal(manageWorldProperty(g, uid, 'transfer').ok, true);
  assert.equal(g.globalEmpire.worldProps[0].owner, 'private');
  assert.equal(manageWorldProperty(g, uid, 'transfer').ok, true);
  assert.equal(manageWorldProperty(g, uid, 'demolish').ok, true);
  assert.equal(g.globalEmpire.worldProps[0].typeId, 'plot');
  assert.equal(manageWorldProperty(g, uid, 'rebuild', 'mfh').ok, true);
  assert.equal(manageWorldProperty(g, uid, 'sell').ok, true);
  assert.equal(g.globalEmpire.worldProps.length, 0);

  // 4) M&A: Investieren, 100 % Aufkaufen, Fusionieren & Mega-Projekt
  assert.equal(investInCompany(g, 'tc_app', 25).ok, true);
  assert.equal(investInCompany(g, 'tc_app', 100).ok, true);
  assert.equal(mergeCompany(g, 'tc_app').ok, true);
  assert.ok(g.globalEmpire.mergeMultiplier > 1.4);
  assert.equal(fundMegaProject(g, 'mp_satnet').ok, true);

  // 5) Erweiterte Familien- & Vorherige-Generation-Interaktionen
  const dyn = { familyTree: [{ generation: 1, founderName: 'Opa Karl' }] };
  assert.equal(performFamilyInteraction(g, 'talk-partner', dyn).ok, true);
  assert.equal(performFamilyInteraction(g, 'edu-partner', dyn).ok, true);
  assert.equal(performFamilyInteraction(g, 'edu-self', dyn).ok, true);
  assert.equal(performFamilyInteraction(g, 'edu-child', dyn).ok, true);
  assert.equal(performFamilyInteraction(g, 'family-vacation', dyn).ok, true);
  assert.equal(performFamilyInteraction(g, 'visit-prev-gen', dyn).ok, true);
  assert.equal(performFamilyInteraction(g, 'advice-prev-gen', dyn).ok, true);
  assert.equal(performFamilyInteraction(g, 'trip-prev-gen', dyn).ok, true);

  const b = snapshotForEngagement(g);
  advanceMonth(g);
  const rep = processEngagementAfterMonth(g, b);
  assert.ok(rep.globalCash > 1_000_000, 'Mega-Projekt & M&A liefern Millionen-Cashflow');
});

test('v16.0 Jahres-Vorspulen (bis 10J), alle 13 Gesellschaftsformen & Finanzamt-Prüfungen', async () => {
  const { advanceMonthsBatch } = await import('../public/js/engine.js');
  const { LEGAL_FORMS_CATALOG, switchLegalForm, runTaxOfficeAction } = await import('../public/js/legal_and_tax.js');

  assert.equal(LEGAL_FORMS_CATALOG.length, 13, 'Alle 13 Gesellschaftsformen enthalten');
  for (const lf of LEGAL_FORMS_CATALOG) {
    assert.ok(lf.pros.length >= 3 && lf.cons.length >= 3, `${lf.id} hat Vor- und Nachteile`);
  }

  const g = createNewGame({ mode: 'ceo', founderName: 'Steuer', companyName: 'Test AG', ideaId: STARTUP_IDEAS[0].id, archetypeId: 'visionary', groupCode: 'TAX16' });
  g.cash = 200000;
  assert.equal(switchLegalForm(g, 'gmbh_co_kg').ok, true);
  assert.equal(g.legalForm, 'gmbh_co_kg');
  assert.equal(switchLegalForm(g, 'se').ok, true);
  assert.equal(g.legalForm, 'se');

  // Finanzamt-Aktionen & freiwillige Prüfung
  assert.equal(runTaxOfficeAction(g, 'self-audit').ok, true);
  assert.equal(runTaxOfficeAction(g, 'binding-ruling').ok, true);
  assert.equal(runTaxOfficeAction(g, 'trigger-voluntary-audit').ok, true);
  assert.ok(g.pendingEventModal?.id.startsWith('tax-audit-'));
  assert.equal(resolveWorldEvent(g, 0).ok, true);

  // Jahresweise vorspulen: bis 120 Monate (10 Jahre)
  g.cash = 5_000_000;
  const startMonth = g.month;
  const res = advanceMonthsBatch(g, 120);
  assert.ok(res.monthsAdvanced >= 1);
  assert.ok(g.month > startMonth);
});

test('v17.0 BitLife-20-Paket & 4 neue Branchen (Frisör, Autohandel, Taxi, Landwirt)', async () => {
  const { performBitlifeAction, performCraftOpAction, evaluateLifeRibbons, LIFE_RIBBONS } = await import('../public/js/bitlife_pack.js');
  const { initEngagement } = await import('../public/js/engagement.js');

  assert.equal(LIFE_RIBBONS.length, 18);
  assert.ok(STARTUP_IDEAS.length >= 25, 'Mindestens 25 Branchen');

  for (const [id, op] of [['frisoer-salon', 'salon_chair'], ['autohandel', 'auto_buy_lot'], ['taxi-zentrale', 'taxi_buy'], ['landwirtschaft', 'farm_land']]) {
    const g = createNewGame({ mode: 'ceo', founderName: 'Craft', companyName: id, ideaId: id, archetypeId: 'visionary', groupCode: `CR-${id}` });
    g.cash = 100000;
    initEngagement(g);
    assert.equal(performCraftOpAction(g, op).ok, true, `Spezial-Cockpit ${id}/${op}`);
    assert.ok(getSectorLabels(id).rooms.chef.name.length > 3);
  }

  // BitLife-Aktionen testen
  const gB = createNewGame({ mode: 'casual', founderName: 'Bit', companyName: 'Bit AG', ideaId: 'frisoer-salon', archetypeId: 'visionary', groupCode: 'BIT17' });
  gB.privateLife.savings = 50000;
  gB.cash = 50000;
  initEngagement(gB);
  gB.engagement.fame = 40;
  assert.equal(performBitlifeAction(gB, 'buy-license', 'ppl').ok, true);
  assert.equal(performBitlifeAction(gB, 'doctor-check').ok, true);
  assert.equal(performBitlifeAction(gB, 'emigrate', 'ch').ok, true);
  assert.equal(performBitlifeAction(gB, 'fame-book').ok, true);
  assert.equal(performBitlifeAction(gB, 'fame-tv').ok, true);
  assert.equal(performBitlifeAction(gB, 'gray-deal').ok, true);
  if (gB.bitlife.pendingLawsuit) {
    assert.equal(performBitlifeAction(gB, 'resolve-lawsuit', 'star-lawyer').ok, true);
  }
  const ribs = evaluateLifeRibbons(gB);
  assert.ok(ribs.some((r) => r.id === 'rib_pilot') && ribs.some((r) => r.id === 'rib_expat'));
});

test('v18.0 Realismus: Auswandern/Wegzugssteuer, Familienrat, Kind+Erbe beider Eltern, Skalierungs-Caps, Zufriedenheit, Zeitarbeit & IT-Start', async () => {
  const {
    startEmigrationCouncil,
    convinceFamilyEmigration,
    executeEmigration,
    buildParentLegacyFromState,
    advanceChildrenAndParentsMonth,
    requestParentAllowance,
    hireTempWorker,
    endTempWorker,
    upgradeHardwareTier,
    upgradeSoftwareTier,
    SCALING_CAPS
  } = await import('../public/js/v18_realism.js');
  const { ensurePrivateDeep } = await import('../public/js/privatelife_deep.js');
  const { STAFF_ROLES } = await import('../public/js/data.js');

  // 1) Flexibler Soft- & Hardware-Start + Upgrades
  const g = createNewGame({
    mode: 'ceo',
    founderName: 'Realist',
    companyName: 'Realist GmbH',
    ideaId: STARTUP_IDEAS[0].id,
    archetypeId: 'visionary',
    groupCode: 'V18-TEST',
    hardwareTier: 1,
    softwareTier: 1
  });
  assert.equal(g.hardwareTier, 1);
  assert.equal(g.softwareTier, 1);
  assert.ok(g.hardwareAssetValue >= 4500, 'Hardware-Startwert für AfA gebucht');
  const m0 = computeMetrics(g);
  assert.equal(m0.softwareLicenseCost, 290);
  g.cash = 500000;
  assert.equal(upgradeHardwareTier(g, 3).ok, true);
  assert.equal(upgradeSoftwareTier(g, 3).ok, true);
  const mUp = computeMetrics(g);
  assert.ok(mUp.maxCapacity > m0.maxCapacity && mUp.supportCapacity > m0.supportCapacity);

  // 2) Auswandern + Wegzugsbesteuerung (12 %) + Familienrat (Ablehnung -> Überzeugen -> Umzug)
  g.legalForm = 'gmbh';
  g.privateLife.savings = 50000;
  g.privateLife.relationshipStage = 3;
  g.privateLife.children = 1;
  const d = ensurePrivateDeep(g);
  d.partner = { name: 'Lena', job: 'Ärztin', income: 2900, trait: 'Einfühlsam', closeness: 55, trust: 55 };
  const cRes = startEmigrationCouncil(g, 'ae', 'move', 400000);
  assert.equal(cRes.ok, true);
  assert.equal(cRes.plan.familyApproved, false, 'Familie hat bei Dubai mit geringer Nähe Bedenken');
  assert.equal(cRes.plan.exitTaxAmount, 48000, '12 % deutsche Wegzugssteuer auf 400k Bewertung');
  // Ohne Überzeugung & ohne Force blockiert
  assert.equal(executeEmigration(g, { paymentMode: 'installment', forceAgainstFamily: false }).ok, false);
  // Überzeugen mit Privatschule/Komfort
  const conv = convinceFamilyEmigration(g, 'lifestyle');
  assert.equal(conv.ok, true);
  assert.equal(g.bitlife.emigration.pendingPlan.familyApproved, true);
  const execRes = executeEmigration(g, { paymentMode: 'installment', forceAgainstFamily: false });
  assert.equal(execRes.ok, true);
  assert.equal(g.bitlife.residenceCountry, 'ae');
  assert.equal(g.bitlife.emigration.companyTaxCountry, 'ae');
  assert.ok(g.bitlife.emigration.exitTaxDebt === 48000 && g.bitlife.emigration.exitTaxMonthly > 0);
  assert.ok(computeMetrics(g).effectiveTaxRate < 0.1, 'VAE-Firmensteuersatz greift');

  // 3) Initiativbewerbungen (kein unendlicher Katalog) + teure Zeitarbeit (2,3x) + Kundenzufriedenheit
  const initPoolLen = g.applicantPool.length;
  assert.ok(initPoolLen >= 1 && initPoolLen <= 3, 'Nur 1–3 Initiativbewerbungen statt 12er-Katalog');
  g.actionsLeft = 5;
  const hired = hireApplicant(g, g.applicantPool[0].id);
  assert.equal(hired.ok, true);
  assert.equal(g.applicantPool.length, initPoolLen - 1, 'Eingestellter Bewerber wird nicht endlos nachgespawnt');

  const tempRes = hireTempWorker(g, 'support', STAFF_ROLES, computeMetrics);
  assert.equal(tempRes.ok, true);
  const supportBase = STAFF_ROLES.find((r) => r.id === 'support').baseSalary;
  assert.ok(tempRes.employee.isTemp && tempRes.employee.salary >= supportBase * 2.2, 'Zeitarbeit kostet ~2,3x Gehalt');
  assert.equal(endTempWorker(g, tempRes.employee.id).ok, true);

  // Kundenzufriedenheit sinkt bei Unterbesetzung und steigt bei Überbesetzung
  g.customers = 4000;
  g.customerSatisfaction = 75;
  g.employees = [];
  g.softwareTier = 0;
  advanceMonth(g);
  assert.ok(g.customerSatisfaction < 75, 'Kundenzufriedenheit sinkt bei Support-Unterbesetzung');
  const lowSat = g.customerSatisfaction;
  g.customers = 10;
  advanceMonth(g);
  assert.ok(g.customerSatisfaction > lowSat, 'Kundenzufriedenheit steigt bei guter/Überbesetzung');

  // 4) Skalierungs-Caps & progressive Preise
  g.cash = 999_999_999;
  g.actionsLeft = 5;
  g.productLevel = SCALING_CAPS.productLevel;
  assert.equal(executeRoomAction(g, 'lab', 'solid-build').ok, false, 'Produkt-Cap bei Stufe 20 greift');
  const p1 = computeMetrics(g).scalingPricing.infraSmallCost;
  assert.equal(executeRoomAction(g, 'scale', 'infra-small').ok, true);
  const p2 = computeMetrics(g).scalingPricing.infraSmallCost;
  assert.ok(p2 > p1, 'Upgrade-Preis steigt progressiv (+30 %)');
  g.infraSmallCount = SCALING_CAPS.infraSmall;
  assert.equal(executeRoomAction(g, 'scale', 'infra-small').ok, false, 'Infra-Small Cap bei 20 greift');

  // 5) Als Kind weiterspielen & Erbe erst nach Tod BEIDER Eltern
  const legacy = buildParentLegacyFromState(g, { totalFounderWealth: 1_000_000 }, false);
  const childGame = createNewGame({
    mode: 'casual',
    founderName: 'Mia',
    archetypeId: 'visionary',
    ultimateLifePath: true,
    generation: 2,
    carryWealth: 800,
    parentLegacy: legacy
  });
  assert.equal(childGame.privateLife.savings, 800);
  assert.equal(requestParentAllowance(childGame).ok, true);
  // Nur Elternteil 1 stirbt -> Erbe bleibt noch gebunden!
  childGame.parentLegacy.parent1.alive = false;
  const t1 = advanceChildrenAndParentsMonth(childGame, () => 0.99);
  assert.equal(t1.inherited, false, 'Kein Erbe, solange Elternteil 2 noch lebt');
  // Jetzt stirbt auch Elternteil 2 -> Erbe wird übertragen!
  childGame.parentLegacy.parent2.alive = false;
  const savingsBefore = childGame.privateLife.savings;
  const t2 = advanceChildrenAndParentsMonth(childGame, () => 0.99);
  assert.equal(t2.inherited, true, 'Erbe geht nach Tod BEIDER Eltern über');
  assert.ok(childGame.privateLife.savings > savingsBefore + 500_000, 'Netto-Erbe dem Privatkonto gutgeschrieben');
});

test('v19.0 Alternder Avatar, echtes Jahres-Vorspulen (2J/5J), Meister-/Studienpflicht & Umschulung, Krankheits-Wahl & Live-Bestenliste', async () => {
  const { renderFounderAvatarWithAge, getFounderAgeYears, getAgeStageInfo } = await import('../public/js/avatars.js');
  const {
    checkSectorQualification,
    performRetraining,
    performFortbildung,
    switchSectorWithQualification,
    buildLiveLeaderboard
  } = await import('../public/js/v19_features.js');
  const { launchBigCompanyFromLifecycle } = await import('../public/js/engine.js');

  // 1) Alternder Avatar passt sich über die Jahre an
  const youthSvg = renderFounderAvatarWithAge('serien-profi', 16, 40);
  const seniorSvg = renderFounderAvatarWithAge('serien-profi', 62, 40);
  const elderSvg = renderFounderAvatarWithAge('serien-profi', 75, 40);
  assert.equal(getAgeStageInfo(16).id, 'youth');
  assert.equal(getAgeStageInfo(62).id, 'senior');
  assert.equal(getAgeStageInfo(75).id, 'elder');
  assert.notEqual(youthSvg, seniorSvg, 'Avatar verändert sich sichtbar mit dem Alter');
  assert.ok(elderSvg.includes('#e2e8f0'), 'Mit 75+ silberweiße Haare');

  // 2) Echtes Jahres-Vorspulen (2J = 24 Mon. & 5J = 60 Mon. ohne Stopp bei 10 Mon.)
  const gFast = createNewGame({ mode: 'casual', founderName: 'Skipper', companyName: 'Skip AG', ideaId: 'ecom-marke', archetypeId: 'serien-profi', groupCode: 'SKIP19' });
  gFast.cash = 500_000;
  const r2y = advanceMonthsBatch(gFast, 24);
  assert.equal(r2y.monthsAdvanced, 24, '2J-Vorspulen springt volle 24 Monate');
  const r5y = advanceMonthsBatch(gFast, 60);
  assert.equal(r5y.monthsAdvanced, 60, '5J-Vorspulen springt volle 60 Monate');
  assert.ok(getFounderAgeYears(gFast) >= 33, 'Gründer altert mit den übersprungenen Jahren');

  // 3) Meisterpflicht & Studienpflicht + Umschulung + Fortbildung + Branchenwechsel
  const gLc = createNewGame({ mode: 'casual', founderName: 'Azubi', archetypeId: 'serien-profi', ultimateLifePath: true, generation: 1 });
  gLc.lifecycle.ageMonths = 22 * 12;
  gLc.privateLife.savings = 30000;
  // Frisör hat Meisterpflicht -> ohne Meisterbrief blockiert!
  const blocked = launchBigCompanyFromLifecycle(gLc, 'frisoer-salon', 'Mein Salon', 5000);
  assert.equal(blocked.ok, false, 'Frisör ohne Meisterbrief blockiert');
  assert.equal(checkSectorQualification(gLc, 'frisoer-salon').allowed, false);
  // Meisterkurs / Umschulung absolvieren -> jetzt erlaubt!
  const retr = performRetraining(gLc, 'meister');
  assert.equal(retr.ok, true);
  assert.equal(checkSectorQualification(gLc, 'frisoer-salon').allowed, true);
  assert.equal(launchBigCompanyFromLifecycle(gLc, 'frisoer-salon', 'Meister-Salon', 5000).ok, true);
  // Fortbildung + Branchenwechsel (IT-Studium nötig für cyber-abwehr)
  assert.equal(performFortbildung(gLc, 'fb_sales').ok, true);
  assert.equal(switchSectorWithQualification(gLc, 'cyber-abwehr').ok, false, 'Cyber-Abwehr ohne IT-Studium blockiert');
  assert.equal(performRetraining(gLc, 'it_studium').ok, true);
  gLc.cash = 20000;
  assert.equal(switchSectorWithQualification(gLc, 'cyber-abwehr').ok, true, 'Branchenwechsel nach IT-Umschulung erfolgreich');

  // 4) Schwere Krankheit mit Kind triggert Wahl-Modal (Therapie / Als Kind weiterspielen / Neues Spiel)
  gLc.privateLife.children = 1;
  gLc.lifecycle.health = 18;
  advanceMonth(gLc);
  assert.ok(gLc.pendingIllnessChoice, 'Krankheits-Entscheidungs-Modal wird bei kritischer Gesundheit mit Kind geöffnet');

  // 5) Globale Bestenliste listet Spieler IMMER mit Spielernamen und genauem Platz #X
  const lb = buildLiveLeaderboard([], gFast, computeMetrics(gFast), { displayName: 'NicoPro' });
  assert.ok(lb.totalPlayers >= 10, 'Bestenliste enthält globale Spieler');
  assert.ok(lb.myRank >= 1 && lb.myRank <= lb.totalPlayers, 'Exakter Platz #X berechnet');
  assert.equal(lb.myEntry.username, 'NicoPro', 'Eigener Spielername gelistet');
});

test('v20.0 Assistentin Nora, situative Rechtsform-Empfehlung & BitLife/Auswandern-Absturz-Schutz', async () => {
  const { getNoraLegalFormAdvice } = await import('../public/js/legal_and_tax.js');

  const g = createNewGame({ mode: 'ceo', founderName: 'NoraTest', companyName: 'Testwerk', ideaId: 'ecom-marke', archetypeId: 'serien-profi' });
  assert.equal(g.assistant.name, 'Nora', 'Assistentin heißt jetzt Nora');

  // Situative Empfehlungen prüfen
  g.cash = 1000;
  assert.equal(getNoraLegalFormAdvice(g, { valuation: 10000, impactMultiplier: 1 }).recommendedId, 'einzel');
  g.cash = 12000;
  assert.equal(getNoraLegalFormAdvice(g, { valuation: 50000, impactMultiplier: 1 }).recommendedId, 'ug');
  g.cash = 40000;
  assert.equal(getNoraLegalFormAdvice(g, { valuation: 150000, impactMultiplier: 1 }).recommendedId, 'gmbh');
  g.cash = 220000;
  assert.equal(getNoraLegalFormAdvice(g, { valuation: 800000, impactMultiplier: 1 }).recommendedId, 'holding');

  const gImmo = createNewGame({ mode: 'ceo', founderName: 'ImmoNora', companyName: 'Immo GmbH', ideaId: 'immo-bestand', archetypeId: 'serien-profi' });
  gImmo.cash = 50000;
  assert.equal(getNoraLegalFormAdvice(gImmo, { valuation: 100000, impactMultiplier: 1 }).recommendedId, 'vvgmbh');

  // Regressionsschutz: renderPrivateDeepSubTab definiert m = computeMetrics(g) (kein Absturz bei BitLife & Auswandern!)
  const appSrc = await readFile(new URL('../public/js/app.js', import.meta.url), 'utf8');
  assert.ok(appSrc.includes('function renderPrivateDeepSubTab(g, tab) {\n  const d = ensurePrivateDeep(g);\n  const life = g.privateLife;\n  const m = computeMetrics(g);'));
});

test('v21.0 In-Game Feedback, Anregungen & Erweiterungs-Vorschläge', async () => {
  const { FEEDBACK_CATEGORIES, saveFeedbackEntry, formatFeedbackText, buildGoogleFormPrefillUrl, GOOGLE_FORM_CONFIG } = await import('../public/js/feedback.js');
  assert.equal(FEEDBACK_CATEGORIES.length, 4);
  assert.ok(FEEDBACK_CATEGORIES.some((c) => c.id === 'extension'));
  assert.equal(saveFeedbackEntry({ text: 'hi' }).ok, false, 'Zu kurzes Feedback abgelehnt');
  const res = saveFeedbackEntry({
    category: 'extension',
    rating: 5,
    author: 'Nico',
    text: 'Bitte baut noch eine eigene Fluggesellschaft als Branche ein!',
    version: '21.0.0',
    context: 'AeroWerk · Mon. 24 · tech'
  });
  assert.equal(res.ok, true);
  const formatted = formatFeedbackText(res.entry);
  assert.ok(formatted.includes('Erweiterungs-Vorschlag') && formatted.includes('Fluggesellschaft'));

  const gUrl = buildGoogleFormPrefillUrl(res.entry);
  assert.ok(gUrl.includes(GOOGLE_FORM_CONFIG.formId));
  for (const fieldKey of Object.values(GOOGLE_FORM_CONFIG.fields)) {
    assert.ok(gUrl.includes(`${fieldKey}=`), `Feld ${fieldKey} fehlt in Google-Form-URL`);
  }
});

test('v22.0 Einsteiger-/Klartext-Modus, Roter Faden (10 Kapitel), Tutorial, Rivalen Attack/Defend, Gilden & Freeze-Fix', async () => {
  const {
    FINANCE_GLOSSARY,
    TUTORIAL_STEPS,
    STORY_CHAPTERS,
    ensureV22State,
    isBeginnerMode,
    isPlainMode,
    labelPlain,
    getCurrentStoryChapter,
    claimStoryChapter,
    runRivalAttack,
    activateRivalDefense,
    joinGuild,
    contributeGuildProject,
    getGuildBonuses
  } = await import('../public/js/v22_onboarding_rivals.js');

  assert.equal(FINANCE_GLOSSARY.length, 12);
  assert.equal(TUTORIAL_STEPS.length, 5);
  assert.equal(STORY_CHAPTERS.length, 10);

  const g = createNewGame({ mode: 'ceo', founderName: 'Tester', companyName: 'Fokus GmbH', ideaId: 'ki-saas', archetypeId: 'tech-visionaer' });
  const v22 = ensureV22State(g);
  assert.equal(isBeginnerMode(g), true);
  assert.equal(isPlainMode(g), true);
  assert.equal(labelPlain(g, 'Kosten', 'Ausgaben'), 'Ausgaben');

  // Roter Faden Kapitel 1 -> nach 1 Monat abschließbar & belohnt
  let st = getCurrentStoryChapter(g, computeMetrics(g));
  assert.equal(st.chapter.chapter, 1);
  assert.equal(st.ready, false);
  advanceMonth(g);
  st = getCurrentStoryChapter(g, computeMetrics(g));
  assert.equal(st.ready, true);
  const cashBefore = g.cash;
  const claimed = claimStoryChapter(g, computeMetrics(g), st.chapter.id);
  assert.equal(claimed.ok, true);
  assert.ok(g.cash > cashBefore);

  // Rivalen Attack & Defend + Gilde
  g.cash = 50000;
  g.actionsLeft = 4;
  const atk = runRivalAttack(g, 'rival-local', 'poach-customers');
  assert.equal(atk.ok, true);
  const def = activateRivalDefense(g, 'loyalty-shield');
  assert.equal(def.ok, true);
  assert.ok(v22.rivals.defenseMonths > 0);

  const joined = joinGuild(g, 'hanse-bund');
  assert.equal(joined.ok, true);
  assert.ok(getGuildBonuses(g).incomeBonus > 0);
  const contrib1 = contributeGuildProject(g);
  assert.equal(contrib1.ok, true);
  const contrib2 = contributeGuildProject(g);
  assert.equal(contrib2.ok, true);
  assert.equal(v22.guild.level, 2);

  // Freeze-Fix Regressionsschutz: crashguard.js reagiert auf visibilitychange/focus
  const cgSrc = await readFile(new URL('../public/js/crashguard.js', import.meta.url), 'utf8');
  assert.ok(cgSrc.includes('visibilitychange') && cgSrc.includes('resumeGraceUntil'));
});





