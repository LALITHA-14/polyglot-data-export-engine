function mapRow(row, columns) {
  if (!columns || columns.length === 0) return row;

  const newRow = {};

  columns.forEach(c => {
    let val = row[c.source];

    if (typeof val === "object") {
      val = JSON.stringify(val);
    }

    newRow[c.target] = val;
  });

  return newRow;
}

module.exports = { mapRow };