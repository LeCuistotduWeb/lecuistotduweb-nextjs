import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
	BLOG_POSTS,
	parseCards,
	parseCompare,
	parseFrontmatter,
	parsePost,
	postOgImage,
	slugify,
	VISUAL_NAMES,
} from "./blog";

describe("slugify", () => {
	it("retire accents et ponctuation", () => {
		expect(slugify("1. Les coûts qu'on oublie !")).toBe(
			"1-les-couts-qu-on-oublie",
		);
	});
});

describe("parseFrontmatter", () => {
	it("sépare l'en-tête du corps, valeurs avec deux-points comprises", () => {
		const { data, body } = parseFrontmatter(
			"---\ntitle: Planity ou site : que choisir ?\ndate: 2026-12-11\n---\n\nTexte",
		);
		expect(data).toEqual({
			title: "Planity ou site : que choisir ?",
			date: "2026-12-11",
		});
		expect(body).toBe("Texte");
	});
});

describe("blocs visuels", () => {
	it("lit un bloc cards, picto facultatif", () => {
		expect(
			parseCards(
				"Titre | Texte | wrench | petit budget\nSeul\nAutre | T | | verdict\n",
			),
		).toEqual([
			{
				title: "Titre",
				text: "Texte",
				icon: "wrench",
				verdict: "petit budget",
			},
			{ title: "Seul", text: "", icon: undefined, verdict: undefined },
			{ title: "Autre", text: "T", icon: undefined, verdict: "verdict" },
		]);
	});

	it("lit un bloc compare, en-têtes en première ligne", () => {
		expect(parseCompare("Avant | Après\nlent | rapide")).toEqual({
			left: "Avant",
			right: "Après",
			rows: [{ left: "lent", right: "rapide" }],
		});
	});
});

describe("parsePost", () => {
	const source = `---
title: Titre
description: Résumé
date: 2026-12-11
category: Conseils
service: /tarifs
serviceLabel: Voir les tarifs
---

Intro.

## Premier [intertitre](/x)

### Pas dans le sommaire

## **Second**`;

	it("extrait les intertitres de niveau 2 et le service lié", () => {
		const post = parsePost("mon-article", source);
		expect(post.headings).toEqual([
			{ id: "premier-intertitre", text: "Premier intertitre" },
			{ id: "second", text: "Second" },
		]);
		expect(post.service).toEqual({ to: "/tarifs", label: "Voir les tarifs" });
		expect(post.readingTime).toBe(1);
	});

	it("refuse un article sans champ obligatoire", () => {
		expect(() => parsePost("x", "---\ntitle: T\n---\nTexte")).toThrow(
			/description/,
		);
	});
});

describe("articles publiés", () => {
	it("ont des slugs uniques et des descriptions de 120 à 160 caractères", () => {
		expect(BLOG_POSTS.length).toBeGreaterThan(0);
		expect(new Set(BLOG_POSTS.map((p) => p.slug)).size).toBe(BLOG_POSTS.length);
		for (const post of BLOG_POSTS) {
			expect(post.description.length, post.slug).toBeGreaterThanOrEqual(120);
			expect(post.description.length, post.slug).toBeLessThanOrEqual(160);
			expect(post.date, post.slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
		}
	});

	it("renvoient vers des pages service qui existent", () => {
		for (const post of BLOG_POSTS) {
			if (!post.service) continue;
			expect(
				existsSync(`src/routes${post.service.to}.tsx`),
				`${post.slug} → ${post.service.to}`,
			).toBe(true);
		}
	});

	it("ont leur image de partage (node scripts/og-image.mjs blog)", () => {
		expect(existsSync("public/og-blog.png")).toBe(true);
		for (const post of BLOG_POSTS) {
			const file = `public${postOgImage(post).split("?")[0]}`;
			expect(existsSync(file), file).toBe(true);
		}
	});

	it("n'appellent que des visuels qui existent", () => {
		for (const post of BLOG_POSTS) {
			for (const [, name] of post.body.matchAll(/```visual\s+([\w-]+)/g)) {
				expect(VISUAL_NAMES, `${post.slug} → ${name}`).toContain(name);
			}
		}
	});
});
