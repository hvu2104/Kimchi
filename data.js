// Dữ liệu mẫu để minh họa giao diện. Khi có máy chủ, thay file này bằng dữ liệu thật (API hoặc JSON xuất từ CSDL).
// Điểm review được tính từ `dist` (số đánh giá 5★, 4★, 3★, 2★, 1★), không nhập tay.
window.UP = {
  notices: [
    { id: "dkhp-hk2", title: "Đăng ký học phần học kỳ II, năm học 2026–2027", date: "2026-12-02", due: "2026-12-12", unit: "Phòng Đào tạo", cat: "Đăng ký học phần", kind: "official", src: "https://ulis.vnu.edu.vn",
      body: "Sinh viên đăng ký học phần trên cổng đăng ký của ĐHQGHN theo lịch của từng khóa. Kiểm tra điều kiện tiên quyết trước khi đăng ký và in phiếu đăng ký sau khi hoàn tất." },
    { id: "hocphi-hk2", title: "Thời hạn nộp học phí học kỳ II", date: "2026-11-30", due: "2026-12-20", unit: "Phòng Kế hoạch – Tài chính", cat: "Quy chế, chính sách", kind: "official", src: "https://ulis.vnu.edu.vn",
      body: "Học phí nộp qua tài khoản ngân hàng liên kết với mã sinh viên. Sinh viên nộp muộn có thể bị hủy kết quả đăng ký học phần." },
    { id: "hb-kkht", title: "Xét học bổng khuyến khích học tập học kỳ I", date: "2026-11-28", due: "2026-12-15", unit: "Phòng Công tác HSSV", cat: "Học bổng", kind: "official", src: "https://ulis.vnu.edu.vn",
      body: "Danh sách dự kiến được công bố tại các khoa. Sinh viên có thắc mắc gửi phản hồi về khoa trước hạn." },
    { id: "lichthi-hk1", title: "Lịch thi cuối kỳ học kỳ I (đợt 1)", date: "2026-11-25", unit: "Phòng Khảo thí & ĐBCL", cat: "Lịch học, lịch thi", kind: "official", src: "https://ulis.vnu.edu.vn",
      body: "Sinh viên tra cứu lịch thi cá nhân, mang thẻ sinh viên khi dự thi. Trường hợp trùng lịch báo về khoa quản lý học phần." },
    { id: "ngayhoi-vl", title: "Ngày hội việc làm cho sinh viên ngành ngôn ngữ", date: "2026-11-20", due: "2026-12-06", unit: "Đoàn Thanh niên", cat: "Hoạt động, sự kiện", kind: "official", src: "https://ulis.vnu.edu.vn",
      body: "Gian hàng của các doanh nghiệp dịch thuật, giáo dục và du lịch. Sinh viên đăng ký tham gia để được tính điểm rèn luyện." },
    { id: "quyche-dt", title: "Quy chế đào tạo đại học: những điểm sinh viên hay hỏi", date: "2026-11-14", unit: "Nhóm U-PGEON tổng hợp", cat: "Quy chế, chính sách", kind: "reference",
      body: "Tóm tắt điều kiện rút học phần, học cải thiện, cảnh báo học tập. Nội dung do nhóm tổng hợp từ câu hỏi của sinh viên, không thay thế văn bản của trường." },
    { id: "hb-ngoai", title: "Học bổng doanh nghiệp cho sinh viên năm 2 và năm 3", date: "2026-11-10", due: "2026-12-30", unit: "Phòng Công tác HSSV", cat: "Học bổng", kind: "official", src: "https://ulis.vnu.edu.vn",
      body: "Hồ sơ gồm bảng điểm, thư giới thiệu của khoa và bài luận ngắn. Nộp bản giấy tại văn phòng Phòng Công tác HSSV." },
    { id: "kn-tuchon", title: "Kinh nghiệm chọn môn tự chọn kỳ II (tổng hợp từ hỏi đáp)", date: "2026-11-08", unit: "Cộng đồng U-PGEON", cat: "Đăng ký học phần", kind: "reference",
      body: "Tổng hợp các câu trả lời được bình chọn nhiều nhất trong mục Hỏi đáp về môn tự chọn. Đây là ý kiến của sinh viên, mang tính tham khảo." },
    { id: "clb-dich", title: "CLB Biên – Phiên dịch tuyển thành viên khóa mới", date: "2026-11-03", unit: "CLB sinh viên", cat: "Hoạt động, sự kiện", kind: "reference",
      body: "Vòng đơn và vòng phỏng vấn ngắn bằng tiếng Anh. Thông tin do CLB gửi, nhóm U-PGEON đăng lại." }
  ],

  courses: [
    { code: "ENG3051", name: "Biên dịch nâng cao", credits: 3, faculty: "Khoa Anh", teacher: "Tổ Biên dịch, Khoa Anh", difficulty: "Trung bình", load: "Khá nhiều", dist: [13, 9, 4, 2, 0], updated: "2026-11-21", tags: ["dịch", "biên dịch"],
      reviews: [
        { rating: 4, difficulty: "Trung bình", load: "Khá nhiều", text: "Bài dịch hàng tuần khá nặng nhưng được chữa kỹ. Nên làm bảng thuật ngữ riêng ngay từ tuần đầu.", who: "Ẩn danh", term: "HK I 2025–2026" },
        { rating: 5, difficulty: "Trung bình", load: "Nhiều", text: "Kiểm tra giữa kỳ dịch tại lớp 90 phút, được mang từ điển giấy. Đọc kỹ phần cách chấm trong đề cương.", who: "Ẩn danh", term: "HK II 2024–2025" },
        { rating: 3, difficulty: "Khó", load: "Khá nhiều", text: "Văn bản kinh tế và pháp lý chiếm nửa kỳ, ai chưa học Dịch chuyên ngành sẽ thấy hơi đuối.", who: "Thu Trang", term: "HK II 2024–2025" }
      ] },
    { code: "ENG3021", name: "Phiên dịch 1", credits: 3, faculty: "Khoa Anh", teacher: "Tổ Phiên dịch, Khoa Anh", difficulty: "Khó", load: "Nhiều", dist: [12, 15, 8, 4, 2], updated: "2026-11-02", tags: ["dịch", "phiên dịch"],
      reviews: [
        { rating: 4, difficulty: "Khó", load: "Nhiều", text: "Áp lực nhất là phần dịch đuổi. Tập ghi chú bằng ký hiệu từ sớm, mỗi ngày nghe tin 15 phút là thấy khác.", who: "Minh Anh", term: "HK II 2025–2026" },
        { rating: 3, difficulty: "Khó", load: "Nhiều", text: "Lớp đông nên mỗi buổi chỉ được dịch một hai lượt. Nên lập nhóm tự luyện ngoài giờ.", who: "Ẩn danh", term: "HK I 2025–2026" }
      ] },
    { code: "ENG2011", name: "Ngữ âm học tiếng Anh", credits: 3, faculty: "Khoa Anh", teacher: "Tổ Ngôn ngữ học, Khoa Anh", difficulty: "Trung bình", load: "Vừa", dist: [38, 18, 5, 2, 0], updated: "2026-10-30", tags: ["ngữ âm", "phát âm"],
      reviews: [
        { rating: 5, difficulty: "Trung bình", load: "Vừa", text: "Phiên âm IPA lúc đầu hơi rối, nhưng bài tập ghi âm hàng tuần giúp sửa phát âm thật sự.", who: "Ẩn danh", term: "HK I 2025–2026" }
      ] },
    { code: "ENG2020", name: "Dẫn luận ngôn ngữ học", credits: 3, faculty: "Khoa Anh", teacher: "Tổ Ngôn ngữ học, Khoa Anh", difficulty: "Trung bình", load: "Vừa", dist: [9, 14, 6, 1, 0], updated: "2026-10-12", tags: ["ngôn ngữ học"], reviews: [] },
    { code: "ENG3040", name: "Ngôn ngữ học đối chiếu", credits: 3, faculty: "Khoa Anh", teacher: "Tổ Ngôn ngữ học, Khoa Anh", difficulty: "Khó", load: "Nhiều", dist: [4, 9, 5, 3, 1], updated: "2026-11-21", tags: ["ngôn ngữ học"],
      reviews: [
        { rating: 3, difficulty: "Khó", load: "Nhiều", text: "Nhiều lý thuyết, bài tiểu luận cuối kỳ phải có ví dụ đối chiếu Anh – Việt tự thu thập. Bắt đầu gom ví dụ từ giữa kỳ.", who: "Ẩn danh", term: "HK I 2025–2026" }
      ] },
    { code: "VLC1001", name: "Tiếng Việt thực hành", credits: 2, faculty: "Bộ môn Việt ngữ", teacher: "Bộ môn Việt ngữ", difficulty: "Dễ", load: "Ít", dist: [6, 8, 4, 1, 0], updated: "2026-09-18", tags: ["tự chọn", "dễ", "đại cương"], reviews: [] },
    { code: "JPN2005", name: "Đất nước học Nhật Bản", credits: 2, faculty: "Khoa Nhật", teacher: "Khoa Nhật", difficulty: "Dễ", load: "Vừa", dist: [8, 3, 1, 0, 0], updated: "2026-10-05", tags: ["tự chọn", "văn hóa"],
      reviews: [
        { rating: 5, difficulty: "Dễ", load: "Vừa", text: "Môn tự chọn nhẹ nhàng, thuyết trình nhóm về một lễ hội. Hợp với ai muốn thêm tín chỉ mà không quá áp lực.", who: "Hà My", term: "HK II 2025–2026" }
      ] },
    { code: "INE1050", name: "Lịch sử giao thương các nước Đông Á", credits: 3, faculty: "Giảng viên thỉnh giảng", teacher: "Giảng viên thỉnh giảng", difficulty: "Khó", load: "Khá nhiều", dist: [5, 12, 11, 6, 3], updated: "2026-11-11", tags: ["lịch sử", "Đông Á", "tự chọn"], reviews: [] },
    { code: "FRE3012", name: "Văn học Pháp thế kỷ XX", credits: 3, faculty: "Khoa Pháp", teacher: "Khoa Pháp", difficulty: "Chưa rõ", load: "Chưa rõ", dist: [1, 1, 1, 0, 0], updated: "2026-10-01", tags: ["văn học"], reviews: [] },
    { code: "PHI1006", name: "Triết học Mác – Lênin", credits: 3, faculty: "Khoa Lý luận chính trị", teacher: "Khoa Lý luận chính trị", difficulty: "Trung bình", load: "Vừa", dist: [10, 21, 17, 5, 2], updated: "2026-09-25", tags: ["đại cương", "bắt buộc"], reviews: [] }
  ],

  docs: [
    { id: "d-bd-dc", title: "Đề cương học phần Biên dịch nâng cao", type: "Đề cương", course: "ENG3051", faculty: "Khoa Anh", by: "Ban học tập lớp QH2023", date: "2026-09-10", src: "Phát tại lớp, tuần 1", desc: "Mục tiêu, lịch 15 tuần, cách tính điểm và danh mục tài liệu tham khảo." },
    { id: "d-na-slide", title: "Slide Ngữ âm học, tuần 1–6", type: "Slide bài giảng", course: "ENG2011", faculty: "Khoa Anh", by: "Ẩn danh (đã xác minh)", date: "2026-10-02", src: "Giảng viên cho phép chia sẻ", desc: "Bảng IPA, nguyên âm, phụ âm, trọng âm từ. Bản PDF xuất từ slide trên lớp." },
    { id: "d-pd-de", title: "Đề thi tham khảo Phiên dịch 1 (2024)", type: "Đề thi tham khảo", course: "ENG3021", faculty: "Khoa Anh", by: "CLB Biên – Phiên dịch", date: "2026-06-18", src: "Đề do sinh viên ghi lại sau buổi thi", desc: "Hai đoạn dịch đuổi Anh – Việt và một đoạn Việt – Anh, có gợi ý thuật ngữ." },
    { id: "d-kt-tn", title: "Bảng thuật ngữ kinh tế Anh – Việt", type: "Từ điển, tài nguyên ngoại ngữ", course: "INE1050", faculty: "Giảng viên thỉnh giảng", by: "Nhóm ôn thi K58", date: "2026-05-30", src: "Tự biên soạn", desc: "Khoảng 400 thuật ngữ vi mô, xếp theo chương của giáo trình." },
    { id: "d-dc-on", title: "Tổng hợp bài ôn Ngôn ngữ học đối chiếu", type: "Tài liệu ôn tập", course: "ENG3040", faculty: "Khoa Anh", by: "Ẩn danh (đã xác minh)", date: "2026-11-21", src: "Tự biên soạn", desc: "Tóm tắt từng chương kèm ví dụ đối chiếu Anh – Việt và câu hỏi tự luyện." },
    { id: "d-dl-dc", title: "Đề cương Dẫn luận ngôn ngữ học", type: "Đề cương", course: "ENG2020", faculty: "Khoa Anh", by: "Ban học tập lớp QH2024", date: "2026-09-08", src: "Phát tại lớp, tuần 1", desc: "Lịch học, bài đọc bắt buộc theo tuần và tiêu chí chấm tiểu luận." },
    { id: "d-jp-slide", title: "Slide Đất nước học Nhật Bản: lễ hội bốn mùa", type: "Slide bài giảng", course: "JPN2005", faculty: "Khoa Nhật", by: "Hà My", date: "2026-10-14", src: "Giảng viên cho phép chia sẻ", desc: "Phần trình bày về các lễ hội theo mùa, dùng cho bài thuyết trình nhóm." },
    { id: "d-tr-on", title: "Đề cương ôn tập Triết học Mác – Lênin", type: "Tài liệu ôn tập", course: "PHI1006", faculty: "Khoa Lý luận chính trị", by: "Liên chi đoàn Khoa Anh", date: "2026-12-01", src: "Tự biên soạn từ giáo trình", desc: "Hệ thống câu hỏi tự luận theo chương, có dàn ý trả lời ngắn." }
  ],

  questions: [
    { id: "q1", title: "Rút học phần sau hạn đăng ký có được không?", topic: "Quy chế đào tạo", date: "2026-11-29", by: "Ẩn danh", body: "Mình đăng ký dư một môn, giờ hết đợt điều chỉnh rồi. Có cách nào rút không hay phải học hết?", solved: true,
      answers: [
        { id: "q1a1", by: "Đức Minh", date: "2026-11-29", votes: 14, accepted: true, text: "Hết đợt điều chỉnh thì không rút trên hệ thống được nữa. Bạn làm đơn xin rút gửi khoa, khoa xét từng trường hợp. Nếu không được duyệt thì vẫn phải học hoặc nhận điểm F cho môn đó." },
        { id: "q1a2", by: "Ẩn danh", date: "2026-11-30", votes: 3, text: "Năm ngoái mình nộp đơn trong tuần thứ 3 thì được duyệt, sang tuần 5 thì bị từ chối. Nộp càng sớm càng tốt." }
      ] },
    { id: "q2", title: "Kỳ II nên học Phiên dịch 1 cùng lúc với Biên dịch nâng cao không?", topic: "Kinh nghiệm học tập", date: "2026-11-25", by: "Lan Phương", body: "Hai môn đều nặng, mình sợ ôm không nổi. Ai học song song rồi cho mình xin kinh nghiệm.", solved: true,
      answers: [
        { id: "q2a1", by: "Ẩn danh", date: "2026-11-26", votes: 9, accepted: true, text: "Học được, nhưng đừng thêm môn chuyên ngành nặng thứ ba. Mình ghép thêm một môn tự chọn 2 tín chỉ cho nhẹ." },
        { id: "q2a2", by: "Quang Huy", date: "2026-11-27", votes: 4, text: "Biên dịch có bài nộp hàng tuần, Phiên dịch thì cần luyện nghe đều. Lập lịch cố định từ tuần đầu thì ổn." }
      ] },
    { id: "q3", title: "Học bổng khuyến khích có xét điểm rèn luyện không?", topic: "Học bổng", date: "2026-11-20", by: "Ẩn danh", body: "Điểm học tập của mình đủ nhưng điểm rèn luyện chỉ loại khá. Có ảnh hưởng không?", solved: true,
      answers: [
        { id: "q3a1", by: "Ẩn danh", date: "2026-11-21", votes: 6, accepted: true, text: "Có xét. Mức học bổng phụ thuộc cả điểm học tập và điểm rèn luyện, xem chi tiết trong thông báo xét học bổng của Phòng Công tác HSSV." }
      ] },
    { id: "q4", title: "Môn tự chọn nào ít bài tập mà vẫn học được nhiều?", topic: "Đăng ký học phần", date: "2026-11-18", by: "Ẩn danh", body: "Kỳ này mình cần thêm 2 tín chỉ tự chọn. Muốn học môn có ích chứ không chỉ để đủ tín.", solved: false,
      answers: [
        { id: "q4a1", by: "Hà My", date: "2026-11-18", votes: 5, text: "Đất nước học Nhật Bản: thuyết trình nhóm một lần, còn lại nghe giảng và thảo luận. Học vui mà biết thêm nhiều." },
        { id: "q4a2", by: "Ẩn danh", date: "2026-11-19", votes: 2, text: "Tiếng Việt thực hành nhẹ, giúp viết báo cáo và email tốt hơn. Hợp với năm nhất." }
      ] },
    { id: "q5", title: "Đăng ký tình nguyện viên ngày hội việc làm ở đâu?", topic: "Hoạt động sinh viên", date: "2026-11-21", by: "Ẩn danh", body: "Mình muốn làm tình nguyện viên để lấy điểm rèn luyện, không thấy link đăng ký.", solved: false,
      answers: [
        { id: "q5a1", by: "Ẩn danh", date: "2026-11-22", votes: 1, text: "Link nằm trên fanpage Đoàn trường, ghim ở đầu trang. Hạn khá gấp nên đăng ký sớm." }
      ] }
  ],

  topics: ["Đăng ký học phần", "Quy chế đào tạo", "Kinh nghiệm học tập", "Học bổng", "Hoạt động sinh viên"],
  docTypes: ["Slide bài giảng", "Đề cương", "Đề thi tham khảo", "Tài liệu ôn tập", "Từ điển, tài nguyên ngoại ngữ"],
  popular: ["Môn tự chọn dễ đạt điểm cao", "Học bổng cho sinh viên năm 2", "Kinh nghiệm đăng ký tín chỉ", "Tài liệu ôn thi tiếng Anh"],

  // Chương trình mẫu: KHÔNG phải chương trình đào tạo chính thức của ULIS. [mã, tên, tín chỉ, loại]
  programs: {
    "ngon-ngu-anh": {
      name: "Ngôn ngữ Anh", total: 129,
      terms: [
        [["PHI1006", "Triết học Mác – Lênin", 3, "Bắt buộc"], ["VLC1001", "Tiếng Việt thực hành", 2, "Bắt buộc"], ["ENG1011", "Nghe – Nói 1", 3, "Bắt buộc"], ["ENG1012", "Đọc – Viết 1", 3, "Bắt buộc"], ["ENG1020", "Ngữ pháp tiếng Anh", 3, "Bắt buộc"], ["FLF1001", "Nhập môn ngành ngôn ngữ", 2, "Bắt buộc"]],
        [["PEC1008", "Kinh tế chính trị Mác – Lênin", 2, "Bắt buộc"], ["ENG1021", "Tiếng Anh học thuật", 3, "Bắt buộc"], ["ENG1022", "Tiếng Anh xã hội", 3, "Bắt buộc"], ["ENG2011", "Ngữ âm học tiếng Anh", 3, "Bắt buộc"], ["INE1050", "Lịch sử giao thương các nước Đông Á", 3, "Tự chọn"], ["HIS1001", "Lịch sử văn minh thế giới", 3, "Bắt buộc"]],
        [["PHI1002", "Chủ nghĩa xã hội khoa học", 2, "Bắt buộc"], ["ENG2020", "Dẫn luận ngôn ngữ học", 3, "Bắt buộc"], ["ENG2031", "Phiên dịch", 3, "Bắt buộc"], ["ENG2032", "Biên dịch", 3, "Bắt buộc"], ["ENG2040", "Đất nước học Anh – Mỹ", 3, "Bắt buộc"], ["JPN2005", "Đất nước học Nhật Bản", 2, "Tự chọn"]],
        [["HIS1002", "Lịch sử Đảng Cộng sản Việt Nam", 2, "Bắt buộc"], ["ENG2050", "Hình thái học – Cú pháp học", 3, "Bắt buộc"], ["ENG2041", "Nghe – Nói 4", 3, "Bắt buộc"], ["ENG2042", "Đọc – Viết 4", 3, "Bắt buộc"], ["ENG2060", "Văn học Anh", 3, "Bắt buộc"], ["FLF2001", "Ngoại ngữ hai, học phần 1", 2, "Bắt buộc"]],
        [["POL1001", "Tư tưởng Hồ Chí Minh", 2, "Bắt buộc"], ["ENG3011", "Lý thuyết dịch", 3, "Bắt buộc"], ["ENG3021", "Phiên dịch 1", 3, "Bắt buộc"], ["ENG3030", "Ngữ nghĩa học", 3, "Bắt buộc"], ["FLF2002", "Ngoại ngữ hai, học phần 2", 3, "Bắt buộc"], ["ENG3035", "Tiếng Anh thương mại", 3, "Tự chọn"]],
        [["ENG3040", "Ngôn ngữ học đối chiếu", 3, "Bắt buộc"], ["ENG3051", "Biên dịch nâng cao", 3, "Bắt buộc"], ["ENG3022", "Phiên dịch 2", 3, "Bắt buộc"], ["ENG3060", "Diễn ngôn học", 3, "Tự chọn"], ["FLF2003", "Ngoại ngữ hai, học phần 3", 3, "Bắt buộc"], ["ENG3070", "Kỹ năng thuyết trình", 1, "Tự chọn"]],
        [["ENG4010", "Dịch chuyên ngành kinh tế", 3, "Bắt buộc"], ["ENG4020", "Dịch văn học", 3, "Tự chọn"], ["ENG4030", "Thực tập chuyên ngành", 4, "Bắt buộc"], ["ENG4040", "Tiếng Anh pháp lý", 3, "Tự chọn"], ["ENG4050", "Phương pháp nghiên cứu", 3, "Bắt buộc"]],
        [["ENG4090", "Khóa luận tốt nghiệp", 7, "Bắt buộc"], ["ENG4060", "Thực tập tốt nghiệp", 5, "Bắt buộc"], ["ENG4070", "Chuyên đề dịch", 3, "Tự chọn"]]
      ]
    }
  },
  majors: [["ngon-ngu-anh", "Ngôn ngữ Anh"], ["", "Ngôn ngữ Pháp (chưa có dữ liệu)"], ["", "Ngôn ngữ Nhật (chưa có dữ liệu)"], ["", "Sư phạm tiếng Anh (chưa có dữ liệu)"]],
  cohorts: ["QH2023", "QH2024", "QH2025", "QH2026"]
};
