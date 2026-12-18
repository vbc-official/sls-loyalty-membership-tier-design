#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="197"
SKILL_SLUG="sls-loyalty-membership-tier-design"
REPO_URL="https://github.com/vbc-official/sls-loyalty-membership-tier-design.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Biên lợi nhuận gộp & Giá trị đơn TB (AOV)" "Tỷ lệ lợi nhuận gộp trung bình để xác định ngân sách hoàn điểm (Cashback/Reward Rate) an toàn."
  printf '  - %s: %s\n' "Tần suất mua lại tự nhiên" "Chu kỳ mua trung bình của khách hàng (hàng tuần, hàng tháng, hay hàng quý)."
  printf '  - %s: %s\n' "Phân bố chi tiêu khách hàng" "Mức chi tiêu tích lũy theo phân vị 50%, 80%, 95% để đặt ngưỡng lên hạng hợp lý."
  printf '  - %s: %s\n' "Hệ thống vận hành" "Phần mềm POS, CRM hoặc Zalo Mini App dùng để ghi nhận điểm và quản lý hạng thẻ."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Bảng thiết kế Cấu trúc Hạng thành viên (Ngưỡng lên hạng, Điều kiện duy trì, Quyền lợi Hard & Soft)."
  printf '%s\n' "2. [ ] Bảng tính Tài chính Loyalty (Reward Rate, Chi phí dự kiến, Điểm hòa vốn LTV)."
  printf '%s\n' "3. [ ] Luồng kịch bản tự động nhắc lên hạng, chúc mừng sinh nhật và nhắc điểm sắp hết hạn."
  printf '%s\n' "4. [ ] Bộ Thể lệ chương trình thành viên công khai minh bạch và tuân thủ quy định."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
