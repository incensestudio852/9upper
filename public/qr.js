/* Compact standards-compliant QR Code SVG generator (Byte mode, EC Level L, Versions 1-6) */
(function () {
  const EXP = new Uint8Array(512);
  const LOG = new Uint8Array(256);
  let x = 1;
  for (let i = 0; i < 255; i++) {
    EXP[i] = x;
    LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

  function gfMul(a, b) {
    return a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]];
  }

  function rsGenerator(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsRemainder(data, ecCount) {
    const gen = rsGenerator(ecCount);
    const buf = new Uint8Array(data.length + ecCount);
    buf.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = buf[i];
      if (coef !== 0) {
        for (let j = 1; j < gen.length; j++) {
          buf[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return buf.slice(data.length);
  }

  // [version, dataCodewords, ecCodewords, alignCenters] — Level L, single RS block up to V5, V6 has 2 blocks
  const VERSIONS = [
    null,
    { v: 1, size: 21, data: 19, ec: 7, blocks: 1, align: [] },
    { v: 2, size: 25, data: 34, ec: 10, blocks: 1, align: [6, 18] },
    { v: 3, size: 29, data: 55, ec: 15, blocks: 1, align: [6, 22] },
    { v: 4, size: 33, data: 80, ec: 20, blocks: 1, align: [6, 26] },
    { v: 5, size: 37, data: 108, ec: 26, blocks: 1, align: [6, 30] },
    { v: 6, size: 41, data: 136, ec: 18, blocks: 2, align: [6, 34] }
  ];

  function pickVersion(byteLen) {
    for (let v = 1; v <= 6; v++) {
      const capacity = VERSIONS[v].data - 2; // 4-bit mode + 8-bit length + terminator
      if (byteLen <= capacity) return VERSIONS[v];
    }
    return VERSIONS[6];
  }

  function encodeData(bytes, spec) {
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    };
    pushBits(0b0100, 4); // byte mode
    pushBits(bytes.length, 8);
    for (const b of bytes) pushBits(b, 8);
    const maxBits = spec.data * 8;
    const term = Math.min(4, maxBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      codewords.push(byte);
    }
    const pads = [0xec, 0x11];
    let p = 0;
    while (codewords.length < spec.data) {
      codewords.push(pads[p & 1]);
      p++;
    }

    const blockSize = spec.data / spec.blocks;
    const dataBlocks = [];
    const ecBlocks = [];
    for (let b = 0; b < spec.blocks; b++) {
      const slice = codewords.slice(b * blockSize, (b + 1) * blockSize);
      dataBlocks.push(slice);
      ecBlocks.push(Array.from(rsRemainder(slice, spec.ec)));
    }
    const out = [];
    for (let i = 0; i < blockSize; i++) {
      for (let b = 0; b < spec.blocks; b++) out.push(dataBlocks[b][i]);
    }
    for (let i = 0; i < spec.ec; i++) {
      for (let b = 0; b < spec.blocks; b++) out.push(ecBlocks[b][i]);
    }
    return out;
  }

  function formatBits(mask) {
    const data = (0b01 << 3) | mask; // EC Level L = 01
    let rem = data << 10;
    for (let i = 14; i >= 10; i--) {
      if ((rem >> i) & 1) rem ^= 0x537 << (i - 10);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function buildMatrix(spec, codewords, maskId) {
    const n = spec.size;
    const mod = Array.from({ length: n }, () => new Int8Array(n).fill(-1));
    const fixed = Array.from({ length: n }, () => new Uint8Array(n));

    const set = (r, c, val, isFixed = true) => {
      if (r < 0 || c < 0 || r >= n || c >= n) return;
      mod[r][c] = val ? 1 : 0;
      if (isFixed) fixed[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let dr = -1; dr <= 7; dr++) {
        for (let dc = -1; dc <= 7; dc++) {
          const r = r0 + dr;
          const c = c0 + dc;
          if (r < 0 || c < 0 || r >= n || c >= n) continue;
          const on =
            (dr >= 0 && dr <= 6 && (dc === 0 || dc === 6)) ||
            (dc >= 0 && dc <= 6 && (dr === 0 || dr === 6)) ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4);
          set(r, c, on ? 1 : 0, true);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, n - 7);
    drawFinder(n - 7, 0);

    // Alignment patterns
    for (const r0 of spec.align) {
      for (const c0 of spec.align) {
        if (fixed[r0][c0]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const on = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            set(r0 + dr, c0 + dc, on ? 1 : 0, true);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < n - 8; i++) {
      const bit = (i & 1) === 0 ? 1 : 0;
      if (!fixed[6][i]) set(6, i, bit, true);
      if (!fixed[i][6]) set(i, 6, bit, true);
    }

    // Dark module & reserve format info
    set(4 * spec.v + 9, 8, 1, true);
    for (let i = 0; i <= 8; i++) {
      if (!fixed[8][i]) set(8, i, 0, true);
      if (!fixed[i][8]) set(i, 8, 0, true);
    }
    for (let i = 0; i < 8; i++) {
      set(8, n - 1 - i, 0, true);
      if (i < 7) set(n - 1 - i, 8, 0, true);
    }

    // Data placement
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    const maskFn = (r, c) => {
      switch (maskId) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        default: return (r + c) % 3 === 0;
      }
    };

    let up = true;
    for (let c = n - 1; c > 0; c -= 2) {
      if (c === 6) c--;
      for (let step = 0; step < n; step++) {
        const r = up ? n - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const col = c - dc;
          if (fixed[r][col]) continue;
          let bit = 0;
          if (bitIdx < totalBits) {
            bit = (codewords[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
            bitIdx++;
          }
          if (maskFn(r, col)) bit ^= 1;
          mod[r][col] = bit;
        }
      }
      up = !up;
    }

    // Format information bits
    const fmt = formatBits(maskId);
    for (let i = 0; i < 15; i++) {
      const bit = (fmt >> i) & 1;
      // vertical copy near top-left / bottom-left
      if (i < 6) mod[i][8] = bit;
      else if (i < 8) mod[i + 1][8] = bit;
      else mod[n - 15 + i][8] = bit;
      // horizontal copy near top-left / top-right
      if (i < 8) mod[8][n - 1 - i] = bit;
      else if (i < 9) mod[8][7] = bit;
      else mod[8][14 - i] = bit;
    }
    return mod;
  }

  function penalty(mod) {
    const n = mod.length;
    let score = 0;
    for (let r = 0; r < n; r++) {
      let run = 1;
      for (let c = 1; c < n; c++) {
        if (mod[r][c] === mod[r][c - 1]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (let c = 0; c < n; c++) {
      let run = 1;
      for (let r = 1; r < n; r++) {
        if (mod[r][c] === mod[r - 1][c]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    return score;
  }

  function toSvg(text) {
    const bytes = new TextEncoder().encode(String(text));
    const spec = pickVersion(bytes.length);
    const codewords = encodeData(bytes, spec);
    let best = null;
    let bestScore = Infinity;
    for (let m = 0; m < 4; m++) {
      const mat = buildMatrix(spec, codewords, m);
      const s = penalty(mat);
      if (s < bestScore) {
        bestScore = s;
        best = mat;
      }
    }
    const n = spec.size;
    const quiet = 3;
    const total = n + quiet * 2;
    let d = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (best[r][c] === 1) {
          d += `M${c + quiet},${r + quiet}h1v1h-1z`;
        }
      }
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges"><rect width="${total}" height="${total}" fill="#FFFFFF"/><path d="${d}" fill="#141210"/></svg>`;
  }

  window.QRCodeSVG = { toSvg };
})();
