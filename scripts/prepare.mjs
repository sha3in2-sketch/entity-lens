import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { readCompanies } from "./parse.mjs";

const csv = readFileSync("data/companies.csv");
const rows = readCompanies(csv);
if (
	rows.length !== 600 ||
	createHash("sha256").update(csv).digest("hex") !==
		"fad7d590ec092e0fd3c67a2cd499b39f7e7a84906cfc5357fde6277b1a572e09"
)
	throw Error("Unexpected dataset. Check the original CSV.");
writeFileSync("src/records.json", `${JSON.stringify(rows, null, "\t")}\n`);
console.log(rows.length, "validated records");
