---
title: "Truy vết yêu cầu"
summary: "Xây dựng và đọc một Ma trận truy vết yêu cầu (RTM) — cách chứng minh mọi yêu cầu đều có nơi để đi và mọi phần tử thiết kế/kiểm thử đều có lý do để tồn tại, và một công cụ kiểm tra truy vết dựa trên quy tắc có thể và không thể tự động hóa những gì."
learningObjectives:
  - "Giải thích Ma trận truy vết yêu cầu (RTM) là gì và ba loại liên kết nó ghi lại: yêu cầu→thiết kế, yêu cầu→kiểm thử, và (ngược dòng) thiết kế→yêu cầu"
  - "Xác định hai kiểu lỗi mà một RTM được xây dựng để bắt — một yêu cầu mồ côi và một phần tử thiết kế/kiểm thử mồ côi — và vì sao mỗi kiểu là một rủi ro thực sự, không phải một bài tập giấy tờ"
  - "Mô tả những gì một công cụ kiểm tra truy vết dựa trên quy tắc có thể xác minh tự động (tính đầy đủ về mặt cấu trúc của các liên kết) so với những gì vẫn cần một người review là con người (liệu một liên kết có đúng về mặt ngữ nghĩa hay không)"
---

*Chỉ là ví dụ hư cấu: Meridian Bank và hệ thống Meridian Loan Origination
được dùng để minh họa, không phải một dự án thực tế. Mọi số liệu được
đưa ra đều mang tính minh họa.*

## Bài toán nghiệp vụ

Một dự án có thể có một tài liệu yêu cầu hoàn chỉnh, một tài liệu thiết
kế hoàn chỉnh, và một kế hoạch kiểm thử hoàn chỉnh — và vẫn xuất xưởng
với một khoảng trống, vì không có gì từng kiểm tra xem ba tài liệu đó có
thực sự thống nhất về những gì tồn tại hay không. Một yêu cầu có thể
được viết ra và đơn giản là không bao giờ được một phần tử thiết kế nào
tiếp nhận (nó âm thầm rơi xuống — không ai quyết định bỏ nó, nó chỉ đơn
giản là chưa bao giờ được liên kết với bất cứ thứ gì). Một phần tử thiết
kế có thể tồn tại mà không yêu cầu nào yêu cầu nó (phạm vi bị lấn dần mà
không ai nhận ra nó không được biện minh bởi bất cứ điều gì). **Truy vết
yêu cầu** là thực hành — và sản phẩm — làm cho cả hai kiểu lỗi đó hiển
hiện thay vì âm thầm.

## Giải thích kiểu Feynman

Hãy hình dung một sơ đồ chỗ ngồi đám cưới được đối chiếu chéo với danh
sách khách mời. Danh sách khách mời nói ai đã được mời. Sơ đồ chỗ ngồi
nói ai có một chỗ ngồi. Nếu bạn chỉ nhìn vào một trong hai tài liệu, bạn
không thể biết liệu mọi người được mời có chỗ ngồi hay không, hay liệu
có một chỗ ngồi thừa cho ai đó chưa bao giờ được mời. Ngay khi bạn đặt
hai tài liệu cạnh nhau — một bảng hai cột, tên người được mời bên cạnh
chỗ ngồi được gán — bất kỳ sự không khớp nào trở nên hiển hiện ngay lập
tức: một ô chỗ ngồi trống bên cạnh một cái tên (một yêu cầu mồ côi, được
mời nhưng không có chỗ ngồi), hoặc một chỗ ngồi với một cái tên mà danh
sách khách mời không có (một phần tử thiết kế mồ côi, có chỗ ngồi nhưng
chưa bao giờ được mời). Một Ma trận truy vết yêu cầu chính xác là bảng
đối chiếu cạnh nhau đó, cho các yêu cầu và các phần tử thiết kế/kiểm thử
được dự định để thỏa mãn chúng.

## Khái niệm cốt lõi: Ma trận truy vết yêu cầu (RTM)

Một RTM là một bảng với (tối thiểu) các cột sau:

| Mã yêu cầu | Tóm tắt yêu cầu | Phần tử thiết kế | Trường hợp kiểm thử | Trạng thái |
|---|---|---|---|---|

Ba chiều liên kết khác nhau là quan trọng, và mỗi chiều bắt một khoảng
trống khác nhau:

1. **Truy vết xuôi (yêu cầu → thiết kế):** mỗi yêu cầu nên liên kết đến
   ít nhất một phần tử thiết kế triển khai nó. Một yêu cầu với ô phần tử
   thiết kế trống là một **yêu cầu mồ côi** — nó đã được viết ra và sau
   đó âm thầm không bao giờ được thiết kế cho.
2. **Truy vết xuôi (yêu cầu → kiểm thử):** mỗi yêu cầu nên liên kết đến
   ít nhất một trường hợp kiểm thử xác minh nó. Một yêu cầu có độ phủ
   thiết kế nhưng không có độ phủ kiểm thử có thể được xây dựng và vẫn
   xuất xưởng mà chưa được xác minh.
3. **Truy vết ngược (thiết kế → yêu cầu):** mỗi phần tử thiết kế nên
   liên kết ngược về ít nhất một yêu cầu biện minh cho nó. Một phần tử
   thiết kế không có yêu cầu nào trỏ đến nó là một **phần tử thiết kế mồ
   côi** — phạm vi tồn tại mà không ai quyết định, trên hồ sơ, rằng nó
   nên tồn tại.

Một RTM khỏe mạnh có **không có phần tử mồ côi ở bất kỳ chiều nào** —
không phải vì mọi dự án đều không có lỗi, mà vì mọi mảnh phạm vi, ở cả
hai chiều, đều được giải trình và truy vết được về một quyết định ai đó
đã đưa ra.

## Những gì một công cụ kiểm tra dựa trên quy tắc có thể và không thể xác minh

Đây là sự phân biệt trung thực, quan trọng mà bài học này tồn tại để
làm rõ:

**Một công cụ kiểm tra truy vết dựa trên quy tắc CÓ THỂ xác minh, một
cách máy móc và đáng tin cậy:**
- Mọi mã yêu cầu được tham chiếu trong tài liệu thiết kế thực sự tồn tại
  trong tài liệu yêu cầu (không có tham chiếu lơ lửng đến một yêu cầu đã
  bị xóa hoặc đổi số).
- Mọi yêu cầu có ít nhất một mục không trống trong các cột phần tử thiết
  kế và trường hợp kiểm thử (tính đầy đủ về cấu trúc — không có gì bị
  bỏ trống).
- Mọi mã phần tử thiết kế được tham chiếu ở bất kỳ đâu đều truy vết
  ngược về ít nhất một mã yêu cầu thật (không có phần tử thiết kế mồ
  côi).
- Không có mã yêu cầu hay mã phần tử thiết kế nào bị trùng lặp ở nơi
  không nên có (tính toàn vẹn dữ liệu, không phải ý nghĩa).

**Một công cụ kiểm tra dựa trên quy tắc KHÔNG THỂ xác minh** — và đây
chính xác là nơi phán đoán của một người review là con người vẫn cần
thiết:
- Liệu một phần tử thiết kế cho trước có *thực sự, đúng đắn* triển khai
  yêu cầu nó được liên kết đến hay không, hay chỉ được liên kết với nó
  do nhầm lẫn hoặc một cách hời hợt.
- Liệu một trường hợp kiểm thử có *thực sự* kiểm tra hành vi mà yêu cầu
  mô tả hay không, hay chỉ đơn giản là chia sẻ một từ khóa với nó.
- Liệu một yêu cầu truy vết gọn gàng đến một phần tử thiết kế có *bản
  thân nó* vẫn đúng hay không — truy vết chứng minh liên kết tồn tại,
  không phải những thứ được liên kết là đúng.

Nói cách khác: một công cụ kiểm tra truy vết dựa trên quy tắc chứng
minh ma trận **đầy đủ về mặt cấu trúc** (không có gì thiếu một liên
kết). Nó không thể chứng minh ma trận **đúng về mặt ngữ nghĩa** (mỗi
liên kết đúng nghĩa như nó tuyên bố). Cả hai đều quan trọng; chỉ cái đầu
tiên mới có thể được kiểm tra bởi một cỗ máy ngày nay mà không cần con
người trong vòng lặp.

## RTM minh họa: Meridian Loan Origination (trích đoạn)

**Ví dụ hư cấu**, chỉ nhằm mục đích minh họa:

| Mã YC | Tóm tắt yêu cầu | Phần tử thiết kế | Trường hợp kiểm thử | Trạng thái |
|---|---|---|---|---|
| REQ-014 | Tính DTI và đánh dấu >43% để review thủ công | DES-Loan-07 (bộ tính DTI), DES-Loan-09 (hàng đợi review) | TC-114, TC-115 | Đã truy vết |
| REQ-015 | Lưu nguồn thu nhập của người nộp đơn để kiểm toán | DES-Loan-07 | *(không có)* | **Mồ côi — không có trường hợp kiểm thử** |
| REQ-016 | *(không có — đã bị xóa trong phiên bản 2 của yêu cầu)* | DES-Loan-12 (màn hình miễn phí dịch vụ cũ) | TC-130 | **Phần tử thiết kế mồ côi** |

Đọc trích đoạn này theo cách một công cụ kiểm tra dựa trên quy tắc sẽ
đọc: REQ-014 đã được truy vết đầy đủ (đạt). REQ-015 có một phần tử
thiết kế nhưng cột trường hợp kiểm thử trống — được đánh dấu là một
khoảng trống truy vết xuôi: nó có thể được xây dựng, nhưng không có gì
trong kế hoạch kiểm thử sẽ bắt được một hồi quy trong đó. DES-Loan-12
tham chiếu một mã yêu cầu (REQ-016) mà công cụ kiểm tra không thể tìm
thấy trong tài liệu yêu cầu hiện tại — được đánh dấu là một phần tử
thiết kế mồ côi, kiểu phạm vi không được ghi chép thường sót lại từ một
phiên bản yêu cầu trước đó sau khi bản thân yêu cầu đó bị gỡ bỏ hoặc
đánh số lại.

Nhiệm vụ của một người review là con người với hai cờ này khác nhau
trong mỗi trường hợp: với REQ-015, quyết định trường hợp kiểm thử nào
thực sự cần thiết và thêm nó vào. Với DES-Loan-12, quyết định — đây là
một phán đoán mà một quy tắc không thể đưa ra — liệu màn hình miễn phí
dịch vụ có thực sự vẫn cần thiết hay không (và nên được liên kết lại với
bất kỳ yêu cầu nào hiện đang bao phủ nó) hay liệu nó là phạm vi sót lại
thực sự nên được gỡ bỏ.

## Phân tích tác động thay đổi — lợi ích thực tiễn của truy vết

Giá trị vận hành thực sự của RTM thể hiện rõ khi một yêu cầu thay đổi
giữa chừng dự án. Không có truy vết, câu hỏi "việc thay đổi ngưỡng 43%
của REQ-014 thực sự chạm đến những gì?" đòi hỏi ai đó phải nhớ hoặc tìm
kiếm lại toàn bộ thiết kế và bộ kiểm thử. Với truy vết, câu trả lời là
một tra cứu trực tiếp: DES-Loan-07, DES-Loan-09, TC-114, và TC-115 —
và không có gì khác, với sự tự tin, vì ma trận chính là thứ khẳng định
tính đầy đủ đó. Đây là **phân tích tác động thay đổi** (影響分析 — ảnh
hưởng phân tích): sử dụng các liên kết truy vết đã có sẵn trên hồ sơ để
xác định phạm vi chính xác những gì một thay đổi chạm đến, thay vì khám
phá lại từ đầu mỗi lần. Một công cụ dựa trên quy tắc có thể tính toán
tra cứu này ngay lập tức; một con người vẫn quyết định thực sự nên làm
gì với mỗi phần tử bị chạm đến.

## Ví dụ thực hành / Bài tập

Cho đoạn trích hai hàng này của một RTM hư cấu:

| Mã YC | Tóm tắt yêu cầu | Phần tử thiết kế | Trường hợp kiểm thử |
|---|---|---|---|
| REQ-022 | Hệ thống phải ghi log mọi lần ghi đè thủ công kèm mã người review và dấu thời gian | DES-Audit-03 | *(trống)* |
| REQ-023 | *(trống — không có yêu cầu nào như vậy tồn tại)* | DES-Audit-04 | TC-201 |

(1) Nêu tên khoảng trống truy vết cụ thể trong mỗi hàng. (2) Với khoảng
trống của REQ-022, viết một mô tả trường hợp kiểm thử sẽ lấp đầy nó. (3)
Với khoảng trống của DES-Audit-04, nêu một điều mà một công cụ kiểm tra
dựa trên quy tắc có thể cho bạn biết về nó, và một điều nó không thể.

## Câu hỏi kiểm tra

**1. Một yêu cầu truy vết đến một phần tử thiết kế và một trường hợp
kiểm thử mà không có khoảng trống nào hiển thị ở bất kỳ đâu trong ma
trận. Điều đó có chứng minh yêu cầu được triển khai đúng hay không? Vì
sao?**

*Đáp án:* Không. Ma trận chứng minh các liên kết tồn tại (tính đầy đủ về
cấu trúc), không phải rằng phần tử thiết kế triển khai đúng ý định thực
sự của yêu cầu, hay rằng trường hợp kiểm thử thực sự kiểm tra đúng hành
vi (tính đúng về ngữ nghĩa). Một người review là con người vẫn phải
kiểm tra rằng nội dung của mỗi mục được liên kết thực sự thỏa mãn những
gì nó được liên kết đến.

**2. Vì sao một phần tử thiết kế mồ côi (một phần tử không có yêu cầu
nào truy vết ngược về nó) được coi là một phát hiện thực sự thay vì một
thủ tục vô hại?**

*Đáp án:* Nó đại diện cho phạm vi tồn tại trong hệ thống mà không có
quyết định nào được ghi lại rằng nó nên tồn tại — nó có thể hợp pháp
nhưng chưa được ghi chép (một bước liên kết bị bỏ sót), sót lại từ một
yêu cầu đã bị gỡ bỏ (phạm vi chết mà không ai quyết định xóa), hoặc
trong trường hợp xấu nhất là chức năng không được phép mà không ai
review. Truy vết làm cho nó hiển hiện để một con người có thể quyết
định nó thực sự là cái nào trong số đó, thay vì nó tiếp tục ẩn mình.

## Những điểm chính cần ghi nhớ

- Một RTM ghi lại ba chiều liên kết — yêu cầu→thiết kế, yêu cầu→kiểm
  thử, và thiết kế→yêu cầu — và một ma trận khỏe mạnh không có khoảng
  trống chưa được giải thích (phần tử mồ côi) ở bất kỳ chiều nào.
- Một công cụ kiểm tra dựa trên quy tắc xác minh đáng tin cậy tính đầy
  đủ về cấu trúc (mọi liên kết hiện diện, mọi mã được tham chiếu là
  thật) nhưng không thể xác minh tính đúng về ngữ nghĩa (mỗi liên kết
  đúng nghĩa như nó tuyên bố) — sự phân tách đó là tuyên bố trung thực
  trung tâm của bài học này.
- Lợi ích thực tiễn của truy vết là phân tích tác động thay đổi nhanh,
  đáng tin cậy: biết chính xác một thay đổi yêu cầu chạm đến những gì,
  mà không cần khám phá lại bằng trí nhớ hay tìm kiếm thủ công mỗi lần.

## Tài liệu tham khảo

- IEEE 830 / IEEE 29148 — các tiêu chuẩn đặc tả yêu cầu tham chiếu truy
  vết như một đặc điểm chất lượng cốt lõi của một tài liệu yêu cầu.
- INCOSE Systems Engineering Handbook — truy vết như một thực hành kỹ
  thuật hệ thống, bao gồm xác minh truy vết hai chiều (xuôi và ngược).
- Gotel, O. & Finkelstein, A. (1994). *An Analysis of the Requirements
  Traceability Problem.* Proceedings of IEEE International Conference
  on Requirements Engineering — một cách xử lý học thuật nền tảng về vì
  sao truy vết khó hơn trong thực tế so với bảng ở trên thể hiện.

## Nội dung liên quan

- Bài 1 — *Giới thiệu về Kỹ thuật chất lượng thiết kế*
  (`design-quality-engineering-01`): khung bốn chuyên môn mà chuyên môn
  truy vết của bài học này là một phần.
- Bài 3 — *Phân tích lỗi và phân tích nguyên nhân gốc rễ*
  (`design-quality-engineering-03`): nên làm gì khi một khoảng trống
  như những khoảng trống ở trên bị phát hiện *sau khi* thứ gì đó đã
  xuất xưởng thay vì trong lúc review.
- **Module Ma trận truy vết yêu cầu** trên AI Design Quality Platform
  (`/lab/design-quality-platform`): một triển khai dựa trên quy tắc
  đang hoạt động của các kiểm tra cấu trúc được mô tả trong bài học
  này.

## Năng lực liên quan

Kiến trúc hệ thống & giải pháp
