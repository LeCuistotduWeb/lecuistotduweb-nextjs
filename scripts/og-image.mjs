// Génère les images de partage (1200×630, LinkedIn, Slack…) :
// public/og-image.png (tout le site), public/og-excel-application.png
// (page « Transformer un fichier Excel en application »), public/og-blog.png
// (accueil du blog) et public/og/blog/<slug>.png (un par article).
// Usage : node scripts/og-image.mjs — puis incrémenter ?v= de l'image modifiée
// (src/config.ts, src/data/excel-app.ts ; les images d'articles sont
// versionnées par leur date). `node scripts/og-image.mjs blog` ne génère que
// les images du blog, après l'ajout ou la retouche d'un article.
import { mkdirSync, readdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const asset = (path) => readFileSync(resolve(root, path)).toString("base64");

const fraunces = asset(
	"node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2",
);
const manrope = asset(
	"node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2",
);
const avatar = asset("public/lcdw-avatar.png");

const siteHtml = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><style>
@font-face { font-family: Fraunces; src: url(data:font/woff2;base64,${fraunces}) format("woff2"); font-weight: 100 900; }
@font-face { font-family: Manrope; src: url(data:font/woff2;base64,${manrope}) format("woff2"); font-weight: 200 800; }
* { margin: 0; box-sizing: border-box; }
body {
	width: 1200px; height: 630px; overflow: hidden; position: relative;
	font-family: Manrope, sans-serif; color: #fff;
	background: linear-gradient(135deg, #253c59 0%, #16253a 100%);
	display: flex; align-items: center; padding: 0 80px; gap: 48px;
}
.glow { position: absolute; border-radius: 50%; filter: blur(90px); }
.glow.coral { width: 520px; height: 520px; right: -120px; top: -180px; background: rgba(242, 83, 83, .35); }
.glow.gold { width: 420px; height: 420px; left: -160px; bottom: -220px; background: rgba(228, 185, 98, .18); }
.text { flex: 1; position: relative; display: flex; flex-direction: column; gap: 22px; }
.alias { font-size: 22px; font-weight: 700; letter-spacing: .18em; text-transform: uppercase; color: #ff8a8a; }
h1 { font-family: Fraunces, serif; font-size: 84px; font-weight: 600; line-height: 1; letter-spacing: -.02em; }
.role { font-size: 34px; font-weight: 600; color: #c5d5e5; }
.avatar { position: relative; width: 380px; height: 380px; flex-shrink: 0; }
.avatar img { width: 100%; height: 100%; }
.url { position: absolute; right: 80px; bottom: 44px; font-size: 22px; font-weight: 700; color: #c5d5e5; }
</style></head><body>
<div class="glow coral"></div><div class="glow gold"></div>
<div class="text">
	<p class="alias">Le Cuistot du Web</p>
	<h1>Gaëtan Boyron</h1>
	<p class="role">Développeur web freelance</p>
</div>
<div class="avatar"><img src="data:image/png;base64,${avatar}" alt=""></div>
<p class="url">lecuistotduweb.fr</p>
</body></html>`;

// Style flyer : bleu nuit, crème et jaune, titre empilé comme sur la page
const excelHtml = `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><style>
@font-face { font-family: Fraunces; src: url(data:font/woff2;base64,${fraunces}) format("woff2"); font-weight: 100 900; }
@font-face { font-family: Manrope; src: url(data:font/woff2;base64,${manrope}) format("woff2"); font-weight: 200 800; }
* { margin: 0; box-sizing: border-box; }
body {
	width: 1200px; height: 630px; overflow: hidden; position: relative;
	font-family: Manrope, sans-serif; background: #f7ebd3; color: #253c59;
	display: flex; align-items: center; padding: 0 72px; gap: 40px;
}
.disc { position: absolute; right: -140px; top: -160px; width: 620px; height: 620px; border-radius: 50%; background: #ecdcb9; }
.text { position: relative; flex: 1; display: flex; flex-direction: column; gap: 24px; }
.kicker { font-size: 22px; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; color: #8c5a12; }
h1 { font-family: Fraunces, serif; font-size: 82px; font-weight: 700; line-height: 1.02; letter-spacing: -.02em; }
h1 span { display: block; color: #a86d1a; }
.bar { width: 90px; height: 9px; border-radius: 9px; background: #f2b45a; }
.who { font-size: 26px; font-weight: 700; color: #253c59cc; }
.art { position: relative; width: 400px; height: 400px; flex-shrink: 0; }
.sheet, .app { position: absolute; border-radius: 22px; overflow: hidden; }
.sheet { left: 0; top: 10px; width: 270px; height: 250px; background: #fff; transform: rotate(-6deg); box-shadow: 8px 10px 0 #253c59;
	background-image: linear-gradient(#253c5922 1px, transparent 1px), linear-gradient(90deg, #253c5922 1px, transparent 1px); background-size: 100% 28px, 66px 100%; }
.app { right: 0; bottom: 0; width: 270px; height: 270px; background: #faf5ec; transform: rotate(3deg); box-shadow: 10px 12px 0 #253c59; }
.app .top { height: 40px; background: #1b314a; display: flex; align-items: center; gap: 8px; padding: 0 16px; }
.app .top i { width: 12px; height: 12px; border-radius: 50%; background: #f25353; }
.app .top i + i { background: #f2b45a; }
.kpis { display: flex; gap: 10px; padding: 16px 16px 0; }
.kpis b { flex: 1; height: 54px; border-radius: 12px; background: #fff; }
.kpis b:first-child { background: #253c59; }
.bars { display: flex; align-items: flex-end; gap: 10px; height: 120px; margin: 16px; padding: 14px; border-radius: 12px; background: #fff; }
.bars b { flex: 1; border-radius: 5px 5px 0 0; background: #253c59cc; }
.bars b.hi { background: #f2b45a; }
.arrow { position: absolute; left: 92px; top: 200px; z-index: 2; width: 74px; height: 74px; border-radius: 50%; background: #f2b45a;
	display: flex; align-items: center; justify-content: center; font-size: 40px; font-weight: 800; color: #1b314a; box-shadow: 0 10px 24px #e3a13f66; }
</style></head><body>
<div class="disc"></div>
<div class="text">
	<p class="kicker">Fichier Excel ou CSV</p>
	<h1>Votre tableur,<span>en vraie application.</span></h1>
	<div class="bar"></div>
	<p class="who">Le Cuistot du Web · lecuistotduweb.fr</p>
</div>
<div class="art">
	<div class="sheet"></div>
	<div class="arrow">→</div>
	<div class="app">
		<div class="top"><i></i><i></i></div>
		<div class="kpis"><b></b><b></b><b></b></div>
		<div class="bars"><b style="height:45%"></b><b style="height:70%"></b><b style="height:40%"></b><b class="hi" style="height:100%"></b><b style="height:62%"></b></div>
	</div>
</div>
</body></html>`;

// Blog : même style flyer, titre de l'article en grand
const escapeHtml = (text) =>
	text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const blogHtml = ({ kicker, title, accent }) => `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><style>
@font-face { font-family: Fraunces; src: url(data:font/woff2;base64,${fraunces}) format("woff2"); font-weight: 100 900; }
@font-face { font-family: Manrope; src: url(data:font/woff2;base64,${manrope}) format("woff2"); font-weight: 200 800; }
* { margin: 0; box-sizing: border-box; }
body {
	width: 1200px; height: 630px; overflow: hidden; position: relative;
	font-family: Manrope, sans-serif; background: #f7ebd3; color: #253c59;
	display: flex; flex-direction: column; justify-content: center; gap: 28px; padding: 0 80px 40px;
}
.disc { position: absolute; right: -160px; top: -200px; width: 560px; height: 560px; border-radius: 50%; background: #ecdcb9; }
.ring { position: absolute; right: 96px; top: 72px; width: 54px; height: 54px; border-radius: 50%; border: 5px solid #f2b45a; }
.pill { position: relative; align-self: flex-start; padding: 10px 22px; border-radius: 999px; background: #1b314a; color: #f7ebd3; font-size: 24px; font-weight: 700; }
h1 { position: relative; max-width: 980px; font-family: Fraunces, serif; font-size: ${accent ? 84 : 68}px; font-weight: 700; line-height: 1.06; letter-spacing: -.02em; text-wrap: balance; }
h1 span { display: block; color: #a86d1a; }
.bar { width: 90px; height: 9px; border-radius: 9px; background: #f2b45a; }
.who { position: absolute; left: 80px; bottom: 52px; display: flex; align-items: center; gap: 18px; font-size: 26px; font-weight: 700; color: #253c59cc; }
.who img { width: 64px; height: 64px; border-radius: 50%; background: #e6d3ae; }
</style></head><body>
<div class="disc"></div><div class="ring"></div>
<p class="pill">${escapeHtml(kicker)}</p>
<h1>${escapeHtml(title)}${accent ? `<span>${escapeHtml(accent)}</span>` : ""}</h1>
<div class="bar"></div>
<p class="who"><img src="data:image/png;base64,${avatar}" alt="">Le Cuistot du Web · Blog</p>
</body></html>`;

/** Champs `clé: valeur` du frontmatter d'un article (voir src/lib/blog.ts) */
function frontmatter(source) {
	const block = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? "";
	return Object.fromEntries(
		block
			.split(/\r?\n/)
			.map((line) => line.match(/^([A-Za-z]+):\s*(.*)$/))
			.filter(Boolean)
			.map(([, key, value]) => [
				key,
				value.trim().replace(/^(["'])(.*)\1$/, "$2"),
			]),
	);
}

const blogDir = resolve(root, "src/content/blog");
mkdirSync(resolve(root, "public/og/blog"), { recursive: true });
const blogImages = [
	[
		blogHtml({
			kicker: "Le blog",
			title: "Des conseils concrets,",
			accent: "sans jargon.",
		}),
		"public/og-blog.png",
	],
	...readdirSync(blogDir)
		.filter((file) => file.endsWith(".md"))
		.map((file) => {
			const data = frontmatter(readFileSync(resolve(blogDir, file), "utf8"));
			return [
				blogHtml({ kicker: data.category, title: data.title }),
				`public/og/blog/${file.replace(/\.md$/, ".png")}`,
			];
		}),
];

const onlyBlog = process.argv[2] === "blog";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [html, file] of [
	...(onlyBlog
		? []
		: [
				[siteHtml, "public/og-image.png"],
				[excelHtml, "public/og-excel-application.png"],
			]),
	...blogImages,
]) {
	await page.setContent(html);
	await page.evaluate(() => document.fonts.ready);
	await page.screenshot({ path: resolve(root, file) });
	console.log(`${file} généré`);
}
await browser.close();
