// Analyse des colonnes d'un tableau pour la démo « Excel en application » :
// on devine ce que contient chaque colonne (montant, date, statut, code…)
// pour choisir des indicateurs qui ont du sens. Une colonne de codes postaux
// ou de téléphones ne doit pas être additionnée, un prix unitaire se résume
// par une moyenne, un statut par sa valeur la plus fréquente.

export type ColumnKind =
	/** Nombre qui se mesure : montant, quantité, prix, taux… */
	| "measure"
	| "date"
	/** Oui / non, vrai / faux, case cochée */
	| "boolean"
	/** Peu de valeurs différentes qui se répètent : statut, ville, catégorie */
	| "category"
	/** Code, référence, téléphone, e-mail : ni additionné ni regroupé */
	| "identifier"
	| "text";

export type Column = {
	name: string;
	kind: ColumnKind;
	/** Mesures : unité affichée après la valeur */
	unit?: "€" | "%";
	/** Mesures : un total a-t-il un sens (montant) ou plutôt une moyenne (prix unitaire) ? */
	aggregate?: "sum" | "average";
};

export type Cell = string;

export type Table = {
	name: string;
	columns: Column[];
	rows: Cell[][];
};

const DAY = 86_400_000;
const EXCEL_EPOCH = Date.UTC(1899, 11, 30);

/** Minuscules sans accents, pour comparer les en-têtes */
function normalize(text: string) {
	return text.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

const hints = (pattern: string) => new RegExp(pattern, "i");

const IDENTIFIER_NAME = hints(
	`(^|[^a-z])(id|code|ref|reference|n°|no|num|numero|siret|siren|tva|iban|bic|ean|sku|gtin|isbn|tel|telephone|portable|mobile|phone|fax|cp|postal|zip|matricule|immatriculation|dossier|facture n|commande n|e-?mail|courriel|site|url|lien)([^a-z]|$)`,
);
const DATE_NAME = hints(
	`(^|[^a-z])(date|jour|echeance|naissance|creation|livraison|debut|fin|created|updated|day)([^a-z]|$)`,
);
const YEAR_NAME = hints(
	`(^|[^a-z])(annee|an|year|exercice|millesime)([^a-z]|$)`,
);
const MONEY_NAME = hints(
	`€|(^|[^a-z])(eur|euros?|montant|prix|ca|chiffre|cout|tarif|total|ht|ttc|salaire|budget|depense|recette|paiement|remise|acompte|solde|marge|benefice|facture)([^a-z]|$)`,
);
const PERCENT_NAME = hints(
	`%|(^|[^a-z])(taux|pourcentage|pct|ratio)([^a-z]|$)`,
);
const AVERAGE_NAME = hints(
	`(^|[^a-z])(prix|tarif|taux|note|moyenne?|age|score|temperature|unitaire|pu|latitude|longitude|lat|lng|lon|ratio|indice|niveau|evaluation|satisfaction|pourcentage|seuil|alerte|minimum|maximum|min|max|objectif)([^a-z]|$)`,
);
const SUM_NAME = hints(
	`(^|[^a-z])(total|montant|ca|chiffre|quantite|qte|qty|nombre|nb|volume|stock|heures|depense|recette|budget|ventes?)([^a-z]|$)`,
);
const STATUS_NAME = hints(
	`(^|[^a-z])(statut|status|etat|etape|categorie|type|famille|rubrique|priorite|phase)([^a-z]|$)`,
);
const BOOLEAN_VALUES = new Set([
	"oui",
	"non",
	"vrai",
	"faux",
	"true",
	"false",
	"yes",
	"no",
	"ok",
	"x",
	"✓",
	"✔",
	"☑",
]);
const TRUE_VALUES = new Set([
	"oui",
	"vrai",
	"true",
	"yes",
	"ok",
	"x",
	"✓",
	"✔",
	"☑",
]);

/**
 * Lit un nombre écrit à la française ou à l'anglaise : « 1 234,50 € »,
 * « 1,234.50 », « 12 % ». Renvoie null si ce n'est pas un nombre.
 */
export function parseNumber(raw: string): number | null {
	const text = raw.replace(/[\s  €$£%]/g, "");
	if (!/^[-+]?[\d.,]+$/.test(text) || !/\d/.test(text)) return null;
	const lastComma = text.lastIndexOf(",");
	const lastDot = text.lastIndexOf(".");
	let normalized = text;
	if (lastComma > -1 && lastDot > -1) {
		// Le dernier séparateur est le séparateur décimal
		normalized =
			lastComma > lastDot
				? text.replace(/\./g, "").replace(",", ".")
				: text.replace(/,/g, "");
	} else if (lastComma > -1) {
		// « 1,5 » : décimale ; « 1,234,567 » : milliers
		normalized =
			text.split(",").length > 2
				? text.replace(/,/g, "")
				: text.replace(",", ".");
	} else if (text.split(".").length > 2) {
		normalized = text.replace(/\./g, "");
	}
	const value = Number(normalized);
	return Number.isFinite(value) ? value : null;
}

function utc(year: number, month: number, day: number) {
	if (month < 1 || month > 12 || day < 1 || day > 31) return null;
	const time = Date.UTC(year, month - 1, day);
	// Refuse le 31/02, que Date.UTC décalerait au mois suivant
	return new Date(time).getUTCDate() === day ? time : null;
}

/**
 * Lit une date « 12/03/2026 », « 12-03-26 », « 2026-03-12 » (avec ou sans
 * heure). Renvoie un horodatage UTC, ou null.
 */
export function parseDate(raw: string): number | null {
	const text = raw.trim();
	const iso = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[ T].*)?$/);
	if (iso) return utc(Number(iso[1]), Number(iso[2]), Number(iso[3]));
	const fr = text.match(
		/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})(?:[ T,]+\d{1,2}[:h]\d{2}(?::\d{2})?)?$/,
	);
	if (!fr) return null;
	let day = Number(fr[1]);
	let month = Number(fr[2]);
	const year = fr[3].length === 2 ? 2000 + Number(fr[3]) : Number(fr[3]);
	// Ordre américain (mois/jour) quand le jour ne peut pas être un mois
	if (month > 12 && day <= 12) [day, month] = [month, day];
	return utc(year, month, day);
}

export function formatDate(time: number) {
	return new Date(time).toLocaleDateString("fr-FR", { timeZone: "UTC" });
}

function parseBoolean(raw: string) {
	return TRUE_VALUES.has(normalize(raw.trim()));
}

const share = (values: string[], test: (value: string) => boolean) =>
	values.length === 0 ? 0 : values.filter(test).length / values.length;

/** Série 1, 2, 3… ou 1001, 1002… : un numéro de ligne, pas une mesure */
function isSequence(numbers: number[]) {
	if (numbers.length < 5 || !numbers.every(Number.isInteger)) return false;
	const step = numbers[1] - numbers[0];
	return (
		step !== 0 &&
		Math.abs(step) <= 10 &&
		numbers.every((n, i) => i === 0 || n - numbers[i - 1] === step)
	);
}

export type ColumnAnalysis = Column & {
	/** Dates Excel stockées en nombre de jours (45000…) à convertir */
	excelSerial?: boolean;
};

/** Devine la nature d'une colonne à partir de son en-tête et de ses valeurs */
export function analyzeColumn(name: string, cells: Cell[]): ColumnAnalysis {
	const key = normalize(name);
	const values = cells.map((cell) => cell.trim()).filter(Boolean);
	if (values.length === 0) return { name, kind: "text" };
	const distinct = new Set(values.map(normalize));

	// Oui / non (une colonne de cases « x » laisse les « non » vides)
	if (
		[...distinct].every((value) => BOOLEAN_VALUES.has(value)) &&
		(distinct.size === 2 ||
			(distinct.size === 1 && values.length < cells.length))
	) {
		return { name, kind: "boolean" };
	}

	// E-mails, liens, téléphones, codes avec zéro initial
	if (
		share(values, (v) => /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(v)) >= 0.8 ||
		share(values, (v) => /^(https?:\/\/|www\.)/i.test(v)) >= 0.8 ||
		share(values, (v) => /^(\+33\s?|0)[1-9]([\s.-]?\d{2}){4}$/.test(v)) >=
			0.8 ||
		share(values, (v) => /^0\d+$/.test(v)) >= 0.3
	) {
		return { name, kind: "identifier" };
	}

	if (share(values, (v) => parseDate(v) !== null) >= 0.8) {
		return { name, kind: "date" };
	}

	const numbers = values.map(parseNumber);
	const numeric = numbers.filter((n) => n !== null);
	if (numeric.length / values.length >= 0.8) {
		const integers = numeric.every(Number.isInteger);
		// Dates d'Excel non formatées : nombre de jours depuis 1900
		if (
			DATE_NAME.test(key) &&
			integers &&
			numeric.every((n) => n > 20_000 && n < 80_000)
		) {
			return { name, kind: "date", excelSerial: true };
		}
		if (IDENTIFIER_NAME.test(key) || isSequence(numeric)) {
			return { name, kind: "identifier" };
		}
		if (
			integers &&
			numeric.every((n) => n >= 1900 && n <= 2100) &&
			(YEAR_NAME.test(key) || (!SUM_NAME.test(key) && !MONEY_NAME.test(key)))
		) {
			return { name, kind: "category" };
		}
		const unit =
			share(values, (v) => v.includes("%")) >= 0.5 || PERCENT_NAME.test(key)
				? "%"
				: share(values, (v) => /€|eur/i.test(v)) >= 0.5 || MONEY_NAME.test(key)
					? "€"
					: undefined;
		const average =
			unit === "%" || (AVERAGE_NAME.test(key) && !SUM_NAME.test(key));
		return {
			name,
			kind: "measure",
			unit,
			aggregate: average ? "average" : "sum",
		};
	}

	// Texte : catégorie si les valeurs se répètent beaucoup
	const repeats = values.length >= 4 && distinct.size <= values.length * 0.6;
	if (repeats && (distinct.size <= 20 || STATUS_NAME.test(key))) {
		return { name, kind: "category" };
	}
	if (IDENTIFIER_NAME.test(key)) return { name, kind: "identifier" };
	return { name, kind: "text" };
}

/** Convertit une date Excel (nombre de jours) en « 12/03/2026 » */
export function excelSerialToText(raw: string) {
	const serial = parseNumber(raw);
	return serial === null ? raw : formatDate(EXCEL_EPOCH + serial * DAY);
}

// ——— Indicateurs ———

export function formatNumber(value: number, digits = 2) {
	return new Intl.NumberFormat("fr-FR", {
		maximumFractionDigits: digits,
	}).format(value);
}

export function formatMeasure(value: number, column: Column) {
	const digits = Math.abs(value) >= 1000 ? 0 : 2;
	const text = formatNumber(value, digits);
	return column.unit ? `${text} ${column.unit}` : text;
}

const indexesOf = (table: Table, test: (column: Column) => boolean) =>
	table.columns.flatMap((column, index) => (test(column) ? [index] : []));

function measureValues(table: Table, index: number) {
	return table.rows
		.map((row) => parseNumber(row[index]))
		.filter((value) => value !== null);
}

export function aggregate(values: number[], mode: Column["aggregate"]) {
	const total = values.reduce((sum, value) => sum + value, 0);
	if (mode === "average") return values.length ? total / values.length : 0;
	return total;
}

const measureLabel = (column: Column) =>
	`${column.aggregate === "average" ? "Moyenne" : "Total"} · ${column.name}`;

/** Mesures dans l'ordre d'intérêt : montants à additionner, autres totaux, moyennes */
export function rankedMeasures(table: Table) {
	const score = (column: Column) =>
		(column.aggregate === "sum" ? 0 : 2) + (column.unit === "€" ? 0 : 1);
	return indexesOf(table, (c) => c.kind === "measure").sort(
		(a, b) => score(table.columns[a]) - score(table.columns[b]),
	);
}

/** Catégorie la plus parlante : un statut si possible, sinon la moins dispersée */
export function bestCategory(table: Table) {
	const candidates = indexesOf(
		table,
		(c) => c.kind === "category" || c.kind === "boolean",
	);
	const distinct = (index: number) =>
		new Set(table.rows.map((row) => row[index]).filter(Boolean)).size;
	const score = (index: number) =>
		(STATUS_NAME.test(normalize(table.columns[index].name)) ? 0 : 100) +
		(table.columns[index].kind === "boolean" ? 50 : 0) +
		distinct(index);
	return candidates
		.filter((index) => distinct(index) >= 2)
		.sort((a, b) => score(a) - score(b))[0];
}

export type Insight = { label: string; value: string; detail?: string };

const MONTH = new Intl.DateTimeFormat("fr-FR", {
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});

function period(min: number, max: number): string {
	const a = new Date(min);
	const b = new Date(max);
	if (a.getUTCFullYear() !== b.getUTCFullYear()) {
		return `${a.getUTCFullYear()} → ${b.getUTCFullYear()}`;
	}
	if (a.getUTCMonth() === b.getUTCMonth()) return MONTH.format(a);
	const short = new Intl.DateTimeFormat("fr-FR", {
		month: "short",
		timeZone: "UTC",
	});
	return `${short.format(a)} → ${MONTH.format(b)}`;
}

/** Les quatre indicateurs affichés au-dessus du tableau */
export function computeInsights(table: Table): Insight[] {
	const count = table.rows.length;
	const insights: Insight[] = [{ label: "Lignes", value: formatNumber(count) }];
	const extra: Insight[] = [];

	const measures = rankedMeasures(table);
	const [first, second] = measures;
	if (first !== undefined) {
		const column = table.columns[first];
		const values = measureValues(table, first);
		insights.push({
			label: measureLabel(column),
			value: formatMeasure(aggregate(values, column.aggregate), column),
			detail:
				column.aggregate === "sum"
					? `Moyenne : ${formatMeasure(aggregate(values, "average"), column)}`
					: `De ${formatMeasure(Math.min(...values), column)} à ${formatMeasure(Math.max(...values), column)}`,
		});
		if (second !== undefined) {
			const other = table.columns[second];
			extra.push({
				label: measureLabel(other),
				value: formatMeasure(
					aggregate(measureValues(table, second), other.aggregate),
					other,
				),
			});
		} else if (column.aggregate === "sum" && values.length > 1) {
			extra.push({
				label: `Moyenne · ${column.name}`,
				value: formatMeasure(aggregate(values, "average"), column),
			});
		}
	}

	const date = indexesOf(table, (c) => c.kind === "date")[0];
	if (date !== undefined) {
		const times = table.rows
			.map((row) => parseDate(row[date]))
			.filter((time) => time !== null);
		if (times.length > 0) {
			const min = Math.min(...times);
			const max = Math.max(...times);
			insights.push({
				label: `Période · ${table.columns[date].name}`,
				value: period(min, max),
				detail:
					min === max
						? formatDate(min)
						: `Du ${formatDate(min)} au ${formatDate(max)}`,
			});
		}
	}

	const category = bestCategory(table);
	if (category !== undefined) {
		const column = table.columns[category];
		const filled = table.rows.map((row) => row[category]);
		if (column.kind === "boolean") {
			const yes = filled.filter((value) => value && parseBoolean(value)).length;
			insights.push({
				label: `${column.name} · oui`,
				value: `${formatNumber((yes / Math.max(count, 1)) * 100, 0)} %`,
				detail: `${formatNumber(yes)} ligne${yes > 1 ? "s" : ""} sur ${formatNumber(count)}`,
			});
		} else {
			const tally = new Map<string, number>();
			for (const value of filled) {
				if (value) tally.set(value, (tally.get(value) ?? 0) + 1);
			}
			const [top, hits] = [...tally.entries()].sort((a, b) => b[1] - a[1])[0];
			insights.push({
				label: `Majoritaire · ${column.name}`,
				value: top,
				detail: `${formatNumber(hits)} ligne${hits > 1 ? "s" : ""} sur ${formatNumber(count)} · ${tally.size} valeurs`,
			});
		}
	}

	// Compléments : seconde mesure, valeurs distinctes d'une colonne de texte
	const text = indexesOf(
		table,
		(c) => c.kind === "text" || c.kind === "identifier",
	)[0];
	if (text !== undefined) {
		const distinct = new Set(table.rows.map((row) => row[text]).filter(Boolean))
			.size;
		if (distinct < count) {
			extra.push({
				label: `Valeurs distinctes · ${table.columns[text].name}`,
				value: formatNumber(distinct),
			});
		}
	}
	extra.push({ label: "Colonnes", value: formatNumber(table.columns.length) });

	return [...insights, ...extra].slice(0, 4);
}

// ——— Graphique ———

export type ChartGroup = { index: number; byMonth: boolean };

/** Colonnes par lesquelles regrouper : catégories, oui/non, dates (par mois), textes */
export function groupOptions(table: Table) {
	const order: ColumnKind[] = ["category", "boolean", "date", "text"];
	return order.flatMap((kind) => indexesOf(table, (c) => c.kind === kind));
}

/**
 * Regroupe les lignes par valeur (ou par mois pour une date) et calcule la
 * mesure choisie : nombre de lignes (`value` = -1), total ou moyenne.
 */
export function groupBy(table: Table, group: number, value: number) {
	const column = table.columns[group];
	const byMonth = column.kind === "date";
	const buckets = new Map<
		string,
		{ sort: number; values: number[]; rows: number }
	>();
	for (const row of table.rows) {
		let key = row[group] || "(vide)";
		let sort = 0;
		if (byMonth) {
			const time = parseDate(row[group]);
			if (time === null) continue;
			const d = new Date(time);
			sort = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1);
			key = MONTH.format(sort);
		} else if (column.kind === "boolean") {
			key = row[group] && parseBoolean(row[group]) ? "Oui" : "Non";
		}
		const bucket = buckets.get(key) ?? { sort, values: [], rows: 0 };
		bucket.rows++;
		if (value >= 0) {
			const number = parseNumber(row[value]);
			if (number !== null) bucket.values.push(number);
		}
		buckets.set(key, bucket);
	}
	const mode = value >= 0 ? table.columns[value].aggregate : undefined;
	const bars = [...buckets.entries()].map(([label, bucket]) => ({
		label,
		sort: bucket.sort,
		total: value < 0 ? bucket.rows : aggregate(bucket.values, mode),
	}));
	return byMonth
		? bars.sort((a, b) => a.sort - b.sort).slice(-12)
		: bars.sort((a, b) => b.total - a.total).slice(0, 10);
}
