# ARCH-003 — Kiến trúc Review Tài liệu Thiết kế bằng AI

**Trạng thái: Đã có nội dung — được công khai vào Thư viện Kiến trúc với tên ARCH-003**
(đợt Phát triển Chiến lược 2027, được viết mới cho đợt này). Chỉ là ví
dụ hư cấu/minh họa ("Meridian Bank" không phải một tổ chức có thật). Mọi
mục tiêu số liệu trong tài liệu này đều được dán nhãn rõ ràng là
**mang tính minh họa**. Tài liệu này mở rộng cụ thể "module quy tắc Tính
nhất quán thiết kế" của ARCH-001 §7 thành hình dạng tham chiếu đầy đủ của
riêng nó, vì việc review tài liệu thiết kế là một chủ đề đủ lớn để xứng
đáng có tài liệu kiến trúc riêng thay vì chỉ còn lại một gạch đầu dòng.

## 1. Tóm tắt

Một kiến trúc tham chiếu để review một tài liệu thiết kế hệ thống về
**tính nhất quán nội bộ** và **độ phủ yêu cầu** — không phải về chất
lượng thẩm mỹ hay văn phong. Câu hỏi trung tâm mà kiến trúc này trả lời
một cách máy móc: mọi thành phần mà tài liệu này *tham chiếu* đến có
cũng xuất hiện trong danh sách thành phần của chính nó không, và mọi
tuyên bố mà tài liệu đưa ra về luồng dữ liệu có giữ tính nhất quán với
chính nó từ mục này sang mục khác không? Một người review là con người
vẫn phán đoán liệu thiết kế có *tốt* hay không; kiến trúc này chỉ phán
đoán liệu tài liệu thiết kế có *tự nhất quán và truy vết được* hay
không.

## 2. Bối cảnh Nghiệp vụ & Phát biểu Bài toán

Một tài liệu thiết kế thường được viết theo từng phần — một thành phần
được thêm vào trong sơ đồ của một mục và không bao giờ được bổ sung
ngược lại vào danh sách thành phần của chính tài liệu; một mô tả luồng
dữ liệu ở §6 âm thầm khác với những gì mô tả trình tự ở §8 nói về cùng
luồng đó sau khi một chỉnh sửa ở một mục không được phản ánh ở mục kia.
Đây không phải là những khiếm khuyết thiết kế tinh vi đòi hỏi phán đoán
chuyên gia — chúng là những điểm không nhất quán nội bộ mà một người
review cẩn thận về nguyên tắc luôn có thể bắt được, nhưng trên thực tế
bắt được ít thường xuyên hơn so với một kiểm tra máy móc, có hệ thống,
không biết mệt mỏi.

## 3. Phạm vi và Những gì không thuộc phạm vi

**Trong phạm vi:** phân tích cấu trúc danh sách thành phần đã khai báo
của một tài liệu thiết kế, các tham chiếu chéo đến các thành phần đó ở
nơi khác trong tài liệu, và tính nhất quán của mô tả một mã yêu cầu qua
mọi nơi nó được đề cập. **Ngoài phạm vi:** phán đoán liệu bản thân thiết
kế có hợp lý về mặt kiến trúc, có hiệu năng tốt, hay được lựa chọn tốt
hay không — đó chính xác là những phán đoán mà Bài học Academy 1 dành
riêng cho một người review là con người, và kiến trúc này không nỗ lực
tự động hóa chúng.

## 4. Yêu cầu Chức năng

- Hệ thống phải trích xuất danh sách thành phần đã khai báo của một tài
  liệu thiết kế từ một mục có cấu trúc (ví dụ, một tiêu đề "Phân rã
  Thành phần," khớp với chính quy ước §7 của tài liệu này) và so sánh nó
  với mọi tên thành phần được tham chiếu trong văn xuôi ở nơi khác trong
  tài liệu.
- Hệ thống phải đánh dấu một thành phần được tham chiếu trong văn xuôi
  nhưng vắng mặt trong danh sách đã khai báo (một **tham chiếu chưa khai
  báo**) và một thành phần đã khai báo nhưng không bao giờ được tham
  chiếu ở nơi khác (một **khai báo mồ côi** — có thể là phạm vi đã bị bỏ,
  có thể chỉ là chưa được diễn giải thêm).
- Hệ thống phải đánh dấu hai mục tham chiếu cùng một mã yêu cầu với các
  mô tả sử dụng các ngưỡng hoặc điều kiện khác biệt đáng kể đối với nó
  (một **xung đột tính nhất quán**), sử dụng khớp mẫu đơn giản (ví dụ,
  hai ngưỡng số khác nhau gắn với cùng một mã yêu cầu), không phải sự
  hiểu biết về ngữ nghĩa của ý nghĩa văn xuôi.
- Hệ thống không bao giờ được thay đổi tài liệu nguồn — mọi đầu ra là
  một phát hiện với một vị trí, không bao giờ là một chỉnh sửa (cùng
  quy tắc không thể thương lượng như ARCH-001 §12).

## 5. Yêu cầu Phi chức năng (mang tính minh họa)

- **Khả năng giải thích:** mọi phát hiện nêu tên mục/mẫu dòng chính xác
  đã kích hoạt nó.
- **Tính tất định:** văn bản tài liệu giống hệt nhau luôn tạo ra các phát
  hiện giống hệt nhau.
- **Không tuyên bố sai về sự hiểu biết ngữ nghĩa:** đầu ra của chính hệ
  thống không bao giờ được diễn đạt một phát hiện là "thiết kế này sai"
  — chỉ là "tham chiếu chéo cụ thể này không thể được giải quyết," giữ
  cho hệ thống trung thực về những gì nó thực sự đã kiểm tra.

## 6. Tổng quan Kiến trúc

Một **trình phân tích tài liệu** biến văn bản tài liệu thiết kế thô
thành một dạng có cấu trúc: một danh sách thành phần đã khai báo, một
tập hợp các lần đề cập thành phần trong văn xuôi (kèm vị trí), và một
tập hợp các lần đề cập mã yêu cầu (với văn bản xung quanh được xử lý
như "tuyên bố" của lần đề cập đó). Một **engine tính nhất quán** sau đó
chạy ba kiểm tra từ §4 đối chiếu với dạng có cấu trúc đó và phát ra các
phát hiện. Không có LLM nào tham gia — xem §15 để biết tại sao đó là một
lựa chọn có chủ đích cho đợt này, không phải một sơ suất.

## 7. Phân rã Thành phần

- **Trình phân tích tài liệu** — một trình phân tích văn bản nhận biết
  tiêu đề, dựa trên mẫu (không phải một hệ thống NLP tổng quát) nhận
  diện cấu trúc đã khai báo của chính tài liệu (các tiêu đề như "Phân rã
  Thành phần," các tên thành phần dạng danh sách gạch đầu dòng) để xây
  dựng dạng có cấu trúc mà engine tính nhất quán cần.
- **Trình kiểm tra tham chiếu chéo thành phần** — so sánh danh sách
  thành phần đã khai báo với mọi lần đề cập khác của một token có tên
  tương tự trong nội dung tài liệu.
- **Trình kiểm tra tính nhất quán mã yêu cầu** — nhóm mọi lần đề cập của
  cùng một token mã yêu cầu (ví dụ, "REQ-014") qua toàn bộ tài liệu và
  đánh dấu một sự không khớp số/ngưỡng giữa bất kỳ hai lần đề cập nào.
- **Trình render phát hiện** — định dạng mọi phát hiện với tên quy tắc,
  vị trí, và các đoạn văn bản xung đột cụ thể cạnh nhau, để một người
  review là con người có thể phán đoán xung đột thực sự trực tiếp thay
  vì tin vào bản tóm tắt của công cụ về nó.

## 8. Luồng Dữ liệu

Văn bản tài liệu thiết kế được gửi lên (dán vào, trong MVP) → được phân
tích thành dạng có cấu trúc → cả hai trình kiểm tra chạy độc lập đối
chiếu với dạng có cấu trúc đó → các phát hiện được hợp nhất thành một
danh sách, mỗi phát hiện mang theo quy tắc kích hoạt và các đoạn văn
bản chính xác liên quan → được render cho người review với các đoạn
xung đột được hiển thị cùng nhau để chính việc đọc của người review,
không phải sự diễn giải của công cụ, là thứ giải quyết phát hiện đó.

## 9. Sơ đồ Kiến trúc

*(Sơ đồ ASCII dưới đây giữ nguyên bằng tiếng Anh để bảo toàn cấu trúc
đường kẻ/căn chỉnh — xem mục "Luồng Dữ liệu" ở trên để có diễn giải đầy
đủ bằng tiếng Việt.)*

```
  Design document text (pasted)
            │
            ▼
   ┌─────────────────┐
   │  Document Parser  │  →  declared component list
   │  (heading/pattern │  →  prose component mentions (+location)
   │   aware, no LLM)  │  →  requirement-ID mentions (+surrounding text)
   └────────┬──────────┘
            │
    ┌───────┴────────┐
    ▼                ▼
Component        Requirement-ID
cross-reference   consistency
checker           checker
    │                │
    └───────┬────────┘
            ▼
     Finding Renderer (rule name + location +
     conflicting spans shown side by side —
     never a bare "inconsistent" verdict)
            │
            ▼
     Human reviewer judges the actual conflict
     (the tool shows; it does not decide)
```

## 10. Các Quyết định Thiết kế Chính và Sự đánh đổi

- **Phân tích dựa trên mẫu thay vì một mô hình hiểu tài liệu NLP/LLM đầy
  đủ** — tốn khả năng bắt một xung đột được diễn đạt trong hai cấu trúc
  câu rất khác nhau mà một con người sẽ rõ ràng nhận ra là cùng một
  tuyên bố; đổi lấy tính tất định hoàn toàn, không phụ thuộc bên ngoài
  nào, và một hệ thống mà các hạn chế của nó dễ nêu rõ một cách chính
  xác (danh sách phạm vi của §4) thay vì khó mô tả đặc điểm.
- **Hiển thị các đoạn xung đột cạnh nhau thay vì một diễn giải bằng ngôn
  ngữ tự nhiên được tạo ra về xung đột** — tốn một phần trình bày kém
  bóng bẩy hơn một chút; đổi lấy việc loại bỏ toàn bộ một hạng mục rủi ro
  (một diễn giải được tạo ra trình bày sai lệch một cách tinh vi những gì
  các đoạn văn bản thực sự nói) theo cấu trúc.

## 11. Các Cân nhắc Bảo mật và Tuân thủ

Cùng lập trường như ARCH-001 §11: không văn bản tài liệu thiết kế nào
được lưu giữ hoặc gửi đến một API bên thứ ba trong đợt này; toàn bộ xử
lý là khớp mẫu cục bộ. Vì các tài liệu thiết kế có thể chứa chi tiết
kiến trúc thực sự nhạy cảm cho một tổ chức thực tế, đây là một thuộc
tính có ý nghĩa cần giữ lại, không phải một thuộc tính ngẫu nhiên — bất
kỳ việc thêm một lệnh gọi mô hình bên ngoài nào trong tương lai (§15) sẽ
cần đợt review xử lý dữ liệu rõ ràng của riêng nó trước khi bất kỳ tài
liệu thiết kế thực tế nào nên được dán vào đó.

## 12. Quản trị và Các điểm kiểm soát Con người trong Vòng lặp

Quy tắc không thể thương lượng giống hệt như ARCH-001 §12: mọi phát
hiện là một đề xuất cho một người review là con người. Kiến trúc này
thêm một ràng buộc nữa cụ thể cho việc review tài liệu thiết kế: một
phát hiện phải luôn hiển thị văn bản xung đột thực tế, không bao giờ
chỉ là một bản tóm tắt diễn giải lại của nó — để phán đoán của người
review được áp dụng lên tài liệu nguồn thực sự, không phải lên bản phát
biểu lại có khả năng mất thông tin của công cụ.

## 13. Các Cân nhắc về Khả năng mở rộng và Độ tin cậy

Trình phân tích và cả hai trình kiểm tra là các hàm thuần túy không
trạng thái trên văn bản của một tài liệu đơn lẻ, nên việc xử lý một tài
liệu không phụ thuộc vào bất kỳ tài liệu nào khác — nhiều tài liệu có
thể được kiểm tra đồng thời mà không có trạng thái chia sẻ nào cần điều
phối, và một lỗi trên một tài liệu không thể ảnh hưởng đến tài liệu
khác.

## 14. Các Kiểu lỗi và Biện pháp Giảm thiểu

- **Trình phân tích không nhận diện được cấu trúc tiêu đề của một tài
  liệu** (ví dụ, nó không sử dụng "Phân rã Thành phần" làm tiêu đề) —
  được giảm thiểu bằng việc báo lỗi rõ ràng ("không thể xác định được
  danh sách thành phần đã khai báo — kiểm tra này đã bị bỏ qua") thay vì
  âm thầm tiếp tục với một danh sách thành phần trống, điều sẽ tạo ra
  một loạt các phát hiện "tham chiếu chưa khai báo" sai.
- **Một false positive thực sự** (hai lần đề cập cùng một mã yêu cầu bị
  đánh dấu là không nhất quán trong khi chúng thực ra đang mô tả hai
  khía cạnh khác nhau, không phải một xung đột thực sự) — được giảm
  thiểu bằng việc luôn hiển thị cả hai đoạn văn bản đầy đủ cùng nhau, để
  một người review có thể bỏ qua nó trong vài giây với ngữ cảnh thực tế
  hiển thị rõ ràng.

## 15. Trạng thái, Câu hỏi mở, và Cải tiến trong Tương lai

**Trạng thái:** trình phân tích tài liệu và cả hai trình kiểm tra được
mô tả trong §7 đã được triển khai và xuất xưởng trong đợt này như module
Trình kiểm tra Tính nhất quán Thiết kế của MVP Nền tảng Chất lượng Thiết
kế AI (`/lab/design-quality-platform`). **Câu hỏi mở:** liệu một lớp có
AI hỗ trợ trong tương lai có nên cố gắng phát hiện xung đột ngữ nghĩa
thực sự hay không (bắt cùng một tuyên bố được diễn đạt theo hai cách
khác nhau) — và nếu có, độ tự tin của nó sẽ được hiển thị như thế nào một
cách tách biệt rõ ràng với các phát hiện tất định của tài liệu này, để
hai thứ không bao giờ bị nhầm lẫn về mặt hình ảnh (cùng câu hỏi mở mà
ARCH-001 §15 đặt ra cho bộ điều hợp tương lai của chính nó). **Cải tiến
trong tương lai:** hỗ trợ cho các quy ước tiêu đề hiện có của một tài
liệu vượt ra ngoài bộ mẫu hiện tại; một danh sách "từ đồng nghĩa đã biết"
có thể cấu hình của các tên thành phần để giảm các cờ tham chiếu-chưa-
khai-báo sai cho các tài liệu có cách đặt tên không nhất quán nhưng có
chủ đích.

## Bài học Academy liên quan

- *Giới thiệu về Kỹ thuật chất lượng thiết kế*
  (`design-quality-engineering-01`) — sự phân biệt dựa trên quy tắc/có
  AI hỗ trợ mà tài liệu này áp dụng xuyên suốt.
- *Truy vết yêu cầu* (`design-quality-engineering-02`) — chuyên môn
  đồng hành với tính nhất quán thiết kế; module Truy vết của ARCH-001
  triển khai trực tiếp bài học đó.

## Kiến trúc liên quan

- ARCH-001 *Kiến trúc Nền tảng Chất lượng Thiết kế AI* — kiến trúc nền
  tảng cha mà module của tài liệu này nằm bên trong.
