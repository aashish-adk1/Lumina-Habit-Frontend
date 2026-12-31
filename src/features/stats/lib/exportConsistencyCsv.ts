import { WEEK_DAYS, WEEKLY_CONSISTENCY } from "../data";

export function exportConsistencyCsv() {
  const header = ["Habit", ...WEEK_DAYS];
  const rows = WEEKLY_CONSISTENCY.map((row) => [
    row.title,
    ...row.cells.map((cell) => cell.label),
  ]);
  const csv = [header, ...rows]
    .map((row) =>
      row.map((value) => `"${value.replaceAll('"', '""')}"`).join(","),
    )
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "lumina-weekly-consistency.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
