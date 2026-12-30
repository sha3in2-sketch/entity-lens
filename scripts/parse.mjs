import { parse } from "csv-parse/sync";

const schema =
	"company_number,name,old_name,state,incorporated,status,paid_up_capital_inr";
export function readCompanies(source) {
	const [header, ...rows] = parse(source, {
		bom: true,
		skip_empty_lines: true,
	});
	if (JSON.stringify(header) !== JSON.stringify(schema.split(",")))
		throw Error("Unexpected CSV header");
	const ids = new Set();
	return rows.map((fields, i) => {
		const row = Object.fromEntries(header.map((key, j) => [key, fields[j]]));
		const {
			company_number: id,
			incorporated: date,
			paid_up_capital_inr: capital,
		} = row;
		if (
			ids.has(id) ||
			!/^U\d{5}[A-Z]{2}\d{4}(PTC|PLC)\d{6}$/.test(id) ||
			![row.name, row.state, row.status].every((s) => s.trim()) ||
			!/^\d{4}-\d\d-\d\d$/.test(date) ||
			!Number.isFinite(Date.parse(date)) ||
			new Date(date).toISOString().slice(0, 10) !== date ||
			!/^\d+$/.test(capital) ||
			!Number.isSafeInteger(+capital)
		)
			throw Error(`Invalid or duplicate record ${i + 1}`);
		ids.add(id);
		return { ...row, paid_up_capital_inr: Number(capital) };
	});
}
