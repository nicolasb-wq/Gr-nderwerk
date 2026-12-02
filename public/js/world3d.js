// GründerWerk 3D-Welt (Phase 1–3): Offener 3D-Kiez + Begehbare Innenräume mit Sims-Cutaway-Wänden
// Sims-4-Hybridsteuerung (Orbit/Zoom-Kamera + Klick-zum-Laufen + WASD/Pfeiltasten)
import * as THREE from '../vendor/three/three.module.js';
import { OrbitControls } from '../vendor/three/OrbitControls.js';

export const WORLD_LOCATIONS = [
  {
    id: 'elternhaus',
    name: 'Elternhaus & Jugendzimmer',
    emoji: '🏡',
    x: -36,
    z: 28,
    padX: -36,
    padZ: 17,
    w: 16,
    d: 14,
    h: 7.5,
    wallColor: 0xfef3c7,
    roofColor: 0xea580c,
    floorColor: 0xfde68a,
    hasInterior: true,
    view: 'life-hub',
    classicView: 'privatelife',
    desc: 'Zuhause starten, schlafen, mit Eltern sprechen & dein Zimmer ausbauen'
  },
  {
    id: 'schule',
    name: 'Schule & Campus',
    emoji: '🏫',
    x: -36,
    z: -28,
    padX: -36,
    padZ: -15,
    w: 22,
    d: 15,
    h: 9.5,
    wallColor: 0xe0e7ff,
    roofColor: 0x4f46e5,
    floorColor: 0xe2e8f0,
    hasInterior: true,
    view: 'school',
    classicView: 'education',
    desc: 'Unterricht, Noten verbessern, AGs, Studium & Ausbildung'
  },
  {
    id: 'cafe',
    name: 'Kiez-Café & Co-Working',
    emoji: '☕',
    x: 0,
    z: -26,
    padX: 0,
    padZ: -15,
    w: 15,
    d: 12,
    h: 6.5,
    wallColor: 0xffedd5,
    roofColor: 0x9a3412,
    floorColor: 0xfdba74,
    hasInterior: true,
    view: 'room:cafe',
    classicView: 'room:cafe',
    desc: 'Freunde treffen, Kundendialoge führen & Kontakte knüpfen'
  },
  {
    id: 'wohnungen',
    name: 'Miet-Loft & Stadthaus',
    emoji: '🏘️',
    x: 0,
    z: 28,
    padX: 0,
    padZ: 17,
    w: 16,
    d: 14,
    h: 10.5,
    wallColor: 0xf1f5f9,
    roofColor: 0x0f766e,
    hasInterior: false,
    view: 'privatelife',
    classicView: 'privatelife',
    forRentSign: true,
    desc: 'WG-Zimmer, Loft & Eigentum mieten oder kaufen'
  },
  {
    id: 'hq',
    name: 'GründerWerk HQ-Tower',
    emoji: '🏢',
    x: 36,
    z: -28,
    padX: 36,
    padZ: -14,
    w: 18,
    d: 16,
    h: 19,
    wallColor: 0xdbeafe,
    roofColor: 0x312e81,
    hasInterior: false,
    view: 'tower',
    classicView: 'tower',
    forRentSign: true,
    desc: 'Dein Unternehmen, Team, Produkt-F&E & Steuern steuern'
  },
  {
    id: 'baustelle',
    name: 'Immobilien & Bauträger-Parzelle',
    emoji: '🏗️',
    x: 36,
    z: 28,
    padX: 36,
    padZ: 17,
    w: 18,
    d: 14,
    h: 8,
    wallColor: 0xdcfce7,
    roofColor: 0x059669,
    hasInterior: false,
    view: 'immo-hub',
    classicView: 'immo-hub',
    desc: 'Mietshäuser ankaufen, sanieren & 5-Phasen-Neubauten steuern'
  }
];

const ARCHETYPE_JACKET_COLORS = {
  'nacht-architekt': 0x1e293b,
  'buehnen-magnet': 0xbe185d,
  'serien-profi': 0xd97706,
  'ideen-wirbel': 0xdb2777,
  'bilanz-stratege': 0x3730a3,
  'wandel-pionierin': 0x059669,
  'reichweiten-profi': 0xea580c,
  'struktur-profi': 0x0f172a,
  'erfahrungs-anker': 0x6d28d9
};

function mat(color, roughness = 0.72, metalness = 0.05) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness });
}

function addBox(parent, w, h, d, color, x, y, z, cast = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function buildClayTree(x, z, scale = 1, isWinter = false, isAutumn = false) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32 * scale, 0.48 * scale, 2.2 * scale, 10),
    mat(0x78350f, 0.85)
  );
  trunk.position.y = 1.1 * scale;
  trunk.castShadow = true;
  group.add(trunk);

  const leafColor = isWinter ? 0xe2e8f0 : isAutumn ? 0xd97706 : 0x22c55e;
  const leafColor2 = isWinter ? 0xf8fafc : isAutumn ? 0xf59e0b : 0x16a34a;

  const crown1 = new THREE.Mesh(new THREE.SphereGeometry(1.65 * scale, 14, 12), mat(leafColor, 0.78));
  crown1.position.y = 2.9 * scale;
  crown1.castShadow = true;
  crown1.receiveShadow = true;
  group.add(crown1);

  const crown2 = new THREE.Mesh(new THREE.SphereGeometry(1.2 * scale, 12, 10), mat(leafColor2, 0.78));
  crown2.position.set(0.7 * scale, 3.7 * scale, 0.35 * scale);
  crown2.castShadow = true;
  group.add(crown2);

  group.position.set(x, 0, z);
  return group;
}

function buildStreetLamp(x, z, isNight) {
  const group = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 4.4, 8), mat(0x334155, 0.5, 0.35));
  pole.position.y = 2.2;
  pole.castShadow = true;
  group.add(pole);

  const bulbMat = new THREE.MeshStandardMaterial({
    color: isNight ? 0xfef08a : 0xe2e8f0,
    emissive: isNight ? 0xfbbf24 : 0x000000,
    emissiveIntensity: isNight ? 1.4 : 0,
    roughness: 0.3
  });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), bulbMat);
  bulb.position.y = 4.5;
  group.add(bulb);

  if (isNight) {
    const pt = new THREE.PointLight(0xfde68a, 4.5, 16, 1.8);
    pt.position.set(0, 4.2, 0);
    group.add(pt);
  }
  group.position.set(x, 0, z);
  return group;
}

function buildClayCharacter(archetypeId) {
  const root = new THREE.Group();
  const jacketColor = ARCHETYPE_JACKET_COLORS[archetypeId] || 0x4f46e5;

  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.75, 20),
    new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.22 })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.03;
  root.add(shadowDisc);

  const bodyRig = new THREE.Group();
  root.add(bodyRig);

  const legGeo = new THREE.CapsuleGeometry(0.18, 0.55, 6, 10);
  const pantsMat = mat(0x1e293b, 0.78);
  const leftLeg = new THREE.Mesh(legGeo, pantsMat);
  leftLeg.position.set(-0.22, 0.5, 0);
  leftLeg.castShadow = true;
  bodyRig.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, pantsMat);
  rightLeg.position.set(0.22, 0.5, 0);
  rightLeg.castShadow = true;
  bodyRig.add(rightLeg);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.72, 8, 14), mat(jacketColor, 0.65));
  torso.position.y = 1.38;
  torso.castShadow = true;
  bodyRig.add(torso);

  const armGeo = new THREE.CapsuleGeometry(0.14, 0.52, 6, 10);
  const armMat = mat(jacketColor, 0.65);
  const leftArm = new THREE.Mesh(armGeo, armMat);
  leftArm.position.set(-0.56, 1.42, 0);
  leftArm.castShadow = true;
  bodyRig.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, armMat);
  rightArm.position.set(0.56, 1.42, 0);
  rightArm.castShadow = true;
  bodyRig.add(rightArm);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.44, 18, 16), mat(0xf5ccb0, 0.62));
  head.position.y = 2.25;
  head.castShadow = true;
  bodyRig.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56),
    mat(0x3b2314, 0.8)
  );
  hair.position.set(0, 2.32, -0.03);
  hair.rotation.x = -0.18;
  hair.castShadow = true;
  bodyRig.add(hair);

  const eyeGeo = new THREE.SphereGeometry(0.055, 8, 8);
  const eyeMat = mat(0x0f172a, 0.3);
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(-0.15, 2.24, 0.39);
  const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
  eyeR.position.set(0.15, 2.24, 0.39);
  bodyRig.add(eyeL, eyeR);

  const plumbob = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22, 0),
    new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x16a34a,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.15
    })
  );
  plumbob.scale.set(0.8, 1.35, 0.8);
  plumbob.position.y = 3.15;
  root.add(plumbob);

  return { root, bodyRig, leftLeg, rightLeg, leftArm, rightArm, plumbob };
}

function buildInteriorFurniture(loc, interiorGroup, state, colliders) {
  const pushFurnBox = (xOff, zOff, w, d) => {
    colliders.push({
      minX: loc.x + xOff - w / 2 - 0.45,
      maxX: loc.x + xOff + w / 2 + 0.45,
      minZ: loc.z + zOff - d / 2 - 0.45,
      maxZ: loc.z + zOff + d / 2 + 0.45
    });
  };

  if (loc.id === 'elternhaus') {
    // Teppich im Jugendzimmer-Bereich
    addBox(interiorGroup, 6.2, 0.06, 4.8, 0x818cf8, -3.2, 0.13, 2.2, false);
    // Bett (links hinten)
    addBox(interiorGroup, 2.5, 0.55, 4.2, 0x78350f, -5.6, 0.38, 3.8);
    addBox(interiorGroup, 2.2, 0.3, 3.8, 0xf8fafc, -5.6, 0.72, 3.8);
    addBox(interiorGroup, 2.2, 0.22, 2.2, 0x6366f1, -5.6, 0.85, 3.0);
    pushFurnBox(-5.6, 3.8, 2.5, 4.2);

    // Schreibtisch + Stuhl + Laptop (rechts hinten)
    addBox(interiorGroup, 3.2, 0.18, 1.5, 0xd97706, 3.8, 1.05, 4.8);
    addBox(interiorGroup, 0.2, 1.0, 1.3, 0x334155, 2.3, 0.55, 4.8);
    addBox(interiorGroup, 0.2, 1.0, 1.3, 0x334155, 5.3, 0.55, 4.8);
    addBox(interiorGroup, 0.9, 0.08, 0.65, 0x1e293b, 3.8, 1.18, 4.8);
    addBox(interiorGroup, 0.9, 0.62, 0.06, 0x38bdf8, 3.8, 1.48, 5.12);
    addBox(interiorGroup, 0.9, 0.5, 0.9, 0x4f46e5, 3.8, 0.55, 3.4);
    pushFurnBox(3.8, 4.5, 3.2, 2.2);

    // GearShop-Upgrades sichtbar im Zimmer einblenden!
    const gear = state?.smartphone?.gearOwned || [];
    if (gear.includes('coding-rig')) {
      addBox(interiorGroup, 1.4, 0.75, 0.08, 0x0ea5e9, 4.8, 1.55, 5.2);
    }
    if (gear.includes('ringlight-mic')) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 8, 16), mat(0xfef08a));
      ring.position.set(2.6, 1.75, 5.0);
      interiorGroup.add(ring);
    }
    if (gear.includes('maker-3d-printer')) {
      addBox(interiorGroup, 0.9, 0.95, 0.9, 0x10b981, 6.2, 1.0, 4.6);
    }
    if (gear.includes('ergonomic-chair-bike')) {
      addBox(interiorGroup, 1.1, 0.8, 1.4, 0xef4444, 5.8, 0.5, -1.5);
      pushFurnBox(5.8, -1.5, 1.1, 1.4);
    }

    // Esstisch + Sofa im Wohnzimmerbereich
    addBox(interiorGroup, 3.4, 0.75, 1.6, 0xb45309, -1.5, 0.55, -2.5);
    pushFurnBox(-1.5, -2.5, 3.4, 1.6);
  } else if (loc.id === 'schule') {
    // Grüne Schultafel & Lehrerpult an der Rückwand (z = -6.2 lokal)
    addBox(interiorGroup, 7.5, 2.2, 0.2, 0x15803d, 0, 2.4, -6.7);
    addBox(interiorGroup, 3.2, 1.0, 1.3, 0xb45309, 0, 0.6, -4.6);
    pushFurnBox(0, -4.6, 3.2, 1.3);

    // 4 Schulbänke
    for (const sx of [-5.2, 5.2]) {
      for (const sz of [-1.2, 2.2]) {
        addBox(interiorGroup, 2.8, 0.9, 1.2, 0xd97706, sx, 0.55, sz);
        addBox(interiorGroup, 0.8, 0.55, 0.8, 0x4f46e5, sx - 0.7, 0.35, sz + 1.1);
        addBox(interiorGroup, 0.8, 0.55, 0.8, 0x4f46e5, sx + 0.7, 0.35, sz + 1.1);
        pushFurnBox(sx, sz + 0.4, 2.8, 2.0);
      }
    }
  } else if (loc.id === 'cafe') {
    // Kaffee-Theke + Espressomaschine
    addBox(interiorGroup, 5.6, 1.2, 1.5, 0x78350f, -2.8, 0.7, -3.8);
    addBox(interiorGroup, 1.1, 0.75, 0.8, 0xcbd5e1, -3.5, 1.65, -3.8);
    pushFurnBox(-2.8, -3.8, 5.6, 1.5);

    // 2 runde Café-Tische
    for (const [tx, tz] of [[3.8, -1.8], [-3.8, 1.6]]) {
      const tbl = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 0.14, 14), mat(0xfef3c7));
      tbl.position.set(tx, 0.95, tz);
      interiorGroup.add(tbl);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.9, 8), mat(0x334155));
      leg.position.set(tx, 0.45, tz);
      interiorGroup.add(leg);
      pushFurnBox(tx, tz, 2.1, 2.1);
    }
  }
}

function buildBuildingWithCutaway(loc, isNight, state, colliders, walkableFloors) {
  const root = new THREE.Group();
  root.position.set(loc.x, 0, loc.z);
  const facingDir = loc.z > 0 ? -1 : 1;

  if (!loc.hasInterior) {
    // Klassisches kompaktes Gebäude (Phase 5 bringt deren Innenräume)
    addBox(root, loc.w + 0.8, 0.5, loc.d + 0.8, 0xcbd5e1, 0, 0.25, 0, false);
    addBox(root, loc.w, loc.h, loc.d, loc.wallColor, 0, loc.h / 2 + 0.5, 0, true);

    if (loc.h < 13) {
      const roof = new THREE.Mesh(
        new THREE.ConeGeometry(Math.max(loc.w, loc.d) * 0.76, 3.4, 4),
        mat(loc.roofColor, 0.75)
      );
      roof.position.y = loc.h + 2.1;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      root.add(roof);
    } else {
      addBox(root, loc.w + 0.6, 1.1, loc.d + 0.6, loc.roofColor, 0, loc.h + 1.0, 0, true);
    }

    const winMat = new THREE.MeshStandardMaterial({
      color: isNight ? 0xfef08a : 0xbae6fd,
      emissive: isNight ? 0xfbbf24 : 0x38bdf8,
      emissiveIntensity: isNight ? 0.95 : 0.12,
      roughness: 0.2
    });
    const cols = Math.max(2, Math.floor(loc.w / 5));
    const rows = loc.h > 13 ? 3 : loc.h > 8 ? 2 : 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = (c - (cols - 1) / 2) * 3.8;
        const wy = 3.2 + r * 4.2;
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.9, 0.25), winMat);
        win.position.set(wx, wy, facingDir * (loc.d / 2 + 0.08));
        root.add(win);
      }
    }
    addBox(root, 2.1, 3.2, 0.3, 0x78350f, 0, 2.1, facingDir * (loc.d / 2 + 0.1), false);

    if (loc.forRentSign) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.1, 6), mat(0x475569));
      post.position.set(loc.w / 2 - 1.5, 1.05, facingDir * (loc.d / 2 + 2.2));
      root.add(post);
      addBox(root, 2.2, 1.1, 0.18, 0xf59e0b, loc.w / 2 - 1.5, 2.1, facingDir * (loc.d / 2 + 2.2), false);
    }

    colliders.push({
      minX: loc.x - loc.w / 2 - 1.1,
      maxX: loc.x + loc.w / 2 + 1.1,
      minZ: loc.z - loc.d / 2 - 1.1,
      maxZ: loc.z + loc.d / 2 + 1.1
    });

    return { root, cutawayGroup: null, lowWalls: null };
  }

  // Begehbares Gebäude mit Sims-Cutaway!
  const floor = new THREE.Mesh(new THREE.BoxGeometry(loc.w, 0.16, loc.d), mat(loc.floorColor || 0xfef3c7, 0.85));
  floor.position.y = 0.08;
  floor.receiveShadow = true;
  root.add(floor);
  walkableFloors.push(floor);

  const wallThick = 0.55;
  const doorWidth = 3.4;
  const halfSideW = (loc.w - doorWidth) / 2;

  // Niedrige Cutaway-Sockelwände (bleiben auch im Innenraum sichtbar, damit man die Räume erkennt)
  const lowWalls = new THREE.Group();
  const lowH = 1.1;
  addBox(lowWalls, loc.w, lowH, wallThick, loc.wallColor, 0, lowH / 2, -facingDir * (loc.d / 2 - wallThick / 2));
  addBox(lowWalls, wallThick, lowH, loc.d, loc.wallColor, -loc.w / 2 + wallThick / 2, lowH / 2, 0);
  addBox(lowWalls, wallThick, lowH, loc.d, loc.wallColor, loc.w / 2 - wallThick / 2, lowH / 2, 0);
  addBox(lowWalls, halfSideW, lowH, wallThick, loc.wallColor, -loc.w / 2 + halfSideW / 2, lowH / 2, facingDir * (loc.d / 2 - wallThick / 2));
  addBox(lowWalls, halfSideW, lowH, wallThick, loc.wallColor, loc.w / 2 - halfSideW / 2, lowH / 2, facingDir * (loc.d / 2 - wallThick / 2));
  root.add(lowWalls);

  // Wand-Kollisionen mit 3.4m breitem Türeingang!
  const backZ = loc.z - facingDir * (loc.d / 2 - wallThick / 2);
  const frontZ = loc.z + facingDir * (loc.d / 2 - wallThick / 2);
  colliders.push(
    { minX: loc.x - loc.w / 2 - 0.4, maxX: loc.x + loc.w / 2 + 0.4, minZ: backZ - 0.6, maxZ: backZ + 0.6 },
    { minX: loc.x - loc.w / 2 - 0.6, maxX: loc.x - loc.w / 2 + 0.6, minZ: loc.z - loc.d / 2, maxZ: loc.z + loc.d / 2 },
    { minX: loc.x + loc.w / 2 - 0.6, maxX: loc.x + loc.w / 2 + 0.6, minZ: loc.z - loc.d / 2, maxZ: loc.z + loc.d / 2 },
    { minX: loc.x - loc.w / 2 - 0.4, maxX: loc.x - doorWidth / 2, minZ: frontZ - 0.6, maxZ: frontZ + 0.6 },
    { minX: loc.x + doorWidth / 2, maxX: loc.x + loc.w / 2 + 0.4, minZ: frontZ - 0.6, maxZ: frontZ + 0.6 }
  );

  // Innen-Möbel
  const interiorGroup = new THREE.Group();
  buildInteriorFurniture(loc, interiorGroup, state, colliders);
  const intLight = new THREE.PointLight(0xfffbeb, 1.8, 22, 1.4);
  intLight.position.set(0, 4.2, 0);
  interiorGroup.add(intLight);
  root.add(interiorGroup);

  // Obere Wände + Dach (blenden aus, sobald man drinnen steht!)
  const cutawayGroup = new THREE.Group();
  const upH = loc.h - lowH;
  const upY = lowH + upH / 2;
  addBox(cutawayGroup, loc.w, upH, wallThick, loc.wallColor, 0, upY, -facingDir * (loc.d / 2 - wallThick / 2));
  addBox(cutawayGroup, wallThick, upH, loc.d, loc.wallColor, -loc.w / 2 + wallThick / 2, upY, 0);
  addBox(cutawayGroup, wallThick, upH, loc.d, loc.wallColor, loc.w / 2 - wallThick / 2, upY, 0);
  addBox(cutawayGroup, halfSideW, upH, wallThick, loc.wallColor, -loc.w / 2 + halfSideW / 2, upY, facingDir * (loc.d / 2 - wallThick / 2));
  addBox(cutawayGroup, halfSideW, upH, wallThick, loc.wallColor, loc.w / 2 - halfSideW / 2, upY, facingDir * (loc.d / 2 - wallThick / 2));
  // Türsturz über dem offenen Eingang
  addBox(cutawayGroup, doorWidth, upH - 2.4, wallThick, loc.wallColor, 0, lowH + 2.4 + (upH - 2.4) / 2, facingDir * (loc.d / 2 - wallThick / 2));

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(Math.max(loc.w, loc.d) * 0.76, 3.4, 4),
    mat(loc.roofColor, 0.75)
  );
  roof.position.y = loc.h + 1.6;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  cutawayGroup.add(roof);

  root.add(cutawayGroup);

  return { root, cutawayGroup, lowWalls };
}

export function mountWorld3D(containerEl, state, callbacks = {}) {
  if (!containerEl) return { destroy() {}, updateState() {}, focusLocation() {}, centerOnPlayer() {} };

  let currentState = state;
  const isNight = Boolean(state?.smartphone?.nightMode);
  const monthInYear = ((state?.month || 1) - 1) % 12;
  const isWinter = monthInYear === 11 || monthInYear <= 1;
  const isAutumn = monthInYear >= 8 && monthInYear <= 10;

  const scene = new THREE.Scene();
  const skyColor = isNight ? 0x0f172a : isAutumn ? 0xfde68a : isWinter ? 0xe0f2fe : 0xdbeafe;
  scene.background = new THREE.Color(skyColor);
  scene.fog = new THREE.FogExp2(skyColor, 0.0052);

  const width = Math.max(320, containerEl.clientWidth || 960);
  const height = Math.max(360, containerEl.clientHeight || 560);

  const camera = new THREE.PerspectiveCamera(46, width / height, 0.5, 340);
  camera.position.set(0, 32, 42);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  containerEl.innerHTML = '';
  containerEl.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI / 2 - 0.12;
  controls.minDistance = 10;
  controls.maxDistance = 95;

  const hemi = new THREE.HemisphereLight(
    isNight ? 0x6366f1 : 0xfffbeb,
    isNight ? 0x1e293b : 0x86efac,
    isNight ? 0.65 : 1.05
  );
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(isNight ? 0x93c5fd : 0xfff7ed, isNight ? 0.55 : 1.35);
  sun.position.set(42, 62, 34);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 170;
  const d = 68;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  scene.add(sun);

  const groundColor = isWinter ? 0xe2e8f0 : isAutumn ? 0xa3e635 : 0x86efac;
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(170, 170), mat(groundColor, 0.92));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const roadMat = mat(0x475569, 0.88);
  const mainRoadH = new THREE.Mesh(new THREE.BoxGeometry(156, 0.08, 12), roadMat);
  mainRoadH.position.y = 0.04;
  mainRoadH.receiveShadow = true;
  scene.add(mainRoadH);

  const mainRoadV = new THREE.Mesh(new THREE.BoxGeometry(12, 0.08, 156), roadMat);
  mainRoadV.position.y = 0.04;
  mainRoadV.receiveShadow = true;
  scene.add(mainRoadV);

  const stripeMat = mat(0xf8fafc, 0.7);
  for (let i = -2; i <= 2; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.1, 4.2), stripeMat);
    s.position.set(i * 2.1, 0.05, 8.2);
    scene.add(s);
  }

  const fountainBase = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.2, 0.7, 20), mat(0xe2e8f0, 0.65));
  fountainBase.position.set(-14, 0.35, 8);
  fountainBase.receiveShadow = true;
  scene.add(fountainBase);

  const fountainWater = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, 0.5, 20), mat(0x38bdf8, 0.25));
  fountainWater.position.set(-14, 0.52, 8);
  scene.add(fountainWater);

  const treeCoords = [
    [-20, 12, 1.1], [-18, -10, 0.95], [18, 11, 1.15], [20, -10, 1.0],
    [-52, 10, 1.2], [52, -10, 1.1], [-16, 42, 1.05], [16, -42, 1.25]
  ];
  for (const [tx, tz, sc] of treeCoords) {
    scene.add(buildClayTree(tx, tz, sc, isWinter, isAutumn));
  }
  const lampCoords = [[-12, 7], [12, 7], [-12, -7], [12, -7], [-32, 7], [32, -7]];
  for (const [lx, lz] of lampCoords) {
    scene.add(buildStreetLamp(lx, lz, isNight));
  }

  const colliders = [];
  const padMeshes = [];
  const walkableFloors = [ground];
  const buildingCutaways = [];

  for (const loc of WORLD_LOCATIONS) {
    const built = buildBuildingWithCutaway(loc, isNight, currentState, colliders, walkableFloors);
    scene.add(built.root);
    if (built.cutawayGroup) {
      buildingCutaways.push({ loc, cutawayGroup: built.cutawayGroup });
    }

    const pad = new THREE.Mesh(
      new THREE.RingGeometry(1.5, 2.35, 28),
      new THREE.MeshBasicMaterial({
        color: loc.roofColor,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.78
      })
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(loc.padX, 0.1, loc.padZ);
    pad.userData = { location: loc };
    scene.add(pad);
    padMeshes.push(pad);
  }

  const targetRing = new THREE.Mesh(
    new THREE.RingGeometry(0.65, 1.05, 24),
    new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide, transparent: true, opacity: 0.85 })
  );
  targetRing.rotation.x = -Math.PI / 2;
  targetRing.visible = false;
  scene.add(targetRing);

  const char = buildClayCharacter(currentState?.archetypeId);
  char.root.position.set(-14, 0, 14);
  scene.add(char.root);
  controls.target.set(char.root.position.x, 1.6, char.root.position.z);

  let clickTarget = null;
  let pendingArrivalLocation = null;
  let activeNearLocationId = null;
  const keysPressed = new Set();

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = null;

  function isBlocked(x, z) {
    if (x < -74 || x > 74 || z < -74 || z > 74) return true;
    for (const c of colliders) {
      if (x >= c.minX && x <= c.maxX && z >= c.minZ && z <= c.maxZ) return true;
    }
    return false;
  }

  function onPointerDown(e) {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  }

  function onPointerUp(e) {
    if (!pointerDownPos) return;
    const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
    pointerDownPos = null;
    if (dist > 7) return;

    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const padHits = raycaster.intersectObjects(padMeshes, false);
    if (padHits.length > 0) {
      const loc = padHits[0].object.userData.location;
      clickTarget = new THREE.Vector3(loc.padX, 0, loc.padZ);
      pendingArrivalLocation = loc;
      targetRing.position.set(loc.padX, 0.12, loc.padZ);
      targetRing.visible = true;
      return;
    }

    const hits = raycaster.intersectObjects(walkableFloors, false);
    if (hits.length > 0) {
      const pt = hits[0].point;
      clickTarget = new THREE.Vector3(
        Math.max(-72, Math.min(72, pt.x)),
        0,
        Math.max(-72, Math.min(72, pt.z))
      );
      pendingArrivalLocation = null;
      targetRing.position.set(clickTarget.x, 0.12, clickTarget.z);
      targetRing.visible = true;
    }
  }

  function onKeyDown(e) {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;
    const k = e.key.toLowerCase();
    if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
      keysPressed.add(k);
      clickTarget = null;
      pendingArrivalLocation = null;
      targetRing.visible = false;
    } else if (k === ' ') {
      controls.target.set(char.root.position.x, 1.6, char.root.position.z);
    }
  }

  function onKeyUp(e) {
    keysPressed.delete(e.key.toLowerCase());
  }

  function onResize() {
    if (!containerEl.isConnected) return;
    const w = Math.max(320, containerEl.clientWidth || 960);
    const h = Math.max(360, containerEl.clientHeight || 560);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('resize', onResize);

  let rafId = 0;
  let lastTime = performance.now();
  let walkCycle = 0;

  function animate(now) {
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const moveVec = new THREE.Vector3();
    let isMoving = false;

    if (keysPressed.size > 0) {
      const forward = new THREE.Vector3();
      camera.getWorldDirection(forward);
      forward.y = 0;
      forward.normalize();
      const right = new THREE.Vector3().crossVectors(forward, new THREE.Vector3(0, 1, 0)).normalize();

      if (keysPressed.has('w') || keysPressed.has('arrowup')) moveVec.add(forward);
      if (keysPressed.has('s') || keysPressed.has('arrowdown')) moveVec.sub(forward);
      if (keysPressed.has('d') || keysPressed.has('arrowright')) moveVec.add(right);
      if (keysPressed.has('a') || keysPressed.has('arrowleft')) moveVec.sub(right);
      if (moveVec.lengthSq() > 0.001) {
        moveVec.normalize();
        isMoving = true;
      }
    } else if (clickTarget) {
      const toTarget = new THREE.Vector3().subVectors(clickTarget, char.root.position);
      toTarget.y = 0;
      if (toTarget.length() > 0.45) {
        moveVec.copy(toTarget.normalize());
        isMoving = true;
      } else {
        clickTarget = null;
        targetRing.visible = false;
        if (pendingArrivalLocation && typeof callbacks.onArriveLocation === 'function') {
          const arrived = pendingArrivalLocation;
          pendingArrivalLocation = null;
          callbacks.onArriveLocation(arrived);
        }
      }
    }

    if (isMoving) {
      const speed = 11.5 * dt;
      const nx = char.root.position.x + moveVec.x * speed;
      const nz = char.root.position.z + moveVec.z * speed;

      const prevX = char.root.position.x;
      const prevZ = char.root.position.z;
      if (!isBlocked(nx, char.root.position.z)) char.root.position.x = nx;
      if (!isBlocked(char.root.position.x, nz)) char.root.position.z = nz;

      const dx = char.root.position.x - prevX;
      const dz = char.root.position.z - prevZ;
      camera.position.x += dx;
      camera.position.z += dz;
      controls.target.x += dx;
      controls.target.z += dz;

      const targetAngle = Math.atan2(moveVec.x, moveVec.z);
      let diff = targetAngle - char.root.rotation.y;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;
      char.root.rotation.y += diff * Math.min(1, 12 * dt);

      walkCycle += dt * 11;
      const swing = Math.sin(walkCycle) * 0.55;
      char.leftLeg.rotation.x = swing;
      char.rightLeg.rotation.x = -swing;
      char.leftArm.rotation.x = -swing * 0.8;
      char.rightArm.rotation.x = swing * 0.8;
      char.bodyRig.position.y = Math.abs(Math.cos(walkCycle)) * 0.08;
    } else {
      char.leftLeg.rotation.x *= 0.82;
      char.rightLeg.rotation.x *= 0.82;
      char.leftArm.rotation.x *= 0.82;
      char.rightArm.rotation.x *= 0.82;
      char.bodyRig.position.y = Math.sin(now * 0.0025) * 0.03;
    }

    // Sims-Cutaway: Wenn Spielfigur im Gebäude ist, Dach & obere Wände ausblenden!
    let insideLoc = null;
    for (const bc of buildingCutaways) {
      const l = bc.loc;
      const inside =
        char.root.position.x >= l.x - l.w / 2 &&
        char.root.position.x <= l.x + l.w / 2 &&
        char.root.position.z >= l.z - l.d / 2 &&
        char.root.position.z <= l.z + l.d / 2;
      bc.cutawayGroup.visible = !inside;
      if (inside) insideLoc = l;
    }

    char.plumbob.rotation.y += dt * 1.8;
    char.plumbob.position.y = 3.15 + Math.sin(now * 0.004) * 0.09;
    if (targetRing.visible) {
      const pulse = 1 + Math.sin(now * 0.008) * 0.14;
      targetRing.scale.set(pulse, pulse, 1);
    }

    // Nähe zu Gebäude-Eingang oder Aufenthalt im Gebäude melden
    let nearest = insideLoc;
    if (!nearest) {
      let nearestDist = 4.2;
      for (const loc of WORLD_LOCATIONS) {
        const dist = Math.hypot(char.root.position.x - loc.padX, char.root.position.z - loc.padZ);
        if (dist < nearestDist) {
          nearestDist = dist;
          nearest = loc;
        }
      }
    }
    const nextId = nearest ? nearest.id : null;
    if (nextId !== activeNearLocationId) {
      activeNearLocationId = nextId;
      if (typeof callbacks.onNearLocationChange === 'function') {
        callbacks.onNearLocationChange(nearest);
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }

  rafId = requestAnimationFrame(animate);

  return {
    focusLocation(locId) {
      const loc = WORLD_LOCATIONS.find((l) => l.id === locId);
      if (!loc) return;
      // Bei begehbaren Gebäuden direkt ins Zimmer/Gebäude laufen!
      const destX = loc.hasInterior ? loc.x : loc.padX;
      const destZ = loc.hasInterior ? loc.z : loc.padZ;
      clickTarget = new THREE.Vector3(destX, 0, destZ);
      pendingArrivalLocation = loc;
      targetRing.position.set(destX, 0.12, destZ);
      targetRing.visible = true;
    },
    centerOnPlayer() {
      controls.target.set(char.root.position.x, 1.6, char.root.position.z);
    },
    updateState(nextState) {
      currentState = nextState;
    },
    destroy() {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('resize', onResize);
      controls.dispose();
      renderer.dispose();
    }
  };
}
