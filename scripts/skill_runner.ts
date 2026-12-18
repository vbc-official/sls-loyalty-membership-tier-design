import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "197",
  "slug": "sls-loyalty-membership-tier-design",
  "title": "Thiết kế Chương trình khách hàng thân thiết và hạng thành viên (Loyalty)",
  "description": "Xây dựng Chương trình khách hàng thân thiết (Loyalty Program) gồm cơ chế tích điểm/đổi quà, phân hạng thành viên (Silver, Gold, Platinum), đặc quyền phi tài chính và tính toán bài toán tài chính đảm bảo tăng tần suất mua lại mà không phá vỡ biên lợi nhuận.",
  "category": "Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Biên lợi nhuận gộp & Giá trị đơn TB (AOV)",
      "detail": "Tỷ lệ lợi nhuận gộp trung bình để xác định ngân sách hoàn điểm (Cashback/Reward Rate) an toàn."
    },
    {
      "field": "Tần suất mua lại tự nhiên",
      "detail": "Chu kỳ mua trung bình của khách hàng (hàng tuần, hàng tháng, hay hàng quý)."
    },
    {
      "field": "Phân bố chi tiêu khách hàng",
      "detail": "Mức chi tiêu tích lũy theo phân vị 50%, 80%, 95% để đặt ngưỡng lên hạng hợp lý."
    },
    {
      "field": "Hệ thống vận hành",
      "detail": "Phần mềm POS, CRM hoặc Zalo Mini App dùng để ghi nhận điểm và quản lý hạng thẻ."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Xác định mục tiêu và cấu trúc chương trình Loyalty",
      "actions": [
        "Chọn mô hình phù hợp: Tích điểm đổi quà/tiền (Points-based), Phân hạng thành viên (Tiered), hoặc kết hợp cả hai.",
        "Đặt tên hạng thành viên gắn với bản sắc thương hiệu (ví dụ: Thành viên, Bạc, Vàng, Kim cương) và quy định kỳ xét hạng (12 tháng)."
      ]
    },
    {
      "stepTitle": "Tính toán bài toán tài chính (Tỷ lệ tích điểm & Quy đổi)",
      "actions": [
        "Quy định tỷ lệ hoàn giá trị (Reward Rate) an toàn, thông thường từ 1% đến 5% giá trị đơn hàng tùy biên lợi nhuận ngành.",
        "Thiết lập thời hạn sử dụng điểm (ví dụ: 12 tháng) và ngưỡng tối thiểu để bắt đầu tiêu điểm, đồng thời ước tính tỷ lệ điểm không sử dụng (Breakage)."
      ]
    },
    {
      "stepTitle": "Thiết kế đặc quyền cho từng hạng (Hard & Soft Benefits)",
      "actions": [
        "Quyền lợi tài chính (Hard): Tỷ lệ tích điểm tăng theo hạng, quà sinh nhật, miễn phí vận chuyển, ưu đãi ngày thành viên.",
        "Đặc quyền trải nghiệm (Soft - chi phí thấp nhưng giá trị cảm nhận cao): Đường dây hỗ trợ ưu tiên, được mua trước bộ sưu tập mới, mời tham gia sự kiện riêng."
      ]
    },
    {
      "stepTitle": "Thiết kế cơ chế giữ chân và nhắc điểm tự động",
      "actions": [
        "Cài đặt tin nhắn tự động (Zalo ZNS/Email) thông báo khi khách sắp lên hạng ('Chỉ còn 500.000đ để lên hạng Vàng') và nhắc trước 30 ngày khi điểm sắp hết hạn.",
        "Đảm bảo quy trình tích điểm và tiêu điểm tại quầy/online chỉ cần đọc SĐT hoặc quét mã trong <= 10 giây."
      ]
    },
    {
      "stepTitle": "Kiểm tra tuân thủ pháp lý và đo lường hiệu quả ROI",
      "actions": [
        "Rà soát điều khoản chương trình theo quy định xúc tiến thương mại hiện hành và xin xác nhận đồng ý (Opt-in) xử lý dữ liệu cá nhân.",
        "Theo dõi sự khác biệt về AOV, Tần suất mua lại và LTV giữa nhóm thành viên và nhóm chưa đăng ký."
      ]
    }
  ],
  "rules": [
    "Công thức kiểm soát chi phí Loyalty: Tổng chi phí quà tặng/điểm quy đổi <= 15-20% Biên lợi nhuận gộp tăng thêm từ nhóm khách hàng thành viên.",
    "Ngưỡng lên hạng chuẩn: Hạng cao nhất (VIP/Platinum) nên chiếm khoảng top 5-10% khách hàng chi tiêu cao nhất để giữ tính khan hiếm và danh giá.",
    "Tỷ lệ tiêu điểm khỏe mạnh (Redemption Rate): Đạt 20-40% (quá thấp < 10% chứng tỏ quà không hấp dẫn; quá cao > 70% cần kiểm tra lại ngân sách)."
  ],
  "pitfalls": [
    "Đặt tỷ lệ tích điểm quá keo kiệt (ví dụ: mua 10 triệu mới được giảm 20 nghìn) khiến khách hàng không có động lực tham gia.",
    "Chỉ tập trung giảm giá sâu cho hạng VIP làm xói mòn lợi nhuận, bỏ quên các đặc quyền dịch vụ ưu tiên.",
    "Thay đổi hoặc xóa điểm của khách hàng đột ngột mà không thông báo trước gây phản ứng dữ dội."
  ],
  "checklist": [
    "Bảng thiết kế Cấu trúc Hạng thành viên (Ngưỡng lên hạng, Điều kiện duy trì, Quyền lợi Hard & Soft).",
    "Bảng tính Tài chính Loyalty (Reward Rate, Chi phí dự kiến, Điểm hòa vốn LTV).",
    "Luồng kịch bản tự động nhắc lên hạng, chúc mừng sinh nhật và nhắc điểm sắp hết hạn.",
    "Bộ Thể lệ chương trình thành viên công khai minh bạch và tuân thủ quy định."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
