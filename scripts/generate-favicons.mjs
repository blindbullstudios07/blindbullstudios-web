// Regenerates favicon-32.png and apple-touch-icon.png from the brand mark.
// Run from the site root: node scripts/generate-favicons.mjs
import sharp from 'sharp'
import { readFileSync } from 'node:fs'

const svg = readFileSync('public/favicon.svg')

// Apple touch icons must be full-bleed (iOS applies its own corner mask),
// so render the mark on a square background with breathing room.
const appleSvg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 56 56" fill="none">
  <rect width="56" height="56" fill="#050507"/>
  <g transform="translate(6 6)">
    <path d="M22 5 L39 37 H5 Z" stroke="#00f5ff" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M22 19 V32
             M22 19 H24 a3 3 0 0 1 0 6 H22
             M22 25 H24.5 a3.5 3.5 0 0 1 0 7 H22
             M22 19 H20 a3 3 0 0 0 0 6 H22
             M22 25 H19.5 a3.5 3.5 0 0 0 0 7 H22"
          stroke="#ffffff" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="22" cy="6" r="2" fill="#60ff88"/>
  </g>
</svg>`)

await sharp(svg, { density: 300 }).resize(32, 32).png().toFile('public/favicon-32.png')
await sharp(appleSvg, { density: 300 }).resize(180, 180).png().toFile('public/apple-touch-icon.png')
console.log('favicon-32.png and apple-touch-icon.png regenerated.')
