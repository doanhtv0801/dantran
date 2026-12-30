# ARCH-001 — Kiến trúc Nền tảng Chất lượng Thiết kế AI

**Trạng thái: Đã có nội dung — được công khai vào Thư viện Kiến trúc với tên ARCH-001**
(đợt Phát triển Chiến lược 2027, được viết mới cho đợt này). Chỉ là ví
dụ hư cấu/minh họa ("Meridian Bank" không phải một tổ chức có thật). Mọi
mục tiêu số liệu trong tài liệu này đều được dán nhãn rõ ràng là **mang
tính minh họa** — một giá trị được chọn để làm cho một sự đánh đổi trở
nên cụ thể, không phải một kết quả đo lường. Đây là hình dạng tham chiếu
đứng sau MVP đang hoạt động tại `/lab/design-quality-platform`; mọi
thành phần được gọi là "đã triển khai" bên dưới tương ứng với mã nguồn
thực sự xuất xưởng trong đợt này, và mọi thành phần được gọi là "tương
lai" rõ ràng chưa được xây dựng.

## 1. Tóm tắt

Một kiến trúc tham chiếu cho một nền tảng kiểm tra các tài liệu yêu cầu,
tài liệu thiết kế, và các lỗi đã ghi nhận để tìm các vấn đề chất lượng —
được triển khai ngày hôm nay như **xác thực tất định, dựa trên quy
tắc**, với một điểm mở rộng rõ ràng, được kiểm soát riêng biệt cho một
lớp AI hỗ trợ tùy chọn trong tương lai. Kỷ luật kiến trúc trung tâm của
tài liệu này là giữ hai lớp đó tách biệt một cách trung thực: đầu ra của
một quy tắc có thể giải thích hoàn toàn và có thể tái lập; đầu ra của
một LLM, nếu từng được thêm vào, sẽ mang theo sự không chắc chắn và cần
cùng cổng review của con người mà tài liệu này quy định cho bất kỳ phát
hiện có hệ quả nào ngày hôm nay.

## 2. Bối cảnh Nghiệp vụ & Phát biểu Bài toán

Việc review thủ công một tài liệu yêu cầu, một tài liệu thiết kế, và một
nhật ký lỗi để kiểm tra tính đầy đủ và nhất quán không mở rộng được qua
một đội nhỏ hoặc một số lượng nhỏ tài liệu, và chất lượng review thủ
công thay đổi theo sự chú ý và kinh nghiệm của người review. Bốn chuyên
môn được bao phủ trong khóa học *Kỹ thuật chất lượng thiết kế AI* của
Academy (chất lượng yêu cầu, chất lượng thiết kế, truy vết, phân tích
lỗi/nguyên nhân gốc rễ) mỗi chuyên môn đều có một lõi máy móc, có thể
kiểm tra được mà một công cụ dựa trên quy tắc có thể áp dụng một cách
nhất quán, giải phóng sự chú ý của một người review là con người cho các
phán đoán mà một quy tắc không thể đưa ra (xem §12 để biết chính xác
ranh giới đó được vạch ra ở đâu).

## 3. Phạm vi và Những gì không thuộc phạm vi

**Trong phạm vi:** xác thực dựa trên quy tắc cho văn bản yêu cầu, cấu
trúc tài liệu thiết kế, một ma trận truy vết, và một nhật ký lỗi; một
góc nhìn ưu tiên hóa kiểu Pareto trên các lỗi đã được phân loại. **Ngoài
phạm vi trong đợt này:** bất kỳ lệnh gọi LLM nào thuộc bất kỳ loại nào
(nền tảng thực hiện không lệnh gọi API AI bên ngoài nào ngày hôm nay —
xem §15), lưu trữ bền vững các tài liệu tổ chức thực tế (MVP hoạt động
trên dữ liệu mẫu/tổng hợp và văn bản người dùng dán vào được xử lý trong
trình duyệt hoặc trong một request không trạng thái, không bao giờ được
lưu giữ), và bất kỳ tuyên bố nào rằng điều này đã được triển khai bên
trong quy trình review của một tổ chức thực tế.

## 4. Yêu cầu Chức năng

- Nền tảng phải phân loại một phát hiện trên tài liệu yêu cầu theo một
  quy tắc cụ thể, có tên (ví dụ, "định lượng không thể đo lường được,"
  "thiếu ngưỡng chấp nhận"), không bao giờ là một cờ chung chung không
  được giải thích.
- Nền tảng phải xác minh tính đầy đủ về cấu trúc của một Ma trận truy
  vết yêu cầu (mọi yêu cầu có một liên kết thiết kế/kiểm thử không
  trống; mọi tham chiếu thiết kế/kiểm thử được giải quyết thành một mã
  yêu cầu thật) — theo sự phân biệt của Bài học Academy 2, nó không
  được tuyên bố xác minh tính đúng về ngữ nghĩa của bất kỳ liên kết nào.
- Nền tảng phải phân loại một lỗi được gửi lên theo nguồn gốc vòng đời
  (yêu cầu / thiết kế / triển khai / môi trường) sử dụng các quy tắc
  trong §7, và tính toán một bảng xếp hạng Pareto của các hạng mục
  nguyên nhân gốc rễ theo tần suất.
- Mọi phát hiện mà nền tảng tạo ra phải truy vết được đến quy tắc cụ thể
  đã tạo ra nó; không phát hiện nào được trình bày mà không có quy tắc
  kích hoạt nó hiển thị cho người review.

## 5. Yêu cầu Phi chức năng (mang tính minh họa)

- **Khả năng giải thích:** 100% các phát hiện truy vết được đến một quy
  tắc có tên (một thuộc tính cấu trúc của thiết kế dựa trên quy tắc,
  không phải một mục tiêu để bỏ lỡ).
- **Độ trễ:** mục tiêu minh họa là xác thực dưới một giây cho một tài
  liệu dưới 10.000 từ, vì toàn bộ xử lý là khớp mẫu cục bộ không có lệnh
  gọi mạng nào.
- **Tính tất định:** đầu vào giống hệt nhau phải luôn tạo ra các phát
  hiện giống hệt nhau — một thuộc tính mà một thiết kế dựa trên quy tắc
  có được "miễn phí" và một thiết kế dựa trên LLM sẽ phải nỗ lực để xấp
  xỉ.

## 6. Tổng quan Kiến trúc

Bốn **module quy tắc** độc lập (Chất lượng yêu cầu, Tính nhất quán thiết
kế, Truy vết, Lỗi/RCA) nằm sau một **bộ điều phối xác thực** duy nhất
định tuyến một tài liệu đến (các) module liên quan, thu thập các phát
hiện, và trả về chúng trong một hình dạng đã định kiểu mà UI render một
cách nhất quán. Không có trạng thái có thể thay đổi được chia sẻ giữa
các module — mỗi module là một hàm thuần túy từ (văn bản tài liệu hoặc
đầu vào có cấu trúc) đến (danh sách phát hiện), đây là điều làm cho đầu
ra của toàn bộ engine có thể tái lập và có thể unit-test một cách riêng
lẻ.

## 7. Phân rã Thành phần

- **Module quy tắc Chất lượng yêu cầu** — khớp mẫu văn bản yêu cầu đối
  chiếu với một bộ quy tắc cố định: các định lượng không thể đo lường
  được ("nhanh," "hợp lý," "phù hợp" không có ngưỡng được định nghĩa gần
  đó), các dấu hiệu tiêu chí chấp nhận bị thiếu, các cờ mơ hồ ở thể bị
  động, và phát hiện mã yêu cầu trùng lặp.
- **Module quy tắc Tính nhất quán thiết kế** — phân tích danh sách thành
  phần đã khai báo của một tài liệu thiết kế đối chiếu với mọi tên thành
  phần được tham chiếu ở nơi khác trong cùng tài liệu, đánh dấu một
  thành phần được tham chiếu nhưng chưa khai báo và một thành phần đã
  khai báo nhưng chưa được tham chiếu (mồ côi).
- **Module quy tắc Truy vết** — cho một danh sách mã yêu cầu và một danh
  sách mã thiết kế/kiểm thử với các liên kết đã khai báo, tính toán ba
  kiểm tra từ Bài học Academy 2 (§ "Những gì một công cụ kiểm tra dựa
  trên quy tắc có thể và không thể xác minh"): các yêu cầu mồ côi, các
  phần tử thiết kế/kiểm thử mồ côi, và các tham chiếu mã lơ lửng.
- **Module Lỗi/RCA** — phân loại một mô tả lỗi được gửi lên theo các mẫu
  từ khóa nguồn gốc vòng đời (mang tính minh họa, không phải một tuyên
  bố về NLP tiên tiến nhất), tích lũy các lỗi đã phân loại, và tính toán
  một bảng xếp hạng Pareto theo hạng mục nguyên nhân gốc rễ.
- **Bộ điều phối xác thực** — lớp điều phối mỏng mà UI gọi; tự nó không
  sở hữu quy tắc nghiệp vụ nào, chỉ định tuyến và tổng hợp kết quả.
- **(Tương lai, chưa xây dựng) Bộ điều hợp review có AI hỗ trợ** — xem
  §15.

## 8. Luồng Dữ liệu

Người dùng dán hoặc chọn văn bản mẫu/đầu vào có cấu trúc trong trình
duyệt → module quy tắc liên quan chạy hoàn toàn ở phía client hoặc trong
một hàm server không trạng thái (không ghi cơ sở dữ liệu, không lệnh gọi
mạng bên ngoài) → các phát hiện được trả về cùng với quy tắc kích hoạt,
mức độ nghiêm trọng, và đoạn văn bản hoặc mã cụ thể mà mỗi phát hiện liên
quan đến → UI render các phát hiện được nhóm theo mức độ nghiêm trọng,
với tên quy tắc luôn hiển thị bên cạnh mỗi phát hiện.

## 9. Sơ đồ Kiến trúc

*(Sơ đồ ASCII dưới đây giữ nguyên bằng tiếng Anh để bảo toàn cấu trúc
đường kẻ/căn chỉnh — xem mục "Luồng Dữ liệu" ở trên để có diễn giải đầy
đủ bằng tiếng Việt.)*

```
                    ┌────────────────────────┐
  User input ──────►│  Validation Orchestrator│
  (pasted text /     │  (routes by module,     │
   sample data)      │   aggregates findings)  │
                    └───────────┬────────────┘
                                │
        ┌───────────┬──────────┼──────────┬───────────┐
        ▼           ▼          ▼          ▼           ▼
  Requirements   Design     Traceability  Defect/RCA  (Future, gated:
  Quality        Consistency  rule module  module      LLM-assisted
  rule module    rule module                           adapter — §15,
        │           │          │          │            NOT built)
        └───────────┴──────────┴──────────┘
                                │
                                ▼
                   Findings (rule name + severity +
                   location, always attached — never
                   an unexplained generic flag)
                                │
                                ▼
                     Human reviewer decides what,
                     if anything, changes as a result
                     (§12 — no finding is self-executing)
```

## 10. Các Quyết định Thiết kế Chính và Sự đánh đổi

- **Bốn module hàm thuần túy độc lập thay vì một bộ xác thực nguyên
  khối duy nhất** — tốn một phần trùng lặp logic phân tích qua các
  module, đổi lấy khả năng kiểm thử độc lập và khả năng thêm/bỏ một
  module mà không rủi ro cho các module khác.
- **Không có lệnh gọi mạng bên ngoài nào trong đợt này** — tốn cho nền
  tảng bất kỳ năng lực nào mà một LLM có thể thêm vào (ví dụ, phát hiện
  mơ hồ về ngữ nghĩa mà một quy tắc từ khóa không thể diễn đạt), đổi lấy
  tính tất định hoàn toàn, rủi ro lộ dữ liệu bằng không cho bất kỳ văn
  bản nào người dùng dán vào, và không có hạ tầng tăng thêm.
- **Các phát hiện như các đề xuất, không bao giờ là các chỉnh sửa được
  tự động áp dụng** — tốn sự tiện lợi của tự động hóa "sửa ngay" bằng
  một cú nhấp chuột, đổi lấy thuộc tính không thể thương lượng từ §12:
  không điều gì nền tảng tìm thấy thay đổi một tài liệu mà không có một
  con người chọn hành động theo nó.

## 11. Các Cân nhắc Bảo mật và Tuân thủ

Không văn bản tài liệu nào do người dùng dán vào được lưu giữ ở phía
server hoặc gửi đến một API bên thứ ba — việc xử lý hoặc hoàn toàn ở
phía client hoặc là một request/phản hồi không trạng thái không ghi log
nội dung tài liệu. Không có dữ liệu tổ chức thực tế nào được sử dụng ở
bất kỳ đâu trong MVP; mọi dữ liệu mẫu đều là tổng hợp (các ví dụ hư cấu
Meridian Bank được sử dụng xuyên suốt khóa học Academy và tài liệu này).
Vì đợt này không thêm lệnh gọi LLM nào, chưa có bề mặt prompt-injection
hoặc lộ dữ liệu qua mô hình nào cần bảo mật — đó chính xác là bề mặt mà
bộ điều hợp LLM tương lai, được kiểm soát riêng biệt của §15 sẽ phải giải
quyết trước khi nó có thể xuất xưởng.

## 12. Quản trị và Các điểm kiểm soát Con người trong Vòng lặp

**Mọi phát hiện là một đề xuất cho một người review là con người, không
bao giờ là một chỉnh sửa tự áp dụng.** Điều này được thực thi về mặt
kiến trúc, không chỉ như một chính sách: nền tảng không có đường ghi
nào trở lại một tài liệu nguồn trong đợt này — nó chỉ render các phát
hiện để một người đọc và hành động theo ở nơi khác. Điều này loại bỏ
toàn bộ một hạng mục rủi ro (một chỉnh sửa tự động sai) theo cấu trúc
thay vì bởi một quy tắc ai đó có thể tắt đi. Nếu một phiên bản tương lai
từng thêm một tính năng "áp dụng bản sửa được đề xuất," yêu cầu không
thể thương lượng của mục này là hành động áp dụng vẫn là một cú nhấp
chuột rõ ràng, đã được review, của con người — không bao giờ tự động —
vì cùng lý do Bài học Academy 1 đưa ra cho các phát hiện do AI tạo ra
nói chung.

## 13. Các Cân nhắc về Khả năng mở rộng và Độ tin cậy

Mỗi module quy tắc là một hàm thuần túy không trạng thái, nên việc mở
rộng theo chiều ngang là trực tiếp (không có trạng thái chia sẻ nào cần
điều phối) nếu điều này từng chuyển ra ngoài một MVP một trang. Độ tin
cậy tương ứng đơn giản: một module quy tắc ném lỗi trên đầu vào dị dạng
chỉ làm hỏng các phát hiện của module đó — bộ điều phối được thiết kế
để cô lập một lỗi của module thay vì để một đầu vào xấu làm sập toàn bộ
lượt chạy xác thực.

## 14. Các Kiểu lỗi và Biện pháp Giảm thiểu

- **Một module quy tắc bị crash trên đầu vào dị dạng** — được giảm thiểu
  bằng việc bộ điều phối bắt các lỗi theo từng module và báo cáo rõ ràng
  "kiểm tra này không thể chạy," thay vì âm thầm trả về không phát hiện
  nào (điều sẽ không thể phân biệt được với "tài liệu này đã vượt qua
  mọi kiểm tra").
- **Khớp mẫu của một quy tắc tạo ra một false positive** (đánh dấu một
  yêu cầu thực ra vẫn ổn) — được giảm thiểu bằng việc luôn hiển thị quy
  tắc kích hoạt chính xác và đoạn văn bản, để một người review là con
  người có thể bỏ qua nó trong vài giây thay vì phải đoán vì sao nó bị
  đánh dấu.
- **Khớp mẫu của một quy tắc tạo ra một false negative** (bỏ sót một vấn
  đề thực sự) — một hạn chế cố hữu của bất kỳ hệ thống dựa trên quy tắc
  nào, được công bố rõ ràng trong chính UI của MVP (xem nhãn "Bản mẫu
  dựa trên quy tắc" của sản phẩm) thay vì bị ngầm bỏ qua.

## 15. Trạng thái, Câu hỏi mở, và Cải tiến trong Tương lai

**Trạng thái:** bốn module quy tắc được mô tả trong §7 đã được triển
khai và xuất xưởng trong đợt này như MVP đang hoạt động tại
`/lab/design-quality-platform`. Không có bộ điều hợp có AI hỗ trợ nào
tồn tại; các tham chiếu của tài liệu này đến một bộ như vậy mô tả một
điểm mở rộng có thể trong tương lai, không phải một năng lực hiện tại.
**Câu hỏi mở:** UI chấm điểm độ tự tin cụ thể nào một phát hiện có AI
hỗ trợ sẽ cần (để một phát hiện mang tính xác suất không bao giờ bị
nhầm lẫn về mặt hình ảnh với một phát hiện của một quy tắc tất định);
chính sách xử lý dữ liệu nào sẽ chi phối việc gửi văn bản tài liệu do
người dùng dán vào một API mô hình bên ngoài (tài liệu này không đưa ra
lập trường — nó sẽ cần đợt review bảo mật của riêng nó trước khi bất kỳ
lệnh gọi như vậy được thêm vào, theo hướng dẫn bảo mật ứng dụng LLM của
OWASP được tham chiếu trong track Kiến trúc giải pháp AI của Academy).
**Cải tiến trong tương lai:** một ngưỡng mức độ nghiêm trọng quy tắc có
thể cấu hình theo từng dự án; một hành động "áp dụng bản sửa được đề
xuất" đã được con người review (§12); một ma trận truy vết được lưu giữ
bền vững (MVP ngày hôm nay chấp nhận đầu vào có cấu trúc theo từng phiên,
không có cơ sở dữ liệu).

## Bài học Academy liên quan

- *Giới thiệu về Kỹ thuật chất lượng thiết kế*
  (`design-quality-engineering-01`) — khung bốn chuyên môn mà kiến trúc
  này triển khai một trong số đó.
- *Truy vết yêu cầu* (`design-quality-engineering-02`) — chính sự phân
  biệt dựa trên quy tắc/ngữ nghĩa mà module Truy vết của tài liệu này
  (§7) triển khai.
- *Phân tích lỗi và phân tích nguyên nhân gốc rễ*
  (`design-quality-engineering-03`) — lược đồ phân loại mà module
  Lỗi/RCA của tài liệu này (§7) triển khai.
