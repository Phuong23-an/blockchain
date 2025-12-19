// Danh sách câu hỏi trung bình (100 câu đầu)
const easyQuestions = [
   {
  question: "Tìm câu thiếu nội dung nhất về vai trò của thực tiễn đối với nhận thức",
  answers: [
    { text: "Là cơ sở, mục đích, động lực chủ yếu và trực tiếp của nhận thức và là tiêu chuẩn của chân lý", correct: false },
    { text: "Là nguồn gốc, cơ sở, mục đích của nhận thức", correct: false },
    { text: "Là mục đích, cơ sở, động lực của nhận thức và làm tiêu chuẩn cho kinh nghiệm", correct: false },
    { text: "Thước đo để phát hiện sự đúng sai của cảm giác, của kinh nghiệm và của lý luận", correct: true }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm trong các luận điểm sau",
  answers: [
    { text: "Chân lý là tri thức phản ánh đúng hiện thực khách quan và đã được thực tiễn kiểm nghiệm", correct: false },
    { text: "Giới động vật và thực vật hoàn toàn tách rời nhau, không có nguồn gốc chung", correct: false },
    { text: "Sự phát huy tính năng động chủ quan của con người muốn có hiệu quả phải dựa vào cơ sở vật chất", correct: false },
    { text: "Chân lý chỉ tồn tại trong nhận thức con người, nội dung chân lý do chủ quan con người tạo ra", correct: true }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm trong các luận điểm sau",
  answers: [
    { text: "Không có lý luận thì hoạt động thực tiễn của con người mò mẫm, mất phương hướng, lý luận phải có trước và không phụ thuộc vào thực tiễn", correct: true },
    { text: "Sự phát huy tính năng động chủ quan của con người phải dựa vào cơ sở vật chất", correct: false },
    { text: "Mọi tri thức dù trực tiếp hay gián tiếp đều bắt nguồn từ thực tiễn", correct: false },
    { text: "Động vật và thực vật hoàn toàn khác nhau, không có nguồn gốc chung", correct: false }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thuộc lập trường Duy vật biện chứng trong các luận điểm sau",
  answers: [
    { text: "Thế giới tồn tại khách quan, còn quy luật vận động và phát triển do ý thức con người tạo ra", correct: false },
    { text: "Phát triển là quá trình tiến bộ theo đường thẳng", correct: false },
    { text: "Mỗi chân lý khoa học dù có tính tương đối vẫn chứa đựng yếu tố của chân lý tuyệt đối", correct: true },
    { text: "Vật chất là thực tại tồn tại phụ thuộc vào cảm giác của con người", correct: false }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thuộc lập trường Duy vật siêu hình trong các luận điểm sau",
  answers: [
    { text: "Mâu thuẫn là nguồn gốc, động lực của mọi sự vận động và phát triển", correct: false },
    { text: "Phủ định của phủ định là sự loại bỏ hoàn toàn sự vật cũ", correct: true },
    { text: "Nhân quả là mối liên hệ có tính chủ quan do con người xác lập", correct: false },
    { text: "Nhận thức chỉ là phức hợp cảm giác của con người", correct: false }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thuộc lập trường Duy vật siêu hình trong các luận điểm sau",
  answers: [
    { text: "Nhận thức của con người là một quá trình biện chứng", correct: false },
    { text: "Cái tất nhiên và cái ngẫu nhiên không có quan hệ với nhau", correct: true },
    { text: "Nội dung chân lý có tính khách quan, hình thức chân lý có tính chủ quan", correct: false },
    { text: "Phủ định của phủ định là quy luật phổ biến", correct: false }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy vật siêu hình về lịch sử",
  answers: [
    { text: "Quan hệ sản xuất có tính vật chất, quyết định mọi quan hệ xã hội khác", correct: false },
    { text: "Nguyên nhân của mọi biến đổi lịch sử là do tư tưởng con người", correct: false },
    { text: "Nhân tố kinh tế là nhân tố quyết định duy nhất trong lịch sử", correct: true },
    { text: "Cơ sở hạ tầng quyết định kiến trúc thượng tầng và tác động ngược trở lại", correct: false }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm về lịch sử",
  answers: [
    { text: "Sự thịnh suy của mỗi dân tộc do ý chí người đứng đầu quốc gia quyết định", correct: true },
    { text: "Quan hệ sản xuất là quan hệ xã hội có tính vật chất", correct: false },
    { text: "Nhân tố kinh tế là nhân tố quyết định duy nhất trong lịch sử", correct: false },
    { text: "Trong cung điện người ta suy nghĩ khác trong túp lều tranh", correct: false }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy vật siêu hình về lịch sử",
  answers: [
    { text: "Phương thức sản xuất là cách thức con người tiến hành sản xuất vật chất", correct: false },
    { text: "Xã hội là tổng số các bộ phận biến đổi tùy ý con người", correct: false },
    { text: "Xã hội là tổ hợp các bộ phận biến đổi một cách ngẫu nhiên", correct: true },
    { text: "Động lực lịch sử nằm trong tư tưởng và ý chí con người", correct: false }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm về lịch sử",
  answers: [
    { text: "Dân dĩ thực vi thiên", correct: false },
    { text: "Lực lượng sản xuất mới làm thay đổi phương thức sản xuất", correct: false },
    { text: "Chuyển biến kinh tế quyết định phát triển lịch sử", correct: false },
    { text: "Xã hội vận động theo quy luật phụ thuộc vào ý thức con người", correct: true }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm về lịch sử",
  answers: [
    { text: "Nhà nước xuất hiện do mâu thuẫn giai cấp không thể điều hòa", correct: false },
    { text: "Cơ sở hình thành giai cấp là lòng tham của con người", correct: true },
    { text: "Giai cấp chi phối tư liệu sản xuất vật chất và tinh thần", correct: false },
    { text: "Đạo đức, nghệ thuật phụ thuộc hoạt động kinh tế", correct: false }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thể hiện lập trường duy tâm",
  answers: [
    { text: "Chỉ dựa vào quan hệ kinh tế có thể giải thích học thuyết chính trị", correct: false },
    { text: "Chỉ dựa vào quan hệ kinh tế có thể giải thích tư tưởng pháp quyền", correct: false },
    { text: "Mọi thuyết đạo đức đều là sản phẩm kinh tế", correct: false },
    { text: "Ý thức của con người quyết định sự tồn tại của họ", correct: true }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy vật biện chứng về lịch sử",
  answers: [
    { text: "Quan hệ sản xuất là quan hệ xã hội có tính vật chất quyết định mọi quan hệ khác", correct: true },
    { text: "Nguyên nhân biến đổi lịch sử là tư tưởng con người", correct: false },
    { text: "Nhân tố kinh tế là nhân tố quyết định duy nhất", correct: false },
    { text: "Sự thịnh suy do ý chí người đứng đầu", correct: false }
  ]
},
{
  question: "Hãy chỉ ra luận điểm thể hiện lập trường Duy tâm về lịch sử",
  answers: [
    { text: "Quy luật kinh tế quyết định vận động xã hội", correct: false },
    { text: "Xã hội cấu thành bởi các bộ phận của quy luật kinh tế", correct: false },
    { text: "Nhân tố kinh tế là duy nhất quyết định lịch sử", correct: false },
    { text: "Sự thịnh suy của dân tộc do ý chí người đứng đầu quyết định", correct: true }
  ]
},
{
  question: "Tìm luận điểm tóm tắt sai về khái niệm Tồn tại xã hội",
  answers: [
    { text: "Là khái niệm cơ bản của chủ nghĩa duy vật lịch sử", correct: false },
    { text: "Bao gồm hoàn cảnh tự nhiên, dân cư và phương thức sản xuất", correct: false },
    { text: "Hoàn cảnh địa lý là yếu tố quan trọng nhất quyết định xã hội", correct: true },
    { text: "Phương thức sản xuất là yếu tố quan trọng nhất", correct: false }
  ]
},
{
  question: "Tìm câu tóm tắt sai về khái niệm Quan hệ sản xuất",
  answers: [
    { text: "Là quan hệ giữa người với người trong sản xuất", correct: false },
    { text: "Thuộc lĩnh vực đời sống vật chất xã hội", correct: false },
    { text: "Tồn tại khách quan, phụ thuộc vào ý thức con người", correct: true },
    { text: "Là quan hệ kinh tế cơ bản của hình thái kinh tế – xã hội", correct: false }
  ]
},
{
  question: "Tìm câu tóm tắt sai về quan hệ giữa LLSX và QHSX",
  answers: [
    { text: "LLSX và QHSX là hai mặt của phương thức sản xuất", correct: false },
    { text: "Quy luật phù hợp của QHSX với LLSX", correct: false },
    { text: "Chỉ đúng với xã hội có đối kháng giai cấp", correct: true },
    { text: "QHSX phụ thuộc và tác động trở lại LLSX", correct: false }
  ]
},
{
  question: "Phát hiện luận điểm sai về Lực lượng sản xuất",
  answers: [
    { text: "Đối tượng lao động là yếu tố năng động nhất của LLSX", correct: true },
    { text: "Tư liệu lao động là cơ sở kế tục lịch sử", correct: false },
    { text: "Cối xay tay đưa lại xã hội phong kiến", correct: false },
    { text: "Năng suất lao động là thước đo trình độ LLSX", correct: false }
  ]
},
{
  question: "Phát hiện luận điểm sai về Lực lượng sản xuất",
  answers: [
    { text: "Cối xay hơi nước đưa lại xã hội tư bản", correct: false },
    { text: "Tư liệu lao động là cơ sở kế tục lịch sử", correct: false },
    { text: "Quan hệ xã hội tồn tại độc lập với LLSX", correct: true },
    { text: "Trình độ tư liệu lao động đo trình độ chinh phục tự nhiên", correct: false }
  ]
},
{
  question: "Luận điểm về giai cấp thuộc lập trường triết học nào",
  answers: [
    { text: "Chủ nghĩa duy vật lịch sử", correct: true },
    { text: "Chủ nghĩa duy tâm lịch sử", correct: false },
    { text: "Chủ nghĩa duy vật tầm thường", correct: false },
    { text: "Chủ nghĩa duy tâm chủ quan", correct: false }
  ]
}
,
{
  question: "Tìm câu trả lời đúng về Phủ định biện chứng",
  answers: [
    { text: "Là sự phủ định có tính khách quan, tự thân, có tính kế thừa và có thêm yếu tố mới", correct: true },
    { text: "Là sự phủ định có sự can thiệp của con người và làm chấm dứt phát triển", correct: false },
    { text: "Là phủ định làm cái cũ hoàn toàn mất đi", correct: false },
    { text: "Là sự phủ nhận hoàn toàn cái cũ do con người can thiệp", correct: false }
  ]
},
{
  question: "Tìm câu trả lời đúng nhất về phạm trù Cái chung",
  answers: [
    { text: "Là cái được tập hợp từ cái riêng lại", correct: false },
    { text: "Là những mặt, thuộc tính lặp lại trong nhiều cái riêng, mang tính khách quan, phổ biến và sâu sắc", correct: true },
    { text: "Là cái toàn thể do nhiều bộ phận hợp thành", correct: false },
    { text: "Là những mặt do con người tạo ra rất phổ biến", correct: false }
  ]
},
{
  question: "Tìm câu trả lời đúng nhất về phạm trù Cái riêng",
  answers: [
    { text: "Một sự vật, hiện tượng, quá trình tồn tại tương đối độc lập", correct: true },
    { text: "Một sự vật tồn tại ngẫu nhiên, không lặp lại", correct: false },
    { text: "Một bộ phận của cái chung", correct: false },
    { text: "Một yếu tố không chỉnh thể", correct: false }
  ]
},
{
  question: "Tìm câu trả lời đúng về phạm trù Hiện tượng",
  answers: [
    { text: "Những mặt bên ngoài có tính chủ quan", correct: false },
    { text: "Biểu hiện bên ngoài của bản chất, dễ biến đổi hơn", correct: true },
    { text: "Phương thức tồn tại của nội dung", correct: false },
    { text: "Những yếu tố bên trong của bản chất", correct: false }
  ]
},
{
  question: "Tìm câu trả lời đúng nhất về phạm trù Nội dung",
  answers: [
    { text: "Tổng hợp tất cả những mặt, yếu tố, quá trình tạo nên sự vật", correct: true },
    { text: "Các yếu tố do con người tạo ra", correct: false },
    { text: "Tổng số yếu tố do con người tạo ra", correct: false },
    { text: "Các mặt có tính quy định riêng lẻ", correct: false }
  ]
},
{
  question: "Tìm câu trả lời đúng nhất về phạm trù Hình thức",
  answers: [
    { text: "Phương thức tồn tại và phát triển của sự vật", correct: true },
    { text: "Tổng số các mặt biểu hiện bên ngoài", correct: false },
    { text: "Vẻ bề ngoài của nội dung", correct: false },
    { text: "Phương thức kết cấu mang tính chủ quan", correct: false }
  ]
},
{
  question: "Tìm quan niệm sai về Thực tiễn",
  answers: [
    { text: "Thực tiễn là nguồn gốc của nhận thức", correct: false },
    { text: "Thực tiễn là hoạt động vật chất nên không cần lý luận", correct: true },
    { text: "Thực tiễn là cơ sở, động lực của nhận thức", correct: false },
    { text: "Thực tiễn là tiêu chuẩn của chân lý", correct: false }
  ]
},
{
  question: "Tìm câu thể hiện lập trường Duy vật về lịch sử",
  answers: [
    { text: "QHSX là quan hệ pháp lý quyết định xã hội", correct: false },
    { text: "Trong cung điện người ta suy nghĩ khác trong túp lều tranh", correct: true },
    { text: "Xã hội biến đổi ngẫu nhiên", correct: false },
    { text: "Sự thịnh suy do định mệnh chi phối", correct: false }
  ]
},
{
  question: "Tìm câu thể hiện lập trường Duy vật về lịch sử",
  answers: [
    { text: "Nhân tố kinh tế là duy nhất quyết định lịch sử", correct: false },
    { text: "Kiến trúc thượng tầng chỉ đóng vai trò thụ động", correct: false },
    { text: "Quan hệ sản xuất có tính vật chất quyết định các quan hệ xã hội khác", correct: false },
    { text: "Xã hội là tổ hợp các bộ phận biến đổi tùy ý con người", correct: true }
  ]
},
{
  question: "Tìm câu thể hiện lập trường duy vật tầm thường",
  answers: [
    { text: "Dân dĩ thực vi thiên", correct: false },
    { text: "Lực lượng sản xuất quyết định phương thức sản xuất", correct: false },
    { text: "Chuyển biến chính trị quyết định phát triển lịch sử", correct: false },
    { text: "Nhân tố kinh tế là nhân tố quyết định duy nhất trong lịch sử", correct: true }
  ]
},
{
  question: "Tìm yếu tố viết thừa trong Quan hệ sản xuất",
  answers: [
    { text: "Quan hệ thuê mướn nhân công", correct: true },
    { text: "Quan hệ sở hữu tư liệu sản xuất", correct: false },
    { text: "Quan hệ tổ chức quản lý", correct: false },
    { text: "Quan hệ phân phối sản phẩm", correct: false }
  ]
},
{
  question: "Tìm yếu tố viết sai trong Hình thái kinh tế – xã hội",
  answers: [
    { text: "Lực lượng sản xuất", correct: false },
    { text: "Cơ sở hạ tầng", correct: false },
    { text: "Hoàn cảnh địa lý", correct: true },
    { text: "Kiến trúc thượng tầng", correct: false }
  ]
},
{
  question: "Tìm câu viết sai về tính độc lập tương đối của ý thức xã hội",
  answers: [
    { text: "Ý thức xã hội thường lạc hậu hơn tồn tại xã hội", correct: false },
    { text: "Ý thức xã hội không phụ thuộc tồn tại xã hội", correct: true },
    { text: "Ý thức xã hội có tính kế thừa", correct: false },
    { text: "Ý thức xã hội tác động trở lại tồn tại xã hội", correct: false }
  ]
},
{
  question: "Tìm câu viết sai về vai trò Lực lượng sản xuất",
  answers: [
    { text: "Là nền tảng vật chất – kỹ thuật của xã hội", correct: false },
    { text: "Quyết định sự hình thành và phát triển xã hội", correct: false },
    { text: "Thể hiện tính liên tục phát triển xã hội", correct: false },
    { text: "Tiêu biểu cho bộ mặt xã hội ở mỗi giai đoạn", correct: true }
  ]
},
{
  question: "Tìm câu viết sai về vai trò Quan hệ sản xuất",
  answers: [
    { text: "Là quan hệ cơ bản của xã hội", correct: false },
    { text: "Là cơ sở kinh tế của hiện tượng xã hội", correct: false },
    { text: "Thể hiện tính liên tục phát triển xã hội", correct: true },
    { text: "Tiêu biểu cho bộ mặt xã hội mỗi giai đoạn", correct: false }
  ]
},
{
  question: "Xác định quan niệm đúng về xã hội",
  answers: [
    { text: "Tổng số các bộ phận rời rạc", correct: false },
    { text: "Tổng hợp máy móc, ngẫu nhiên", correct: false },
    { text: "Chỉnh thể phức tạp vận động theo quy luật khách quan", correct: true },
    { text: "Tổng thể chỉ gồm con người sinh vật", correct: false }
  ]
},
{
  question: "Luận điểm nhấn mạnh yếu tố nào trong sản xuất",
  answers: [
    { text: "Công cụ lao động", correct: true },
    { text: "Người lao động", correct: false },
    { text: "Đối tượng lao động", correct: false },
    { text: "Công cụ phụ trợ", correct: false }
  ]
},
{
  question: "Nguyên nhân cơ bản nhất dẫn đến phân chia giai cấp",
  answers: [
    { text: "Nguyên nhân kinh tế", correct: true },
    { text: "Nguyên nhân chính trị", correct: false },
    { text: "Năng lực bẩm sinh", correct: false },
    { text: "Nghề nghiệp khác nhau", correct: false }
  ]
},
{
  question: "Cơ sở triết học của bệnh chủ quan duy ý chí",
  answers: [
    { text: "Chủ nghĩa duy vật tầm thường", correct: false },
    { text: "Chủ nghĩa duy vật biện chứng", correct: false },
    { text: "Chủ nghĩa duy tâm chủ quan", correct: true },
    { text: "Chủ nghĩa duy tâm khách quan", correct: false }
  ]
},
{
  question: "Ý kiến đúng nhất về chân lý",
  answers: [
    { text: "Quan điểm được đa số ủng hộ", correct: false },
    { text: "Quan điểm được bỏ phiếu tán thành", correct: false },
    { text: "Quan điểm được nhiều nhà khoa học thừa nhận", correct: false },
    { text: "Quan điểm được thực tiễn chứng minh là đúng", correct: true }
  ]
}
,
{
  question: "Tìm câu trả lời đúng nhất về khái niệm Vật chất",
  answers: [
    { text: "Là toàn bộ thế giới hữu hình", correct: false },
    { text: "Là thực tại khách quan được đem lại cho con người trong cảm giác, tồn tại không phụ thuộc vào cảm giác", correct: true },
    { text: "Là những gì con người có thể nhận thức được", correct: false },
    { text: "Là sản phẩm của ý thức con người", correct: false }
  ]
},
{
  question: "Tìm câu trả lời đúng nhất về khái niệm Ý thức",
  answers: [
    { text: "Là một dạng vật chất có tổ chức cao", correct: false },
    { text: "Là sự phản ánh thế giới khách quan một cách thụ động", correct: false },
    { text: "Là hình ảnh chủ quan của thế giới khách quan", correct: true },
    { text: "Là thực thể tồn tại độc lập với vật chất", correct: false }
  ]
},
{
  question: "Mối quan hệ đúng giữa vật chất và ý thức",
  answers: [
    { text: "Ý thức quyết định vật chất", correct: false },
    { text: "Vật chất và ý thức tồn tại song song", correct: false },
    { text: "Vật chất quyết định ý thức, ý thức tác động trở lại vật chất", correct: true },
    { text: "Ý thức là nguyên nhân sinh ra vật chất", correct: false }
  ]
},
{
  question: "Tìm quan điểm sai về vai trò của ý thức",
  answers: [
    { text: "Ý thức có thể tác động trở lại vật chất thông qua hoạt động thực tiễn", correct: false },
    { text: "Ý thức chỉ có vai trò thụ động", correct: true },
    { text: "Ý thức phản ánh thế giới khách quan", correct: false },
    { text: "Ý thức có tính độc lập tương đối", correct: false }
  ]
},
{
  question: "Nguồn gốc xã hội của ý thức là gì",
  answers: [
    { text: "Não người", correct: false },
    { text: "Thực tiễn xã hội và lao động", correct: true },
    { text: "Cảm giác con người", correct: false },
    { text: "Tự nhiên vô cơ", correct: false }
  ]
},
{
  question: "Nguồn gốc tự nhiên của ý thức là gì",
  answers: [
    { text: "Hoạt động thực tiễn", correct: false },
    { text: "Ngôn ngữ", correct: false },
    { text: "Bộ não người và thế giới khách quan", correct: true },
    { text: "Quan hệ xã hội", correct: false }
  ]
},
{
  question: "Tìm luận điểm thể hiện lập trường duy tâm",
  answers: [
    { text: "Ý thức là sản phẩm của vật chất", correct: false },
    { text: "Ý thức là hình ảnh chủ quan của thế giới khách quan", correct: false },
    { text: "Ý thức tồn tại độc lập, sinh ra và quyết định vật chất", correct: true },
    { text: "Vật chất tồn tại khách quan", correct: false }
  ]
},
{
  question: "Tìm luận điểm thể hiện lập trường duy vật",
  answers: [
    { text: "Ý thức quyết định sự tồn tại của con người", correct: false },
    { text: "Vật chất là cái có trước, ý thức là cái có sau", correct: true },
    { text: "Ý thức sinh ra thế giới", correct: false },
    { text: "Tinh thần là bản thể của thế giới", correct: false }
  ]
},
{
  question: "Quan điểm đúng về mối quan hệ giữa tồn tại xã hội và ý thức xã hội",
  answers: [
    { text: "Ý thức xã hội quyết định tồn tại xã hội", correct: false },
    { text: "Tồn tại xã hội quyết định ý thức xã hội", correct: true },
    { text: "Hai yếu tố độc lập tuyệt đối", correct: false },
    { text: "Không có mối quan hệ nhân quả", correct: false }
  ]
},
{
  question: "Biểu hiện của tính độc lập tương đối của ý thức xã hội",
  answers: [
    { text: "Ý thức xã hội luôn đi trước tồn tại xã hội", correct: false },
    { text: "Ý thức xã hội luôn lạc hậu", correct: false },
    { text: "Ý thức xã hội có thể tác động trở lại tồn tại xã hội", correct: true },
    { text: "Ý thức xã hội không phụ thuộc tồn tại xã hội", correct: false }
  ]
},
{
  question: "Tìm luận điểm đúng về vai trò của thực tiễn",
  answers: [
    { text: "Thực tiễn không liên quan đến nhận thức", correct: false },
    { text: "Thực tiễn là tiêu chuẩn duy nhất của chân lý", correct: true },
    { text: "Lý luận quyết định thực tiễn", correct: false },
    { text: "Nhận thức không cần thực tiễn", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về vai trò của thực tiễn",
  answers: [
    { text: "Thực tiễn là nguồn gốc của nhận thức", correct: false },
    { text: "Thực tiễn là động lực của nhận thức", correct: false },
    { text: "Thực tiễn là mục đích của nhận thức", correct: false },
    { text: "Thực tiễn thay thế hoàn toàn lý luận", correct: true }
  ]
},
{
  question: "Khái niệm nào phản ánh sự thống nhất giữa lý luận và thực tiễn",
  answers: [
    { text: "Kinh nghiệm", correct: false },
    { text: "Nhận thức cảm tính", correct: false },
    { text: "Thực tiễn", correct: false },
    { text: "Hoạt động thực tiễn có lý luận chỉ đạo", correct: true }
  ]
},
{
  question: "Tìm luận điểm đúng về chân lý",
  answers: [
    { text: "Chân lý là bất biến, không thay đổi", correct: false },
    { text: "Chân lý chỉ mang tính tương đối", correct: false },
    { text: "Chân lý vừa có tính tuyệt đối vừa có tính tương đối", correct: true },
    { text: "Chân lý là sản phẩm chủ quan", correct: false }
  ]
},
{
  question: "Tiêu chuẩn để kiểm tra chân lý là gì",
  answers: [
    { text: "Lý luận khoa học", correct: false },
    { text: "Niềm tin cá nhân", correct: false },
    { text: "Thực tiễn", correct: true },
    { text: "Số đông thừa nhận", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về tính khách quan của chân lý",
  answers: [
    { text: "Chân lý có nội dung khách quan", correct: false },
    { text: "Chân lý phụ thuộc vào ý muốn con người", correct: true },
    { text: "Chân lý phản ánh hiện thực khách quan", correct: false },
    { text: "Chân lý không phụ thuộc vào cảm giác cá nhân", correct: false }
  ]
},
{
  question: "Tìm luận điểm đúng về vai trò của lý luận",
  answers: [
    { text: "Lý luận chỉ có giá trị trong học thuật", correct: false },
    { text: "Lý luận không liên quan đến thực tiễn", correct: false },
    { text: "Lý luận soi đường cho thực tiễn", correct: true },
    { text: "Lý luận thay thế thực tiễn", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về mối quan hệ giữa lý luận và thực tiễn",
  answers: [
    { text: "Lý luận phải gắn liền với thực tiễn", correct: false },
    { text: "Thực tiễn là cơ sở của lý luận", correct: false },
    { text: "Lý luận quyết định hoàn toàn thực tiễn", correct: true },
    { text: "Lý luận được kiểm nghiệm bằng thực tiễn", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về nhận thức cảm tính",
  answers: [
    { text: "Phản ánh bề ngoài, trực tiếp của sự vật", correct: true },
    { text: "Phản ánh bản chất sâu xa", correct: false },
    { text: "Không liên quan đến giác quan", correct: false },
    { text: "Tồn tại độc lập với con người", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về nhận thức lý tính",
  answers: [
    { text: "Phản ánh hiện tượng bên ngoài", correct: false },
    { text: "Phản ánh bản chất, quy luật của sự vật", correct: true },
    { text: "Chỉ dựa trên cảm giác", correct: false },
    { text: "Không liên quan đến tư duy", correct: false }
  ]
}
,
{
  question: "Phát biểu nào đúng về mối quan hệ giữa nhận thức cảm tính và nhận thức lý tính",
  answers: [
    { text: "Hai giai đoạn tách rời, không liên quan", correct: false },
    { text: "Nhận thức cảm tính quyết định hoàn toàn nhận thức lý tính", correct: false },
    { text: "Nhận thức cảm tính là cơ sở của nhận thức lý tính", correct: true },
    { text: "Nhận thức lý tính phủ định nhận thức cảm tính", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về vai trò của thực tiễn đối với nhận thức",
  answers: [
    { text: "Thực tiễn là nguồn gốc của nhận thức", correct: false },
    { text: "Thực tiễn là động lực của nhận thức", correct: false },
    { text: "Thực tiễn là mục đích của nhận thức", correct: false },
    { text: "Thực tiễn thay thế hoàn toàn nhận thức", correct: true }
  ]
},
{
  question: "Khái niệm nào phản ánh sự chuyển hóa từ lượng thành chất",
  answers: [
    { text: "Bước nhảy", correct: true },
    { text: "Độ", correct: false },
    { text: "Điểm nút", correct: false },
    { text: "Mâu thuẫn", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh giới hạn mà trong đó sự thay đổi về lượng chưa làm thay đổi về chất",
  answers: [
    { text: "Bước nhảy", correct: false },
    { text: "Độ", correct: true },
    { text: "Điểm nút", correct: false },
    { text: "Chất", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh thời điểm mà sự thay đổi về lượng làm thay đổi về chất",
  answers: [
    { text: "Bước nhảy", correct: false },
    { text: "Độ", correct: false },
    { text: "Điểm nút", correct: true },
    { text: "Chất", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về quy luật lượng – chất",
  answers: [
    { text: "Chất quyết định lượng", correct: false },
    { text: "Lượng và chất không liên quan", correct: false },
    { text: "Sự thay đổi về lượng dẫn đến sự thay đổi về chất", correct: true },
    { text: "Chất chỉ thay đổi ngẫu nhiên", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh nguồn gốc vận động và phát triển",
  answers: [
    { text: "Ngẫu nhiên", correct: false },
    { text: "Mâu thuẫn", correct: true },
    { text: "Chất", correct: false },
    { text: "Hiện tượng", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về mâu thuẫn biện chứng",
  answers: [
    { text: "Chỉ tồn tại trong tư duy", correct: false },
    { text: "Chỉ tồn tại trong xã hội", correct: false },
    { text: "Tồn tại khách quan trong sự vật", correct: true },
    { text: "Do con người đặt ra", correct: false }
  ]
},
{
  question: "Quy luật nào vạch ra khuynh hướng phát triển",
  answers: [
    { text: "Quy luật mâu thuẫn", correct: false },
    { text: "Quy luật lượng – chất", correct: false },
    { text: "Quy luật phủ định của phủ định", correct: true },
    { text: "Quy luật nhân quả", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về phủ định biện chứng",
  answers: [
    { text: "Phủ định hoàn toàn cái cũ", correct: false },
    { text: "Phủ định có kế thừa", correct: true },
    { text: "Phủ định do con người áp đặt", correct: false },
    { text: "Phủ định mang tính chủ quan", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về phủ định của phủ định",
  answers: [
    { text: "Là quy luật phổ biến", correct: false },
    { text: "Thể hiện khuynh hướng đi lên", correct: false },
    { text: "Quay trở lại nguyên trạng ban đầu", correct: true },
    { text: "Có tính kế thừa", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh mối liên hệ tất nhiên",
  answers: [
    { text: "Ngẫu nhiên", correct: false },
    { text: "Tất nhiên", correct: true },
    { text: "Hiện tượng", correct: false },
    { text: "Bản chất", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về mối quan hệ giữa cái tất nhiên và cái ngẫu nhiên",
  answers: [
    { text: "Không liên quan nhau", correct: false },
    { text: "Tất nhiên tồn tại thuần túy", correct: false },
    { text: "Ngẫu nhiên là hình thức biểu hiện của tất nhiên", correct: true },
    { text: "Ngẫu nhiên quyết định tất nhiên", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh cái quyết định bản chất sự vật",
  answers: [
    { text: "Hiện tượng", correct: false },
    { text: "Ngẫu nhiên", correct: false },
    { text: "Bản chất", correct: true },
    { text: "Hình thức", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về mối quan hệ giữa bản chất và hiện tượng",
  answers: [
    { text: "Bản chất và hiện tượng không liên quan", correct: false },
    { text: "Hiện tượng quyết định bản chất", correct: false },
    { text: "Bản chất bộc lộ ra qua hiện tượng", correct: true },
    { text: "Hiện tượng tồn tại độc lập", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh mối liên hệ bên trong",
  answers: [
    { text: "Hiện tượng", correct: false },
    { text: "Ngẫu nhiên", correct: false },
    { text: "Bản chất", correct: true },
    { text: "Hình thức", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về mối quan hệ giữa nội dung và hình thức",
  answers: [
    { text: "Hình thức quyết định nội dung", correct: false },
    { text: "Nội dung quyết định hình thức", correct: true },
    { text: "Hai yếu tố không liên quan", correct: false },
    { text: "Hình thức tồn tại độc lập", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về mối quan hệ giữa nội dung và hình thức",
  answers: [
    { text: "Nội dung quyết định hình thức", correct: false },
    { text: "Hình thức tác động trở lại nội dung", correct: false },
    { text: "Hình thức không ảnh hưởng đến nội dung", correct: true },
    { text: "Nội dung và hình thức thống nhất", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh cái lặp lại",
  answers: [
    { text: "Cái riêng", correct: false },
    { text: "Cái chung", correct: true },
    { text: "Cái đơn nhất", correct: false },
    { text: "Hiện tượng", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về mối quan hệ giữa cái chung và cái riêng",
  answers: [
    { text: "Cái chung tồn tại ngoài cái riêng", correct: false },
    { text: "Cái chung tồn tại trong cái riêng", correct: true },
    { text: "Cái riêng không liên quan cái chung", correct: false },
    { text: "Cái chung chỉ do con người đặt ra", correct: false }
  ]
}
,
{
  question: "Khái niệm nào phản ánh cái đơn nhất",
  answers: [
    { text: "Cái lặp lại trong nhiều sự vật", correct: false },
    { text: "Cái chỉ tồn tại ở một sự vật nhất định", correct: true },
    { text: "Cái phổ biến nhất", correct: false },
    { text: "Cái tồn tại trong mọi sự vật", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về mối quan hệ giữa cái chung, cái riêng và cái đơn nhất",
  answers: [
    { text: "Cái chung tồn tại ngoài cái riêng", correct: false },
    { text: "Cái đơn nhất không liên quan cái chung", correct: false },
    { text: "Cái chung chỉ tồn tại trong cái riêng", correct: true },
    { text: "Cái riêng là tổng hợp máy móc", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh mối liên hệ trực tiếp",
  answers: [
    { text: "Nguyên nhân", correct: true },
    { text: "Kết quả", correct: false },
    { text: "Tất nhiên", correct: false },
    { text: "Ngẫu nhiên", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh kết quả của tác động",
  answers: [
    { text: "Nguyên nhân", correct: false },
    { text: "Kết quả", correct: true },
    { text: "Bản chất", correct: false },
    { text: "Hiện tượng", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về mối quan hệ giữa nguyên nhân và kết quả",
  answers: [
    { text: "Nguyên nhân luôn đứng trước kết quả", correct: true },
    { text: "Kết quả không thể tác động lại nguyên nhân", correct: false },
    { text: "Nguyên nhân và kết quả tồn tại độc lập", correct: false },
    { text: "Kết quả sinh ra nguyên nhân", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về mối quan hệ nhân quả",
  answers: [
    { text: "Nguyên nhân sinh ra kết quả", correct: false },
    { text: "Kết quả tác động trở lại nguyên nhân", correct: false },
    { text: "Nguyên nhân và kết quả không liên quan", correct: true },
    { text: "Quan hệ nhân quả mang tính khách quan", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh cái chưa xảy ra nhưng có khả năng xảy ra",
  answers: [
    { text: "Hiện thực", correct: false },
    { text: "Khả năng", correct: true },
    { text: "Ngẫu nhiên", correct: false },
    { text: "Tất nhiên", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh cái đã xảy ra",
  answers: [
    { text: "Khả năng", correct: false },
    { text: "Hiện thực", correct: true },
    { text: "Ngẫu nhiên", correct: false },
    { text: "Bản chất", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về mối quan hệ giữa khả năng và hiện thực",
  answers: [
    { text: "Khả năng tồn tại độc lập hiện thực", correct: false },
    { text: "Mọi khả năng đều trở thành hiện thực", correct: false },
    { text: "Khả năng chuyển hóa thành hiện thực trong điều kiện nhất định", correct: true },
    { text: "Hiện thực sinh ra khả năng", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về mối quan hệ khả năng và hiện thực",
  answers: [
    { text: "Khả năng có nhiều loại", correct: false },
    { text: "Hiện thực là kết quả của khả năng", correct: false },
    { text: "Mọi khả năng đều tất yếu trở thành hiện thực", correct: true },
    { text: "Sự chuyển hóa phụ thuộc điều kiện", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh cái có trước trong mối quan hệ",
  answers: [
    { text: "Kết quả", correct: false },
    { text: "Nguyên nhân", correct: true },
    { text: "Hiện tượng", correct: false },
    { text: "Ngẫu nhiên", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh cái có sau trong mối quan hệ",
  answers: [
    { text: "Nguyên nhân", correct: false },
    { text: "Kết quả", correct: true },
    { text: "Bản chất", correct: false },
    { text: "Tất nhiên", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về tính khách quan của mối liên hệ",
  answers: [
    { text: "Do con người áp đặt", correct: false },
    { text: "Tồn tại độc lập với ý thức con người", correct: true },
    { text: "Chỉ tồn tại trong tư duy", correct: false },
    { text: "Mang tính chủ quan", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về tính phổ biến của mối liên hệ",
  answers: [
    { text: "Chỉ tồn tại trong xã hội", correct: false },
    { text: "Chỉ tồn tại trong tự nhiên", correct: false },
    { text: "Tồn tại ở mọi sự vật, hiện tượng", correct: true },
    { text: "Chỉ tồn tại trong tư duy", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về tính đa dạng của mối liên hệ",
  answers: [
    { text: "Chỉ có một loại mối liên hệ", correct: false },
    { text: "Mối liên hệ chỉ tồn tại đơn lẻ", correct: false },
    { text: "Mối liên hệ phong phú, đa dạng", correct: true },
    { text: "Mối liên hệ không thay đổi", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về mối liên hệ phổ biến",
  answers: [
    { text: "Mọi sự vật đều có mối liên hệ", correct: false },
    { text: "Mối liên hệ mang tính khách quan", correct: false },
    { text: "Không có sự vật nào tồn tại độc lập tuyệt đối", correct: false },
    { text: "Mối liên hệ chỉ do con người đặt ra", correct: true }
  ]
},
{
  question: "Phát biểu nào đúng về quan điểm toàn diện",
  answers: [
    { text: "Chỉ xem xét một mặt của sự vật", correct: false },
    { text: "Xem xét sự vật trong mối liên hệ nhiều mặt", correct: true },
    { text: "Chỉ xét nguyên nhân trực tiếp", correct: false },
    { text: "Chỉ xét yếu tố chủ quan", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về quan điểm lịch sử – cụ thể",
  answers: [
    { text: "Xem xét sự vật trừu tượng", correct: false },
    { text: "Xem xét trong điều kiện, hoàn cảnh cụ thể", correct: true },
    { text: "Không phụ thuộc thời gian", correct: false },
    { text: "Không phụ thuộc không gian", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về quan điểm phát triển",
  answers: [
    { text: "Mọi sự vật đều vận động", correct: false },
    { text: "Phát triển là khuynh hướng chung", correct: false },
    { text: "Phát triển theo đường thẳng", correct: true },
    { text: "Phát triển có tính kế thừa", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về quan điểm phát triển",
  answers: [
    { text: "Phát triển là sự lặp lại đơn thuần", correct: false },
    { text: "Phát triển là sự vận động tiến lên", correct: true },
    { text: "Phát triển là ngẫu nhiên", correct: false },
    { text: "Phát triển không có quy luật", correct: false }
  ]
}
,
{
  question: "Phát biểu nào đúng về vai trò của con người trong lịch sử",
  answers: [
    { text: "Con người hoàn toàn bị quy luật chi phối, không có vai trò gì", correct: false },
    { text: "Con người sáng tạo ra lịch sử nhưng trong những điều kiện khách quan nhất định", correct: true },
    { text: "Cá nhân quyết định toàn bộ lịch sử", correct: false },
    { text: "Lịch sử do ngẫu nhiên chi phối", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về vai trò của quần chúng nhân dân",
  answers: [
    { text: "Là lực lượng sáng tạo chân chính của lịch sử", correct: false },
    { text: "Quyết định mọi biến đổi xã hội", correct: false },
    { text: "Là động lực cơ bản của lịch sử", correct: false },
    { text: "Không có vai trò trong lịch sử", correct: true }
  ]
},
{
  question: "Phát biểu nào đúng về vai trò của cá nhân trong lịch sử",
  answers: [
    { text: "Cá nhân quyết định mọi tiến trình lịch sử", correct: false },
    { text: "Cá nhân không có vai trò gì", correct: false },
    { text: "Cá nhân có vai trò quan trọng nhưng không quyết định", correct: true },
    { text: "Cá nhân đứng ngoài lịch sử", correct: false }
  ]
},
{
  question: "Khái niệm nào phản ánh cộng đồng người ổn định trong lịch sử",
  answers: [
    { text: "Dân tộc", correct: true },
    { text: "Giai cấp", correct: false },
    { text: "Tập đoàn xã hội", correct: false },
    { text: "Cộng đồng nghề nghiệp", correct: false }
  ]
},
{
  question: "Cơ sở hình thành dân tộc theo quan điểm Mác – Lênin",
  answers: [
    { text: "Huyết thống", correct: false },
    { text: "Ngôn ngữ, lãnh thổ, kinh tế, văn hóa", correct: true },
    { text: "Tôn giáo", correct: false },
    { text: "Chủng tộc", correct: false }
  ]
},
{
  question: "Dân tộc hình thành đầy đủ trong điều kiện nào",
  answers: [
    { text: "Xã hội nguyên thủy", correct: false },
    { text: "Xã hội chiếm hữu nô lệ", correct: false },
    { text: "Xã hội phong kiến", correct: false },
    { text: "Chủ nghĩa tư bản", correct: true }
  ]
},
{
  question: "Khái niệm nào phản ánh cộng đồng người gắn với địa vị kinh tế",
  answers: [
    { text: "Dân tộc", correct: false },
    { text: "Giai cấp", correct: true },
    { text: "Tầng lớp xã hội", correct: false },
    { text: "Tập đoàn xã hội", correct: false }
  ]
},
{
  question: "Cơ sở khách quan để hình thành giai cấp",
  answers: [
    { text: "Ý thức con người", correct: false },
    { text: "Sự phân công lao động xã hội", correct: false },
    { text: "Quan hệ sở hữu tư liệu sản xuất", correct: true },
    { text: "Phong tục tập quán", correct: false }
  ]
},
{
  question: "Giai cấp đối kháng tồn tại trong xã hội nào",
  answers: [
    { text: "Xã hội cộng sản nguyên thủy", correct: false },
    { text: "Xã hội có tư hữu và bóc lột", correct: true },
    { text: "Xã hội xã hội chủ nghĩa", correct: false },
    { text: "Xã hội không giai cấp", correct: false }
  ]
},
{
  question: "Đấu tranh giai cấp là gì",
  answers: [
    { text: "Mâu thuẫn cá nhân", correct: false },
    { text: "Cuộc đấu tranh kinh tế đơn thuần", correct: false },
    { text: "Cuộc đấu tranh giữa các giai cấp có lợi ích đối lập", correct: true },
    { text: "Sự cạnh tranh nghề nghiệp", correct: false }
  ]
},
{
  question: "Vai trò của đấu tranh giai cấp trong xã hội có giai cấp",
  answers: [
    { text: "Không có vai trò gì", correct: false },
    { text: "Là động lực trực tiếp của lịch sử", correct: true },
    { text: "Là yếu tố phụ", correct: false },
    { text: "Chỉ mang tính cá nhân", correct: false }
  ]
},
{
  question: "Nhà nước ra đời khi nào",
  answers: [
    { text: "Khi xuất hiện mâu thuẫn giai cấp không thể điều hòa", correct: true },
    { text: "Khi con người có ý thức pháp luật", correct: false },
    { text: "Khi xuất hiện lãnh thổ", correct: false },
    { text: "Khi xã hội phân chia nghề nghiệp", correct: false }
  ]
},
{
  question: "Bản chất của nhà nước theo quan điểm Mác – Lênin",
  answers: [
    { text: "Tổ chức của toàn dân", correct: false },
    { text: "Công cụ thống trị giai cấp", correct: true },
    { text: "Thiết chế trung lập", correct: false },
    { text: "Do thần linh tạo ra", correct: false }
  ]
},
{
  question: "Chức năng cơ bản của nhà nước",
  answers: [
    { text: "Quản lý xã hội và đàn áp giai cấp đối kháng", correct: true },
    { text: "Chỉ quản lý kinh tế", correct: false },
    { text: "Chỉ bảo vệ lãnh thổ", correct: false },
    { text: "Chỉ duy trì trật tự tự nhiên", correct: false }
  ]
},
{
  question: "Hình thức nhà nước phản ánh điều gì",
  answers: [
    { text: "Bản chất giai cấp của nhà nước", correct: false },
    { text: "Cách thức tổ chức và thực hiện quyền lực nhà nước", correct: true },
    { text: "Ý thức pháp luật", correct: false },
    { text: "Trình độ văn hóa", correct: false }
  ]
},
{
  question: "Nhà nước sẽ tiêu vong khi nào",
  answers: [
    { text: "Khi kinh tế suy thoái", correct: false },
    { text: "Khi không còn giai cấp", correct: true },
    { text: "Khi pháp luật hoàn thiện", correct: false },
    { text: "Khi xã hội phát triển cao", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về cách mạng xã hội",
  answers: [
    { text: "Là sự thay đổi ngẫu nhiên", correct: false },
    { text: "Là sự thay thế hình thái kinh tế – xã hội cũ bằng hình thái mới tiến bộ hơn", correct: true },
    { text: "Chỉ là cải cách nhỏ", correct: false },
    { text: "Không liên quan đến kinh tế", correct: false }
  ]
},
{
  question: "Động lực cơ bản của cách mạng xã hội",
  answers: [
    { text: "Cá nhân anh hùng", correct: false },
    { text: "Quần chúng nhân dân", correct: true },
    { text: "Giai cấp thống trị", correct: false },
    { text: "Ý chí cá nhân", correct: false }
  ]
},
{
  question: "Điều kiện khách quan của cách mạng xã hội",
  answers: [
    { text: "Ý thức cách mạng", correct: false },
    { text: "Mâu thuẫn giữa LLSX và QHSX đến mức gay gắt", correct: true },
    { text: "Vai trò lãnh tụ", correct: false },
    { text: "Tuyên truyền giáo dục", correct: false }
  ]
},
{
  question: "Điều kiện chủ quan của cách mạng xã hội",
  answers: [
    { text: "Sự phát triển của lực lượng sản xuất", correct: false },
    { text: "Ý thức, tổ chức và lãnh đạo của giai cấp cách mạng", correct: true },
    { text: "Khủng hoảng kinh tế", correct: false },
    { text: "Mâu thuẫn xã hội", correct: false }
  ]
}
,
{
  question: "Bản chất của ý thức xã hội là gì",
  answers: [
    { text: "Tồn tại độc lập với tồn tại xã hội", correct: false },
    { text: "Phản ánh tồn tại xã hội", correct: true },
    { text: "Quyết định tồn tại xã hội", correct: false },
    { text: "Là sản phẩm thuần túy tinh thần", correct: false }
  ]
},
{
  question: "Nguồn gốc sâu xa của ý thức xã hội",
  answers: [
    { text: "Tâm lý cá nhân", correct: false },
    { text: "Tồn tại xã hội", correct: true },
    { text: "Truyền thống văn hóa", correct: false },
    { text: "Tôn giáo", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về tính độc lập tương đối của ý thức xã hội",
  answers: [
    { text: "Ý thức xã hội hoàn toàn độc lập", correct: false },
    { text: "Ý thức xã hội có thể tác động trở lại tồn tại xã hội", correct: true },
    { text: "Ý thức xã hội không phụ thuộc tồn tại xã hội", correct: false },
    { text: "Ý thức xã hội luôn đi trước tồn tại xã hội", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về tính kế thừa của ý thức xã hội",
  answers: [
    { text: "Ý thức xã hội có tính kế thừa", correct: false },
    { text: "Kế thừa có chọn lọc", correct: false },
    { text: "Kế thừa hoàn toàn, không loại bỏ", correct: true },
    { text: "Gắn với điều kiện lịch sử", correct: false }
  ]
},
{
  question: "Hình thái ý thức xã hội nào ra đời sớm nhất",
  answers: [
    { text: "Triết học", correct: false },
    { text: "Tôn giáo", correct: true },
    { text: "Nghệ thuật", correct: false },
    { text: "Pháp quyền", correct: false }
  ]
},
{
  question: "Hình thái ý thức xã hội phản ánh quan hệ kinh tế – chính trị",
  answers: [
    { text: "Đạo đức", correct: false },
    { text: "Pháp quyền", correct: true },
    { text: "Tôn giáo", correct: false },
    { text: "Nghệ thuật", correct: false }
  ]
},
{
  question: "Hình thái ý thức xã hội phản ánh cái đẹp",
  answers: [
    { text: "Triết học", correct: false },
    { text: "Nghệ thuật", correct: true },
    { text: "Đạo đức", correct: false },
    { text: "Pháp luật", correct: false }
  ]
},
{
  question: "Hình thái ý thức xã hội phản ánh chuẩn mực thiện – ác",
  answers: [
    { text: "Pháp luật", correct: false },
    { text: "Tôn giáo", correct: false },
    { text: "Đạo đức", correct: true },
    { text: "Nghệ thuật", correct: false }
  ]
},
{
  question: "Hình thái ý thức xã hội phản ánh thế giới bằng hình ảnh hư cấu",
  answers: [
    { text: "Triết học", correct: false },
    { text: "Nghệ thuật", correct: true },
    { text: "Khoa học", correct: false },
    { text: "Pháp luật", correct: false }
  ]
},
{
  question: "Hình thái ý thức xã hội phản ánh hiện thực bằng khái niệm, phạm trù",
  answers: [
    { text: "Nghệ thuật", correct: false },
    { text: "Tôn giáo", correct: false },
    { text: "Triết học", correct: true },
    { text: "Đạo đức", correct: false }
  ]
},
{
  question: "Hình thái ý thức xã hội mang tính giai cấp rõ nét nhất",
  answers: [
    { text: "Nghệ thuật", correct: false },
    { text: "Đạo đức", correct: false },
    { text: "Pháp quyền", correct: true },
    { text: "Triết học", correct: false }
  ]
},
{
  question: "Vai trò của ý thức xã hội đối với tồn tại xã hội",
  answers: [
    { text: "Không có vai trò gì", correct: false },
    { text: "Tác động trở lại tồn tại xã hội", correct: true },
    { text: "Quyết định hoàn toàn tồn tại xã hội", correct: false },
    { text: "Tồn tại độc lập", correct: false }
  ]
},
{
  question: "Luận điểm nào thể hiện lập trường duy tâm về ý thức xã hội",
  answers: [
    { text: "Ý thức xã hội phản ánh tồn tại xã hội", correct: false },
    { text: "Ý thức xã hội quyết định tồn tại xã hội", correct: true },
    { text: "Ý thức xã hội có tính kế thừa", correct: false },
    { text: "Ý thức xã hội tác động trở lại tồn tại xã hội", correct: false }
  ]
},
{
  question: "Luận điểm nào thể hiện lập trường duy vật về ý thức xã hội",
  answers: [
    { text: "Ý thức xã hội tồn tại độc lập", correct: false },
    { text: "Ý thức xã hội là sản phẩm của tồn tại xã hội", correct: true },
    { text: "Ý thức xã hội quyết định lịch sử", correct: false },
    { text: "Ý thức xã hội do cá nhân sáng tạo", correct: false }
  ]
},
{
  question: "Tìm luận điểm sai về vai trò của khoa học",
  answers: [
    { text: "Là lực lượng sản xuất trực tiếp", correct: false },
    { text: "Có vai trò quan trọng trong phát triển xã hội", correct: false },
    { text: "Không liên quan đến sản xuất", correct: true },
    { text: "Tác động đến mọi lĩnh vực đời sống", correct: false }
  ]
},
{
  question: "Vai trò của khoa học trong xã hội hiện đại",
  answers: [
    { text: "Yếu tố phụ", correct: false },
    { text: "Lực lượng sản xuất trực tiếp", correct: true },
    { text: "Chỉ phục vụ nghiên cứu", correct: false },
    { text: "Không ảnh hưởng kinh tế", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về vai trò của giáo dục",
  answers: [
    { text: "Không liên quan phát triển xã hội", correct: false },
    { text: "Chỉ truyền đạt kiến thức", correct: false },
    { text: "Đào tạo nguồn nhân lực cho xã hội", correct: true },
    { text: "Chỉ phục vụ cá nhân", correct: false }
  ]
},
{
  question: "Mối quan hệ giữa khoa học và giáo dục",
  answers: [
    { text: "Hoàn toàn độc lập", correct: false },
    { text: "Khoa học không cần giáo dục", correct: false },
    { text: "Gắn bó chặt chẽ, tác động qua lại", correct: true },
    { text: "Giáo dục quyết định khoa học", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về vai trò của văn hóa",
  answers: [
    { text: "Chỉ là yếu tố tinh thần", correct: false },
    { text: "Nền tảng tinh thần của xã hội", correct: true },
    { text: "Không liên quan phát triển", correct: false },
    { text: "Chỉ tồn tại trong nghệ thuật", correct: false }
  ]
},
{
  question: "Mục tiêu cao nhất của sự phát triển xã hội",
  answers: [
    { text: "Tăng trưởng kinh tế", correct: false },
    { text: "Phát triển toàn diện con người", correct: true },
    { text: "Mở rộng lãnh thổ", correct: false },
    { text: "Ổn định chính trị", correct: false }
  ]
}
,
{
  question: "Quan điểm nào là cơ sở phương pháp luận của triết học Mác – Lênin",
  answers: [
    { text: "Quan điểm duy tâm", correct: false },
    { text: "Quan điểm siêu hình", correct: false },
    { text: "Quan điểm duy vật biện chứng", correct: true },
    { text: "Quan điểm kinh nghiệm", correct: false }
  ]
},
{
  question: "Nguyên tắc phương pháp luận cơ bản của phép biện chứng duy vật",
  answers: [
    { text: "Nguyên tắc toàn diện và lịch sử – cụ thể", correct: true },
    { text: "Nguyên tắc cảm tính", correct: false },
    { text: "Nguyên tắc chủ quan", correct: false },
    { text: "Nguyên tắc kinh nghiệm", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về quan điểm toàn diện",
  answers: [
    { text: "Chỉ xem xét mặt chủ yếu", correct: false },
    { text: "Xem xét sự vật trong mối liên hệ nhiều mặt", correct: true },
    { text: "Chỉ xét hiện tượng", correct: false },
    { text: "Không cần xem xét điều kiện", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về quan điểm lịch sử – cụ thể",
  answers: [
    { text: "Xem xét sự vật một cách trừu tượng", correct: false },
    { text: "Xem xét trong điều kiện không gian, thời gian cụ thể", correct: true },
    { text: "Không phụ thuộc hoàn cảnh", correct: false },
    { text: "Chỉ xét bản chất", correct: false }
  ]
},
{
  question: "Phát biểu nào đúng về quan điểm phát triển",
  answers: [
    { text: "Phát triển là sự lặp lại đơn thuần", correct: false },
    { text: "Phát triển là khuynh hướng vận động tiến lên", correct: true },
    { text: "Phát triển không có quy luật", correct: false },
    { text: "Phát triển là ngẫu nhiên", correct: false }
  ]
},
{
  question: "Cơ sở thế giới quan của chủ nghĩa Mác – Lênin",
  answers: [
    { text: "Chủ nghĩa duy tâm", correct: false },
    { text: "Chủ nghĩa duy vật biện chứng", correct: true },
    { text: "Chủ nghĩa siêu hình", correct: false },
    { text: "Chủ nghĩa kinh nghiệm", correct: false }
  ]
},
{
  question: "Chức năng thế giới quan của triết học Mác – Lênin",
  answers: [
    { text: "Giải thích thế giới", correct: false },
    { text: "Cải tạo thế giới", correct: true },
    { text: "Mô tả hiện tượng", correct: false },
    { text: "Chỉ phục vụ nhận thức", correct: false }
  ]
},
{
  question: "Chức năng phương pháp luận của triết học",
  answers: [
    { text: "Cung cấp tri thức cụ thể", correct: false },
    { text: "Định hướng phương pháp nhận thức và hoạt động thực tiễn", correct: true },
    { text: "Thay thế khoa học cụ thể", correct: false },
    { text: "Chỉ nghiên cứu trừu tượng", correct: false }
  ]
},
{
  question: "Triết học ra đời từ nguồn gốc nào",
  answers: [
    { text: "Tự nhiên thuần túy", correct: false },
    { text: "Nhận thức và thực tiễn xã hội", correct: true },
    { text: "Tín ngưỡng", correct: false },
    { text: "Tôn giáo", correct: false }
  ]
},
{
  question: "Vấn đề cơ bản của triết học là gì",
  answers: [
    { text: "Con người và xã hội", correct: false },
    { text: "Mối quan hệ giữa vật chất và ý thức", correct: true },
    { text: "Nhận thức và khoa học", correct: false },
    { text: "Tự nhiên và xã hội", correct: false }
  ]
},
{
  question: "Mặt thứ nhất của vấn đề cơ bản của triết học",
  answers: [
    { text: "Khả năng nhận thức thế giới", correct: false },
    { text: "Mối quan hệ giữa tư duy và tồn tại", correct: true },
    { text: "Nguồn gốc ý thức", correct: false },
    { text: "Vai trò thực tiễn", correct: false }
  ]
},
{
  question: "Mặt thứ hai của vấn đề cơ bản của triết học",
  answers: [
    { text: "Nguồn gốc thế giới", correct: false },
    { text: "Khả năng nhận thức thế giới của con người", correct: true },
    { text: "Bản chất con người", correct: false },
    { text: "Vai trò lịch sử", correct: false }
  ]
},
{
  question: "Lập trường nào khẳng định thế giới vật chất tồn tại khách quan",
  answers: [
    { text: "Chủ nghĩa duy tâm", correct: false },
    { text: "Chủ nghĩa duy vật", correct: true },
    { text: "Thuyết bất khả tri", correct: false },
    { text: "Chủ nghĩa hoài nghi", correct: false }
  ]
},
{
  question: "Lập trường nào phủ nhận khả năng nhận thức thế giới",
  answers: [
    { text: "Chủ nghĩa duy vật", correct: false },
    { text: "Chủ nghĩa duy tâm", correct: false },
    { text: "Thuyết bất khả tri", correct: true },
    { text: "Chủ nghĩa biện chứng", correct: false }
  ]
},
{
  question: "Triết học Mác – Lênin khác với các triết học trước ở điểm nào",
  answers: [
    { text: "Chỉ giải thích thế giới", correct: false },
    { text: "Gắn lý luận với thực tiễn cách mạng", correct: true },
    { text: "Mang tính trừu tượng thuần túy", correct: false },
    { text: "Không có giá trị phương pháp luận", correct: false }
  ]
},
{
  question: "Câu nói “Các nhà triết học chỉ giải thích thế giới, vấn đề là cải tạo thế giới” của ai",
  answers: [
    { text: "Ăngghen", correct: false },
    { text: "Lênin", correct: false },
    { text: "C. Mác", correct: true },
    { text: "Hêghen", correct: false }
  ]
},
{
  question: "Đặc trưng nổi bật nhất của triết học Mác – Lênin",
  answers: [
    { text: "Tính trừu tượng", correct: false },
    { text: "Tính cách mạng và khoa học", correct: true },
    { text: "Tính siêu hình", correct: false },
    { text: "Tính kinh nghiệm", correct: false }
  ]
},
{
  question: "Triết học Mác – Lênin là thế giới quan của giai cấp nào",
  answers: [
    { text: "Giai cấp tư sản", correct: false },
    { text: "Giai cấp nông dân", correct: false },
    { text: "Giai cấp công nhân", correct: true },
    { text: "Tầng lớp trí thức", correct: false }
  ]
},
{
  question: "Mục đích cuối cùng của triết học Mác – Lênin",
  answers: [
    { text: "Giải thích thế giới", correct: false },
    { text: "Nhận thức thế giới", correct: false },
    { text: "Cải tạo thế giới vì con người", correct: true },
    { text: "Nghiên cứu trừu tượng", correct: false }
  ]
},
{
  question: "Ý nghĩa thực tiễn lớn nhất của triết học Mác – Lênin",
  answers: [
    { text: "Cung cấp kiến thức triết học", correct: false },
    { text: "Trang bị thế giới quan và phương pháp luận khoa học", correct: true },
    { text: "Thay thế các khoa học khác", correct: false },
    { text: "Chỉ dùng trong nghiên cứu", correct: false }
  ]
}

];
// Danh sách câu hỏi khó (50 câu cuối)

// Các biến toàn cục
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswers = [];
let answeredQuestions = [];
let shuffledQuestions = [];
let answerShuffled = false;
let isCheckingAnswer = false;
let currentGroup = 'easy'; // 'easy' hoặc 'hard'
let currentQuestions = easyQuestions;
// DOM Elements - THÊM DÒNG NÀY
const questionsListElement = document.getElementById('questions-list');
// DOM Elements
const questionElement = document.getElementById('question');
const answersContainer = document.getElementById('answers-container');
const scoreElement = document.getElementById('score');
const progressElement = document.getElementById('progress');
const progressTextElement = document.getElementById('progress-text');
const prevButton = document.getElementById('prev-btn');
const nextButton = document.getElementById('next-btn');
const submitButton = document.getElementById('submit-btn');
const showAnswerButton = document.getElementById('show-answer-btn');
const shuffleQuestionsButton = document.getElementById('shuffle-questions');
const shuffleAnswersButton = document.getElementById('shuffle-answers');
const resetButton = document.getElementById('reset-btn');
const resultContainer = document.getElementById('result-container');
const resultSummaryElement = document.getElementById('result-summary');
const scoreBreakdownElement = document.getElementById('score-breakdown');
const reviewButton = document.getElementById('review-btn');
const questionNumberElement = document.getElementById('question-number');
const questionGroupElement = document.getElementById('question-group');
const groupEasyButton = document.getElementById('group-easy');
const groupHardButton = document.getElementById('group-hard');

// Hàm khởi tạo quiz
function initQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    currentQuestions = currentGroup === 'easy' ? easyQuestions : hardQuestions;
    
    // Khởi tạo mảng với độ dài bằng số câu hỏi
    selectedAnswers = new Array(currentQuestions.length).fill(null);
    answeredQuestions = new Array(currentQuestions.length).fill(false);
    shuffledQuestions = [...Array(currentQuestions.length).keys()];
    answerShuffled = false;
    isCheckingAnswer = false;
    
    // Ẩn kết quả
    resultContainer.style.display = 'none';
    
    // Cập nhật điểm số và tiến độ
    updateScore();
    updateProgress();
    
    // Hiển thị câu hỏi đầu tiên
    showQuestion();
    
    // Cập nhật trạng thái nút
    updateButtons();
    
    // Cập nhật nút nhóm
    updateGroupButtons();
}

// Hàm hiển thị câu hỏi hiện tại
function showQuestion() {
    // Lấy chỉ số câu hỏi thực tế sau khi đảo
    const questionIndex = shuffledQuestions[currentQuestionIndex];
    const questionData = currentQuestions[questionIndex];
    
    // Hiển thị số câu hỏi và nhóm
    const questionNum = currentQuestionIndex + 1;
    const totalQuestions = currentQuestions.length;
    const globalQuestionNum = currentGroup === 'easy' ? questionNum : 100 + questionNum;
    
    questionNumberElement.textContent = `Câu ${globalQuestionNum}:`;
    questionGroupElement.textContent = currentGroup === 'easy' ? 'Nhóm trung bình' : 'Nhóm khó';
    
    // Hiển thị câu hỏi
    questionElement.textContent = questionData.question;
    
    // Xóa các đáp án cũ
    answersContainer.innerHTML = '';
    
    // Tạo mảng các đáp án
    let answers = questionData.answers;
    
    // Nếu đã chọn chế độ đảo đáp án, tạo bản sao và đảo thứ tự
    if (answerShuffled) {
        answers = [...questionData.answers];
        shuffleArray(answers);
    }
    
    // Tạo các nút đáp án
    const letters = ['A', 'B', 'C', 'D'];
    answers.forEach((answer, index) => {
        const answerElement = document.createElement('div');
        answerElement.classList.add('answer-option');
        
        // Kiểm tra xem đáp án này có được chọn trước đó không
        if (selectedAnswers[questionIndex] === index) {
            answerElement.classList.add('selected');
        }
        
        answerElement.innerHTML = `
            <div class="answer-letter">${letters[index]}</div>
            <div class="answer-text">${answer.text}</div>
        `;
        
        // Thêm sự kiện click
        answerElement.addEventListener('click', () => selectAnswer(index, questionIndex));
        
        answersContainer.appendChild(answerElement);
    });
    
    // Nếu đã kiểm tra câu hỏi này trước đó, hiển thị kết quả
    if (answeredQuestions[questionIndex]) {
        showAnswerFeedback(questionIndex);
    }
    
    // Cập nhật tiến độ
    updateProgress();
    updateButtons();
}

// Hàm chọn đáp án
function selectAnswer(answerIndex, questionIndex) {
    // Chỉ cho phép chọn nếu chưa kiểm tra câu hỏi này
    if (!answeredQuestions[questionIndex]) {
        selectedAnswers[questionIndex] = answerIndex;
        showQuestion();
    }
}

// Hàm hiển thị phản hồi đáp án (đúng/sai)
function showAnswerFeedback(questionIndex) {
    const questionData = currentQuestions[questionIndex];
    const answerOptions = document.querySelectorAll('.answer-option');
    const selectedAnswerIndex = selectedAnswers[questionIndex];
    
    // Tìm đáp án đúng trong mảng gốc
    const originalAnswers = questionData.answers;
    const correctAnswerIndex = originalAnswers.findIndex(answer => answer.correct);
    
    // Tìm vị trí của đáp án đúng trong mảng hiện tại (có thể đã bị đảo)
    let currentCorrectAnswerIndex = correctAnswerIndex;
    if (answerShuffled) {
        // Tìm vị trí của đáp án đúng trong mảng hiện tại
        const currentAnswers = Array.from(answerOptions).map(option => 
            option.querySelector('.answer-text').textContent
        );
        
        const correctAnswerText = originalAnswers[correctAnswerIndex].text;
        currentCorrectAnswerIndex = currentAnswers.indexOf(correctAnswerText);
    }
    
    // Đánh dấu các đáp án
    answerOptions.forEach((option, index) => {
        if (index === currentCorrectAnswerIndex) {
            option.classList.add('correct');
        } else if (selectedAnswerIndex === index) {
            option.classList.add('incorrect');
        }
        
        // Vô hiệu hóa tương tác sau khi đã kiểm tra
        option.style.pointerEvents = 'none';
    });
}

// Hàm kiểm tra đáp án
function checkAnswer() {
    const questionIndex = shuffledQuestions[currentQuestionIndex];
    const selectedAnswerIndex = selectedAnswers[questionIndex];
    
    // Kiểm tra xem người dùng đã chọn đáp án chưa
    if (selectedAnswerIndex === null) {
        alert("Vui lòng chọn một đáp án trước khi kiểm tra!");
        return;
    }
    
    // Kiểm tra đáp án
    const isCorrect = currentQuestions[questionIndex].answers[selectedAnswerIndex].correct;
    
    // Đánh dấu là đã kiểm tra câu hỏi này
    answeredQuestions[questionIndex] = true;
    isCheckingAnswer = true;
    
    // Hiển thị phản hồi
    showAnswerFeedback(questionIndex);
    
    // Cập nhật điểm số nếu đúng
    if (isCorrect) {
        score++;
        updateScore();
    }
    
    // Cập nhật nút
    updateButtons();
    
    // Tự động chuyển sang câu tiếp theo sau 1.5 giây (nếu không phải câu cuối)
    if (currentQuestionIndex < currentQuestions.length - 1) {
        setTimeout(() => {
            if (isCheckingAnswer) {
                currentQuestionIndex++;
                isCheckingAnswer = false;
                showQuestion();
            }
        }, 1500);
    }
}

// Hàm hiển thị đáp án đúng (không tính điểm)
function showCorrectAnswer() {
    const questionIndex = shuffledQuestions[currentQuestionIndex];
    
    // Nếu đã chọn đáp án, kiểm tra luôn
    if (selectedAnswers[questionIndex] !== null) {
        checkAnswer();
        return;
    }
    
    // Nếu chưa chọn, hiển thị đáp án đúng
    const questionData = currentQuestions[questionIndex];
    const answerOptions = document.querySelectorAll('.answer-option');
    
    // Tìm đáp án đúng trong mảng gốc
    const originalAnswers = questionData.answers;
    const correctAnswerIndex = originalAnswers.findIndex(answer => answer.correct);
    
    // Tìm vị trí của đáp án đúng trong mảng hiện tại (có thể đã bị đảo)
    let currentCorrectAnswerIndex = correctAnswerIndex;
    if (answerShuffled) {
        // Tìm vị trí của đáp án đúng trong mảng hiện tại
        const currentAnswers = Array.from(answerOptions).map(option => 
            option.querySelector('.answer-text').textContent
        );
        
        const correctAnswerText = originalAnswers[correctAnswerIndex].text;
        currentCorrectAnswerIndex = currentAnswers.indexOf(correctAnswerText);
    }
    
    // Hiển thị đáp án đúng
    answerOptions.forEach((option, index) => {
        if (index === currentCorrectAnswerIndex) {
            option.classList.add('correct');
        }
        
        // Vô hiệu hóa tương tác
        option.style.pointerEvents = 'none';
    });
    
    // Đánh dấu là đã xem đáp án
    answeredQuestions[questionIndex] = true;
    
    // Cập nhật nút
    updateButtons();
}

// Hàm hiển thị kết quả cuối cùng
function showFinalResults() {
    // Tính điểm
    score = 0;
    for (let i = 0; i < currentQuestions.length; i++) {
        const questionIndex = shuffledQuestions[i];
        const selectedAnswerIndex = selectedAnswers[questionIndex];
        
        if (selectedAnswerIndex !== null && 
            currentQuestions[questionIndex].answers[selectedAnswerIndex].correct) {
            score++;
        }
    }
    
    updateScore();
    resultContainer.style.display = 'block';
    
    // Tính phần trăm
    const totalQuestions = currentQuestions.length;
    const percentage = Math.round((score / totalQuestions) * 100);
    
    // Hiển thị thông báo kết quả
    const groupName = currentGroup === 'easy' ? '100 câu trung bình' : '50 câu khó';
    let resultMessage = `
        <h4>Kết quả bài kiểm tra - ${groupName}</h4>
        <div class="result-stats">
            <p><strong>Điểm số:</strong> <span class="score-highlight">${score}/${totalQuestions}</span> (${percentage}%)</p>
            <p><strong>Thời gian:</strong> ${new Date().toLocaleDateString('vi-VN')}</p>
        </div>
    `;
    
    let performanceMessage = '';
    if (percentage >= 90) {
        performanceMessage = `<div class="performance excellent">🎉 Xuất sắc! Bạn có kiến thức triết học rất tốt.</div>`;
    } else if (percentage >= 70) {
        performanceMessage = `<div class="performance good">👍 Khá tốt! Bạn đã nắm được nhiều kiến thức triết học.</div>`;
    } else if (percentage >= 50) {
        performanceMessage = `<div class="performance average">😊 Đạt yêu cầu! Hãy ôn tập thêm để cải thiện kết quả.</div>`;
    } else {
        performanceMessage = `<div class="performance poor">📚 Cần cố gắng hơn! Hãy học lại các kiến thức cơ bản về triết học Mác - Lênin.</div>`;
    }
    
    resultMessage += performanceMessage;
    resultSummaryElement.innerHTML = resultMessage;
    
    // Hiển thị chi tiết từng câu hỏi
    scoreBreakdownElement.innerHTML = '<h4>Chi tiết từng câu hỏi:</h4>';
    
    for (let i = 0; i < totalQuestions; i++) {
        const questionIndex = shuffledQuestions[i];
        const questionData = currentQuestions[questionIndex];
        const selectedAnswerIndex = selectedAnswers[questionIndex];
        
        let isCorrect = false;
        let userAnswerText = 'Chưa trả lời';
        let correctAnswerText = '';
        
        if (selectedAnswerIndex !== null) {
            isCorrect = questionData.answers[selectedAnswerIndex].correct;
            userAnswerText = questionData.answers[selectedAnswerIndex].text;
        }
        
        // Tìm đáp án đúng
        const correctAnswer = questionData.answers.find(answer => answer.correct);
        if (correctAnswer) {
            correctAnswerText = correctAnswer.text;
        }
        
        const questionResult = document.createElement('div');
        questionResult.classList.add('question-result');
        questionResult.classList.add(isCorrect ? 'correct' : 'incorrect');
        
        const icon = isCorrect ? '✓' : '✗';
        const resultText = isCorrect ? 'Đúng' : 'Sai';
        const globalQuestionNum = currentGroup === 'easy' ? i + 1 : 100 + i + 1;
        
        questionResult.innerHTML = `
            <span class="result-icon">${icon}</span>
            <div class="result-question">
                <div class="question-text"><strong>Câu ${globalQuestionNum}:</strong> ${questionData.question.substring(0, 100)}...</div>
                <div class="answer-info">
                    <strong>Kết quả:</strong> ${resultText}<br>
                    ${!isCorrect && selectedAnswerIndex !== null ? 
                        `<strong>Đáp án của bạn:</strong> ${userAnswerText}<br>
                         <strong>Đáp án đúng:</strong> ${correctAnswerText}` : 
                        `<strong>Đáp án đúng:</strong> ${correctAnswerText}`}
                </div>
            </div>
        `;
        
        scoreBreakdownElement.appendChild(questionResult);
    }
    
    // Cuộn đến phần kết quả
    resultContainer.scrollIntoView({ behavior: 'smooth' });
}

// Hàm cập nhật điểm số
function updateScore() {
    scoreElement.textContent = `${score}/${currentQuestions.length}`;
}

// Hàm cập nhật tiến độ
function updateProgress() {
    const progressPercentage = ((currentQuestionIndex + 1) / currentQuestions.length) * 100;
    progressElement.style.width = `${progressPercentage}%`;
    
    const questionNum = currentQuestionIndex + 1;
    const globalQuestionNum = currentGroup === 'easy' ? questionNum : 100 + questionNum;
    const totalQuestions = currentGroup === 'easy' ? 100 : 50;
    
    progressTextElement.textContent = `Câu ${globalQuestionNum}/${currentGroup === 'easy' ? 100 : 150}`;
}

// Hàm cập nhật trạng thái nút
function updateButtons() {
    const questionIndex = shuffledQuestions[currentQuestionIndex];
    
    // Nút "Câu trước"
    prevButton.disabled = currentQuestionIndex === 0;
    
    // Nút "Câu tiếp theo"
    nextButton.disabled = currentQuestionIndex === currentQuestions.length - 1;
    
    // Nút "Kiểm tra đáp án"
    submitButton.disabled = selectedAnswers[questionIndex] === null || 
                           answeredQuestions[questionIndex];
    
    // Nút "Xem đáp án"
    showAnswerButton.disabled = answeredQuestions[questionIndex];
    
    // Thay đổi văn bản nút "Kiểm tra đáp án"
    if (currentQuestionIndex === currentQuestions.length - 1) {
        submitButton.innerHTML = '<i class="fas fa-flag-checkered"></i> Xem kết quả';
        submitButton.onclick = showFinalResults;
    } else {
        submitButton.innerHTML = '<i class="fas fa-check-circle"></i> Kiểm tra đáp án';
        submitButton.onclick = checkAnswer;
    }
    
    // Thay đổi màu nút nếu đã kiểm tra
    if (answeredQuestions[questionIndex]) {
        submitButton.style.backgroundColor = '#e0e0e0';
        submitButton.style.color = '#666';
        submitButton.style.cursor = 'default';
    } else {
        submitButton.style.backgroundColor = '';
        submitButton.style.color = '';
        submitButton.style.cursor = 'pointer';
    }
}

// Hàm cập nhật nút nhóm
function updateGroupButtons() {
    if (currentGroup === 'easy') {
        groupEasyButton.classList.add('active');
        groupHardButton.classList.remove('active');
    } else {
        groupEasyButton.classList.remove('active');
        groupHardButton.classList.add('active');
    }
}

// Hàm đảo mảng (Fisher-Yates shuffle)
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Hàm đảo thứ tự câu hỏi
function shuffleQuestions() {
    // Đảo mảng chỉ số câu hỏi
    shuffleArray(shuffledQuestions);
    
    // Đặt lại chỉ số câu hỏi hiện tại
    currentQuestionIndex = 0;
    
    // Đặt lại các đáp án đã chọn
    selectedAnswers.fill(null);
    answeredQuestions.fill(false);
    
    // Hiển thị câu hỏi đầu tiên
    showQuestion();
    
    // Thông báo
    alert(`Thứ tự câu hỏi ${currentGroup === 'easy' ? 'trung bình' : 'khó'} đã được đảo ngẫu nhiên!`);
}

// Hàm đảo thứ tự đáp án
function shuffleAnswers() {
    answerShuffled = !answerShuffled;
    
    // Cập nhật văn bản nút
    if (answerShuffled) {
        shuffleAnswersButton.innerHTML = '<i class="fas fa-retweet"></i> Tắt đảo đáp án';
        shuffleAnswersButton.style.backgroundColor = '#e3f2fd';
        shuffleAnswersButton.style.color = '#1565c0';
        alert("Chế độ đảo đáp án đã được bật!");
    } else {
        shuffleAnswersButton.innerHTML = '<i class="fas fa-retweet"></i> Đảo đáp án';
        shuffleAnswersButton.style.backgroundColor = '';
        shuffleAnswersButton.style.color = '';
        alert("Chế độ đảo đáp án đã được tắt!");
    }
    
    // Hiển thị lại câu hỏi hiện tại với thứ tự đáp án mới
    showQuestion();
}

// Hàm chuyển đổi nhóm câu hỏi
function switchGroup(group) {
    currentGroup = group;
    initQuiz();
}

// Hàm chuyển đến câu hỏi tiếp theo
function goToNextQuestion() {
    if (currentQuestionIndex < currentQuestions.length - 1) {
        currentQuestionIndex++;
        isCheckingAnswer = false;
        showQuestion();
    }
}

// Hàm chuyển đến câu hỏi trước đó
function goToPrevQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        isCheckingAnswer = false;
        showQuestion();
    }
}

// Hàm xem lại các câu sai
function reviewIncorrectAnswers() {
    // Tìm các câu sai
    const incorrectIndices = [];
    for (let i = 0; i < currentQuestions.length; i++) {
        const questionIndex = shuffledQuestions[i];
        const selectedAnswerIndex = selectedAnswers[questionIndex];
        
        if (selectedAnswerIndex !== null && 
            !currentQuestions[questionIndex].answers[selectedAnswerIndex].correct) {
            incorrectIndices.push(i);
        }
    }
    
    if (incorrectIndices.length === 0) {
        alert("Bạn không có câu nào trả lời sai!");
        return;
    }
    
    // Chuyển đến câu sai đầu tiên
    currentQuestionIndex = incorrectIndices[0];
    showQuestion();
    
    alert(`Bạn có ${incorrectIndices.length} câu trả lời sai. Đang chuyển đến câu sai đầu tiên.`);
}

// Gán sự kiện cho các nút
prevButton.addEventListener('click', goToPrevQuestion);
nextButton.addEventListener('click', goToNextQuestion);
shuffleQuestionsButton.addEventListener('click', shuffleQuestions);
shuffleAnswersButton.addEventListener('click', shuffleAnswers);
resetButton.addEventListener('click', initQuiz);
showAnswerButton.addEventListener('click', showCorrectAnswer);
reviewButton.addEventListener('click', reviewIncorrectAnswers);
groupEasyButton.addEventListener('click', () => switchGroup('easy'));
groupHardButton.addEventListener('click', () => switchGroup('hard'));

// Xử lý nút submit - kiểm tra xem là kiểm tra câu hỏi hay xem kết quả
submitButton.addEventListener('click', function() {
    const questionIndex = shuffledQuestions[currentQuestionIndex];
    
    if (currentQuestionIndex === currentQuestions.length - 1 && answeredQuestions[questionIndex]) {
        showFinalResults();
    } else if (!answeredQuestions[questionIndex]) {
        checkAnswer();
    }
});

// Khởi tạo quiz khi trang được tải
window.addEventListener('DOMContentLoaded', initQuiz);