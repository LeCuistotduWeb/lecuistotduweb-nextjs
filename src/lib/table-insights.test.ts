import { describe, expect, it } from "vitest";
import { buildTable } from "./spreadsheet";
import {
	analyzeColumn,
	computeInsights,
	groupBy,
	parseDate,
} from "./table-insights";

const kind = (name: string, values: string[]) =>
	analyzeColumn(name, values).kind;

describe("parseDate", () => {
	it("lit les formats courants et refuse les dates impossibles", () => {
		expect(parseDate("12/03/2026")).toBe(Date.UTC(2026, 2, 12));
		expect(parseDate("2026-03-12T10:00:00")).toBe(Date.UTC(2026, 2, 12));
		expect(parseDate("12-03-26")).toBe(Date.UTC(2026, 2, 12));
		expect(parseDate("03/25/2026")).toBe(Date.UTC(2026, 2, 25));
		expect(parseDate("31/02/2026")).toBeNull();
		expect(parseDate("1234")).toBeNull();
	});
});

describe("analyzeColumn", () => {
	it("ne prend pas les codes pour des mesures", () => {
		expect(kind("Code postal", ["27200", "27000", "75011"])).toBe("identifier");
		expect(kind("CP", ["27200", "27000"])).toBe("identifier");
		expect(kind("Téléphone", ["06 73 40 10 45", "02 32 00 00 00"])).toBe(
			"identifier",
		);
		expect(kind("Contact", ["0673401045", "0232000000"])).toBe("identifier");
		expect(kind("N°", ["1", "2", "3", "4", "5", "6"])).toBe("identifier");
		expect(kind("Commande", ["1001", "1002", "1003", "1004", "1005"])).toBe(
			"identifier",
		);
		expect(kind("Email", ["a@b.fr", "c@d.com"])).toBe("identifier");
	});

	it("reconnaît dates, oui/non, années et catégories", () => {
		expect(kind("Créé le", ["02/12/2026", "2026-12-03"])).toBe("date");
		expect(kind("Payé", ["Oui", "Non", "Oui"])).toBe("boolean");
		expect(kind("Livré", ["x", "", "x", ""])).toBe("boolean");
		expect(kind("Année", ["2024", "2025", "2026"])).toBe("category");
		expect(
			kind("Statut", ["Livrée", "En cours", "Livrée", "Annulée", "Livrée"]),
		).toBe("category");
		expect(kind("Client", ["Dupont", "Martin", "Durand", "Petit"])).toBe(
			"text",
		);
	});

	it("choisit total ou moyenne selon la mesure", () => {
		expect(analyzeColumn("Montant", ["10", "20"])).toMatchObject({
			kind: "measure",
			unit: "€",
			aggregate: "sum",
		});
		expect(analyzeColumn("Prix unitaire", ["3,5", "4"])).toMatchObject({
			unit: "€",
			aggregate: "average",
		});
		expect(analyzeColumn("Prix total", ["35", "40"]).aggregate).toBe("sum");
		expect(analyzeColumn("Remplissage", ["12 %", "40 %"])).toMatchObject({
			unit: "%",
			aggregate: "average",
		});
		expect(analyzeColumn("Note", ["4", "5", "3"]).aggregate).toBe("average");
		expect(analyzeColumn("Quantité", ["4", "5", "3"])).toMatchObject({
			aggregate: "sum",
			unit: undefined,
		});
	});
});

describe("computeInsights", () => {
	const table = buildTable("Commandes", [
		[
			"N° commande",
			"Date",
			"Client",
			"Code postal",
			"Statut",
			"Prix unitaire",
			"Montant",
		],
		["1001", "02/12/2026", "Dupont", "27200", "Livrée", "3,50", "35"],
		["1002", "03/12/2026", "Martin", "27000", "En cours", "4,00", "80"],
		["1003", "15/01/2027", "Dupont", "27200", "Livrée", "3,50", "70"],
		["1004", "20/01/2027", "Durand", "75011", "Livrée", "5,00", "15"],
		["1005", "21/01/2027", "Petit", "27200", "Annulée", "4,00", "40"],
	]);

	it("additionne le montant, pas les codes ni les prix unitaires", () => {
		const insights = computeInsights(table);
		expect(insights.map((i) => i.label)).toEqual([
			"Lignes",
			"Total · Montant",
			"Période · Date",
			"Majoritaire · Statut",
		]);
		expect(insights[1].value).toBe("240 €");
		expect(insights[2].value).toBe("2026 → 2027");
		expect(insights[3].value).toBe("Livrée");
	});

	it("regroupe par mois dans l'ordre chronologique", () => {
		const bars = groupBy(table, 1, 6);
		expect(bars.map((b) => b.total)).toEqual([115, 125]);
	});

	it("fait la moyenne des prix unitaires par groupe", () => {
		const bars = groupBy(table, 4, 5);
		expect(bars.find((b) => b.label === "Livrée")?.total).toBe(4);
	});
});
