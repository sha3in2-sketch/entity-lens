import rows from "../src/records.json" with { type: "json" };
import { buildIndex, search } from "../src/search.ts";

const index = buildIndex(rows);
const queries = [
	"",
	"ch",
	"Manthan Logistics",
	"Chandkia Textiles",
	"Everline Foods Pvt Ltd",
	"Indrayani Healthcare Private Limited",
	"U63241UP2023PTC100000",
	"zxqvbrt",
	"U63241UP2023PTC100001",
	"x".repeat(120),
];
function run() {
	return queries.map((q) => {
		const start = performance.now();
		search(index, q);
		return performance.now() - start;
	});
}
for (let i = 0; i < 5; i++) run();
const samples = Array.from({ length: 50 }, run)
	.flat()
	.sort((a, b) => a - b);
console.log(
	process.version,
	samples.length,
	"searches (ms), median",
	samples[249].toFixed(2),
	"p95",
	samples[474].toFixed(2),
);
