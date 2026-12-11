// Tableaux de la démo « Transformer un fichier Excel en application » :
// construction à partir de lignes brutes (comme celles d'un tableur) et
// export CSV.

import {
	analyzeColumn,
	type Cell,
	excelSerialToText,
	type Table,
} from "./table-insights";

export type { Cell, Column, Table } from "./table-insights";
export { formatNumber, parseNumber } from "./table-insights";

export const MAX_ROWS = 5000;

function cellToText(value: unknown): Cell {
	if (value === null || value === undefined) return "";
	if (value instanceof Date) {
		return Number.isNaN(value.getTime())
			? ""
			: value.toLocaleDateString("fr-FR", { timeZone: "UTC" });
	}
	if (typeof value === "boolean") return value ? "Oui" : "Non";
	if (typeof value === "number") {
		return Number.isInteger(value)
			? String(value)
			: String(Math.round(value * 100) / 100).replace(".", ",");
	}
	return String(value).trim();
}

/**
 * Construit un tableau à partir des lignes brutes : la première ligne non
 * vide donne les en-têtes, les colonnes et lignes entièrement vides sont
 * retirées, et chaque colonne reçoit une nature (montant, date, statut…).
 */
export function buildTable(name: string, raw: unknown[][]): Table {
	const lines = raw
		.map((line) => line.map(cellToText))
		.filter((line) => line.some((cell) => cell !== ""));
	const [header = [], ...body] = lines;
	const width = Math.max(header.length, ...body.map((line) => line.length));
	const keep = Array.from({ length: width }, (_, index) => index).filter(
		(index) =>
			(header[index] ?? "") !== "" ||
			body.some((line) => (line[index] ?? "") !== ""),
	);
	const rows = body
		.slice(0, MAX_ROWS)
		.map((line) => keep.map((index) => line[index] ?? ""));
	const used = new Set<string>();
	const columns = keep.map((index, position) => {
		let label = header[index] || `Colonne ${position + 1}`;
		// En-têtes en double : « Prix », « Prix (2) »
		for (let n = 2; used.has(label); n++) {
			label = `${header[index] || `Colonne ${position + 1}`} (${n})`;
		}
		used.add(label);
		const { excelSerial, ...column } = analyzeColumn(
			label,
			rows.map((row) => row[position]),
		);
		if (excelSerial) {
			for (const row of rows) row[position] = excelSerialToText(row[position]);
		}
		return column;
	});
	return { name, columns, rows };
}

/** Export CSV au format Excel français : point-virgule et BOM UTF-8 */
export function toCsv(table: Table): string {
	const quote = (value: string) =>
		/[";\n\r]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;
	const lines = [
		table.columns.map((column) => quote(column.name)).join(";"),
		...table.rows.map((row) => row.map(quote).join(";")),
	];
	return `﻿${lines.join("\r\n")}`;
}
