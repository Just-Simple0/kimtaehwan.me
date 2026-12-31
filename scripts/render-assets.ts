// Renders public/resume-en.pdf, public/resume-ko.pdf, public/og.png and public/apple-touch-icon.png
// from the site's content data with the locally installed Google Chrome. Run: bun run assets
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';
import { PDFDocument } from 'pdf-lib';
import { type Lang, type Text, langs, pick } from '../src/data/i18n';
import { projects } from '../src/data/projects';
import { certification, contact, education, type Entry, experience, labels, otherWork, profile, publication, training } from '../src/data/site';

const publicDir = new URL('../public/', import.meta.url);
const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const host = (url: string) => url.replace(/^https?:\/\//, '');

const font = `Pretendard,sans-serif`;
const fontFaces = (
  await Promise.all(
    ([['Regular', 400], ['Medium', 500], ['SemiBold', 600], ['Bold', 700], ['ExtraBold', 800]] as const).map(async ([name, weight]) => {
      const file = new URL(`../node_modules/pretendard/dist/web/static/woff2/Pretendard-${name}.woff2`, import.meta.url);
      return `@font-face{font-family:Pretendard;font-weight:${weight};src:url(data:font/woff2;base64,${(await readFile(file)).toString('base64')}) format('woff2')}`;
    }),
  )
).join('');
const ink = '#191b26';
const muted = '#555969';
const action = '#3f5595';
const line = '#dcdde6';

function resumeHtml(lang: Lang) {
  const t = (text: Text) => escape(pick(text, lang));
  const entries = (heading: Text, list: Entry[]) => `
    <section><h2>${t(heading)}</h2>${list
      .map((e) => `<div class="row"><span class="date">${t(e.date)}</span><div><strong>${t(e.title)}</strong> · ${t(e.detail)}</div></div>`)
      .join('')}</section>`;
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><title>${t(profile.name)} — ${t(labels.resume)}</title><style>
    ${fontFaces}
    @page{size:A4;margin:12mm 14mm}
    *{box-sizing:border-box;margin:0}
    body{font:9pt/1.42 ${font};color:${ink};font-variant-numeric:tabular-nums;${lang === 'ko' ? 'word-break:keep-all;' : ''}}
    header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:1px solid ${line};padding-bottom:9pt}
    h1{font-size:20pt;line-height:1.1;letter-spacing:-.03em}
    .role{font-size:11pt;color:${muted};margin-top:3pt}
    .contact{text-align:right;color:${muted};font-size:8.6pt;line-height:1.55}
    a{color:${action};text-decoration:none}
    h2{font-size:10pt;letter-spacing:-.02em;margin:9pt 0 3pt;color:${action}}
    .project{padding:4pt 0;border-top:1px solid ${line}}
    .project:first-of-type{border-top:0}
    .project h3{font-size:10pt;display:flex;justify-content:space-between;gap:8pt}
    .project h3 span{font-weight:500;font-size:8.3pt;color:${muted}}
    .project p{color:${ink};margin-top:2pt}
    .row{display:grid;grid-template-columns:36mm 1fr;gap:8pt;padding:1.6pt 0}
    .date{color:${muted};font-size:8.4pt}
    .other div{color:${ink}}
    .pub p{margin-top:2pt}
  </style><body>
    <header>
      <div><h1>${t(profile.name)}</h1><p class="role">${t(profile.role)}</p></div>
      <div class="contact">
        <a href="mailto:${contact.email}">${contact.email}</a><br>
        <a href="${contact.github}">${host(contact.github)}</a><br>
<a href="${contact.linkedin}">${host(contact.linkedin)}</a><br>
        <a href="${contact.site}">${host(contact.site)}</a>
      </div>
    </header>
    <section><h2>${t(labels.selected)}</h2>${projects
      .map(
        (p) => `<div class="project"><h3><a href="${contact.site}${lang === 'en' ? '' : '/ko'}/projects/${p.slug}/">${escape(p.title)}</a><span>${escape(p.stack)}</span></h3>
        <p>${t(p.need)} ${t(p.result)}</p></div>`,
      )
      .join('')}</section>
    <section class="other"><h2>${t(labels.other)}</h2>${otherWork
      .map((w) => `<div class="row"><a href="${contact.github}/${w.repo}">${t(w.name)}</a><div>${t(w.detail)}</div></div>`)
      .join('')}</section>
    ${entries(labels.education, education)}
    ${entries(labels.experience, experience)}
    ${entries(labels.certification, certification)}
    ${entries(labels.training, training)}
    <section class="pub"><h2>${t(labels.publication)}</h2>
      <div class="row"><span class="date">${t(publication.date)}</span><div>
        <strong><a href="${publication.url}">${t(publication.venue)}</a></strong> · ${t(publication.title)}
        <p>${t(publication.about)} ${t(publication.result)}</p>
      </div></div>
    </section>
  </body></html>`;
}

async function ogHtml() {
  const portrait = (await readFile(new URL(`.${profile.portrait}`, publicDir))).toString('base64');
  return `<!doctype html><html><meta charset="utf-8"><style>
    ${fontFaces}
    *{margin:0;box-sizing:border-box}
    body{width:1200px;height:630px;background:#fff;color:${ink};font-family:${font};display:flex;align-items:center;justify-content:space-between;padding:0 96px;border-bottom:16px solid ${action}}
    h1{font-size:96px;line-height:1.05;letter-spacing:-.035em}
    p{font-size:36px;color:${muted};margin-top:20px}
    .ko{font-size:30px;margin-top:8px}
    .url{font-size:28px;color:${action};font-weight:600;margin-top:56px}
    img{width:300px;height:300px;border-radius:50%}
  </style><body>
    <div><h1>${escape(profile.name.en)}</h1><p>${escape(profile.role.en)}</p><p class="ko">${escape(profile.name.ko)} · ${escape(profile.role.ko)}</p><p class="url">${host(contact.site)}</p></div>
    <img src="data:image/jpeg;base64,${portrait}" alt="">
  </body></html>`;
}

const browser = await chromium.launch({ channel: 'chrome' });
try {
  const page = await browser.newPage();
  for (const lang of langs) {
    await page.setContent(resumeHtml(lang), { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const pdf = await page.pdf({ format: 'A4', printBackground: true, preferCSSPageSize: true, tagged: true, outline: false });
    const pages = (await PDFDocument.load(pdf)).getPageCount();
    if (pages !== 1) throw new Error(`resume-${lang}.pdf has ${pages} pages; it must fit on one A4 page`);
    await writeFile(new URL(`resume-${lang}.pdf`, publicDir), pdf);
    console.log(`resume-${lang}.pdf: 1 page, ${pdf.length} bytes`);
  }

  await page.setViewportSize({ width: 1200, height: 630 });
  await page.setContent(await ogHtml(), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await writeFile(new URL('og.png', publicDir), await page.screenshot({ type: 'png' }));
  console.log('og.png: 1200x630');

  const icon = await readFile(new URL('favicon.svg', publicDir), 'utf8');
  await page.setViewportSize({ width: 180, height: 180 });
  await page.setContent(`<body style="margin:0">${icon.replace('<svg ', '<svg width="180" height="180" ')}</body>`);
  await writeFile(new URL('apple-touch-icon.png', publicDir), await page.screenshot({ type: 'png', omitBackground: true }));
  console.log('apple-touch-icon.png: 180x180');
} finally {
  await browser.close();
}
