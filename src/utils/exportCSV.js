export function exportCSV(students) {
  const headers = ["Name,Age,Course,Email"];
  const rows = students.map(s =>
    `${s.name},${s.age},${s.course},${s.email}`
  );

  const blob = new Blob([headers.concat(rows).join("\n")], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "students.csv";
  a.click();
}
