---
title: "Kiến thức nền tảng về Kiến trúc giải pháp AI"
summary: "Vì sao một mô hình không phải là một giải pháp — các lớp và các mối quan tâm xuyên suốt (bảo mật, quản trị, khả năng quan sát) biến một mô hình có năng lực thành thứ một ngân hàng thực sự có thể vận hành, và việc review của con người nằm ở đâu như một quyết định dựa trên rủi ro, không phải một quy tắc áp dụng cho tất cả."
learningObjectives:
  - "Giải thích sự khác biệt giữa một mô hình AI và một giải pháp AI hoàn chỉnh, và gọi tên các khối xây dựng (building blocks) lấp đầy khoảng cách đó"
  - "Mô tả vì sao bảo mật, quản trị và khả năng quan sát là các mối quan tâm xuyên suốt (cross-cutting) chứ không phải một lớp riêng lẻ trong stack"
  - "Giải thích cách phân loại rủi ro (risk classification) — chứ không phải một quy tắc áp dụng cho tất cả — quyết định liệu một đầu ra AI cụ thể có cần con người review trước khi đi đến quyết định hay không"
---

*Mọi tổ chức, sản phẩm và số liệu trong bài học này — bao gồm Meridian
Bank và Meridian Planning Assistant — đều là hư cấu, chỉ nhằm mục đích
minh họa. Mọi con số được đưa ra (thời gian tiết kiệm, mức độ áp dụng,
v.v.) đều mang tính minh họa rõ ràng, không phải kết quả đo lường thực tế.*

## Bài toán nghiệp vụ

Một mô hình có năng lực rất dễ khiến người ta hào hứng nhưng lại khó để
đưa vào sản xuất thực tế. Một đội ngũ xây dựng bản demo trả lời câu hỏi
tốt, trình bày cho các bên liên quan, rồi dừng lại — không phải vì mô
hình kém đi, mà vì không ai thiết kế hệ thống *xung quanh* mô hình: ai
được phép xem đầu ra của nó, điều gì xảy ra khi nó sai, một kiểm toán
viên sẽ tái dựng những gì nó đã làm sáu tháng sau như thế nào, và ai chịu
trách nhiệm nếu nó gây hại. Không điều nào trong số đó là vấn đề của mô
hình. Đó là vấn đề kiến trúc.

Mục tiêu có thể đo lường được của bài học này rất hẹp và trung thực: đến
cuối bài, bạn nên có khả năng nhìn vào bất kỳ đề xuất "chúng ta thêm AI
vào X" nào và chỉ ra cụ thể những phần kiến trúc nào còn thiếu trước khi
nó có thể chạy trong một môi trường được quản lý chặt chẽ (regulated) —
không phải bằng một câu mơ hồ "cần kiểm thử thêm", mà bằng những khoảng
trống cụ thể (không có cổng review của con người, không có dấu vết kiểm
toán, không có phương án dự phòng khi timeout, không có sự tách biệt
giữa những gì mô hình *nói* và những gì hệ thống *được phép làm*). Đó là
một kỹ năng hữu ích hơn so với việc chỉ mô tả được bản thân mô hình.

## Giải thích kiểu Feynman

Hãy hình dung một hệ thống AI trong sản xuất giống như một gian bếp nhà
hàng, chứ không phải một đầu bếp đơn lẻ. Một đầu bếp nấu ăn xuất sắc (mô
hình) vẫn cần ai đó ghi order chính xác (lớp ứng dụng), một kho nguyên
liệu được chuẩn bị đúng thứ cần thiết (lớp dữ liệu), một trình tự giữa
các trạm để món ăn di chuyển đúng thứ tự (điều phối — orchestration), và
một quản lý nếm món trước khi đưa ra và theo dõi các phàn nàn (khả năng
quan sát và review của con người). Một đầu bếp xuất sắc làm việc một
mình trong một gian bếp không có hệ thống xung quanh vẫn tạo ra một nhà
hàng thiếu nhất quán và không an toàn. Đầu bếp là cần thiết. Đầu bếp
không phải là nhà hàng.

## Khái niệm cốt lõi: một mô hình không phải là một giải pháp

Một **mô hình AI** là một hàm số: đầu vào đi vào, đầu ra đi ra. Một
**giải pháp AI** là mọi thứ một doanh nghiệp cần bao bọc quanh hàm số đó
trước khi đầu ra của nó có thể được tin tưởng, được hành động theo, hoặc
được hiển thị cho khách hàng. Sáu khối xây dựng thường tạo nên lớp bao
bọc đó:

1. **Giao diện ứng dụng (application interfaces)** — cách một con người
   hoặc một hệ thống khác thực sự tương tác với giải pháp (giao diện
   chat, dashboard nội bộ, một API endpoint).
2. **Điều phối (orchestration)** — logic quyết định hỏi mô hình điều gì,
   theo thứ tự nào, và làm gì với câu trả lời.
3. **Mô hình AI** — lệnh gọi mô hình tự thân (được host, tự quản lý, hay
   một API bên thứ ba), cộng với những gì bao quanh một lệnh gọi đơn lẻ:
   retry, timeout, ghim phiên bản (version pinning).
4. **Tri thức (knowledge)** — thông tin mà hệ thống suy luận trên đó: một
   chỉ mục tài liệu, một feature store, hoặc một cơ sở dữ liệu sẵn có mà
   hệ thống đọc từ đó.
5. **Công cụ và API nghiệp vụ** — các hệ thống sẵn có mà giải pháp thực
   sự *thực hiện* hành động thông qua đó (một API ngân hàng lõi, một
   CRM, một engine tính toán) — không bao giờ để chính mô hình hành động
   trực tiếp lên một hệ thống sản xuất.
6. **Các mối quan tâm xuyên suốt (cross-cutting concerns)** — bảo mật,
   quản trị và khả năng quan sát. Đây không phải là khối thứ 7 nằm trên
   cùng của sơ đồ; chúng áp dụng *bên trong* từng khối trong năm khối ở
   trên. Kiểm soát truy cập giới hạn ai có thể truy vấn lớp tri thức.
   Quản trị quyết định đầu ra nào cần con người. Khả năng quan sát đo
   lường mọi lớp, không chỉ riêng lệnh gọi mô hình.

Một hệ thống sản xuất thường dễ suy luận hơn khi nhóm sáu khối đó thành
năm **lớp** phối hợp với nhau — dữ liệu, suy luận (inference), điều
phối, ứng dụng và khả năng quan sát — mỗi lớp có một nhiệm vụ riêng biệt.
Đó là một cách phân rã hữu ích, **không phải một kiến trúc bắt buộc phổ
quát mà mọi hệ thống AI phải triển khai giống hệt nhau**: một công cụ nội
bộ đơn giản có thể gộp điều phối vào lớp ứng dụng, một hệ thống không có
bước truy xuất (retrieval) thì không có lớp dữ liệu thực sự nào đáng kể
— và điều đáng nói thẳng, vì đây là một cách hiểu sai phổ biến về các sơ
đồ dạng này — **không phải hệ thống AI nào cũng cần một kho truy xuất
chuyên dụng** (một vector database hay chỉ mục tài liệu). Một hệ thống
chỉ suy luận trên các con số đã có sẵn trong bản ghi giao dịch, ví dụ,
có thể không có thành phần truy xuất nào cả. Hãy dùng những lớp thực sự
xứng đáng cho hệ thống bạn đang thực sự xây dựng, và bỏ qua những lớp
không cần thiết.

## Kiến trúc kỹ thuật

1. **Lớp dữ liệu / tri thức** — nơi thông tin mà hệ thống suy luận trên
   đó thực sự nằm: một feature store, một chỉ mục tài liệu, một vector
   store, hoặc đơn giản là một cơ sở dữ liệu sẵn có mà hệ thống đọc từ
   đó. Nhiệm vụ của lớp này là độ mới và độ chính xác, không phải trí
   thông minh.
2. **Lớp suy luận / mô hình AI** — bản thân mô hình và những gì bao quanh
   một lệnh gọi đơn lẻ tới nó: retry, timeout, ghim phiên bản mô hình.
3. **Lớp điều phối** — logic quyết định *hỏi gì* mô hình, *theo thứ tự
   nào*, và *làm gì với câu trả lời*: lắp ráp prompt, các chuỗi nhiều
   bước, định tuyến giữa một mô hình rẻ và một mô hình đắt tùy theo độ
   phức tạp của truy vấn.
4. **Lớp ứng dụng** — bề mặt sản phẩm thực tế (một API endpoint, một
   giao diện chat, một công cụ nội bộ) cộng với logic nghiệp vụ quyết
   định hệ thống được và không được phép tự làm gì, và các tích hợp vào
   công cụ/API nghiệp vụ thực thi hành động thật.
5. **Lớp khả năng quan sát** — ghi log, đánh giá (evaluation) và giám
   sát: cách duy nhất để ai đó phát hiện hệ thống bắt đầu hành xử khác đi
   sau một thay đổi mô hình hoặc prompt.

Bảo mật và quản trị không phải là lớp thứ sáu được thêm vào bên trên —
chúng được thực thi *bên trong* từng lớp trong năm lớp trên: kiểm soát
truy cập ở lớp dữ liệu, theo dõi phiên bản mô hình ở lớp suy luận, kiểm
tra đầu vào/đầu ra ở lớp điều phối và ứng dụng, và ghi log kiểm toán như
một phần thực sự của những gì khả năng quan sát ghi lại.

## Phân rã thành phần

- **API gateway** — xác thực (authentication), phân quyền
  (authorization), giới hạn tần suất (rate limiting); điểm vào mà mọi
  request đều phải đi qua.
- **Orchestrator** — lắp ráp ngữ cảnh, gọi mô hình, diễn giải kết quả,
  quyết định bước tiếp theo.
- **Model adapter** — lớp mỏng, có thể hoán đổi, gọi một nhà cung cấp mô
  hình cụ thể, để orchestrator không bao giờ phụ thuộc trực tiếp vào
  hình dạng API của một vendor nào.
- **Knowledge store** — bất kể lớp dữ liệu thực sự là gì đối với hệ
  thống này (chỉ mục tài liệu, feature store, cơ sở dữ liệu).
- **Business tool connectors** — các tích hợp cho phép giải pháp đọc từ
  hoặc hành động lên các hệ thống thật, mỗi tích hợp được giới hạn ở mức
  tối thiểu cần thiết.
- **Hàng đợi review của con người (human review queue)** — nơi các đầu
  ra cần phê duyệt dừng lại trước khi có hiệu lực.
- **Pipeline kiểm toán/khả năng quan sát** — ghi lại những gì đã xảy ra ở
  từng giai đoạn, tách biệt với log debug ứng dụng thông thường (xem
  ARC-001 §12 để biết lý do đây là hai thứ khác nhau).

## Luồng xử lý

Request đến lớp ứng dụng → điều phối lắp ráp ngữ cảnh từ lớp tri thức
(một tra cứu chỉ-đọc, không phải một hành động nghiệp vụ) → mô hình được
gọi thông qua model adapter → orchestrator diễn giải phản hồi như một
**đề xuất của mô hình (model proposal)**, thuộc một trong hai loại. Một
đề xuất **mang tính thông tin hoặc chỉ-đọc** (một lời giải thích, một bản
tóm tắt dữ liệu đã hiển thị sẵn) vẫn đi qua kiểm tra đầu ra — các kiểm
tra schema/nội dung áp dụng bất kể hạng mục rủi ro — trước khi trả về
như phản hồi. Một đề xuất cho một **hành động có hệ quả** (bất cứ điều gì
vượt ra ngoài việc đọc dữ liệu mà người dùng đã được phép xem — một giao
dịch chuyển tiền, một thay đổi tài khoản) không bao giờ đến thẳng một
công cụ nghiệp vụ: nó đi qua kiểm tra chính sách và phân quyền, rồi phân
loại rủi ro, rồi — nếu phân loại yêu cầu — một bước phê duyệt của con
người. Chỉ một đề xuất đã được phân quyền, và (nếu cần) đã được phê
duyệt mới đến **ghi nhận ý định kiểm toán (audit intent recording)** —
hành động được đề xuất cùng quyết định phân quyền/phê duyệt của nó được
ghi lại bền vững vào kho kiểm toán — và chỉ sau khi việc ghi đó thành
công, nó mới đến bước thực thi công cụ; kết quả thực tế của việc thực thi
(thành công, thất bại, hay không chắc chắn) sau đó được ghi lại như một
sự kiện kiểm toán riêng biệt, sau đó, chứ không phải chỉnh sửa lên sự
kiện đầu tiên. Dù theo hướng nào, review và phân quyền đều không thể bị
bỏ qua: xem "Bảo mật và Quản trị" bên dưới để biết toàn bộ chuỗi rẽ
nhánh, và ARC-001 §13 để biết phiên bản chính thức (bao gồm đối soát và
idempotency).

## Sơ đồ kiến trúc

*(Sơ đồ ASCII dưới đây giữ nguyên bằng tiếng Anh để bảo toàn cấu trúc
đường kẻ/căn chỉnh — xem phần "Luồng xử lý" và "Bảo mật và Quản trị" ở
trên/dưới để có phần diễn giải đầy đủ bằng tiếng Việt của từng bước
trong sơ đồ.)*

```
Client → API Gateway (auth) → Orchestration Layer ──► Knowledge / Data
                                     │                   Layer (read-only
                                     ▼                    lookup — this is
                               AI Model Layer               retrieval, NOT
                                     │                       a business
                                     ▼                        action)
                              Model Proposal
                                     │
                 ┌───────────────────┴────────────────────────┐
                 ▼                                              ▼
       Informational / read-only                    Proposes a consequential
       (e.g. an explanation)                         action (transfer, account
                 │                                   change — NOT executed yet)
                 ▼                                              │
       Output Validation (schema/content                        ▼
       checks — applies here too, not                Policy and Authorization
       only to consequential actions)                  Checks (identity, permissions,
                 │                                    resource ownership, policy —
                 ▼                                    independent of the model)
       Response to Client                                        │
                                                                   ▼
                                                           Risk Classification
                                                                   │
                                                                   ▼
                                                       Requires human approval?
                                                        │                    │
                                                       No                   Yes
                                                        │                    ▼
                                                        │          Human Review Queue
                                                        │             │    │     │
                                                        │        Approved │  Unavailable
                                                        │             │ Rejected  │
                                                        │             │   │       ▼
                                                        │             │   ▼   FAIL CLOSED
                                                        │             │  Refused   (no
                                                        │             │  response  execution)
                                                        ▼             ▼
                                                  Audit Intent Recorded (proposed
                                                  action + authorization/approval
                                                  decision written durably — the
                                                  ONLY gate into execution; see
                                                  ARC-001 §13)
                                                        │
                                                        ▼
                                              Tool Execution (business tools &
                                              APIs — carries an idempotency key
                                              for safe retry; the ONLY path
                                              that can reach them; never
                                              invoked directly from the
                                              model's output)
                                                        │
                                                        ▼
                                              Execution Outcome Recorded (a
                                              separate, appended audit event —
                                              succeeded / failed / uncertain;
                                              an uncertain outcome enters
                                              reconciliation rather than being
                                              guessed at — see ARC-001 §13)
                                                        │
                                                        ▼
                                              Response to Client

   (Cross-cutting: security, governance, observability apply inside
    every step above — not a separate box bolted on top.)
```

## Tình huống ứng dụng Ngân hàng / FinTech

**Ví dụ hư cấu — Meridian Planning Assistant.** Meridian Bank (một tổ
chức hư cấu chỉ dùng để minh họa) cung cấp cho các cố vấn tài chính một
trợ lý nội bộ: một cố vấn hỏi "khoản đóng góp bổ sung 2% mỗi tháng sẽ
ảnh hưởng thế nào đến lộ trình nghỉ hưu của khách hàng này?" và nhận lại
một lời giải thích rõ ràng.

Kiến trúc này chủ động tách biệt hai thứ rất dễ bị nhầm lẫn: **phép tính
và lời giải thích.**

- Một **engine tính toán tất định (deterministic)** — mã nguồn thông
  thường, đã được kiểm thử, không phải một mô hình — tính ra các con số
  lộ trình nghỉ hưu thực tế từ dữ liệu tài khoản thật của khách hàng
  (thông qua một business-tool connector vào các hệ thống sẵn có của
  Meridian). Mã này được unit-test và cho ra cùng một kết quả mỗi lần
  với cùng đầu vào.
- **Lớp mô hình AI** được cung cấp đầu ra của engine tính toán và chỉ
  được yêu cầu giải thích nó bằng ngôn ngữ dễ hiểu để cố vấn truyền đạt
  lại cho khách hàng — không bao giờ tự tính các con số.

Đây không phải là một lựa chọn mang tính phong cách. Một mô hình ngôn ngữ
có thể là một người giải thích trôi chảy và đồng thời vẫn là một bộ máy
tính toán không đáng tin cậy về mặt thống kê; đưa phép toán tài chính qua
một mô hình mời gọi đúng loại lỗi khó phát hiện nhất vì câu trả lời sai
vẫn *nghe* có vẻ tự tin. Tiêu chí thành công mang tính minh họa cho một
hệ thống được thiết kế theo cách này: mọi con số hiển thị cho khách hàng
đều truy vết được về engine tất định (không phải mô hình), và mọi câu do
AI tạo ra là lời giải thích cho một kết quả đã được tính toán sẵn, không
bao giờ là nguồn gốc của kết quả đó. (Đây là các mục tiêu kiến trúc nêu
ra để minh họa — không phải kết quả đo lường từ một hệ thống đã triển
khai thực tế.)

## Quyết định thiết kế và sự đánh đổi

- **Các mối quan tâm xuyên suốt thay vì một "hộp khả năng quan sát" duy
  nhất** — khó vẽ thành một lớp gọn gàng duy nhất hơn, nhưng tránh được
  sai lầm phổ biến là coi bảo mật/quản trị như thứ được gắn thêm sau khi
  kiến trúc "thật sự" đã xong.
- **Engine tất định cho con số, mô hình cho lời giải thích** — tốn công
  sức kỹ thuật để xây dựng và duy trì một dịch vụ tính toán thực sự thay
  vì chỉ prompt một mô hình "làm phép tính giúp", nhưng loại bỏ cả một
  lớp lỗi số học âm thầm khỏi hệ thống.
- **Review phân loại theo rủi ro thay vì một quy tắc human-in-the-loop
  duy nhất áp dụng cho mọi thứ** — thêm một bước phân loại, nhưng tránh
  được thất bại ngược lại là một hàng đợi review rộng đến mức người review
  chỉ ký duyệt qua loa các đầu ra thông tin thường nhật mà không thực sự
  kiểm tra.

## Bảo mật và Quản trị

Một cổng human-in-the-loop (HITL) là một điểm rẽ nhánh cụ thể trong luồng
điều khiển của lớp ứng dụng: một đầu ra đi thẳng ra ngoài, hay vào hàng
đợi review trước? **Điều này không tự động áp dụng cho mọi phản hồi mang
tính thông tin.** Việc review có bắt buộc hay không phụ thuộc vào tình
huống sử dụng, mức độ rủi ro của nó, và bất kỳ nghĩa vụ pháp lý hoặc quy
định nào áp dụng — không phải một quy tắc chung "AI đã chạm vào đây nên
con người phải kiểm tra", vì điều đó sẽ khiến việc review trở nên thường
nhật đến mức không còn bắt được gì nữa.

Với bất cứ điều gì vượt ra ngoài một phản hồi chỉ-đọc, mang tính thông
tin, luồng điều khiển là một chuỗi cụ thể, không phải một phép kiểm tra
có/không đơn lẻ: **Đề xuất của mô hình → Kiểm tra chính sách và phân
quyền → Phân loại rủi ro → Phê duyệt bắt buộc của con người → Ghi nhận ý
định kiểm toán → Thực thi công cụ → Ghi nhận kết quả thực thi.** Mỗi giai
đoạn có thể kết thúc chuỗi sớm — một đề xuất không được phân quyền bị từ
chối trước khi phân loại rủi ro kịp chạy; một hành động có hệ quả bị từ
chối hoặc chưa được phê duyệt sẽ không bao giờ đến bước thực thi công cụ;
và nếu bản thân hàng đợi review của con người không khả dụng, hệ thống sẽ
fail closed (không thực thi), thay vì coi "không có người review" tương
đương với "đã được phê duyệt." Không có đường nào từ "đã đề xuất" đến "đã
thực thi" mà bỏ qua phân quyền hoặc, khi cần, phê duyệt của con người —
ghi nhận ý định kiểm toán nằm giữa phê duyệt và thực thi chính là để đảm
bảo những gì đã được phân quyền được ghi lại bền vững trước khi bất cứ
điều gì xảy ra, không chỉ sau đó. Xem Sơ đồ kiến trúc ở trên để biết toàn
bộ các nhánh rẽ, bao gồm các đường dự phòng này.

Việc ghi nhận rằng một hành động đã được phân quyền và ghi nhận những gì
thực sự xảy ra khi nó chạy được giữ như hai sự kiện tách biệt, không phải
một bản ghi được chỉnh sửa tại chỗ (ARC-001 §13) — điều đầu tiên giúp câu
hỏi "điều gì đã được phê duyệt" luôn có thể trả lời được ngay cả khi việc
thực thi không bao giờ hoàn tất; điều thứ hai ghi lại kết quả thực tế, bao
gồm cả "không chắc chắn" như một trạng thái riêng của nó (ví dụ một lệnh
gọi thực thi bị timeout) thay vì bị đoán và ép thành thành công/thất bại.
Một kết quả không chắc chắn sau đó được giải quyết bởi một quy trình đối
soát, không phải bằng cách giả định tình huống tốt nhất. Các lệnh gọi
thực thi cũng mang theo một idempotency key, để việc giải quyết một kết
quả không chắc chắn bằng cách thử lại không thể tự nó khiến cùng một hành
động chạy hai lần.

Một cách tư duy hữu ích, mang tính minh họa chứ không phải một chuẩn cố
định:

| Hạng mục minh họa | Ví dụ | Nhu cầu review điển hình |
|---|---|---|
| Thông tin (Informational) | Giải thích một khoản phí đã hiển thị sẵn trên sao kê | Thường là không cần — hệ quả thấp, người đọc dễ dàng tự kiểm chứng |
| Hỗ trợ (Assistive) | Soạn một bản tóm tắt mà con người sẽ đọc và tự hành động theo | Tùy ngữ cảnh — việc con người đọc nó *chính là* một hình thức review |
| Có hệ quả (Consequential) | Bất cứ điều gì đi thẳng vào một phê duyệt, giao dịch chuyển tiền, hoặc thay đổi tài khoản | Review (hoặc một kiểm soát tương đương) nhìn chung là cần thiết |

Các hạng mục, ngưỡng và nghĩa vụ thực tế cho một hệ thống thật phụ thuộc
vào khung quản lý rủi ro riêng của tổ chức và quy định áp dụng — bảng
này minh họa *hình dạng* của lập luận, không phải một bộ quy tắc để áp
dụng y nguyên. Điều quan trọng về mặt kiến trúc là quyết định được đưa ra
một cách có chủ đích, trong mã nguồn, chứ không bị bỏ ngỏ như một giả
định không được nói ra.

## Ví dụ thực hành / Bài tập

Lấy sơ đồ Meridian Planning Assistant ở trên. Hãy phác thảo nơi bạn sẽ
thêm một **cache phản hồi (response cache)** cho các truy vấn lặp lại,
giống hệt nhau. Sau đó phân loại ba đầu ra sau vào bảng rủi ro minh họa ở
trên, và giải thích mỗi cách phân loại trong một câu: (1) "Đây là IRA
Roth là gì"; (2) "Dựa trên mức đóng góp hiện tại của bạn, số dư dự kiến ở
tuổi 65 là $X"; (3) "Tôi đã cập nhật tỷ lệ đóng góp của bạn thành 8%."
Không có một đáp án đúng duy nhất cho mọi tổ chức — điều quan trọng là
luyện tập cách lập luận, không phải ghi nhớ một ánh xạ cố định.

## Câu hỏi kiểm tra

**1. Vì sao "con người review đầu ra của AI" nên được thể hiện như một
quyết định luồng điều khiển ở cấp kiến trúc tốt hơn là một chỉ dẫn bên
trong prompt của mô hình?**

*Đáp án:* Một chỉ dẫn trong prompt là một ảnh hưởng mạnh lên một mô hình
có tính xác suất, không phải một sự đảm bảo — mô hình có thể sai, không
nhất quán, hoặc (trong trường hợp bị tấn công) bị thao túng để bỏ qua
chỉ dẫn đó. Một quyết định luồng điều khiển được thực thi trong mã nguồn
thông thường — luồng của phản hồi này có bao gồm bước review hay không —
không phụ thuộc vào việc mô hình có hành xử đúng như được yêu cầu hay
không; nó đúng bất kể mô hình xuất ra gì.

**2. Nêu một lý do cụ thể vì sao một hệ thống nên tách biệt một engine
tính toán tất định khỏi mô hình giải thích kết quả của nó, thay vì yêu
cầu mô hình tự tính các con số trực tiếp.**

*Đáp án:* Đầu ra số học của một mô hình không được đảm bảo là chính xác
hoặc có thể tái lập, và một con số sai từ mô hình có thể nghe tự tin y
hệt một con số đúng — khiến lỗi khó phát hiện hơn một chiếc máy tính rõ
ràng bị hỏng. Một engine tất định có thể kiểm thử được (cùng đầu vào,
cùng đầu ra, có thể xác minh với các trường hợp đã biết) theo cách mà
phép tính của một mô hình thì không.

## Những điểm chính cần ghi nhớ

- Một mô hình AI là một hàm số; một giải pháp AI là các giao diện ứng
  dụng, điều phối, mô hình, tri thức, công cụ/API nghiệp vụ, và các mối
  quan tâm xuyên suốt về bảo mật/quản trị/khả năng quan sát được xây
  dựng xung quanh nó.
- Cách phân rã năm lớp (dữ liệu, suy luận, điều phối, ứng dụng, khả năng
  quan sát) là một cách hữu ích để tổ chức các phần đó — không phải một
  mẫu bắt buộc mà mọi hệ thống phải tuân theo chính xác.
- Yêu cầu review của con người xuất phát từ phân loại rủi ro, không phải
  một quy tắc áp dụng cho tất cả — và một engine tính toán tất định,
  không phải bản thân mô hình, nên là nơi chịu trách nhiệm cho bất cứ
  điều gì cần chính xác về mặt số học.

## Tài liệu tham khảo

- Lewis, P. et al. (2020). *Retrieval-Augmented Generation for
  Knowledge-Intensive NLP Tasks.* NeurIPS 2020. [arXiv:2005.11401](https://arxiv.org/abs/2005.11401)
  — bối cảnh nền cho lớp tri thức/truy xuất được nhắc đến ở đây và được
  trình bày đầy đủ trong Bài 2.
- NIST (2023). *AI Risk Management Framework (AI RMF 1.0)*, NIST AI
  100-1. [nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework)
  — một khung chung để suy luận về các hạng mục rủi ro AI và quản trị;
  được tham chiếu cho cách đặt vấn đề phân loại rủi ro ở trên, không phải
  một tuyên bố tuân thủ nó.
- OWASP GenAI Security Project — *OWASP Top 10 for LLM Applications*.
  [owasp.org/www-project-top-10-for-large-language-model-applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
  — bối cảnh nền chung về các mối quan tâm bảo mật ứng dụng LLM, được mở
  rộng trong Bài 3.

## Nội dung liên quan

- Bài 2 — *Kiến trúc RAG* (`ai-solution-architecture-02`): mở rộng lớp
  tri thức/dữ liệu đã giới thiệu ở đây.
- Bài 3 — *Kiến trúc ứng dụng LLM* (`ai-solution-architecture-03`): mở
  rộng các guardrail, phân quyền và xử lý lỗi của lớp ứng dụng đã giới
  thiệu ở đây.
- Kiến trúc tham chiếu ARC-001 *Kiến trúc giải pháp AI tài chính*
  (`src/content/architecture/`, bản nháp, chưa công khai): phiên bản
  chính thức của mẫu kiến trúc trong bài học này.

## Năng lực liên quan

Trí tuệ nhân tạo · Kiến trúc hệ thống & giải pháp
