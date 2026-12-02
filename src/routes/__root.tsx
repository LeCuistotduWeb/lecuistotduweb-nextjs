import frauncesLatin from "@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2?url";
import manropeLatin from "@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2?url";
import { TanStackDevtools } from "@tanstack/react-devtools";
import {
	createRootRoute,
	HeadContent,
	Link,
	Scripts,
} from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { AiAgentNote } from "#/components/ai-agent-note";
import { AnimatedBackground } from "#/components/animated-background";
import { CookieBanner } from "#/components/cookie-banner";
import { CursorFollower } from "#/components/cursor-follower";
import { Button } from "#/components/ui/button";
import { consentScript } from "#/lib/consent";
import appCss from "../styles.css?url";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				title: "Gaëtan Boyron — Développeur web freelance à Vernon (Eure)",
			},
		],
		links: [
			// Police des titres préchargée aussi : évite que le titre change de
			// taille à son arrivée et décale la page (CLS)
			{
				rel: "preload",
				href: frauncesLatin,
				as: "font",
				type: "font/woff2",
				crossOrigin: "anonymous",
			},
			{
				rel: "preload",
				href: manropeLatin,
				as: "font",
				type: "font/woff2",
				crossOrigin: "anonymous",
			},
			{
				rel: "stylesheet",
				href: appCss,
			},
			{
				rel: "icon",
				href: "/favicon.ico",
				sizes: "48x48",
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "32x32",
				href: "/favicon-32x32.png",
			},
			{
				rel: "icon",
				type: "image/png",
				sizes: "16x16",
				href: "/favicon-16x16.png",
			},
			{
				rel: "apple-touch-icon",
				href: "/apple-touch-icon.png",
			},
		],
	}),
	shellComponent: RootDocument,
	notFoundComponent: NotFound,
});

function NotFound() {
	return (
		<main className="page-wrap flex min-h-dvh flex-col items-center justify-center gap-4 text-center">
			<p className="text-sm font-semibold uppercase tracking-widest text-[#e3a13f]">
				404
			</p>
			<h1 className="display-title text-4xl">Page introuvable</h1>
			<p className="text-muted-foreground">
				Cette page n'existe pas ou a été déplacée.
			</p>
			<Button asChild variant="outline" size="lg">
				<Link to="/">Retour à l'accueil</Link>
			</Button>
		</main>
	);
}

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme:dark)').matches))document.documentElement.classList.add('dark')}catch(e){}})();`;

// Avant le premier rendu : faut-il jouer l'écran de chargement (une fois par
// session, pages en chapitres uniquement, pas si mouvement réduit) et cacher
// les éléments à révéler au scroll ? Si le JS de l'app n'a pas démarré après
// 4 s, on réaffiche tout (secours).
const experienceScript = `(function(){var d=document.documentElement;try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches;var p=location.hostname.indexOf('rangeo.')!==0&&/^\\/(projets|offre|contact)?\\/?$/.test(location.pathname);if(!r){d.classList.add('reveal-ready');setTimeout(function(){if(!window.__lcdwAnim)d.classList.remove('reveal-ready')},4000)}if(r||!p||sessionStorage.getItem('lcdw-intro-seen'))d.classList.add('intro-skip');else d.classList.add('intro-playing')}catch(e){d.classList.add('intro-skip')}})();`;

// GA4 uniquement après accord du visiteur (voir #/lib/consent)
const gaScript = consentScript(import.meta.env.PROD);

// Fonction appelée par un agent IA qui a lu la note cachée (AiAgentNote) :
// envoie l'event GA `ai_agent_visit`. Définie avant l'hydratation pour être
// disponible même si l'agent l'appelle tôt.
// Nom d'agent : 2 à 40 caractères (sinon "unknown"), en minuscules.
const aiAgentScript = `window.aiAgentSignal=function(a,m){a=String(a||'').toLowerCase().trim().slice(0,40);if(a.length<2)a='unknown';gtag('event','ai_agent_visit',{agent_name:a,method:m==='url'?'url':'js',page_path:location.pathname});return true};`;

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="fr" suppressHydrationWarning>
			<head>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: inline theme init must run before paint */}
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: intro / reveal init must run before paint */}
				<script dangerouslySetInnerHTML={{ __html: experienceScript }} />
				<noscript>
					<style>{".intro-loader{display:none}"}</style>
				</noscript>
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: GA4 init, soumis au consentement */}
				<script dangerouslySetInnerHTML={{ __html: gaScript }} />
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: AI agent signal */}
				<script dangerouslySetInnerHTML={{ __html: aiAgentScript }} />
				<HeadContent />
			</head>
			<body>
				{children}
				<AiAgentNote />
				<CookieBanner />
				<CursorFollower />
				<TanStackDevtools
					config={{
						position: "bottom-left",
					}}
					plugins={[
						{
							name: "Tanstack Router",
							render: <TanStackRouterDevtoolsPanel />,
						},
					]}
				/>
				{/* Fond décoratif en fin de document : hors du flux de lecture,
				    affiché derrière le contenu par position fixed et z-index */}
				<AnimatedBackground />
				<Scripts />
			</body>
		</html>
	);
}
