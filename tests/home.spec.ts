import { expect, type Page, test } from "@playwright/test";

const LINKEDIN_URL =
	"https://www.linkedin.com/in/ga%C3%ABtan-boyron-developpeur-web/";

const INTRO_KEY = "lcdw-intro-seen";
const HOME_TITLE = "Gaëtan Boyron — Développeur web freelance à Vernon (Eure)";

// Hors tests dédiés, l'écran de chargement est considéré comme déjà vu
test.beforeEach(async ({ page }, testInfo) => {
	if (!testInfo.title.startsWith("intro")) {
		await page.addInitScript(
			(key) => sessionStorage.setItem(key, "1"),
			INTRO_KEY,
		);
	}
	await page.goto("/");
});

// Une carte (section) par son titre ; .last() = la carte, pas le chapitre qui la contient
function cardByTitle(page: Page, name: string) {
	return page
		.locator("section", { has: page.getByRole("heading", { name }) })
		.last();
}

async function waitForHydration(page: Page) {
	await page.waitForFunction(() => {
		const link = document.querySelector("nav a");
		return !!link && Object.keys(link).some((k) => k.startsWith("__react"));
	});
}

test("has title", async ({ page }) => {
	await expect(page).toHaveTitle(
		"Gaëtan Boyron — Développeur web freelance à Vernon (Eure)",
	);
});

test("about chapter links to the /cv page", async ({ page }) => {
	const link = page
		.locator("#profil")
		.getByRole("link", { name: "Voir mon CV" });
	await expect(link).toHaveAttribute("href", "/cv");
});

test("/cv renders the ATS resume", async ({ page }) => {
	await page.goto("/cv");
	await expect(
		page.getByRole("heading", { level: 1, name: "Gaëtan Boyron" }),
	).toBeVisible();
	await expect(page.getByText("Développeur Fullstack React/Node.js")).toBeVisible();
	// La catégorie Tests liste les outils end-to-end
	// (Cypress figure aussi dans les technos d'une expérience : on vise la ligne)
	await expect(
		page.getByText("Jest, React Testing Library, Cypress, Playwright"),
	).toBeVisible();
	// Chaque expérience liste ses technos
	await expect(page.getByText("Technos :").first()).toBeVisible();
	await expect(
		page.getByRole("button", { name: /Imprimer/ }),
	).toBeVisible();
});

test("contact card shows status and links", async ({ page }) => {
	const card = cardByTitle(page, "Contact");
	await expect(card).toBeVisible();
	await expect(card.getByText(/^(Disponible|Indisponible)/)).toBeVisible();
	await expect(
		card.getByRole("link", { name: "contact@lecuistotduweb.fr" }),
	).toHaveAttribute("href", "mailto:contact@lecuistotduweb.fr");
	await expect(
		card.getByRole("link", { name: /Prendre rendez-vous/ }),
	).toHaveAttribute("href", "https://cal.com/lecuistotduweb/30min");
});

test("contact form validates before sending", async ({ page }) => {
	await waitForHydration(page);
	const form = cardByTitle(page, "Contact").getByRole("form", {
		name: "Formulaire de contact",
	});
	const topic = form.getByRole("combobox", { name: "Sujet" });
	await topic.click();
	await expect(form.getByRole("option")).toHaveCount(4);
	await topic.fill("mainten");
	await expect(form.getByRole("option")).toHaveCount(1);
	await topic.press("ArrowDown");
	await topic.press("Enter");
	await expect(topic).toHaveValue("Maintenance et évolutions");
	await expect(form.getByRole("listbox")).toBeHidden();
	await form.getByLabel("E-mail").fill("pas-un-mail");
	await form.getByRole("button", { name: "Envoyer" }).click();
	await expect(form.getByText("Indiquez votre nom")).toBeVisible();
	await expect(form.getByText("Adresse e-mail invalide")).toBeVisible();
	await expect(form.getByText("Quelques mots de plus ?")).toBeVisible();
	await expect(form.getByLabel("Nom")).toHaveAttribute("aria-invalid", "true");
});

test("/profil redirects to the about page", async ({ page }) => {
	await page.goto("/profil");
	await expect(page).toHaveURL(/\/a-propos$/);
	await expect(page.getByRole("heading", { level: 1 })).toContainText(
		"Développeur web indépendant",
	);
});

test("/freelance redirects to the offer chapter", async ({ page }) => {
	await page.goto("/freelance");
	await expect(page).toHaveURL(/\/#offre$/);
});

test("offer link prefills the contact topic", async ({ page }) => {
	await waitForHydration(page);
	await page.getByRole("link", { name: "En parler" }).first().click();
	await expect(page).toHaveURL(/\/#contact$/);
	const form = cardByTitle(page, "Contact").getByRole("form", {
		name: "Formulaire de contact",
	});
	// Le premier « En parler » est celui de la première offre secondaire
	await expect(form.getByRole("combobox", { name: "Sujet" })).toHaveValue(
		"Renfort fullstack React / Node.js",
	);
});

test("contact card links to LinkedIn in a new tab", async ({ page }) => {
	const link = cardByTitle(page, "Contact").getByRole("link", {
		name: "LinkedIn",
	});
	await expect(link).toHaveAttribute("href", LINKEDIN_URL);
	await expect(link).toHaveAttribute("target", "_blank");
});

test("projects story follows the scroll and opens details", async ({
	page,
}) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await waitForHydration(page);
	const story = page.locator("#projets");
	const counter = story.getByText(/^\d{2} \/ 03 · /);

	// Le projet lu au milieu de l'écran pilote l'écran épinglé
	await story
		.getByRole("heading", { name: "Infogreffe", level: 3 })
		.first()
		.evaluate((el) => el.scrollIntoView({ block: "center" }));
	await expect(counter).toHaveText("02 / 03 · Infogreffe");

	await story.getByLabel("Voir le projet Infogreffe").click();
	const dialog = page.getByRole("dialog");
	await expect(dialog.getByRole("heading", { name: "Infogreffe" })).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(dialog).toBeHidden();
});

test("projects story links to all projects", async ({ page }) => {
	await waitForHydration(page);
	await page
		.locator("#projets")
		.getByRole("link", { name: "Voir toutes les réalisations" })
		.click();
	await expect(page).toHaveURL(/\/realisations$/);
	await expect(page).toHaveTitle("Réalisations — Gaëtan Boyron");
});

/** Nombre affiché sur un bouton de filtre (« Tous 11 », « Freelance 03 »). */
async function filterCount(page: Page, name: RegExp) {
	const text = await page.getByRole("button", { name }).textContent();
	return Number(text?.match(/\d+/)?.[0]);
}

test("/realisations lists every project with details", async ({ page }) => {
	await page.goto("/realisations");
	await expect(
		page.getByRole("heading", { level: 1, name: /réalisations/i }),
	).toBeVisible();
	const rows = page.getByRole("button", { name: /^Voir le projet / });
	const total = await filterCount(page, /^Tous/);
	expect(total).toBeGreaterThanOrEqual(10);
	await expect(rows).toHaveCount(total);
	await waitForHydration(page);
	await page.getByRole("button", { name: "Voir le projet Blissim" }).click();
	const dialog = page.getByRole("dialog");
	await expect(dialog.getByRole("heading", { name: "Blissim" })).toBeVisible();
});

test("/realisations filters projects by kind", async ({ page }) => {
	await page.goto("/realisations");
	await waitForHydration(page);
	const rows = page.getByRole("button", { name: /^Voir le projet / });
	const total = await filterCount(page, /^Tous/);
	const freelance = await filterCount(page, /^Freelance/);
	expect(freelance).toBeGreaterThan(0);
	await page.getByRole("button", { name: /^Freelance/ }).click();
	await expect(rows).toHaveCount(freelance);
	await expect(
		page.getByRole("button", { name: "Voir le projet Fnac Darty" }),
	).toHaveCount(0);
	await page.getByRole("button", { name: /^Tous/ }).click();
	await expect(rows).toHaveCount(total);
});

const CHAPTERS: { id: string; label: string; oldRoute?: boolean }[] = [
	{ id: "projets", label: "Réalisations", oldRoute: true },
	{ id: "offre", label: "Offres", oldRoute: true },
	{ id: "profil", label: "À propos" },
	{ id: "contact", label: "Contact", oldRoute: true },
];

for (const chapter of CHAPTERS) {
	test(`anchor #${chapter.id} lands on its chapter`, async ({ page }) => {
		await page.goto(`/#${chapter.id}`);
		await expect(page).toHaveTitle(HOME_TITLE);
		const nav = page.getByRole("navigation", { name: "Chapitres" });
		await expect(
			nav.getByRole("link", { name: chapter.label, exact: true }),
		).toHaveAttribute("aria-current", "page");
		const section = page.locator(`section#${chapter.id}`);
		// Le chapitre est en haut de l'écran, sous le menu
		await expect
			.poll(() =>
				section.evaluate((el) => Math.round(el.getBoundingClientRect().top)),
			)
			.toBeLessThan(120);
	});

	if (!chapter.oldRoute) continue;
	test(`old route /${chapter.id} redirects to its anchor`, async ({ page }) => {
		await page.goto(`/${chapter.id}`);
		await expect(page).toHaveURL(new RegExp(`/#${chapter.id}$`));
	});
}

test("old route /experience redirects to the parcours on /a-propos", async ({
	page,
}) => {
	await page.goto("/experience");
	await expect(page).toHaveURL(/\/a-propos#parcours$/);
});

test("scrolling updates the active chapter, URL and title", async ({ page }) => {
	await waitForHydration(page);
	await page.evaluate(() =>
		window.scrollTo(0, document.getElementById("projets")?.offsetTop ?? 0),
	);
	await expect(page).toHaveURL(/\/#projets$/);
	await expect(page).toHaveTitle(HOME_TITLE);
	await expect(
		page
			.getByRole("navigation", { name: "Chapitres" })
			.getByRole("link", { name: "Réalisations", exact: true }),
	).toHaveAttribute("aria-current", "page");
});

test("menu scrolls to a chapter without reloading", async ({ page }) => {
	await waitForHydration(page);
	await page.evaluate(() => {
		(window as unknown as { marker: boolean }).marker = true;
	});
	await page
		.getByRole("navigation", { name: "Chapitres" })
		.getByRole("link", { name: "Contact", exact: true })
		.click();
	await expect(page).toHaveURL(/\/#contact$/);
	await expect
		.poll(() =>
			page
				.locator("section#contact")
				.evaluate((el) => Math.round(el.getBoundingClientRect().top)),
		)
		.toBeLessThan(120);
	expect(
		await page.evaluate(() => (window as unknown as { marker?: boolean }).marker),
	).toBe(true);
});

test("intro plays once per session and can be skipped", async ({ page }) => {
	const loader = page.locator(".intro-loader");
	await expect(loader).toBeVisible();
	await expect(page.getByText(/^\d+%$/)).toBeVisible();
	await waitForHydration(page);
	await page.getByRole("button", { name: "Passer l'intro" }).click();
	await expect(loader).toHaveCount(0);
	await expect(page.locator("html")).not.toHaveClass(/intro-playing/);
	await expect(page.locator("main")).not.toHaveAttribute("inert");

	// Même session : pas rejoué
	await page.reload();
	await expect(loader).toBeHidden();
});

test("intro ends on its own and reveals the page", async ({ page }) => {
	await expect(page.locator(".intro-loader")).toHaveCount(0, {
		timeout: 6000,
	});
	await expect(
		page.locator("[data-avatar-target]"),
	).toBeVisible();
	await expect(
		page.getByRole("heading", { level: 1, name: /Votre projet web, cuisiné sur mesure/ }),
	).toBeInViewport();
});

test("contact card copies the e-mail address", async ({ page, context }) => {
	await context.grantPermissions(["clipboard-read", "clipboard-write"]);
	await page.goto("/#contact");
	const card = cardByTitle(page, "Contact");
	await expect
		.poll(async () => {
			await card.getByRole("button", { name: "Copier l'adresse e-mail" }).click();
			return page.evaluate(() => navigator.clipboard.readText());
		})
		.toBe("contact@lecuistotduweb.fr");
	await expect(
		card.getByRole("link", { name: "contact@lecuistotduweb.fr" }),
	).toHaveAttribute("href", "mailto:contact@lecuistotduweb.fr");
});
