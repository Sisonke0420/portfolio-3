import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const appRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.join(appRoot, 'public');
const outputPath = path.join(outputRoot, 'sisonke-miya-cv.pdf');
const pdf = await PDFDocument.create();
pdf.setTitle('Sisonke Miya - Curriculum Vitae');
pdf.setAuthor('Sisonke Miya');
pdf.setSubject('Junior developer and designer CV');

const page = pdf.addPage([595.28, 841.89]);
const regular = await pdf.embedFont(StandardFonts.Helvetica);
const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
const ink = rgb(0.09, 0.12, 0.17);
const muted = rgb(0.34, 0.38, 0.44);
const accent = rgb(0.16, 0.35, 0.72);
const line = rgb(0.83, 0.86, 0.9);
const left = 52;
const right = 543;
let y = 788;

function drawText(text, x, top, size, font = regular, color = ink) {
  page.drawText(text, { x, y: top - size, size, font, color });
}

function wrap(text, font, size, maxWidth) {
  const lines = [];
  let lineText = '';
  for (const word of text.split(/\s+/)) {
    const candidate = lineText ? `${lineText} ${word}` : word;
    if (lineText && font.widthOfTextAtSize(candidate, size) > maxWidth) {
      lines.push(lineText);
      lineText = word;
    } else {
      lineText = candidate;
    }
  }
  if (lineText) lines.push(lineText);
  return lines;
}

function section(title, paragraphs) {
  y -= 18;
  drawText(title.toUpperCase(), left, y, 9, bold, accent);
  y -= 9;
  page.drawLine({ start: { x: left, y }, end: { x: right, y }, thickness: 0.6, color: line });
  y -= 14;
  for (const paragraph of paragraphs) {
    const font = paragraph.strong ? bold : regular;
    const text = paragraph.text;
    const lines = wrap(text, font, paragraph.strong ? 9.2 : 8.7, right - left);
    for (const [index, wrappedLine] of lines.entries()) {
      const prefix = paragraph.bullet && index === 0 ? '- ' : paragraph.bullet ? '  ' : '';
      drawText(`${prefix}${wrappedLine}`, left, y, paragraph.strong ? 9.2 : 8.7, font, paragraph.strong ? ink : muted);
      y -= 12;
    }
    y -= 3;
  }
}

drawText('Sisonke Miya', left, y, 26, bold);
y -= 31;
drawText('JUNIOR DEVELOPER  /  GRAPHIC DESIGNER', left, y, 10, bold, accent);
y -= 16;
drawText('Bethlehem, Free State  |  063 593 0822  |  0420nathi@gmail.com', left, y, 8.5, regular, muted);
y -= 16;
page.drawLine({ start: { x: left, y }, end: { x: right, y }, thickness: 1.2, color: accent });
y -= 16;

section('Profile', [
  { text: 'Junior developer focused on building responsive web applications. Skills include front-end development, relational database basics, version control, and creative tools. Seeking an entry-level development role to contribute and grow.' },
]);
section('Technical skills', [
  { strong: true, text: 'Development: HTML5, CSS3, JavaScript, React, React Native, Kotlin, Python' },
  { strong: true, text: 'Backend and databases: Node.js, SQL basics, MySQL, PostgreSQL' },
  { strong: true, text: 'Tools: Git, GitHub, VS Code, Adobe Creative Suite, Affinity, Canva, DaVinci Resolve' },
]);
section('Education', [
  { strong: true, text: 'IIE Rosebank International' },
  { text: 'Higher Certificate in Web Application Development (HWA) | 2026-2027' },
]);
section('Selected projects', [
  { strong: true, text: 'Web Application Project' },
  { bullet: true, text: 'Built a web application using HTML, CSS, and JavaScript.' },
  { bullet: true, text: 'Designed database tables and connected backend queries to manage user data; used Git and GitHub for version control.' },
  { text: 'Project: https://sisonke0420.github.io/Website-3/' },
  { strong: true, text: 'Portfolio' },
  { text: 'https://portfolio-3-one-theta.vercel.app/' },
]);
section('Work and practical experience', [
  { strong: true, text: 'Clerk / Intern - Tekkie Town | December 2021-February 2022' },
  { bullet: true, text: 'Supported daily store operations, sales, and customer service.' },
]);
section('References', [
  { text: 'Available upon request.' },
]);

await mkdir(outputRoot, { recursive: true });
await writeFile(outputPath, await pdf.save());
console.log(`Generated ${path.relative(appRoot, outputPath)}`);
