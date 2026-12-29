# BÁO CÁO PHÁT HÀNH — PORTFOLIO 2027 (TIẾNG VIỆT MẶC ĐỊNH)

**Ngày lập báo cáo:** 29/12/2026
**Nhánh phát hành:** `feature/portfolio-2027-vi-default`
**Kho mã nguồn:** `doanhtv0801/dantran`

---

## 1. Tổng quan thay đổi

Đợt này triển khai yêu cầu cốt lõi của bản brief "MASTER PROMPT — DAN TRAN PORTFOLIO 2027": **đưa tiếng Việt trở thành ngôn ngữ mặc định của toàn bộ website**, đồng thời giữ nguyên tiếng Anh, tiếng Nhật và tiếng Trung như các lựa chọn phụ. Đi kèm là việc tái định vị thương hiệu trên trang chủ (hero) và thanh điều hướng (nav) theo đúng nội dung tiếng Việt mà bản brief đã chỉ định, cùng với việc rà soát, kiểm thử và lập tài liệu đầy đủ.

Theo quyết định phạm vi đã thống nhất với người dùng (qua hai câu hỏi làm rõ trước khi bắt đầu), đợt này tập trung vào **hạ tầng đa ngôn ngữ (i18n) và tái định vị thương hiệu**: kiểm toán mã nguồn, kiến trúc i18n, chuyển đổi mặc định sang tiếng Việt, tái định vị toàn diện (hero/nav/tagline), thiết kế lại nav, thiết lập SEO/hreflang, và dịch toàn bộ phần khung giao diện (UI chrome). **Nội dung chuyên sâu** (các bài học FP3, bài học Academy, bài viết blog, case study) **chủ động giữ nguyên tiếng Anh** theo đúng lựa chọn của người dùng — đây là quyết định có chủ đích, không phải thiếu sót, và cũng là sự tiếp nối một quyết định đã có từ các đợt trước.

Không có nội dung, tính năng hay URL nào bị xóa hoặc phá vỡ. Toàn bộ 49 route tĩnh của site được giữ nguyên.

## 2. Cấu trúc website mới

Cấu trúc URL của site **không thay đổi** — đây là lựa chọn thiết kế có chủ đích (xem mục 3). Thay vào đó, ngôn ngữ hiển thị mặc định cho khách truy cập lần đầu (chưa từng chọn ngôn ngữ) chuyển từ tiếng Anh sang tiếng Việt trên tất cả các route dùng hệ thống i18n phản ứng (reactive) của site.

Thanh điều hướng (nav) được cập nhật theo đúng 9/10 mục mà bản brief yêu cầu (mục thứ 10, "Nghiên cứu", được xử lý như mô tả ở mục 5 bên dưới):

| Nhãn tiếng Việt (brief) | Khóa nav hiện có | Trỏ tới |
|---|---|---|
| Trang chủ | `home` | `/` |
| Giới thiệu | `about` | `/about` |
| Chuyên môn | `competencies` | `/competencies` |
| Học viện | `academy` | `/academy` |
| Phòng thí nghiệm AI | `lab` | `/lab` |
| Dự án thực tế | `caseStudies` | `/case-studies` |
| Video | `masterclasses` | `/masterclasses` |
| Bài viết | `insights` | `/blog`, `/vi/blog` |
| Liên hệ | `contact` | `/contact` |

Trang chủ (hero) hiện có đúng 3 nút CTA như brief yêu cầu: "Khám phá học viện" (→ `/academy`), "Khám phá chuyên môn" (→ `/competencies`), và CTA thứ ba mới "Xem dự án thực tế" (→ `/case-studies`) — thay thế một liên kết phụ nhỏ (teaser link) trước đây để khớp đúng đặc tả 3-CTA của brief mà không thêm phần tử gây rối giao diện.

## 3. Kiến trúc đa ngôn ngữ (i18n)

Hệ thống i18n hiện có của site (dựa trên `useSyncExternalStore`, với `localStorage` lưu lựa chọn người dùng) đã được thiết kế sẵn với hai "snapshot" dùng chung một hằng số `defaultLocale` — cả khi render phía server (SSR tĩnh) lẫn khi chưa có lựa chọn nào được lưu phía client. Nhờ vậy, thay đổi cốt lõi của đợt này chỉ là **một dòng mã**: đổi `defaultLocale` từ `"en"` sang `"vi"` trong `src/lib/i18n/index.ts`.

**Quyết định kiến trúc quan trọng nhất của đợt này:** chủ động KHÔNG dùng `cookies()` hay middleware của Next.js để làm cho ngôn ngữ "nhận biết theo từng request". Cách làm đó sẽ buộc toàn bộ site (hiện đang được tạo tĩnh hoàn toàn — static site generation cho cả 49 route) phải chuyển sang render động (dynamic rendering), gây tác động tiêu cực đáng kể đến hiệu năng và chi phí vận hành — đi ngược lại chính yêu cầu của brief (Phase 9: hiệu năng) và 20+ đợt phát triển trước đó vốn đã xây dựng kiến trúc tĩnh này một cách nhất quán. Quyết định tương tự đã từng được áp dụng ở `src/app/vi/layout.tsx` (một route đã tồn tại từ trước, dùng đúng lý do tương tự) — xác nhận đây là triết lý kỹ thuật nhất quán của dự án, không phải một lựa chọn tùy tiện.

**Đánh đổi được công khai, không che giấu:** một khách truy cập *đã quay lại* và từng lưu lựa chọn ngôn ngữ khác tiếng Việt vẫn sẽ nhận HTML tĩnh ban đầu bằng tiếng Việt; React sẽ tự động sửa lại đúng ngôn ngữ đã lưu ngay sau khi "hydrate" (gần như tức thời). Đây không phải là một lỗi hồi quy mới — đúng đánh đổi này đã tồn tại theo chiều ngược lại suốt từ trước (với người từng đổi khỏi mặc định cũ là "en").

Các bổ sung khác trong đợt này:
- Thêm `useEffect` đồng bộ `document.documentElement.lang` theo ngôn ngữ đang hiển thị (khắc phục một khoảng trống có từ trước: thuộc tính `<html lang>` từng bị gán cứng `"en"` và không bao giờ cập nhật).
- Phát hiện và sửa 2 lỗi tiềm ẩn ("nhầm lẫn ngôn ngữ") tại các route blog tiếng Anh cố định (`/blog`, `/blog/[slug]`): các route này trước đây chọn nội dung theo hằng số `defaultLocale` toàn site (vô hại một cách tình cờ khi mặc định còn là `"en"`), nay được sửa để luôn dùng `translations.en` / `post.translations.en` một cách tường minh, tách biệt hoàn toàn khỏi mặc định toàn site.

**Quyết định về SEO/hreflang:** chủ động KHÔNG thêm thẻ `hreflang` mới cho việc chuyển đổi ngôn ngữ mặc định toàn site, vì `hreflang` chỉ đúng khi có các URL thực sự khác nhau cho từng ngôn ngữ — mà kiến trúc này (theo đúng yêu cầu brief là giữ nguyên toàn bộ URL hiện có) dùng chung một URL cho mọi ngôn ngữ. Thêm `hreflang` ở đây sẽ phát đi tín hiệu sai cho công cụ tìm kiếm. Nơi duy nhất `hreflang` thực sự đúng đắn — cặp route `/blog` (tiếng Anh) và `/vi/blog` (tiếng Việt) của mục Insights song ngữ — đã tồn tại từ một đợt trước và không bị thay đổi.

## 4. Danh sách trang đã được cập nhật

- `/` (trang chủ) — hero và nav hiển thị tiếng Việt mặc định, CTA thứ 3 mới.
- Toàn bộ 49 route tĩnh của site — hiển thị tiếng Việt mặc định cho phần khung giao diện (nav, footer, nhãn chung) khi chưa có lựa chọn ngôn ngữ nào được lưu.
- `/blog` và `/blog/[slug]` — đã sửa lỗi tiềm ẩn, giờ đây luôn hiển thị tiếng Anh một cách tường minh, không còn phụ thuộc vào mặc định toàn site.
- `/vi/blog`, `/vi/blog/[slug]`, `/vi/layout` — không thay đổi (đã đúng từ trước).

Toàn bộ các route nội dung chuyên sâu (Academy, FP3 Study Center, Financial Simulator, Architecture Library, Case Studies, các bài blog) **giữ nguyên nội dung tiếng Anh** — đúng theo phạm vi đã thống nhất.

## 5. Các chức năng được bảo toàn

Đã xác nhận, qua kiểm thử tự động toàn diện (mục 7), rằng các chức năng sau **không bị ảnh hưởng**:
- FP3 Study Center và Financial Simulator (toàn bộ luồng tương tác, kể cả các label được gán cứng không phản ứng theo ngôn ngữ site).
- Hệ thống Academy, các bài học, quiz.
- Masterclass Library, Architecture Library, Design Quality Platform (MVP).
- Toàn bộ 49 route vẫn được tạo tĩnh (static), không route nào chuyển sang dynamic rendering.

**Về mục "Nghiên cứu" trong danh sách 10 mục nav của brief:** mục này không có một vị trí nav 1:1 duy nhất, vì nội dung mang tính nghiên cứu của site vốn đã được chia thành hai mục nav riêng biệt, đã có tên tiếng Việt từ một đợt trước (`qualityHub` → "Chất lượng Thiết kế", `architectureLibrary` → "Thư viện Kiến trúc"). Đây là quyết định có chủ đích, không gộp hai mục này lại hay tái cấu trúc nav, nhằm tránh làm xáo trộn một cấu trúc nav đã ổn định mà không có nội dung mới nào thực sự đòi hỏi việc đó.

## 6. Danh sách file đã thay đổi

Đợt này (3 commit sau rebase: `010acc5`, `bac5526`, `e97c590`) thay đổi 19 file, +507/-35 dòng (bao gồm cả báo cáo phát hành tiếng Việt này):

- `src/types/content.ts` — thêm field `tertiaryCta`.
- `src/lib/i18n/index.ts` — đổi `defaultLocale` từ `"en"` sang `"vi"`.
- `src/lib/i18n/{en,ja,zh}.ts` — thêm `tertiaryCta` cho từng ngôn ngữ.
- `src/lib/i18n/vi.ts` — cập nhật toàn bộ nav và hero theo đúng nội dung brief.
- `src/components/Hero.tsx` — CTA thứ 3.
- `src/app/layout.tsx` — `<html lang="vi">`.
- `src/context/LanguageContext.tsx` — đồng bộ `document.documentElement.lang`.
- `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` — sửa lỗi nhầm lẫn ngôn ngữ.
- `scripts/smoke-test.mjs` — cập nhật 10 chuỗi đối chiếu (marker) sang tiếng Việt.
- `scripts/playwright-regression.mjs` — thêm cơ chế seed locale cho context kiểm thử cũ, thêm Section 24 (5 kiểm tra mới), sửa 2 điểm kiểm tra bị "flaky".
- `scripts/test-fp3-browser.mjs`, `scripts/test-life-planner-browser.mjs` — cập nhật theo locale mặc định mới.
- `docs/PORTFOLIO_2027_IMPLEMENTATION_PLAN.md`, `docs/I18N_ARCHITECTURE.md`, `docs/PORTFOLIO_2027_TEST_REPORT.md` — tài liệu đợt này.

Tính cả đợt "2027 Strategic Development — AI Design Quality Engineering" đã hoàn thành trước đó trên cùng nhánh (6 commit đầu), tổng cộng nhánh này khác `origin/main` ở 56 file, +4180/-91 dòng.

## 7. Kết quả kiểm thử thực tế

Toàn bộ dưới đây chạy trên commit cuối cùng của nhánh (`bac5526`, sau khi rebase sạch lên `origin/main`):

| Bộ kiểm thử | Kết quả |
|---|---|
| `npx tsc --noEmit` (typecheck) | Sạch, không lỗi |
| `npm run lint` | Sạch |
| `npm run validate:content` | 0 vấn đề (7 bài học, 5 masterclass, 25 công ty, 4 bài blog) |
| `npm run test:smoke` | **35/35 route đạt** |
| `npm run test:fp3:browser` | **13/13 đạt** |
| `npm run test:life-planner:browser` | **14/14 đạt** |
| `npm run test:e2e` (Playwright, toàn bộ hồi quy) | **87/87 đạt** (chạy lại lần 2 để xác nhận ổn định, không phải ăn may) |

Trong quá trình thực hiện, phát hiện và khắc phục một nhóm lỗi "flaky" (không ổn định) mới phát sinh do việc chuyển mặc định sang tiếng Việt: một số kiểm tra đọc DOM ngay lập tức sau khi điều hướng trang, trước đây an toàn vì nội dung SSR tĩnh đã khớp sẵn tiếng Anh — nay cần đợi React "hydrate" và tự sửa lại nội dung đúng ngôn ngữ đã lưu trước khi đọc. Đã khắc phục bằng cách thêm các bước chờ (`waitFor`) tường minh tại 2 điểm kiểm tra bị ảnh hưởng. Đã xác minh bằng một script debug độc lập chạy trên server production thực tế (`next start`) để loại trừ khả năng lỗi logic, xác nhận đây đúng là vấn đề thời điểm (timing), không phải lỗi chức năng.

Kiểm tra responsive tại 4 độ phân giải brief yêu cầu (375/768/1024/1440px): không phát hiện tràn ngang (horizontal overflow) ở bất kỳ trang nào.

## 8. Kết quả production build

```
npm run build
```

Build sạch, **49 route**, toàn bộ đều tĩnh (`○ Static` hoặc `● SSG` qua `generateStaticParams`) — không route nào chuyển sang dynamic rendering. Next.js 16.5.2, React 19.2.8, TypeScript 5, Node v22.23.5.

## 9. Git branch và commit hash

- **Nhánh:** `feature/portfolio-2027-vi-default`
- **Commit cuối (tip):** `e97c590289d92a3a9ce64895b02a461cceecb7a3`
- **Base:** rebase sạch trực tiếp lên `origin/main` tại `8351a8b6f333f6b5c7b788302cd4e75f66c5f815` (merge commit của PR #10 — "FP3 Phase 3", đã xác nhận merge vào `main`)
- **9 commit trên nhánh** (gồm cả đợt "2027 Strategic Development" đã hoàn thành trước đó, chưa từng được push):
  1. `de29f25` — Architecture Library
  2. `ad386f1` — AI Design Quality Engineering Academy track
  3. `d2c5f2f` — Design Quality Engineering Hub page
  4. `b51f698` — Design Quality Platform MVP
  5. `2825814` — Surface AI Design Quality Engineering (nav/homepage/sitemap)
  6. `b515706` — 2027 strategy docs
  7. `010acc5` — Vietnamese mặc định + rebrand hero/nav (đợt này)
  8. `bac5526` — Tài liệu kiến trúc/kiểm thử đợt Vietnamese-first (đợt này)
  9. `e97c590` — Báo cáo phát hành tiếng Việt này (đợt này, commit cuối)

Nhánh đã được rebase sạch (zero conflict) trong sandbox để parent trực tiếp vào `origin/main` hiện tại, thay vì commit tổ tiên cũ `cfb6b85` — đã xác minh bằng `git merge-base --is-ancestor origin/main HEAD`.

## 10. Pull request và trạng thái merge

**Chưa có pull request nào được tạo.** Sandbox này không có quyền truy cập GitHub đã xác thực — lệnh `git push origin feature/portfolio-2027-vi-default` bị từ chối ở tầng network proxy của sandbox với thông báo "repository không nằm trong danh sách kho được ủy quyền của phiên này" (403), giống hệt mọi đợt trước.

Một script phát hành đã được chuẩn bị (`DANTRAN_RELEASE_COMMANDS.sh`, gửi kèm) để chạy trên máy cá nhân có quyền `gh`/push — script này **gộp cả hai đợt** (AI Design Quality Engineering + Vietnamese-first) vào **một PR duy nhất**, vì cả hai được xây dựng nối tiếp nhau trên cùng một nhánh trong cùng phiên làm việc trước khi đợt nào được push. Script có các bước kiểm tra an toàn: xác minh working tree sạch, xác minh đúng repo, xác minh `origin/main` chưa di chuyển vượt qua base đã rebase, xác minh commit hash chính xác, và không bao giờ force-push hay thực hiện lệnh git phá hủy nào.

## 11. Vercel Preview URL

**Chưa có.** Preview URL chỉ được tạo tự động khi PR được mở trên GitHub (thường do Vercel bot bình luận trên PR) — vì PR chưa tồn tại (mục 10), chưa có Preview URL nào để báo cáo. Sandbox này cũng không thể truy cập trực tiếp `*.vercel.app` hay `github.com` (bị chặn ở tầng network proxy), nên không thể tự kiểm tra Preview từ đây.

## 12. Production URL và trạng thái deployment

**Chưa triển khai.** Không có thay đổi nào trong đợt này được merge vào `main` hay deploy lên production. Theo đúng yêu cầu của brief ("dừng lại và yêu cầu hành động khi cần xác thực/phê duyệt"), toàn bộ các bước còn lại (push, mở PR, review, merge, deploy) cần hành động riêng, tường minh từ phía người dùng trên máy có quyền truy cập thật.

## 13. Các vấn đề còn tồn tại

- PR, CI, Vercel Preview, và deployment production đều chưa thực hiện — cần chạy script phát hành trên máy cá nhân.
- Nội dung chuyên sâu (FP3, Academy, Architecture Library, blog, case study) vẫn chỉ có tiếng Anh — đây là quyết định phạm vi có chủ đích của đợt này, không phải thiếu sót.
- Mục nav "Nghiên cứu" từ brief không có vị trí 1:1 riêng — đã xử lý bằng cách giữ nguyên 2 mục nav nghiên cứu hiện có (mục 5).
- Chưa thêm `hreflang` mới cho việc chuyển đổi ngôn ngữ mặc định toàn site — quyết định có chủ đích (mục 3), không phải thiếu sót.

## 14. Các đề xuất cải tiến tiếp theo

- **Dịch nội dung chuyên sâu sang tiếng Việt** (các bài học FP3, bài học Academy, Architecture Library, case study, bài blog) — khối lượng công việc lớn, nên triển khai thành (các) đợt riêng, có thể ưu tiên theo mức độ truy cập/giá trị SEO của từng mục.
- **Cân nhắc URL theo ngôn ngữ thực sự** (ví dụ `/en/...`, `/ja/...` song song với route mặc định tiếng Việt) nếu trong tương lai cần `hreflang` đầy đủ cho SEO đa ngôn ngữ — đánh đổi là cần quay lại render động hoặc nhân đôi route tĩnh.
- **Theo dõi Core Web Vitals** sau khi deploy thực tế, đặc biệt là CLS (Cumulative Layout Shift) tại khoảnh khắc hydration sửa ngôn ngữ cho khách đã lưu lựa chọn khác tiếng Việt — rủi ro thấp theo thiết kế nhưng nên xác nhận bằng dữ liệu thực tế.
- **Tái cấu trúc Academy thành các "trụ cột kiến thức chiến lược"** như brief đề cập, một khi có đủ nội dung mới để biện minh cho việc tổ chức lại (đợt này cố tình không làm vì chưa có nội dung mới tương ứng).
