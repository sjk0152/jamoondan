const { supabaseInsertSuggestion, setJson } = require("./_lib");

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return setJson(res, 405, { message: "Method Not Allowed" });
  }

  try {
    const b = req.body || {};
    const name = String(b.name || "").trim();
    const team = String(b.team || "").trim();
    const competitive_product = String(b.competitive_product || "").trim();
    const sales_comm_text = String(b.sales_comm_text ?? "").trim();
    const sales_comm_files = Array.isArray(b.sales_comm_files) ? b.sales_comm_files : [];
    const vmd_text = String(b.vmd_text ?? "").trim();
    const vmd_files = Array.isArray(b.vmd_files) ? b.vmd_files : [];
    const advisory_notes = String(b.advisory_notes ?? "").trim();

    if (!name || !team || !competitive_product) {
      return setJson(res, 400, {
        message: "이름, 조 선택, 경쟁사 유선 상품의 장단점은 필수입니다.",
      });
    }
    if (!sales_comm_text && sales_comm_files.length === 0) {
      return setJson(res, 400, {
        message:
          "경쟁사 Sales comm. 등 우수사례에 설명 또는 첨부 파일 중 하나 이상 입력해 주세요.",
      });
    }

    await supabaseInsertSuggestion({
      name,
      team,
      competitive_product,
      sales_comm_text,
      sales_comm_files: JSON.stringify(sales_comm_files),
      vmd_text,
      vmd_files: JSON.stringify(vmd_files),
      advisory_notes,
      created_at: new Date().toISOString(),
    });
    return setJson(res, 200, { ok: true });
  } catch (error) {
    return setJson(res, 500, {
      message: "저장 중 오류가 발생했습니다.",
      detail: error.message,
    });
  }
};
