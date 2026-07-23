const text = `{"score": 58, "grade": "Needs Work", "percentile": "Bottom 30% of resumes", "checks": [\n   { "ok": true, "label": "Standard section headings", "note": "All standard sections are present and clearly named." },\n   { "ok": true, "label": "Machine-readable fonts", "note": "Assumed sta`;

function repairTruncatedJson(raw) {
  let s = raw.trimEnd();
  s = s.replace(/,\s*$/, '');
  const stack = [];
  let inString = false;
  let escaped = false;
  for (const ch of s) {
    if (escaped) { escaped = false; continue; }
    if (ch === '\\') { escaped = true; continue; }
    if (ch === '"') { inString = !inString; continue; }
    if (inString) continue;
    if (ch === '{' || ch === '[') stack.push(ch);
    if (ch === '}' || ch === ']') stack.pop();
  }
  if (inString) s += '"';
  while (stack.length) {
    const open = stack.pop();
    s += open === '{' ? '}' : ']';
  }
  return s;
}

const repaired = repairTruncatedJson(text);
console.log("Repaired:", repaired);
try {
  JSON.parse(repaired);
  console.log("Parse Success!");
} catch (e) {
  console.error("Parse Failed:", e.message);
}
