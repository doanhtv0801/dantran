# ARC-003 — Kiến trúc Ứng dụng LLM

**Trạng thái: Đã có nội dung — được công khai vào Thư viện Kiến trúc với tên ARCH-005**
(đợt Phát triển Chiến lược 2027; xem
`src/content/architecture/README.md` để biết toàn bộ lịch sử công khai).
Ban đầu được viết với tên ARC-003 ở một giai đoạn trước đó dưới dạng nội
dung nháp, chưa được review; nội dung bên dưới không đổi ngoại trừ dòng
trạng thái này. Chỉ là ví dụ hư cấu/minh họa ("Meridian Bank" không phải
một tổ chức có thật). Mọi mục tiêu số liệu trong tài liệu này đều được
dán nhãn rõ ràng là **mang tính minh họa**.

*Được sửa đổi trong Phase 2.1 sau một đợt review chất lượng nội dung có
cấu trúc. Xem mục "Trạng thái triển khai" để biết những gì đã thay đổi.*

## 1. Tóm tắt

Một kiến trúc tham chiếu cho mọi thứ cần tồn tại xung quanh một lệnh gọi
LLM thô để nó trở thành một ứng dụng dịch vụ tài chính sản xuất an toàn —
với trọng tâm đặc biệt vào ranh giới giữa những gì một mô hình *đề xuất*
và những gì ứng dụng *được phép* thực thi. Mở rộng Bài học Academy 3
(*Kiến trúc ứng dụng LLM*, `ai-solution-architecture-03`), mà video của
nó rõ ràng được lên kế hoạch và chưa được xác minh — tài liệu này kế
thừa cùng trạng thái nháp, chưa được xác minh.

## 2. Bài toán nghiệp vụ và tiêu chí thành công

Một mô hình trả lời tốt trong kiểm thử riêng lẻ vẫn có thể bị dẫn dắt —
thông qua prompt injection, chỉ dẫn mơ hồ, hoặc tính khó đoán của chính
nó — hướng tới việc đề xuất một hành động (một giao dịch chuyển tiền,
một thay đổi tài khoản) mà nó không bao giờ được thiết kế để có thể thực
sự kích hoạt. **Tiêu chí thành công minh họa** (được nêu để làm cho mục
tiêu cụ thể, không phải một kết quả đo lường): mọi hành động được thực
thi đều truy vết được đến một quyết định phân quyền được đưa ra độc lập
với văn bản riêng của mô hình; không công cụ nào có quyền hạn rộng hơn
hành động cụ thể nó được thiết kế để thực hiện; và một request nằm ngoài
phạm vi được phân quyền của bất kỳ công cụ nào đều bị từ chối bất kể nó
được diễn đạt như thế nào.

## 3. Phạm vi và những gì không thuộc phạm vi

**Trong phạm vi:** lớp ứng dụng xung quanh bất kỳ lệnh gọi LLM đơn lẻ nào
— xử lý đầu vào, điều phối, xác thực đầu ra, ranh giới chính sách/phân
quyền, và xử lý lỗi. **Ngoài phạm vi:** huấn luyện/tinh chỉnh mô hình,
một vendor mô hình cụ thể, và một triển khai đang hoạt động, đã được đưa
vào vận hành. Tài liệu tham chiếu này áp dụng bất kể mô hình nền tảng
nào được sử dụng.

## 4. Yêu cầu chức năng

- Mọi hành động mà phản hồi của một mô hình đề xuất phải đi qua một
  engine chính sách/phân quyền là một thành phần riêng biệt với cả mô
  hình và bất kỳ allowlist hành động tĩnh nào.
- Engine phân quyền phải kiểm tra độc lập, cho mỗi hành động được đề
  xuất: danh tính người dùng, quyền hạn người dùng, phạm vi quyền hạn
  riêng của công cụ cụ thể, các tham số đầu vào, quyền sở hữu tài nguyên
  mục tiêu, chính sách nghiệp vụ, phân loại rủi ro, và liệu phê duyệt
  của con người có cần thiết hay không (§12).
- Mọi công cụ mà hệ thống có thể gọi phải được giới hạn ở năng lực tối
  thiểu nó cần (đặc quyền tối thiểu) — một công cụ dùng để tra cứu chỉ
  đọc không được đồng thời mang năng lực ghi "phòng khi cần."
- Hệ thống phải xử lý, một cách rõ ràng thay vì bằng hành vi mặc định:
  đầu ra có cấu trúc dị dạng, gián đoạn dịch vụ từ nhà cung cấp phía
  trên, giới hạn tần suất, các lỗi lặp lại, và một hàng đợi review của
  con người không khả dụng (§13).

## 5. Yêu cầu phi chức năng (mang tính minh họa)

- **Độ trễ phân quyền** nên đủ thấp để không làm giảm đáng kể trải
  nghiệm người dùng, nhưng không bao giờ bị bỏ qua hoặc rút ngắn để đạt
  một mục tiêu độ trễ — tính đúng đắn của quyết định phân quyền được ưu
  tiên hơn tốc độ.
- **Phạm vi giám sát:** mọi request nên tạo ra telemetry về độ trễ, mức
  sử dụng token, và chi phí (§14) — mang tính minh họa, vì các mục tiêu
  cụ thể phụ thuộc vào quy mô triển khai và giá của nhà cung cấp, cả hai
  đều nằm ngoài phạm vi của tài liệu tham chiếu này.
- Các mục tiêu thông lượng mang tính minh họa cố ý bị bỏ qua — chúng phụ
  thuộc vào nhà cung cấp mô hình cụ thể và chiến lược định tuyến được
  chọn (§11).

## 6. Ranh giới hệ thống và tin cậy

- **Ranh giới hệ thống:** bao phủ đường request từ một người dùng đã xác
  thực qua lệnh gọi mô hình đến một hành động đã được phân quyền, đã
  thực thi (hoặc bị từ chối). Nó không bao phủ thiết kế nội bộ của các
  công cụ/API nghiệp vụ tự thân — chúng được coi là các hệ thống đã được
  quản trị sẵn mà kiến trúc này gọi vào, dưới các kiểm soát truy cập
  riêng của chúng.
- **Ranh giới tin cậy:**
  - Giữa người dùng và ứng dụng — tin cậy request đã xác thực tiêu
    chuẩn, được thiết lập trước bất kỳ lệnh gọi mô hình nào.
  - Giữa đầu ra của mô hình và phần còn lại của hệ thống — **phản hồi
    của mô hình luôn là đầu vào không đáng tin cậy**, bất kể hệ thống
    nào đã tạo ra prompt dẫn đến nó. Nó phải vượt qua xác thực schema,
    xác thực đầu ra, và phân quyền độc lập trước khi bất cứ thứ gì ở
    phía sau coi nó là có thể hành động theo.
  - Giữa engine chính sách/phân quyền và bộ thực thi công cụ — bộ thực
    thi công cụ chỉ hành động dựa trên một quyết định phân quyền nó
    nhận được, và không bao giờ được cho một đường để diễn giải trực
    tiếp đầu ra của mô hình.

## 7. Tổng quan kiến trúc

*(Sơ đồ ASCII dưới đây giữ nguyên bằng tiếng Anh để bảo toàn cấu trúc
đường kẻ/căn chỉnh — xem mục "Luồng dữ liệu" bên dưới để có diễn giải
đầy đủ bằng tiếng Việt.)*

```
Client
  │
  ▼
Auth & Session ──► Input Validation
  │
  ▼
Prompt/Context Construction
  │
  ▼
Model Adapter ──► LLM Provider ──[failures past a defined threshold —
  │                                NOT necessarily the first timeout]──►
  │                                Circuit Breaker ──► Fallback (cooldown
  ▼                                                     response — see
Structured Output + Schema Validation                   note below: this
  │                                                      NEVER bypasses
  ▼                                                      authorization)
Proposes an action? ──No──► Output Validation ──► Response
  │ Yes
  ▼
┌─────────────────────────────────────────────────────────────┐
│ Policy & Authorization Engine (separate component from the    │
│ LLM and from any static allowlist)                            │
│  checks: user identity · user permissions · tool permissions  │
│  (least-privilege) · input parameters · resource ownership ·  │
│  business policy · risk classification · required human       │
│  approval                                                      │
└─────────────────────────────────────────────────────────────┘
  │
  ├── Not authorized ──────────► Output Validation (explains refusal) ──► Response
  │
  ├── Authorized, no human approval required ────────────────────┐
  │                                                                │
  └── Authorized, human approval required:                        │
         │                                                         │
         ▼                                                         │
   Human Review Queue — approval is bound to the EXACT operation,  │
   parameters, resource, and user context proposed, not a generic  │
   yes reusable for a different request                            │
         │                                                         │
    ┌─────┼──────────────┐                                         │
    ▼     ▼               ▼                                        │
 Approved Rejected    Unavailable                                  │
    │      │               │                                       │
    │      ▼               ▼                                       │
    │   Refused       FAIL CLOSED                                  │
    │   response      (no execution —                               │
    │                  never proceeds just                          │
    │                  because no reviewer                          │
    │                  was available)                                │
    └──────────────────────────────────┬────────────────────────────┘
                                        ▼
                    Immediate Revalidation — permissions and relevant
                    business conditions are re-checked right before
                    execution (time may have passed since the original
                    check or approval; stale authorization is refused)
                                        │
                           ┌─────────────┴─────────────┐
                           ▼ still valid                 ▼ no longer valid
                    Tool Executor                  Refused response —
                    (carries an idempotency         re-authorize from the
                    key for safe retry;              top, never silently
                    least-privilege; the              retried against the
                    ONLY path that can reach           original approval
                    a business tool — never
                    directly from model output,
                    and never from a fallback path)
                           │
                           ▼
                    Output Validation (final response validation)
                           │
                           ▼
                        Response

   (Monitoring: latency, token usage, cost, per request and aggregated.
    Offline eval re-runs a fixed test set on every change; online eval
    samples real traffic for drift. The fallback path shown above (during
    a circuit-break) applies to informational/non-actionable responses
    only — it is never a path that executes, or substitutes for,
    authorization or human approval on a consequential action; an action
    requiring approval that can't get a timely decision fails closed,
    the same as "Unavailable" above, rather than falling back to some
    other way of proceeding.)
```

## 8. Trách nhiệm của từng thành phần

- **LLM (lệnh gọi mô hình)** — đề xuất một diễn giải, lời giải thích,
  hoặc hành động ứng viên; không bao giờ tự thực thi bất cứ điều gì và
  không bao giờ được tin cậy như tiếng nói cuối cùng về việc một hành
  động có được phép hay không.
- **Xác thực đầu ra** — kiểm tra cấu trúc (schema), an toàn nội dung, và
  tính nhất quán với những gì thực sự đã được phân quyền, áp dụng cho cả
  các từ chối và các hành động thành công.
- **Engine chính sách và phân quyền** — một thành phần hoàn toàn tách
  biệt với mô hình và với bất kỳ allowlist hành động tĩnh nào; allowlist
  (nếu có) là một đầu vào cho quyết định của engine này, không phải bản
  thân quyết định. Thực hiện mọi kiểm tra được liệt kê trong §4/§12, và
  quyết định liệu phê duyệt của con người có cần thiết hay không.
- **Hàng đợi review của con người** — nơi một hành động được đề xuất cần
  phê duyệt chờ. Sự phê duyệt được cấp ở đây được ràng buộc chính xác
  vào thao tác, tham số, tài nguyên, và ngữ cảnh người dùng đã được đề
  xuất — nó không phải một "có" chung chung có thể được tái sử dụng cho
  một request khác hoặc đã bị sửa đổi. Một hành động cần phê duyệt
  **không bao giờ đến được bộ thực thi công cụ** cho đến khi một sự phê
  duyệt khớp đúng, hợp lệ được ghi lại; nếu hàng đợi không khả dụng,
  hành động fail closed (§13), giống với một sự từ chối rõ ràng về mặt
  những gì xảy ra tiếp theo (nó không thực thi).
- **Bước tái xác thực** — ngay trước khi thực thi, kiểm tra lại quyền
  hạn và các điều kiện nghiệp vụ liên quan một lần nữa, vì thời gian có
  thể đã trôi qua giữa quyết định phân quyền/phê duyệt ban đầu và thời
  điểm thực thi; bất cứ điều gì không còn hợp lệ sẽ bị từ chối thay vì
  được thực thi dựa trên một phân quyền đã lỗi thời.
- **Bộ thực thi công cụ** — thành phần duy nhất có quyền thực sự để gọi
  một công cụ nghiệp vụ; hành động nghiêm ngặt dựa trên quyết định của
  engine phân quyền (và, khi áp dụng, của người review là con người),
  không bao giờ dựa trực tiếp vào đầu ra của mô hình và không bao giờ có
  thể tiếp cận được từ một đường dự phòng; mỗi công cụ nó có thể gọi
  được giới hạn ở đặc quyền tối thiểu, và mỗi lệnh gọi mang theo một
  idempotency key để một lần thử lại an toàn (ví dụ, sau một kết quả
  không chắc chắn) không có nguy cơ thực thi kép.
- **Circuit breaker** — dừng gửi request đến một dependency liên tục
  thất bại trong một khoảng thời gian làm mát; một cơ chế tách biệt với
  fallback.
- **Fallback** — điều ứng dụng đưa cho người dùng thay thế, trong khi
  một dependency bị ngắt mạch hoặc không khả dụng theo cách khác (một
  phản hồi tất định đơn giản hơn, một câu trả lời đã cache, hoặc một
  hàng đợi con người) — một circuit breaker không có một fallback được
  định nghĩa chỉ đơn giản là hỏng nhanh hơn, nó không hỏng tốt hơn.
- **Giám sát và đánh giá** — telemetry về độ trễ/token/chi phí, đánh giá
  hồi quy offline, lấy mẫu drift online.

## 9. Luồng dữ liệu

Xem sơ đồ ở §7. Điểm quyết định xác định kiến trúc này nhiều nhất: một
khi mô hình đề xuất một hành động, quyền điều khiển chuyển sang engine
chính sách/phân quyền — không bao giờ trực tiếp đến bộ thực thi công cụ
— và quyết định của engine đó, không phải cách diễn đạt của mô hình,
quyết định điều gì xảy ra tiếp theo. Với một hành động cần phê duyệt của
con người, quyền điều khiển chuyển lại một lần nữa, đến hàng đợi review
của con người, và bộ thực thi công cụ chỉ có thể tiếp cận được sau khi
một sự phê duyệt hợp lệ, khớp đúng được ghi lại ở đó; ngay trước khi
thực thi, quyền hạn và các điều kiện nghiệp vụ liên quan được tái xác
thực một lần nữa, vì quyết định phân quyền hoặc phê duyệt có thể không
còn phản ánh các điều kiện hiện tại vào thời điểm thực thi thực sự xảy
ra. Một circuit breaker mở ra (sau các lỗi lặp lại, không phải một
timeout đơn lẻ) có thể kích hoạt một phản hồi dự phòng, nhưng chỉ cho
đường mang tính thông tin/không thể hành động — nó không bao giờ là một
cách để một hành động có hệ quả bỏ qua chuỗi phân quyền/phê duyệt; một
hành động vẫn đang chờ phê duyệt khi dependency của nó bị ngắt mạch
fail closed, giống như khi chính hàng đợi review không khả dụng.

## 10. Quyết định thiết kế chính và sự đánh đổi

- **Engine chính sách/phân quyền như một thành phần tách biệt với
  allowlist hành động** — phải thiết kế và duy trì nhiều hơn một kiểm
  tra allowlist đơn thuần, nhưng một allowlist tự nó chỉ trả lời "liệu
  *loại* hành động này có bao giờ được phép không," không phải "liệu nó
  có được phép cho người dùng này, trên tài nguyên này, theo chính sách
  hiện hành, ngay bây giờ hay không" (§12).
- **Circuit breaker và fallback được coi là các khái niệm tách biệt** —
  nhiều phần chuyển động hơn một quy tắc "thử lại khi thất bại" đơn
  thuần, nhưng sẽ gộp hai vấn đề khác nhau (ngừng làm quá tải một
  dependency đang hỏng; vẫn đưa cho người dùng thứ gì đó hữu ích) nếu
  được xây dựng như một cơ chế không phân biệt duy nhất.
- **Giới hạn công cụ theo đặc quyền tối thiểu** — nhiều công cụ hơn cần
  định nghĩa và duy trì (một công cụ tra cứu chỉ đọc và một công cụ có
  năng lực ghi, được giữ tách biệt, ngay cả khi một cái về mặt kỹ thuật
  có thể bao hàm cái kia) để đổi lấy việc giới hạn thiệt hại mà bất kỳ
  lệnh gọi bị xâm phạm hoặc lạm dụng đơn lẻ nào có thể gây ra.
- **Chính sách phân quyền đặc thù theo ứng dụng, không phải một chính
  sách toàn cục dùng chung** — nhiều chính sách hơn cần định nghĩa và
  giữ nhất quán qua các ứng dụng, để đổi lấy việc bề mặt rủi ro của mỗi
  ứng dụng (công cụ nội bộ so với hướng đến khách hàng) có được một
  phạm vi thực sự phù hợp với nó, thay vì một sự thỏa hiệp hoặc quá lỏng
  lẻo hoặc quá hạn chế cho ít nhất một trong hai.
- **Một bước tái xác thực riêng ngay trước khi thực thi, không chỉ một
  kiểm tra phân quyền đơn lẻ sớm hơn trong luồng** — thêm độ trễ và một
  truy vấn thứ hai đối chiếu với quyền hạn/điều kiện nghiệp vụ hiện
  tại, để đổi lấy việc không thực thi dựa trên một phân quyền hợp lệ khi
  được cấp nhưng có thể đã lỗi thời vào thời điểm thực thi thực sự xảy
  ra (đặc biệt liên quan khi phê duyệt của con người đưa vào một khoảng
  chờ thực sự).
- **Khóa idempotency trên mọi lệnh gọi bộ thực thi công cụ** — thêm công
  việc sổ sách (tạo, lan truyền, và kiểm tra một khóa cho mỗi hành động)
  để đổi lấy một cách an toàn để thử lại một hành động có kết quả không
  chắc chắn (§13) mà không có nguy cơ nó được thực hiện hai lần.

## 11. Lựa chọn công nghệ và vì sao

Cố ý không được chỉ định — tài liệu tham chiếu này áp dụng cho bất kỳ
nhà cung cấp LLM nào. Engine chính sách/phân quyền và bộ thực thi công
cụ nên được triển khai trong chính codebase của ứng dụng (không phải
như một tính năng của nhà cung cấp mô hình), để ranh giới phân quyền
vẫn có thể thực thi được bất kể mô hình nào được hoán đổi vào sau này.

## 12. Bảo mật và quyền riêng tư

**Một allowlist hành động là cần thiết nhưng không đủ.** Engine chính
sách/phân quyền phải kiểm tra độc lập, cho mỗi hành động được đề xuất:

- **Danh tính người dùng** — ai thực sự đã được xác thực, không phải ai
  cuộc hội thoại tự xưng là.
- **Quyền hạn người dùng** — người dùng cụ thể này được phép làm gì.
- **Quyền hạn công cụ** — công cụ cụ thể này được giới hạn làm gì (đặc
  quyền tối thiểu, §4).
- **Các tham số đầu vào** — liệu các giá trị cụ thể có nằm trong khoảng
  hợp lệ, đúng định dạng, và nhất quán với request không.
- **Quyền sở hữu tài nguyên mục tiêu** — liệu tài khoản/tài nguyên đang
  được thao tác có thực sự thuộc về người dùng này không.
- **Chính sách nghiệp vụ** — tuân thủ các quy tắc vượt ra ngoài một sự
  cho phép/từ chối đơn giản (giới hạn, thời gian chờ, kiểm soát kép, khi
  áp dụng).
- **Phân loại rủi ro** — theo các hạng mục minh họa của ARC-001, không
  phải mọi hành động đã được phân quyền đều cần cùng mức độ giám sát.
- **Phê duyệt bắt buộc của con người** — liệu hạng mục hành động này có
  cần con người trong vòng lặp trước khi thực thi hay không, độc lập
  với việc nó có được phép về mặt kỹ thuật hay không.

**Đừng chỉ dựa vào phát hiện prompt injection theo từ khóa hoặc che giấu
PII như những đảm bảo bảo mật hoàn chỉnh.** Cả hai đều giảm rủi ro và
đáng để có, nhưng khớp từ khóa trên các cụm từ injection đã biết có thể
bị lách qua bằng cách diễn đạt lại, và các quy tắc che giấu có thể bỏ
sót các định dạng hoặc mã hóa PII mới lạ. Không cái nào thay thế được
phân quyền được thực thi độc lập với đầu ra của mô hình — chúng là các
lớp vệ sinh đầu vào/đầu ra, không phải ranh giới bảo mật thực sự.

**Sử dụng các công cụ đặc quyền tối thiểu.** Một công cụ nên được giới
hạn chính xác ở thao tác nó thực hiện — "tra cứu số dư" và "khởi tạo
chuyển tiền" là các công cụ khác nhau với các yêu cầu phân quyền khác
nhau, không bao giờ là một công cụ đa năng lực duy nhất chỉ được kiểm
soát bởi một cờ "chế độ" nội bộ mà một đường gọi bị nhầm lẫn hoặc bị
thao túng có thể làm sai.

**Sử dụng các chính sách quyền hạn đặc thù theo ứng dụng.** Điều gì là
một hành động chấp nhận được cho một công cụ thẩm định cho vay nội bộ
và điều gì chấp nhận được cho một chatbot hướng đến khách hàng là các
bề mặt rủi ro khác nhau (ARC-001 §15, Bài học Academy 3); một chính sách
toàn cục duy nhất có xu hướng hoặc quá dễ dãi cho bề mặt rủi ro hơn hoặc
quá hạn chế cho bề mặt an toàn hơn.

**Một hành động cần phê duyệt của con người không bao giờ được đến bộ
thực thi công cụ mà không có một sự phê duyệt hợp lệ, khớp đúng.**
"Khớp đúng" nghĩa là được ràng buộc chính xác vào thao tác, tham số, tài
nguyên, và ngữ cảnh người dùng thực sự đã được phê duyệt — một sự phê
duyệt cho "chuyển tối đa $500 đến tài khoản X" không phân quyền cho một
giao dịch chuyển $600, hay đến tài khoản Y, hay được yêu cầu bởi một
phiên khác, ngay cả khi một con người đã phê duyệt thứ gì đó trông
tương tự một cách hời hợt. Coi sự phê duyệt như một "có/không" lỏng lẻo
thay vì một ràng buộc vào các chi tiết cụ thể sẽ cho phép một điều kiện
đua (race condition) hoặc một request theo sau bị thao túng lọt một
hành động chưa được phê duyệt qua dựa trên sự phê duyệt của ai đó khác.

**Tái xác thực ngay trước khi thực thi, không chỉ ở đầu chuỗi phân
quyền.** Quyền hạn và các điều kiện nghiệp vụ liên quan có thể thay đổi
trong khoảng thời gian giữa kiểm tra ban đầu (hoặc một phê duyệt của con
người, có thể bao gồm một khoảng chờ thực sự) và thời điểm thực thi
thực sự. Thực thi dựa trên một quyết định hợp lệ khi được đưa ra nhưng
không còn hợp lệ khi được hành động theo là một khoảng trống thực sự;
bước tái xác thực (§8, §9) tồn tại cụ thể để đóng khoảng trống đó.

**Các đường dự phòng không bao giờ được bỏ qua phân quyền hoặc phê
duyệt của con người.** Một phản hồi dự phòng kiểu circuit-breaker tồn
tại cho khi một dependency đang hỏng — nó là một *phản hồi thay thế*,
không phải một *đường thực thi thay thế*. Một hành động vẫn đang chờ
phân quyền hoặc phê duyệt khi dependency của nó bị ngắt mạch không quay
lại một cách đơn giản hơn nào để vẫn thực hiện hành động; nó fail
closed, chính xác như thể engine phân quyền đã từ chối nó hoặc hàng đợi
review không khả dụng.

## 13. Độ tin cậy và xử lý lỗi

| Lỗi | Cách xử lý |
|---|---|
| Đầu ra có cấu trúc dị dạng (không vượt qua xác thực schema) | Từ chối và thử lại với một prompt sửa lỗi (số lần thử có giới hạn), hoặc dùng phương án dự phòng — không bao giờ để đầu ra chưa được xác thực đi xuống phía sau |
| Gián đoạn dịch vụ từ nhà cung cấp LLM phía trên | Circuit breaker mở ra sau một ngưỡng lỗi đã định nghĩa; fallback phục vụ người dùng trong thời gian làm mát |
| Giới hạn tần suất (từ nhà cung cấp, hoặc giới hạn riêng của hệ thống) | Xếp hàng hoặc giảm tải một cách rõ ràng; không bao giờ âm thầm bỏ một request mà không có phản hồi |
| Các lỗi lặp lại vượt quá những gì thử lại có giới hạn bao phủ | Leo thang vượt quá thử lại đơn giản — ngắt mạch và dùng phương án dự phòng, thay vì thử lại vô thời hạn |
| Hàng đợi review của con người không khả dụng (cho một hành động cần phê duyệt) | **Fail closed** — hành động không tiếp tục chỉ vì không có người review nào khả dụng; đây là cùng nguyên tắc như cách xử lý tình trạng kiểm toán không khả dụng của ARC-001 §13, áp dụng cho chính bước review |
| Tái xác thực ngay trước khi thực thi phát hiện quyền hạn/điều kiện không còn khớp với phân quyền hoặc phê duyệt ban đầu | Bị từ chối — tái phân quyền (và, nếu cần, tái phê duyệt) từ đầu thay vì thực thi dựa trên một phân quyền đã lỗi thời hoặc âm thầm thử lại dựa trên quyết định ban đầu |
| Một dependency bị ngắt mạch trong khi một hành động vẫn đang chờ phân quyền hoặc phê duyệt | Fail closed — phản hồi dự phòng không bao giờ được dùng như một đường thực thi thay thế cho một hành động có hệ quả (§12) |
| Kết quả thực thi công cụ không chắc chắn (ví dụ, phản hồi cho lệnh gọi thực thi bị timeout, không phải chính request) | Không được giả định là thành công hay thất bại; khóa idempotency (§8) cho phép một lần thử lại an toàn hoặc một kiểm tra đối soát phía sau, thay vì đoán hoặc thử lại một cách mù quáng |

## 14. Chiến lược đánh giá

- **Đánh giá offline** — một tập hợp cố định các request kiểm thử với kết
  quả phân quyền đúng đã biết (điều này nên được cho phép, bị từ chối,
  hay cần review), được chạy lại mỗi khi engine phân quyền, allowlist,
  hoặc mô hình/prompt thay đổi.
- **Đánh giá online** — lưu lượng thực được lấy mẫu để giám sát drift: tỷ
  lệ từ chối phân quyền, tỷ lệ thất bại xác thực schema, và tần suất kích
  hoạt circuit breaker đều là các tín hiệu đáng theo dõi theo thời gian,
  không chỉ tại thời điểm ra mắt.
- **Giám sát** — độ trễ, mức sử dụng token, và chi phí mỗi request, được
  tổng hợp theo endpoint/tình huống sử dụng, để một hồi quy ở bất kỳ
  điều nào trong ba điều đó có thể nhìn thấy được trước khi nó trở thành
  một sự cố sản xuất.
- **Không sử dụng độ tự tin do mô hình tự báo cáo như một tín hiệu đánh
  giá hoặc tín hiệu chính xác tại thời điểm chạy.** Độ tự tin được tuyên
  bố của một mô hình là văn bản được sinh ra, không phải một phép đo đã
  được hiệu chỉnh. Việc đánh giá nên dựa vào các tín hiệu có thể quan
  sát được, có thể xác minh được thay vào đó: liệu đầu ra có vượt qua
  xác thực schema không, liệu bằng chứng/trích dẫn cần thiết có hiện
  diện không, và liệu các kiểm tra chính sách có được thông qua không —
  cùng các tín hiệu đặc thù theo tác vụ mà chính kiến trúc tại thời điểm
  chạy dựa vào (§12), không phải một điểm số tự báo cáo.

## 15. Quản trị và các điểm kiểm soát con người trong vòng lặp

Engine chính sách/phân quyền (§8, §12) là cơ chế quản trị chính — nó đảm
bảo rằng việc thực thi bị giới hạn bởi danh tính, quyền hạn, chính sách,
và phân loại rủi ro, độc lập với đầu ra của mô hình, thay vì một "bất cứ
điều gì mô hình đã quyết định" mở ngỏ. Bất cứ điều gì cần phê duyệt của
con người đều được định tuyến đến hàng đợi review của con người chuyên
dụng (§7, §8) theo cấu trúc (§4), và việc định tuyến đó fail closed,
không phải fail open, nếu bản thân hàng đợi review không khả dụng (§13)
— nhất quán với nguyên tắc tính khả dụng của kiểm toán trong ARC-001.

Hai thành phần mang theo đảm bảo con người-trong-vòng-lặp thực sự, và
chúng được giữ tách biệt một cách có chủ đích thay vì được gộp vào chính
engine chính sách. **Hàng đợi review của con người** là nơi một người
đưa ra quyết định phê duyệt; nó ràng buộc quyết định đó vào chính xác
thao tác, tham số, tài nguyên, và ngữ cảnh người dùng được đề xuất (§8,
§12), để một sự phê duyệt đã lỗi thời hoặc không khớp không thể được tái
sử dụng cho một request khác. **Bước tái xác thực** (§7, §8) là một
điểm kiểm soát tự động, riêng biệt ngay trước khi thực thi tái xác nhận
rằng quyền hạn và các điều kiện nghiệp vụ vẫn còn giữ nguyên — nó không
phải một điểm kiểm soát con người thứ hai, nhưng nó tồn tại chính xác vì
một sự phê duyệt của con người và thời điểm thực thi không phải cùng
một khoảnh khắc, và các điều kiện có thể thay đổi ở giữa. Không thành
phần nào thay thế cho thành phần kia: một sự phê duyệt hợp lệ của con
người không bỏ qua tái xác thực, và việc tái xác thực thông qua không
thay thế cho một sự phê duyệt của con người bắt buộc.

## 16. Các hạn chế đã biết

- Tài liệu tham chiếu này không chỉ định biểu diễn quy tắc nội bộ của
  engine phân quyền (một DSL chính sách, một rules engine, logic viết
  tay) — một chi tiết triển khai được để lại cho hệ thống thực tế.
- Giới hạn công cụ theo đặc quyền tối thiểu (§12) giả định các công cụ
  có thể được định nghĩa ở một mức độ chi tiết đủ tốt cho một hệ thống
  nghiệp vụ cho trước; một số hệ thống legacy có thể không phơi bày các
  thao tác chi tiết đến mức đó, điều cần được giải quyết riêng.
- Tài liệu này không giải quyết các cuộc hội thoại nhiều lượt nơi một
  hành động được đề xuất, sửa đổi, và đề xuất lại qua nhiều lượt — một
  khoảng trống đã biết cho một bản sửa đổi trong tương lai.
- Bước tái xác thực (§7, §8, §12) được mô tả về mặt khái niệm; nó không
  chỉ định cách "ngay trước khi thực thi" được thực thi đối chiếu với
  một request thực sự đồng thời cho cùng tài nguyên, hay kho lưu trữ nào
  hậu thuẫn cho việc kiểm tra khóa idempotency ở quy mô lớn — cả hai đều
  là mối quan tâm triển khai cho hệ thống thực tế, không được giải quyết
  ở đây.

## 17. Trạng thái triển khai

**Trạng thái: nháp, chưa review, chưa công khai.** Được sửa đổi trong
Phase 2.1 để tách LLM, xác thực đầu ra, engine chính sách/phân quyền, và
bộ thực thi công cụ thành các thành phần riêng biệt, mở rộng các kiểm
tra phân quyền vượt ra ngoài một allowlist đơn lẻ, thêm các mục yêu cầu/
ranh giới/đánh giá, và thêm mục hạn chế/trạng thái này — sau một đợt
review nội dung bên ngoài có cấu trúc. Được sửa đổi lại trong Phase
2.1.1 để làm cho nhánh phê duyệt của con người rõ ràng trong sơ đồ kiến
trúc (một hành động cần phê duyệt trước đó được mô tả bằng văn xuôi
nhưng không được hiển thị như một đường riêng biệt trước bản sửa đổi
này), ràng buộc phê duyệt vào chính xác thao tác/tham số/tài nguyên/ngữ
cảnh người dùng, thêm một bước tái xác thực ngay lập tức trước khi thực
thi, thêm xử lý khóa idempotency và thử lại an toàn, nêu rõ ràng rằng
các đường dự phòng không thể bỏ qua phân quyền hoặc phê duyệt, và làm rõ
rằng các circuit breaker mở ra sau một ngưỡng lỗi đã định nghĩa, không
nhất thiết là timeout đầu tiên. Không phần nào của kiến trúc này đã được
triển khai; video của Masterclass 003 vẫn chưa được xác minh trong sổ
đăng ký Masterclass.

## 18. Bài học Academy và Masterclass liên quan

- Academy: *Kiến trúc ứng dụng LLM* (`ai-solution-architecture-03`,
  nháp, Masterclass đã lên kế hoạch — video chưa được xác minh).
- Academy: *Kiến thức nền tảng về Kiến trúc giải pháp AI*
  (`ai-solution-architecture-01`, nháp) — mô hình phân lớp tổng quát mà
  tài liệu này mở rộng.
- Masterclass liên quan: chưa có — Masterclass 003 rõ ràng được lên kế
  hoạch, chưa công khai; không có ID video nào được đặt ở bất kỳ đâu
  trong repository này cho nó.

## 19. Câu hỏi mở

Các câu hỏi mở cho Dan review: liệu các quy tắc của engine chính sách/
phân quyền nên được diễn đạt trong một ngôn ngữ chính sách chuyên dụng
(có thể kiểm toán và kiểm thử độc lập với mã nguồn ứng dụng) hay như
chính mã nguồn ứng dụng — và liệu lựa chọn đó có thay đổi cho một bề mặt
hướng đến khách hàng so với một công cụ nội bộ không? Đường leo thang
đúng là gì khi chính hàng đợi review của con người bị tồn đọng — "fail
closed và yêu cầu người dùng thử lại sau" có chấp nhận được không, hay
một ứng dụng tài chính cần một sự đảm bảo mạnh hơn ở đây? Khoảng thời
gian "ngay trước khi thực thi" được phép kéo dài bao lâu cho bước tái
xác thực (§7, §12) trước khi một hệ thống được kỳ vọng chạy lại phân
quyền từ đầu thay vì coi sự phê duyệt ban đầu vẫn còn hiện hành — và liệu
khoảng thời gian đó nên cố định hay phụ thuộc vào rủi ro?

## Tài liệu tham khảo

- Fowler, M. *CircuitBreaker.*
  [martinfowler.com/bliki/CircuitBreaker.html](https://martinfowler.com/bliki/CircuitBreaker.html) —
  trích dẫn Nygard, M. *Release It!* (Pragmatic Bookshelf) cho mẫu
  circuit-breaker và sự phân biệt giữa một phản hồi dự phòng và một
  đường thực thi thay thế, làm cơ sở cho điều kiện kích hoạt dựa trên
  ngưỡng của tài liệu này và các giới hạn về những gì một fallback có
  thể làm (§7, §12).
- National Institute of Standards and Technology. *Artificial Intelligence
  Risk Management Framework (AI RMF 1.0),* NIST.AI.100-1, January 2023.
  [nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework) —
  cách đặt vấn đề tổng quát cho các cân nhắc về quản trị, trách nhiệm
  giải trình, và giám sát của con người được tham chiếu xuyên suốt tài
  liệu này (§12, §15).
- OWASP GenAI Security Project — *OWASP Top 10 for LLM Applications*.
  [owasp.org/www-project-top-10-for-large-language-model-applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
  — tài liệu tham khảo tổng quát cho các rủi ro bảo mật ứng dụng LLM
  liên quan đến các ranh giới phân quyền, sử dụng công cụ, và xác thực
  đầu ra mà tài liệu này mô tả (§8, §12, §13). Được trích dẫn theo tên
  dự án thay vì một rủi ro có số thứ tự cụ thể, vì thứ hạng đã thay đổi
  giữa các phiên bản.
