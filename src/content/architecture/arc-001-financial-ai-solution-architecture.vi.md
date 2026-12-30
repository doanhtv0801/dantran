# ARC-001 — Kiến trúc Giải pháp AI trong Tài chính

**Trạng thái: Đã có nội dung — được công khai vào Thư viện Kiến trúc với tên ARCH-004**
(đợt Phát triển Chiến lược 2027; xem
`src/content/architecture/README.md` để biết toàn bộ lịch sử công khai).
Ban đầu được viết với tên ARC-001 ở một giai đoạn trước đó dưới dạng nội
dung nháp, chưa được review; nội dung bên dưới không đổi ngoại trừ dòng
trạng thái này. Chỉ là ví dụ hư cấu/minh họa ("Meridian Bank" không phải
một tổ chức có thật). Mọi mục tiêu số liệu trong tài liệu này đều được
dán nhãn rõ ràng là **mang tính minh họa** — một giá trị được chọn để làm
cho một sự đánh đổi trở nên cụ thể, không phải một kết quả đo lường hay
một tuyên bố rằng kiến trúc này đã được xây dựng hoặc triển khai ở bất kỳ
đâu.

*Được sửa đổi trong Phase 2.1 sau một đợt review chất lượng nội dung có
cấu trúc. Xem mục "Trạng thái triển khai" để biết những gì đã thay đổi.*

## 1. Tóm tắt

Một hình dạng tham chiếu cho cách một hệ thống được AI hỗ trợ nên được
kiến trúc hóa cụ thể bên trong bối cảnh dịch vụ tài chính — mẫu tổng
quát mà cả ARC-002 (RAG) và ARC-003 (lớp ứng dụng LLM) đều là các ứng
dụng cụ thể. Nó tổng quát hóa mô hình phân lớp được giới thiệu trong Bài
học Academy 1 (*Kiến thức nền tảng về Kiến trúc giải pháp AI*,
`ai-solution-architecture-01`) thành một tài liệu tham chiếu có thể tái
sử dụng, với các ràng buộc đặc thù của ngân hàng/FinTech — khả năng kiểm
toán, review của con người dựa trên rủi ro, danh tính và kiểm soát truy
cập — được biến thành kiến trúc chứ không bị bỏ ngỏ như một giả định.

## 2. Bài toán nghiệp vụ và tiêu chí thành công

Các kiến trúc tham chiếu hệ thống AI tổng quát không coi khả năng kiểm
toán theo quy định, review của con người, và trách nhiệm giải trình rủi
ro mô hình là các mối quan tâm hạng nhất — chúng coi đó là các bổ sung
được xếp chồng lên sau. Trong bối cảnh tài chính, các mối quan tâm đó
thường quyết định liệu một hệ thống có thể xuất xưởng hay không. **Tiêu
chí thành công minh họa** cho một triển khai của tài liệu tham chiếu này
(được nêu để làm cho mục tiêu cụ thể, không phải một kết quả đo lường):
mọi hành động có hệ quả do hệ thống thực hiện đều truy vết được đến một
bản ghi kiểm toán; mọi đầu ra được phân loại là cần review của con người
thực sự đi qua review trước khi có hiệu lực; và không thành phần nào
nắm giữ quyền truy cập dữ liệu rộng hơn mức chức năng của nó cần.

## 3. Phạm vi và những gì không thuộc phạm vi

**Trong phạm vi:** mẫu kiến trúc — các lớp, ranh giới luồng điều khiển,
nơi review của con người nằm, cách xử lý thất bại và kiểm toán. **Ngoài
phạm vi:** các lựa chọn vendor/sản phẩm cụ thể, hạ tầng dưới dạng mã
nguồn (infrastructure-as-code), một triển khai đang hoạt động, và bất kỳ
tuyên bố nào rằng điều này đã được xây dựng và triển khai tại một tổ
chức thực tế. Đây là một hình dạng tham chiếu, không phải một sản phẩm,
và không phải một hướng dẫn triển khai hạ tầng đầy đủ.

## 4. Yêu cầu chức năng

- Hệ thống phải phân loại mọi đầu ra do AI tạo ra theo hạng mục rủi ro
  trước khi nó có thể có hiệu lực (§9).
- Hệ thống phải định tuyến bất kỳ đầu ra nào được phân loại là cần
  review của con người đến một bước review, và không được phép cho đầu
  ra đó có hiệu lực mà không qua bước đó.
- Hệ thống phải ghi lại một sự kiện kiểm toán cho mỗi hành động có hệ
  quả, bao gồm phiên bản mô hình/prompt đã tạo ra đề xuất, quyết định
  phân quyền, và (khi áp dụng) quyết định của người review là con người.
- Hệ thống phải hỗ trợ việc thu hồi quyền truy cập và xóa dữ liệu được
  lan truyền đến mọi thành phần nắm giữ một bản sao của dữ liệu bị ảnh
  hưởng.

## 5. Yêu cầu phi chức năng (mang tính minh họa)

- **Khả năng kiểm toán:** mọi hành động có hệ quả phải có thể được tái
  dựng chỉ từ các bản ghi kiểm toán, mà không cần kiểm tra log debug của
  ứng dụng.
- **Tính khả dụng của đường review:** hàng đợi review của con người tự
  nó là một dependency với mục tiêu khả dụng riêng của nó; khi nó không
  khả dụng, hệ thống fail closed (§13) thay vì bỏ qua review.
- **Tối thiểu hóa dữ liệu:** quyền truy cập dữ liệu của mỗi thành phần
  được giới hạn ở mức tối thiểu cần thiết cho chức năng của nó (§9),
  được đánh giá tại thời điểm thiết kế, không chỉ như một mục tiêu vận
  hành.
- Các mục tiêu độ trễ/thông lượng mang tính minh họa cố ý bị bỏ qua ở
  đây — chúng hoàn toàn phụ thuộc vào triển khai cụ thể và nên được đặt
  ra (và đo lường) đối chiếu với triển khai đó, không được kế thừa từ
  tài liệu tham chiếu này.

## 6. Ranh giới hệ thống và tin cậy

- **Ranh giới hệ thống:** tài liệu tham chiếu này bao phủ các thành phần
  đặc thù cho AI (điều phối, suy luận, logic ứng dụng, pipeline kiểm
  toán) và các giao diện trực tiếp của chúng với các hệ thống hiện có.
  Nó không bao phủ thiết kế nội bộ của các hệ thống hiện có đó (core
  banking, CRM, nhà cung cấp danh tính) — chúng được coi là các
  dependency đã được quản trị sẵn.
- **Ranh giới tin cậy:**
  - Giữa client và API gateway — không đáng tin cậy cho đến khi được
    xác thực.
  - Giữa lớp điều phối/suy luận và lớp dữ liệu — lớp mô hình được coi là
    một bên tiêu thụ dữ liệu, không bao giờ là một bên ghi đáng tin cậy
    trở lại các hệ thống hiện có mà không qua phân quyền (ARC-003 trình
    bày điều này đầy đủ).
  - Giữa đầu ra của mô hình và luồng điều khiển của ứng dụng — phản hồi
    của mô hình luôn là đầu vào không đáng tin cậy đối với logic phân
    quyền theo sau nó, bất kể lớp nào đã tạo ra nó (xem ARC-003 §12 để
    có cách xử lý đầy đủ).

## 7. Tổng quan kiến trúc

*(Sơ đồ ASCII dưới đây giữ nguyên bằng tiếng Anh để bảo toàn cấu trúc
đường kẻ/căn chỉnh — xem mục "Luồng dữ liệu" bên dưới để có diễn giải
đầy đủ bằng tiếng Việt.)*

```
                 ┌──────────────────────────────────────────┐
                 │  Cross-cutting: identity & access control, │
                 │  data minimization, audit, observability    │
                 │  (apply inside every layer below)           │
                 └──────────────────────────────────────────┘
Client → API Gateway → Orchestration → Inference → Application Logic
                            │                            │
                            ▼                            ▼
                      Data Layer                 Risk Classification
                  (access-scoped,                        │
                   minimized)                 ┌───────────┴───────────┐
                                               ▼                       ▼
                                      Informational/            Consequential
                                      Assistive (no gate   Human Review Gate
                                      required by default)         │
                                               │                   ▼
                                               │          Reviewed action taken
                                               ▼                   │
                                        Response to Client          │
                                               │                   │
                                               └─────────┬─────────┘
                                                          ▼
                                              Audit Log (tamper-evident,
                                              separate from app logs —
                                              written before the action
                                              is considered complete)
```

## 8. Trách nhiệm của từng thành phần

- **API Gateway** — xác thực, phân quyền cho chính request, giới hạn tần
  suất; điểm vào công khai duy nhất.
- **Điều phối (Orchestration)** — lắp ráp prompt/truy vấn, định tuyến mô
  hình.
- **Suy luận (Inference)** — bản thân lệnh gọi mô hình, đã được đánh dấu
  phiên bản và ghim (§9).
- **Lớp dữ liệu** — các hệ thống hiện có mà hệ thống AI đọc từ đó, được
  truy cập dưới cùng các kiểm soát như bất kỳ bên tiêu thụ nào khác
  (không bao giờ là một bản sao bóng với kiểm soát truy cập lỏng lẻo
  hơn).
- **Logic ứng dụng** — quyết định hệ thống được phép *làm* gì, độc lập
  với những gì mô hình *nói* (xem ARC-003 để biết đầy đủ ranh giới này).
- **Phân loại rủi ro** — gán một đầu ra vào một hạng mục minh họa quyết
  định liệu review của con người có bắt buộc hay không; đây là một bước
  riêng biệt, có thể kiểm tra được, không phải một phán đoán ngầm bị
  chôn trong một prompt. Ba hạng mục minh họa (cùng cách đặt vấn đề như
  Bài học Academy 1, không phải một chính sách rủi ro của tổ chức):

  | Hạng mục minh họa | Nhu cầu review điển hình |
  |---|---|
  | Thông tin (Informational) | Thường không cần — hệ quả thấp, người đọc dễ dàng tự kiểm chứng |
  | Hỗ trợ (Assistive) | Tùy ngữ cảnh — việc con người đọc và tự hành động theo nó là một hình thức review |
  | Có hệ quả (Consequential) | Review (hoặc một kiểm soát tương đương) nhìn chung là cần thiết |

  **Sự phân loại này nói về việc hành động *sẽ làm gì* nếu được thực thi
  — không phải về cách đầu ra được tạo ra.** Một phản hồi dị dạng hoặc
  một phản hồi mà chính mô hình thể hiện độ tự tin thấp là một vấn đề về
  *chất lượng* đầu ra, được xử lý bởi xác thực đầu ra và thử lại/phương
  án dự phòng (§13); tự nó không làm cho một đầu ra vốn mang tính thông
  tin trở thành có hệ quả, và nó cũng không miễn trừ một hành động thực
  sự có hệ quả khỏi việc phân loại và review chỉ vì phản hồi tình cờ có
  định dạng tốt và nghe tự tin. Hai điều này là các mối quan tâm độc
  lập.
- **Cổng review của con người** — nơi một người review phê duyệt hoặc từ
  chối một hành động có hệ quả trước khi nó có hiệu lực.
- **Pipeline kiểm toán** — tạo ra các bản ghi tuân thủ chống giả mạo,
  được kiểm soát truy cập, tách biệt với log ứng dụng thông thường
  (§12).

## 9. Luồng dữ liệu

Request → gateway xác thực và phân quyền cho request → điều phối lắp
ráp ngữ cảnh từ lớp dữ liệu (giới hạn ở những gì request này thực sự
cần — tối thiểu hóa dữ liệu, không phải "lấy mọi thứ có sẵn") → suy luận
tạo ra một đầu ra ứng viên, được gắn thẻ với phiên bản mô hình/prompt đã
tạo ra nó → phân loại rủi ro gán một hạng mục → một đầu ra mang tính
thông tin hoặc hỗ trợ không gắn thêm hành động nào trả về trực tiếp; một
đầu ra có hệ quả định tuyến đến cổng review của con người → kết quả —
được đề xuất, đã review, đã phê duyệt/bị từ chối — được ghi vào log kiểm
toán *trước khi* hành động được coi là hoàn tất (§13 trình bày vì sao
"trước," không phải "sau," lại quan trọng).

## 10. Quyết định thiết kế chính và sự đánh đổi

- **Phân loại rủi ro như một bước rõ ràng, không phải một quy tắc review
  của con người áp dụng cho tất cả** — thêm một thành phần phân loại cần
  xây dựng và duy trì, nhưng tránh được một hàng đợi review rộng đến mức
  cho mọi đầu ra mang tính thông tin khiến người review ngừng kiểm tra
  một cách có ý nghĩa bất cứ điều gì (xem Bài học Academy 1).
- **Pipeline kiểm toán tách biệt khỏi log ứng dụng** — thêm chi phí vận
  hành (hai đường ghi log) để đổi lấy một dấu vết kiểm toán tồn tại
  ngay cả khi chính sách lưu giữ log ứng dụng thay đổi, và không bị
  phình to bởi nhiễu debug thường nhật.
- **Lớp dữ liệu không bao giờ nhân bản dữ liệu được quản lý dưới các
  kiểm soát truy cập lỏng lẻo hơn** — một ràng buộc có chủ đích khiến
  một số chiến lược cache không khả dụng; được chấp nhận vì tính nhất
  quán với các kiểm soát truy cập hiện có quan trọng hơn một khoản lợi
  ích độ trễ nhỏ.
- **Tối thiểu hóa dữ liệu được đánh giá tại thời điểm thiết kế** — đòi
  hỏi phải quyết định, cho từng thành phần, chính xác dữ liệu nào nó cần
  trước khi xây dựng nó, thay vì cấp quyền truy cập rộng "phòng khi cần
  sau này" rồi thu hẹp lại sau đó (điều hiếm khi xảy ra trong thực tế).

## 11. Lựa chọn công nghệ và vì sao

Cố ý không được chỉ định. Tài liệu tham chiếu này mô tả *hình dạng*,
không phải một stack vendor cụ thể — một triển khai thực tế nên chọn
công nghệ dựa trên những gì Meridian Bank (hư cấu) đã vận hành và được
phép sử dụng, không dựa trên tài liệu này.

## 12. Bảo mật và quyền riêng tư

- **Ranh giới danh tính và phân quyền.** Mọi thành phần hành động thay
  mặt cho một người dùng đều làm vậy dưới danh tính và quyền hạn đã
  được xác thực thực tế của người dùng đó — lớp AI không nhận được một
  danh tính dịch vụ nâng cao bỏ qua các kiểm soát truy cập mà một người
  dùng con người của cùng hệ thống sẽ phải tuân theo.
- **Kiểm soát truy cập dữ liệu và tối thiểu hóa dữ liệu.** Mỗi thành
  phần được giới hạn ở dữ liệu cụ thể nó cần cho chức năng của nó, không
  được cấp quyền đọc rộng "để an toàn." Lớp điều phối, ví dụ, yêu cầu
  các bản ghi cụ thể liên quan đến truy vấn hiện tại thay vì một nguồn
  cấp dữ liệu không giới hạn.
- **Theo dõi phiên bản mô hình và prompt.** Mỗi lệnh gọi suy luận được
  gắn thẻ với phiên bản mô hình và phiên bản prompt/template chính xác
  đã tạo ra nó. Điều này quan trọng cho tuân thủ, không chỉ cho độ tin
  cậy: nếu một quyết định bị thách thức sau này, hệ thống cần biết chính
  xác phiên bản nào đã tạo ra nó, và liệu phiên bản đó đã bị thay đổi
  hoặc ngừng sử dụng kể từ đó hay chưa.
- **Sự kiện kiểm toán so với log chẩn đoán — đây là những thứ khác
  nhau.** **Log chẩn đoán/ứng dụng** tồn tại để kỹ sư debug hệ thống:
  chúng có thể chi tiết hơn, thường được lưu giữ trong một khoảng thời
  gian vận hành ngắn hơn, và vẫn nên tránh lưu trữ nội dung nhạy cảm thô
  một cách không cần thiết (xem bên dưới). **Bản ghi kiểm toán tuân
  thủ** tồn tại để trả lời một câu hỏi cụ thể, hẹp hơn sau này — "hệ
  thống đã đề xuất gì, ai hoặc cái gì đã phê duyệt nó, và hành động nào
  thực sự đã được thực hiện" — và cần chính sách lưu giữ, chính sách
  truy cập, và đảm bảo toàn vẹn của riêng chúng, độc lập với cách log
  ứng dụng được quản lý.
- **Không ghi log các prompt nhạy cảm, dữ liệu tài chính, hoặc toàn bộ
  phản hồi mô hình mà không giới hạn.** Một bản ghi kiểm toán nên nắm
  bắt những gì cần thiết để trả lời một câu hỏi tuân thủ — hành động
  được đề xuất, phân loại rủi ro, phiên bản mô hình/prompt, kết quả phân
  quyền/review, các định danh liên quan — không phải một bản dump văn
  bản thuần không giới hạn của mọi prompt và phản hồi. Khi bản thân nội
  dung phải được lưu giữ cho mục đích kiểm toán, nó nên được kiểm soát
  truy cập và lưu giữ theo một chính sách rõ ràng, giống như bất kỳ bản
  ghi tuân thủ nhạy cảm nào khác, thay vì tích lũy mặc định trong một
  kho log đa năng.
- **Lưu trữ kiểm toán chống giả mạo.** Log kiểm toán là append-only (chỉ
  thêm vào) như một kỳ vọng cơ sở — một mục nhập cho trước không bao giờ
  bị chỉnh sửa tại chỗ, và một kết quả được ghi lại bằng cách thêm một
  sự kiện mới, được liên kết thay vì biến đổi bản gốc (§13) — được tăng
  cường hơn nữa khi được biện minh bởi chuỗi hóa mật mã (cryptographic
  chaining) hoặc một dịch vụ ghi log tuân thủ chuyên dụng, để một câu
  hỏi sau này "bản ghi này có bị thay đổi không" có một câu trả lời có
  thể biện hộ được. Cơ chế tăng cường cụ thể là một quyết định triển
  khai nằm ngoài phạm vi của tài liệu tham chiếu này; nền tảng
  append-only và yêu cầu rằng tính toàn vẹn phải có thể xác minh được
  thì không.
- **Chính sách lưu giữ và truy cập** cho các bản ghi kiểm toán nên được
  đặt ra một cách có chủ đích (lưu giữ bao lâu, ai có thể đọc chúng,
  điều gì kích hoạt một đợt review truy cập) thay vì được kế thừa mặc
  định từ bất cứ điều gì hạ tầng xung quanh tình cờ lưu giữ.

## 13. Độ tin cậy và xử lý lỗi

| Lỗi | Cách xử lý |
|---|---|
| Lớp suy luận timeout | Phương án dự phòng đã định nghĩa (thử lại một lần, hoặc định tuyến đến con người) — không bao giờ là một lỗi âm thầm |
| Mô hình trả về một đầu ra dị dạng (không vượt qua xác thực schema/đầu ra) | Được xử lý như một lỗi *chất lượng* đầu ra — từ chối, thử lại, hoặc dùng phương án dự phòng (ARC-003 §13) — độc lập với, và không thay thế cho, phân loại rủi ro riêng của đầu ra đó (§8) |
| Mô hình thể hiện độ tự tin thấp về đầu ra của chính nó | Không tự động được coi là có hệ quả tự nó (§8) — độ tự tin không phải một tín hiệu đã được xác minh (ARC-003 §14); đầu ra vẫn đi qua phân loại rủi ro thông thường dựa trên những gì nó đề xuất, và qua xác thực đầu ra dựa trên chất lượng của nó |
| Lớp dữ liệu phục vụ dữ liệu lỗi thời | Kiểm tra độ mới/lỗi thời rõ ràng trước khi sử dụng trong bất kỳ đường có hệ quả nào |
| **Ghi kiểm toán bắt buộc không khả dụng** (bản thân pipeline kiểm toán đang hỏng) | Hành động không được tiếp tục. Một hành động có hệ quả không được phép hoàn tất dựa trên cơ sở rằng "việc ghi kiểm toán sẽ bắt kịp sau" — nếu bản ghi không thể được ghi, hệ thống fail closed trên hành động, không chỉ trên việc ghi log |
| **Hàng đợi review của con người không khả dụng** cho một hành động cần phê duyệt | Fail closed, cùng nguyên tắc như hàng trên — hành động không được tiếp tục chỉ vì không có người review nào khả dụng (xem ARC-003 §13 để biết cách xử lý tương đương ở lớp ứng dụng) |
| **Kết quả thực thi không chắc chắn** (thành công/thất bại của chính lệnh gọi công cụ không thể được xác nhận — ví dụ một timeout trên phản hồi, không phải trên request) | Được coi là một trạng thái riêng biệt với cả "thành công" và "thất bại," đi vào đối soát (bên dưới) thay vì bị đoán hoặc âm thầm thử lại như thể nó chắc chắn đã thất bại |

**Ba điều riêng biệt, rất dễ bị gộp lại thành một, mà tài liệu tham chiếu
này giữ tách biệt:**

1. **Ghi kiểm toán bắt buộc *trước khi* thực thi có hệ quả** — hành động
   được đề xuất, phân loại rủi ro của nó, và quyết định phân quyền/phê
   duyệt của nó được ghi vào kho kiểm toán *trước khi* bộ thực thi công
   cụ được gọi (§9). Đây là những gì hàng lỗi ở trên bảo vệ.
2. **Ghi lại kết quả thực thi thực tế** — một sự kiện kiểm toán riêng
   biệt, được ghi *sau* lần thử hành động, nắm bắt những gì thực sự đã
   xảy ra (thành công, thất bại, hoặc kết quả không rõ) — không phải một
   chỉnh sửa lên bản ghi từ bước 1, mà là một sự kiện mới, được liên kết,
   thêm vào sau nó. Lưu trữ kiểm toán là append-only (§12): một kết quả
   không bao giờ được ghi lại bằng cách biến đổi mục nhập đang chờ ban
   đầu tại chỗ, chỉ bằng cách thêm vào một sự kiện tiếp theo tham chiếu
   đến nó.
3. **Khôi phục và đối soát khi trạng thái thực thi không chắc chắn** —
   một quy trình, chạy tách biệt với đường request, tìm các mục nhập
   kiểm toán bị kẹt ở trạng thái "đang chờ" hoặc "kết quả không rõ" lâu
   hơn dự kiến và giải quyết chúng: kiểm tra bản ghi riêng của hệ thống
   phía sau về việc liệu hành động có thực sự xảy ra hay không, và thêm
   vào sự kiện kết quả đã được giải quyết một khi nó đã được biết.

**Về tính nhất quán giữa một hành động có hệ quả và dấu vết kiểm toán
của nó — mà không tuyên bố một lần ghi tuần tự đơn giản là nguyên tử.**
Việc ghi một mục nhập kiểm toán đang chờ, sau đó thử hành động, sau đó
thêm vào một sự kiện kết quả (theo ba bước ở trên) tự nó không đảm bảo
cả ba luôn nhất quán hoàn hảo: một sự cố giữa hai bước bất kỳ có thể để
lại một mục nhập đang chờ mà chưa có sự kiện kết quả nào, và khi hành
động và kho kiểm toán là các hệ thống khác nhau (rất có thể, vì kho
kiểm toán cố ý được tách biệt theo §8), không có một giao dịch cơ sở dữ
liệu duy nhất nào bao phủ cả hai. Hai cân nhắc thiết kế khái niệm thêm
cho một triển khai thực tế cần giải quyết chi tiết (không phải các mẫu
hạ tầng được quy định):

- **Khóa idempotency** — mỗi hành động được đề xuất mang một khóa duy
  nhất để một lần thử thực thi lại (ví dụ, sau một lần đối soát kết quả
  không chắc chắn) có thể được hệ thống phía sau nhận ra là "cùng một
  hành động," không bị vô tình thực hiện hai lần.
- **Ngăn chặn hành động trùng lặp** — bộ thực thi công cụ kiểm tra một
  mục nhập kiểm toán đang chờ/đã hoàn thành hiện có với cùng khóa
  idempotency trước khi gọi một hệ thống phía sau, để một quy trình đối
  soát đang thử lại một kết quả không chắc chắn không tự nó gây ra một
  lần thực thi kép.

Điều này thu hẹp, nhưng không loại bỏ, khoảng trống không nhất quán, và
một triển khai thực tế vẫn cần đối soát (bước 3 ở trên) cho các mục
nhập chưa được giải quyết lâu hơn dự kiến. Tài liệu này không tuyên bố
bất kỳ cơ chế cụ thể nào *đảm bảo* tính nguyên tử qua hai hệ thống riêng
biệt — điều đó sẽ phóng đại những gì một kiến trúc tham chiếu ở mức độ
trừu tượng này có thể hứa hẹn.

## 14. Chiến lược đánh giá

- **Độ chính xác phân loại rủi ro** — một tập hợp cố định các đầu ra
  kiểm thử với một hạng mục được gán đúng đã biết (thông tin / hỗ trợ /
  có hệ quả), được chạy lại mỗi khi logic phân loại thay đổi, để bắt các
  hồi quy nơi điều gì đó có hệ quả bị phân loại thấp hơn mức cần thiết.
- **Tính đầy đủ của kiểm toán** — một kiểm tra định kỳ rằng mọi hành
  động có hệ quả trong các bản ghi riêng của ứng dụng đều có một mục
  nhập kiểm toán tương ứng, và ngược lại (làm nổi bật chính xác loại
  khoảng trống không nhất quán được mô tả trong §13).
- **Review kiểm soát truy cập** — xác minh định kỳ rằng quyền truy cập
  dữ liệu thực tế của mỗi thành phần vẫn khớp với mức tối thiểu đã ghi
  chép của nó (§12), vì quyền truy cập có xu hướng tích lũy theo thời
  gian nếu không được kiểm tra một cách chủ động.

## 15. Quản trị và các điểm kiểm soát con người trong vòng lặp

Review của con người là bắt buộc cho các đầu ra được phân loại là có hệ
quả (§8), không phải cho mọi đầu ra do AI tạo ra theo mặc định. Bước
phân loại (§8) là thứ biến điều này thành một quyết định có chủ đích, có
thể kiểm toán thay vì một phán đoán ngầm bị bỏ mặc cho bất kỳ ai xây
dựng một tính năng cho trước. Xem Bài học Academy 3 (*Kiến trúc ứng dụng
LLM*) để biết vì sao việc thực thi điều này trong mã nguồn, chứ không
phải trong một system prompt, là phiên bản duy nhất của kiểm soát này
thực sự đứng vững dưới đầu vào đối nghịch.

## 16. Các hạn chế đã biết

- Tài liệu tham chiếu này không chỉ định cách các hạng mục rủi ro thực
  sự được gán (tín hiệu nào, ngưỡng nào) — điều đó đặc thù theo tổ
  chức và tình huống sử dụng, và bất kỳ ngưỡng cụ thể nào ở đây sẽ là
  tùy tiện thay vì được suy ra từ dữ liệu rủi ro thực tế.
- Cách tiếp cận nhất quán kiểm toán trong §13 là một hướng thiết kế,
  không phải một cơ chế đã được chứng minh — một triển khai thực tế cần
  phân tích riêng về các kiểu lỗi cho công nghệ lưu trữ kiểm toán cụ thể
  của nó.
- Tài liệu này không giải quyết vấn đề cư trú dữ liệu đa khu vực, điều
  mà một tổ chức tài chính thực tế có khả năng cần xếp chồng lên trên.

## 17. Trạng thái triển khai

**Trạng thái: nháp, chưa review, chưa công khai.** Được sửa đổi trong
Phase 2.1 để thêm các yêu cầu, ranh giới, một mục bảo mật/quyền riêng tư
rõ ràng tách biệt log chẩn đoán khỏi các bản ghi kiểm toán tuân thủ, một
chiến lược đánh giá, và mục hạn chế/trạng thái này — sau một đợt review
nội dung bên ngoài có cấu trúc. Được sửa đổi lại trong Phase 2.1.1 để
thêm bảng hạng mục rủi ro minh họa (trước đó được tham chiếu nhưng chưa
được định nghĩa trong tài liệu này), tách xử lý đầu ra dị dạng/độ tự tin
thấp khỏi phân loại rủi ro, thêm idempotency/ngăn chặn hành động trùng
lặp/đối soát như các cân nhắc thiết kế rõ ràng, làm rõ lưu trữ kiểm toán
là append-only thay vì được cập nhật tại chỗ, và thêm mục Tài liệu tham
khảo của tài liệu này. Không phần nào của kiến trúc này đã được triển
khai hoặc đưa vào vận hành; không có gì ở đây mô tả một hệ thống đang
tồn tại.

## 18. Bài học Academy và Masterclass liên quan

- Academy: *Kiến thức nền tảng về Kiến trúc giải pháp AI*
  (`ai-solution-architecture-01`, nháp) — mô hình phân lớp tổng quát và
  cách đặt vấn đề review dựa trên rủi ro mà tài liệu tham chiếu này
  chính thức hóa.
- Academy: *Kiến trúc RAG* (`ai-solution-architecture-02`, nháp) —
  ARC-002 là mẫu này được áp dụng cụ thể cho việc truy xuất.
- Academy: *Kiến trúc ứng dụng LLM* (`ai-solution-architecture-03`,
  nháp) — ARC-003 là mẫu này được áp dụng cụ thể cho ranh giới đề
  xuất/phân quyền.
- Masterclass liên quan: chưa có — không có video đã xác minh nào tồn
  tại cho chủ đề này (xem template nhập của sổ đăng ký Masterclass).

## 19. Câu hỏi mở

Các câu hỏi mở cho Dan review trước khi có bất kỳ sự thăng cấp nào: liệu
các hạng mục rủi ro minh họa (thông tin/hỗ trợ/có hệ quả) có nên được
thay thế bằng các hạng mục rút ra từ một khung rủi ro thực tế của tổ
chức trước khi điều này được dùng như một tài liệu tham chiếu thực sự
hay không? Liệu "ghi kiểm toán bắt buộc không khả dụng → fail closed
trên hành động" có luôn luôn là mặc định đúng hay không, hay có những
hành động có hệ quả nhưng nhạy cảm về thời gian nơi sự đánh đổi đó cần
phán đoán đặc thù theo tổ chức? Liệu mô hình nhất quán kiểm toán ba bước
(§13) — mục nhập đang chờ, sự kiện kết quả được thêm vào, đối soát — có
thực tế với công nghệ lưu trữ kiểm toán mà một triển khai thực tế thực
sự sẽ sử dụng hay không, hay nó giả định các năng lực (ví dụ, thêm-và-
liên kết hiệu quả) mà không phải lựa chọn lưu trữ nào cũng cung cấp?

## Tài liệu tham khảo

- NIST (2023). *AI Risk Management Framework (AI RMF 1.0)*, NIST AI
  100-1. [nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework)
  — khung tổng quát để suy luận về các hạng mục rủi ro AI và quản trị,
  được tham chiếu cho cách đặt vấn đề phân loại rủi ro của tài liệu này;
  không phải một tuyên bố tuân thủ nó.
- OWASP GenAI Security Project — *OWASP Top 10 for LLM Applications*.
  [owasp.org/www-project-top-10-for-large-language-model-applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
  — bối cảnh nền về các mối quan tâm bảo mật ứng dụng LLM liên quan đến
  các ranh giới danh tính/phân quyền trong §12.
