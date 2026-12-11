import { describe, expect, it } from "vitest";
import { buildTable, parseNumber, toCsv } from "./spreadsheet";

describe("parseNumber", () => {
	it("lit les nombres à la française et à l'anglaise", () => {
		expect(parseNumber("1 234,50 €")).toBe(1234.5);
		expect(parseNumber("1 234,5")).toBe(1234.5);
		expect(parseNumber("1,234.50")).toBe(1234.5);
		expect(parseNumber("1.234,50")).toBe(1234.5);
		expect(parseNumber("12 %")).toBe(12);
		expect(parseNumber("-3,2")).toBe(-3.2);
		expect(parseNumber("42")).toBe(42);
	});

	it("refuse ce qui n'est pas un nombre", () => {
		expect(parseNumber("")).toBeNull();
		expect(parseNumber("Vernon")).toBeNull();
		expect(parseNumber("12/03/2026")).toBeNull();
		expect(parseNumber("€")).toBeNull();
	});
});

describe("buildTable", () => {
	it("prend la première ligne non vide comme en-tête et détecte les types", () => {
		const table = buildTable("Feuille", [
			[null, null, null],
			["Client", "Montant", ""],
			["Dupont", "1 200,00", null],
			["Martin", 350, null],
			[null, null, null],
		]);
		expect(table.columns).toEqual([
			{ name: "Client", kind: "text" },
			{ name: "Montant", kind: "measure", unit: "€", aggregate: "sum" },
		]);
		expect(table.rows).toEqual([
			["Dupont", "1 200,00"],
			["Martin", "350"],
		]);
	});

	it("nomme les en-têtes vides ou en double", () => {
		const table = buildTable("F", [
			["Prix", "", "Prix"],
			["1", "a", "2"],
		]);
		expect(table.columns.map((c) => c.name)).toEqual([
			"Prix",
			"Colonne 2",
			"Prix (2)",
		]);
	});

	it("convertit les dates Excel restées en nombre de jours", () => {
		const table = buildTable("F", [["Date de livraison"], [46093], [46094]]);
		expect(table.columns[0].kind).toBe("date");
		expect(table.rows).toEqual([["12/03/2026"], ["13/03/2026"]]);
	});

	it("formate les dates et booléens d'Excel", () => {
		const table = buildTable("F", [
			["Date", "Payé"],
			[new Date(Date.UTC(2026, 2, 12)), true],
		]);
		expect(table.rows[0]).toEqual(["12/03/2026", "Oui"]);
	});
});

describe("toCsv", () => {
	it("exporte au format Excel français", () => {
		const csv = toCsv({
			name: "T",
			columns: [
				{ name: "Nom", kind: "text" },
				{ name: "Note", kind: "text" },
			],
			rows: [["Dupont", 'dit "ok"; merci']],
		});
		expect(csv).toBe('﻿Nom;Note\r\nDupont;"dit ""ok""; merci"');
	});
});
