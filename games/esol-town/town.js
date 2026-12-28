// The town: where everything is, and how it is drawn. One unit is about one metre. North is -z.
window.Town = (() => {
  // Three roads run from west to east: Station Road, Elm Road and Mill Street. rz = the middle of the road.
  // side -1 = north of its road, facing south; side 1 = south of it, facing north.
  // The places in Content.PLACES can be entered (the college is a campus with seven buildings, south of Mill Street). Seven have mystery names, and look alike from outside. The others are landmarks.
  // land = a landmark with its real name on it, which neighbours use to give directions. row = a row of houses.
  // If you move something here, change the directions in life.js too.
  const S = -44, E = 0, M = 44;
  const PLOTS = [
    { id: 'shop', rz: E, side: -1, x: -27, w: 11, wall: 0xe3b98a, trim: 0x3c5a6b, sign: '#3c5a6b' },
    { id: 'chemist', rz: E, side: -1, x: 11.5, w: 11, wall: 0xc9674b, trim: 0x5a4a78, sign: '#5a4a78' },
    { id: 'council', rz: E, side: 1, x: 27, w: 12, wall: 0xb97a5a, trim: 0x2f6b5e, sign: '#2f6b5e' },
    { id: 'doctor', rz: S, side: -1, x: 27, w: 14, wall: 0xd9b48c, trim: 0x7a4632, sign: '#7a4632' },
    { id: 'school', rz: S, side: 1, x: -11.5, w: 15, wall: 0xb8604a, trim: 0x3f5f86, sign: '#3f5f86' },
    { id: 'sports', rz: M, side: 1, x: 11.5, w: 15, wall: 0xcf9a74, trim: 0x57623a, sign: '#57623a' },
    { id: 'bank', land: 'Bank', rz: E, side: -1, x: -11.5, w: 13, wall: 0xe9dfc8, trim: 0x22406b, sign: '#22406b', flat: true, top: 6 },
    { id: 'post', land: 'Post office', rz: E, side: -1, x: 27, w: 13, wall: 0xb8604a, trim: 0xc8202f, sign: '#b81c2a' },
    { id: 'fire', land: 'Fire station', rz: E, side: 1, x: 11.5, w: 14, wall: 0xa8483a, trim: 0xc8202f, sign: '#b81c2a', flat: true, top: 6.2 },
    { id: 'church', land: 'Church', rz: E, side: 1, x: -50, w: 13, wall: 0xb9b0a0, trim: 0x6b6458, sign: '#4d483f', top: 6.6 },
    { id: 'station', land: 'Train station', rz: S, side: -1, x: -19, w: 29, wall: 0xc98a5a, trim: 0x1f5f9f, sign: '#1f5f9f', top: 6.4 },
    { id: 'hotel', land: 'Hotel', rz: S, side: -1, x: 11.5, w: 14, wall: 0xf3efe6, trim: 0x8a2b36, sign: '#8a2b36', flat: true, top: 10.6 },
    { id: 'library', land: 'Library', rz: S, side: 1, x: -27, w: 14, wall: 0xe9dfc8, trim: 0x0b4a3a, sign: '#0b4a3a', flat: true, top: 6.4 },
    { id: 'cinema', land: 'Cinema', rz: S, side: 1, x: 11.5, w: 14, wall: 0xf0e2c0, trim: 0x14261f, sign: '#14261f', flat: true, top: 8 },
    { id: 'cafe', land: 'Café', rz: S, side: 1, x: 27, w: 12, wall: 0xdcc3a5, trim: 0x187a41, sign: '#187a41' },
    { id: 'museum', land: 'Museum', rz: M, side: -1, x: -11, w: 13.5, wall: 0xe9dfc8, trim: 0x8a5a1c, sign: '#7a4e16', flat: true, top: 6.8 },
    { id: 'theatre', land: 'Theatre', rz: M, side: -1, x: 11.5, w: 14, wall: 0xd8b0a0, trim: 0x8a1f4a, sign: '#8a1f4a', flat: true, top: 8.4 },
    { id: 'police', land: 'Police station', rz: M, side: 1, x: -27, w: 14, wall: 0xb9835f, trim: 0x1f3f8f, sign: '#1f3f8f', flat: true, top: 6.4 },
    { id: 'football', land: 'Football ground', rz: M, side: 1, x: 27, w: 13.5, wall: 0xdfe7ea, trim: 0x1f8a4c, sign: '#187a41', flat: true, top: 5.4 },
    { id: 'super', land: 'Supermarket', map: 'Super- market', rz: M, side: -1, x: 27, w: 13, wall: 0xf3efe6, trim: 0x187a41, sign: '#187a41', flat: true, top: 5.4 },
    { id: 'home', land: 'Your home', rz: E, side: -1, x: -48, w: 11, wall: 0xdcc3a5, trim: 0xf3efe6, sign: '#1f6b3a', top: 5.4 }, // the learner's house, 31 Elm Road (home.js)
    ...[[E, -1, -64.5, 22], [E, 1, -69, 20], [E, 1, 59, 33], [S, -1, -59, 33], [S, -1, 59, 33], [S, 1, -59, 33], [S, 1, 59, 33], [M, -1, -60, 33], [M, -1, 59, 33], [M, 1, -10.5, 15], [M, 1, -59, 33], [M, 1, 59, 33]].map(([rz, side, x, w], i) => ({ id: 'row' + i, row: true, rz, side, x, w, wall: [0xc9674b, 0xdcc3a5, 0xa8553f, 0xe9dfc8][i % 4], trim: [0xf3efe6, 0x2467a8, 0xe0a21b, 0x1f8a4c][i % 4], top: 5.4 })),
    { id: 'row13', row: true, rz: M, side: -1, x: -27, w: 15, wall: 0xa8553f, trim: 0xf3efe6, top: 5.4 },
    // The college campus, behind the police station. Its buildings only have letters. room = what is inside (Life.ROOMS).
    ...[['reception', 'A', -1, -16, 14, 0xe6ddcb, '#4a3572'], ['exam', 'B', -1, 16, 14, 0xc98a5a, '#1f5f9f'], ['library', 'C', 1, 0, 18, 0xe9dfc8, '#0b4a3a'], ['class', 'D', 1, 24, 14, 0xb8604a, '#8a2b36'], ['canteen', 'E', 1, -24, 14, 0xdcc3a5, '#9a4a12'], ['staff', 'F', -1, 56, 22, 0xd9b48c, '#2467a8'], ['services', 'G', 1, 56, 14, 0xcfe0da, '#15706a']].map(([room, block, side, x, w, wall, sign]) => ({ id: 'college-' + room, room, block, side, x: -38 + x, rz: 93, w, wall, trim: parseInt(sign.slice(1), 16), sign, flat: true, top: block === 'C' ? 8 : 6.4 })),
  ];
  // The campus: its edges, the gate (x), and the things that students use to give directions. The directions are in life.js.
  const CAMPUS = { x0: -82, x1: 40, z0: 69.2, z1: 132.4, gate: -38, rz: 93, land: { fountain: [-38, 93], bikes: [-73, 79], cars: [-2, 79], tennis: [0.5, 109], garden: [-76, 108] } };
  const onCampus = p => p.z > CAMPUS.z0 - 1.5;
  // The name over the door: Atin Bank, Atin Post Office... The map and the people in the street just say "the bank".
  const front = land => 'Atin ' + land.replace(/(^| )[a-z]/g, c => c.toUpperCase());
  const ROADS = [[S, 'Station Road'], [E, 'Elm Road'], [M, 'Mill Street']], LANES = [-38, 0, 38];
  // Where the buses stop (at = the landmark) and where the signs to read stand: [x, rz, side]
  const STOPS = { church: [-61, E, 1], fire: [19.4, E, 1], station: [-8, S, -1], cinema: [19.4, S, 1], police: [-18.6, M, 1], theatre: [19.4, M, -1] };
  const BOARDS = { station: [-26, S, -1], cafe: [23, S, 1], post: [22.4, E, -1], cinema: [7, S, 1], park: [-13, E, 1], library: [-32, S, 1], hotel: [7, S, -1], church: [-45.6, E, 1], gate: [-43.6, 64.8, 1], super: [23.2, M, -1], theatre: [6.8, M, -1], football: [31.4, M, 1], police: [-32, M, 1], market: [50.8, E, -1] };
  const D = 9, FRONT = 9, LIMIT = { x: 82, z0: -66, z1: CAMPUS.z1 }, DOOR = 1.4, LOW = 1;

  function build(THREE, scene, coarse) {
    const boxes = [], tick = [], seats = []; // seats = the empty chairs in the exam hall
    const std = (color, o) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, ...o });
    const cache = {}, C = color => cache[color] || (cache[color] = std(color));
    const box = new THREE.BoxGeometry(1, 1, 1), ball = new THREE.SphereGeometry(1, 18, 12);
    const put = (g, geo, m, x, y, z, sx = 1, sy = 1, sz = 1) => { const o = new THREE.Mesh(geo, typeof m === 'number' ? C(m) : m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = o.receiveShadow = true; g.add(o); return o; };
    const block = (g, m, x0, x1, y0, y1, z0, z1) => put(g, box, m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0);
    const cyl = (r1, r2, h, n = 12) => new THREE.CylinderGeometry(r1, r2, h, n);
    const flat = (g, m, x, z, w, d, y) => { const o = put(g, box, m, x, y, z, w, 0.04, d); o.castShadow = false; return o; };
    const solid = (x0, x1, z0, z1, extra) => { const b = { x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1), ...extra }; boxes.push(b); return b; };
    const bulb = std(0xfff3c4, { emissive: 0xffe08a, emissiveIntensity: 0.4 }), beacon = std(0xffa51f, { emissive: 0xff8a00, emissiveIntensity: 0.5 }), glass = new THREE.MeshStandardMaterial({ color: 0x9fd0e4, transparent: true, opacity: 0.32, roughness: 0.1 }), pane = std(0x7fa9bd, { roughness: 0.2 });

    function label(text, w, h, bg, fg = '#fff', sub = '') {
      const c = document.createElement('canvas'); c.width = 1024; c.height = Math.round(1024 * h / w);
      const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, c.width, c.height); g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle';
      let s = c.height * (sub ? 0.46 : 0.62); const font = k => `800 ${k}px Lexend, Verdana, sans-serif`; g.font = font(s);
      while (g.measureText(text).width > c.width * 0.92) { s -= 4; g.font = font(s); }
      g.fillText(text, c.width / 2, c.height * (sub ? 0.38 : 0.54));
      if (sub) { g.font = `600 ${c.height * 0.24}px Lexend, Verdana, sans-serif`; g.fillText(sub, c.width / 2, c.height * 0.78); }
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
      return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 }));
    }

    // ---------- ground ----------
    const ground = new THREE.Group(); scene.add(ground);
    flat(ground, 0x86bd62, 0, 0, 480, 440, -0.06);
    for (const [rz, name] of ROADS) {
      flat(ground, 0x565d63, 0, rz, 480, 8, 0);
      for (const s of [-1, 1]) { flat(ground, 0xcfc8ba, 0, rz + s * 6.6, 480, 5.2, 0.05); flat(ground, 0xa9a294, 0, rz + s * 4.05, 480, 0.2, 0.07); }
      for (let x = -120; x <= 120; x += 4) if (!LANES.some(k => Math.abs(k - x) < 3)) flat(ground, 0xf4f1e8, x, rz, 2, 0.16, 0.03);
      for (const x of LANES) {
        for (let z = -3.4; z <= 3.4; z += 1.13) flat(ground, 0xf4f1e8, x, rz + z, 3, 0.56, 0.03);
        for (const s of [-1, 1]) { // the orange lights at a zebra crossing
          const bx = x + s * 2, bz = rz + s * 4.6; for (let i = 0; i < 6; i++) put(ground, cyl(0.07, 0.07, 0.45), i % 2 ? 0x1c1f22 : 0xf7f7f2, bx, 0.25 + i * 0.45, bz);
          put(ground, ball, beacon, bx, 2.95, bz, 0.24, 0.24, 0.24); solid(bx - 0.12, bx + 0.12, bz - 0.12, bz + 0.12);
          const n = label(name, 1.8, 0.4, '#ffffff', '#14261f'); n.position.set(x + 3.1, 1.15, rz + s * 8.5 - s * 0.04); n.rotation.y = s > 0 ? Math.PI : 0; ground.add(n);
          block(ground, 0x22303a, x + 2.18, x + 4.02, 0.93, 1.37, rz + s * 8.5 - 0.02, rz + s * 8.5 + 0.02); for (const q of [2.4, 3.8]) block(ground, 0x22303a, x + q - 0.03, x + q + 0.03, 0, 0.95, rz + s * 8.5 - 0.03, rz + s * 8.5 + 0.03); solid(x + 2.2, x + 4, rz + s * 8.5 - 0.06, rz + s * 8.5 + 0.06);
        }
      }
    }
    for (const x of LANES) for (const z of [-22, 22]) flat(ground, 0xd9d0bd, x, z, 5, 25.6, 0.045); // paths between the roads

    // ---------- buildings ----------
    const SITTERS = [[0xb97d50, 0x15100d, 'long', 0xf2a71b], [0xf0c3a0, 0xd9a441, 'short', 0x2467a8], [0x5c3a28, 0x15100d, 'bun', 0xd64f7a], [0xc68e62, 0x274c77, 'scarf', 0x57623a], [0x8d5a3b, 0x15100d, 'short', 0xc8202f], [0xeec39a, 0x15100d, 'long', 0x2aa198]].map(([skin, hair, head, top]) => ({ skin, hair, head, top, legs: 0x2b3440 }));
    const blind = std(0xd9d2c3), night = std(0x46606e, { roughness: 0.3 });
    const shops = []; // the shelves, baskets and till in the supermarket
    const places = PLOTS.map(p => {
      const open = !!(p.land && (Content.PLACES[p.id] || p.id === 'home')), info = p.block ? { sign: 'Block ' + p.block } : open ? null : Content.PLACES[p.id], root = new THREE.Group(), high = new THREE.Group(), low = new THREE.Group(), inner = new THREE.Group(), cz = p.rz + p.side * (FRONT + D / 2);
      root.position.set(p.x, 0, cz); root.rotation.y = p.side > 0 ? Math.PI : 0; root.add(high, low, inner); inner.visible = false; scene.add(root);
      const w = p.w / 2, d = D / 2, t = 0.24, e = 0.03, W = (x, z) => [p.x - p.side * x, cz - p.side * z];
      const wall = (x0, x1, z0, z1) => { const a = W(x0, z0), b = W(x1, z1); solid(a[0], b[0], a[1], b[1]); };
      const top = p.top || 6.6, people = [];
      flat(low, !info && !open ? 0x9a9287 : p.id === 'station' ? 0xcfcac0 : p.id === 'bank' ? 0xc6cfd6 : p.id === 'post' ? 0xd8d2c6 : p.id === 'museum' ? 0xe4ddcd : p.id === 'hotel' ? 0xb98a72 : p.id === 'doctor' ? 0xbcd3dd : p.id === 'chemist' ? 0xe6ece6 : p.id === 'council' ? 0xcfc4b4 : p.id === 'sports' ? 0xc9dde2 : 0xd9c19a, 0, 0, p.w, D, 0.06);
      // Below waist height the walls always show. Above it they lift away when you go in, or when they hide you.
      for (const [g, y0, y1] of [[low, 0, LOW], [high, LOW, top]]) {
        block(g, p.wall, -w, w, y0, y1, -d, -d + t);
        for (const s of [-1, 1]) block(g, p.wall, s > 0 ? w - t : -w, s > 0 ? w : -w + t, y0, y1, -d, d);
      }
      for (const s of [-1, 1]) wall(s > 0 ? w - t : -w, s > 0 ? w : -w + t, -d, d);
      wall(-w, w, -d, -d + t);
      const pane2 = (x, y, z, a = 1.2, b = 1.36) => { block(high, 0xf7f4ec, x - a / 2 - 0.12, x + a / 2 + 0.12, y - b / 2 - 0.12, y + b / 2 + 0.12, z - 0.05, z + 0.05); block(high, pane, x - a / 2, x + a / 2, y - b / 2, y + b / 2, z - 0.08, z + 0.08); };
      const n = Math.floor(p.w / 3.2), xs = [...Array(n)].map((_, i) => (i - (n - 1) / 2) * 3);
      if (!p.row) for (let y = 5.15; y < top - 0.7; y += 2.6) for (const x of xs) pane2(x, y, d);
      for (const x of xs) { pane2(x, 2.2, -d); if (top > 5) pane2(x, Math.min(5.1, top - 1.1), -d); }
      // Roof
      if (p.flat) block(high, p.trim, -w - 0.2, w + 0.2, top, top + 0.4, -d - 0.2, d + 0.2);
      else {
        const s = new THREE.Shape([new THREE.Vector2(-d - 0.5, 0), new THREE.Vector2(d + 0.5, 0), new THREE.Vector2(0, 2.7)]);
        const r = put(high, new THREE.ExtrudeGeometry(s, { depth: p.w + 0.3, bevelEnabled: false }), 0x6b4a46, -w - 0.15, top, 0); r.rotation.y = Math.PI / 2;
        for (let x = w - 1.9; x > -w; x -= p.row ? 5.5 : 99) block(high, 0x9c5a44, x - 0.5, x + 0.5, top + 1, top + 3.4, -1.6, -0.6);
      }

      if (info) { // a place you can go into: blinds down, a plain door and a mystery name
        for (const s of [-1, 1]) {
          const a = s > 0 ? DOOR : -w, b = s > 0 ? w : -DOOR;
          block(low, p.trim, s > 0 ? a : a - e, s > 0 ? b + e : b, 0, LOW, d - t, d + e); block(high, blind, a, b, LOW, 2.9, d - 0.14, d - 0.1);
          for (let y = 1.2; y < 2.9; y += 0.2) block(high, 0xc4bcab, a, b, y, y + 0.025, d - 0.1, d - 0.08);
          block(high, p.trim, s * DOOR - 0.1, s * DOOR + 0.1, 0, 2.9, d - t, d + 0.02); block(high, p.trim, s > 0 ? w - 0.35 : -w - e, s > 0 ? w + e : -w + 0.35, LOW, 2.9, d - t - e, d + e);
          wall(a, b, d - t, d);
        }
        block(high, 0x2b3a44, -DOOR + 0.1, DOOR - 0.1, 0, 2.9, d - 0.18, d - 0.1); block(high, 0xe9c46a, 0.8, 0.95, 1.05, 1.35, d - 0.1, d - 0.04); block(high, 0xf7f4ec, -0.03, 0.03, 0, 2.9, d - 0.1, d - 0.08);
        block(high, p.wall, -w, w, 2.9, top, d - t, d); block(high, p.trim, -w - 0.05, w + 0.05, 2.95, 4, d, d + 0.14);
        const sign = label(info.sign, Math.min(8, p.w - 2), 0.86, p.sign); sign.position.set(0, 3.47, d + 0.16); high.add(sign);
      } else if (p.row) { // a row of houses
        const k = Math.max(2, Math.round(p.w / 6.6)), step = p.w / k; wall(-w, w, d - t, d); block(low, p.wall, -w, w, 0, LOW, d - t, d); block(high, p.wall, -w, w, LOW, top, d - t, d);
        for (let i = 0; i < k; i++) { const x = -w + step * (i + 0.5), c = [0xc8202f, 0x2467a8, 0x1f8a4c, 0xe0a21b, 0x4a3572][(i * 3 + n) % 5]; block(high, c, x - 1.9, x - 0.8, 0, 2.2, d - 0.05, d + 0.07); block(high, 0xe9c46a, x - 1, x - 0.93, 1, 1.12, d, d + 0.1); pane2(x + 1.1, 1.75, d, 1.6, 1.3); pane2(x + 1.1, 4.15, d, 1.4, 1.2); pane2(x - 1.35, 4.15, d, 1.1, 1.2); block(high, 0x9c5a44, x + step / 2 - 0.05, x + step / 2 + 0.05, 0, top, d, d + 0.04); }
      } else { // a landmark, with its real name on it. Some are open: they have a gap for the door.
        if (open) for (const s of [-1, 1]) { const a = s > 0 ? DOOR : -w, b = s > 0 ? w : -DOOR; wall(a, b, d - t, d); block(low, p.wall, a, b, 0, LOW, d - t, d); if (s > 0) block(high, p.wall, -DOOR, DOOR, 0, LOW, d - t, d); } else { wall(-w, w, d - t, d); block(low, p.wall, -w, w, 0, LOW, d - t, d); } block(high, p.wall, -w, w, LOW, top, d - t, d);
        const mine = p.id === 'home'; if (!mine) block(high, p.trim, -w - 0.05, w + 0.05, 2.95, 4.1, d, d + 0.14); const sign = label(mine ? p.land : front(p.land), mine ? 2.4 : Math.min(9, p.w - 1), mine ? 0.5 : 1, p.sign); sign.position.set(0, mine ? 3.05 : 3.52, d + 0.17); high.add(sign);
        const doors = c => { block(high, c, -1.1, 1.1, 0, 2.7, d - 0.05, d + 0.08); block(high, 0xf7f4ec, -0.03, 0.03, 0, 2.7, d, d + 0.1); }, shopfront = () => { for (const s of [-1, 1]) block(high, night, s > 0 ? 1.7 : -w + 0.5, s > 0 ? w - 0.5 : -1.7, 0.8, 2.7, d - 0.02, d + 0.06); };
        const pillars = list => { for (const x of list) put(high, cyl(0.28, 0.32, top - 0.2, 14), 0xf4eedd, x, (top - 0.2) / 2, d + 0.55); block(high, 0xf4eedd, -w, w, top - 0.35, top + 0.3, d - 0.1, d + 1); for (const x of list) wall(x - 0.3, x + 0.3, d + 0.25, d + 0.85); };
        if (p.id === 'fire') { for (const x of [-4.4, 0, 4.4]) { block(high, 0xc8202f, x - 1.8, x + 1.8, 0, 2.8, d - 0.03, d + 0.08); for (const y of [0.7, 1.4, 2.1]) block(high, 0x8f1620, x - 1.8, x + 1.8, y, y + 0.05, d, d + 0.1); } block(high, p.wall, w - 2.6, w - 0.4, top, top + 4.6, -2, 0.2); block(high, 0xc8202f, w - 2.8, w - 0.2, top + 4.6, top + 5, -2.2, 0.4); }
        else if (p.id === 'church') { doors(0x6b4a2c); block(high, p.wall, -1.6, 1.6, 0, 9.5, d - 1, d + 0.02); put(high, new THREE.ConeGeometry(2.3, 6, 4), 0x54606a, 0, 12.5, d - 0.6).rotation.y = Math.PI / 4; for (const [a, b] of [[0.12, 1.1], [0.7, 0.12]]) put(high, box, 0xe9c46a, 0, 16.1 + (a > 0.5 ? 0.15 : 0), d - 0.6, a, b, 0.1); for (const x of [-4.4, 4.4]) block(high, 0x5a78a8, x - 0.5, x + 0.5, 0.9, 2.7, d, d + 0.06); }
        else if (p.id === 'station') { for (const x of [-8, 0, 8]) { block(high, 0x22303a, x - 1.6, x + 1.6, 0, 2.6, d - 0.03, d + 0.07); block(high, pane, x - 1.4, x + 1.4, 0.2, 2.4, d, d + 0.09); } block(high, p.trim, -11, 11, 2.72, 2.9, d, d + 1.7); block(high, p.wall, -1.8, 1.8, top, top + 4.2, d - 3, d); const c = put(high, cyl(1.1, 1.1, 0.14, 28), 0xffffff, 0, top + 2.6, d + 0.05); c.rotation.x = Math.PI / 2; block(high, 0x14261f, -0.06, 0.06, top + 2.6, top + 3.4, d + 0.12, d + 0.16); block(high, 0x14261f, 0, 0.6, top + 2.54, top + 2.66, d + 0.12, d + 0.16); }
        else if (p.id === 'bank' || p.id === 'museum' || p.id === 'library') { doors(p.id === 'library' ? 0x0b4a3a : 0x5a3f22); for (const x of [-4.4, 4.4]) block(high, night, x - 0.9, x + 0.9, 0.9, 2.6, d, d + 0.06); if (p.id === 'museum') pillars([-5.4, -2.6, 2.6, 5.4]); if (p.id === 'library') for (let i = 0; i < 9; i++) block(high, [0xc8202f, 0xf2a71b, 0x2467a8, 0x1f8a4c][i % 4], -2.6 + i * 0.58, -2.1 + i * 0.58, top + 0.4, top + 1.5 + (i % 3) * 0.2, d - 1.2, d - 0.3); if (p.id === 'bank') { const c = put(high, cyl(0.75, 0.75, 0.14, 24), 0xe9c46a, 0, 5, d + 0.05); c.rotation.x = Math.PI / 2; } }
        else if (p.id === 'cinema' || p.id === 'theatre') { doors(p.id === 'cinema' ? 0xc8202f : 0x8a1f4a); shopfront(); block(high, p.id === 'cinema' ? 0xf2a71b : 0xe9c46a, -5, 5, 2.75, 2.95, d, d + 1.8); for (let i = 0; i < 12; i++) put(high, ball, bulb, -4.6 + i * 0.84, 2.72, d + 1.7, 0.1, 0.1, 0.1); if (p.id === 'cinema') block(high, 0xc8202f, -0.5, 0.5, 4.4, top + 2, d, d + 0.9); }
        else if (p.id === 'cafe') { doors(0x7a4f2c); shopfront(); for (let i = 0; i < 12; i++) { const a = put(high, box, i % 2 ? 0xffffff : 0x187a41, -w + 0.5 + i, 2.78, d + 0.75, 1, 0.07, 1.5); a.rotation.x = 0.32; } for (const x of [3.4]) { put(low, cyl(0.5, 0.5, 0.05, 18), 0xffffff, x, 0.75, d + 1.2); put(low, cyl(0.05, 0.05, 0.75), 0x2f3e46, x, 0.38, d + 1.2); wall(x - 0.5, x + 0.5, d + 0.7, d + 1.7); } }
        else if (p.id === 'football') { doors(0x1f8a4c); for (const x of [-w + 0.8, w - 0.8]) { put(high, cyl(0.12, 0.16, 8), 0x8b9297, x, top + 4, -2); block(high, bulb, x - 1, x + 1, top + 7.6, top + 8.8, -2.1, -1.8); } const b2 = put(high, ball, 0xf7f7f2, 0, top + 1.4, d - 1, 1, 1, 1); b2.castShadow = true; }
        else if (p.id === 'super') { // big windows full of food, trolleys outside,
          doors(0x187a41); shopfront(); const c = [0xc8202f, 0xf2a71b, 0x67a83a, 0xe9c46a, 0x7a4a9a]; for (const s of [-1, 1]) for (let i = 0; i < 7; i++) for (const y of [1, 1.75]) block(high, c[(i + (y > 1 ? 2 : 0)) % 5], s * (2.2 + i * 0.52) - 0.18, s * (2.2 + i * 0.52) + 0.18, y, y + 0.42, d + 0.05, d + 0.1);
          for (let i = 0; i < 3; i++) { const x = 3.4 + i * 0.75; block(low, 0xaab4ba, x - 0.28, x + 0.28, 0.45, 0.95, d + 0.5, d + 1.3); block(low, 0xc8202f, x - 0.3, x + 0.3, 1, 1.06, d + 0.42, d + 0.5); for (const q of [-0.22, 0.22]) block(low, 0x22303a, x + q - 0.04, x + q + 0.04, 0, 0.45, d + 0.6, d + 1.2); } wall(3.1, 5.2, d + 0.45, d + 1.35);
        }
        else if (p.id === 'police') { doors(0x1f3f8f); shopfront(); put(high, ball, std(0x3a78ff, { emissive: 0x1f4fd0, emissiveIntensity: 0.6 }), 1.7, 2.75, d + 0.35, 0.22, 0.28, 0.22); }
        else if (mine) { doors(0x1f8a4c); for (const x of [-3.4, 3.4]) { pane2(x, 1.8, d, 1.8, 1.3); pane2(x, 4.2, d, 1.5, 1.2); } }
        else { doors(p.trim); shopfront(); if (p.id === 'hotel') { block(high, p.trim, -2, 2, 2.75, 2.92, d, d + 1.7); for (const x of [-5, 5]) { put(high, cyl(0.04, 0.04, 2), 0xffffff, x, top + 1.3, d - 0.4); block(high, x > 0 ? 0x2467a8 : 0xc8202f, x, x + 1.1, top + 1.6, top + 2.2, d - 0.42, d - 0.38); } } }
      }
      if (info || open) { const low = inner; // everything inside, seen only when you are in the building
        const counter = (x0, x1) => { block(low, p.trim, x0, x1, 0, 0.95, -1.7, -1); block(low, 0xf7f1e4, x0 - 0.08, x1 + 0.08, 0.95, 1.05, -1.8, -0.9); wall(x0, x1, -1.7, -1); };
        const staff = (id, x, z) => { const o = makePerson(Content.PEOPLE[id]), [a, b] = W(x, z); o.position.set(a, 0.08, b); o.rotation.y = root.rotation.y; o.visible = false; scene.add(o); people.push({ id, x: a, z: b, model: o, place: p.room ? 'college' : p.id, room: p.room }); solid(a - 0.3, a + 0.3, b - 0.3, b + 0.3); };
        const seat = (x, z) => { block(low, 0x3a86c8, x - 0.28, x + 0.28, 0.4, 0.5, z - 0.28, z + 0.28); block(low, 0x3a86c8, x - 0.28, x + 0.28, 0.5, 1, z - 0.28, z - 0.2); for (const q of [-0.22, 0.22]) block(low, 0x6d777d, x + q - 0.03, x + q + 0.03, 0, 0.4, z - 0.03, z + 0.03); wall(x - 0.28, x + 0.28, z - 0.28, z + 0.28); };
        const shelf = (x0, x1, z0, z1, colours) => {
          const long = x1 - x0 > z1 - z0; wall(x0, x1, z0, z1);
          for (const y of [0.05, 0.65, 1.25, 1.85]) block(low, 0xf7f1e4, x0, x1, y, y + 0.06, z0, z1);
          const len = long ? x1 - x0 : z1 - z0, k = Math.floor(len / 0.3);
          for (const y of [0.11, 0.71, 1.31]) for (let i = 0; i < k; i++) { const h = 0.24 + ((i * 7 + y * 10) % 3) * 0.07, a = 0.15 + i * 0.3, c = colours[Math.floor(i / 2 + y * 3) % colours.length]; const o = long ? put(low, box, c, x0 + a, y + h / 2, (z0 + z1) / 2, 0.22, h, 0.3) : put(low, box, c, (x0 + x1) / 2, y + h / 2, z0 + a, 0.3, h, 0.22); o.castShadow = false; }
        };
        const books = [0x4a3572, 0xc8202f, 0x2467a8, 0xf2a71b, 0x1f8a4c], screen = (x, z, y = 1.05) => block(low, 0x22303a, x - 0.32, x + 0.32, y, y + 0.44, z, z + 0.06);
        const desk = (x, z, a = 0.9, b = 0.4) => { block(low, 0x9b6b3f, x - a, x + a, 0.72, 0.8, z - b, z + b); for (const q of [0.1 - a, a - 0.1]) block(low, 0x6d777d, x + q - 0.04, x + q + 0.04, 0, 0.72, z - b + 0.1, z + b - 0.1); wall(x - a, x + a, z - b, z + b); };
        const chair = (x, z) => { block(low, 0x2467a8, x - 0.26, x + 0.26, 0.4, 0.5, z - 0.26, z + 0.26); block(low, 0x2467a8, x - 0.26, x + 0.26, 0.5, 0.98, z + 0.2, z + 0.27); for (const q of [-0.2, 0.2]) block(low, 0x6d777d, x + q - 0.03, x + q + 0.03, 0, 0.4, z - 0.03, z + 0.03); wall(x - 0.26, x + 0.26, z - 0.26, z + 0.26); };
        const sitter = (k, x, z, turn) => { const o = makePerson(SITTERS[k]); o.position.set(x, -0.22, z); o.rotation.y = turn; o.userData.legs.forEach(l => { l.rotation.x = -1.45; }); o.userData.arms.forEach(a => { a.rotation.x = -0.7; }); low.add(o); };
        const board = (x0, x1, y0 = 0.9, y1 = 2.3, c = 0x14463a) => block(low, c, x0, x1, y0, y1, -d + t, -d + t + 0.06);
        const plant = (x, z) => { put(low, cyl(0.24, 0.18, 0.45), 0xb8604a, x, 0.23, z); for (const [a, y, b] of [[0, 0.85, 0], [0.2, 0.7, 0.1], [-0.18, 0.72, -0.1]]) put(low, ball, 0x3f8f45, x + a, y, z + b, 0.26, 0.34, 0.26); wall(x - 0.25, x + 0.25, z - 0.25, z + 0.25); };
        if (p.id === 'doctor') {
          counter(-5.6, -1.6); staff('receptionist', -4.3, -2.6); block(low, 0x22303a, -3, -2.3, 1.05, 1.5, -1.6, -1.54);
          for (let i = 0; i < 4; i++) seat(-6.2 + i * 0.9 + (i > 1 ? 0.1 : 0), 3.6);
          block(low, 0xf3efe6, 1, 1.15, 0, 1.6, -d + t, -0.6); wall(1, 1.15, -d + t, -0.6); // a half wall for the doctor's room
          block(low, 0x9b6b3f, 2.6, 5.4, 0.72, 0.82, -1.9, -1.1); for (const x of [2.7, 5.3]) block(low, 0x9b6b3f, x - 0.05, x + 0.05, 0, 0.72, -1.8, -1.2); wall(2.6, 5.4, -1.9, -1.1);
          staff('doctor', 3.4, -2.7); block(low, 0x22303a, 4.6, 5.2, 0.82, 1.2, -1.6, -1.54); seat(5.6, 0.2); block(low, 0xffffff, 5.7, 6.6, 0.5, 0.65, -4, -2.2);
        } else if (open) { // the landmarks that you can go into
          const round = (x, z, c = 0xf7f1e4) => { put(low, cyl(0.62, 0.62, 0.06, 24), c, x, 0.75, z); put(low, cyl(0.06, 0.06, 0.75), 0x6d777d, x, 0.37, z); }, table = (x, z, k) => { round(x, z); for (const s of [-1, 1]) { put(low, cyl(0.2, 0.2, 0.46), 0x7a4f2c, x + s * 0.98, 0.23, z); put(low, cyl(0.07, 0.06, 0.1, 12), 0xffffff, x + s * 0.3, 0.83, z); } wall(x - 1.15, x + 1.15, z - 0.6, z + 0.6); if (k !== undefined) { sitter(k, x - 0.98, z, Math.PI / 2); sitter((k + 1) % 6, x + 0.98, z, -Math.PI / 2); } };
          const sofa = (x, z, c, s = 1) => { block(low, c, x - 1, x + 1, 0.12, 0.46, z - 0.4, z + 0.4); block(low, c, x - 1, x + 1, 0.46, 0.95, z + s * 0.3 - 0.12, z + s * 0.3 + 0.12); for (const q of [-1, 1]) block(low, c, x + q * 0.95 - 0.12, x + q * 0.95 + 0.12, 0.12, 0.68, z - 0.4, z + 0.4); wall(x - 1.07, x + 1.07, z - 0.42, z + 0.42); };
          const text = (words, x, y, z, a, b, bg, fg) => { const n = label(words, a, b, bg, fg); n.position.set(x, y, z); low.add(n); }, back = -d + t + 0.03;
          if (p.id === 'home') { // the kitchen on the left, the living room on the right, and the post on the table by the door
            block(low, 0xf7f4ec, -5.1, -1.9, 0, 0.9, -4.2, -3.5); block(low, 0x6d777d, -5.15, -1.85, 0.9, 0.97, -4.22, -3.45); block(low, 0xffffff, -3.05, -2.45, 0.1, 0.8, -3.5, -3.47); block(low, 0x22303a, -4.9, -4.3, 0.1, 0.8, -3.5, -3.47); block(low, 0xaab4ba, -4, -3.4, 0.97, 0.99, -4.05, -3.6); block(low, 0x8b9297, -3.73, -3.67, 0.97, 1.35, -4.15, -4.08); block(low, 0x8b9297, -3.73, -3.67, 1.3, 1.36, -4.15, -3.85); block(low, 0xe9edf0, -1.7, -0.9, 0, 1.9, -4.2, -3.5); block(low, 0x8b9297, -1.02, -0.98, 0.9, 1.4, -3.5, -3.45); wall(-5.2, -0.9, -4.3, -3.45);
            block(low, 0xffffff, -4.9, -4.2, 1.5, 2.4, -4.24, -3.95); // the boiler
            desk(-3.7, 1.4, 0.9, 0.5); [[-4.1, 0xffffff], [-3.7, 0xffe08a], [-3.3, 0xffffff]].forEach(([x, k]) => block(low, k, x - 0.15, x + 0.15, 0.8, 0.83, 1.25, 1.5)); chair(-4.95, 1.4);
            block(low, 0x8a5a7a, 1.2, 4.9, 0.09, 0.12, -2.6, 0.3); sofa(3, 0.2, 0x3a86c8); block(low, 0x7a4f2c, 2, 4, 0, 0.5, -4.2, -3.7); block(low, 0x14261f, 2.1, 3.9, 0.55, 1.6, -4.1, -4); wall(2, 4, -4.25, -3.7); plant(4.9, -3.6);
            desk(3.9, 2.6, 0.9, 0.4); block(low, 0x22303a, 3.65, 4.15, 0.8, 0.83, 2.45, 2.8); block(low, 0x22303a, 3.65, 4.15, 0.83, 1.15, 2.42, 2.46); block(low, 0xffffff, 4.35, 4.65, 0.8, 0.82, 2.5, 2.8);
          } else if (p.id === 'station') { // the ticket desk on the left, and a train at the platform on the right
            counter(-10, -5); staff('clerk', -7.6, -2.6); screen(-6.2, -1.6); text('Tickets', -7.6, 2.3, back, 3, 0.6, p.sign); text('London 11.15  Platform 2', -1.2, 2.45, back, 5.4, 0.5, '#14261f', '#ffd23c'); text('Sandy Bay 15.05  Platform 1', -1.2, 1.85, back, 5.4, 0.5, '#14261f', '#ffd23c');
            block(low, 0x1f5f9f, 3, w - 0.4, 0.3, 2.5, -4.1, -2.3); block(low, 0xf7f7f2, 3, w - 0.4, 0.9, 1.05, -2.3, -2.27); for (let i = 0; i < 6; i++) block(low, i % 3 === 1 ? 0xf2a71b : pane, 3.5 + i * 1.8, 4.7 + i * 1.8, i % 3 === 1 ? 0.35 : 1.2, 2.15, -2.3, -2.24); block(low, 0xf2d13c, 2.6, w - 0.3, 0.09, 0.11, -1.9, -1.7); wall(3, w, -d, -2.2);
            for (const x of [-11.6, 5, 8.4]) { block(low, 0x3a86c8, x - 1, x + 1, 0.42, 0.52, 0.9, 1.4); block(low, 0x3a86c8, x - 1, x + 1, 0.55, 1, 1.38, 1.46); for (const q of [-0.8, 0.8]) block(low, 0x6d777d, x + q - 0.04, x + q + 0.04, 0, 0.42, 1, 1.35); wall(x - 1, x + 1, 0.9, 1.46); } sitter(1, 4.6, 1.15, Math.PI); sitter(0, 8.8, 1.15, Math.PI);
            block(low, 0xc8202f, -3.6, -2.8, 0, 1.7, -3.9, -3.3); block(low, pane, -3.5, -2.9, 0.95, 1.4, -3.3, -3.27); wall(-3.6, -2.8, -3.9, -3.3); plant(-w + 0.8, -3.6);
          } else if (p.id === 'bank') {
            counter(-5.4, 1); staff('banker', -2.6, -2.6); screen(-1.4, -1.6); for (const x of [-5.4, -3.8, -1.2, 1]) block(low, 0x6d777d, x - 0.03, x + 0.03, 1.05, 1.9, -1.38, -1.32); text('Welcome', -2.2, 2.3, back, 3.4, 0.7, p.sign);
            desk(4.2, -2, 1.1); chair(4.2, -1.1); screen(4.6, -2.2, 0.8); for (const x of [-5.7, -4.6]) { block(low, 0x22406b, x - 0.4, x + 0.4, 0, 1.75, 2.6, 3.2); block(low, pane, x - 0.28, x + 0.28, 1.05, 1.5, 2.56, 2.6); wall(x - 0.4, x + 0.4, 2.6, 3.2); }
            for (let i = 0; i < 3; i++) seat(3 + i * 0.95, 2.6); sitter(2, 3.95, 2.65, 0); plant(5.8, -3.6);
          } else if (p.id === 'cafe') {
            counter(-5.2, -0.4); staff('waiter', -2.6, -2.6); block(low, 0x8b9297, -5, -4, 1.05, 1.65, -1.65, -1.1); block(low, 0x1c1f22, -4.8, -4.2, 1.15, 1.35, -1.1, -1.06); for (let i = 0; i < 4; i++) { put(low, cyl(0.22, 0.22, 0.04, 18), 0xffffff, -2.1 + i * 0.42, 1.08, -1.3); put(low, cyl(0.15, 0.15, 0.14, 14), [0x7a4f2c, 0xf2c4cf, 0xffe08a, 0xc8202f][i], -2.1 + i * 0.42, 1.17, -1.3); }
            text('Soup £4   Sandwich £3.50', -2.8, 2.45, back, 4.6, 0.5, '#14261f'); text('Cake £2.80   Tea £1.60', -2.8, 1.85, back, 4.6, 0.5, '#14261f'); table(3.6, -2.4, 3); table(3.6, 0.2); table(3.6, 2.8, 5); table(-3.9, 1.7);
          } else if (p.id === 'post') {
            counter(-4.8, 0.4); staff('postclerk', -2.2, -2.6); screen(-1, -1.6); block(low, 0xb8c0c4, -4.4, -3.6, 1.05, 1.2, -1.6, -1.1); shelf(-w + 0.4, 1.4, -d + 0.3, -d + 0.75, [0xc99a63, 0xb5834c, 0xd8b98a]);
            for (const [x, y, z, a, b] of [[3.4, 0, -3.3, 0.5, 0.7], [4.5, 0, -3.4, 0.45, 0.5], [3.5, 0.7, -3.3, 0.35, 0.4], [5.4, 0, -3.2, 0.4, 0.9]]) { block(low, 0xc99a63, x - a, x + a, y, y + b, z - 0.45, z + 0.45); block(low, 0xe9dfc8, x - 0.05, x + 0.05, y, y + b + 0.01, z - 0.46, z + 0.46); } wall(2.9, 5.8, -3.85, -2.7);
            desk(4.2, 1.8, 1.3); for (let i = 0; i < 3; i++) block(low, 0xf7f7f2, 3.2 + i * 0.7, 3.6 + i * 0.7, 0.8, 0.83, 1.6, 2.1); text('Forms', 4.2, 1.2, 1.42, 1.2, 0.4, p.sign); put(low, cyl(0.36, 0.36, 1.3, 18), 0xc8202f, -5.6, 0.65, 2.8); put(low, cyl(0.42, 0.42, 0.14, 18), 0xc8202f, -5.6, 1.37, 2.8); wall(-6, -5.2, 2.4, 3.2); for (let i = 0; i < 2; i++) seat(-4.2 + i * 0.95, 3.2);
          } else if (p.id === 'museum') { // the desk on the left, a dinosaur on the right
            counter(-5.8, -2.6); staff('guide', -4.2, -2.6); for (const x of [-5.4, -3]) screen(x, -1.6); text('Museum shop and tickets', -4.2, 2.3, back, 3.6, 0.5, p.sign);
            block(low, 0xd8d0c0, 0.4, 6.2, 0, 0.25, -3.8, -0.6); wall(0.4, 6.2, -3.8, -0.6); const bone = 0xf3ead2; put(low, ball, bone, 3.2, 1.55, -2.2, 0.95, 0.5, 0.42); for (const [x, z] of [[2.5, -2.5], [2.5, -1.9], [3.9, -2.5], [3.9, -1.9]]) block(low, bone, x - 0.09, x + 0.09, 0.25, 1.4, z - 0.09, z + 0.09);
            for (let i = 0; i < 7; i++) put(low, ball, bone, 4 + i * 0.2, 1.75 + i * 0.17, -2.2, 0.17, 0.15, 0.14); put(low, ball, bone, 5.45, 2.9, -2.2, 0.32, 0.17, 0.17); for (let i = 0; i < 9; i++) put(low, ball, bone, 2.4 - i * 0.2, 1.5 - i * 0.1, -2.2, 0.16 - i * 0.01, 0.13 - i * 0.009, 0.12 - i * 0.008); text('Dinosaur', 3.3, 0.55, -0.55, 1.8, 0.4, '#14261f');
            for (const [x, c] of [[2, 0x2467a8], [5, 0xc9674b]]) { block(low, 0xf4eedd, x - 0.35, x + 0.35, 0, 0.9, 2, 2.7); put(low, cyl(0.12, 0.2, 0.5, 16), c, x, 1.15, 2.35); put(low, cyl(0.16, 0.1, 0.12, 16), c, x, 1.46, 2.35); wall(x - 0.35, x + 0.35, 2, 2.7); }
            for (const [i, c] of [[0, 0x5fb7d4], [1, 0xf2a71b]]) { block(low, 0x9b6b3f, -1.9 + i * 1.1, -1 + i * 1.1, 1.3, 2.3, -d + t, -d + t + 0.06); block(low, c, -1.8 + i * 1.1, -1.1 + i * 1.1, 1.4, 2.2, -d + t + 0.06, -d + t + 0.08); } desk(-5, 2.6, 1); screen(-5.5, 2.5, 0.8); screen(-4.5, 2.5, 0.8);
          } else if (p.id === 'super') { // shelves round the walls and in the middle, the tills by the door
            const go = (shop, say, x, z) => { const [a, b] = W(x, z); shops.push({ kind: 'shop', shop, say, x: a, z: b }); }, bar = (x0, x1, c = p.trim) => { block(low, c, x0, x1, 0, 0.95, 1.9, 2.5); block(low, 0xf7f1e4, x0 - 0.06, x1 + 0.06, 0.95, 1.05, 1.84, 2.56); wall(x0, x1, 1.9, 2.5); };
            shelf(-w + 0.4, -0.5, -d + 0.3, -d + 0.75, [0xf7f7f2, 0x9fd0e4, 0xffe08a, 0xf2c4cf]); shelf(0.5, w - 0.4, -d + 0.3, -d + 0.75, [0xd99a4e, 0xe9c46a, 0xb5834c, 0xf2c4cf]); shelf(-w + 0.3, -w + 0.75, -2.7, 0.3, [0x67a83a, 0xe8432e, 0xf2a71b, 0xf0d33a]); shelf(w - 0.75, w - 0.3, -2.7, 0.3, [0x3a86c8, 0xf7f7f2, 0x7a4a9a, 0x2aa198]); shelf(-0.55, -0.1, -2, 0.8, [0xc8202f, 0xe9c46a, 0x2467a8, 0xf7f7f2]); shelf(0.1, 0.55, -2, 0.8, [0xf2a71b, 0x7a4f2c, 0xc8202f, 0x67a83a]);
            text('Fridge', -3.3, 2.45, back, 2.4, 0.5, '#2467a8'); text('Bread and cakes', 3.4, 2.45, back, 3.4, 0.5, '#9a5a12'); const flag = (words, x, z, bg, a) => { const n = label(words, 1.9, 0.42, bg); n.position.set(x, 2.3, z); low.add(n); const m = label(words, 1.9, 0.42, bg); m.position.set(x, 2.3, z - 0.02); m.rotation.y = Math.PI; low.add(m); }; flag('Fruit', -w + 1.3, -1.2, '#3f7d22'); flag('Bathroom', w - 1.3, -1.2, '#4a3572'); flag('Tins', -1.3, -0.6, '#8a2b36'); flag('Drinks', 1.3, -0.6, '#8a5a1c');
            go('fridge', 'Look in the fridge', -3.2, -3); go('bread', 'Look at the bread and cakes', 3.3, -3); go('fruit', 'Look at the fruit and vegetables', -w + 1.4, -1.2); go('clean', 'Look at the bathroom shelf', w - 1.4, -1.2); go('dry', 'Look at the tins and packets', -1.2, -0.5); go('drinks', 'Look at the drinks', 1.2, -0.5);
            bar(-5.5, -3.4); staff('cashier', -4.5, 1.2); block(low, 0x22303a, -4, -3.6, 1.05, 1.4, 2.1, 2.2); block(low, 0x14261f, -5.4, -4.2, 1.05, 1.08, 2, 2.4); block(low, 0xaab4ba, -2.7, -2.1, 0, 1, 1.9, 2.5); block(low, 0x22303a, -2.65, -2.15, 1, 1.55, 1.95, 2.05); block(low, pane, -2.6, -2.2, 1.05, 1.5, 2.05, 2.08); wall(-2.7, -2.1, 1.9, 2.5); go('till', 'Pay at the self-checkout', -2.4, 3);
            bar(3.3, 5.6, 0x2467a8); staff('helpdesk', 4.5, 1.2); screen(5.2, 2.1); { const n = label('Customer service', 2.2, 0.36, '#2467a8'); n.position.set(4.45, 0.55, 2.52); low.add(n); }
            for (let i = 0; i < 4; i++) block(low, i % 2 ? 0x1f8a4c : 0x187a41, 2, 2.6, 0.05 + i * 0.16, 0.18 + i * 0.16, 3.5, 3.95); wall(2, 2.6, 3.5, 3.95); go('list', 'Take a basket and a shopping list', 2.1, 3.1);
          } else if (p.id === 'cinema' || p.id === 'theatre') { // the desk on the left, the seats and the screen (or the stage) on the right
            const film = p.id === 'cinema', red = film ? 0xb81c2a : 0x8a1f4a; counter(-6.2, -2.2); staff(film ? 'filmclerk' : 'boxoffice', -4.6, -2.6); screen(-3, -1.6); text('Tickets', -4.2, 2.4, back, 2.6, 0.55, film ? '#c8202f' : p.sign);
            if (film) { block(low, 0xc8202f, -6, -5.2, 1.05, 1.95, -1.65, -1.1); block(low, 0xffe9a8, -5.9, -5.3, 1.2, 1.75, -1.1, -1.07); text('Adults £8   Children £5', -4.2, 1.85, back, 3.8, 0.42, '#14261f'); block(low, 0x14261f, 0.6, 6.6, 0.7, 2.75, -d + t, -d + t + 0.08); block(low, std(0xbfe4f4, { emissive: 0x7fb8d4, emissiveIntensity: 0.55 }), 0.8, 6.4, 0.85, 2.6, -d + t + 0.08, -d + t + 0.1); block(low, 0xe9c46a, 3.3, 3.9, 1.35, 1.95, -d + t + 0.1, -d + t + 0.12); block(low, 0x6b4a2c, 3.9, 4.6, 1.58, 1.72, -d + t + 0.1, -d + t + 0.12); }
            else { block(low, 0x8a5a34, 0.5, w - 0.3, 0, 0.55, -d + t, -2.1); wall(0.5, w - 0.3, -d, -2.1); for (const [a, b] of [[0.5, 1.5], [w - 1.3, w - 0.3]]) for (let x = a; x < b; x += 0.2) put(low, cyl(0.1, 0.1, 2.2, 8), red, x + 0.1, 1.65, -3.9); block(low, 0xa82a5a, 0.5, w - 0.3, 2.5, 2.9, -3.98, -3.8); const o = makePerson({ ...SITTERS[2], top: 0xe9c46a }); o.position.set(3, 0.55, -3); o.userData.arms[1].rotation.z = 2.2; low.add(o); const u = makePerson({ ...SITTERS[1], top: 0x2f6b5e }); u.position.set(4.4, 0.55, -3); u.rotation.y = -0.6; low.add(u); }
            for (const [r, z] of [-0.7, 0.8, 2.3].entries()) { for (let i = 0; i < 5; i++) { const x = 2.3 + i * 0.95; block(low, red, x - 0.36, x + 0.36, 0.1, 0.48, z - 0.3, z + 0.3); block(low, red, x - 0.36, x + 0.36, 0.48, 1.05, z + 0.24, z + 0.36); if ((i + r * 2) % 4 === 1) sitter((i + r) % 6, x, z + 0.05, Math.PI); } wall(1.9, 6.5, z - 0.3, z + 0.36); }
            for (let i = 0; i < 2; i++) seat(-6 + i * 0.95, 3.4); plant(-w + 0.7, 1);
          } else if (p.id === 'police') {
            counter(-3.4, 2.4); staff('police', -0.6, -2.6); screen(1.2, -1.6); text('Atin Police', -0.5, 2.4, back, 3.4, 0.6, p.sign); block(low, 0x9b6b3f, 3.4, 6.4, 1, 2.3, -d + t, -d + t + 0.06); for (let i = 0; i < 6; i++) block(low, [0xf7f7f2, 0xffe08a, 0x9fd0e4][i % 3], 3.6 + (i % 3) * 0.95, 4.3 + (i % 3) * 0.95, i > 2 ? 1.1 : 1.75, i > 2 ? 1.6 : 2.2, -d + t + 0.06, -d + t + 0.08);
            shelf(-w + 0.3, -w + 0.75, -3.4, 0.4, [0x7a4f2c, 0x22303a, 0x2467a8, 0xc8202f]); text('Lost property', -5.3, 2.4, back, 2.4, 0.4, '#5b6770'); for (let i = 0; i < 3; i++) seat(3.4 + i * 0.95, 2.6); sitter(1, 5.3, 2.65, 0); for (let i = 0; i < 2; i++) seat(-5 + i * 0.95, 3.2); plant(6.2, -2.4);
          } else if (p.id === 'fire') { // the desk on the left, a fire engine on the right
            counter(-6, -2.6); staff('firefighter', -4.3, -2.6); screen(-3.2, -1.6); text('Atin Fire Station', -4.3, 2.4, back, 3.8, 0.55, p.sign);
            block(low, 0xc8202f, 1.6, 6, 0.45, 1.6, -3.6, -1.2); block(low, 0xc8202f, 1.6, 3, 1.6, 2.35, -3.6, -1.2); block(low, pane, 1.75, 2.85, 1.65, 2.2, -1.2, -1.17); block(low, 0xf7f7f2, 1.6, 6, 0.95, 1.12, -1.2, -1.17); for (const x of [3.3, 4.6]) block(low, 0xaab4ba, x, x + 1.1, 1.15, 1.5, -1.2, -1.17); for (const x of [2.4, 5.2]) for (const z of [-3.5, -1.3]) { const o = put(low, cyl(0.45, 0.45, 0.25, 20), 0x1c1f22, x, 0.47, z); o.rotation.x = Math.PI / 2; } block(low, 0xaab4ba, 3.2, 6.3, 1.7, 1.78, -2.7, -2.62); block(low, 0xaab4ba, 3.2, 6.3, 1.7, 1.78, -2.2, -2.12); for (let i = 0; i < 9; i++) block(low, 0xaab4ba, 3.3 + i * 0.35, 3.36 + i * 0.35, 1.71, 1.77, -2.7, -2.12); block(low, 0x3a78ff, 2, 2.6, 2.35, 2.5, -2.7, -2.1); wall(1.5, 6.1, -3.7, -1);
            for (let i = 0; i < 4; i++) { const z = 0.6 + i * 0.75; block(low, 0xb8862b, w - 0.75, w - 0.35, 0.7, 1.6, z - 0.25, z + 0.25); block(low, 0xf2e23c, w - 0.77, w - 0.75, 1, 1.1, z - 0.25, z + 0.25); put(low, ball, 0xf2c21b, w - 0.55, 1.95, z, 0.18, 0.13, 0.2); } wall(w - 0.8, w - 0.3, 0.3, 3.2); for (let i = 0; i < 2; i++) seat(-6 + i * 0.95, 2.8);
          } else if (p.id === 'football') {
            counter(-5.8, -1.8); staff('footballclerk', -3.8, -2.6); screen(-2.6, -1.6); text('Atin Town v Oakford   Saturday 3 pm', -3.6, 2.4, back, 5, 0.45, '#14261f', '#ffd23c');
            for (let i = 0; i < 4; i++) { const x = 1.4 + i * 1.3, c = i % 2 ? 0xf7f7f2 : 0x1f8a4c; block(low, c, x - 0.35, x + 0.35, 1.2, 2.1, -d + t, -d + t + 0.08); for (const s of [-1, 1]) block(low, c, x + s * 0.45 - 0.12, x + s * 0.45 + 0.12, 1.7, 2.1, -d + t, -d + t + 0.08); } shelf(1, 6, -3.4, -2.95, [0x1f8a4c, 0xf7f7f2, 0xffd23c]);
            block(low, 0x4f9a3f, 2.2, 5.8, 0.6, 0.72, 0, 2.2); for (const [a, b, c, e] of [[3.96, 4.04, 0.05, 2.15], [2.25, 5.75, 0.05, 0.1], [2.25, 5.75, 2.1, 2.15], [2.25, 2.3, 0.05, 2.15], [5.7, 5.75, 0.05, 2.15]]) block(low, 0xf7f7f2, a, b, 0.72, 0.73, c, e); for (const [x, z, c] of [[3, 0.6, 0xc8202f], [3.4, 1.5, 0xc8202f], [5, 0.7, 0x2467a8], [4.6, 1.6, 0x2467a8]]) put(low, cyl(0.07, 0.09, 0.2), c, x, 0.82, z); for (const x of [2.4, 5.6]) for (const z of [0.2, 2]) block(low, 0x6b4a2c, x - 0.07, x + 0.07, 0, 0.6, z - 0.07, z + 0.07); wall(2.2, 5.8, 0, 2.2); // a football table
            put(low, cyl(0.12, 0.2, 0.35, 16), 0xe9c46a, -5.2, 1.25, -1.35); put(low, cyl(0.24, 0.12, 0.28, 16), 0xe9c46a, -5.2, 1.5, -1.35); for (let i = 0; i < 2; i++) seat(-5.6 + i * 0.95, 3);
          } else if (p.id === 'church') { // lunch in the hall
            counter(-4.6, 0.6); staff('volunteer', -2, -2.6); for (const [x, c] of [[-4, 0xf2a71b], [-3.1, 0xe9dfc8], [-0.4, 0xc8202f]]) { put(low, cyl(0.3, 0.27, 0.34, 18), 0x8b9297, x, 1.22, -1.35); put(low, cyl(0.26, 0.26, 0.03, 18), c, x, 1.39, -1.35); } text('Everyone is welcome', -2, 2.35, back, 4, 0.55, p.sign);
            for (const [i, x] of [2.6, 3.8, 5].entries()) { block(low, 0x4d483f, x - 0.42, x + 0.42, 0.95, 2.6, -d + t, -d + t + 0.05); for (let k = 0; k < 6; k++) block(low, [0xc8202f, 0x2467a8, 0xf2a71b, 0x1f8a4c, 0x7a4a9a][(k + i) % 5], x - 0.36 + (k % 2) * 0.37, x - 0.01 + (k % 2) * 0.37, 1.02 + Math.floor(k / 2) * 0.51, 1.48 + Math.floor(k / 2) * 0.51, -d + t + 0.05, -d + t + 0.07); }
            for (const [x, z, k] of [[4, -1.4, 0], [4, 1.6, 2], [-3.9, 1.6, 4]]) { desk(x, z, 1.5, 0.42); for (const q of [-0.8, 0.8]) { put(low, cyl(0.2, 0.16, 0.05, 16), 0xffffff, x + q, 0.83, z); block(low, 0x7a4f2c, x + q - 0.25, x + q + 0.25, 0.4, 0.46, z + 0.62, z + 1.05); wall(x + q - 0.28, x + q + 0.28, z + 0.6, z + 1.08); } sitter(k, x - 0.8, z + 0.84, Math.PI); if (k) sitter(k + 1, x + 0.8, z + 0.84, Math.PI); }
          } else { // the hotel
            counter(-3.4, 1.6); staff('manager', -1, -2.6); screen(0.6, -1.6); block(low, 0x9b6b3f, -3, 1.2, 1.3, 2.4, -d + t, -d + t + 0.06); for (let i = 0; i < 12; i++) block(low, 0xe9c46a, -2.75 + (i % 6) * 0.7, -2.6 + (i % 6) * 0.7, i > 5 ? 1.45 : 1.95, i > 5 ? 1.7 : 2.2, -d + t + 0.06, -d + t + 0.09); put(low, ball, 0xe9c46a, -2.6, 1.12, -1.3, 0.13, 0.1, 0.13);
            sofa(-5, 2.9, 0x8a2b36); sofa(-5, 0.3, 0x8a2b36, -1); block(low, 0x7a4f2c, -5.6, -4.4, 0.36, 0.42, 1.3, 1.9); wall(-5.6, -4.4, 1.3, 1.9); sitter(4, -5.3, 2.85, Math.PI); for (let i = 0; i < 7; i++) block(low, i % 2 ? 0xc8202f : 0xb81c2a, 4.9, 6.5, 0, 0.2 + i * 0.2, 0.6 - i * 0.7, 1.3 - i * 0.7); wall(4.9, 6.6, -d, 1.3);
            for (const [x, c, h] of [[3.6, 0x2467a8, 0.7], [4.2, 0x7a4f2c, 0.55]]) block(low, c, x - 0.25, x + 0.25, 0, h, 2.7, 3.2); wall(3.3, 4.5, 2.7, 3.2); plant(2.6, -3.6); plant(6.2, 3.4);
          }
        } else if (p.room) { // the college buildings
          if (p.room === 'reception') {
            counter(-5.6, -1.6); staff('adviser', -3.6, -2.6); counter(0.6, 3.8); staff('desk', 2.2, -2.6); screen(3.2, -1.6); screen(-2.6, -1.6); shelf(1, w - 0.4, -d + 0.3, -d + 0.75, [0xf7f7f2, 0xffe08a, 0x9fd0e4, 0xf2c4cf]); board(-5.6, -1.4, 1.2, 2.4, 0x9b6b3f);
            for (let i = 0; i < 6; i++) block(low, books[i % 5], -5.3 + i * 0.65, -4.85 + i * 0.65, 1.45, 2.1, -d + t + 0.06, -d + t + 0.08);
            for (let i = 0; i < 4; i++) seat(2.6 + i * 0.95, 1.2); block(low, 0x9b6b3f, 3, 5.2, 0.38, 0.44, 2.4, 3.1); wall(3, 5.2, 2.4, 3.1); sitter(0, 4.5, 1.25, 0); plant(-6.3, 3.6); plant(6.3, 3.6);
          } else if (p.room === 'exam') {
            desk(0, -1.5, 1.6); staff('examiner', -0.8, -2.6); staff('partner', 2.3, -1.2); board(0.6, 5.6);
            for (const x of [-5, 5]) for (const z of [0.4, 2.4]) { desk(x, z); chair(x, z + 0.75); if (z < 1) { const [a, b] = W(x, z + 0.75); seats.push({ kind: 'seat', x: a, z: b }); } } shelf(-w + 0.4, -3, -d + 0.3, -d + 0.75, books);
            const c = put(low, cyl(0.42, 0.42, 0.08, 24), 0xffffff, -1.4, 2.25, -d + t + 0.05); c.rotation.x = Math.PI / 2; block(low, 0x14261f, -1.42, -1.38, 2.25, 2.55, -d + t + 0.09, -d + t + 0.11); block(low, 0x14261f, -1.4, -1.15, 2.23, 2.27, -d + t + 0.09, -d + t + 0.11);
          } else if (p.room === 'library') {
            counter(-7.8, -4); staff('librarian', -5.8, -2.6); screen(-4.8, -1.6); shelf(-w + 0.4, -1, -d + 0.3, -d + 0.75, books); for (let i = 0; i < 3; i++) shelf(0.5 + i * 2.3, 0.95 + i * 2.3, -3.6, 1.4, books.slice(i).concat(books.slice(0, i)));
            block(low, 0x9b6b3f, 7.3, 8.3, 0.72, 0.8, -3, 2.4); for (const z of [-2.9, 2.3]) block(low, 0x6d777d, 7.4, 8.2, 0, 0.72, z - 0.04, z + 0.04); wall(7.3, 8.3, -3, 2.4); for (const z of [-2, -0.2, 1.6]) block(low, 0x22303a, 7.95, 8.02, 0.8, 1.25, z - 0.35, z + 0.35);
            desk(-5.4, 1.9, 1.3); chair(-6, 2.7); chair(-4.8, 2.7); sitter(1, -6, 2.75, Math.PI); sitter(2, -4.8, 2.75, Math.PI); for (const [x, c] of [[-6, 0xc8202f], [-4.8, 0xf2a71b]]) block(low, c, x - 0.2, x + 0.2, 0.8, 0.84, 1.75, 2.05);
          } else if (p.room === 'class') {
            board(-4.4, 4.4, 0.95, 2.5); for (let i = 0; i < 5; i++) block(low, 0xf7f7f2, -3.9 + i * 0.75, -3.4 + i * 0.75, 1.9, 1.96, -d + t + 0.06, -d + t + 0.08); staff('teacher', -1, -2.7); desk(1.7, -2.9, 0.8, 0.35);
            staff('classmate', 0, 0.7); [[-4.6, 0], [-2.2, 0], [2.2, 0], [4.6, 0], [-4.6, 2.1], [-2.2, 2.1], [2.2, 2.1], [4.6, 2.1]].forEach(([x, z], i) => { desk(x, z, 0.8); chair(x, z + 0.75); if ([0, 3, 5, 6].includes(i)) sitter([3, 4, 5, 0, 0, 1, 2][i], x, z + 0.8, Math.PI); });
          } else if (p.room === 'staff') { // the teachers on the left, the manager's office on the right
            block(low, 0xf3efe6, 3.2, 3.36, 0, 1.6, -d + t, 1.6); wall(3.2, 3.36, -d + t, 1.6); const name = (words, x, bg) => { const n = label(words, 3.4, 0.55, bg); n.position.set(x, 2.55, -d + t + 0.08); low.add(n); }; name('Staff room', -4.6, '#2467a8'); name('Manager', 7.2, '#8a1f4a');
            staff('tutor', -7.4, -1.6); staff('maths', -2.2, -2.2); desk(-4.9, 0.5, 1.4, 0.6); for (const x of [-5.4, -4.4]) chair(x, 1.5); for (const [x, c] of [[-5.5, 0xc8202f], [-4.4, 0xffffff]]) put(low, cyl(0.07, 0.07, 0.12), c, x, 0.87, 0.4);
            shelf(-w + 0.4, -6, -d + 0.3, -d + 0.75, books); block(low, 0x2467a8, -w + 0.5, -w + 1.3, 0, 0.45, 0.4, 3); block(low, 0x2467a8, -w + 0.35, -w + 0.6, 0.45, 0.95, 0.4, 3); wall(-w + 0.35, -w + 1.3, 0.4, 3); plant(-1, 3.5); plant(2.4, -3.6);
            desk(7.2, -1.7, 1.4, 0.45); staff('head', 7.2, -2.8); screen(8, -1.8, 0.8); for (const x of [6.3, 8.1]) chair(x, -0.6); shelf(w - 0.9, w - 0.45, -3.6, -0.4, [0x8a1f4a, 0x22303a, 0xe9c46a]); plant(4, -3.6); plant(9.9, 3.4);
          } else if (p.room === 'services') {
            counter(-4, 0.4); staff('support', -1.8, -2.6); screen(-0.6, -1.6); board(-5.4, 0.6, 1.2, 2.4, 0x9b6b3f); for (let i = 0; i < 6; i++) block(low, [0xf7f7f2, 0xffe08a, 0x9fd0e4, 0xf2c4cf][i % 4], -5 + i * 0.95, -4.4 + i * 0.95, 1.4, 2.2, -d + t + 0.06, -d + t + 0.08);
            for (let i = 0; i < 3; i++) seat(2.8 + i * 0.95, 1.8); sitter(1, 3.75, 1.85, 0); shelf(2.4, w - 0.4, -d + 0.3, -d + 0.75, [0x15706a, 0xf7f7f2, 0xffe08a]); plant(-6.2, 3.5); plant(6.2, 3.5);
          } else {
            counter(-5.4, 1.4); staff('cook', -2, -2.7); board(-5.4, 1.4, 1.35, 2.5); for (let i = 0; i < 6; i++) block(low, 0xf7f7f2, -5 + (i % 2) * 3.1, -2.9 + (i % 2) * 3.1, 1.55 + Math.floor(i / 2) * 0.28, 1.61 + Math.floor(i / 2) * 0.28, -d + t + 0.06, -d + t + 0.08);
            [0xf2a71b, 0x67a83a, 0xc8202f, 0xe9dfc8].forEach((c, i) => { block(low, 0xb8c0c4, -4.9 + i * 0.85, -4.2 + i * 0.85, 1.05, 1.13, -1.6, -1.1); put(low, ball, c, -4.55 + i * 0.85, 1.13, -1.35, 0.3, 0.1, 0.2); });
            [[4.6, -2, 0], [4.6, 1.4, 3], [-4.6, 2, 5]].forEach(([x, z, k]) => { put(low, cyl(0.75, 0.75, 0.06, 24), 0xf7f1e4, x, 0.75, z); put(low, cyl(0.07, 0.07, 0.75), 0x6d777d, x, 0.37, z); for (const s of [-1, 1]) put(low, cyl(0.2, 0.2, 0.46), 0xc8202f, x + s * 1.15, 0.23, z); wall(x - 1.35, x + 1.35, z - 0.7, z + 0.7); sitter(k, x - 1.15, z, Math.PI / 2); if (k !== 5) sitter(k + 1, x + 1.15, z, -Math.PI / 2); put(low, cyl(0.2, 0.16, 0.05, 16), 0xffffff, x - 0.35, 0.8, z); });
          }
        } else if (p.id === 'council') {
          counter(-3.6, 0.6); staff('officer', -1.6, -2.6); block(low, 0x22303a, -0.6, 0.1, 1.05, 1.5, -1.6, -1.54);
          for (let i = 0; i < 4; i++) seat(-5.2 + (i % 2) * 0.9, i < 2 ? 3.4 : 2.2); shelf(-w + 0.4, -1, -d + 0.3, -d + 0.75, [0x5b6770, 0x2467a8, 0xf7f7f2, 0xc8202f]);
          block(low, 0x9b6b3f, 1.6, 5.4, 0.9, 2.3, -d + t, -d + t + 0.06); for (let i = 0; i < 8; i++) block(low, [0xf7f7f2, 0xffe08a, 0x9fd0e4, 0xf2c4cf][i % 4], 1.85 + (i % 4) * 0.9, 2.45 + (i % 4) * 0.9, i > 3 ? 1.05 : 1.68, i > 3 ? 1.5 : 2.15, -d + t + 0.06, -d + t + 0.08);
          [[0x187a41, 4], [0x2467a8, 4.9]].forEach(([c, x]) => { block(low, c, x - 0.35, x + 0.35, 0, 0.95, 2.6, 3.3); block(low, 0x22303a, x - 0.4, x + 0.4, 0.95, 1.05, 2.55, 3.35); }); wall(3.6, 5.3, 2.55, 3.35);
        } else if (p.id === 'sports') { // a desk on the left and the pool on the right
          counter(-6.2, -2.4); staff('coach', -4.3, -2.6); block(low, 0x22303a, -3.6, -2.9, 1.05, 1.5, -1.6, -1.54); shelf(-w + 0.4, -2, -d + 0.3, -d + 0.75, [0xf26b21, 0xf7f7f2, 0x2467a8]);
          block(low, 0xf7f7f2, 1.6, 6.9, 0, 0.16, -3.9, 2.3); block(low, std(0x35a7cf, { roughness: 0.12 }), 1.9, 6.6, 0.16, 0.19, -3.6, 2).castShadow = false; for (const x of [3.4, 5.1]) for (let i = 0; i < 14; i++) put(low, ball, i % 2 ? 0xf7f7f2 : 0xc8202f, x, 0.22, -3.4 + i * 0.4, 0.08, 0.06, 0.1); wall(1.6, 6.9, -3.9, 2.3);
          block(low, 0x3a86c8, -6.8, -4.4, 0.4, 0.5, 2.9, 3.4); for (const x of [-6.6, -4.6]) block(low, 0x6d777d, x - 0.04, x + 0.04, 0, 0.4, 3, 3.3); wall(-6.8, -4.4, 2.9, 3.4);
        } else if (p.id === 'school') { // the office, and a classroom corner
          counter(-5.6, -1.8); staff('secretary', -3.8, -2.6); block(low, 0x22303a, -3, -2.3, 1.05, 1.5, -1.6, -1.54); shelf(-w + 0.4, -1.6, -d + 0.3, -d + 0.75, [0xe0a21b, 0xc8202f, 0x2467a8, 0x67a83a]);
          block(low, 0x14463a, 1.2, 5.4, 0.9, 2.3, -d + t, -d + t + 0.06); for (let i = 0; i < 4; i++) block(low, 0xf7f7f2, 1.6 + i * 0.85, 2.1 + i * 0.85, 1.6, 1.66, -d + t + 0.06, -d + t + 0.08);
          for (const [x, z, c] of [[3, -1.2, 0xe8432e], [5.4, -1.2, 0xf2a71b], [3, 1.4, 0x3a86c8], [5.4, 1.4, 0x67a83a]]) { put(low, cyl(0.62, 0.62, 0.06, 20), c, x, 0.55, z); put(low, cyl(0.06, 0.06, 0.52), 0x6d777d, x, 0.27, z); for (const s of [-1, 1]) put(low, cyl(0.17, 0.17, 0.34), 0x9b6b3f, x + s * 0.8, 0.17, z); wall(x - 0.9, x + 0.9, z - 0.55, z + 0.55); }
          seat(-6.4, 3.4); seat(-5.4, 3.4);
        } else {
          counter(-2.6, 2.6); staff(p.id === 'chemist' ? 'pharmacist' : 'shopkeeper', -0.9, -2.5); block(low, 0x22303a, 1.4, 2, 1.05, 1.4, -1.6, -1.2);
          const cs = p.id === 'chemist' ? [0xffffff, 0x3aa76d, 0x3a86c8, 0xf2c4cf, 0xffe08a] : [0xe8432e, 0xf2a71b, 0x67a83a, 0x3a86c8, 0xf7f7f2, 0x8a4b9e];
          shelf(-w + 0.4, w - 0.4, -d + 0.3, -d + 0.75, cs); shelf(-w + 0.3, -w + 0.75, -2.6, 3.4, cs); shelf(w - 0.75, w - 0.3, -2.6, 3.4, cs);
          if (p.id === 'shop') { block(low, 0x7a4f2c, -3.4, -2.3, 0, 0.7, 1.4, 2.4); wall(-3.4, -2.3, 1.4, 2.4); for (let i = 0; i < 6; i++) put(low, ball, 0xd99a4e, -3.15 + (i % 3) * 0.3, 0.78, 1.65 + (i > 2 ? 0.45 : 0), 0.18, 0.12, 0.12); }
          else { seat(3.6, 1.2); seat(3.6, 2.2); }
        }
        }
      return { id: p.id, info, open: open || !!info, land: p.land, map: p.map, row: p.row, x: p.x, z: cz, rz: p.rz, side: p.side, w: p.w, block: p.block, room: p.room, x0: p.x - w, x1: p.x + w, z0: cz - d, z1: cz + d, top: p.id === 'church' ? 9 : top, root, high, low, inner, people, door: { x: p.x, z: p.rz + p.side * FRONT }, sign: p.sign || '#8b9297', wait: 0 };
    });

    // ---------- park and market ----------
    const outside = [['trader', 47, -14.2, 'market']].map(([id, x, z, place]) => { const o = makePerson(Content.PEOPLE[id]); o.position.set(x, 0.05, z); scene.add(o); solid(x - 0.3, x + 0.3, z - 0.3, z + 0.3); return { id, x, z, model: o, place }; }); // people who work outside
    flat(ground, 0x6fae52, -19, 16.6, 30, 14.2, 0.02); flat(ground, 0xe0cfa6, -19, 14.6, 2, 11, 0.045); flat(ground, 0xe0cfa6, -19, 16, 29, 1.8, 0.046);
    const pond = put(ground, cyl(3, 3, 0.08, 32), std(0x5fb7d4, { roughness: 0.15 }), -13.2, 0.03, 20); pond.scale.z = 0.7; pond.castShadow = false; solid(-15.8, -10.6, 18.2, 21.8);
    for (const [x, z] of [[-24.5, 17.4], [-22, 17.4], [-8, 17.6], [-28.5, 13.6]]) { block(ground, 0x9b6b3f, x - 0.8, x + 0.8, 0.45, 0.55, z, z + 0.5); block(ground, 0x9b6b3f, x - 0.8, x + 0.8, 0.6, 1.05, z + 0.45, z + 0.55); for (const q of [-0.65, 0.65]) block(ground, 0x2f3e46, x + q - 0.05, x + q + 0.05, 0, 0.45, z, z + 0.5); solid(x - 0.8, x + 0.8, z, z + 0.6); }
    for (const x of [-7, -5.2]) block(ground, 0x2467a8, x - 0.05, x + 0.05, 0, 2.2, 12, 12.1); block(ground, 0x2467a8, -7, -5.2, 2.15, 2.25, 11.98, 12.12); for (const x of [-6.5, -5.7]) block(ground, 0x8b9297, x - 0.02, x + 0.02, 0.6, 2.15, 12.03, 12.07); block(ground, 0xc8202f, -6.6, -5.6, 0.55, 0.62, 11.85, 12.25); solid(-7.1, -5.1, 11.8, 12.3); // a swing
    const gate = label('Elm Park', 3.4, 0.62, '#1f6b3a'); gate.position.set(-21.6, 1.6, 9.36); gate.rotation.y = Math.PI; ground.add(gate); block(ground, 0x1f4f2c, -23.4, -19.8, 1.26, 1.94, 9.38, 9.46); for (const x of [-23.2, -20]) block(ground, 0x1f4f2c, x - 0.06, x + 0.06, 0, 1.3, 9.38, 9.46); solid(-23.4, -19.8, 9.36, 9.48);
    flat(ground, 0xcfc4b4, 59, -14, 34, 9.6, 0.045);
    [[47, 0xc8202f], [52, 0x2467a8], [57, 0x1f8a4c], [62, 0xe0a21b], [67, 0x8a1f4a], [72, 0x2aa198]].forEach(([x, c], k) => { const z = k % 2 ? -15.2 : -12.8; block(ground, 0x9b6b3f, x - 1.5, x + 1.5, 0.8, 0.9, z - 0.7, z + 0.7); for (const a of [-1.45, 1.45]) for (const b of [-0.8, 0.8]) block(ground, 0x6d777d, x + a - 0.04, x + a + 0.04, 0, 2.4, z + b - 0.04, z + b + 0.04); for (let i = 0; i < 6; i++) { const m = put(ground, box, i % 2 ? 0xffffff : c, x - 1.5 + i * 0.6, 2.5, z, 0.6, 0.06, 2.1); m.rotation.x = 0.16; } for (let i = 0; i < 10; i++) put(ground, ball, [0xe8432e, 0xf2a71b, 0x67a83a, 0xf0d33a][(i + k) % 4], x - 1.2 + (i % 5) * 0.6, 1, z - 0.3 + (i > 4 ? 0.5 : 0), 0.17, 0.15, 0.17); solid(x - 1.5, x + 1.5, z - 0.85, z + 0.85); });
    const stall = label('Market', 3.4, 0.7, '#8a5a1c'); stall.position.set(43.6, 2.7, -9.6); ground.add(stall); block(ground, 0x5a3f22, 41.8, 45.4, 2.3, 3.1, -9.72, -9.64); for (const x of [42, 45.2]) { block(ground, 0x5a3f22, x - 0.07, x + 0.07, 0, 2.4, -9.74, -9.62); solid(x - 0.1, x + 0.1, -9.8, -9.6); }

    // ---------- the college campus ----------
    {
      const { x0, x1, z1, gate: G, rz } = CAMPUS, hedge = 0x3f7d3f, pave = 0xddd4c2, lawn = 0x7cb95c;
      const hedges = (a, b, c, d) => { block(ground, hedge, a, b, 0, 1.5, c, d); solid(a, b, c, d); };
      hedges(x0, G - 3, 66.6, 68); hedges(G + 3, x1, 66.6, 68); hedges(x0 - 1.4, x0, 66.6, z1 + 2); hedges(x1, x1 + 1.4, 66.6, z1 + 2); hedges(x0, x1, z1 + 0.5, z1 + 2);
      solid(-140, x0, 66.4, 150); solid(x1, 140, 66.4, 150); // nobody walks behind the houses
      for (const s of [-1, 1]) { block(ground, 0xb8604a, G + s * 3 - 0.45, G + s * 3 + 0.45, 0, 3, 66.8, 67.7); put(ground, ball, 0xf4eedd, G + s * 3, 3.25, 67.25, 0.38, 0.38, 0.38); solid(G + s * 3 - 0.45, G + s * 3 + 0.45, 66.8, 67.7); block(ground, 0x22303a, G + s * 2.45 - 0.05, G + s * 2.45 + 0.05, 0, 2, 67.4, 69.4); }
      block(ground, 0x4a3572, G - 3, G + 3, 3.35, 4.35, 67.15, 67.35); for (const s of [-1, 1]) { block(ground, 0x22303a, G + s * 2.95 - 0.06, G + s * 2.95 + 0.06, 2.9, 3.4, 67.2, 67.3); const n = label(Content.PLACES.college.sign, 5.6, 0.86, '#4a3572'); n.position.set(G, 3.85, 67.25 + s * 0.12); n.rotation.y = s > 0 ? 0 : Math.PI; ground.add(n); }
      flat(ground, 0xd9d0bd, G, 61.5, 5, 17.4, 0.045); flat(ground, pave, G, 77.4, 6, 14.4, 0.04); flat(ground, pave, (x0 + x1) / 2, rz, x1 - x0, 18, 0.03);
      for (const x of [G - 13, G + 13]) flat(ground, pave, x, 108, 3, 13, 0.04); flat(ground, 0xe0cfa6, G, 113.8, 74, 2, 0.042);
      for (const s of [-1, 1]) for (const q of [-1, 1]) for (const [a, w] of [[11, 13], [28, 13]]) flat(ground, lawn, G + s * a, rz + q * 2.6, w, 2.8, 0.05); // lawns
      // the fountain
      const water = std(0x5fb7d4, { roughness: 0.12 }); put(ground, cyl(2.3, 2.45, 0.5, 32), 0xd8d0c0, G, 0.25, rz); put(ground, cyl(2.05, 2.05, 0.06, 32), water, G, 0.5, rz); put(ground, cyl(0.22, 0.34, 1.5, 16), 0xd8d0c0, G, 1.1, rz); put(ground, cyl(0.95, 0.4, 0.26, 24), 0xd8d0c0, G, 1.75, rz); put(ground, cyl(0.85, 0.85, 0.04, 24), water, G, 1.88, rz); put(ground, ball, 0xeaf7fb, G, 2.1, rz, 0.16, 0.4, 0.16);
      for (let i = 0; i < 8; i++) put(ground, ball, 0xeaf7fb, G + Math.cos(i * 0.785) * 0.98, 1.35, rz + Math.sin(i * 0.785) * 0.98, 0.05, 0.42, 0.05); solid(G - 1.9, G + 1.9, rz - 2.2, rz + 2.2); solid(G - 2.3, G + 2.3, rz - 1.6, rz + 1.6);
      const bench = (x, z, s = 1) => { block(ground, 0x9b6b3f, x - 0.9, x + 0.9, 0.42, 0.52, z - 0.25, z + 0.25); block(ground, 0x9b6b3f, x - 0.9, x + 0.9, 0.6, 1.02, z + s * 0.25 - 0.05, z + s * 0.25 + 0.05); for (const q of [-0.7, 0.7]) block(ground, 0x2f3e46, x + q - 0.05, x + q + 0.05, 0, 0.42, z - 0.2, z + 0.2); solid(x - 0.9, x + 0.9, z - 0.3, z + 0.3); };
      for (const x of [G - 20, G - 5.5, G + 5.5, G + 20]) { bench(x, rz - 5.3, 1); bench(x, rz + 5.3, -1); }
      const post = (text, x, z, bg, turn = 0) => { const n = label(text, 2.6, 0.6, bg), k = turn ? -1 : 1; n.position.set(x, 2.1, z + k * 0.06); n.rotation.y = turn; ground.add(n); block(ground, 0x22303a, x - 1.34, x + 1.34, 1.76, 2.44, z - 0.04, z + 0.04); for (const q of [-1.15, 1.15]) block(ground, 0x22303a, x + q - 0.05, x + q + 0.05, 0, 1.8, z - 0.04, z + 0.04); solid(x - 1.3, x + 1.3, z - 0.06, z + 0.06); };
      // the bike shed
      { const x = CAMPUS.land.bikes[0]; flat(ground, 0xc3bcae, x, 80, 13, 9, 0.035); block(ground, 0x2f6b5e, x - 5, x + 5, 2.5, 2.64, 76.4, 80); block(ground, 0x9fb7b0, x - 5, x + 5, 0, 2.5, 76.4, 76.5); for (const q of [-4.9, 0, 4.9]) block(ground, 0x2f3e46, x + q - 0.06, x + q + 0.06, 0, 2.5, 79.8, 79.92);
        const ring = new THREE.TorusGeometry(0.33, 0.04, 6, 18).rotateY(Math.PI / 2); for (let i = 0; i < 7; i++) { const bx = x - 4.2 + i * 1.4, c = [0xc8202f, 0x2467a8, 0xf2a71b, 0x1f8a4c][i % 4]; for (const z of [77.6, 78.6]) put(ground, ring, 0x1c1f22, bx, 0.36, z); block(ground, c, bx - 0.03, bx + 0.03, 0.62, 0.7, 77.7, 78.5); block(ground, c, bx - 0.03, bx + 0.03, 0.36, 0.7, 78, 78.08); block(ground, 0x1c1f22, bx - 0.1, bx + 0.1, 0.8, 0.86, 77.75, 78.05); block(ground, 0x1c1f22, bx - 0.24, bx + 0.24, 0.92, 0.97, 78.45, 78.5); block(ground, c, bx - 0.03, bx + 0.03, 0.66, 0.94, 78.45, 78.5); }
        solid(x - 5, x + 5, 76.3, 79.2); post('Bike shed', x + 2.4, 83, '#2f6b5e'); }
      // the car park
      { const x = CAMPUS.land.cars[0]; flat(ground, 0x6a7177, x, 78, 14, 15, 0.035); for (let i = 0; i < 5; i++) flat(ground, 0xf4f1e8, x - 6 + i * 3, 73.4, 0.12, 4.6, 0.055); [[-4.5, 0x2aa198], [-1.5, 0xf7f7f2], [4.5, 0xc8202f]].forEach(([q, c]) => { const a = x + q; block(ground, c, a - 0.85, a + 0.85, 0.35, 0.95, 71.4, 75.2); block(ground, c, a - 0.75, a + 0.75, 0.95, 1.5, 72.2, 74.2); block(ground, pane, a - 0.78, a + 0.78, 1, 1.42, 72.15, 74.25); for (const z of [72.2, 74.5]) for (const s of [-0.78, 0.78]) put(ground, cyl(0.38, 0.38, 0.2, 14).rotateZ(Math.PI / 2), 0x1c1f22, a + s, 0.38, z); solid(a - 0.9, a + 0.9, 71.3, 75.3); }); post('Car park', x - 3, 84.6, '#1f5f9f'); }
      // the tennis court
      { const [x, z] = CAMPUS.land.tennis; flat(ground, 0x3b7f9e, x, z, 10.4, 15.4, 0.035); for (const [a, b, c, e] of [[-4, -4, -7, 7], [4, 4, -7, 7], [-3, -3, -7, 7], [3, 3, -7, 7], [-4, 4, -7, -7], [-4, 4, 7, 7], [-3, 3, -3.6, -3.6], [-3, 3, 3.6, 3.6], [0, 0, -3.6, 3.6]]) flat(ground, 0xf7f7f2, x + (a + b) / 2, z + (c + e) / 2, b - a + 0.08, e - c + 0.08, 0.06);
        block(ground, 0xf7f7f2, x - 4.4, x + 4.4, 0.92, 1, z - 0.03, z + 0.03); for (let i = 0; i <= 22; i++) block(ground, 0x22303a, x - 4.4 + i * 0.4 - 0.01, x - 4.4 + i * 0.4 + 0.01, 0.1, 0.92, z - 0.01, z + 0.01); for (const y of [0.3, 0.6]) block(ground, 0x22303a, x - 4.4, x + 4.4, y, y + 0.02, z - 0.01, z + 0.01); solid(x - 4.5, x + 4.5, z - 0.1, z + 0.1); post('Tennis court', x, 100.6, '#1f5f7a', Math.PI); }
      // the garden
      { const [x, z] = CAMPUS.land.garden; flat(ground, 0xe0cfa6, x, z + 1, 10, 14, 0.035); for (const [a, b] of [[-3, -3.4], [3, -3.4], [-3, 1], [3, 1]]) { block(ground, 0x7a4f2c, x + a - 1.5, x + a + 1.5, 0, 0.4, z + b - 1, z + b + 1); for (let i = 0; i < 12; i++) { const q = x + a - 1.2 + (i % 6) * 0.48, w = z + b - 0.5 + (i > 5 ? 1 : 0); put(ground, ball, 0x3f8f45, q, 0.5, w, 0.2, 0.2, 0.2); put(ground, ball, [0xe8432e, 0xffd23c, 0xd64f7a, 0xf7f7f2, 0x8a4b9e][(i + (a > 0 ? 2 : 0)) % 5], q, 0.72, w, 0.11, 0.11, 0.11); } solid(x + a - 1.5, x + a + 1.5, z + b - 1, z + b + 1); } bench(x, z + 4.6, 1); post('Garden', x, 101.2, '#1f6b3a', Math.PI); }
      // tables outside the canteen, and the sports field
      for (const x of [G - 30.6, G - 18]) { put(ground, cyl(0.6, 0.6, 0.06, 20), 0xffffff, x, 0.75, 100.2); put(ground, cyl(0.05, 0.05, 2.3), 0x2f3e46, x, 1.15, 100.2); put(ground, new THREE.ConeGeometry(1.3, 0.55, 8), 0xc8202f, x, 2.5, 100.2); for (const s of [-1, 1]) put(ground, cyl(0.2, 0.2, 0.44), 0x9b6b3f, x + s * 0.95, 0.22, 100.2); solid(x - 1.1, x + 1.1, 99.6, 100.8); }
      flat(ground, 0x74b355, G, 123.4, 50, 16.4, 0.035); for (const s of [-1, 1]) { const x = G + s * 24; flat(ground, 0xf7f7f2, x, 123.4, 0.12, 15, 0.055); for (const z of [121.4, 125.4]) block(ground, 0xf7f7f2, x - 0.06, x + 0.06, 0, 2.1, z - 0.06, z + 0.06); block(ground, 0xf7f7f2, x - 0.06, x + 0.06, 2.04, 2.16, 121.4, 125.4); for (const z of [121.4, 125.4]) solid(x - 0.1, x + 0.1, z - 0.1, z + 0.1); }
      for (const z of [115.9, 130.9]) flat(ground, 0xf7f7f2, G, z, 48, 0.12, 0.055); flat(ground, 0xf7f7f2, G, 123.4, 0.12, 15, 0.055); put(ground, ball, 0xf7f7f2, G + 3, 0.2, 121, 0.2, 0.2, 0.2);
      for (const [x, z] of [[G - 44 + 6, 88], [G + 38, 98], [G - 7, 84.9], [G + 13, 101.4]]) { put(ground, cyl(0.06, 0.1, 3.8), 0x2f3e46, x, 1.9, z); put(ground, ball, 0xfff3c4, x, 3.9, z, 0.28, 0.28, 0.28); solid(x - 0.12, x + 0.12, z - 0.12, z + 0.12); }
    }

    // Trees, planted once each and drawn together.
    const trees = [[-50, 90.4, 1], [-26, 95.6, 1.05], [-50, 95.6, 0.9], [-26, 90.4, 0.95], [-79.5, 88, 1.1], [3.5, 96.5, 1], [-79, 122, 1.3], [-70, 127, 1.1], [-73, 117.5, 1], [-6, 121, 1.2], [1, 128, 1.1], [-79, 130, 1], [-44, 72.5, 0.9], [-32, 72.5, 1], [-27.5, 11.5, 1.2], [-16, 11.5, 1], [-27, 21, 1.3], [-21, 21.8, 1], [-32, 15, 1.1], [-6.6, 22, 1.1], [-31.6, 22, 1], ...[-72, -62, -51, -43, -30, -20, -9, 8, 18, 30, 46, 56, 66, 75].flatMap((x, i) => [[x, -22 + (i % 3), 0.9 + (i % 4) * 0.12]]), ...[-70, -58, -46, 9, 21, 31, 45, 57, 69].map((x, i) => [x, 21.5 + (i % 3), 0.9 + (i % 3) * 0.15]), ...[-68, -50, -34, -12, 12, 34, 52, 70].flatMap((x, i) => [[x, -65, 1 + (i % 3) * 0.15], [x + 5, 65, 1 + (i % 2) * 0.2]]), [-41.8, 13, 1], [-57.6, 14, 1.1]];
    const trunks = new THREE.InstancedMesh(cyl(0.16, 0.24, 2.2, 7), C(0x7a5236), trees.length), leaves = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 2), std(0x4f9a48, { flatShading: true }), trees.length * 3), o3 = new THREE.Object3D(), col = new THREE.Color();
    trees.forEach(([x, z, s], i) => {
      o3.rotation.set(0, i, 0); o3.position.set(x, 1.1 * s, z); o3.scale.setScalar(s); o3.updateMatrix(); trunks.setMatrixAt(i, o3.matrix); solid(x - 0.3, x + 0.3, z - 0.3, z + 0.3);
      [[0, 3.1, 0, 1.5], [0.8, 2.6, 0.4, 1.05], [-0.7, 2.7, -0.5, 1.1]].forEach(([a, b, c, r], k) => { o3.position.set(x + a * s, b * s, z + c * s); o3.scale.setScalar(r * s); o3.updateMatrix(); leaves.setMatrixAt(i * 3 + k, o3.matrix); leaves.setColorAt(i * 3 + k, col.setHSL(0.29 + (i % 4) * 0.012, 0.42, 0.62 + (k + i % 3) * 0.06)); });
    });
    for (const m of [trunks, leaves]) { m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); }

    // ---------- street things ----------
    const street = new THREE.Group(); scene.add(street);
    for (const [rz] of ROADS) for (const [x, z] of [[-66, -4.7], [-50, 4.7], [-30, -4.7], [-12, 4.7], [14, -4.7], [28, 4.7], [48, -4.7], [66, 4.7]]) { put(street, cyl(0.06, 0.1, 4.6), 0x2f3e46, x, 2.3, rz + z); block(street, 0x2f3e46, x - 0.06, x + 0.06, 4.55, 4.65, rz + Math.min(z, z * 0.72), rz + Math.max(z, z * 0.72)); put(street, ball, 0xfff3c4, x, 4.5, rz + z * 0.72, 0.22, 0.14, 0.3); solid(x - 0.12, x + 0.12, rz + z - 0.12, rz + z + 0.12); }
    put(street, cyl(0.38, 0.38, 1.35, 18), 0xc8202f, 33.6, 0.72, -5.2); put(street, cyl(0.44, 0.44, 0.14, 18), 0xc8202f, 33.6, 1.45, -5.2); block(street, 0x1c1f22, 33.4, 33.8, 1.12, 1.18, -4.84, -4.8); solid(33.2, 34, -5.6, -4.8); // postbox
    for (const [x, z] of [[-5, 7.6], [-33.5, -36.4]]) { block(street, 0xc8202f, x, x + 0.9, 0, 0.3, z, z + 0.9); block(street, 0xc8202f, x, x + 0.9, 2.2, 2.5, z, z + 0.9); block(street, glass, x + 0.08, x + 0.82, 0.3, 2.2, z + 0.08, z + 0.82); for (const a of [0.04, 0.86]) for (const b of [0.04, 0.86]) block(street, 0xc8202f, x + a - 0.05, x + a + 0.05, 0.3, 2.2, z + b - 0.05, z + b + 0.05); solid(x, x + 0.9, z, z + 0.9); } // phone boxes
    const spots = [[-3.7, 2.5, 'post', 'Read your post'], [2.6, 2.6, 'money', 'Plan your money'], [-3.2, -2.7, 'repairs', 'Phone about a repair']].map(([x, z, part, say]) => ({ kind: 'home', part, say, x: -48 + x, z: -13.5 + z })); spots.push(...shops, { kind: 'sos', say: 'Practise a 999 call', x: -4.55, z: 7.6 }, { kind: 'sos', say: 'Practise a 999 call', x: -33.05, z: -36.6 }); spots.push({ kind: 'train', say: 'Catch a train', x: -7.6, z: -58.9 });
    for (const [at, [x, rz, s]] of Object.entries(STOPS)) { // bus stops
      const Z = (a, b) => [Math.min(rz + s * a, rz + s * b), Math.max(rz + s * a, rz + s * b)], name = PLOTS.find(p => p.id === at).land;
      block(street, 0x2f3e46, x - 2, x + 2, 2.4, 2.5, ...Z(6.6, 8.2)); block(street, glass, x - 2, x + 2, 0.3, 2.4, ...Z(8.1, 8.16)); for (const q of [-1.9, 1.9]) block(street, 0x2f3e46, x + q - 0.05, x + q + 0.05, 0, 2.4, ...Z(8.05, 8.15)); block(street, 0xc8202f, x - 1.3, x + 1.3, 0.5, 0.58, ...Z(7.6, 8)); const c = Z(7.6, 8.2); solid(x - 2, x + 2, c[0], c[1]);
      const b = label('Bus stop: ' + name, 3.8, 0.42, '#c8202f'); b.position.set(x, 2.75, rz + s * 6.6); b.rotation.y = s > 0 ? Math.PI : 0; street.add(b); spots.push({ kind: 'stop', at, name, x, z: rz + s * 6.9, side: s });
    }
    for (const [at, [x, rz, s]] of Object.entries(BOARDS)) { // signs to read
      const z = rz + s * 8.45, sign = Life.SIGNS.find(k => k.at === at), b = label(sign.title, 1.5, 0.95, '#fffbe8', '#14261f', 'Read me'); b.position.set(x, 1.5, z - s * 0.06); b.rotation.y = s > 0 ? Math.PI : 0; street.add(b);
      block(street, 0x5a3f22, x - 0.82, x + 0.82, 0.95, 2.05, z - 0.04, z + 0.04); for (const q of [-0.7, 0.7]) block(street, 0x5a3f22, x + q - 0.05, x + q + 0.05, 0, 0.95, z - 0.05, z + 0.05); solid(x - 0.85, x + 0.85, z - 0.1, z + 0.1); spots.push({ kind: 'sign', id: sign.id, title: sign.title, x, z: z - s * 0.8 });
    }

    // Houses all round, so the town goes on.
    const row = [[0xc9674b, 0xf3efe6], [0xe9dfc8, 0x2467a8], [0xa8553f, 0xe0a21b], [0xdcc3a5, 0x1f8a4c]];
    const homes = new THREE.Group(); scene.add(homes);
    const roofGeo = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-3.4, 0), new THREE.Vector2(3.4, 0), new THREE.Vector2(0, 2.2)]), { depth: 6, bevelEnabled: false });
    for (const s of [-1, 1]) for (let i = 0; i < 31; i++) {
      const x = -90 + i * 6, z = s * 75 + (s > 0 && x < CAMPUS.x1 + 5 ? 66 : 0), [a, b] = row[(i * 5 + (s > 0 ? 1 : 0)) % 4], f = z - s * 3.05;
      put(homes, box, a, x, 2.6, z, 6, 5.2, 6); put(homes, roofGeo, i % 3 ? 0x6b4a46 : 0x54606a, x - 3, 5.2, z).rotation.y = Math.PI / 2;
      put(homes, box, b, x - 1.5, 1.05, f, 1.1, 2.1, 0.1); for (const [q, y] of [[1.1, 1.5], [1.1, 3.9], [-1.5, 3.9]]) { put(homes, box, 0xf7f4ec, x + q, y, f, 1.6, 1.4, 0.08); put(homes, box, pane, x + q, y, f, 1.35, 1.15, 0.14); }
    }
    const hill = std(0x7fb56a); for (const [x, z, r] of [[-120, -140, 44], [-35, -165, 56], [70, -155, 48], [150, -95, 40], [-160, -55, 42], [145, 105, 48], [40, 222, 54], [-165, 165, 48], [175, 10, 34], [-180, 35, 36]]) { const h = put(ground, ball, hill, x, -8, z, r, r * 0.5, r); h.castShadow = false; }

    // ---------- traffic: it keeps left, and stops for you ----------
    const wheel = cyl(0.42, 0.42, 0.24, 14).rotateX(Math.PI / 2);
    function vehicle(kind, x, dir, rz = 0) {
      const g = new THREE.Group(), L = kind === 'bus' ? 4 : 2, red = 0xc8202f, c = kind === 'bus' ? red : kind;
      if (kind === 'bus') { block(g, c, -L, L, 0.35, 4, -1.15, 1.15); for (const y of [1.45, 2.9]) for (const s of [-1, 1]) for (let i = 0; i < 5; i++) block(g, pane, -3.7 + i * 1.5, -2.4 + i * 1.5, y, y + 0.75, s * 1.17 - 0.02, s * 1.17 + 0.02); block(g, pane, L - 0.02, L + 0.03, 1.1, 2.2, -1, 1); block(g, pane, L - 0.02, L + 0.03, 2.8, 3.7, -1, 1);
        const n = label('12  Town Centre', 1.9, 0.42, '#1c1f22', '#ffd23c'); n.position.set(L + 0.04, 2.5, 0); n.rotation.y = Math.PI / 2; g.add(n); }
      else { block(g, c, -L, L, 0.35, 0.95, -0.85, 0.85); block(g, c, -1.1, 0.9, 0.95, 1.5, -0.75, 0.75); block(g, pane, -1.02, 0.94, 1, 1.42, -0.78, 0.78); }
      for (const a of [-0.62, 0.62]) for (const s of [-1, 1]) put(g, wheel, 0x1c1f22, a * L, 0.42, s * (kind === 'bus' ? 1.05 : 0.78));
      for (const s of [-1, 1]) put(g, ball, 0xfff3c4, L, 0.7, s * 0.6, 0.06, 0.14, 0.14);
      const z = rz + (dir > 0 ? -2 : 2); g.position.set(x, 0, z); g.rotation.y = dir > 0 ? 0 : Math.PI; scene.add(g);
      const b = solid(x - L, x + L, z - 1.1, z + 1.1); return { g, b, L, dir, z, v: 0, x, top: kind === 'bus' ? 6 : 7.5 };
    }
    const traffic = [vehicle('bus', -60, 1), vehicle(0x2467a8, 50, -1), vehicle(0xf0d33a, 10, 1), vehicle(0x4f7f57, -30, -1), vehicle(0xc8202f, -50, 1, S), vehicle(0xf7f7f2, 40, -1, S), vehicle('bus', 90, -1, S), vehicle(0x4a3572, 20, 1, M), vehicle(0x2aa198, -60, -1, M), vehicle('bus', -100, 1, M)];
    function drive(dt, me) {
      for (const c of traffic) {
        let gap = 99; const see = (x, z, r) => { const a = (x - c.x) * c.dir - c.L - r; if (Math.abs(z - c.z) < 1.9 && a > -c.L * 2 && a < gap) gap = a; };
        see(me.x, me.z, 0.4); traffic.forEach(o => { if (o !== c && o.z === c.z) see(o.x, o.z, o.L); });
        const want = gap < 2.5 ? 0 : Math.min(c.top, (gap - 2.5) * 1.4);
        c.v += Math.max(-14 * dt, Math.min(3 * dt, want - c.v)); if (c.v < 0.02 && !want) c.v = 0;
        c.x += c.v * c.dir * dt; if (c.x * c.dir > 135) c.x = -135 * c.dir;
        c.g.position.x = c.x; c.b.x0 = c.x - c.L; c.b.x1 = c.x + c.L;
      }
    }

    // ---------- people in the street ----------
    const LOOKS = [
      { name: 'Marta', voice: 'f', skin: 0xf0c3a0, hair: 0xd9a441, head: 'long', top: 0xd64f7a, legs: 0x2b2d42 }, { name: 'Kofi', voice: 'm', skin: 0x4a2f22, hair: 0x15100d, head: 'short', top: 0xf2a71b, legs: 0x3d405b },
      { name: 'Yasmin', voice: 'f', skin: 0xc68e62, hair: 0x8a4b9e, head: 'scarf', top: 0x5b2a52, legs: 0x1c1f22 }, { name: 'Harpreet', voice: 'm', skin: 0xa8703f, hair: 0xe0701b, head: 'turban', top: 0x2467a8, legs: 0x4b5358 },
      { name: 'Bill', voice: 'm', skin: 0xf4cdb0, hair: 0x7c8a5c, head: 'cap', top: 0x5f7d4a, legs: 0x6b5138 }, { name: 'Mei', voice: 'f', skin: 0xeec39a, hair: 0x15100d, head: 'bun', top: 0x2aa198, legs: 0x22303a },
      { name: 'Tom', voice: 'm', skin: 0xf0c3a0, hair: 0xb5651d, head: 'short', top: 0x1f8a4c, legs: 0x2b3440 }, { name: 'Aisha', voice: 'f', skin: 0x8d5a3b, hair: 0x2aa198, head: 'scarf', top: 0xc8202f, legs: 0x22303a },
      { name: 'Viktor', voice: 'm', skin: 0xf4cdb0, hair: 0x8a8f94, head: 'short', top: 0x4a3572, legs: 0x4b5358 }, { name: 'Zofia', voice: 'f', skin: 0xf4cdb0, hair: 0x7a3b1d, head: 'long', top: 0x3a86c8, legs: 0x5b2a52 },
      { name: 'Ravi', voice: 'm', skin: 0x8d5a3b, hair: 0x15100d, head: 'cap', top: 0xe8432e, legs: 0x3d405b }, { name: 'Ama', voice: 'f', skin: 0x4a2f22, hair: 0x15100d, head: 'bun', top: 0xe0a21b, legs: 0x22303a },
    ];
    const STUDENTS = [{ name: 'Leila', voice: 'f', skin: 0xc68e62, hair: 0x5b2a52, head: 'scarf', top: 0xf2a71b, legs: 0x22303a }, { name: 'Mateo', voice: 'm', skin: 0xb97d50, hair: 0x15100d, head: 'short', top: 0x1f8a4c, legs: 0x3d405b }, { name: 'Chloe', voice: 'f', skin: 0xf4cdb0, hair: 0xb5651d, head: 'bun', top: 0x3a86c8, legs: 0x2b2d42 }, { name: 'Idris', voice: 'm', skin: 0x4a2f22, hair: 0x15100d, head: 'cap', top: 0xc8202f, legs: 0x4b5358 }, { name: 'Linh', voice: 'f', skin: 0xeec39a, hair: 0x15100d, head: 'long', top: 0x7a4a9a, legs: 0x22303a }];
    LOOKS.push(...STUDENTS.map(s => ({ ...s, campus: true })));
    const paths = [[-70, 6, -6.1, 1.2], [-8, 72, -6.6, -1.1], [-70, 8, 6.1, -1.3], [-4, 72, 5.9, 1], [-62, 8, S - 6.1, 1.25], [-6, 62, S - 5.8, 0.95], [-62, 8, S + 6, -1.1], [-4, 62, S + 5.9, 1.2], [-62, 8, M - 6, 1.1], [-6, 62, M - 5.9, -1.2], [-62, 6, M + 6.1, 1.15], [-6, 62, M + 5.9, 1], [-78, -40, 86.2, 1.15], [-36, 3, 86.4, -1.1], [-66, -31, 99.1, 1.05], [-30, -6, 99.1, -1.2], [-72, -6, 113.8, 1.1]];
    const walkers = LOOKS.map((l, i) => { const m = makePerson(l), [a, b, z, v] = paths[i]; scene.add(m); return { ...l, model: m, a, b, z, home: z, x: a + (b - a) * ((i * 0.37 + 0.2) % 1), v, dir: Math.sign(v), walk: 0, street: true }; });
    // The yellow mark over someone who wants to talk to you.
    const mark = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#ffd23c'; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.lineWidth = 8; g.strokeStyle = '#14261f'; g.stroke(); g.fillStyle = '#14261f'; g.font = '800 88px Lexend, Verdana, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 64, 70); const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c) })); m.scale.setScalar(0.62); m.visible = false; scene.add(m); return m; })();
    function stroll(dt, me, talking) {
      let called = null;
      for (const w of walkers) {
        const dx = me.x - w.x, dz = me.z - w.z, far = Math.hypot(dx, dz), m = w.model; let near = far < 2.3 || talking === w || w.stay, speed = Math.abs(w.v), yaw;
        if (w.event && !near) { speed = 2.7; w.x += dx / far * speed * dt; w.z += dz / far * speed * dt; yaw = Math.atan2(dx, dz); } // coming to talk to you
        else if (near) yaw = Math.atan2(dx, dz);
        else if (Math.abs(w.z - w.home) > 0.06) { const s = Math.sign(w.home - w.z); w.z += s * Math.min(Math.abs(w.home - w.z), speed * dt); yaw = s > 0 ? 0 : Math.PI; }
        else { w.x += speed * w.dir * dt; if (w.x > w.b) w.dir = -1; if (w.x < w.a) w.dir = 1; yaw = w.dir * Math.PI / 2; }
        if (w.event) called = w;
        m.visible = far < 70; m.rotation.y += Math.atan2(Math.sin(yaw - m.rotation.y), Math.cos(yaw - m.rotation.y)) * Math.min(1, dt * 6); m.position.set(w.x, 0.07, w.z);
        if (m.visible) pose(m, dt, near ? 0 : speed);
      }
      mark.visible = !!called; if (called) mark.position.set(called.x, 2.4, called.z);
    }

    // Join everything that never moves into one mesh for each material, so there is far less to draw.
    function bake(group) {
      const sets = new Map(); group.updateMatrix();
      for (const m of [...group.children]) {
        if (!m.isMesh || m.isInstancedMesh || m.material.map) continue;
        m.updateMatrix(); const key = m.material.uuid + m.castShadow; if (!sets.has(key)) sets.set(key, []); sets.get(key).push(m);
      }
      for (const list of sets.values()) {
        const pos = [], nor = [];
        for (const m of list) { const g = (m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone()).applyMatrix4(m.matrix); for (const v of g.attributes.position.array) pos.push(v); for (const v of g.attributes.normal.array) nor.push(v); group.remove(m); }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
        const o = new THREE.Mesh(g, list[0].material); o.castShadow = list[0].castShadow; o.receiveShadow = true; group.add(o);
      }
    }
    [ground, street, homes, ...places.flatMap(p => [p.high, p.low, p.inner]), ...traffic.map(t => t.g)].forEach(bake);

    // Moving round solid things: push a circle out of each box it touches.
    function push(p, r) {
      for (let k = 0; k < 3; k++) for (const b of boxes) {
        const nx = Math.max(b.x0, Math.min(p.x, b.x1)), nz = Math.max(b.z0, Math.min(p.z, b.z1)); let dx = p.x - nx, dz = p.z - nz; const d = Math.hypot(dx, dz);
        if (d >= r) continue;
        if (d > 1e-6) { p.x = nx + dx / d * r; p.z = nz + dz / d * r; } else { const a = [p.x - b.x0, b.x1 - p.x, p.z - b.z0, b.z1 - p.z], m = a.indexOf(Math.min(...a)); if (m === 0) p.x = b.x0 - r; else if (m === 1) p.x = b.x1 + r; else if (m === 2) p.z = b.z0 - r; else p.z = b.z1 + r; }
      }
      p.x = Math.max(-LIMIT.x, Math.min(LIMIT.x, p.x)); p.z = Math.max(LIMIT.z0, Math.min(LIMIT.z1, p.z));
    }

    // Lift a building's walls when you are in it, or when it stands between you and the camera.
    function reveal(dt, me, eye) {
      prune(dt, me, eye);
      for (const b of places) {
        b.root.visible = Math.abs(b.x - me.x) - b.w / 2 < (coarse ? 75 : 105) && Math.abs(b.z - me.z) < (coarse ? 80 : 115); const inside = me.x > b.x0 && me.x < b.x1 && me.z > b.z0 && me.z < b.z1;
        let hide = inside || (eye.y < b.top + 2 && eye.x > b.x0 - 0.4 && eye.x < b.x1 + 0.4 && eye.z > b.z0 - 2.2 && eye.z < b.z1 + 2.2); // the camera is in the building, or under its canopy
        for (let i = 0; !hide && i <= 16; i++) { const t = i / 16, x = me.x + (eye.x - me.x) * t, y = me.y + (eye.y - me.y) * t, z = me.z + (eye.z - me.z) * t; hide = y < b.top + 2 && x > b.x0 - 0.4 && x < b.x1 + 0.4 && z > b.z0 - 0.4 && z < b.z1 + 0.4; }
        b.wait = hide === !b.high.visible ? 0 : b.wait + dt;
        if (b.wait > (hide ? 0.06 : 0.5)) { b.high.visible = !hide; b.wait = 0; }
        const see = inside && !b.high.visible; if (b.inner.visible !== see) { b.inner.visible = see; b.people.forEach(p => { p.model.visible = see; }); }
      }
    }

    const within = (p, a = 0) => places.find(b => b.open && p.x > b.x0 - a && p.x < b.x1 + a && p.z > b.z0 - a && p.z < b.z1 + a);

    // The same for treetops, which otherwise fill the screen.
    const crowns = trees.map(([x, z, s], i) => ({ x, z, s, off: false, wait: 0, own: [0, 1, 2].map(k => { const m = new THREE.Matrix4(); leaves.getMatrixAt(i * 3 + k, m); return m; }) })), none = new THREE.Matrix4().makeScale(0, 0, 0);
    function prune(dt, me, eye) {
      crowns.forEach((c, i) => {
        const dx = eye.x - me.x, dz = eye.z - me.z, t = Math.max(0, Math.min(1.15, ((c.x - me.x) * dx + (c.z - me.z) * dz) / (dx * dx + dz * dz))), y = me.y + (eye.y - me.y) * t;
        const off = t > 0 && y > 1.2 * c.s && y < 5 * c.s && Math.hypot(c.x - me.x - dx * t, c.z - me.z - dz * t) < 1.9 * c.s;
        c.wait = off === c.off ? 0 : c.wait + dt; if (c.wait <= (off ? 0.05 : 0.5)) return;
        c.off = off; c.wait = 0; c.own.forEach((m, k) => leaves.setMatrixAt(i * 3 + k, off ? none : m)); leaves.instanceMatrix.needsUpdate = true;
      });
    }

    // ---------- map ----------
    // The whole town, or (near = true) only the part round the player. Landmarks have names. Places you can go into show a question mark.
    // On the campus, the map shows its buildings, which only have letters. Names are always at least 14 pixels high on the screen.
    function drawMap(cv, me, near) {
      const dpr = Math.min(2, devicePixelRatio || 1), W = Math.round(cv.clientWidth * dpr), H = Math.round(cv.clientHeight * dpr); if (!W || !H) return; if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      const g = cv.getContext('2d'), there = onCampus(me), small = cv.clientWidth < 300, k = near ? (small ? 5.4 : 6.6) * dpr : there ? Math.min(W / 128, H / 76) : Math.min(W / 160, H / 150), cx = near ? me.x : there ? -21 : 0, cy = near ? me.z : there ? 98 : 10, wide = (CAMPUS.x1 - CAMPUS.x0) * k;
      const X = x => W / 2 + (x - cx) * k, Z = z => H / 2 + (z - cy) * k, big = (small ? 14 : near ? 15.5 : Math.max(15, Math.min(20, k / dpr * 2.7))) * dpr, least = 13.5 * dpr, font = s => { g.font = `800 ${s}px Lexend, Verdana, sans-serif`; };
      g.textAlign = 'center'; g.textBaseline = 'middle';
      const text = (t, x, z, w) => { const words = t.split(' '); let s = big; font(s); while (s > least && Math.max(...words.map(q => g.measureText(q).width)) > w) font(s -= 0.5 * dpr); words.forEach((q, i) => g.fillText(q, x, z + (i - (words.length - 1) / 2) * s * 1.12)); };
      const arrow = (x, z) => { g.save(); g.translate(X(x), Z(z)); g.scale(dpr * 0.8, dpr * 0.8); g.rotate(Math.PI - me.yaw); g.fillStyle = '#ffd23c'; g.strokeStyle = '#14261f'; g.lineWidth = 6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(0, -20); g.lineTo(14, 14); g.lineTo(0, 7); g.lineTo(-14, 14); g.closePath(); g.stroke(); g.fill(); g.restore(); };
      g.fillStyle = '#b9dba3'; g.fillRect(0, 0, W, H);
      g.fillStyle = '#e6e0d3'; for (const x of LANES) g.fillRect(X(x - 2.5), Z(S), 5 * k, (M - S) * k); g.fillRect(X(CAMPUS.gate - 2.5), Z(M), 5 * k, 26 * k);
      if (there) { // the campus has its own map, which you see when you are there
        g.fillStyle = '#a5cf8b'; g.fillRect(X(CAMPUS.x0), Z(68), wide, 64 * k); g.fillStyle = '#ece5d6'; g.fillRect(X(CAMPUS.x0), Z(84), wide, 18 * k); g.fillRect(X(CAMPUS.gate - 3), Z(68), 6 * k, 17 * k);
        for (const [c, x, z, w, h] of [['#8b9297', -9, 70.5, 14, 13.5], ['#2f6b5e', -78, 76, 10, 5], ['#3b7f9e', -4.7, 101.3, 10.4, 15.4], ['#e0a9b8', -81, 102, 10, 14], ['#5b9a40', -63, 115.2, 50, 16.4]]) { g.fillStyle = c; g.fillRect(X(x), Z(z), w * k, h * k); } g.fillStyle = '#5fb7d4'; g.beginPath(); g.arc(X(-38), Z(93), 2.4 * k, 0, 7); g.fill();
      }
      for (const [rz, name] of ROADS) { g.fillStyle = '#e6e0d3'; g.fillRect(0, Z(rz - 9), W, 18 * k); g.fillStyle = '#8b9297'; g.fillRect(0, Z(rz - 4), W, 8 * k); g.fillStyle = '#fff'; font(big); if (near) for (const q of [0.2, 0.8]) g.fillText(name, W * q, Z(rz)); else for (const x of [-57, 57]) g.fillText(name, X(x), Z(rz)); }
      g.fillStyle = '#5b9a40'; g.fillRect(X(-34), Z(9.5), 30 * k, 14 * k); g.fillStyle = '#5fb7d4'; g.beginPath(); g.ellipse(X(-13.2), Z(20), 3 * k, 1.8 * k, 0, 0, 7); g.fill(); g.fillStyle = '#d8b98a'; g.fillRect(X(43), Z(-18), 32 * k, 9 * k);
      for (const b of places) { if (b.block && !there) continue; g.fillStyle = b.row ? '#c9b8a4' : b.info ? '#fff5d1' : b.sign; g.fillRect(X(b.x0), Z(b.z0), b.w * k, 9 * k); if (b.info) { g.strokeStyle = '#14261f'; g.lineWidth = 2 * dpr; g.strokeRect(X(b.x0), Z(b.z0), b.w * k, 9 * k); g.fillStyle = '#14261f'; font(big * 1.3); g.fillText(b.block || '?', X(b.x), Z(b.z)); } else if (b.land) { g.fillStyle = '#fff'; text(b.map || b.land, X(b.x), Z(b.z), (Math.min(b.w, 20) - 0.6) * k); } }
      g.fillStyle = '#fff'; text('Park', X(-24), Z(14), 20 * k); g.fillStyle = '#14261f'; text('Market', X(59), Z(-13.5), 30 * k);
      if (there) { g.fillStyle = '#fff'; text('Car park', X(-2), Z(77), 13 * k); text('Bikes', X(-73), Z(78.5), 9 * k); text('Tennis', X(0.5), Z(109), 9.6 * k); text('Field', X(-38), Z(123.4), 40 * k); g.fillStyle = '#14261f'; text('Garden', X(-76), Z(109), 9.6 * k); }
      else { g.fillStyle = '#fff5d1'; g.fillRect(X(CAMPUS.x0), Z(68), wide, 64 * k); g.strokeStyle = '#14261f'; g.lineWidth = 2 * dpr; g.strokeRect(X(CAMPUS.x0), Z(68), wide, 64 * k); g.fillStyle = '#14261f'; font(big * 1.6); g.fillText('?', X(CAMPUS.gate), Z(76)); }
      if (near) { g.fillStyle = '#e0a400'; for (const s of spots) if (s.kind === 'word' && !s.off) { g.beginPath(); g.arc(X(s.x), Z(s.z), Math.max(k * 0.85, 4.5 * dpr), 0, 7); g.fill(); } }
      g.fillStyle = '#c8202f'; for (const s of spots) if (s.kind === 'stop') { g.beginPath(); g.arc(X(s.x), Z(s.z), Math.max(k * 1.3, 5 * dpr), 0, 7); g.fill(); }
      arrow(me.x, me.z);
    }

    // Which place with a name did they press on the big map? x, y = where, in CSS pixels. Places with a question mark give nothing: learners have to ask the way.
    const NAMED = [...places.filter(b => b.land && !b.row && !b.info).map(b => ({ id: b.id, name: b.id === 'home' ? 'your home' : 'the ' + (b.id === 'cafe' ? 'café' : b.land.toLowerCase()), x0: b.x0, x1: b.x1, z0: b.z0, z1: b.z1, to: [b.door.x, b.rz + b.side * 7.4, b.side > 0 ? 0 : Math.PI] })), { id: 'park', name: 'the park', x0: -34, x1: -4, z0: 9.5, z1: 23.5, to: [-19, 7.6, 0] }, { id: 'market', name: 'the market', x0: 43, x1: 75, z0: -18, z1: -9, to: [47.4, -10.8, Math.PI] }];
    function mapHit(cv, me, x, y) {
      if (onCampus(me)) return null; const W = cv.clientWidth, H = cv.clientHeight, k = Math.min(W / 160, H / 150), X = (x - W / 2) / k, Z = (y - H / 2) / k + 10; return NAMED.find(b => X >= b.x0 && X <= b.x1 && Z >= b.z0 && Z <= b.z1) || null;
    }

    // Set the town up for a photograph, and give back what puts it right again.
    function stage(kind) {
      const spots = { park: [[-22.35, 17.7, Math.PI, 1], [-17.6, 16.1, 1.9], [-21.65, 17.7, 2.8, 1], [-16.4, 16.3, -1.5], [-24.4, 17.7, 3.4, 1], [-19.2, 19.6, -1.2]], street: [[-13, -6.3, 0.6], [-6, -5.8, 1.6], [-4.7, -5.8, -1.5], [2, -7, 1.6], [5.5, -6.2, -1.5], [-16, -6.8, 1.2]],
        tennis: [[-1.4, 113.4, Math.PI], [1.2, 104.4, 0], [-6.6, 107.6, 1.5], [-6.6, 109, 1.7]], garden: [[-76.45, 112.42, Math.PI, 1], [-75.6, 112.42, Math.PI, 1], [-75.9, 106.6, -2.16]] }[kind], arms = walkers.map(w => w.model.userData.arms.map(a => a.rotation.x)), props = [];
      walkers.forEach((w, i) => { const s = spots[i]; w.model.visible = !!s; if (s) { w.model.position.set(s[0], s[3] ? -0.22 : 0.07, s[1]); w.model.rotation.y = s[2]; w.model.userData.legs[0].rotation.x = kind === 'street' && i % 2 ? 0.4 : 0; w.model.userData.legs[1].rotation.x = kind === 'street' && i % 2 ? -0.4 : 0; if (s[3]) w.model.userData.legs.forEach(l => { l.rotation.x = -1.45; }); } });
      if (kind === 'tennis') { [0, 1].forEach(i => { const u = walkers[i].model.userData, r = new THREE.Group(); u.arms[1].rotation.x = -1.5; r.position.set(0, -0.5, 0); put(r, cyl(0.02, 0.02, 0.34), 0x22303a, 0, -0.17, 0); put(r, new THREE.TorusGeometry(0.15, 0.02, 6, 20), 0xc8202f, 0, -0.48, 0); u.arms[1].add(r); props.push(r); u.legs[0].rotation.x = 0.35; u.legs[1].rotation.x = -0.35; }); props.push(put(scene, ball, 0xd9f23c, -0.4, 1.75, 107.6, 0.09, 0.09, 0.09)); }
      if (kind === 'garden') { const u = walkers[2].model.userData, c = new THREE.Group(); u.arms[1].rotation.x = -0.9; c.position.set(0, -0.55, 0); put(c, cyl(0.13, 0.11, 0.24), 0x2f8f6b, 0, -0.1, 0); const s = put(c, cyl(0.02, 0.02, 0.34), 0x2f8f6b, 0, -0.1, 0.22); s.rotation.x = 1; u.arms[1].add(c); props.push(c); }
      const high = places.map(p => p.high.visible), seen = places.map(p => p.root.visible); mark.visible = false; places.forEach(p => { p.high.visible = p.root.visible = true; });
      if (kind === 'street') [6, 22, -9, 14].forEach((x, i) => { traffic[i].g.position.x = x; });
      return () => { props.forEach(p => p.removeFromParent()); walkers.forEach((w, i) => { w.model.visible = true; w.model.userData.arms.forEach((a, k) => { a.rotation.x = arms[i][k]; }); }); places.forEach((p, i) => { p.high.visible = high[i]; p.root.visible = seen[i]; }); traffic.forEach(c => { c.g.position.x = c.x; }); };
    }

    // ---------- a headscarf ----------
    // Three pieces of cloth, made once and shared: a hood that frames the whole face, a soft rolled edge round the face, and a drape that falls over the shoulders.
    var scarf; // var, because people are made before this line is reached
    function scarfParts() {
      if (scarf) return scarf; const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
      // A sheet of cloth from a grid of points. It joins up all the way round. f(u, v): u goes round from 0 to 1, v goes from one edge to the other.
      const cloth = (nu, nv, f) => { const pos = [], idx = []; for (let j = 0; j <= nv; j++) for (let i = 0; i < nu; i++) pos.push(...f(i / nu, j / nv)); for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * nu + i, b = j * nu + (i + 1) % nu, c = a + nu, d = b + nu; idx.push(a, c, b, b, c, d); } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; };
      // The head is 0.215 wide and 0.235 high. The angle is measured from the nose, so the opening is an oval: the forehead, the cheeks and the chin all touch the cloth.
      const open = p => 0.95 - 0.07 * Math.sin(p) + 0.03 * Math.cos(2 * p), at = (p, a, r) => { const q = Math.sin(a); return [0.215 * r * q * Math.cos(p), 0.235 * r * q * Math.sin(p), 0.215 * r * Math.cos(a)]; };
      const hood = cloth(36, 14, (u, v) => { const p = u * Math.PI * 2, a = open(p) + (Math.PI - open(p)) * v, r = 1.02 + 0.13 * smooth(0, 0.3, v) + 0.012 * Math.sin(p * 2 + v * 9) * smooth(0.1, 0.4, v) * (1 - v); return at(p, a, r); });
      const edge = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 28 }, (_, i) => { const p = i / 28 * Math.PI * 2; return new THREE.Vector3(...at(p, open(p), 1.03)); }), true), 56, 0.014, 7, true);
      // The drape: close to the neck in front, straight down from the back of the head, wide enough for the shoulders, and longest in the middle of the chest.
      const drape = cloth(44, 12, (u, v) => {
        const p = u * Math.PI * 2, x = Math.cos(p), z = Math.sin(p), front = Math.max(0, z), back = Math.max(0, -z), hem = -0.36 - 0.2 * front ** 1.5 - 0.13 * back ** 1.5, top = -0.06 - 0.09 * front, y = top + (hem - top) * v;
        const wide = smooth(-0.16, -0.36, y) , rx = 0.205 + 0.075 * wide, rz = (z > 0 ? 0.165 + 0.055 * smooth(-0.15, -0.34, y) : 0.232 - 0.006 * wide), fold = 1 + 0.035 * Math.sin(p * 9 + v * 2.2) * smooth(0.15, 0.9, v);
        return [x * rx * fold, y, z * rz * fold];
      });
      // One end of the cloth goes under the chin and over the shoulder.
      const wrap = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.2, -0.06, 0.02], [-0.135, -0.18, 0.1], [-0.02, -0.245, 0.145], [0.11, -0.285, 0.14], [0.205, -0.315, 0.06], [0.215, -0.32, -0.05]].map(q => new THREE.Vector3(...q))), 30, 0.05, 10);
      return (scarf = { hood, edge, drape, wrap });
    }

    var beard; // a sheet that follows the jaw from ear to ear, below the mouth
    function beardShape() {
      if (beard) return beard; const nu = 26, nv = 8, pos = [], idx = [];
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = (i / nu - 0.5) * 3.5, v = j / nv, c = Math.cos(a), side = Math.min(1, Math.abs(a) / 1.75), top = -0.128 + 0.15 * side ** 2, y = top + (-0.272 + 0.09 * side ** 2 - top) * v, r = 0.215 * Math.sqrt(Math.max(0.02, 1 - (Math.max(-0.215, y) / 0.235) ** 2)), puff = 0.004 + (0.004 + 0.05 * Math.sin(Math.PI * Math.min(1, v * 1.05))) * (1 - side ** 3); pos.push(Math.sin(a) * (r + puff), y, c * (r + puff) + (v === 1 ? -0.01 : 0)); }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
      beard = new THREE.BufferGeometry(); beard.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); beard.setIndex(idx); beard.computeVertexNormals(); return beard;
    }

    // ---------- making a person ----------
    function makePerson(o) {
      const g = new THREE.Group(), body = new THREE.Group(), skin = std(o.skin, { roughness: 0.6 }), hair = std(o.hair), top = std(o.top), legs = std(o.legs), dark = C(0x1c1512);
      const torso = put(body, new THREE.CapsuleGeometry(0.23, 0.36, 6, 14), top, 0, 1.03, 0, 1.08, 1, 0.8); torso.receiveShadow = false;
      const limb = (geo, m, x, y, end) => { const j = new THREE.Group(); j.position.set(x, y, 0); put(j, geo, m, 0, -geo.parameters.height / 2 - 0.03, 0); end(j); (y > 1 ? body : g).add(j); return j; };
      const armG = new THREE.CapsuleGeometry(0.07, 0.38, 4, 8), legG = new THREE.CapsuleGeometry(0.095, 0.5, 4, 8); armG.parameters.height = 0.4; legG.parameters.height = 0.6;
      const arms = [-1, 1].map(s => { const a = limb(armG, top, s * 0.31, 1.27, j => put(j, ball, skin, 0, -0.5, 0, 0.075, 0.085, 0.075)); a.rotation.z = s * 0.1; return a; });
      const lg = [-1, 1].map(s => limb(legG, legs, s * 0.12, 0.78, j => put(j, ball, dark, 0, -0.71, 0.05, 0.1, 0.07, 0.17)));
      put(body, cyl(0.075, 0.085, 0.14), skin, 0, 1.45, 0);
      const h = new THREE.Group(); h.position.y = 1.67; body.add(h);
      put(h, ball, skin, 0, 0, 0, 0.215, 0.235, 0.215); put(h, ball, skin, 0, -0.02, 0.215, 0.03, 0.035, 0.035);
      for (const s of [-1, 1]) { put(h, ball, dark, s * 0.08, 0.035, 0.198, 0.024, 0.034, 0.018); if (o.head !== 'scarf' && o.head !== 'turban') put(h, ball, skin, s * 0.213, -0.01, 0, 0.03, 0.05, 0.04); }
      const smile = put(h, new THREE.TorusGeometry(0.055, 0.01, 5, 12, Math.PI), 0x8c3b3b, 0, -0.075, 0.2); smile.rotation.z = Math.PI;
      const dome = (r, tilt, y = 0.03, cut = 0.5) => { const m = put(h, new THREE.SphereGeometry(r, 20, 12, 0, Math.PI * 2, 0, Math.PI * cut), hair, 0, y, -0.015); m.rotation.x = tilt; return m; };
      if (o.head === 'scarf') { const { hood, edge, drape, wrap } = scarfParts(), cloth = std(o.hair, { side: THREE.DoubleSide }), fold = std(new THREE.Color(o.hair).multiplyScalar(0.82).getHex()); put(h, hood, cloth, 0, 0, 0); put(h, drape, cloth, 0, 0, 0); put(h, edge, fold, 0, 0, 0); put(h, wrap, cloth, 0, 0, 0); }
      else if (o.head === 'turban') { // cloth wound round the whole head, one layer over another, then a beard that follows the jaw
        dome(0.25, -0.42, 0.03, 0.54); const w = new THREE.Group(); w.position.set(0, 0.035, -0.015); w.rotation.x = -0.42; h.add(w);
        [[0.012, 0.212, 0.13], [0.068, 0.205, -0.2], [0.122, 0.178, 0.2], [0.172, 0.138, -0.16]].forEach(([y, r, roll]) => { const m = put(w, new THREE.TorusGeometry(r, 0.05, 10, 32), hair, 0, y, 0); m.rotation.set(Math.PI / 2, roll, 0); }); put(w, ball, hair, 0, 0.2, 0, 0.13, 0.055, 0.13);
        put(h, beardShape(), dark, 0, 0, 0); for (const s of [-1, 1]) put(h, ball, dark, s * 0.034, -0.064, 0.205, 0.04, 0.014, 0.02).rotation.z = s * -0.3; smile.position.set(0, -0.088, 0.206); smile.scale.setScalar(0.8);
      }
      else if (o.head === 'cap') { // short hair underneath, and a peak that sits above the eyes
        const m = put(h, new THREE.SphereGeometry(0.228, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.56), dark, 0, 0.02, -0.012); m.rotation.x = -0.42; dome(0.242, -0.3, 0.05); const peak = put(h, cyl(0.165, 0.165, 0.022, 26), hair, 0, 0.125, 0.185, 1, 1, 0.95); peak.rotation.x = 0.1; put(h, ball, hair, 0, 0.283, -0.085, 0.028, 0.016, 0.028);
      }
      else { dome(0.24, -0.42); if (o.head === 'long') { put(h, new THREE.CapsuleGeometry(0.17, 0.24, 5, 14), hair, 0, -0.13, -0.09, 1.2, 1, 0.75); } if (o.head === 'bun') put(h, ball, hair, 0, 0.23, -0.12, 0.12, 0.11, 0.12); }
      g.add(body); g.userData = { arms, legs: lg, body, h, t: Math.random() * 6, go: 0 }; return g;
    }
    function pose(m, dt, speed) {
      const u = m.userData; u.t += dt * (2 + speed * 1.75); u.go += (Math.min(1, speed / 1.5) - u.go) * Math.min(1, dt * 9);
      const s = Math.sin(u.t) * u.go * Math.min(0.75, 0.3 + speed * 0.09); u.legs[0].rotation.x = s; u.legs[1].rotation.x = -s; u.arms[0].rotation.x = -s * 0.9; u.arms[1].rotation.x = s * 0.9; u.body.position.y = Math.sin(u.t * (u.go > 0.5 ? 2 : 0.9)) * 0.012;
    }
    return { NAMED, mapHit, onCampus, seats, places, spots, mark, within, walkers, boxes, makePerson, pose, push, drive, stroll, reveal, stage, drawMap, staff: [...places.flatMap(p => p.people), ...outside], LIMIT };
  }
  return { build, PLOTS, CAMPUS, onCampus };
})();
