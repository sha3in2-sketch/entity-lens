import { expect, test } from "vitest";
import rows from "../src/records.json";
import { buildIndex, search } from "../src/search";

const index = buildIndex(rows);
const find = (q: string, state = "", status = "") =>
	search(index, q, state, status).hits;
test("each number, name and former name retrieves its own record", () => {
	for (const record of rows) {
		expect(find(record.company_number).map((r) => r.company)).toEqual([record]);
		for (const term of [record.name, record.old_name].filter(Boolean)) {
			expect(find(term).some((r) => r.company === record && r.rank < 2)).toBe(
				true,
			);
		}
	}
}, 30000);
test("state and status intersections", () => {
	for (const state of new Set(["", ...rows.map((r) => r.state)]))
		for (const status of new Set(["", ...rows.map((r) => r.status)])) {
			expect(find("", state, status).length).toBe(
				rows.filter(
					(r) =>
						(!state || state === r.state) && (!status || status === r.status),
				).length,
			);
		}
});
test("collisions and contradictory filters", () => {
	expect(
		find("Indrayani Healthcare Private Limited")
			.slice(0, 4)
			.map((r) => r.rank),
	).toEqual([0, 0, 1, 1]);
	expect(
		find("Manthan Logistics Private Limited", "Telangana", "Active").filter(
			(r) => !r.rank,
		),
	).toHaveLength(2);
	expect(search(index, "U63241UP2023PTC100000", "Delhi")).toMatchObject({
		hits: [],
		total: 1,
	});
});
test("recover typos and formatting", () => {
	for (const [term, word] of [
		["Chandkia Textiles", "Chandika"],
		["Manthn Logistics", "Manthan"],
		["Indrayni Healthcare", "Indrayani"],
		["Kaveriyaa Trading", "Kaveriya"],
		["Chandxka textiles", "Chandika"],
		["  chandika    TEXTILES Pvt. Ltd.", "Chandika"],
	]) {
		expect(find(term)[0].company.name).toContain(word);
	}
	expect(
		find("Everlien Foods Pvt Ltd").some(
			(r) => r.former && r.company.old_name === "Everline Foods Pvt Ltd",
		),
	).toBe(true);
	expect(
		find("indrayani packaging india private limited").some((r) =>
			r.company.name.includes("(India)"),
		),
	).toBe(true);
	expect(find(" u63241-up2023ptc100000 ")[0].rank).toBe(0);
	expect(find("U63241UP2023PTC100001")[0].reason).toContain("Possible");
});
test("bounds and noise", () => {
	for (const q of [
		"zxqvbrt",
		"---",
		"xx",
		"x".repeat(121),
		"<img src=x onerror=alert(1)>",
	])
		expect(find(q)).toHaveLength(0);
	expect(find("ch").every((r) => !r.edits)).toBe(true);
	expect(search(index, "x".repeat(121)).error).toBeTruthy();
});
test("a digit inside a name is not a company number", () => {
	expect(find("Chand1ka Textiles")[0].company.name).toContain("Chandika");
});

test.each(["ChandikaTextiles", "Ch andika Textiles"])(
	"one spacing error in %s",
	(term) => {
		const canonical = find("Chandika Textiles").map(
			(r) => r.company.company_number,
		);
		expect(canonical).toHaveLength(5);
		expect(find(term).map((r) => r.company.company_number)).toEqual(canonical);
		expect(
			find(term, "Karnataka", "Active").map((r) => r.company.company_number),
		).toEqual(["U48131KA2018PTC181652"]);
	},
);
test("spacing recovery respects whole words and former names", () => {
	expect(
		find("EverlineFoods").some(
			(r) => r.former && r.company.old_name === "Everline Foods Pvt Ltd",
		),
	).toBe(true);
	for (const term of [
		"ChandikaTex",
		"ChandkiaTextiles",
		"Ch and ika Textiles",
		"ChandikaTextilesIndia",
		"andikaTextiles",
		"ChandikaTextiles Private Limited extra",
	])
		expect(find(term)).toHaveLength(0);
});
