// GründerWerk 3D-Welt (Phase 1–4 + Realismus-Upgrade & KI-.glb-Modell-Loader)
// Offener 3D-Kiez, begehbare Sims-Cutaway-Innenräume, prozedurale Texturen & interaktive 3D-Objekte
import * as THREE from '../vendor/three/three.module.js';
import { OrbitControls } from '../vendor/three/OrbitControls.js';
import { GLTFLoader } from '../vendor/three/GLTFLoader.js';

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
    roofColor: 0xc2410c,
    floorType: 'wood',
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
    wallColor: 0xe2e8f0,
    roofColor: 0x3730a3,
    floorType: 'tile',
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
    roofColor: 0x7c2d12,
    floorType: 'wood',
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
    wallColor: 0xcbd5e1,
    roofColor: 0x1e1b4b,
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
    roofColor: 0x047857,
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

// Optionaler Loader für KI-generierte .glb / .gltf 3D-Modelle (z. B. aus public/assets/models/*.glb)
const gltfLoader = new GLTFLoader();
export function loadCustom3DModel(url, { scale = 1, position = [0, 0, 0], rotationY = 0 } = {}) {
  return new Promise((resolve, reject) => {
    gltfLoader.load(
      url,
      (gltf) => {
        const model = gltf.scene;
        model.scale.setScalar(scale);
        model.position.set(position[0], position[1], position[2]);
        model.rotation.y = rotationY;
        model.traverse((child) => {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });
        resolve(model);
      },
      undefined,
      reject
    );
  });
}

// ==================== PROZEDURALE REALISMUS-TEXTUREN ====================
function makeCanvasTex(size, drawFn, repeatX = 1, repeatY = 1) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  drawFn(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  return tex;
}

function createProceduralTextures(isWinter, isAutumn) {
  const grass = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = isWinter ? '#dbeafe' : isAutumn ? '#84cc16' : '#4ade80';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 1600; i++) {
      const x = (i * 73) % s;
      const y = (i * 137) % s;
      ctx.fillStyle = isWinter
        ? i % 2 === 0 ? '#f1f5f9' : '#cbd5e1'
        : isAutumn
          ? i % 3 === 0 ? '#d97706' : '#65a30d'
          : i % 2 === 0 ? '#22c55e' : '#86efac';
      ctx.fillRect(x, y, 3, 5);
    }
  }, 18, 18);

  const asphalt = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#334155';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 2200; i++) {
      const x = (i * 97) % s;
      const y = (i * 53) % s;
      ctx.fillStyle = i % 2 === 0 ? '#475569' : '#1e293b';
      ctx.fillRect(x, y, 2, 2);
    }
  }, 14, 2);

  const wood = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#d9a066';
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 32) {
      ctx.fillStyle = y % 64 === 0 ? '#c88a4e' : '#e0ad76';
      ctx.fillRect(0, y, s, 30);
      ctx.fillStyle = '#8b5a2b';
      ctx.fillRect(0, y + 30, s, 2);
      for (let g = 0; g < 16; g++) {
        ctx.fillStyle = 'rgba(120,53,15,0.12)';
        ctx.fillRect((g * 37) % s, y + ((g * 7) % 24), 48, 2);
      }
    }
  }, 3, 3);

  const tile = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#f1f5f9';
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 64) {
      for (let x = 0; x < s; x += 64) {
        ctx.fillStyle = (x + y) % 128 === 0 ? '#e2e8f0' : '#f8fafc';
        ctx.fillRect(x + 2, y + 2, 60, 60);
      }
    }
  }, 4, 4);

  const brick = makeCanvasTex(256, (ctx, s) => {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 16) {
      ctx.fillStyle = 'rgba(15,23,42,0.06)';
      ctx.fillRect(0, y, s, 2);
      const offset = (y / 16) % 2 === 0 ? 0 : 16;
      for (let x = offset; x < s; x += 32) {
        ctx.fillRect(x, y, 2, 16);
      }
    }
  }, 3, 2);

  const screen = makeCanvasTex(128, (ctx, s) => {
    const grad = ctx.createLinearGradient(0, 0, s, s);
    grad.addColorStop(0, '#1e1b4b');
    grad.addColorStop(1, '#0284c7');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.fillRect(10, 14, 52, 8);
    ctx.fillStyle = '#34d399';
    ctx.fillRect(10, 32, 34, 42);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(52, 32, 64, 18);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(52, 58, 64, 46);
  }, 1, 1);

  return { grass, asphalt, wood, tile, brick, screen };
}

function mat(color, roughness = 0.7, metalness = 0.06, map = null) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, map });
}

function addBox(parent, w, h, d, color, x, y, z, cast = true, map = null) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color, 0.7, 0.05, map));
  m.position.set(x, y, z);
  m.castShadow = cast;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}

function buildClayTree(x, z, scale = 1, isWinter = false, isAutumn = false) {
  const group = new THREE.Group();
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * scale, 0.45 * scale, 2.3 * scale, 12), mat(0x6b3b1f, 0.88));
  trunk.position.y = 1.15 * scale;
  trunk.castShadow = true;
  group.add(trunk);

  const c1 = isWinter ? 0xe2e8f0 : isAutumn ? 0xd97706 : 0x16a34a;
  const c2 = isWinter ? 0xf8fafc : isAutumn ? 0xf59e0b : 0x22c55e;
  const c3 = isWinter ? 0xcbd5e1 : isAutumn ? 0xb45309 : 0x15803d;

  for (const [ox, oy, oz, r, col] of [
    [0, 3.0, 0, 1.55, c1],
    [0.75, 3.65, 0.35, 1.15, c2],
    [-0.65, 3.35, -0.35, 1.1, c3]
  ]) {
    const cr = new THREE.Mesh(new THREE.SphereGeometry(r * scale, 16, 12), mat(col, 0.8));
    cr.position.set(ox * scale, oy * scale, oz * scale);
    cr.castShadow = true;
    cr.receiveShadow = true;
    group.add(cr);
  }
  group.position.set(x, 0, z);
  return group;
}

function buildParkBench(x, z, rotY = 0, woodTex) {
  const g = new THREE.Group();
  addBox(g, 2.6, 0.14, 0.75, 0xb45309, 0, 0.55, 0, true, woodTex);
  addBox(g, 2.6, 0.65, 0.12, 0xb45309, 0, 0.95, -0.34, true, woodTex);
  addBox(g, 0.18, 0.55, 0.7, 0x334155, -1.05, 0.28, 0);
  addBox(g, 0.18, 0.55, 0.7, 0x334155, 1.05, 0.28, 0);
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  return g;
}

function buildFlowerPlanter(x, z) {
  const g = new THREE.Group();
  addBox(g, 1.3, 0.65, 1.3, 0xcbd5e1, 0, 0.32, 0);
  addBox(g, 1.1, 0.15, 1.1, 0x78350f, 0, 0.62, 0, false);
  const bush = new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), mat(0x16a34a, 0.85));
  bush.position.y = 0.95;
  bush.castShadow = true;
  g.add(bush);
  for (const [fx, fy, fz, col] of [
    [-0.25, 1.25, 0.25, 0xf43f5e],
    [0.22, 1.3, -0.15, 0xfacc15],
    [0.15, 1.18, 0.3, 0xec4899]
  ]) {
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), mat(col, 0.5));
    fl.position.set(fx, fy, fz);
    g.add(fl);
  }
  g.position.set(x, 0, z);
  return g;
}

function buildStreetLamp(x, z, isNight) {
  const group = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, 4.6, 10), mat(0x1e293b, 0.45, 0.5));
  pole.position.y = 2.3;
  pole.castShadow = true;
  group.add(pole);

  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 0.12), mat(0x1e293b, 0.45, 0.5));
  arm.position.set(0.35, 4.5, 0);
  group.add(arm);

  const bulbMat = new THREE.MeshStandardMaterial({
    color: isNight ? 0xfef08a : 0xe2e8f0,
    emissive: isNight ? 0xfbbf24 : 0x000000,
    emissiveIntensity: isNight ? 1.6 : 0,
    roughness: 0.25
  });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.32, 12, 10), bulbMat);
  bulb.position.set(0.7, 4.35, 0);
  group.add(bulb);

  if (isNight) {
    const pt = new THREE.PointLight(0xfde68a, 5.2, 18, 1.7);
    pt.position.set(0.7, 4.0, 0);
    group.add(pt);
  }
  group.position.set(x, 0, z);
  return group;
}

function buildClayCharacter(archetypeId) {
  const root = new THREE.Group();
  const jacketColor = ARCHETYPE_JACKET_COLORS[archetypeId] || 0x4f46e5;

  const shadowDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.78, 22),
    new THREE.MeshBasicMaterial({ color: 0x0f172a, transparent: true, opacity: 0.24 })
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.03;
  root.add(shadowDisc);

  const bodyRig = new THREE.Group();
  root.add(bodyRig);

  const legGeo = new THREE.CapsuleGeometry(0.17, 0.54, 8, 12);
  const pantsMat = mat(0x1e293b, 0.78);
  const leftLeg = new THREE.Mesh(legGeo, pantsMat);
  leftLeg.position.set(-0.22, 0.52, 0);
  leftLeg.castShadow = true;
  bodyRig.add(leftLeg);

  const rightLeg = new THREE.Mesh(legGeo, pantsMat);
  rightLeg.position.set(0.22, 0.52, 0);
  rightLeg.castShadow = true;
  bodyRig.add(rightLeg);

  // Schuhe
  addBox(bodyRig, 0.24, 0.14, 0.36, 0xf8fafc, -0.22, 0.08, 0.06);
  addBox(bodyRig, 0.24, 0.14, 0.36, 0xf8fafc, 0.22, 0.08, 0.06);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.72, 10, 16), mat(jacketColor, 0.62));
  torso.position.y = 1.4;
  torso.castShadow = true;
  bodyRig.add(torso);

  const armGeo = new THREE.CapsuleGeometry(0.13, 0.52, 8, 12);
  const armMat = mat(jacketColor, 0.62);
  const leftArm = new THREE.Mesh(armGeo, armMat);
  leftArm.position.set(-0.56, 1.42, 0);
  leftArm.castShadow = true;
  bodyRig.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, armMat);
  rightArm.position.set(0.56, 1.42, 0);
  rightArm.castShadow = true;
  bodyRig.add(rightArm);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.44, 20, 18), mat(0xf5ccb0, 0.6));
  head.position.y = 2.26;
  head.castShadow = true;
  bodyRig.add(head);

  const hair = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.56),
    mat(0x3b2314, 0.8)
  );
  hair.position.set(0, 2.33, -0.03);
  hair.rotation.x = -0.18;
  hair.castShadow = true;
  bodyRig.add(hair);

  const eyeGeo = new THREE.SphereGeometry(0.055, 10, 10);
  const eyeMat = mat(0x0f172a, 0.25);
  const eyeL = new THREE.Mesh(eyeGeo, eyeMat);
  eyeL.position.set(-0.15, 2.25, 0.39);
  const eyeR = new THREE.Mesh(eyeGeo, eyeMat);
  eyeR.position.set(0.15, 2.25, 0.39);
  bodyRig.add(eyeL, eyeR);

  const plumbob = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22, 0),
    new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x16a34a,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.2
    })
  );
  plumbob.scale.set(0.8, 1.35, 0.8);
  plumbob.position.y = 3.18;
  root.add(plumbob);

  return { root, bodyRig, leftLeg, rightLeg, leftArm, rightArm, plumbob };
}

function registerInteractive(list, meshGroup, meta) {
  meshGroup.traverse((child) => {
    if (child.isMesh) {
      child.userData.interactive = meta;
      list.push(child);
    }
  });
}

function buildInteriorFurniture(loc, interiorGroup, state, colliders, interactives, textures) {
  const pushFurnBox = (xOff, zOff, w, d) => {
    colliders.push({
      minX: loc.x + xOff - w / 2 - 0.45,
      maxX: loc.x + xOff + w / 2 + 0.45,
      minZ: loc.z + zOff - d / 2 - 0.45,
      maxZ: loc.z + zOff + d / 2 + 0.45
    });
  };

  if (loc.id === 'elternhaus') {
    // Gemütlicher Teppich
    addBox(interiorGroup, 6.4, 0.06, 5.0, 0x818cf8, -3.2, 0.14, 2.2, false);
    addBox(interiorGroup, 6.6, 0.04, 5.2, 0xe0e7ff, -3.2, 0.12, 2.2, false);

    // Bett mit Kissen & Nachttischlampe (interaktiv!)
    const bedGroup = new THREE.Group();
    addBox(bedGroup, 2.6, 0.55, 4.3, 0x78350f, -5.6, 0.38, 3.8, true, textures.wood);
    addBox(bedGroup, 2.3, 0.3, 3.9, 0xf8fafc, -5.6, 0.72, 3.8);
    addBox(bedGroup, 2.3, 0.22, 2.3, 0x6366f1, -5.6, 0.85, 3.0);
    addBox(bedGroup, 1.4, 0.22, 0.65, 0xffffff, -5.6, 0.92, 5.1);
    interiorGroup.add(bedGroup);
    pushFurnBox(-5.6, 3.8, 2.6, 4.3);
    registerInteractive(interactives, bedGroup, {
      id: 'bed',
      label: '🛏️ Bett: Ausruhen & Lebens-Zentrale',
      walkX: loc.x - 3.6,
      walkZ: loc.z + 3.4,
      actionType: 'open-view',
      targetView: 'life-hub'
    });

    // Schreibtisch + leuchtender Laptop + Stuhl (interaktiv -> Online-Hustle / Lernen!)
    const deskGroup = new THREE.Group();
    addBox(deskGroup, 3.3, 0.16, 1.55, 0xd97706, 3.8, 1.05, 4.8, true, textures.wood);
    addBox(deskGroup, 0.18, 1.0, 1.35, 0x334155, 2.3, 0.55, 4.8);
    addBox(deskGroup, 0.18, 1.0, 1.35, 0x334155, 5.3, 0.55, 4.8);
    addBox(deskGroup, 0.95, 0.07, 0.68, 0x1e293b, 3.8, 1.17, 4.8);
    addBox(deskGroup, 0.95, 0.64, 0.06, 0xffffff, 3.8, 1.5, 5.12, true, textures.screen);
    addBox(deskGroup, 0.9, 0.5, 0.9, 0x4f46e5, 3.8, 0.55, 3.4);
    addBox(deskGroup, 0.9, 0.8, 0.14, 0x4f46e5, 3.8, 0.95, 3.0);

    // GearShop-Upgrades sichtbar auf/neben dem Schreibtisch!
    const gear = state?.smartphone?.gearOwned || [];
    if (gear.includes('coding-rig')) {
      addBox(deskGroup, 1.35, 0.78, 0.08, 0xffffff, 4.9, 1.56, 5.2, true, textures.screen);
    }
    if (gear.includes('ringlight-mic')) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 10, 18), mat(0xfef08a, 0.2));
      ring.position.set(2.6, 1.85, 5.0);
      deskGroup.add(ring);
    }
    if (gear.includes('maker-3d-printer')) {
      addBox(deskGroup, 0.9, 0.95, 0.9, 0x10b981, 6.2, 1.0, 4.6);
    }
    interiorGroup.add(deskGroup);
    pushFurnBox(3.8, 4.5, 3.3, 2.2);
    registerInteractive(interactives, deskGroup, {
      id: 'desk',
      label: '💻 Schreibtisch: Online-Hustle & Handy-Apps öffnen',
      walkX: loc.x + 3.8,
      walkZ: loc.z + 2.3,
      actionType: 'open-phone-app',
      phoneApp: 'hustle'
    });

    if (gear.includes('ergonomic-chair-bike')) {
      addBox(interiorGroup, 1.1, 0.85, 1.4, 0xef4444, 5.8, 0.5, -1.5);
      pushFurnBox(5.8, -1.5, 1.1, 1.4);
    }

    // Bücherregal mit bunten Büchern
    addBox(interiorGroup, 2.6, 2.6, 0.7, 0x92400e, -1.2, 1.4, 6.1, true, textures.wood);
    for (let b = 0; b < 5; b++) {
      addBox(interiorGroup, 0.25, 0.52, 0.4, [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6][b], -2.0 + b * 0.4, 1.9, 6.0);
    }
    pushFurnBox(-1.2, 6.1, 2.6, 0.8);

    // Esstisch / Eltern-Treffpunkt (interaktiv!)
    const diningGroup = new THREE.Group();
    addBox(diningGroup, 3.4, 0.16, 1.6, 0xb45309, -1.8, 1.0, -2.5, true, textures.wood);
    addBox(diningGroup, 0.2, 0.95, 0.2, 0x78350f, -3.2, 0.5, -3.1);
    addBox(diningGroup, 0.2, 0.95, 0.2, 0x78350f, -0.4, 0.5, -3.1);
    addBox(diningGroup, 0.2, 0.95, 0.2, 0x78350f, -3.2, 0.5, -1.9);
    addBox(diningGroup, 0.2, 0.95, 0.2, 0x78350f, -0.4, 0.5, -1.9);
    interiorGroup.add(diningGroup);
    pushFurnBox(-1.8, -2.5, 3.4, 1.6);
    registerInteractive(interactives, diningGroup, {
      id: 'parents-table',
      label: '🏡 Esstisch: Mit Eltern chatten / Aufgaben',
      walkX: loc.x - 1.8,
      walkZ: loc.z - 0.8,
      actionType: 'open-phone-chat',
      contactId: 'parents'
    });
  } else if (loc.id === 'schule') {
    // Grüne Schultafel & Lehrerpult (interaktiv -> Schule & Noten!)
    const boardGroup = new THREE.Group();
    addBox(boardGroup, 8.0, 2.5, 0.25, 0x78350f, 0, 2.5, -6.7, true, textures.wood);
    addBox(boardGroup, 7.6, 2.1, 0.28, 0x15803d, 0, 2.5, -6.66);
    addBox(boardGroup, 3.4, 1.0, 1.35, 0xb45309, 0, 0.6, -4.5, true, textures.wood);
    addBox(boardGroup, 0.9, 0.08, 0.65, 0xfef08a, -0.6, 1.15, -4.5);
    interiorGroup.add(boardGroup);
    pushFurnBox(0, -4.5, 3.4, 1.4);
    registerInteractive(interactives, boardGroup, {
      id: 'chalkboard',
      label: '📚 Schultafel & Pult: Lernen & Prüfungen',
      walkX: loc.x,
      walkZ: loc.z - 2.4,
      actionType: 'open-view',
      targetView: 'school'
    });

    // 4 Schulbänke mit Heften
    for (const sx of [-5.4, 5.4]) {
      for (const sz of [-1.0, 2.3]) {
        addBox(interiorGroup, 2.9, 0.14, 1.2, 0xd97706, sx, 0.95, sz, true, textures.wood);
        addBox(interiorGroup, 0.16, 0.9, 1.0, 0x334155, sx - 1.2, 0.48, sz);
        addBox(interiorGroup, 0.16, 0.9, 1.0, 0x334155, sx + 1.2, 0.48, sz);
        addBox(interiorGroup, 0.7, 0.06, 0.5, 0xffffff, sx - 0.5, 1.05, sz);
        addBox(interiorGroup, 0.8, 0.55, 0.8, 0x4f46e5, sx - 0.7, 0.35, sz + 1.15);
        addBox(interiorGroup, 0.8, 0.55, 0.8, 0x4f46e5, sx + 0.7, 0.35, sz + 1.15);
        pushFurnBox(sx, sz + 0.4, 2.9, 2.0);
      }
    }
  } else if (loc.id === 'cafe') {
    // Kaffee-Theke + Espressomaschine + Kaffeetassen (interaktiv!)
    const counterGroup = new THREE.Group();
    addBox(counterGroup, 5.8, 1.2, 1.5, 0x78350f, -2.6, 0.7, -3.8, true, textures.wood);
    addBox(counterGroup, 6.0, 0.12, 1.65, 0xf8fafc, -2.6, 1.35, -3.8);
    addBox(counterGroup, 1.2, 0.75, 0.8, 0x94a3b8, -3.5, 1.75, -3.8);
    addBox(counterGroup, 1.6, 0.65, 0.9, 0xbae6fd, -1.2, 1.7, -3.8);
    interiorGroup.add(counterGroup);
    pushFurnBox(-2.6, -3.8, 5.8, 1.6);
    registerInteractive(interactives, counterGroup, {
      id: 'coffee-bar',
      label: '☕ Kaffee-Theke: Kundendialog & Freunde-Chat',
      walkX: loc.x - 2.6,
      walkZ: loc.z - 1.8,
      actionType: 'open-location',
      locId: 'cafe'
    });

    // Café-Tische mit Tassen
    for (const [tx, tz] of [[3.8, -1.8], [-3.8, 1.6]]) {
      const tbl = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.14, 16), mat(0xfef3c7, 0.5, 0.05, textures.wood));
      tbl.position.set(tx, 0.98, tz);
      interiorGroup.add(tbl);
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.92, 10), mat(0x334155, 0.5, 0.3));
      leg.position.set(tx, 0.46, tz);
      interiorGroup.add(leg);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.1, 0.18, 10), mat(0xffffff));
      cup.position.set(tx + 0.25, 1.14, tz + 0.15);
      interiorGroup.add(cup);
      pushFurnBox(tx, tz, 2.2, 2.2);
    }
  }
}

function buildBuildingWithCutaway(loc, isNight, state, colliders, walkableFloors, interactives, textures) {
  const root = new THREE.Group();
  root.position.set(loc.x, 0, loc.z);
  const facingDir = loc.z > 0 ? -1 : 1;

  if (!loc.hasInterior) {
    addBox(root, loc.w + 1.0, 0.5, loc.d + 1.0, 0xcbd5e1, 0, 0.25, 0, false);
    const bodyGroup = new THREE.Group();
    addBox(bodyGroup, loc.w, loc.h, loc.d, loc.wallColor, 0, loc.h / 2 + 0.5, 0, true, textures.brick);

    if (loc.h < 13) {
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(loc.w, loc.d) * 0.76, 3.6, 4), mat(loc.roofColor, 0.72));
      roof.position.y = loc.h + 2.2;
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      bodyGroup.add(roof);
      addBox(bodyGroup, 1.1, 2.2, 1.1, 0x64748b, -loc.w * 0.24, loc.h + 2.6, 0);
    } else {
      addBox(bodyGroup, loc.w + 0.6, 1.2, loc.d + 0.6, loc.roofColor, 0, loc.h + 1.0, 0, true);
      addBox(bodyGroup, loc.w * 0.5, 0.8, loc.d * 0.5, 0x38bdf8, 0, loc.h + 1.9, 0, true);
    }

    const winMat = new THREE.MeshStandardMaterial({
      color: isNight ? 0xfef08a : 0xbae6fd,
      emissive: isNight ? 0xfbbf24 : 0x38bdf8,
      emissiveIntensity: isNight ? 0.95 : 0.16,
      roughness: 0.15,
      metalness: 0.2
    });
    const cols = Math.max(2, Math.floor(loc.w / 5));
    const rows = loc.h > 13 ? 3 : loc.h > 8 ? 2 : 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const wx = (c - (cols - 1) / 2) * 3.8;
        const wy = 3.2 + r * 4.2;
        addBox(bodyGroup, 2.0, 2.2, 0.16, 0x475569, wx, wy, facingDir * (loc.d / 2 + 0.04), false);
        const win = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.85, 0.24), winMat);
        win.position.set(wx, wy, facingDir * (loc.d / 2 + 0.08));
        bodyGroup.add(win);
      }
    }
    addBox(bodyGroup, 2.2, 3.3, 0.3, 0x78350f, 0, 2.1, facingDir * (loc.d / 2 + 0.1), false, textures.wood);
    // Vordach
    addBox(bodyGroup, 3.8, 0.24, 1.6, loc.roofColor, 0, 4.0, facingDir * (loc.d / 2 + 0.8), true);
    root.add(bodyGroup);

    registerInteractive(interactives, bodyGroup, {
      id: `bldg-${loc.id}`,
      label: `${loc.emoji} ${loc.name} öffnen`,
      walkX: loc.padX,
      walkZ: loc.padZ,
      actionType: 'open-location',
      locId: loc.id
    });

    if (loc.forRentSign) {
      const signGroup = new THREE.Group();
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.2, 8), mat(0x334155));
      post.position.set(loc.w / 2 - 1.5, 1.1, facingDir * (loc.d / 2 + 2.2));
      signGroup.add(post);
      addBox(signGroup, 2.4, 1.2, 0.2, 0xf59e0b, loc.w / 2 - 1.5, 2.2, facingDir * (loc.d / 2 + 2.2), true);
      root.add(signGroup);
      registerInteractive(interactives, signGroup, {
        id: `rent-${loc.id}`,
        label: `🏷️ ${loc.id === 'hq' ? 'Büro/HQ mieten & verwalten' : 'Wohnung mieten / kaufen'}`,
        walkX: loc.padX,
        walkZ: loc.padZ,
        actionType: 'open-location',
        locId: loc.id
      });
    }

    colliders.push({
      minX: loc.x - loc.w / 2 - 1.1,
      maxX: loc.x + loc.w / 2 + 1.1,
      minZ: loc.z - loc.d / 2 - 1.1,
      maxZ: loc.z + loc.d / 2 + 1.1
    });

    return { root, cutawayGroup: null, lowWalls: null };
  }

  // Begehbares Gebäude mit Sims-Cutaway & Boden-Textur!
  const floorTex = loc.floorType === 'tile' ? textures.tile : textures.wood;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(loc.w, 0.18, loc.d), mat(0xffffff, 0.8, 0.05, floorTex));
  floor.position.y = 0.09;
  floor.receiveShadow = true;
  root.add(floor);
  walkableFloors.push(floor);

  const wallThick = 0.55;
  const doorWidth = 3.4;
  const halfSideW = (loc.w - doorWidth) / 2;

  const lowWalls = new THREE.Group();
  const lowH = 1.15;
  addBox(lowWalls, loc.w, lowH, wallThick, loc.wallColor, 0, lowH / 2, -facingDir * (loc.d / 2 - wallThick / 2), true, textures.brick);
  addBox(lowWalls, wallThick, lowH, loc.d, loc.wallColor, -loc.w / 2 + wallThick / 2, lowH / 2, 0, true, textures.brick);
  addBox(lowWalls, wallThick, lowH, loc.d, loc.wallColor, loc.w / 2 - wallThick / 2, lowH / 2, 0, true, textures.brick);
  addBox(lowWalls, halfSideW, lowH, wallThick, loc.wallColor, -loc.w / 2 + halfSideW / 2, lowH / 2, facingDir * (loc.d / 2 - wallThick / 2), true, textures.brick);
  addBox(lowWalls, halfSideW, lowH, wallThick, loc.wallColor, loc.w / 2 - halfSideW / 2, lowH / 2, facingDir * (loc.d / 2 - wallThick / 2), true, textures.brick);
  root.add(lowWalls);

  const backZ = loc.z - facingDir * (loc.d / 2 - wallThick / 2);
  const frontZ = loc.z + facingDir * (loc.d / 2 - wallThick / 2);
  colliders.push(
    { minX: loc.x - loc.w / 2 - 0.4, maxX: loc.x + loc.w / 2 + 0.4, minZ: backZ - 0.6, maxZ: backZ + 0.6 },
    { minX: loc.x - loc.w / 2 - 0.6, maxX: loc.x - loc.w / 2 + 0.6, minZ: loc.z - loc.d / 2, maxZ: loc.z + loc.d / 2 },
    { minX: loc.x + loc.w / 2 - 0.6, maxX: loc.x + loc.w / 2 + 0.6, minZ: loc.z - loc.d / 2, maxZ: loc.z + loc.d / 2 },
    { minX: loc.x - loc.w / 2 - 0.4, maxX: loc.x - doorWidth / 2, minZ: frontZ - 0.6, maxZ: frontZ + 0.6 },
    { minX: loc.x + doorWidth / 2, maxX: loc.x + loc.w / 2 + 0.4, minZ: frontZ - 0.6, maxZ: frontZ + 0.6 }
  );

  const interiorGroup = new THREE.Group();
  buildInteriorFurniture(loc, interiorGroup, state, colliders, interactives, textures);
  const intLight = new THREE.PointLight(0xfffbeb, 2.2, 24, 1.3);
  intLight.position.set(0, 4.4, 0);
  interiorGroup.add(intLight);
  root.add(interiorGroup);

  // Obere Wände + Fenster + Dach (blenden aus, sobald Figur drinnen steht!)
  const cutawayGroup = new THREE.Group();
  const upH = loc.h - lowH;
  const upY = lowH + upH / 2;
  addBox(cutawayGroup, loc.w, upH, wallThick, loc.wallColor, 0, upY, -facingDir * (loc.d / 2 - wallThick / 2), true, textures.brick);
  addBox(cutawayGroup, wallThick, upH, loc.d, loc.wallColor, -loc.w / 2 + wallThick / 2, upY, 0, true, textures.brick);
  addBox(cutawayGroup, wallThick, upH, loc.d, loc.wallColor, loc.w / 2 - wallThick / 2, upY, 0, true, textures.brick);
  addBox(cutawayGroup, halfSideW, upH, wallThick, loc.wallColor, -loc.w / 2 + halfSideW / 2, upY, facingDir * (loc.d / 2 - wallThick / 2), true, textures.brick);
  addBox(cutawayGroup, halfSideW, upH, wallThick, loc.wallColor, loc.w / 2 - halfSideW / 2, upY, facingDir * (loc.d / 2 - wallThick / 2), true, textures.brick);
  addBox(cutawayGroup, doorWidth, upH - 2.4, wallThick, loc.wallColor, 0, lowH + 2.4 + (upH - 2.4) / 2, facingDir * (loc.d / 2 - wallThick / 2), true, textures.brick);

  // Außen-Vordach + Fenster
  addBox(cutawayGroup, 4.2, 0.24, 1.5, loc.roofColor, 0, 3.8, facingDir * (loc.d / 2 + 0.75), true);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(loc.w, loc.d) * 0.76, 3.5, 4), mat(loc.roofColor, 0.75));
  roof.position.y = loc.h + 1.65;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  cutawayGroup.add(roof);
  addBox(cutawayGroup, 1.0, 2.0, 1.0, 0x64748b, -loc.w * 0.25, loc.h + 2.1, 0);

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

  const textures = createProceduralTextures(isWinter, isAutumn);

  const scene = new THREE.Scene();
  const skyColor = isNight ? 0x0f172a : isAutumn ? 0xfde68a : isWinter ? 0xe0f2fe : 0xcfe8ff;
  scene.background = new THREE.Color(skyColor);
  scene.fog = new THREE.FogExp2(skyColor, 0.0045);

  const width = Math.max(320, containerEl.clientWidth || 960);
  const height = Math.max(360, containerEl.clientHeight || 560);

  const camera = new THREE.PerspectiveCamera(45, width / height, 0.5, 360);
  camera.position.set(0, 32, 42);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = isNight ? 0.92 : 1.08;
  containerEl.innerHTML = '';
  containerEl.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.maxPolarAngle = Math.PI / 2 - 0.12;
  controls.minDistance = 9;
  controls.maxDistance = 95;

  const hemi = new THREE.HemisphereLight(
    isNight ? 0x6366f1 : 0xfffbeb,
    isNight ? 0x1e293b : 0x4ade80,
    isNight ? 0.65 : 1.0
  );
  scene.add(hemi);

  const sun = new THREE.DirectionalLight(isNight ? 0x93c5fd : 0xfff7ed, isNight ? 0.6 : 1.55);
  sun.position.set(44, 66, 36);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 175;
  const d = 72;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;
  sun.shadow.bias = -0.0005;
  scene.add(sun);

  // Texturierter Rasen + Straßen + Bordsteine
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(175, 175), mat(0xffffff, 0.95, 0.02, textures.grass));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const roadMat = mat(0xffffff, 0.85, 0.04, textures.asphalt);
  const mainRoadH = new THREE.Mesh(new THREE.BoxGeometry(156, 0.08, 12), roadMat);
  mainRoadH.position.y = 0.04;
  mainRoadH.receiveShadow = true;
  scene.add(mainRoadH);

  const mainRoadV = new THREE.Mesh(new THREE.BoxGeometry(12, 0.08, 156), roadMat);
  mainRoadV.position.y = 0.04;
  mainRoadV.receiveShadow = true;
  scene.add(mainRoadV);

  // Bordsteine entlang der Straßen
  for (const bz of [-6.3, 6.3]) {
    addBox(scene, 156, 0.16, 0.6, 0xcbd5e1, 0, 0.08, bz, false);
  }
  for (const bx of [-6.3, 6.3]) {
    addBox(scene, 0.6, 0.16, 156, 0xcbd5e1, bx, 0.08, 0, false);
  }

  // Zebrastreifen
  for (let i = -2; i <= 2; i++) {
    addBox(scene, 1.1, 0.1, 4.2, 0xf8fafc, i * 2.1, 0.05, 8.2, false);
  }

  // Park-Brunnen + Parkbänke + Blumenkübel
  const fountainBase = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 4.2, 0.7, 24), mat(0xe2e8f0, 0.65));
  fountainBase.position.set(-14, 0.35, 8);
  fountainBase.receiveShadow = true;
  scene.add(fountainBase);

  const fountainWater = new THREE.Mesh(new THREE.CylinderGeometry(3.3, 3.3, 0.52, 24), mat(0x38bdf8, 0.15, 0.3));
  fountainWater.position.set(-14, 0.52, 8);
  scene.add(fountainWater);

  scene.add(buildParkBench(-14, 14.5, 0, textures.wood));
  scene.add(buildParkBench(-19.5, 8, Math.PI / 2, textures.wood));
  scene.add(buildFlowerPlanter(-9, 10));
  scene.add(buildFlowerPlanter(-19, 12));
  scene.add(buildFlowerPlanter(10, -10));

  for (const [tx, tz, sc] of [
    [-21, 12, 1.1], [-18, -10, 0.95], [18, 11, 1.15], [20, -10, 1.0],
    [-52, 10, 1.2], [52, -10, 1.1], [-16, 42, 1.05], [16, -42, 1.25]
  ]) {
    scene.add(buildClayTree(tx, tz, sc, isWinter, isAutumn));
  }
  for (const [lx, lz] of [[-12, 7], [12, 7], [-12, -7], [12, -7], [-32, 7], [32, -7]]) {
    scene.add(buildStreetLamp(lx, lz, isNight));
  }

  const colliders = [];
  const padMeshes = [];
  const walkableFloors = [ground];
  const buildingCutaways = [];
  const interactives = [];

  for (const loc of WORLD_LOCATIONS) {
    const built = buildBuildingWithCutaway(loc, isNight, currentState, colliders, walkableFloors, interactives, textures);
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
        opacity: 0.8
      })
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(loc.padX, 0.11, loc.padZ);
    pad.userData = { location: loc };
    scene.add(pad);
    padMeshes.push(pad);
  }

  const targetRing = new THREE.Mesh(
    new THREE.RingGeometry(0.65, 1.05, 24),
    new THREE.MeshBasicMaterial({ color: 0x22c55e, side: THREE.DoubleSide, transparent: true, opacity: 0.88 })
  );
  targetRing.rotation.x = -Math.PI / 2;
  targetRing.visible = false;
  scene.add(targetRing);

  const char = buildClayCharacter(currentState?.archetypeId);
  char.root.position.set(-14, 0, 17);
  scene.add(char.root);
  controls.target.set(char.root.position.x, 1.6, char.root.position.z);

  let clickTarget = null;
  let pendingArrivalLocation = null;
  let pendingInteractiveAction = null;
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

  function onPointerMove(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const hits = raycaster.intersectObjects(interactives, false);
    if (hits.length > 0 && hits[0].object.visible) {
      const meta = hits[0].object.userData.interactive;
      renderer.domElement.style.cursor = 'pointer';
      if (typeof callbacks.onHoverInteractive === 'function') callbacks.onHoverInteractive(meta);
    } else {
      renderer.domElement.style.cursor = 'grab';
      if (typeof callbacks.onHoverInteractive === 'function') callbacks.onHoverInteractive(null);
    }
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

    // 1. Interaktives 3D-Objekt (Schreibtisch, Schultafel, Kaffeebar, Maklerschild...)
    const intHits = raycaster.intersectObjects(interactives, false);
    if (intHits.length > 0) {
      const meta = intHits[0].object.userData.interactive;
      clickTarget = new THREE.Vector3(meta.walkX, 0, meta.walkZ);
      pendingInteractiveAction = meta;
      pendingArrivalLocation = null;
      targetRing.material.color.setHex(0xf59e0b);
      targetRing.position.set(meta.walkX, 0.12, meta.walkZ);
      targetRing.visible = true;
      return;
    }

    // 2. Eingangs-Pad
    const padHits = raycaster.intersectObjects(padMeshes, false);
    if (padHits.length > 0) {
      const loc = padHits[0].object.userData.location;
      clickTarget = new THREE.Vector3(loc.padX, 0, loc.padZ);
      pendingArrivalLocation = loc;
      pendingInteractiveAction = null;
      targetRing.material.color.setHex(0x22c55e);
      targetRing.position.set(loc.padX, 0.12, loc.padZ);
      targetRing.visible = true;
      return;
    }

    // 3. Laufbarer Boden (Straße, Rasen oder Innenboden)
    const hits = raycaster.intersectObjects(walkableFloors, false);
    if (hits.length > 0) {
      const pt = hits[0].point;
      clickTarget = new THREE.Vector3(
        Math.max(-72, Math.min(72, pt.x)),
        0,
        Math.max(-72, Math.min(72, pt.z))
      );
      pendingArrivalLocation = null;
      pendingInteractiveAction = null;
      targetRing.material.color.setHex(0x22c55e);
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
      pendingInteractiveAction = null;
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

  renderer.domElement.addEventListener('pointermove', onPointerMove);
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
      if (toTarget.length() > 0.5) {
        moveVec.copy(toTarget.normalize());
        isMoving = true;
      } else {
        clickTarget = null;
        targetRing.visible = false;
        if (pendingInteractiveAction && typeof callbacks.onInteractObject === 'function') {
          const act = pendingInteractiveAction;
          pendingInteractiveAction = null;
          callbacks.onInteractObject(act);
        } else if (pendingArrivalLocation && typeof callbacks.onArriveLocation === 'function') {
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
    char.plumbob.position.y = 3.18 + Math.sin(now * 0.004) * 0.09;
    if (targetRing.visible) {
      const pulse = 1 + Math.sin(now * 0.008) * 0.14;
      targetRing.scale.set(pulse, pulse, 1);
    }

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
      const destX = loc.hasInterior ? loc.x : loc.padX;
      const destZ = loc.hasInterior ? loc.z : loc.padZ;
      clickTarget = new THREE.Vector3(destX, 0, destZ);
      pendingArrivalLocation = loc;
      pendingInteractiveAction = null;
      targetRing.material.color.setHex(0x22c55e);
      targetRing.position.set(destX, 0.12, destZ);
      targetRing.visible = true;
    },
    centerOnPlayer() {
      controls.target.set(char.root.position.x, 1.6, char.root.position.z);
    },
    addCustomGlbModel(url, opts) {
      return loadCustom3DModel(url, opts).then((m) => {
        scene.add(m);
        return m;
      });
    },
    updateState(nextState) {
      currentState = nextState;
    },
    destroy() {
      cancelAnimationFrame(rafId);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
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
