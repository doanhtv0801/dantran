---
title: "Kiến trúc ứng dụng LLM"
summary: "Mọi thứ một lệnh gọi mô hình thô cần có xung quanh nó để trở thành một sản phẩm thực sự — từ kiểm tra đầu vào, qua phân quyền hành động, đến giám sát và đánh giá — và ranh giới cứng giữa những gì một mô hình đề xuất và những gì hệ thống được phép thực thi."
learningObjectives:
  - "Nêu tên các thành phần nằm giữa một yêu cầu của người dùng và một lệnh gọi mô hình, và giữa phản hồi của mô hình và một hành động được thực thi, trong một ứng dụng LLM sản xuất"
  - "Giải thích vì sao chỉ riêng một allowlist (danh sách hành động cho phép) là không đủ để phân quyền, và ứng dụng cần kiểm tra độc lập thêm những gì"
  - "Giải thích vì sao mức độ tự tin do mô hình tự báo cáo không phải là một tín hiệu đáng tin cậy về sự chính xác, và nêu tên các tín hiệu đặc thù theo tác vụ nên dùng thay thế"
---

*Mọi tổ chức, sản phẩm và số liệu trong bài học này — bao gồm Meridian
Bank và Meridian AI Personal Financial Planner — đều là hư cấu, chỉ
nhằm mục đích minh họa.*

## Bài toán nghiệp vụ

Một mô hình trả lời tốt trong kiểm thử riêng lẻ vẫn có thể hỏng nặng
khi đã triển khai: nó có thể bị thuyết phục để khẳng định một thẩm
quyền nó không có, nó có thể tạo ra một câu trả lời nghe hợp lý nhưng
không có cơ sở, và — rủi ro đặc thù của ngành dịch vụ tài chính — nó có
thể bị dẫn dắt để đề xuất một hành động (một giao dịch chuyển tiền, một
thay đổi tài khoản) mà hệ thống không bao giờ nên thực sự thực thi chỉ
dựa trên lời nói của nó. Mục tiêu nghiệp vụ ở đây là một ranh giới cứng,
được thực thi bằng mã nguồn: mô hình có thể *đề xuất*; chỉ ứng dụng,
một cách độc lập, mới quyết định điều gì *được phép*. Thiết lập đúng
ranh giới này là thứ phân biệt một bản demo chatbot với một thứ có thể
đứng trước các hành động tài khoản thật.

## Giải thích kiểu Feynman

Hãy hình dung một ứng dụng LLM không giống một nhân viên tài năng đơn lẻ
mà giống một **trung tâm điều phối dịch vụ** — một người điều phối tiếp
nhận các yêu cầu đến, quyết định ai nên xử lý từng yêu cầu, và chuyển
tiếp chỉ dẫn qua lại, nhưng không bao giờ tự mình bước vào kho và di
chuyển hàng hóa. Người điều phối (mô hình) nhanh nhẹn, linh hoạt, và
giỏi hiểu điều đang được yêu cầu. Nhưng không có gì thực sự xảy ra trong
thế giới thật cho đến khi một đội ngũ riêng biệt — với các quy tắc,
thông tin xác thực và quy trình phê duyệt của riêng họ — thực sự thực
hiện nó. Nếu một người gọi đến cố thuyết phục người điều phối phê duyệt
điều gì đó nằm ngoài quy trình, người điều phối không phải là người có
thể thực sự để điều đó xảy ra: đội thực thi vẫn kiểm tra giấy tờ của
riêng họ bất kể người điều phối đã chuyển tiếp gì. Một ứng dụng LLM hoạt
động theo cùng cách: mô hình đề xuất, diễn giải, và giải thích; một phần
hoàn toàn riêng biệt của hệ thống — không thể bị thuyết phục, không
phải một quá trình xác suất — quyết định điều gì thực sự được phép xảy
ra.

## Khái niệm cốt lõi: đề xuất và phân quyền

Nguyên tắc xuyên suốt cả bài học này: **những gì mô hình nói và những gì
hệ thống làm là hai thứ khác nhau**, được quyết định bởi hai phần khác
nhau của kiến trúc. Một mô hình có thể được chỉ dẫn, trong system
prompt của nó, không bao giờ hứa một khoản hoàn tiền mà nó không được
phép đưa ra — nhưng một system prompt là một gợi ý mạnh cho một mô hình
có tính xác suất, không phải một sự đảm bảo. Sự đảm bảo phải được thực
thi trong mã nguồn tất định thông thường, hoàn toàn nằm sau mô hình:
hành động mà phản hồi của mô hình ánh xạ tới hoặc được phép hoặc không
được phép, được quyết định bởi logic không quan tâm văn bản của mô hình
đã lập luận thuyết phục đến đâu cho nó.

## Kiến trúc kỹ thuật

Một ứng dụng LLM sản xuất thường có các thành phần sau, theo thứ tự
tương đối của một request:

1. **Giao diện người dùng / backend ứng dụng** — nơi một yêu cầu bắt
   đầu và nơi một phản hồi cuối cùng được gửi đến.
2. **Xác thực và quản lý phiên** — xác định ai đang hỏi, độc lập với bất
   cứ điều gì mô hình sau đó suy ra từ cuộc hội thoại.
3. **Kiểm tra đầu vào** — từ chối hoặc làm sạch đầu vào dị dạng trước khi
   nó đến được mô hình; khác với các kiểm tra nội dung kiểu guardrail
   bên dưới.
4. **Lắp ráp prompt và ngữ cảnh** — lắp ráp system prompt, ngữ cảnh liên
   quan (ví dụ, tài liệu đã truy xuất theo Bài 2), và yêu cầu của người
   dùng thành thứ thực sự được gửi đến mô hình.
5. **Tích hợp nhà cung cấp LLM** — lệnh gọi mạng đến nhà cung cấp mô
   hình, với hành vi timeout và retry riêng của nó.
6. **Model adapter** — một giao diện mỏng, có thể hoán đổi, để phần còn
   lại của hệ thống không phụ thuộc vào hình dạng API cụ thể của một nhà
   cung cấp; biến việc hoán đổi hoặc định tuyến giữa các nhà cung cấp
   thành một thay đổi ở cấp adapter, không phải viết lại toàn bộ.
7. **Đầu ra có cấu trúc và kiểm tra schema** — khi có thể, mô hình được
   yêu cầu trả lời theo một schema đã định nghĩa (không phải văn bản tự
   do), và phản hồi được kiểm tra đối chiếu schema đó trước khi bất cứ
   thứ gì ở phía sau tin tưởng vào hình dạng của nó. **Một schema hợp lệ
   chỉ chứng minh phản hồi có định dạng đúng — nó không nói gì về việc
   liệu nó có đúng hay không.** Bốn kiểm tra khác nhau rất dễ bị gộp
   thành một và không nên như vậy: **kiểm tra schema** (phản hồi có định
   dạng đúng như mã nguồn mong đợi không — đúng trường, đúng kiểu dữ
   liệu), **kiểm tra số học** (nếu nó chứa số, các số đó có nằm trong
   khoảng hợp lý và đối chiếu khớp với đầu vào đã biết của chúng không),
   **tính chính xác về ngữ nghĩa** (nội dung có thực sự mang đúng nghĩa
   nó phải mang, dựa trên yêu cầu không), và **kiểm tra tuân thủ chính
   sách nghiệp vụ** (nó có tuân thủ chính sách không, độc lập với việc
   nó có đúng về mặt số học hay ngữ nghĩa hay không). Một phản hồi có
   thể vượt qua kiểm tra đầu tiên nhưng vẫn thất bại ở bất kỳ kiểm tra
   nào trong ba kiểm tra còn lại.
8. **Tích hợp công cụ nghiệp vụ** — các kết nối vào các hệ thống thật
   (dữ liệu tài khoản, engine tính toán, CRM) mà phản hồi của mô hình có
   thể tham chiếu đến.
9. **Engine chính sách và phân quyền** — quyết định, một cách độc lập
   với mô hình, liệu một hành động được đề xuất có thực sự được phép đối
   với người dùng này, trong ngữ cảnh này, ngay lúc này hay không, và
   liệu nó có cần phê duyệt của con người hay không (trình bày chi tiết
   bên dưới). Khi cần phê duyệt, một **hàng đợi review của con người**
   chuyên dụng giữ quyết định, được ràng buộc chính xác vào thao tác,
   tham số, tài nguyên, và ngữ cảnh người dùng được đề xuất — không phải
   một sự đồng ý chung chung có thể tái sử dụng cho một yêu cầu khác —
   và fail closed nếu bản thân hàng đợi không khả dụng. Ngay trước khi
   thực thi, một bước **tái xác thực (revalidation)** riêng biệt kiểm
   tra lại quyền hạn và các điều kiện nghiệp vụ liên quan một lần nữa,
   vì thời gian có thể đã trôi qua kể từ quyết định phân quyền hoặc phê
   duyệt ban đầu; bất cứ điều gì không còn hợp lệ sẽ bị từ chối thay vì
   được thực thi dựa trên một phân quyền đã lỗi thời.
10. **Bộ thực thi công cụ (Tool executor)** — thành phần duy nhất thực sự
    gọi một công cụ nghiệp vụ để thực hiện một hành động, và chỉ sau khi
    phân quyền (và, khi cần, phê duyệt của con người và tái xác thực)
    đã thông qua; không bao giờ có thể tiếp cận được từ một đường dự
    phòng. Mỗi lệnh gọi mang theo một **idempotency key** để một lần thử
    lại an toàn — ví dụ sau một kết quả thực thi không chắc chắn — không
    có nguy cơ thực hiện cùng một hành động hai lần.
11. **Kiểm tra đầu ra** — kiểm tra phản hồi cuối cùng về an toàn nội
    dung, tuân thủ chính sách, và sự nhất quán với những gì thực sự đã
    được phân quyền.
12. **Xử lý lỗi** — retry và timeout có giới hạn cho các lỗi tạm thời, và
    **circuit breaker** như một khái niệm tách biệt với **fallback**:
    một circuit breaker dừng gửi request đến một dependency liên tục
    thất bại trong một khoảng thời gian làm mát (bảo vệ cả hệ thống và
    dependency đang hỏng khỏi tải lặp lại vô ích); fallback là điều ứng
    dụng làm *thay thế* cho người dùng trong khoảng thời gian đó (một
    phản hồi tất định đơn giản hơn, một câu trả lời đã cache, hoặc một
    hàng đợi con người). Một hệ thống cần cả hai — một circuit breaker
    không có fallback chỉ đơn giản là hỏng nhanh hơn.
13. **Giám sát** — độ trễ, mức sử dụng token, và chi phí, theo từng
    request và tổng hợp — không chỉ "nó có đang chạy không," mà "nó có
    còn đủ rẻ và đủ nhanh để chạy ở mức tải này không."
14. **Đánh giá offline và online** — một tập kiểm thử cố định được chạy
    lại mỗi khi prompt/mô hình thay đổi (offline), cộng với giám sát mẫu
    lưu lượng thực để phát hiện drift (online).

## Phân rã thành phần

Xem mười bốn thành phần ở trên — được nhóm thành bốn giai đoạn cho sơ đồ
bên dưới: **xử lý request** (1–4), **tương tác với mô hình** (5–7),
**phân quyền và thực thi** (8–11), và **vận hành** (12–14).

## Luồng xử lý

Request đến, được xác thực → đầu vào được kiểm tra → prompt/ngữ cảnh
được lắp ráp → mô hình được gọi thông qua adapter → phản hồi có cấu
trúc được kiểm tra đối chiếu schema của nó → nếu phản hồi đề xuất một
hành động công cụ nghiệp vụ, nó đi đến engine chính sách/phân quyền,
**không trực tiếp đến bộ thực thi công cụ** → phân quyền kiểm tra độc
lập danh tính, quyền hạn, phạm vi quyền hạn riêng của công cụ cụ thể đó,
các tham số đầu vào, quyền sở hữu tài nguyên mục tiêu, chính sách nghiệp
vụ, phân loại rủi ro, và liệu phê duyệt của con người có cần thiết cho
hạng mục hành động này hay không → nếu cần phê duyệt, đề xuất được định
tuyến đến hàng đợi review của con người (được phê duyệt, bị từ chối,
hoặc — nếu hàng đợi không khả dụng — fail closed, không thực thi) → một
đề xuất đã được phân quyền, (khi cần) đã được phê duyệt đến **ghi nhận
ý định kiểm toán** — hành động được đề xuất và quyết định phân
quyền/phê duyệt của nó được ghi lại bền vững *trước khi* bất cứ điều gì
thực thi — sau đó **tái xác thực ngay lập tức** xác nhận quyền hạn và
các điều kiện nghiệp vụ liên quan vẫn đúng ngay bây giờ, không chỉ tại
thời điểm quyết định ban đầu → chỉ khi đó bộ thực thi công cụ mới chạy,
mang theo một idempotency key → kết quả thực thi thực tế của nó được
ghi lại như một sự kiện kiểm toán riêng biệt, sau đó (thành công, thất
bại, hoặc không chắc chắn — một kết quả không chắc chắn đi vào đối soát
thay vì bị đoán, nhất quán với ARC-001 §13) → kiểm tra đầu ra kiểm tra
phản hồi cuối cùng → khi có bất kỳ thất bại nào (timeout, không khớp
schema, từ chối phân quyền, từ chối guardrail, không khớp khi tái xác
thực) lớp xử lý lỗi quyết định: thử lại, ngắt mạch (circuit-break), hoặc
dùng phương án dự phòng — và một fallback kiểu circuit-breaker không bao
giờ là một cách để một hành động vẫn đang chờ phân quyền hoặc phê duyệt
bỏ qua chuỗi này, nó fail closed giống hệt như một sự từ chối rõ ràng →
mọi giai đoạn đều được ghi log để giám sát và đánh giá.

## Sơ đồ kiến trúc

*(Sơ đồ ASCII dưới đây giữ nguyên bằng tiếng Anh để bảo toàn cấu trúc
đường kẻ/căn chỉnh — phần "Luồng xử lý" ở trên đã diễn giải đầy đủ bằng
tiếng Việt cho từng bước trong sơ đồ.)*

```
Client
  │
  ▼
Auth & Session ──► Input Validation
  │
  ▼
Prompt/Context Construction (incl. retrieved knowledge, per Lesson 2)
  │
  ▼
Model Adapter ──► LLM Provider ──[timeout/error]──► Circuit Breaker ──► Fallback
  │                                                   (cooldown on repeated
  ▼                                                    failures; never a
Structured Output + Schema Validation                  silent dead end)
  │
  ▼
Proposes an action? ──No──► Output Validation ──► Response to Client
  │ Yes
  ▼
Policy & Authorization Engine
  (independently checks: identity, user permissions, tool permissions,
   input parameters, resource ownership, business policy, risk
   classification, required human approval — an action allowlist is
   one input to this, not the whole check)
  │
  ├── Not authorized ──► Output Validation (explains the refusal) ──► Response
  │
  └── Authorized, approval required? ──No──┐
                │ Yes                       │
                ▼                           │
       Human Review Queue                   │
       (bound to the exact operation,       │
        parameters, resource, user          │
        context proposed)                   │
          │        │         │              │
     Approved  Rejected  Unavailable         │
          │        │         ▼               │
          │        │    FAIL CLOSED           │
          │        ▼    (no execution)        │
          │  Output Validation                │
          │  (explains refusal) ──► Response  │
          ▼                                   ▼
       Audit Intent Recorded (action + authorization/approval
       decision written durably — BEFORE execution)
                      │
                      ▼
       Immediate Revalidation (permissions/conditions
       re-checked right now; stale ──► refused, re-authorize
       from the top, not executed on a stale decision)
                      │
                      ▼
       Tool Executor (least-privilege, idempotency-keyed;
       never reachable from a fallback path)
                      │
                      ▼
       Execution Outcome Recorded (separate audit event —
       succeeded / failed / uncertain; uncertain enters
       reconciliation, consistent with ARC-001 §13)
                      │
                      ▼
       Output Validation ──► Response to Client

   (A circuit-breaker fallback during a dependency outage — [failures
    past a defined threshold, not necessarily the first timeout] — can
    only substitute a response on the informational path; it is never a
    way for an action still awaiting authorization or approval to bypass
    this chain.)

   (Monitoring taps every stage: latency, token usage, cost.
    Offline eval re-runs a fixed test set on every change;
    online eval samples real traffic for drift.)
```

## Tình huống ứng dụng Ngân hàng / FinTech

**Ví dụ chính — Meridian AI Personal Financial Planner (hư cấu).** Một
khách hàng hỏi: "Tôi có đủ khả năng tăng khoản trả thêm cho khoản vay
thế chấp lên $400/tháng không?" Luồng xử lý chủ động tách biệt các mối
quan tâm:

**Câu hỏi của người dùng → Đầu vào tài chính đã được phân quyền → Engine
tính toán tất định → Giải thích bằng LLM → Xác thực phản hồi.**

1. Câu hỏi được xác thực gắn với một khách hàng cụ thể.
2. Ứng dụng chỉ lấy các đầu vào tài chính đã được phân quyền của chính
   khách hàng đó thông qua một kết nối công cụ nghiệp vụ có phạm vi giới
   hạn — không bao giờ truy cập thô vào dữ liệu rộng hơn của Meridian.
   **Một câu hỏi về khả năng chi trả khoản trả thêm cho vay thế chấp cần
   nhiều hơn chỉ các điều khoản vay thế chấp:** thu nhập, chi phí thường
   xuyên, thanh khoản (còn lại bao nhiêu như một khoản đệm sau khoản trả
   thêm), các nghĩa vụ nợ hiện có, và các giả định riêng của khoản vay
   thế chấp (lãi suất hiện tại, liệu nó cố định hay sẽ điều chỉnh lại)
   đều được đưa vào. **Một phép tính trả nợ tự nó không phải là một đánh
   giá khả năng chi trả đầy đủ** — nó trả lời "điều này sẽ tốn bao
   nhiêu," không phải "khách hàng này có thực sự duy trì được không" —
   vì vậy ứng dụng không trình bày cái này như thể nó là cái kia.
3. Một **engine tính toán tất định** — mã nguồn thông thường, đã được
   unit-test, không phải mô hình — tính ra các con số thực tế: số dư vay
   thế chấp kết quả và thay đổi ngày trả hết nợ, *và* vị thế dòng tiền
   hàng tháng kết quả sau khi tính đến thu nhập, các chi phí khác, và
   các nghĩa vụ hiện có. Đây là bước phải chính xác về mặt số học và có
   thể tái lập, điều mà một mô hình ngôn ngữ về mặt kiến trúc không phù
   hợp để đảm bảo — nhưng có thể tái lập không giống với đúng (xem bên
   dưới).
4. Mô hình được cung cấp đầu ra của engine tính toán và sinh ra một lời
   giải thích bằng ngôn ngữ dễ hiểu về nó — không bao giờ tự tạo ra các
   con số.
5. Xác thực phản hồi xác nhận mọi con số trong văn bản cuối cùng đều
   truy vết được về đầu ra của engine tính toán, không phải bất cứ điều
   gì mô hình tự đưa vào — đây là kiểm tra số học, và nó cần thiết nhưng
   tự nó không đủ (xem bên dưới).

Đây là lý do vì sao các phép tính tài chính thuộc về một hàm số tất
định, đã được kiểm thử, chứ không phải trong mô hình: một engine tính
toán cho ra cùng một câu trả lời cho cùng đầu vào mỗi lần và có thể
được unit-test đối chiếu với các trường hợp đã biết; đầu ra số học của
một mô hình ngôn ngữ không thể được đảm bảo theo cả hai hướng, và một
con số sai từ mô hình nguy hiểm chính vì nó vẫn *đọc* lên nghe tự tin và
chính xác.

**Có thể tái lập là cần thiết, không phải đủ.** Một engine tất định đảm
bảo *cùng* câu trả lời cho *cùng* đầu vào — tự nó không đảm bảo một câu
trả lời *đúng*. Tính đúng đắn còn phụ thuộc vào những điều engine không
thể tự kiểm chứng về chính nó: liệu dữ liệu đầu vào nó được cung cấp có
thực sự chính xác và hiện hành không (một số dư tài khoản lỗi thời tạo
ra một kết quả hoàn toàn có thể tái lập, hoàn toàn sai); liệu các công
thức tài chính nó triển khai có đúng cho sản phẩm này không (một công
thức khấu hao tiêu chuẩn áp dụng cho một khoản vay thế chấp có điều
khoản điều chỉnh lãi suất bất thường có thể sai một cách có thể tái
lập); liệu các giả định của nó có được nêu rõ ràng thay vì âm thầm cài
cắm vào không (liệu "khoản trả thêm hàng tháng" giả định khoản thanh
toán được ghi nhận trước hay sau khi lãi suất tháng đó được tích lũy —
một sự khác biệt thực sự trong kết quả, và một điều lời giải thích gửi
đến khách hàng nên nêu rõ, không giấu đi); độ chính xác tiền tệ và làm
tròn (một hệ thống cắt bớt thay vì làm tròn, hoặc trộn lẫn các quy ước
làm tròn khác nhau giữa hai phép tính, có thể trôi dạt qua một dự báo
nhiều năm); liệu các quy tắc nghiệp vụ áp dụng cho sản phẩm và khách
hàng cụ thể này có thực sự được mã hóa không (một điều khoản phạt trả
trước mà engine không biết đến); và liệu engine có thực sự được kiểm
thử đối chiếu với các trường hợp đã biết thực hiện những đặc thù này
không, chứ không chỉ một ví dụ "con đường suôn sẻ." "Tất định" là một
thuộc tính của mã nguồn; "đúng" phụ thuộc vào tất cả những điều trên
cũng đúng.

**Ví dụ bổ sung — chatbot ngân hàng chỉ đọc.** Chatbot hướng đến khách
hàng của Meridian ("số dư của tôi là bao nhiêu," "sao kê gần nhất của
tôi được đăng khi nào") có một engine chính sách/phân quyền mà allowlist
của nó chỉ chứa các thao tác *đọc* trên dữ liệu khách hàng đã xác thực
đã sở hữu — không chuyển tiền, không thay đổi chi tiết tài khoản. Nếu
một khách hàng yêu cầu chatbot chuyển tiền, mô hình rất có thể vẫn *đề
xuất* rằng nó hiểu yêu cầu đó; engine phân quyền đơn giản là không có
đường nào cho phép bộ thực thi công cụ gọi một API chuyển tiền từ ngữ
cảnh chatbot này, bất kể phản hồi của mô hình nói gì. Lớp kiểm tra đầu
ra biến sự từ chối đó thành một phản hồi an toàn, trung thực ("vui lòng
sử dụng trang chuyển tiền, hoặc tôi có thể kết nối bạn với một nhân
viên hỗ trợ") thay vì một sự từ chối kỳ lạ hoặc một thất bại âm thầm.

## Quyết định thiết kế và sự đánh đổi

- **Engine chính sách/phân quyền như một thành phần tách biệt với
  allowlist hành động** — phải xây dựng nhiều hơn một kiểm tra allowlist
  đơn thuần, nhưng một allowlist tự nó chỉ trả lời "liệu *loại* hành
  động này có bao giờ được phép không," không phải "liệu nó có được
  phép *cho người dùng này, trên tài nguyên này, ngay bây giờ* không" —
  engine phân quyền là thứ thực sự lấp đầy khoảng trống đó.
- **Circuit breaker và fallback như các cơ chế tách biệt** — nhiều phần
  chuyển động hơn một quy tắc "thử lại khi thất bại" đơn thuần, nhưng
  sẽ gộp hai vấn đề khác nhau (ngừng dồn dập gửi request đến một
  dependency đang hỏng; vẫn đưa cho người dùng thứ gì đó hữu ích) nếu
  được xây dựng như một.
- **Engine tất định cho các con số, mô hình cho lời giải thích** — cùng
  sự đánh đổi được giới thiệu ở Bài 1, áp dụng cụ thể ở đây: nhiều công
  sức kỹ thuật hơn so với "yêu cầu mô hình tự tính toán," để đổi lấy
  đầu ra đáng tin cậy về mặt số học.

## Bảo mật và Quản trị

**Một allowlist hành động là cần thiết nhưng không đủ.** Ngay cả khi có
một allowlist, ứng dụng phải kiểm tra độc lập, cho mỗi hành động được đề
xuất:

- **Danh tính người dùng** — ai thực sự đang hỏi, không phải ai cuộc hội
  thoại tự xưng là.
- **Quyền hạn người dùng** — người dùng cụ thể này được phép làm gì.
- **Quyền hạn công cụ** — công cụ/kết nối cụ thể này được giới hạn làm
  gì (nguyên tắc đặc quyền tối thiểu: một công cụ dùng để tra cứu số dư
  không nên đồng thời có khả năng chuyển tiền, ngay cả khi một phần
  khác của hệ thống cần khả năng chuyển tiền).
- **Các tham số đầu vào** — các giá trị cụ thể có nằm trong khoảng hợp
  lệ, đúng định dạng, và nhất quán với yêu cầu không.
- **Quyền sở hữu tài nguyên mục tiêu** — tài khoản/tài nguyên đang được
  thao tác có thực sự thuộc về người dùng này không.
- **Chính sách nghiệp vụ** — hành động này có tuân thủ các chính sách
  vượt ra ngoài một sự cho phép/từ chối đơn giản không (giới hạn, thời
  gian chờ, kiểm soát kép).
- **Phân loại rủi ro** — theo cách đặt vấn đề dựa trên rủi ro của Bài 1,
  không phải mọi hành động đã được phân quyền đều cần cùng mức độ giám
  sát.
- **Phê duyệt bắt buộc của con người** — liệu hạng mục hành động này có
  cần con người trong vòng lặp trước khi thực thi hay không, độc lập
  với việc nó có "được phép" về mặt kỹ thuật hay không.

**Một hành động cần phê duyệt của con người không bao giờ được đến bộ
thực thi công cụ mà không có một sự phê duyệt hợp lệ, khớp đúng.**
"Khớp đúng" nghĩa là được ràng buộc chính xác vào thao tác, tham số, tài
nguyên, và ngữ cảnh người dùng thực sự đã được phê duyệt — không phải
một sự đồng ý lỏng lẻo mà một yêu cầu khác, trông tương tự, có thể tái
sử dụng. **Tái xác thực ngay trước khi thực thi, không chỉ ở đầu chuỗi
phân quyền** — quyền hạn và các điều kiện nghiệp vụ có thể thay đổi
trong khoảng thời gian giữa quyết định ban đầu (có thể bao gồm một
khoảng chờ thực sự cho một người review) và thời điểm thực thi thực tế,
vì vậy một bước tái xác thực riêng biệt kiểm tra lại ngay trước khi bộ
thực thi công cụ chạy, từ chối thay vì thực thi dựa trên một phân quyền
đã lỗi thời. **Các đường dự phòng không bao giờ được bỏ qua phân quyền
hoặc phê duyệt của con người** — một fallback kiểu circuit-breaker là
một phản hồi thay thế cho một dependency không khả dụng, không bao giờ
là một đường thực thi thay thế cho một hành động vẫn đang chờ một quyết
định.

**Các kiểm soát kiểm toán ở đây tuân theo cùng mẫu như của ARC-001.**
Hành động được đề xuất và quyết định phân quyền/phê duyệt của nó được
ghi lại bền vững vào kho kiểm toán *trước khi* bộ thực thi công cụ chạy
— không chỉ sau đó — để "điều gì đã được phê duyệt" luôn có thể trả lời
được ngay cả khi việc thực thi không bao giờ hoàn tất. Kết quả thực thi
thực tế (thành công, thất bại, hoặc không chắc chắn) sau đó được ghi
lại như một sự kiện riêng biệt, sau đó, chứ không bao giờ là một chỉnh
sửa lên bản ghi đầu tiên. Một kết quả không chắc chắn được giải quyết
thông qua đối soát, không bị đoán mò, và mỗi lệnh gọi bộ thực thi công
cụ mang theo một idempotency key để việc giải quyết một kết quả không
chắc chắn bằng một lần thử lại không thể tự nó khiến hành động chạy hai
lần.

**Đừng chỉ dựa vào phát hiện prompt injection theo từ khóa hoặc việc che
giấu thông tin cá nhân (PII redaction) như những đảm bảo bảo mật hoàn
chỉnh.** Cả hai đều là những lớp hữu ích, nhưng khớp từ khóa dễ dàng bị
lách qua bằng cách diễn đạt lại, và việc che giấu có thể bỏ sót các định
dạng PII mới lạ. Chúng giảm rủi ro; chúng không loại bỏ nó — đó chính là
lý do vì sao phân quyền phải được thực thi độc lập với những gì đã lọt
qua bộ lọc đầu vào/đầu ra, không phải tuyến phòng thủ duy nhất.

**Mức độ tự tin do mô hình tự báo cáo không phải là một tín hiệu đáng
tin cậy về sự chính xác.** Một mô hình nói "tôi rất tự tin" tự nó chỉ là
thêm văn bản được sinh ra, không phải một phép đo đã được hiệu chỉnh —
và một mô hình có thể trôi chảy, tự tin, và sai. Hãy dùng các tín hiệu
đặc thù theo tác vụ, có thể quan sát được thay vào đó: phản hồi có vượt
qua kiểm tra schema/đầu ra có cấu trúc không? Có bằng chứng hỗ trợ (một
trích dẫn, một lệnh gọi công cụ thành công) hay bằng chứng bị thiếu? Nó
có vượt qua các kiểm tra chính sách liên quan không? Đây là những điều
hệ thống thực sự có thể xác minh, không giống như sự tự tin tự báo cáo
của một mô hình.

**Xử lý các kiểu lỗi một cách rõ ràng, không phải như một ý nghĩ bổ
sung:** đầu ra có cấu trúc dị dạng (từ chối và thử lại với một prompt
sửa lỗi, hoặc dùng phương án dự phòng), gián đoạn dịch vụ từ nhà cung
cấp phía trên (ngắt mạch, dùng phương án dự phòng), giới hạn tần suất
(xếp hàng hoặc giảm tải, không bao giờ âm thầm bỏ qua), các lỗi lặp lại
(leo thang vượt quá thử lại đơn giản), và một hàng đợi review của con
người không khả dụng (fail closed — hành động không được tiếp tục chỉ
vì không có ai ở đó để review).

**Sử dụng các chính sách quyền hạn đặc thù theo ứng dụng, không phải một
allowlist toàn cục duy nhất.** Điều gì an toàn cho một công cụ thẩm định
cho vay nội bộ và điều gì an toàn cho một chatbot hướng đến khách hàng
là các bề mặt rủi ro khác nhau; một allowlist dùng chung duy nhất có xu
hướng hoặc quá dễ dãi cho bề mặt rủi ro hơn hoặc quá hạn chế cho bề mặt
an toàn hơn.

## Ví dụ thực hành / Bài tập

Với Meridian AI Personal Financial Planner hư cấu, hãy liệt kê các kiểm
tra mà engine chính sách/phân quyền nên chạy trước khi cho phép nó cập
nhật số tiền thanh toán tự động của một khách hàng (không chỉ kiểm tra
số dư tài khoản) — ngoài "hành động này có trong allowlist không." Với
mỗi kiểm tra, hãy nêu một cách cụ thể mà việc bỏ qua nó có thể gây ra
hậu quả.

## Câu hỏi kiểm tra

**1. Vì sao một allowlist hành động, tự nó, không đủ để phân quyền cho
việc thực thi một hành động tài chính?**

*Đáp án:* Một allowlist chỉ trả lời liệu một *loại* hành động có bao giờ
được phép hay không — nó không nói gì về việc liệu nó có được phép cho
người dùng cụ thể này, trên tài nguyên cụ thể này, theo chính sách
nghiệp vụ và quy tắc rủi ro hiện hành, ngay bây giờ hay không. Một
engine chính sách/phân quyền phải kiểm tra danh tính, quyền hạn, quyền
sở hữu tài nguyên, chính sách nghiệp vụ, và các yêu cầu rủi ro/phê duyệt
một cách độc lập, mỗi lần.

**2. Vì sao một hệ thống không nên tin tưởng mức độ tự tin tự báo cáo
của một mô hình như một tín hiệu cho thấy câu trả lời của nó là đúng?**

*Đáp án:* Một tuyên bố về sự tự tin từ một mô hình là văn bản được sinh
ra, không phải một phép đo đã hiệu chỉnh về độ chính xác — một mô hình
có thể tuyên bố mức độ tự tin cao trong khi vẫn sai. Các tín hiệu có thể
quan sát được, đặc thù theo tác vụ (kiểm tra schema vượt qua, bằng
chứng thực sự hiện diện, các kiểm tra chính sách được thông qua) là
những điều hệ thống có thể xác minh trực tiếp, không giống như tuyên bố
của chính mô hình về bản thân nó.

## Những điểm chính cần ghi nhớ

- Những gì mô hình đề xuất và những gì hệ thống phân quyền là tách biệt
  về mặt kiến trúc; khoảng trống được lấp đầy bởi một engine chính
  sách/phân quyền được thực thi trong mã nguồn tất định, không phải một
  chỉ dẫn trong prompt hay chỉ riêng một allowlist.
- Circuit breaker (ngừng gọi một dependency đang hỏng) và fallback
  (điều người dùng nhận được thay thế) giải quyết các vấn đề khác nhau
  và cả hai đều cần một thiết kế rõ ràng, không chỉ "thử lại khi thất
  bại."
- Các phép tính tài chính thuộc về một engine tất định, đã được kiểm
  thử; nhiệm vụ của mô hình là giải thích các kết quả đã được tính toán
  sẵn, và các tuyên bố tự tin của chính nó không phải là một thứ thay
  thế cho các tín hiệu chính xác có thể quan sát, xác minh được.

## Tài liệu tham khảo

- OWASP GenAI Security Project — *OWASP Top 10 for LLM Applications*.
  [owasp.org/www-project-top-10-for-large-language-model-applications](https://owasp.org/www-project-top-10-for-large-language-model-applications/)
  — bối cảnh nền về prompt injection, xử lý đầu ra không an toàn, và
  quyền tự chủ quá mức, trọng tâm của ranh giới phân quyền trong bài
  học này.
- NIST (2023). *AI Risk Management Framework (AI RMF 1.0)*, NIST AI
  100-1. [nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework)
  — khung quản trị rủi ro tổng quát được tham chiếu trong phần thảo
  luận về phân loại rủi ro và phê duyệt của con người ở trên.
- Fowler, M. *CircuitBreaker.* [martinfowler.com/bliki/CircuitBreaker.html](https://martinfowler.com/bliki/CircuitBreaker.html),
  mô tả mẫu thiết kế từ Nygard, M. (2018). *Release It! Design and
  Deploy Production-Ready Software* (ấn bản 2). Pragmatic Bookshelf —
  nguồn cho sự phân biệt circuit-breaker/fallback ở trên.

## Nội dung liên quan

- Bài 1 — *Kiến thức nền tảng về Kiến trúc giải pháp AI*
  (`ai-solution-architecture-01`): mô hình phân lớp và cách đặt vấn đề
  review dựa trên rủi ro mà bài học này xây dựng dựa trên.
- Bài 2 — *Kiến trúc RAG* (`ai-solution-architecture-02`): nơi ngữ cảnh
  được truy xuất (dùng trong việc lắp ráp prompt/ngữ cảnh ở đây) đến từ.
- Kiến trúc tham chiếu ARC-003 *Kiến trúc ứng dụng LLM*
  (`src/content/architecture/`, bản nháp, chưa công khai): phiên bản
  chính thức của mẫu kiến trúc này.

## Năng lực liên quan

Trí tuệ nhân tạo · Kiến trúc hệ thống & giải pháp · Quản trị AI trong tài chính
