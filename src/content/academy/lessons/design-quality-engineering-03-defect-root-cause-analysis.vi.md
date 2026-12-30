---
title: "Phân tích lỗi và phân tích nguyên nhân gốc rễ"
summary: "Phân loại lỗi theo nguồn gốc (不具合分析) và tìm ra điều thực sự gây ra chúng bằng kỹ thuật 5 Whys và sơ đồ xương cá (根本原因分析) — và biến một nguyên nhân gốc rễ thành một hành động phòng ngừa, chứ không chỉ một bản sửa lỗi một lần."
learningObjectives:
  - "Phân loại một lỗi theo giai đoạn vòng đời nơi nó bắt nguồn (yêu cầu, thiết kế, triển khai, hoặc môi trường) thay vì chỉ theo nơi nó được phát hiện"
  - "Áp dụng kỹ thuật 5 Whys cho một lỗi cụ thể và nhận ra khi nào nó đã đạt đến một nguyên nhân gốc rễ thực sự so với dừng lại quá sớm ở một triệu chứng"
  - "Giải thích sự khác biệt giữa một hành động khắc phục (sửa trường hợp này) và một hành động phòng ngừa (giảm khả năng tái diễn), và đọc một biểu đồ Pareto để ưu tiên nguyên nhân gốc rễ tái diễn nào cần giải quyết trước"
---

*Chỉ là ví dụ hư cấu: Meridian Bank và hệ thống Meridian Loan Origination
được dùng để minh họa, không phải một dự án thực tế. Mọi số liệu được
đưa ra đều mang tính minh họa.*

## Bài toán nghiệp vụ

Một lỗi được báo cáo, một lập trình viên vá triệu chứng cụ thể, ticket
được đóng lại, và ba tháng sau một lỗi trông đáng ngờ giống như vậy xuất
hiện ở một phần khác của cùng hệ thống. Vá một triệu chứng mà không hỏi
*vì sao nó xảy ra* không chỉ có nguy cơ tái diễn — nó đảm bảo rằng bất
cứ khoảng trống thượng nguồn nào đã tạo ra lỗi đầu tiên vẫn đang nằm đó,
sẵn sàng tạo ra lỗi tiếp theo. **Phân tích lỗi** (不具合分析) là việc
phân loại điều gì thực sự đã sai và nó bắt nguồn từ đâu. **Phân tích
nguyên nhân gốc rễ** (根本原因分析) là câu hỏi sâu hơn: không phải "cái
gì đã hỏng," mà "điều gì đã *cho phép* nó hỏng," được trả lời đủ nghiêm
ngặt để một hành động phòng ngừa thực sự có thể theo sau đó.

## Giải thích kiểu Feynman

Một bác sĩ điều trị cơn sốt của bệnh nhân có hai nhiệm vụ rất dễ bị gộp
lại: hạ sốt (triệu chứng), và tìm ra điều gì thực sự gây ra nó — một
nhiễm trùng, một phản ứng tự miễn, một phản ứng với thuốc (nguyên nhân
gốc rễ). Cho bệnh nhân uống thuốc hạ sốt và cho họ về nhà *cảm giác*
giống như đang điều trị vấn đề, và nó thực sự làm giảm triệu chứng —
nhưng nếu nhiễm trùng tiềm ẩn không bao giờ được xác định và điều trị,
cơn sốt (hoặc thứ gì đó tệ hơn) sẽ quay lại. Phân tích lỗi là "chẩn đoán
thực sự là gì, không chỉ là triệu chứng tôi đang thấy." Phân tích nguyên
nhân gốc rễ là "bây giờ hãy truy ngược chẩn đoán đó về điều gì *đã cho
phép* nhiễm trùng bắt đầu ngay từ đầu" — nước bị ô nhiễm, hệ miễn dịch
suy yếu từ một thứ khác, tiếp xúc tại một nguồn đã biết — để *điều đó*
cũng có thể được giải quyết, không chỉ riêng lần phát bệnh này.

## Khái niệm cốt lõi: phân loại theo nguồn gốc, không chỉ theo triệu chứng

Một báo cáo lỗi thường mô tả một triệu chứng ("màn hình phê duyệt khoản
vay hiển thị sai lãi suất"). Nhiệm vụ đầu tiên của phân tích lỗi là phân
loại *lỗi thực sự bắt nguồn từ đâu trong vòng đời*, đây là một câu hỏi
khác với nơi nó được *phát hiện*:

- **Lỗi bắt nguồn từ yêu cầu** — bản thân yêu cầu đã sai, mơ hồ, hoặc bị
  thiếu (ví dụ, yêu cầu chưa bao giờ nêu rõ bảng lãi suất nào áp dụng
  cho một khoản tái cấp vốn so với một khoản vay mới).
- **Lỗi bắt nguồn từ thiết kế** — yêu cầu đúng và rõ ràng, nhưng thiết
  kế đã diễn giải sai hoặc triển khai không đầy đủ nó (ví dụ, sơ đồ
  thành phần của thiết kế chỉ tính đến bảng lãi suất khoản vay mới).
- **Lỗi bắt nguồn từ triển khai** — thiết kế đúng, nhưng mã nguồn không
  khớp với thiết kế (ví dụ, một lập trình viên đã hardcode sai tham
  chiếu bảng dù thiết kế đã chỉ định đúng).
- **Lỗi bắt nguồn từ môi trường/dữ liệu** — yêu cầu, thiết kế, và mã
  nguồn đều đúng, nhưng một vấn đề cấu hình hoặc dữ liệu trong một môi
  trường cụ thể gây ra lỗi (ví dụ, một bảng lãi suất được thiết kế và
  viết mã đúng, nhưng chưa bao giờ được nạp vào môi trường staging).

Sự phân loại này quan trọng vì bản sửa lỗi, và hành động phòng ngừa,
hoàn toàn khác nhau cho mỗi loại. "Lãi suất bị sai" có thể là bất kỳ
loại nào trong bốn loại trên — và hành động khắc phục (sửa trường hợp
này) trông giống nhau trong ngắn hạn cho cả bốn loại, trong khi hành
động phòng ngừa (ngăn nó tái diễn) hoàn toàn khác nhau tùy thuộc vào nó
thực sự là loại nào.

## Kỹ thuật 5 Whys

5 Whys là một cách đơn giản, có kỷ luật để đi từ một triệu chứng đến
một nguyên nhân gốc rễ bằng cách liên tục hỏi "tại sao" — con số năm là
một hướng dẫn, không phải một quy tắc cứng; dừng lại khi bạn đạt đến một
nguyên nhân thực sự có thể hành động được, tiếp tục nếu bạn chưa đạt đến
đó.

**Ví dụ minh họa (hư cấu):**

1. *Vì sao* màn hình phê duyệt khoản vay hiển thị sai lãi suất? — Vì nó
   đọc từ bảng lãi suất "khoản vay mới" cho một đơn tái cấp vốn.
2. *Vì sao* nó đọc từ sai bảng cho một khoản tái cấp vốn? — Vì logic của
   màn hình không có nhánh nào cho loại đơn đăng ký; nó luôn đọc cùng
   một bảng.
3. *Vì sao* logic không có nhánh cho loại đơn đăng ký? — Vì sơ đồ luồng
   dữ liệu của tài liệu thiết kế chỉ hiển thị một tra cứu bảng lãi suất,
   không đề cập đến loại đơn đăng ký như một đầu vào cho nó.
4. *Vì sao* thiết kế không tính đến loại đơn đăng ký? — Vì yêu cầu giới
   thiệu lãi suất riêng cho tái cấp vốn (được thêm vào trong một bản
   sửa đổi sau) chưa bao giờ được liên kết với phần tử thiết kế này
   trong ma trận truy vết (xem Bài 2) — vì vậy nhà thiết kế cập nhật tài
   liệu yêu cầu không có tín hiệu nào cho biết màn hình này cần được
   xem xét lại.
5. *Vì sao* yêu cầu mới chưa bao giờ được liên kết với phần tử thiết kế
   hiện có? — Vì ma trận truy vết của dự án chỉ được duy trì tại thời
   điểm thiết kế ban đầu, không có quy trình để kiểm tra lại các phần tử
   thiết kế bị ảnh hưởng khi một yêu cầu thay đổi sau đó.

"Vì sao" thứ năm đó là một nguyên nhân gốc rễ thực sự: không phải "một
lập trình viên đã mắc lỗi" (một điểm dừng ở cấp triệu chứng, hướng đến
việc đổ lỗi, không dạy được điều gì có thể tái sử dụng), mà là "quy
trình truy vết không có bước kiểm tra lại được kích hoạt bởi các thay
đổi yêu cầu" — một khoảng trống quy trình với một hành động phòng ngừa
cụ thể, có thể triển khai: thêm một bước phân tích tác động bắt buộc
(xem Bài 2) bất cứ khi nào một yêu cầu thay đổi, sử dụng ma trận truy
vết hiện có để xác định mọi phần tử thiết kế có thể cần được xem xét
lại.

**Một kiểu lỗi phổ biến:** dừng lại ở "vì sao" số 2 hoặc số 3 và viết
"thêm một nhánh cho loại đơn đăng ký" như bản sửa lỗi. Đó là một hành
động *khắc phục* hợp lệ cho lỗi cụ thể này — và nó được xuất xưởng mà
không bao giờ giải quyết *vì sao* loại khoảng trống này tiếp tục có thể
xảy ra, đây chính là điểm thực sự của việc thực hiện phân tích nguyên
nhân gốc rễ thay vì chỉ vá mã nguồn.

## Sơ đồ xương cá (Ishikawa)

Trong khi 5 Whys theo một chuỗi nhân quả duy nhất, một **sơ đồ xương cá**
được dùng khi một lỗi có khả năng có nhiều yếu tố đóng góp độc lập đáng
để xem xét cạnh nhau, thường được nhóm thành các hạng mục tiêu chuẩn
(được điều chỉnh ở đây cho bối cảnh phần mềm): **Quy trình** (có một
bước review bị thiếu không?), **Con người** (có một khoảng trống về kỹ
năng hoặc giao tiếp không?), **Công cụ** (công cụ có không bắt được điều
nó lẽ ra nên bắt không?), **Yêu cầu/Thiết kế** (bản thân đặc tả có sai
không?), và **Môi trường** (điều này có đặc thù cho cấu hình hoặc dữ
liệu của một môi trường cụ thể không?). Mỗi hạng mục trở thành một
nhánh tách ra từ một trục trung tâm trỏ vào lỗi, với các yếu tố đóng góp
cụ thể là các xương nhỏ hơn tách ra từ mỗi nhánh. Giá trị không nằm ở
hình dạng của sơ đồ — nó nằm ở kỷ luật kiểm tra mọi hạng mục *trước khi*
chốt vào một nguyên nhân duy nhất, để một lời giải thích trông hiển
nhiên không lấn át một yếu tố đóng góp kém hiển nhiên hơn ở một hạng
mục khác.

## Hành động khắc phục so với hành động phòng ngừa, và ưu tiên hóa Pareto

- **Hành động khắc phục** sửa trường hợp cụ thể: thêm nhánh bị thiếu,
  phát hành một bản vá, đóng ticket.
- **Hành động phòng ngừa** thay đổi quy trình, thực hành thiết kế, hoặc
  công cụ để *loại* lỗi mà trường hợp này thuộc về ít có khả năng tái
  diễn hơn: trong ví dụ ở trên, thêm một bước kiểm tra lại truy vết bắt
  buộc được kích hoạt bởi các thay đổi yêu cầu.

Mọi lỗi đều nhận được một hành động khắc phục. Không phải mọi lỗi đều
biện minh cho việc xây dựng một hành động phòng ngừa mới từ đầu — đó là
nơi một **biểu đồ Pareto** phát huy tác dụng: vẽ biểu đồ các nguyên nhân
gốc rễ của lỗi theo tần suất (hoặc chi phí), sắp xếp giảm dần, với một
đường phần trăm tích lũy chồng lên trên. Mẫu hình "80/20" cổ điển mà
điều này thường tiết lộ (mang tính minh họa, không phải một quy luật tự
nhiên): một số lượng nhỏ các hạng mục nguyên nhân gốc rễ chiếm một tỷ lệ
không cân xứng trong tổng số lỗi. Ưu tiên đầu tư vào hành động phòng
ngừa đối với các cột cao nhất — các nguyên nhân gốc rễ thực sự tái diễn
nhiều nhất, chứ không phải bất kỳ lỗi nào mới nhất trong trí nhớ — là
lợi ích trực tiếp, thực tiễn của việc vẽ một biểu đồ như vậy.

## Ví dụ thực hành / Bài tập

Một báo cáo lỗi hư cấu: *"Hàng đợi review thủ công đôi khi hiển thị một
đơn đăng ký hai lần."* Hãy tự chạy 5 Whys, viết ra từng bước, và chỉ
dừng lại khi bạn đạt đến điều gì đó mà một thay đổi quy trình hoặc thiết
kế thực sự có thể ngăn chặn (không phải "một lập trình viên đã mắc lỗi ở
đâu đó"). Sau đó phân loại nguồn gốc của lỗi (yêu cầu / thiết kế / triển
khai / môi trường) dựa trên nơi chuỗi "vì sao" của bạn thực sự kết thúc
— không dựa trên nơi hàng bị trùng lặp *lần đầu tiên được phát hiện*.

## Câu hỏi kiểm tra

**1. Một ticket được đóng với bản sửa lỗi "đã thêm một kiểm tra null
trước khi logic phát hiện trùng lặp chạy." Đây là một hành động khắc
phục, một hành động phòng ngừa, hay cả hai? Hãy biện minh cho câu trả
lời của bạn.**

*Đáp án:* Đây chỉ là một hành động khắc phục — nó sửa trường hợp cụ thể
(sự crash/trùng lặp mà giá trị null này gây ra) nhưng không nói gì về lý
do vì sao một giá trị null đến được logic đó ngay từ đầu, hay liệu các
đường mã nguồn khác có thể tạo ra cùng điều kiện đó hay không. Một hành
động phòng ngừa sẽ giải quyết nguyên nhân thượng nguồn của giá trị null
(ví dụ, một khoảng trống xác thực sớm hơn trong pipeline) để cùng loại
lỗi đó không thể tái diễn qua một đường mã nguồn khác.

**2. Vì sao kỹ thuật 5 Whys có nguy cơ dừng lại quá sớm ở "một lập trình
viên đã mắc lỗi," và điều gì làm cho một điểm dừng trở thành một nguyên
nhân gốc rễ thực sự thay vì vậy?**

*Đáp án:* "Một lập trình viên đã mắc lỗi" hầu như luôn đúng với bất kỳ
lỗi nào và không giải thích được điều gì có thể tái sử dụng — nó không
nói vì sao hệ thống cho phép lỗi đó đến được sản xuất mà không bị phát
hiện. Một nguyên nhân gốc rễ thực sự xác định một khoảng trống cụ thể,
có thể hành động được trong quy trình, thiết kế, hoặc công cụ mà một
hành động phòng ngừa cụ thể có thể lấp đầy — nếu câu trả lời cho "vì
sao" có thể mô tả gần như bất kỳ lỗi nào trong codebase, nó chưa đi đủ
sâu.

## Những điểm chính cần ghi nhớ

- Phân loại một lỗi theo nơi nó *bắt nguồn* trong vòng đời (yêu cầu /
  thiết kế / triển khai / môi trường) — không chỉ theo nơi nó được phát
  hiện — vì bản sửa lỗi và việc phòng ngừa khác nhau tùy theo nguồn gốc.
- 5 Whys truy vết một triệu chứng về một nguyên nhân gốc rễ thực sự, có
  thể hành động được; một sơ đồ xương cá kiểm tra nhiều hạng mục yếu tố
  đóng góp độc lập cạnh nhau khi có nhiều hơn một nguyên nhân khả dĩ.
  Dừng lại ở "một lập trình viên đã mắc lỗi" là một kiểu lỗi phổ biến
  của 5 Whys, không phải một nguyên nhân gốc rễ thực sự.
- Mọi lỗi đều nhận được một hành động khắc phục; một biểu đồ Pareto của
  các nguyên nhân gốc rễ tái diễn cho bạn biết nguyên nhân nào biện minh
  cho khoản đầu tư lớn hơn của một hành động phòng ngừa, được ưu tiên
  theo tần suất thực tế, không phải mức độ gần đây.

## Tài liệu tham khảo

- Ishikawa, K. (1985). *What Is Total Quality Control? The Japanese Way.*
  Prentice-Hall — nguồn gốc của sơ đồ xương cá (Ishikawa) được tham
  chiếu ở trên.
- Ohno, T. — kỹ thuật "5 Whys" của Hệ thống sản xuất Toyota, được ghi
  chép rộng rãi như một phương pháp phân tích nguyên nhân gốc rễ được
  điều chỉnh ở đây cho bối cảnh lỗi phần mềm.
- Juran, J.M. — ứng dụng của nguyên lý Pareto vào quản lý chất lượng,
  được tham chiếu cho lập luận ưu tiên theo tần suất ở trên.

## Nội dung liên quan

- Bài 1 — *Giới thiệu về Kỹ thuật chất lượng thiết kế*
  (`design-quality-engineering-01`): khung bốn chuyên môn mà chuyên môn
  lỗi/nguyên nhân gốc rễ của bài học này là một phần.
- Bài 2 — *Truy vết yêu cầu* (`design-quality-engineering-02`): khoảng
  trống truy vết mà ví dụ 5 Whys đã làm ở trên truy ngược về — hai bài
  học kết nối trực tiếp với nhau.
- **Bảng điều khiển Phân tích lỗi & Nguyên nhân gốc rễ** trên AI Design
  Quality Platform (`/lab/design-quality-platform`): một công cụ phân
  loại và biểu đồ Pareto dựa trên quy tắc đang hoạt động, sử dụng các
  hạng mục được mô tả trong bài học này.

## Năng lực liên quan

Kiến trúc hệ thống & giải pháp · Trí tuệ nhân tạo
