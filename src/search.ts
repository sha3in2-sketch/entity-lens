import type records from "./records.json";
export type Company = (typeof records)[number];
export const limit = 120;
const clean = (s: string) =>
	s.normalize("NFKC").toLowerCase().trim().replace(/\s+/gu, " ");
export const normalize = (s: string) =>
	clean(s)
		.replace(/[^\p{L}\p{N}]+/gu, " ")
		.trim()
		.replace(/\bpvt\b/g, "private")
		.replace(/\bltd\b/g, "limited");
function entry(value: string) {
	const normalized = normalize(value);
	return { original: clean(value), normalized, words: normalized.split(" ") };
}
export function buildIndex(rows: Company[]) {
	return rows
		.map((company) => ({
			company,
			current: entry(company.name),
			former: company.old_name ? entry(company.old_name) : null,
		}))
		.sort(
			(a, b) =>
				a.company.name.localeCompare(b.company.name, "en") ||
				a.company.company_number.localeCompare(b.company.company_number, "en"),
		);
}
// Optimal string alignment distance. Adjacent swapped characters cost one edit.
export function distance(a: string, b: string, max: number) {
	if (Math.abs(a.length - b.length) > max) return max + 1;
	let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
	let older = prev;
	for (let i = 1; i <= a.length; i++) {
		const next = [i];
		for (let j = 1; j <= b.length; j++) {
			let cost = Math.min(
				prev[j] + 1,
				next[j - 1] + 1,
				prev[j - 1] + Number(a[i - 1] !== b[j - 1]),
			);
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
				cost = Math.min(cost, older[j - 2] + 1);
			next.push(cost);
		}
		older = prev;
		prev = next;
	}
	return prev[b.length];
}
type Match = { reason: string; rank: number; former: boolean; edits: number };
export type Result = Match & { company: Company };
// Compare whole consecutive words. Skip exactly one boundary on one side.
// Never use prefix or edit-distance matching on the repaired text.
function spacingMatch(query: string[], words: string[]) {
	if (query.length > words.length + 1) return false;
	for (let start = 0; start < words.length; start++) {
		let i = 0,
			j = start,
			repaired = false;
		while (i < query.length && j < words.length) {
			if (query[i] === words[j]) {
				i++;
				j++;
				continue;
			}
			if (repaired) break;
			if (j + 1 < words.length && query[i] === words[j] + words[j + 1]) {
				i++;
				j += 2;
			} else if (i + 1 < query.length && query[i] + query[i + 1] === words[j]) {
				i += 2;
				j++;
			} else break;
			repaired = true;
		}
		if (repaired && i === query.length) return true;
	}
	return false;
}
function matchName(
	q: ReturnType<typeof entry>,
	target: ReturnType<typeof entry>,
	former: boolean,
): Match | null {
	const label = former ? "Former name" : "Current name";
	if (q.normalized === target.normalized)
		return {
			rank: q.original === target.original ? Number(former) : 2,
			edits: 0,
			former,
			reason: label,
		};
	if (q.normalized.length >= 6 && spacingMatch(q.words, target.words))
		return {
			rank: 3,
			edits: 0,
			former,
			reason: former
				? "Former name · spacing adjusted"
				: "Name · spacing adjusted",
		};
	const remaining = [...target.words];
	let prefix = false,
		edits = 0;
	for (const token of q.words) {
		let pos = remaining.indexOf(token);
		if (pos < 0) {
			pos = remaining.findIndex((word) => word.startsWith(token));
			if (pos >= 0) prefix = true;
		}
		if (pos < 0) {
			if (token.length < 4) return null;
			const max = token.length < 8 ? 1 : 2;
			let best = max + 1;
			for (const [i, word] of remaining.entries()) {
				const cost = distance(token, word, max);
				if (cost < best) {
					best = cost;
					pos = i;
				}
			}
			if (pos < 0) return null;
			edits += best;
		}
		remaining.splice(pos, 1);
	}
	return {
		rank: edits ? 5 : prefix ? 4 : 3,
		former,
		edits,
		reason: edits
			? former
				? "Approximate former name"
				: "Approximate name"
			: former
				? "Partial former name"
				: "Partial name",
	};
}
function compare(a: Match, b: Match) {
	return (
		a.rank - b.rank || a.edits - b.edits || Number(a.former) - Number(b.former)
	);
}
export function search(
	index: ReturnType<typeof buildIndex>,
	input: string,
	state = "",
	status = "",
) {
	const found: Result[] = [];
	const error =
		input.length > limit
			? "Use up to 120 characters. Your input has been kept."
			: "";
	const q = entry(error ? "" : input);
	const id = q.original.toUpperCase().replace(/[\s-]/g, "");
	// A single stray digit in a name (Chand1ka) should still get typo recovery.
	const numberLike = /^U\d{2}/.test(id) || (id.match(/\d/g)?.length ?? 0) >= 5;
	const possible: Result[] = [];
	if (!error)
		for (const { company, current, former } of index) {
			const number = company.company_number;
			if (!q.original) {
				found.push({ company, rank: 9, former: false, reason: "", edits: 0 });
				continue;
			}
			if (numberLike) {
				if (id.length >= 3 && number.startsWith(id))
					found.push({
						company,
						rank: id === number ? 0 : 3,
						reason: id === number ? "Company number" : "Number prefix",
						former: false,
						edits: 0,
					});
				else if (
					id.length >= 20 &&
					id.length <= 22 &&
					/^[A-Z0-9]+$/.test(id) &&
					distance(id, number, 1) === 1
				)
					possible.push({
						company,
						rank: 5,
						reason: "Possible number · check carefully",
						former: false,
						edits: 1,
					});
				continue;
			}
			if (!q.normalized) continue;
			const currentHit = matchName(q, current, false);
			const formerHit = former && matchName(q, former, true);
			const hit =
				currentHit && formerHit
					? compare(currentHit, formerHit) <= 0
						? currentHit
						: formerHit
					: currentHit || formerHit;
			if (hit) found.push({ ...hit, company });
		}
	if (!found.length && possible.length === 1) found.push(possible[0]);
	const hits = found
		.filter(
			({ company: c }) =>
				(!state || state === c.state) && (!status || status === c.status),
		)
		.sort(compare);
	return { hits, total: found.length, error };
}
