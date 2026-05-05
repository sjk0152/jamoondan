const { isAdmin, setJson, supabaseListSuggestions } = require("../_lib");

function safeParseFiles(jsonStr) {
  try {
    const v = JSON.parse(jsonStr || "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function parseFilesBrief(arr) {
  if (!arr.length) return "";
  return arr
    .map((f) => f.filename || f.name || "")
    .filter(Boolean)
    .join(", ");
}

function mapRow(row) {
  const sales_comm_files = safeParseFiles(row.sales_comm_files);
  const vmd_files = safeParseFiles(row.vmd_files);
  const clip = (s, max) => (s.length > max ? `${s.slice(0, max)}…` : s);
  return {
    id: row.id,
    createdAt: row.created_at,
    name: row.name,
    team: row.team,
    competitive_product: clip(String(row.competitive_product || ""), 420),
    sales_comm_text: clip(String(row.sales_comm_text || ""), 380),
    vmd_text: clip(String(row.vmd_text || ""), 280),
    advisory_notes: clip(String(row.advisory_notes || ""), 320),
    sales_file_names: parseFilesBrief(sales_comm_files),
    vmd_file_names: parseFilesBrief(vmd_files),
    sales_file_count: sales_comm_files.length,
    vmd_file_count: vmd_files.length,
  };
}

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    return setJson(res, 405, { message: "Method Not Allowed" });
  }
  if (!isAdmin(req)) {
    return setJson(res, 401, { message: "관리자 권한이 필요합니다." });
  }
  try {
    const rows = await supabaseListSuggestions();
    return setJson(res, 200, rows.map(mapRow));
  } catch (error) {
    return setJson(res, 500, { message: "목록 조회 실패", detail: error.message });
  }
};
