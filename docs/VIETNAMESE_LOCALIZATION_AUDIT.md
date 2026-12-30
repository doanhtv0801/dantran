# Audit Bản địa hóa Tiếng Việt — Đợt Production Audit (2026-12)

Lưu ý về phạm vi: tên riêng, tên thương hiệu, và thuật ngữ kỹ thuật (ví dụ: "ARCH-001", "RAG",
"LLM", "API", tên khóa học bằng tiếng Anh khi đã có chú thích song ngữ) **không tự động được tính
là lỗi** — theo đúng hướng dẫn của brief. Bảng dưới đây chỉ liệt kê các trường hợp nội dung giao
diện (UI chrome) hoặc nội dung chuyên sâu thực sự thiếu bản dịch tiếng Việt, đã được xác minh bằng
cách đọc trực tiếp mã nguồn và/hoặc crawl production.

## Bảng vấn đề đã phát hiện và xử lý

| URL | Component | Nội dung hiện tại | Nội dung tiếng Việt đề xuất | Mức độ ưu tiên | Trạng thái |
|---|---|---|---|---|---|
| `/architecture-library` | `ArchitectureLibraryClient.tsx` | Toàn bộ heading, intro, nhãn danh mục, nhãn "Available"/"Planned" bằng tiếng Anh cứng (hardcoded), dù trang đã gọi `useLanguage()` | Thêm mục từ điển `architectureLibrary` (4 ngôn ngữ) và resolve toàn bộ chuỗi qua đó | Cao | Đã sửa |
| `/architecture-library/[slug]` (5 trang) | `ArchitectureDetailClient.tsx` | Breadcrumb, "Available", "Provenance", "Back to Architecture Library" bằng tiếng Anh cứng | Dùng chung mục từ điển `architectureLibrary`; nội dung tài liệu resolve qua `ArchitectureEntry.vi` | Cao | Đã sửa |
| `/architecture-library/*` (nội dung tài liệu) | 5 tài liệu Markdown (ARC-001, ARC-002, ARC-003, ARCH-001, ARCH-003) | Toàn bộ nội dung chỉ có tiếng Anh | Bản dịch đầy đủ `.vi.md` cho cả 5 tài liệu (sơ đồ ASCII giữ tiếng Anh kèm chú thích) | Cao (ưu tiên AI Design Quality Engineering) | Đã dịch |
| `/design-quality-engineering` | `DesignQualityHubClient.tsx` | Toàn bộ heading, intro, 3 thẻ (Academy/Platform/Library), ghi chú AI bằng tiếng Anh cứng | Thêm mục từ điển `designQualityHub` (4 ngôn ngữ) | Cao | Đã sửa |
| `/design-quality-engineering` (8 lĩnh vực tri thức) | `knowledge-areas.ts` | `title`/`summary` chỉ có tiếng Anh | Thêm trường `vi: {title, summary}` cho cả 8 mục | Cao | Đã dịch |
| `/lab` | `LabCatalog.tsx` (thẻ thứ 2) | Toàn bộ nội dung thẻ "AI Design Quality Platform" bằng tiếng Anh cứng | Thêm `labDesignQualityPlatform.catalogCard` (4 ngôn ngữ) | Cao | Đã sửa |
| `/lab/design-quality-platform` | `DesignQualityPlatform.tsx` | Toàn bộ trang (tiêu đề, 4 mô-đun, nhãn, badge "Rule-Based Prototype") bằng tiếng Anh cứng | Thêm `labDesignQualityPlatform` đầy đủ (4 ngôn ngữ); văn bản mẫu đầu vào (dữ liệu khớp mẫu) giữ nguyên tiếng Anh có chủ đích | Cao | Đã sửa |
| `/academy/ai-solution-architecture/*` (3 bài học) | Nội dung bài học Markdown | Toàn bộ thân bài học chỉ có tiếng Anh | Bản dịch đầy đủ `.vi.md` | Cao | Đã dịch |
| `/academy/design-quality-engineering/*` (3 bài học) | Nội dung bài học Markdown | Toàn bộ thân bài học chỉ có tiếng Anh | Bản dịch đầy đủ `.vi.md` | Cao | Đã dịch |
| `/academy` (12 khóa học) | `courses.ts` | `title`/`description`/`plannedTopics` chỉ có tiếng Anh | Thêm `vi: {title, description, plannedTopics}` | Trung bình | Đã dịch |
| `/masterclasses` (Lộ trình học tập) | `roadmap.ts` | 30 chủ đề (3 series × 10) chỉ có tiếng Anh theo quyết định thiết kế trước đó ("English only — never a fabricated translation") | Đảo ngược quyết định theo yêu cầu người dùng; thêm `vi` cho cả 30 chủ đề | Trung bình | Đã dịch |
| 27 route (Academy, Architecture Library, Design Quality Hub, Masterclasses, Lab, FP3) | `metadata.title` ở nhiều file `page.tsx` | Thẻ `<title>` bị lặp thương hiệu "Dan Tran" hai lần do template của layout gốc cộng thêm hậu tố thủ công sẵn có | Xoá hậu tố thủ công, dùng `stripBrandPrefix()` | Cao (SEO) | Đã sửa |

## Nội dung đã kiểm tra và xác nhận KHÔNG có vấn đề

Các trang/component sau đã được kiểm tra trong đợt này và xác nhận đã bản địa hóa đúng từ các đợt
trước, không phát hiện thêm lỗ hổng: About, Contact, Experience, Competencies, Case Studies,
Ventures, Blog (`/blog` ↔ `/vi/blog`, song ngữ Anh/Việt theo thiết kế có chủ đích), FP3 Study
Center (song ngữ Nhật/Việt theo thiết kế), AI Life Planner, Header/Footer, Hero, trang chủ.

## Nội dung chủ đích KHÔNG dịch (và lý do)

- Bài học `financial-ai-fundamentals-01` — vẫn ở trạng thái draft/chưa công khai; không dịch nội
  dung chưa xuất bản.
- Văn bản mẫu (sample input) trong AI Design Quality Platform — đây là dữ liệu minh họa để engine
  quy tắc khớp mẫu tiếng Anh; dịch sẽ làm thay đổi âm thầm kết quả khớp mẫu của các quy tắc.
  Giao diện xung quanh (UI chrome) đã được dịch đầy đủ.
- Sơ đồ ASCII trong 8 tài liệu/bài học đã dịch — giữ nguyên tiếng Anh kèm chú thích giải thích, để
  bảo toàn căn chỉnh ký tự vẽ khung (box-drawing).
- Thuật ngữ/tên riêng (ARCH-001, RAG, LLM, API, Pareto, v.v.) — giữ nguyên theo đúng hướng dẫn của
  brief rằng đây không tự động là lỗi.
