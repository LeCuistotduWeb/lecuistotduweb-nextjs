import {
	ArrowDown,
	ArrowUp,
	ArrowUpDown,
	BarChart3,
	Download,
	LayoutGrid,
	RotateCcw,
	Search,
	Table2,
} from "lucide-react";
import { type ReactNode, useId, useMemo, useRef, useState } from "react";
import { DEMO_SAMPLES } from "#/data/excel-demo-samples";
import { trackEvent } from "#/lib/analytics";
import {
	buildTable,
	formatNumber,
	parseNumber,
	type Table,
	toCsv,
} from "#/lib/spreadsheet";
import {
	bestCategory,
	computeInsights,
	formatMeasure,
	groupBy,
	groupOptions,
	parseDate,
	rankedMeasures,
} from "#/lib/table-insights";
import { cn } from "#/lib/utils";
import { INK, INK_SOFT, KICKER, SHADOW_CARD } from "./flyer";

// Démo de la page « Transformer un fichier Excel en application » : le
// visiteur choisit un exemple de tableur (commandes, stock, clients,
// planning) et le voit en mini application : indicateurs, tableau triable et
// modifiable, fiches et graphique.

type View = "table" | "cards" | "chart";
type Sort = { column: number; direction: "asc" | "desc" } | null;

const PAGE_SIZE = 50;
const FOCUS =
	"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#253c59] dark:focus-visible:outline-[#f7ebd3]";
const MUTED = "text-[#253c59]/60 dark:text-[#f7ebd3]/60";
const LINE = "border-[#253c59]/10 dark:border-[#f7ebd3]/10";

const collator = new Intl.Collator("fr", {
	numeric: true,
	sensitivity: "base",
});

const buildSample = (index: number) =>
	buildTable(DEMO_SAMPLES[index].title, DEMO_SAMPLES[index].rows);

export function SpreadsheetDemo() {
	const [sample, setSample] = useState(0);
	const [table, setTable] = useState(() => buildSample(0));
	// Incrémenté à chaque changement d'exemple : remet la mini application à zéro
	const [version, setVersion] = useState(0);

	function choose(index: number) {
		setSample(index);
		setTable(buildSample(index));
		setVersion((n) => n + 1);
	}

	return (
		<div className="flex flex-col gap-5">
			<div className="flex flex-wrap items-center gap-x-4 gap-y-3">
				<p id="demo-samples" className={KICKER}>
					Choisissez un exemple
				</p>
				<div
					role="tablist"
					aria-labelledby="demo-samples"
					className="flex flex-wrap gap-2"
				>
					{DEMO_SAMPLES.map(({ id, label, icon: Icon }, index) => (
						<button
							key={id}
							type="button"
							role="tab"
							aria-selected={index === sample}
							onClick={() => {
								choose(index);
								trackEvent("excel_demo_sample", { sample: id });
							}}
							className={cn(
								"inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-[background-color,color,box-shadow,translate] duration-300",
								index === sample
									? "-translate-y-0.5 bg-[#253c59] text-[#f7ebd3] shadow-[3px_4px_0_#f2b45a] dark:bg-[#f2b45a] dark:text-[#1b314a] dark:shadow-[3px_4px_0_#0d1a29]"
									: "bg-white text-[#253c59] ring-1 ring-[#253c59]/15 hover:bg-[#f7ebd3] dark:bg-[#253c59] dark:text-[#f7ebd3] dark:ring-white/15 dark:hover:bg-[#2d4a6b]",
								FOCUS,
							)}
						>
							<Icon aria-hidden="true" className="size-4" />
							{label}
						</button>
					))}
				</div>
			</div>
			<MiniApp
				key={version}
				table={table}
				onChange={setTable}
				onReset={() => choose(sample)}
			/>
		</div>
	);
}

function MiniApp({
	table,
	onChange,
	onReset,
}: {
	table: Table;
	onChange: (table: Table) => void;
	onReset: () => void;
}) {
	const [view, setView] = useState<View>("table");
	const [query, setQuery] = useState("");
	const [sort, setSort] = useState<Sort>(null);
	const [limit, setLimit] = useState(PAGE_SIZE);
	const [edited, setEdited] = useState(0);
	const searchId = useId();

	// Index des lignes filtrées puis triées (les index servent à la saisie)
	const visible = useMemo(() => {
		const needle = query.trim().toLocaleLowerCase("fr");
		const indexes = table.rows
			.map((_, index) => index)
			.filter(
				(index) =>
					!needle ||
					table.rows[index].some((cell) =>
						cell.toLocaleLowerCase("fr").includes(needle),
					),
			);
		if (sort) {
			const { column, direction } = sort;
			const { kind } = table.columns[column];
			// Les dates se trient dans l'ordre chronologique, les mesures par valeur
			const read =
				kind === "date" ? parseDate : kind === "measure" ? parseNumber : null;
			indexes.sort((a, b) => {
				const x = table.rows[a][column];
				const y = table.rows[b][column];
				const result = read
					? (read(x) ?? Number.NEGATIVE_INFINITY) -
						(read(y) ?? Number.NEGATIVE_INFINITY)
					: collator.compare(x, y);
				return direction === "asc" ? result : -result;
			});
		}
		return indexes;
	}, [table, query, sort]);

	function edit(row: number, column: number, value: string) {
		const rows = table.rows.map((cells, index) =>
			index === row
				? cells.map((cell, c) => (c === column ? value : cell))
				: cells,
		);
		onChange({ ...table, rows });
	}

	function exportCsv() {
		const blob = new Blob([toCsv(table)], { type: "text/csv;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const link = document.createElement("a");
		link.href = url;
		link.download = `${table.name || "export"}.csv`;
		link.click();
		URL.revokeObjectURL(url);
		trackEvent("excel_demo_export");
	}

	return (
		<div
			className={cn(
				"overflow-hidden rounded-3xl bg-[#faf5ec] ring-1 ring-[#253c59]/10 shadow-[8px_10px_0_#253c59] dark:bg-[#1b314a] dark:ring-white/10 dark:shadow-[8px_10px_0_#0d1a29]",
			)}
		>
			{/* Barre de titre de l'application */}
			<div className="flex flex-wrap items-center gap-x-4 gap-y-3 bg-[#1b314a] px-4 py-3 md:px-6 dark:bg-[#132438]">
				<span aria-hidden="true" className="flex gap-1.5">
					<span className="size-3 rounded-full bg-[#f25353]" />
					<span className="size-3 rounded-full bg-[#f2b45a]" />
					<span className="size-3 rounded-full bg-[#f7ebd3]/40" />
				</span>
				<p className="flex min-w-0 flex-1 items-center gap-2 font-semibold text-[#f7ebd3]">
					<span className="truncate">{table.name}</span>
					<span className="shrink-0 rounded-full bg-[#f2b45a] px-2 py-0.5 text-[0.65rem] font-bold tracking-wider text-[#1b314a] uppercase">
						Aperçu
					</span>
				</p>
				<button
					type="button"
					onClick={onReset}
					disabled={edited === 0}
					className="inline-flex disabled:pointer-events-none disabled:opacity-40 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-[#f7ebd3]/80 transition-colors hover:bg-white/10 hover:text-[#f7ebd3] focus-visible:outline-2 focus-visible:outline-[#f2b45a]"
				>
					<RotateCcw aria-hidden="true" className="size-4" />
					<span className="sr-only sm:not-sr-only">
						Annuler mes modifications
					</span>
				</button>
			</div>

			<div className="flex flex-col gap-5 p-4 md:p-6">
				<Kpis table={table} />

				{/* Barre d'outils */}
				<div className="flex flex-wrap items-center gap-3">
					<div
						role="tablist"
						aria-label="Affichage"
						className="flex rounded-full bg-white p-1 shadow-sm ring-1 ring-[#253c59]/10 dark:bg-[#253c59] dark:ring-white/10"
					>
						{(
							[
								["table", "Tableau", Table2],
								["cards", "Fiches", LayoutGrid],
								["chart", "Graphique", BarChart3],
							] as const
						).map(([id, label, Icon]) => (
							<button
								key={id}
								type="button"
								role="tab"
								aria-selected={view === id}
								onClick={() => {
									setView(id);
									trackEvent("excel_demo_view", { view: id });
								}}
								className={cn(
									"inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold transition-colors",
									view === id
										? "bg-[#253c59] text-[#f7ebd3] dark:bg-[#f2b45a] dark:text-[#1b314a]"
										: `${INK_SOFT} hover:text-[#253c59] dark:hover:text-[#f7ebd3]`,
									FOCUS,
								)}
							>
								<Icon aria-hidden="true" className="size-4" />
								{label}
							</button>
						))}
					</div>
					{view !== "chart" && (
						<div className="relative min-w-48 flex-1">
							<label htmlFor={searchId} className="sr-only">
								Rechercher dans le tableau
							</label>
							<Search
								aria-hidden="true"
								className={`pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 ${MUTED}`}
							/>
							<input
								id={searchId}
								type="search"
								value={query}
								onChange={(event) => {
									setQuery(event.target.value);
									setLimit(PAGE_SIZE);
								}}
								placeholder="Rechercher…"
								className={cn(
									"w-full rounded-full bg-white py-2 pr-4 pl-10 text-sm font-medium shadow-sm ring-1 ring-[#253c59]/10 placeholder:text-[#253c59]/45 dark:bg-[#253c59] dark:ring-white/10 dark:placeholder:text-[#f7ebd3]/45",
									INK,
									FOCUS,
								)}
							/>
						</div>
					)}
					<button
						type="button"
						onClick={exportCsv}
						className={cn(
							"ml-auto inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#253c59]/20 px-3.5 py-2 text-sm font-semibold transition-colors hover:bg-[#253c59]/5 dark:border-white/20 dark:hover:bg-white/10",
							INK,
							FOCUS,
						)}
					>
						<Download aria-hidden="true" className="size-4" />
						Exporter en CSV
					</button>
				</div>

				{view === "table" && (
					<DataTable
						table={table}
						rows={visible.slice(0, limit)}
						sort={sort}
						onSort={(column) =>
							setSort((current) =>
								current?.column !== column
									? { column, direction: "asc" }
									: current.direction === "asc"
										? { column, direction: "desc" }
										: null,
							)
						}
						onEdit={(row, column, value) => {
							edit(row, column, value);
						}}
						onEdited={() => setEdited((count) => count + 1)}
					/>
				)}
				{view === "cards" && (
					<Cards table={table} rows={visible.slice(0, limit)} />
				)}
				{view === "chart" && <Chart table={table} />}

				{view !== "chart" && (
					<div
						className={`flex flex-wrap items-center justify-between gap-3 text-sm font-medium ${MUTED}`}
					>
						<p aria-live="polite">
							{visible.length === 0
								? "Aucune ligne ne correspond à la recherche."
								: `${formatNumber(Math.min(limit, visible.length))} sur ${formatNumber(visible.length)} ligne${visible.length > 1 ? "s" : ""}`}
							{edited > 0 &&
								` · ${edited} cellule${edited > 1 ? "s" : ""} modifiée${edited > 1 ? "s" : ""}`}
						</p>
						{visible.length > limit && (
							<button
								type="button"
								onClick={() => setLimit((current) => current + PAGE_SIZE)}
								className={cn(
									"cursor-pointer rounded-full px-3 py-1.5 font-semibold underline decoration-[#f2b45a] underline-offset-4 hover:bg-[#253c59]/5 dark:hover:bg-white/5",
									INK,
									FOCUS,
								)}
							>
								Afficher plus
							</button>
						)}
					</div>
				)}
			</div>
		</div>
	);
}

function Kpis({ table }: { table: Table }) {
	const insights = useMemo(() => computeInsights(table), [table]);

	return (
		<dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
			{insights.map((tile, index) => (
				<div
					key={tile.label}
					className={cn(
						"flex min-w-0 flex-col gap-1 rounded-2xl px-4 py-3",
						index === 0
							? "bg-[#253c59] dark:bg-[#f2b45a]"
							: "bg-white ring-1 ring-[#253c59]/10 dark:bg-[#253c59] dark:ring-white/10",
					)}
				>
					<dt
						className={cn(
							"truncate text-xs font-semibold",
							index === 0 ? "text-[#f7ebd3]/75 dark:text-[#1b314a]/75" : MUTED,
						)}
						title={tile.label}
					>
						{tile.label}
					</dt>
					<dd
						className={cn(
							"display-title truncate text-2xl font-bold tabular-nums md:text-3xl",
							index === 0 ? "text-[#f2b45a] dark:text-[#1b314a]" : INK,
						)}
						title={tile.value}
					>
						{tile.value}
					</dd>
					{tile.detail && (
						<dd
							className={cn(
								"truncate text-xs font-medium",
								index === 0
									? "text-[#f7ebd3]/75 dark:text-[#1b314a]/75"
									: MUTED,
							)}
							title={tile.detail}
						>
							{tile.detail}
						</dd>
					)}
				</div>
			))}
		</dl>
	);
}

function DataTable({
	table,
	rows,
	sort,
	onSort,
	onEdit,
	onEdited,
}: {
	table: Table;
	rows: number[];
	sort: Sort;
	onSort: (column: number) => void;
	onEdit: (row: number, column: number, value: string) => void;
	onEdited: () => void;
}) {
	// Valeur à l'entrée dans la cellule : compte une modification à la sortie
	const initial = useRef<string | null>(null);

	return (
		<div className="max-h-[32rem] overflow-auto rounded-2xl bg-white ring-1 ring-[#253c59]/10 dark:bg-[#253c59] dark:ring-white/10">
			<table className="w-full border-collapse text-sm">
				<thead className="sticky top-0 z-10 bg-white dark:bg-[#253c59]">
					<tr>
						{table.columns.map((column, index) => {
							const active = sort?.column === index;
							const Icon = !active
								? ArrowUpDown
								: sort.direction === "asc"
									? ArrowUp
									: ArrowDown;
							return (
								<th
									key={column.name}
									scope="col"
									aria-sort={
										active
											? sort.direction === "asc"
												? "ascending"
												: "descending"
											: undefined
									}
									className={cn(
										"border-b-2 border-[#f2b45a] p-0 font-semibold whitespace-nowrap",
										column.kind === "measure" ? "text-right" : "text-left",
									)}
								>
									<button
										type="button"
										onClick={() => onSort(index)}
										className={cn(
											"inline-flex w-full cursor-pointer items-center gap-1.5 px-3 py-2.5 hover:bg-[#f7ebd3]/60 dark:hover:bg-white/5",
											column.kind === "measure" && "flex-row-reverse",
											INK,
											FOCUS,
										)}
									>
										{column.name}
										<Icon
											aria-hidden="true"
											className={cn(
												"size-3.5 shrink-0",
												active ? "text-[#c98a2e]" : "opacity-35",
											)}
										/>
									</button>
								</th>
							);
						})}
					</tr>
				</thead>
				<tbody>
					{rows.map((row) => (
						<tr
							key={row}
							className={`border-b ${LINE} transition-colors last:border-0 hover:bg-[#f7ebd3]/40 dark:hover:bg-white/5`}
						>
							{table.columns.map((column, c) => (
								<td key={column.name} className="p-0">
									<input
										aria-label={`${column.name}, ligne ${row + 1}`}
										value={table.rows[row][c]}
										onFocus={(event) => {
											initial.current = event.target.value;
										}}
										onChange={(event) => onEdit(row, c, event.target.value)}
										onBlur={(event) => {
											if (initial.current !== event.target.value) onEdited();
											initial.current = null;
										}}
										className={cn(
											"w-full min-w-36 bg-transparent px-3 py-2 font-medium outline-none focus:bg-[#f2b45a]/15 focus:ring-2 focus:ring-[#f2b45a] focus:ring-inset",
											column.kind === "measure" && "text-right tabular-nums",
											INK,
										)}
									/>
								</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

function Cards({ table, rows }: { table: Table; rows: number[] }) {
	// Titre de la fiche : un nom (texte libre), sinon un identifiant
	const titleIndex = Math.max(
		0,
		table.columns.findIndex((column) => column.kind === "text"),
		table.columns.findIndex((column) => column.kind === "identifier"),
	);
	const fields = table.columns
		.map((column, index) => ({ column, index }))
		.filter(({ index }) => index !== titleIndex)
		.slice(0, 6);

	return (
		<ul className="grid max-h-[32rem] gap-4 overflow-auto p-1 sm:grid-cols-2 xl:grid-cols-3">
			{rows.map((row) => (
				<li key={row} className={cn("flex flex-col gap-3 p-5", SHADOW_CARD)}>
					<p className={`display-title text-lg leading-snug font-bold ${INK}`}>
						{table.rows[row][titleIndex] || `Ligne ${row + 1}`}
					</p>
					<dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-sm">
						{fields.map(({ column, index }) => (
							<Field key={column.name} label={column.name}>
								{table.rows[row][index] || "—"}
							</Field>
						))}
					</dl>
				</li>
			))}
		</ul>
	);
}

function Field({ label, children }: { label: string; children: ReactNode }) {
	return (
		<>
			<dt className={`truncate font-semibold ${MUTED}`}>{label}</dt>
			<dd className={`truncate text-right font-medium ${INK}`}>{children}</dd>
		</>
	);
}

function Chart({ table }: { table: Table }) {
	const groups = useMemo(() => groupOptions(table), [table]);
	const measures = useMemo(() => rankedMeasures(table), [table]);
	const [group, setGroup] = useState(
		() => bestCategory(table) ?? groups[0] ?? -1,
	);
	const [value, setValue] = useState(() => measures[0] ?? -1);
	const groupId = useId();
	const valueId = useId();

	const bars = useMemo(
		() => (group < 0 ? [] : groupBy(table, group, value)),
		[table, group, value],
	);
	const max = Math.max(...bars.map((bar) => bar.total), 1);
	const format = (total: number) =>
		value < 0
			? formatNumber(total)
			: formatMeasure(total, table.columns[value]);
	const SELECT = cn(
		"max-w-full rounded-full bg-white py-2 pr-8 pl-3.5 text-sm font-semibold shadow-sm ring-1 ring-[#253c59]/10 dark:bg-[#253c59] dark:ring-white/10",
		INK,
		FOCUS,
	);

	if (groups.length === 0) {
		return (
			<p
				className={`rounded-2xl bg-white p-6 font-medium dark:bg-[#253c59] ${INK_SOFT}`}
			>
				Ce tableau ne contient que des nombres ou des codes : ajoutez une
				colonne de catégories ou de dates pour obtenir un graphique.
			</p>
		);
	}

	return (
		<div className="flex flex-col gap-5 rounded-2xl bg-white p-5 ring-1 ring-[#253c59]/10 md:p-6 dark:bg-[#253c59] dark:ring-white/10">
			<div className="flex flex-wrap items-end gap-4">
				<div className="flex min-w-0 flex-col gap-1.5">
					<label htmlFor={valueId} className={KICKER}>
						Mesurer
					</label>
					<select
						id={valueId}
						value={value}
						onChange={(event) => setValue(Number(event.target.value))}
						className={SELECT}
					>
						<option value={-1}>Nombre de lignes</option>
						{measures.map((index) => {
							const column = table.columns[index];
							return (
								<option key={column.name} value={index}>
									{column.aggregate === "average" ? "Moyenne" : "Total"} ·{" "}
									{column.name}
								</option>
							);
						})}
					</select>
				</div>
				<div className="flex min-w-0 flex-col gap-1.5">
					<label htmlFor={groupId} className={KICKER}>
						Par
					</label>
					<select
						id={groupId}
						value={group}
						onChange={(event) => setGroup(Number(event.target.value))}
						className={SELECT}
					>
						{groups.map((index) => {
							const column = table.columns[index];
							return (
								<option key={column.name} value={index}>
									{column.name}
									{column.kind === "date" ? " (par mois)" : ""}
								</option>
							);
						})}
					</select>
				</div>
			</div>
			<ul className="flex flex-col gap-3">
				{bars.map((bar, index) => (
					<li
						key={bar.label}
						className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] items-center gap-3 md:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]"
					>
						<span
							className={`truncate text-sm font-semibold ${INK}`}
							title={bar.label}
						>
							{bar.label}
						</span>
						<span className="flex min-w-0 items-center gap-3">
							<span
								className={cn(
									"h-7 origin-left animate-[bar-grow_0.8s_cubic-bezier(0.16,1,0.3,1)_both] rounded-r-lg",
									bar.total === max
										? "bg-[#f2b45a]"
										: "bg-[#253c59] dark:bg-[#f7ebd3]/70",
								)}
								style={{
									width: `${Math.max((bar.total / max) * 85, 1.5)}%`,
									animationDelay: `${index * 60}ms`,
								}}
							/>
							<span
								className={`shrink-0 text-sm font-bold tabular-nums ${INK}`}
							>
								{format(bar.total)}
							</span>
						</span>
					</li>
				))}
			</ul>
		</div>
	);
}
