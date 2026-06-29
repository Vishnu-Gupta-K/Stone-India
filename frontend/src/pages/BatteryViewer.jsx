import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import './BatteryViewer.css';

/* ═══════════════════════════════════════════════════════════════════════════
   COMPONENT SPECIFICATION DATA
   ═══════════════════════════════════════════════════════════════════════════ */
const COMPONENT_DATA = {
  cells: {
    id: 'cells', title: 'NMC Cell Array', subtitle: 'Nickel Manganese Cobalt · 8×5 Module',
    icon: '⚡', color: '#10b981',
    description: 'High-energy NMC 811 cylindrical cells in an 8×5 (40-cell) representative module. Full production packs deploy 6S7P topology delivering industry-leading 280 Wh/kg with cell-level thermal monitoring.',
    specs: [
      { label: 'Cell Chemistry',   value: 'NMC 811 (LiNiMnCoO₂)' },
      { label: 'Cell Format',      value: '21700 Cylindrical' },
      { label: 'Pack Topology',    value: '6S7P (42 cells full)' },
      { label: 'Nominal Voltage',  value: '72 V' },
      { label: 'Capacity',         value: '100 Ah' },
      { label: 'Energy Density',   value: '280 Wh/kg' },
      { label: 'Cycle Life',       value: '3,000+ @ 80% DOD' },
      { label: 'Temp Range',       value: '−20 °C to 55 °C' },
    ],
    metrics: [
      { label: 'State of Charge',  value: '87',   unit: '%',  progress: 87, color: '#10b981' },
      { label: 'Cell Temperature', value: '32',   unit: '°C', progress: 42, color: '#f59e0b' },
      { label: 'Discharge Rate',   value: '0.48', unit: 'C',  progress: 48, color: '#3b82f6' },
    ],
  },
  thermal: {
    id: 'thermal', title: 'Thermal Management', subtitle: 'Liquid Cooling + Phase Change Material',
    icon: '🌡', color: '#0ea5e9',
    description: 'Precision serpentine liquid cooling channels with phase-change material (PCM) pads maintain all cells within ±2 °C of each other during peak discharge, preventing thermal runaway.',
    specs: [
      { label: 'Cooling Type',    value: 'Liquid + PCM hybrid' },
      { label: 'Coolant',         value: '50/50 Ethylene Glycol/H₂O' },
      { label: 'Flow Rate',       value: '8 L/min nominal' },
      { label: 'Operating Band',  value: '15 °C – 45 °C inlet' },
      { label: 'Max Dissipation', value: '2.4 kW at full load' },
      { label: 'Channels',        value: '8 microchannels/plate' },
      { label: 'PCM Layer',       value: 'Paraffin wax composite' },
      { label: 'Cell Uniformity', value: 'ΔT < 2 °C cell-to-cell' },
    ],
    metrics: [
      { label: 'Coolant Inlet',  value: '22',  unit: '°C',   progress: 28, color: '#0ea5e9' },
      { label: 'Thermal Load',   value: '1.2', unit: 'kW',   progress: 50, color: '#f59e0b' },
      { label: 'Flow Rate',      value: '7.8', unit: 'L/min', progress: 97, color: '#10b981' },
    ],
  },
  bms: {
    id: 'bms', title: 'Battery Management System', subtitle: '16-Layer Predictive BMS',
    icon: '◼', color: '#22c55e',
    description: 'Proprietary 16-layer predictive BMS running an ARM Cortex-M7 at 400 MHz. ML-based state estimation, real-time fault detection, active cell balancing, and cloud telemetry over 4G/BLE.',
    specs: [
      { label: 'Architecture',      value: '16-layer predictive AI' },
      { label: 'Processor',         value: 'ARM Cortex-M7 @ 400 MHz' },
      { label: 'Voltage Precision', value: '±1 mV per cell' },
      { label: 'Cell Balancing',    value: 'Active (200 mA)' },
      { label: 'Protection',        value: 'OVP / UVP / OTP / OCP / SCP' },
      { label: 'Communication',     value: 'CAN 2.0B / 4G / BLE' },
      { label: 'OTA Updates',       value: 'Firmware OTA via 4G' },
      { label: 'Certification',     value: 'AIS 038 Rev 3 / IEC 62133' },
    ],
    metrics: [
      { label: 'SOC Accuracy',  value: '99.2', unit: '%',     progress: 99, color: '#22c55e' },
      { label: 'Cells Balancing', value: '12', unit: ' cells', progress: 29, color: '#f59e0b' },
      { label: 'CPU Load',      value: '23',   unit: '%',     progress: 23, color: '#3b82f6' },
    ],
  },
  terminal_pos: {
    id: 'terminal_pos', title: 'Positive Terminal (+)', subtitle: 'Copper-Nickel IP67 Contact',
    icon: '+', color: '#b88e4c',
    description: 'High-current copper terminal with anti-corrosion nickel plating and gold-flash contact surface. Rated 300 A continuous with IP67 sealing against dust and full water immersion.',
    specs: [
      { label: 'Material',        value: 'C11000 Copper (99.9%)' },
      { label: 'Surface Plating', value: 'Nickel + Gold flash' },
      { label: 'Cont. Current',   value: '300 A @ 25 °C ambient' },
      { label: 'Peak Current',    value: '600 A (10 s pulse)' },
      { label: 'Voltage Rating',  value: '120 V DC' },
      { label: 'Contact Resist.', value: '< 0.1 mΩ' },
      { label: 'IP Rating',       value: 'IP67 fully sealed' },
      { label: 'Torque Spec',     value: '25 Nm ± 2 Nm' },
    ],
    metrics: [
      { label: 'Output Voltage', value: '72.4', unit: 'V',  progress: 72, color: '#b88e4c' },
      { label: 'Current Draw',   value: '48',   unit: 'A',  progress: 16, color: '#f59e0b' },
      { label: 'Terminal Temp',  value: '31',   unit: '°C', progress: 38, color: '#10b981' },
    ],
  },
  terminal_neg: {
    id: 'terminal_neg', title: 'Negative Terminal (−)', subtitle: 'Chassis-Ground IP67 Contact',
    icon: '−', color: '#9ca3af',
    description: 'Double-insulated negative chassis ground terminal with integrated 1 mΩ current shunt for precision coulomb counting. IP67 sealed with tamper-evident safety covers.',
    specs: [
      { label: 'Material',        value: 'C11000 Copper (99.9%)' },
      { label: 'Grounding',       value: 'Direct chassis ground' },
      { label: 'Cont. Current',   value: '300 A @ 25 °C ambient' },
      { label: 'Shunt Resist.',   value: '1 mΩ ± 0.1%' },
      { label: 'Insulation',      value: 'Double insulated class' },
      { label: 'IP Rating',       value: 'IP67 fully sealed' },
      { label: 'Leakage Current', value: '< 1 μA' },
      { label: 'Isolation',       value: '> 100 MΩ to chassis' },
    ],
    metrics: [
      { label: 'Shunt Voltage',   value: '48.0', unit: 'mV', progress: 48,  color: '#9ca3af' },
      { label: 'Return Current',  value: '48',   unit: 'A',  progress: 16,  color: '#f59e0b' },
      { label: 'Insulation Res.', value: '100+', unit: 'MΩ', progress: 100, color: '#10b981' },
    ],
  },
  busbars: {
    id: 'busbars', title: 'Copper Busbars', subtitle: 'OFHC Inter-Cell Interconnects',
    icon: '⚡', color: '#ea580c',
    description: 'Laser-welded oxygen-free high-conductivity copper busbars with integrated sacrificial fuse elements and flexible nickel-plated cell tabs for reliable high-current series/parallel distribution.',
    specs: [
      { label: 'Material',       value: 'OFHC Copper (99.99%)' },
      { label: 'Cross-section',  value: '25 mm² per busbar' },
      { label: 'Join Method',    value: 'Laser-welded to cells' },
      { label: 'Current Rating', value: '150 A per busbar' },
      { label: 'Resistance',     value: '< 0.5 mΩ per bar' },
      { label: 'Fusing',         value: 'Integrated fuse tabs' },
      { label: 'Cell Connect.',  value: 'Ni-plated flex tabs' },
      { label: 'Finish',         value: 'Bare copper / tin coat' },
    ],
    metrics: [
      { label: 'Current Flow', value: '48',  unit: 'A',  progress: 32, color: '#ea580c' },
      { label: 'I²R Loss',     value: '1.1', unit: 'W',  progress: 22, color: '#f59e0b' },
      { label: 'Resistance',   value: '0.4', unit: 'mΩ', progress: 80, color: '#10b981' },
    ],
  },
};

/* ═══════════════════════════════════════════════════════════════════════════
   PACK CONSTANTS
   ═══════════════════════════════════════════════════════════════════════════ */
const PW = 2.2, PH = 0.75, PD = 1.5;          // Pack Width / Height / Depth
const COLS = 8,  ROWS = 5;                      // Cell grid
const CS = 0.24, RS = 0.27;                     // Column / Row spacing
const CR = 0.04, CH = 0.55;                     // Cell Radius / Height
const X0 = -((COLS - 1) * CS) / 2;             // X start position = -0.84
const Z0 = -((ROWS - 1) * RS) / 2;             // Z start position = -0.54

/* ═══════════════════════════════════════════════════════════════════════════
   BUILD BATTERY PACK — pure Three.js, no React
   ═══════════════════════════════════════════════════════════════════════════ */
function buildBatteryPack() {
  const packGroup = new THREE.Group();
  const systems   = {};
  const clickables = [];

  /* ── Materials ──────────────────────────────────────────────────────── */
  const M = {
    shell: new THREE.MeshPhysicalMaterial({
      color: 0x1c2030, metalness: 0.88, roughness: 0.10,
      transparent: true, opacity: 0.40, side: THREE.DoubleSide,
    }),
    shellFront: new THREE.MeshPhysicalMaterial({
      color: 0x1c2030, metalness: 0.88, roughness: 0.10,
      transparent: true, opacity: 0.14, side: THREE.DoubleSide,
    }),
    frame: new THREE.MeshStandardMaterial({
      color: 0x8a9ab5, metalness: 0.96, roughness: 0.10,
    }),
    cellBody: new THREE.MeshStandardMaterial({
      color: 0x1a1d26, metalness: 0.60, roughness: 0.40,
      emissive: new THREE.Color(0x0f1a30), emissiveIntensity: 0.8,
    }),
    cellCap: new THREE.MeshStandardMaterial({
      color: 0x3a4055, metalness: 0.90, roughness: 0.16,
    }),
    thermal: new THREE.MeshStandardMaterial({
      color: 0x0369a1, metalness: 0.78, roughness: 0.20,
      transparent: true, opacity: 0.90,
      emissive: new THREE.Color(0x0ea5e9), emissiveIntensity: 0.15,
    }),
    coolingTube: new THREE.MeshStandardMaterial({
      color: 0x0ea5e9, metalness: 0.58, roughness: 0.30,
      emissive: new THREE.Color(0x38bdf8), emissiveIntensity: 0.25,
    }),
    bmsBoard: new THREE.MeshStandardMaterial({
      color: 0x14532d, metalness: 0.12, roughness: 0.75,
      emissive: new THREE.Color(0x166534), emissiveIntensity: 0.08,
    }),
    bmsChip: new THREE.MeshStandardMaterial({
      color: 0x1e293b, metalness: 0.52, roughness: 0.45,
    }),
    bmsCap: new THREE.MeshStandardMaterial({
      color: 0x1a1a2e, metalness: 0.45, roughness: 0.55,
    }),
    pcbTrace: new THREE.MeshStandardMaterial({
      color: 0xd97706, metalness: 0.82, roughness: 0.28,
      emissive: new THREE.Color(0xd97706), emissiveIntensity: 0.35,
    }),
    busbar: new THREE.MeshStandardMaterial({
      color: 0xd07a10, metalness: 0.92, roughness: 0.12,
      emissive: new THREE.Color(0xea580c), emissiveIntensity: 0.20,
    }),
    copper: new THREE.MeshStandardMaterial({
      color: 0xb87333, metalness: 0.97, roughness: 0.07,
      emissive: new THREE.Color(0x6b3a1a), emissiveIntensity: 0.28,
    }),
    terminal: new THREE.MeshStandardMaterial({
      color: 0xb88e4c, metalness: 0.97, roughness: 0.07,
      emissive: new THREE.Color(0x7a5a20), emissiveIntensity: 0.38,
    }),
    termRingPos: new THREE.MeshStandardMaterial({
      color: 0xef4444, metalness: 0.90, roughness: 0.15,
      emissive: new THREE.Color(0xef4444), emissiveIntensity: 0.55,
    }),
    termRingNeg: new THREE.MeshStandardMaterial({
      color: 0x6b7280, metalness: 0.90, roughness: 0.18,
    }),
  };

  /* ── Shared Geometries ──────────────────────────────────────────────── */
  const cellBodyGeo = new THREE.CylinderGeometry(CR,      CR,      CH - 0.016, 14, 1);
  const cellCapGeo  = new THREE.CylinderGeometry(CR*0.72, CR,      0.008,      14, 1);
  const cellWrapGeo = new THREE.CylinderGeometry(CR+0.001,CR+0.001,CH - 0.03,  14, 1, true);

  /* ────────────────────────────────────────────────────────────────────
     1. STRUCTURAL SHELL
  ─────────────────────────────────────────────────────────────────────── */
  const structGroup = new THREE.Group();

  // Six panels (uses PlaneGeometry so material side control works cleanly)
  [
    { pos: [ 0,    -PH/2,  0   ], rx: -Math.PI/2, ry: 0,          w: PW, h: PD, mat: M.shell },
    { pos: [ 0,     PH/2,  0   ], rx: -Math.PI/2, ry: 0,          w: PW, h: PD, mat: M.shell },
    { pos: [-PW/2,  0,     0   ], rx:  0,          ry:  Math.PI/2, w: PD, h: PH, mat: M.shell },
    { pos: [ PW/2,  0,     0   ], rx:  0,          ry:  Math.PI/2, w: PD, h: PH, mat: M.shell },
    { pos: [ 0,     0,    -PD/2], rx:  0,          ry:  0,         w: PW, h: PH, mat: M.shell },
    { pos: [ 0,     0,     PD/2], rx:  0,          ry:  0,         w: PW, h: PH, mat: M.shellFront },
  ].forEach(({ pos, rx, ry, w, h, mat }) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(...pos);
    m.rotation.set(rx, ry, 0);
    structGroup.add(m);
  });

  // Aluminum frame: 4 Z-direction corner edges
  const zEdgeGeo = new THREE.BoxGeometry(0.022, 0.022, PD + 0.022);
  [[-PW/2, -PH/2], [-PW/2, PH/2], [PW/2, -PH/2], [PW/2, PH/2]].forEach(([x, y]) => {
    const e = new THREE.Mesh(zEdgeGeo, M.frame);
    e.position.set(x, y, 0);
    structGroup.add(e);
  });
  // 8 X-direction edges (top+bottom, front+back)
  const xEdgeGeo = new THREE.BoxGeometry(PW + 0.022, 0.022, 0.022);
  [
    [0, -PH/2, -PD/2], [0, PH/2, -PD/2],
    [0, -PH/2,  PD/2], [0, PH/2,  PD/2],
  ].forEach(([x, y, z]) => {
    const e = new THREE.Mesh(xEdgeGeo, M.frame);
    e.position.set(x, y, z);
    structGroup.add(e);
  });

  systems.structural = structGroup;
  packGroup.add(structGroup);

  /* ────────────────────────────────────────────────────────────────────
     2. BATTERY CELLS (8×5 grid)
  ─────────────────────────────────────────────────────────────────────── */
  const cellsGroup = new THREE.Group();

  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const cg = new THREE.Group();
      cg.position.set(X0 + c * CS, 0, Z0 + r * RS);
      cg.userData.componentId = 'cells';

      // Body (each cell gets its own material clone so hover works independently)
      cg.add(new THREE.Mesh(cellBodyGeo, M.cellBody.clone()));

      // Top cap
      const topCap = new THREE.Mesh(cellCapGeo, M.cellCap.clone());
      topCap.position.y = CH / 2;
      cg.add(topCap);

      // Bottom cap
      const botCap = new THREE.Mesh(cellCapGeo, M.cellCap.clone());
      botCap.position.y = -CH / 2;
      cg.add(botCap);

      // Outer sleeve (slight color variation per cell for realism)
      const hue = 210 + ((c * ROWS + r) % 5) * 6;
      const wrapMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(`hsl(${hue},30%,12%)`),
        metalness: 0.35, roughness: 0.78,
        transparent: true, opacity: 0.55, side: THREE.BackSide,
      });
      cg.add(new THREE.Mesh(cellWrapGeo, wrapMat));

      clickables.push(cg);
      cellsGroup.add(cg);
    }
  }

  systems.cells = cellsGroup;
  packGroup.add(cellsGroup);

  /* ────────────────────────────────────────────────────────────────────
     3. THERMAL MANAGEMENT
  ─────────────────────────────────────────────────────────────────────── */
  const thermalGroup = new THREE.Group();

  // Cold plate slab (bottom of cell array)
  const coldPlate = new THREE.Mesh(
    new THREE.BoxGeometry(PW - 0.08, 0.042, PD - 0.08),
    M.thermal.clone()
  );
  coldPlate.position.y = -(CH / 2 + 0.032);
  thermalGroup.add(coldPlate);

  // Cooling channel tubes (running along X axis through cold plate)
  const tubeGeo = new THREE.CylinderGeometry(0.011, 0.011, PW - 0.14, 10);
  tubeGeo.applyMatrix4(new THREE.Matrix4().makeRotationZ(Math.PI / 2));

  for (let i = 0; i < ROWS; i++) {
    const z = Z0 + i * RS;
    const tube = new THREE.Mesh(tubeGeo, M.coolingTube.clone());
    tube.userData.animated = true;
    tube.userData.phase    = i * 0.65;
    tube.position.set(0, -(CH / 2 + 0.032), z);
    thermalGroup.add(tube);
  }

  // Inter-row thermal interface pads (thin plates between rows)
  const tipGeo = new THREE.BoxGeometry(PW - 0.14, 0.006, 0.058);
  for (let r = 0; r < ROWS - 1; r++) {
    const z = Z0 + (r + 0.5) * RS;
    const tip = new THREE.Mesh(tipGeo, M.thermal.clone());
    tip.position.set(0, 0, z);
    thermalGroup.add(tip);
  }

  thermalGroup.userData.componentId = 'thermal';
  clickables.push(thermalGroup);
  systems.thermal = thermalGroup;
  packGroup.add(thermalGroup);

  /* ────────────────────────────────────────────────────────────────────
     4. ELECTRICAL SYSTEM
  ─────────────────────────────────────────────────────────────────────── */
  const electricalGroup = new THREE.Group();

  // ── BMS Board ────────────────────────────────────────────────────────
  const bmsGroup = new THREE.Group();
  const BMW = PW - 0.14, BMH = 0.008, BMD = 0.22;

  bmsGroup.add(new THREE.Mesh(new THREE.BoxGeometry(BMW, BMH, BMD), M.bmsBoard));

  // IC chips
  const chipGeo = new THREE.BoxGeometry(0.07, 0.016, 0.052);
  [-0.56, -0.28, 0, 0.28, 0.56].forEach(cx => {
    const chip = new THREE.Mesh(chipGeo, M.bmsChip.clone());
    chip.position.set(cx, BMH/2 + 0.008, 0);
    bmsGroup.add(chip);
  });

  // Electrolytic caps
  const capGeo = new THREE.CylinderGeometry(0.011, 0.011, 0.034, 8);
  [-0.74, -0.42, 0.42, 0.74].forEach(cx => {
    const cap = new THREE.Mesh(capGeo, M.bmsCap.clone());
    cap.position.set(cx, BMH/2 + 0.018, 0.06);
    bmsGroup.add(cap);
  });

  // PCB traces
  const traceGeo = new THREE.BoxGeometry(BMW * 0.82, 0.001, 0.003);
  [-0.07, 0, 0.07].forEach(tz => {
    const trace = new THREE.Mesh(traceGeo, M.pcbTrace.clone());
    trace.position.set(0, BMH/2 + 0.001, tz);
    bmsGroup.add(trace);
  });

  bmsGroup.position.set(0, -(PH/2 - BMH/2 - 0.005), -(PD/2 - BMD/2 - 0.025));
  bmsGroup.userData.componentId = 'bms';
  clickables.push(bmsGroup);
  electricalGroup.add(bmsGroup);

  // ── Busbars ──────────────────────────────────────────────────────────
  const busbarGroup = new THREE.Group();
  const rowBusW = CS * (COLS - 1) + CR * 2.5;

  // Row busbars: one per row, connecting cell tops across all columns
  const rowBusGeo = new THREE.BoxGeometry(rowBusW, 0.006, 0.026);
  for (let r = 0; r < ROWS; r++) {
    const z = Z0 + r * RS;
    const bus = new THREE.Mesh(rowBusGeo, M.busbar.clone());
    bus.userData.animated = true;
    bus.userData.phase    = r * 0.48;
    bus.position.set(0, CH/2 + 0.007, z);
    busbarGroup.add(bus);
  }

  // Column connectors: alternating to form series pathway
  const colBusGeo = new THREE.BoxGeometry(0.018, 0.006, RS * (ROWS - 1) + CR * 2.5);
  for (let c = 0; c < COLS; c += 2) {
    const x = X0 + c * CS;
    const colBus = new THREE.Mesh(colBusGeo, M.busbar.clone());
    colBus.userData.animated = true;
    colBus.userData.phase    = c * 0.32;
    colBus.position.set(x, CH/2 + 0.007, 0);
    busbarGroup.add(colBus);
  }

  busbarGroup.userData.componentId = 'busbars';
  clickables.push(busbarGroup);
  electricalGroup.add(busbarGroup);

  // ── Positive Terminal (+) ─────────────────────────────────────────────
  const mkTerminal = (isPos) => {
    const tg = new THREE.Group();

    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.078, 0.11, 20),
      isPos ? M.terminal.clone() : M.terminal.clone()
    );
    tg.add(base);

    const pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.072, 14),
      M.copper.clone()
    );
    pin.position.y = 0.091;
    tg.add(pin);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.074, 0.007, 8, 28),
      isPos ? M.termRingPos.clone() : M.termRingNeg.clone()
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.032;
    tg.add(ring);

    return tg;
  };

  const posT = mkTerminal(true);
  posT.position.set(-0.75, PH/2 + 0.056, -(PD/2 - 0.18));
  posT.userData.componentId = 'terminal_pos';
  clickables.push(posT);
  electricalGroup.add(posT);

  const negT = mkTerminal(false);
  negT.position.set( 0.75, PH/2 + 0.056, -(PD/2 - 0.18));
  negT.userData.componentId = 'terminal_neg';
  clickables.push(negT);
  electricalGroup.add(negT);

  systems.electrical = electricalGroup;
  packGroup.add(electricalGroup);

  return { packGroup, systems, clickables };
}

/* ═══════════════════════════════════════════════════════════════════════════
   HOVER HELPER — clone materials on first hover to avoid shared-mat issues
   ═══════════════════════════════════════════════════════════════════════════ */
function applyHover(group, on) {
  if (!group) return;
  group.traverse(child => {
    if (!child.isMesh) return;
    if (on) {
      if (!child.userData._matCloned) {
        child.material = child.material.clone();
        child.userData._matCloned = true;
      }
      child.userData._e    = child.material.emissive?.getHex() ?? 0;
      child.userData._ei   = child.material.emissiveIntensity ?? 0;
      child.userData._anim = child.userData.animated;
      child.userData.animated = false;
      child.material.emissive?.setHex(0x1a3055);
      child.material.emissiveIntensity = 0.75;
    } else {
      child.material.emissive?.setHex(child.userData._e ?? 0);
      child.material.emissiveIntensity = child.userData._ei ?? 0;
      child.userData.animated = child.userData._anim;
    }
  });
}

/* ═══════════════════════════════════════════════════════════════════════════
   FIND COMPONENT GROUP — walk up from intersected mesh
   ═══════════════════════════════════════════════════════════════════════════ */
function findComponentGroup(intersects) {
  for (const { object } of intersects) {
    let obj = object;
    while (obj) {
      if (obj.userData?.componentId) return obj;
      obj = obj.parent;
    }
  }
  return null;
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN REACT COMPONENT
   ═══════════════════════════════════════════════════════════════════════════ */
export default function BatteryViewer() {
  const mountRef = useRef(null);
  const sceneRef = useRef({ systems: null });

  const [selected,  setSelected]  = useState(null);
  const [visSys,    setVisSys]    = useState({ thermal: true, electrical: true, structural: true });
  const [loading,   setLoading]   = useState(true);

  /* ── Three.js initialization (runs once on mount) ──────────────────── */
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    let rafId = null;

    // ── Renderer ────────────────────────────────────────────────────────
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // ── Scene ────────────────────────────────────────────────────────────
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x090b0e);
    scene.fog = new THREE.FogExp2(0x090b0e, 0.055);

    // ── Camera ───────────────────────────────────────────────────────────
    const camera = new THREE.PerspectiveCamera(
      48,
      container.clientWidth / container.clientHeight,
      0.01, 60
    );
    camera.position.set(2.8, 1.2, 3.8);
    camera.lookAt(0, 0.05, 0);

    // ── OrbitControls ────────────────────────────────────────────────────
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping   = true;
    controls.dampingFactor   = 0.055;
    controls.minDistance     = 1.6;
    controls.maxDistance     = 14;
    controls.maxPolarAngle   = Math.PI * 0.82;
    controls.autoRotate      = true;
    controls.autoRotateSpeed = 0.65;
    controls.target.set(0, 0.08, 0);
    controls.update();

    // ── Lighting ─────────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));

    const key = new THREE.DirectionalLight(0xffffff, 1.85);
    key.position.set(5.5, 8, 4.5);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.near = 0.1; key.shadow.camera.far = 28;
    key.shadow.camera.left = -4;  key.shadow.camera.right = 4;
    key.shadow.camera.top  =  4;  key.shadow.camera.bottom = -4;
    scene.add(key);

    const fill = new THREE.DirectionalLight(0x4466cc, 0.55);
    fill.position.set(-6, 2, -2);
    scene.add(fill);

    const rim = new THREE.DirectionalLight(0x10b981, 0.38);
    rim.position.set(0, -2, -6);
    scene.add(rim);

    const under = new THREE.PointLight(0x1a2030, 1.0, 10);
    under.position.set(0, -4, 0);
    scene.add(under);

    // ── Ground ───────────────────────────────────────────────────────────
    const grid = new THREE.GridHelper(18, 36, 0x181c28, 0x13161f);
    grid.position.y = -(PH / 2 + 0.025);
    grid.material.opacity = 0.55;
    grid.material.transparent = true;
    scene.add(grid);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 18),
      new THREE.ShadowMaterial({ opacity: 0.55 })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -(PH / 2 + 0.026);
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // ── Battery Pack ──────────────────────────────────────────────────────
    const { packGroup, systems: packSystems, clickables } = buildBatteryPack();
    packGroup.traverse(c => {
      if (c.isMesh) { c.castShadow = true; c.receiveShadow = true; }
    });
    scene.add(packGroup);

    // ── Post-Processing (bloom) ───────────────────────────────────────────
    const composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    const bloom = new UnrealBloomPass(
      new THREE.Vector2(container.clientWidth, container.clientHeight),
      0.30,  // strength
      0.60,  // radius
      0.68   // threshold
    );
    composer.addPass(bloom);

    // ── Raycaster / Interaction ───────────────────────────────────────────
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    let hoveredGroup = null;

    const getMouseNDC = (e) => {
      const r = renderer.domElement.getBoundingClientRect();
      mouse.x =  ((e.clientX - r.left) / r.width)  * 2 - 1;
      mouse.y = -((e.clientY - r.top)  / r.height) * 2 + 1;
    };

    const onMouseMove = (e) => {
      getMouseNDC(e);
      raycaster.setFromCamera(mouse, camera);
      const found = findComponentGroup(raycaster.intersectObjects(clickables, true));
      if (found !== hoveredGroup) {
        applyHover(hoveredGroup, false);
        hoveredGroup = found;
        applyHover(hoveredGroup, true);
        renderer.domElement.style.cursor = found ? 'pointer' : 'default';
      }
    };

    const onClick = (e) => {
      // Disable autoRotate on first click (user is taking control)
      controls.autoRotate = false;
      getMouseNDC(e);
      raycaster.setFromCamera(mouse, camera);
      const found = findComponentGroup(raycaster.intersectObjects(clickables, true));
      if (found) {
        setSelected(COMPONENT_DATA[found.userData.componentId] || null);
      } else {
        setSelected(null);
      }
    };

    renderer.domElement.addEventListener('mousemove', onMouseMove);
    renderer.domElement.addEventListener('click', onClick);

    // ── Animation Loop ────────────────────────────────────────────────────
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      controls.update();

      // Animate emissive on busbars and cooling tubes
      packGroup.traverse(child => {
        if (!child.isMesh || !child.userData.animated) return;
        const ph = child.userData.phase ?? 0;
        child.material.emissiveIntensity = 0.16 + Math.sin(t * 2.4 + ph) * 0.14;
      });

      composer.render();
    };
    animate();

    // ── Responsive resize ─────────────────────────────────────────────────
    const onResize = () => {
      const w = container.clientWidth, h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      composer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    // ── Store ref for visibility sync ─────────────────────────────────────
    sceneRef.current = { systems: packSystems };
    setLoading(false);

    // ── Cleanup ───────────────────────────────────────────────────────────
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      renderer.domElement.removeEventListener('mousemove', onMouseMove);
      renderer.domElement.removeEventListener('click', onClick);
      controls.dispose();
      scene.traverse(obj => {
        if (!obj.isMesh) return;
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach(m => m?.dispose());
      });
      composer.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
      sceneRef.current = { systems: null };
    };
  }, []);

  /* ── Sync Three.js visibility when state changes ───────────────────── */
  useEffect(() => {
    const sys = sceneRef.current?.systems;
    if (!sys) return;
    if (sys.thermal)    sys.thermal.visible    = visSys.thermal;
    if (sys.electrical) sys.electrical.visible = visSys.electrical;
    if (sys.structural) sys.structural.visible = visSys.structural;
  }, [visSys]);

  const toggleSys = (key) => setVisSys(p => ({ ...p, [key]: !p[key] }));

  return (
    <div className="bv-root" id="battery-viewer-root">
      {/* Three.js canvas mount */}
      <div className="bv-canvas-mount" ref={mountRef} />

      {/* Loading overlay */}
      {loading && (
        <div className="bv-loading">
          <div className="bv-loading-ring" />
          <div className="bv-loading-text">Initializing 3D Engine</div>
        </div>
      )}

      {/* ── System Controls Panel (top-left) ── */}
      {!loading && (
        <div className="bv-controls" id="bv-controls-panel">
          <div className="bv-ctrl-head">
            <div className="bv-ctrl-badge">SI</div>
            <div>
              <div className="bv-ctrl-name">Stone India</div>
              <div className="bv-ctrl-model">SI-NMC 72V Battery Pack</div>
            </div>
          </div>

          <div className="bv-ctrl-sep">SYSTEMS</div>
          {[
            { key: 'thermal',    label: 'Thermal Mgmt.',  color: '#0ea5e9' },
            { key: 'electrical', label: 'Electrical',     color: '#ea580c' },
            { key: 'structural', label: 'Casing / Frame', color: '#8a9ab5' },
          ].map(({ key, label, color }) => (
            <button
              key={key}
              id={`bv-toggle-${key}`}
              className={`bv-toggle ${visSys[key] ? 'bv-toggle--on' : ''}`}
              onClick={() => toggleSys(key)}
            >
              <div className="bv-toggle-dot" style={{ background: visSys[key] ? color : 'rgba(255,255,255,0.12)' }} />
              <span className="bv-toggle-lbl">{label}</span>
              <span className={`bv-toggle-state ${visSys[key] ? 'bv-toggle-state--on' : ''}`}>
                {visSys[key] ? 'ON' : 'OFF'}
              </span>
            </button>
          ))}

          <div className="bv-ctrl-sep">COMPONENTS</div>
          <div className="bv-ctrl-hint">
            Hover to identify · Click to inspect specifications
          </div>

          {/* Quick legend */}
          <div className="bv-legend">
            {[
              { label: 'Cell Array',  color: '#10b981' },
              { label: 'Thermal',     color: '#0ea5e9' },
              { label: 'BMS',         color: '#22c55e' },
              { label: 'Busbars',     color: '#ea580c' },
              { label: 'Terminals',   color: '#b88e4c' },
            ].map(({ label, color }) => (
              <div key={label} className="bv-legend-item">
                <div className="bv-legend-dot" style={{ background: color }} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Component Info Panel (right, slides in) ── */}
      <div className={`bv-panel ${selected ? 'bv-panel--open' : ''}`} id="bv-info-panel">
        {selected && <ComponentPanel data={selected} onClose={() => setSelected(null)} />}
      </div>

      {/* ── Bottom hint bar ── */}
      {!loading && (
        <div className="bv-hint-bar">
          <span>Drag to rotate</span>
          <span className="bv-hint-sep">·</span>
          <span>Scroll to zoom</span>
          <span className="bv-hint-sep">·</span>
          <span>Click components to inspect</span>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   COMPONENT INFO PANEL
   ═══════════════════════════════════════════════════════════════════════════ */
function ComponentPanel({ data, onClose }) {
  return (
    <>
      <button className="bv-panel-close" id="bv-panel-close" onClick={onClose} aria-label="Close panel">✕</button>

      <div className="bv-panel-head">
        <div className="bv-panel-icon" style={{ color: data.color }}>{data.icon}</div>
        <div>
          <div className="bv-panel-title" style={{ color: data.color }}>{data.title}</div>
          <div className="bv-panel-sub">{data.subtitle}</div>
        </div>
      </div>

      <p className="bv-panel-desc">{data.description}</p>

      <div className="bv-section-lbl">Technical Specifications</div>
      <div className="bv-spec-grid">
        {data.specs.map(({ label, value }) => (
          <div key={label} className="bv-spec-row">
            <span className="bv-spec-lbl">{label}</span>
            <span className="bv-spec-val">{value}</span>
          </div>
        ))}
      </div>

      {data.metrics?.length > 0 && (
        <>
          <div className="bv-section-lbl" style={{ marginTop: '16px' }}>Live Performance Metrics</div>
          {data.metrics.map(({ label, value, unit, progress, color }) => (
            <div key={label} className="bv-metric">
              <div className="bv-metric-head">
                <span className="bv-metric-lbl">{label}</span>
                <span className="bv-metric-val" style={{ color }}>
                  {value}<span className="bv-metric-unit"> {unit}</span>
                </span>
              </div>
              <div className="bv-bar-bg">
                <div
                  className="bv-bar-fill"
                  style={{ width: `${progress}%`, background: color }}
                />
              </div>
            </div>
          ))}
        </>
      )}

      <div className="bv-panel-footer">
        <a href="/contact" className="bv-panel-cta">Request Datasheet →</a>
      </div>
    </>
  );
}
