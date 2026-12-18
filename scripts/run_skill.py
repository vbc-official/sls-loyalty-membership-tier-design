#!/usr/bin/env python3
"""Python runner and input validator for sls-loyalty-membership-tier-design."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
