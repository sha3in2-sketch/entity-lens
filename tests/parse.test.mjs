import { expect, test } from "vitest";
import { readCompanies } from "../scripts/parse.mjs";

const csv =
	"company_number,name,old_name,state,incorporated,status,paid_up_capital_inr\n";
const row = 'U63241UP2023PTC100000,"A, B\nC",,Delhi,2020-01-01,Active,1';
test("quoted fields, blank aliases and rejected records", () => {
	expect(readCompanies(csv + row)[0].name).toBe("A, B\nC");
	for (const data of [
		row,
		`${csv + row}\n${row}`,
		csv + row.replace("01-01", "02-31"),
		`${csv + row},extra`,
	])
		expect(() => readCompanies(data)).toThrow();
});
