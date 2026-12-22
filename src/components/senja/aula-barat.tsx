import type { ReactNode, SVGProps } from "react";
import { type Lapisan, gaya } from "./gaya";

/**
 * Aula Barat ITB, dijiplak dari foto tampak serong. Koordinat mengikuti foto rujukan;
 * serambi kiri dan ujung kanan dilanjutkan di luar tepi foto.
 * Titik penting: ujung atap kiri (200,92), tengah (353,41), kanan (496,101), tanah y=322.
 */
function Gambar({ lapisan, p, children, ...sisa }: { lapisan?: Lapisan; p?: number; children: ReactNode } & SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="-170 35 1046 300" className="gambar-aula" data-lapisan={lapisan} style={lapisan && gaya(p!)[lapisan]} {...sisa}>
      {children}
    </svg>
  );
}

/** Pembangkit acak berbenih: hasil server dan peramban selalu sama. */
function acak(benih: number) {
  let s = benih;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Tepi rimbun: lengkung-lengkung kecil mengelilingi elips. */
function rimbun(cx: number, cy: number, rx: number, ry: number, benih: number, lobus = 34) {
  const r = acak(benih);
  const titik = Array.from({ length: lobus }, (_, i) => {
    const a = ((i + (r() - 0.5) * 0.7) / lobus) * Math.PI * 2;
    // Lekuk besar membentuk tajuk, acak kecil membentuk daun.
    const k = 0.84 + 0.07 * Math.sin(a * 5 + benih) + 0.05 * Math.sin(a * 11 + benih * 2) + r() * 0.1;
    return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k];
  });
  const f = (n: number) => n.toFixed(1);
  let d = `M${f(titik[0][0])} ${f(titik[0][1])}`;
  for (let i = 0; i < lobus; i++) {
    const [x0, y0] = titik[i];
    const [x1, y1] = titik[(i + 1) % lobus];
    const jari = Math.hypot(x1 - x0, y1 - y0) * (0.6 + r() * 0.9);
    d += `A${f(jari)} ${f(jari)} 0 0 1 ${f(x1)} ${f(y1)}`;
  }
  return `${d}Z`;
}

const POHON_JAUH: [number, number, number, number][] = [
  [-690, 200, 90, 60], [-560, 190, 100, 78], [-430, 205, 90, 60], [-330, 180, 84, 82], [-215, 192, 78, 66], [-120, 176, 70, 74], [-38, 196, 58, 52],
  [48, 186, 58, 48], [112, 178, 40, 36], [160, 158, 48, 36],
  [664, 214, 50, 34], [742, 192, 66, 62], [836, 176, 74, 84], [940, 196, 82, 64], [1050, 182, 90, 80], [1180, 200, 100, 62], [1310, 190, 100, 74],
];

export function Pepohonan({ p }: { p: number }) {
  return (
    <>
    <Gambar fill="url(#pohon)" style={{ filter: "blur(0.6px)" }}>
      <defs>
        <linearGradient id="pohon" gradientUnits="userSpaceOnUse" x1="0" y1="95" x2="0" y2="320">
          <stop stopColor="#5a2f55" />
          <stop offset=".6" stopColor="#6a3350" />
          <stop offset="1" stopColor="#2c1735" />
        </linearGradient>
      </defs>
      <g id="tajuk">
        <path d="M-900 214C-600 200 -300 216 0 204S500 210 760 212S1200 202 1500 212V335H-900Z" />
        {POHON_JAUH.map(([x, y, rx, ry], i) => (
          <path key={x} d={rimbun(x, y, rx, ry, i * 97 + 11, Math.round((rx + ry) * 0.72))} />
        ))}
      </g>
    </Gambar>
    <Gambar lapisan="malam" p={p} fill="#1d1233">
      <use href="#tajuk" opacity=".84" />
    </Gambar>
    </>
  );
}

/* ---------- Bidang atap ---------- */
const ATAP = {
  tengahSisi: "M353 41C355 48 361 55 371 62C381 68 391 74 402 79L403 70C408 71 414 76 425 84C433 89 441 95 452 95L456 108C464 113 472 120 480 119L483 115C484 124 488 133 494 139L520 166L465 165L420 146C404 130 392 112 380 82C372 72 362 62 353 41Z",
  tengahMuka: "M353 41C358 50 356 62 355 72C355 78 354 83 353 88C343 100 332 119 318 132C312 136 306 138 299 140L303 158L418 146C404 131 392 113 380 82C370 72 360 58 353 41Z",
  tengahTritis: "M308 159L418 146L466 164L466 171L435 157L322 172Z",
  kiriSisi: "M200 92C205 98 213 104 223 109C242 117 262 121 278 126C287 129 293 130 297 129L299 126C298 138 302 150 312 160C324 171 342 181 368 191L357 197L237 164C233 150 229 138 230 129C218 118 208 108 200 92Z",
  kiriMuka: "M200 92C206 104 203 114 202 122C202 127 201 131 201 134C191 144 180 154 168 161C146 171 124 177 103 183L237 164.500C232 152 229 140 230 129C218 118 207 107 200 92Z",
  kiriTritis: "M58 197L103 183.500L236 166L357 197L370 205L345 199L300 188L236 174L60 199Z",
  kananSisi: "M496 101C501 109 508 116 516 121C530 129 545 137 559 146L562 141C566 141 571 145 585 155C592 161 598 167 606 169C610 176 616 183 634 191L640 197C652 209 668 218 694 229L640 205L612 184L578 170C556 164 544 160 538 156C532 150 527 144 523 136C512 126 502 116 496 101Z",
  kananMuka: "M496 101C500 109 500 117 498 122C497 129 494 136 490 141C484 148 477 156 467 163C448 173 426 181 405 189L400 193L578 171C556 165 544 161 538 156C531 149 527 143 523 136C512 126 502 115 496 101Z",
  kananTritis: "M357 197L408 190L578 172L612 184L700 232L690 230L640 206L601 186L372 206Z",
  bawahKiri: "M-168 263C-140 256 -110 250 -84 246L62 235L236 219L392 240L386 257L300 245L236 237.500L100 250L-168 268Z",
  bawahKanan: "M392 240L590 224C640 233 690 243 740 256L776 266L770 269L700 263L590 245.500L386 257.500Z",
};

/** Garis yang menghadap matahari: bubungan, jurai, dan bibir tritisan. */
const RIM = [
  "M200 92C205 98 213 104 223 109C242 117 262 121 278 126C287 129 293 130 297 129L299 126",
  "M299 126C298 138 302 150 312 160C324 171 342 181 368 191",
  "M200 92C206 104 203 114 202 122C202 127 201 131 201 134C191 144 180 154 168 161C146 171 124 177 103 183L58 197",
  "M353 41C358 50 356 62 355 72C355 78 354 83 353 88C343 100 332 119 318 132C312 136 306 138 299 140",
  "M353 41C355 48 361 55 371 62C381 68 391 74 402 79L403 70C408 71 414 76 425 84C433 89 441 95 452 95L456 108C464 113 472 120 480 119L483 115C484 124 488 133 494 139",
  "M496 101C500 109 500 117 498 122C497 129 494 136 490 141C484 148 477 156 467 163C448 173 426 181 405 189",
  "M496 101C501 109 508 116 516 121C530 129 545 137 559 146L562 141C566 141 571 145 585 155C592 161 598 167 606 169C610 176 616 183 634 191L640 197C652 209 668 218 694 229",
];
const RIM_TIPIS = [
  "M380 82C392 113 404 131 418 146L435 157", "M230 129C229 140 232 152 237 164.500", "M523 136C527 143 531 149 538 156C544 161 556 165 578 171L601 186",
  "M103 183.500L237 165L357 197L408 190L578 172", "M308 159L418 146L466 164", "M62 235L236 219L392 240L590 224C640 233 690 243 740 256", "M236 219L252 236",
];

/** [x, lebar] tiang batu, dengan jarak seperti di foto dan dilanjutkan ke luar tepinya. */
const TIANG: [number, number][] = [
  [-152, 9], [-122, 9], [-92, 9], [-62, 9], [-32, 9], [-6, 9], [15, 7], [29, 10], [60, 9], [94, 9], [128, 11], [168, 12],
  [232, 7], [243, 12], [262, 8], [300, 10], [333, 9], [360, 9], [428, 9], [472, 9], [510, 10], [571, 13], [616, 9], [656, 9], [696, 9], [736, 9],
];
const RAMBAT: [number, number, number][] = [
  [-135, 34, 9], [-74, 36, 9], [-14, 36, 10], [44, 38, 10], [96, 34, 10], [150, 28, 10], [247, 52, 14], [318, 24, 11], [352, 18, 10], [376, 15, 8], [417, 24, 10], [510, 28, 12], [566, 26, 12], [640, 34, 11], [712, 36, 11],
];
/** Tepi bawah tritisan pada x: tempat tiang bertemu atap. */
const bibir = (x: number) => (x < 100 ? 250 + (100 - x) * 0.067 : x < 236 ? 250 - (x - 100) * 0.092 : x < 386 ? 237.5 + (x - 236) * 0.13 : x < 590 ? 257 - (x - 386) * 0.057 : 245.5 + (x - 590) * 0.13);

export function AulaBarat() {
  return (
    <Gambar role="img" aria-label="Siluet Aula Barat ITB saat matahari terbenam">
      <defs>
        <linearGradient id="muka" gradientUnits="userSpaceOnUse" x1="0" y1="45" x2="0" y2="260">
          <stop stopColor="#1f1636" />
          <stop offset="1" stopColor="#151029" />
        </linearGradient>
        <linearGradient id="sisi" gradientUnits="userSpaceOnUse" x1="0" y1="45" x2="0" y2="260">
          <stop stopColor="#150f29" />
          <stop offset="1" stopColor="#0e0a1e" />
        </linearGradient>
        {/* Barisan sirap, sejajar kemiringan bidang atap di foto. */}
        <pattern id="sirap-muka" width="9" height="3.200" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)">
          <path d="M0 .4H9M3 .4V3.200" stroke="#46305a" strokeWidth=".35" opacity=".6" />
        </pattern>
        <pattern id="sirap-sisi" width="9" height="3.200" patternUnits="userSpaceOnUse" patternTransform="rotate(15)">
          <path d="M0 .4H9M5 .4V3.200" stroke="#3a2850" strokeWidth=".35" opacity=".55" />
        </pattern>
      </defs>

      {/* Badan bangunan: dinding gelap di antara lapisan atap */}
      <path fill="#090714" d="M-160 262L62 236L104 231V184L236 166L300 158L322 170L435 156L466 166L520 160L612 183L690 229L770 267L752 324H-160Z" />

      <g fill="url(#sisi)">
        <path d={ATAP.tengahSisi} />
        <path d={ATAP.kiriSisi} />
        <path d={ATAP.kananSisi} />
      </g>
      <g fill="url(#sirap-sisi)">
        <path d={ATAP.tengahSisi} />
        <path d={ATAP.kiriSisi} />
        <path d={ATAP.kananSisi} />
      </g>
      <g fill="url(#muka)">
        {[ATAP.tengahMuka, ATAP.tengahTritis, ATAP.kiriMuka, ATAP.kiriTritis, ATAP.kananMuka, ATAP.kananTritis, ATAP.bawahKiri, ATAP.bawahKanan].map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="url(#sirap-muka)">
        {[ATAP.tengahMuka, ATAP.kiriMuka, ATAP.kananMuka, ATAP.bawahKiri, ATAP.bawahKanan].map((d) => (
          <path key={d} d={d} />
        ))}
      </g>

      {/* Bidang segitiga gelap di bawah tiap ujung bubungan */}
      <g fill="#07050f">
        <path d="M356 66C362 65 370 71 379 83C370 88 362 97 357 109C358 98 356 92 354 87C355 80 355 72 356 66Z" />
        <path d="M203 113C210 112 220 119 229 129C218 133 209 142 203 150C204 142 202 138 201 134C202 126 202 119 203 113Z" />
        <path d="M499 122C507 120 516 128 523 136C514 141 506 149 501 158C500 150 496 146 491 141C495 135 498 128 499 122Z" />
      </g>
      {/* Garis bayangan di bawah tiap lapis tritisan */}
      <g fill="none" stroke="#07050f" strokeWidth="2.200">
        <path d="M100 184.500L236 167L358 198.500L408 191.500L578 173.500L611 185.500" />
        <path d="M306 160L418 147.500L466 165.500" />
      </g>
      {/* Bubungan kedua yang memotong atap tengah dan kanan */}
      <g fill="none" stroke="#07050f" strokeWidth="1.800" strokeLinecap="round">
        <path d="M403 71C414 86 428 106 442 125" />
        <path d="M562 142C572 154 584 166 598 178" />
      </g>
    </Gambar>
  );
}

/** Cahaya aula: jendela atas, celah serambi, dan pantulannya di rumput. */
export function Lampu({ p }: { p: number }) {
  const celah = TIANG.slice(0, -1).map(([x, l], i) => [x + l / 2, TIANG[i + 1][0] - TIANG[i + 1][1] / 2] as const);
  return (
    <Gambar lapisan="lampu" p={p} aria-hidden>
      <defs>
        <linearGradient id="dalam" gradientUnits="userSpaceOnUse" x1="0" y1="256" x2="0" y2="322">
          <stop stopColor="#c8502a" stopOpacity=".15" />
          <stop offset=".45" stopColor="#ee8038" stopOpacity=".8" />
          <stop offset="1" stopColor="#ffb95c" />
        </linearGradient>
        <linearGradient id="jendela" x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#ffb95c" />
          <stop offset="1" stopColor="#e8743b" stopOpacity=".7" />
        </linearGradient>
        <linearGradient id="rumput" gradientUnits="userSpaceOnUse" x1="0" y1="321" x2="0" y2="335">
          <stop stopColor="#f6b25a" stopOpacity=".42" />
          <stop offset="1" stopColor="#e8743b" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g fill="url(#jendela)">
        <path d="M108 206L133 202.500V219L108 223Z" />
        <path d="M137 202L165 198V216L137 219.500ZM167 197.700L197 194V212.500L167 215.700Z" />
        <path d="M203 193L232 190V211L203 214.500Z" />
      </g>
      <g fill="url(#dalam)">
        {celah.map(([a, b], i) => (
          <path key={a} opacity={[0.95, 0.6, 0.82, 0.5, 0.9][i % 5]} d={`M${a} ${bibir(a) + 20}H${b}V322H${a}Z`} />
        ))}
      </g>
      <path fill="url(#rumput)" d="M-160 321H752L800 335H-210Z" />
    </Gambar>
  );
}

export function RimAtap({ p }: { p: number }) {
  return (
    <Gambar lapisan="rim" p={p} aria-hidden>
      <defs>
        {/* Terang di dekat matahari, hilang perlahan ke ujung bangunan. */}
        <radialGradient id="tepi" gradientUnits="userSpaceOnUse" cx="292" cy="122" r="430">
          <stop stopColor="#ffe3a8" />
          <stop offset=".22" stopColor="#f6b25a" />
          <stop offset=".55" stopColor="#e8743b" stopOpacity=".75" />
          <stop offset="1" stopColor="#b8506a" stopOpacity=".25" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="url(#tepi)" strokeLinecap="round" strokeLinejoin="round">
        <g strokeWidth="1.150">
          {RIM.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g strokeWidth=".7" opacity=".5">
          {RIM_TIPIS.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      </g>
    </Gambar>
  );
}

/** Tiang, tanaman rambat, rumput, dan semak: di depan cahaya aula. */
export function LatarDepan() {
  const r = acak(41);
  const rumput = Array.from({ length: 260 }, (_, i) => {
    const x = -900 + i * 9.2 + r() * 6;
    const t = 2 + r() * 5;
    return `M${x.toFixed(1)} 327l${(r() * 3 - 1.5).toFixed(1)} -${t.toFixed(1)}l1.300 ${t.toFixed(1)}`;
  }).join("");
  return (
    <Gambar aria-hidden>
      <defs>
        <linearGradient id="depan" gradientUnits="userSpaceOnUse" x1="0" y1="322" x2="0" y2="336">
          <stop stopColor="#120d22" />
          <stop offset="1" stopColor="#0e0b1f" />
        </linearGradient>
      </defs>
      <g fill="#0b0817">
        {TIANG.map(([x, l]) => (
          <path key={x} d={`M${x - l * 0.42} ${bibir(x)}H${x + l * 0.42}L${x + l * 0.52} 323H${x - l * 0.52}Z`} />
        ))}
        {RAMBAT.map(([x, rx, ry], i) => (
          <path key={x} d={rimbun(x, bibir(x) + 12, rx, ry, i * 53 + 7, 26)} />
        ))}
        <path d="M-165 319H757V324H-165Z" />
      </g>
      <path fill="url(#depan)" d="M-900 324C-500 319 -300 320 -160 321H752C900 319 1100 318 1500 324V420H-900Z" />
      <path fill="#0c091a" d={rumput} />
      <g fill="#0c091a">
        {[[-250, 306, 60, 26], [-196, 312, 34, 18], [800, 304, 58, 30], [862, 312, 44, 20], [392, 311, 26, 15], [628, 314, 20, 11]].map(([x, y, rx, ry], i) => (
          <path key={x} d={rimbun(x, y, rx, ry, i * 71 + 3, 30)} />
        ))}
      </g>
    </Gambar>
  );
}
