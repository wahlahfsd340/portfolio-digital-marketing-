import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const root = path.join(process.cwd(), 'public', 'images')
await mkdir(root, { recursive: true })

const work = [
  { file: 'work-01', label: 'PROJECT SLOT 01', accent: '#4F8CFF', pattern: 'rings' },
  { file: 'work-02', label: 'PROJECT SLOT 02', accent: '#7C9CFF', pattern: 'grid' },
  { file: 'work-03', label: 'PROJECT SLOT 03', accent: '#5FC8E8', pattern: 'waves' },
  { file: 'work-04', label: 'PROJECT SLOT 04', accent: '#94A3B8', pattern: 'bars' },
  { file: 'work-05', label: 'PROJECT SLOT 05', accent: '#3B82F6', pattern: 'nodes' },
  { file: 'work-06', label: 'PROJECT SLOT 06', accent: '#8FC7FF', pattern: 'horizon' },
]

function defs(accent, id) {
  return `<defs>
    <linearGradient id="bg${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#101a2e"/><stop offset="1" stop-color="#07101f"/></linearGradient>
    <radialGradient id="glow${id}" cx="50%" cy="45%" r="60%"><stop stop-color="${accent}" stop-opacity=".38"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
    <filter id="grain${id}"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter>
  </defs>`
}

function pattern(kind, accent) {
  switch (kind) {
    case 'rings':
      return `<g fill="none" stroke="${accent}" opacity=".55">${Array.from({ length: 12 }, (_, i) => `<circle cx="740" cy="360" r="${70 + i * 38}" stroke-width="${i % 3 === 0 ? 2 : 0.7}" opacity="${1 - i * 0.06}"/>`).join('')}</g><circle cx="740" cy="360" r="52" fill="${accent}" opacity=".9"/>`
    case 'grid':
      return `<g stroke="${accent}" stroke-width="1" opacity=".5">${Array.from({ length: 13 }, (_, i) => `<line x1="${420 + i * 60}" y1="120" x2="${420 + i * 60}" y2="700"/>`).join('')}${Array.from({ length: 11 }, (_, i) => `<line x1="420" y1="${120 + i * 58}" x2="1140" y2="${120 + i * 58}"/>`).join('')}</g><rect x="540" y="236" width="240" height="232" fill="${accent}" opacity=".72"/>`
    case 'waves':
      return `<g fill="none" stroke="${accent}" stroke-width="2" opacity=".6">${Array.from({ length: 14 }, (_, i) => `<path d="M60 ${260 + i * 30} Q 330 ${140 + i * 34} 600 ${280 + i * 30} T 1140 ${240 + i * 32}"/>`).join('')}</g>`
    case 'bars':
      return `<g fill="${accent}">${Array.from({ length: 9 }, (_, i) => `<rect x="${480 + i * 78}" y="${680 - (i + 1) * 54}" width="42" height="${(i + 1) * 54}" opacity="${0.35 + i * 0.07}"/>`).join('')}</g>`
    case 'nodes':
      return `<g stroke="${accent}" stroke-width="1.2" opacity=".55">${Array.from({ length: 9 }, (_, i) => `<line x1="300" y1="400" x2="${430 + i * 82}" y2="${160 + ((i * 97) % 460)}"/>`).join('')}</g>${Array.from({ length: 9 }, (_, i) => `<circle cx="${430 + i * 82}" cy="${160 + ((i * 97) % 460)}" r="${i % 3 === 0 ? 12 : 6}" fill="${accent}" opacity=".9"/>`).join('')}`
    default:
      return `<g><circle cx="720" cy="330" r="180" fill="${accent}" opacity=".48"/><path d="M0 600 Q 300 480 600 600 T 1200 560 V900 H0Z" fill="#07101f"/><path d="M0 650 Q 300 530 600 650 T 1200 610" fill="none" stroke="${accent}" stroke-width="2" opacity=".7"/></g>`
  }
}

for (const [index, item] of work.entries()) {
  const id = String(index + 1)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
  ${defs(item.accent, id)}
  <rect width="1200" height="900" fill="url(#bg${id})"/>
  <rect width="1200" height="900" fill="url(#glow${id})"/>
  ${pattern(item.pattern, item.accent)}
  <rect width="1200" height="900" filter="url(#grain${id})" opacity=".07"/>
  <text x="60" y="92" fill="#F4F7FB" font-family="Arial, sans-serif" font-size="22" letter-spacing="6" opacity=".65">PORTFOLIO / SLOT ${item.label.slice(-2)}</text>
  <text x="60" y="820" fill="#F4F7FB" font-family="Arial, sans-serif" font-weight="bold" font-size="76" letter-spacing="-3">${item.label}</text>
  <text x="62" y="860" fill="${item.accent}" font-family="Arial, sans-serif" font-size="19" letter-spacing="4">SEO / PAID MEDIA / GROWTH</text>
</svg>`
  await writeFile(path.join(root, `${item.file}.svg`), svg)
}

const lab = [
  { file: 'lab-01', title: 'FUNNEL MAPS', accent: '#4F8CFF', kind: 'a' },
  { file: 'lab-02', title: 'CHANNEL SIGNALS', accent: '#7C9CFF', kind: 'b' },
  { file: 'lab-03', title: 'CREATIVE GRIDS', accent: '#5FC8E8', kind: 'c' },
  { file: 'lab-04', title: 'ATTRIBUTION FIELDS', accent: '#94A3B8', kind: 'd' },
  { file: 'lab-05', title: 'CONTENT OBJECTS', accent: '#3B82F6', kind: 'e' },
  { file: 'lab-06', title: 'TYPE IN MOTION', accent: '#8FC7FF', kind: 'f' },
]

function labPattern(kind, accent, i) {
  if (kind === 'a') return `<g fill="none" stroke="${accent}" stroke-width="2" opacity=".7">${Array.from({ length: 18 }, (_, n) => `<ellipse cx="500" cy="500" rx="${80 + n * 26}" ry="${40 + n * 18}" transform="rotate(${n * 8} 500 500)"/>`).join('')}</g>`
  if (kind === 'b') return `<g opacity=".75">${Array.from({ length: 60 }, (_, n) => `<rect x="${(n * 137) % 1000}" y="${(n * 271) % 1000}" width="${2 + (n % 5) * 3}" height="${30 + (n % 9) * 22}" fill="${accent}" transform="rotate(${(n * 17) % 90} ${(n * 137) % 1000} ${(n * 271) % 1000})"/>`).join('')}</g>`
  if (kind === 'c') return `<g>${Array.from({ length: 64 }, (_, n) => `<rect x="${50 + (n % 8) * 115}" y="${50 + Math.floor(n / 8) * 115}" width="92" height="92" rx="${n % 3 === 0 ? 46 : 4}" fill="${accent}" opacity="${0.12 + (n % 6) * 0.13}"/>`).join('')}</g>`
  if (kind === 'd') return `<g fill="none" stroke="${accent}" stroke-width="1.4" opacity=".6">${Array.from({ length: 28 }, (_, n) => `<path d="M0 ${n * 38} Q 250 ${n * 38 - 120} 500 ${n * 38} T 1000 ${n * 38}"/>`).join('')}</g>`
  if (kind === 'e') return `<g><circle cx="500" cy="500" r="300" fill="none" stroke="${accent}" opacity=".5"/><circle cx="500" cy="500" r="210" fill="none" stroke="#f4f7fb" opacity=".2"/><path d="M260 620L500 260L740 620Z" fill="${accent}" opacity=".35"/><circle cx="500" cy="500" r="58" fill="${accent}"/></g>`
  return `<g font-family="Arial, sans-serif" font-weight="bold" font-size="220" fill="none" stroke="${accent}" stroke-width="2" opacity=".75"><text x="80" y="400">WW</text><text x="80" y="700">LAB 0${i + 1}</text></g>`
}

for (const [index, item] of lab.entries()) {
  const id = String(index + 10)
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1000" viewBox="0 0 1000 1000">
    ${defs(item.accent, id)}
    <rect width="1000" height="1000" fill="url(#bg${id})"/>
    <rect width="1000" height="1000" fill="url(#glow${id})"/>
    ${labPattern(item.kind, item.accent, index)}
    <rect width="1000" height="1000" filter="url(#grain${id})" opacity=".08"/>
    <text x="40" y="960" fill="#f4f7fb" font-family="Arial, sans-serif" font-size="18" letter-spacing="5" opacity=".5">${item.title} · CREATIVE LAB</text>
  </svg>`
  await writeFile(path.join(root, `${item.file}.svg`), svg)
}

console.log(`Generated ${work.length + lab.length} local artwork placeholders in ${root}`)
