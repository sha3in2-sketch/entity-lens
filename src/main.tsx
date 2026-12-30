import {
	ArrowDown,
	ArrowUp,
	Building2,
	Check,
	ChevronDown,
	ChevronLeft,
	ChevronRight,
	CircleDot,
	Copy,
	Database,
	MapPin,
	Search,
	SearchX,
	X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import rows from "./records.json";
import { buildIndex, type Result, search } from "./search";
import "./style.css";

const index = buildIndex(rows);
const states = [...new Set(rows.map((r) => r.state))].sort();
const statuses = [...new Set(rows.map((r) => r.status))].sort();
const date = new Intl.DateTimeFormat("en-GB", {
	day: "2-digit",
	month: "short",
	year: "numeric",
	timeZone: "UTC",
});
const pageSize = 12;
function Status({ value }: { value: string }) {
	return <span className={`badge ${value.split(" ")[0]}`}>{value}</span>;
}
function Detail({ hit, close }: { hit: Result; close: () => void }) {
	const ref = useRef<HTMLDialogElement>(null);
	const [feedback, set] = useState("");
	useEffect(() => {
		ref.current?.showModal();
	}, []);
	const c = hit.company;
	async function copy() {
		try {
			await navigator.clipboard.writeText(c.company_number);
			set("Copied");
		} catch {
			set("Select the number to copy it manually.");
		}
	}
	return (
		<dialog ref={ref} aria-labelledby="entity" onClose={close}>
			<div className="line">
				<strong>Company details</strong>
				<button
					type="button"
					className="icon"
					aria-label="Close details"
					onClick={() => ref.current?.close()}
				>
					<X />
				</button>
			</div>
			<h2 id="entity">{c.name}</h2>
			<Status value={c.status} />
			<dl>
				<dt>Company number</dt>
				<dd className="line">
					<code>{c.company_number}</code>
					<button
						type="button"
						className="icon"
						aria-label="Copy company number"
						onClick={copy}
					>
						{feedback === "Copied" ? <Check /> : <Copy />}
					</button>
				</dd>
				<dd aria-live="polite">{feedback}</dd>
				{hit.reason && (
					<>
						<dt>Matched by</dt>
						<dd>{hit.reason}</dd>
					</>
				)}
				<dt>Former name</dt>
				<dd>{c.old_name || "None listed"}</dd>
				<dt>State</dt>
				<dd>{c.state}</dd>
				<dt>Incorporated</dt>
				<dd>{date.format(new Date(c.incorporated))}</dd>
				<dt>Paid-up capital</dt>
				<dd>₹{c.paid_up_capital_inr.toLocaleString("en-IN")}</dd>
			</dl>
			<small>Fictional record for demonstration only.</small>
		</dialog>
	);
}
function App() {
	const [query, setQuery] = useState("");
	const [state, setState] = useState("");
	const [status, setStatus] = useState("");
	const [page, go] = useState(0);
	const [reverse, flip] = useState(false);
	const [selected, select] = useState<Result | null>(null);
	const input = useRef<HTMLInputElement>(null);
	const { hits, total, error } = useMemo(
		() => search(index, query, state, status),
		[query, state, status],
	);
	const ordered = reverse && !query.trim() ? [...hits].reverse() : hits;
	const count = hits.length;
	const start = page * pageSize;
	const exact = hits.filter(
		(h) => h.rank <= 2 && h.reason === "Current name",
	).length;
	function change(value: string) {
		setQuery(value);
		go(0);
	}
	function clear() {
		setState("");
		setStatus("");
		go(0);
	}
	function reset() {
		change("");
		input.current?.focus();
	}
	function filter(place: boolean) {
		const label = place ? "State" : "Status";
		return (
			<label>
				{place ? <MapPin /> : <CircleDot />}
				<select
					aria-label={label}
					value={place ? state : status}
					onChange={(e) => {
						(place ? setState : setStatus)(e.target.value);
						go(0);
					}}
				>
					<option value="">All {place ? "states" : "statuses"}</option>
					{(place ? states : statuses).map((v) => (
						<option key={v}>{v}</option>
					))}
				</select>
				<ChevronDown />
			</label>
		);
	}
	function move(next: number) {
		go(next);
		document.querySelector<HTMLElement>(".summary")?.focus();
		document.querySelector(".summary")?.scrollIntoView({ block: "nearest" });
	}
	function pages() {
		return (
			<div className="pages">
				<span>
					{start + 1}–{Math.min(start + pageSize, count)} of {count}
				</span>
				<button
					type="button"
					className="icon"
					disabled={!page}
					aria-label="Previous page"
					onClick={() => move(page - 1)}
				>
					<ChevronLeft />
				</button>
				<button
					type="button"
					className="icon"
					disabled={start + pageSize >= count}
					aria-label="Next page"
					onClick={() => move(page + 1)}
				>
					<ChevronRight />
				</button>
			</div>
		);
	}
	return (
		<>
			<header>
				<div className="wrap">
					<div className="line top">
						<div className="brand">
							<img src="/mark.svg" alt="" />
							EntityLens
						</div>
						<span className="source">
							<Database /> Fictional dataset
						</span>
					</div>
					<h1>Company search</h1>
					<p>Search by current name, former name or company number.</p>
					<div className="controls">
						<div className="field">
							<Search />
							<input
								ref={input}
								aria-label="Search companies"
								placeholder="Enter a company name or number"
								value={query}
								onKeyDown={(e) => {
									if (e.key === "Escape") reset();
								}}
								onChange={(e) => change(e.target.value)}
							/>
							{query && (
								<button
									type="button"
									className="icon"
									aria-label="Clear search"
									onClick={reset}
								>
									<X />
								</button>
							)}
						</div>
						{filter(true)}
						{filter(false)}
					</div>
				</div>
			</header>
			<main className="wrap">
				{(state || status) && (
					<div className="chips">
						{state && (
							<button
								type="button"
								onClick={() => {
									setState("");
									go(0);
								}}
							>
								{state}
								<X />
							</button>
						)}
						{status && (
							<button
								type="button"
								onClick={() => {
									setStatus("");
									go(0);
								}}
							>
								{status}
								<X />
							</button>
						)}
						<button type="button" onClick={clear}>
							Clear filters
						</button>
					</div>
				)}
				<div className="line summary" tabIndex={-1}>
					<h2 aria-live="polite" aria-atomic="true">
						{count} {count === 1 ? "company" : "companies"}
					</h2>
					{count > pageSize && pages()}
				</div>
				{exact > 1 && (
					<p className="notice">
						{exact} records match this registered name. Compare company numbers
						and incorporation dates.
					</p>
				)}
				{count ? (
					<section aria-label="Company results">
						<div className="grid headings">
							{query.trim() ? (
								<span>Company</span>
							) : (
								<button
									type="button"
									onClick={() => {
										flip(!reverse);
										go(0);
									}}
								>
									Company {reverse ? <ArrowDown /> : <ArrowUp />}
								</button>
							)}
							<span>State</span>
							<span>Incorporated</span>
							<span>Status</span>
						</div>
						{ordered.slice(start, start + pageSize).map((hit) => {
							const c = hit.company;
							return (
								<button
									type="button"
									className="grid row"
									key={c.company_number}
									onClick={() => select(hit)}
								>
									<span className="identity">
										<span className="building">
											<Building2 />
										</span>
										<span>
											<strong>{c.name}</strong>
											<code>{c.company_number}</code>
											{hit.reason && (
												<span className="reason">
													{hit.reason}
													{hit.former && ` · ${c.old_name}`}
												</span>
											)}
										</span>
									</span>
									<span className="place">{c.state}</span>
									<span className="date">
										<span className="mobile">Inc. </span>
										{date.format(new Date(c.incorporated))}
									</span>
									<Status value={c.status} />
									<ChevronRight className="arrow" />
								</button>
							);
						})}
					</section>
				) : (
					<div className="empty">
						<SearchX />
						<h2>
							{error
								? "Search is too long"
								: total
									? "No companies match your filters"
									: "No companies found"}
						</h2>
						<p>
							{error ||
								(total
									? `${total} available without filters.`
									: "Check the spelling, shorten the name or try a company number.")}
						</p>
						<button type="button" onClick={total ? clear : reset}>
							{total ? "Clear filters" : "Clear search"}
						</button>
					</div>
				)}
				<footer className="line">
					<small>Fictional records · For demonstration only</small>
					{count > pageSize && pages()}
				</footer>
			</main>
			{selected && <Detail hit={selected} close={() => select(null)} />}
		</>
	);
}
createRoot(document.getElementById("root") as HTMLElement).render(<App />);
