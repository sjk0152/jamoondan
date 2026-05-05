const { isAdmin, supabaseListSuggestions } = require("../_lib");

function toCsvLine(fields) {
  return fields.map((f) => `"${String(f ?? "").replace(/"/g, '""')}"`).join(",");
}

function parseFilesBrief(jsonStr) {
  try {
    const arr = JSON.parse(jsonStr || "[]");
    if (!Array.isArray(arr)) return "";
    return arr
      .map((f) => f.filename || f.name || "")
      .filter(Boolean)
      .join(", ");
  } catch {
    return "";
  }
}

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    res.statusCode = 405;
    res.end("Method Not Allowed");
    return;
  }
  if (!isAdmin(req)) {
    res.statusCode = 401;
    res.end("Unauthorized");
    return;
  }
  try {
    const rows = await supabaseListSuggestions();
    const header = [
      "번호",
      "등록일시",
      "이름",
      "조 선택",
      "경쟁사 유선 상품 장단점",
      "Sales 텍스트",
      "Sales 첨부파일명",
      "VMD 텍스트",
      "VMD 첨부파일명",
      "자문단 운영 건의",
    ];
    const lines = [toCsvLine(header)];
    rows.forEach((r, idx) => {
      lines.push(
        toCsvLine([
          idx + 1,
          r.created_at,
          r.name,
          r.team,
          r.competitive_product,
          r.sales_comm_text,
          parseFilesBrief(r.sales_comm_files),
          r.vmd_text,
          parseFilesBrief(r.vmd_files),
          r.advisory_notes || "",
        ]),
      );
    });
    const filename = `yuseon_q2_${Date.now()}.csv`;
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename*=UTF-8''${encodeURIComponent(filename)}`);
    res.end("\uFEFF" + lines.join("\n"));
  } catch (error) {
    res.statusCode = 500;
    res.end(`Export failed: ${error.message}`);
  }
};
