# Thiết kế Chương trình khách hàng thân thiết và hạng thành viên (Loyalty)

> **Nhóm chuyên môn:** Bán hàng B2B/B2C, CRM & Chăm sóc Khách hàng | **Kho độc lập:** `vbc-official/sls-loyalty-membership-tier-design` | **Giấy phép:** MIT

Xây dựng Chương trình khách hàng thân thiết (Loyalty Program) gồm cơ chế tích điểm/đổi quà, phân hạng thành viên (Silver, Gold, Platinum), đặc quyền phi tài chính và tính toán bài toán tài chính đảm bảo tăng tần suất mua lại mà không phá vỡ biên lợi nhuận.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Thiết kế Chương trình khách hàng thân thiết và hạng thành viên (Loyalty)** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khách hàng mua một lần rồi rời đi, tỷ lệ quay lại mua lần 2-3 (Repeat Purchase Rate) thấp.
- Doanh nghiệp phải liên tục đốt tiền chạy khuyến mãi giảm giá đại trà để giữ doanh số thay vì thưởng cho khách hàng trung thành.
- Cần thiết kế cơ chế hạng thành viên (Membership Tiers) đồng bộ trên POS, Website, App hoặc Zalo Mini App.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `sls-loyalty-membership-tier-design` để thực hiện: Thiết kế Chương trình khách hàng thân thiết và hạng thành viên (Loyalty)."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Thiết kế Chương trình khách hàng thân thiết và hạng thành viên (Loyalty)."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Thiết kế Chương trình khách hàng thân thiết và hạng thành viên (Loyalty)."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghị định 81/2018/NĐ-CP và các văn bản sửa đổi về hoạt động xúc tiến thương mại (quy định thông báo/đăng ký chương trình khách hàng thường xuyên nếu thuộc diện bắt buộc).
- Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 & Nghị định 356/2025/NĐ-CP khi thu thập thông tin SĐT, ngày sinh, lịch sử mua hàng đăng ký thành viên.
- Nguyên tắc kinh tế học Loyalty: Burn Rate (tỷ lệ đổi điểm), Breakage (điểm hết hạn không dùng), và cân bằng giữa Quyền lợi cứng (Hard Benefits) với Đặc quyền cảm xúc (Soft Benefits).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Biên lợi nhuận gộp & Giá trị đơn TB (AOV)** | Tỷ lệ lợi nhuận gộp trung bình để xác định ngân sách hoàn điểm (Cashback/Reward Rate) an toàn. |
| **Tần suất mua lại tự nhiên** | Chu kỳ mua trung bình của khách hàng (hàng tuần, hàng tháng, hay hàng quý). |
| **Phân bố chi tiêu khách hàng** | Mức chi tiêu tích lũy theo phân vị 50%, 80%, 95% để đặt ngưỡng lên hạng hợp lý. |
| **Hệ thống vận hành** | Phần mềm POS, CRM hoặc Zalo Mini App dùng để ghi nhận điểm và quản lý hạng thẻ. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Biên lợi nhuận gộp & Giá trị đơn TB (AOV)": "<Tỷ lệ lợi nhuận gộp trung bình để xác định ngân >",
  "Tần suất mua lại tự nhiên": "<Chu kỳ mua trung bình của khách hàng (hàng tuần,>",
  "Phân bố chi tiêu khách hàng": "<Mức chi tiêu tích lũy theo phân vị 50%, 80%, 95%>",
  "Hệ thống vận hành": "<Phần mềm POS, CRM hoặc Zalo Mini App dùng để ghi>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định mục tiêu và cấu trúc chương trình Loyalty
  - Chọn mô hình phù hợp: Tích điểm đổi quà/tiền (Points-based), Phân hạng thành viên (Tiered), hoặc kết hợp cả hai.
  - Đặt tên hạng thành viên gắn với bản sắc thương hiệu (ví dụ: Thành viên, Bạc, Vàng, Kim cương) và quy định kỳ xét hạng (12 tháng).

### Bước 2: Tính toán bài toán tài chính (Tỷ lệ tích điểm & Quy đổi)
  - Quy định tỷ lệ hoàn giá trị (Reward Rate) an toàn, thông thường từ 1% đến 5% giá trị đơn hàng tùy biên lợi nhuận ngành.
  - Thiết lập thời hạn sử dụng điểm (ví dụ: 12 tháng) và ngưỡng tối thiểu để bắt đầu tiêu điểm, đồng thời ước tính tỷ lệ điểm không sử dụng (Breakage).

### Bước 3: Thiết kế đặc quyền cho từng hạng (Hard & Soft Benefits)
  - Quyền lợi tài chính (Hard): Tỷ lệ tích điểm tăng theo hạng, quà sinh nhật, miễn phí vận chuyển, ưu đãi ngày thành viên.
  - Đặc quyền trải nghiệm (Soft - chi phí thấp nhưng giá trị cảm nhận cao): Đường dây hỗ trợ ưu tiên, được mua trước bộ sưu tập mới, mời tham gia sự kiện riêng.

### Bước 4: Thiết kế cơ chế giữ chân và nhắc điểm tự động
  - Cài đặt tin nhắn tự động (Zalo ZNS/Email) thông báo khi khách sắp lên hạng ('Chỉ còn 500.000đ để lên hạng Vàng') và nhắc trước 30 ngày khi điểm sắp hết hạn.
  - Đảm bảo quy trình tích điểm và tiêu điểm tại quầy/online chỉ cần đọc SĐT hoặc quét mã trong <= 10 giây.

### Bước 5: Kiểm tra tuân thủ pháp lý và đo lường hiệu quả ROI
  - Rà soát điều khoản chương trình theo quy định xúc tiến thương mại hiện hành và xin xác nhận đồng ý (Opt-in) xử lý dữ liệu cá nhân.
  - Theo dõi sự khác biệt về AOV, Tần suất mua lại và LTV giữa nhóm thành viên và nhóm chưa đăng ký.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Công thức kiểm soát chi phí Loyalty: Tổng chi phí quà tặng/điểm quy đổi <= 15-20% Biên lợi nhuận gộp tăng thêm từ nhóm khách hàng thành viên.
- Ngưỡng lên hạng chuẩn: Hạng cao nhất (VIP/Platinum) nên chiếm khoảng top 5-10% khách hàng chi tiêu cao nhất để giữ tính khan hiếm và danh giá.
- Tỷ lệ tiêu điểm khỏe mạnh (Redemption Rate): Đạt 20-40% (quá thấp < 10% chứng tỏ quà không hấp dẫn; quá cao > 70% cần kiểm tra lại ngân sách).

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Đặt tỷ lệ tích điểm quá keo kiệt (ví dụ: mua 10 triệu mới được giảm 20 nghìn) khiến khách hàng không có động lực tham gia.
- [!] Chỉ tập trung giảm giá sâu cho hạng VIP làm xói mòn lợi nhuận, bỏ quên các đặc quyền dịch vụ ưu tiên.
- [!] Thay đổi hoặc xóa điểm của khách hàng đột ngột mà không thông báo trước gây phản ứng dữ dội.

### Checklist đầu ra bắt buộc
- [ ] Bảng thiết kế Cấu trúc Hạng thành viên (Ngưỡng lên hạng, Điều kiện duy trì, Quyền lợi Hard & Soft).
- [ ] Bảng tính Tài chính Loyalty (Reward Rate, Chi phí dự kiến, Điểm hòa vốn LTV).
- [ ] Luồng kịch bản tự động nhắc lên hạng, chúc mừng sinh nhật và nhắc điểm sắp hết hạn.
- [ ] Bộ Thể lệ chương trình thành viên công khai minh bạch và tuân thủ quy định.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/sls-loyalty-membership-tier-design.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\sls-loyalty-membership-tier-design` (Windows) hoặc `~/.gemini/config/plugins/sls-loyalty-membership-tier-design` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/sls-loyalty-membership-tier-design/` vào `.agents/skills/sls-loyalty-membership-tier-design` hoặc `.claude/skills/sls-loyalty-membership-tier-design`.

### Cấu trúc tệp trong Repository
```text
sls-loyalty-membership-tier-design/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/sls-loyalty-membership-tier-design/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
