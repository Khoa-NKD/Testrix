const path = require('path');
const mammoth = require('mammoth');

/**
 * XÂY DỰNG ĐỀ ÔN TẬP TỔNG HỢP LỚP 11 - UNIT 4: ASEAN AND VIET NAM (144 CÂU: 112 TN + 32 TL)
 * Nguồn: Exam/Lop 11/On theo unit/Unit 4 - ASEAN and Viet Nam/de/Ôn tập Unit 4 lớp 11.docx
 * Trường THPT Võ Nguyên Giáp - Sở GD&ĐT TP. Đà Nẵng (Năm học 2026 - 2027)
 */

const DOCX_PATH = path.join(
  __dirname,
  '..',
  'Exam',
  'Lop 11',
  'On theo unit',
  'Unit 4 - ASEAN and Viet Nam',
  'de',
  'Ôn tập Unit 4 lớp 11.docx'
);

const SECTIONS = [
  {
    id: 'sec-l11-u4-1',
    title: 'I. VOCABULARY (TỪ VỰNG)',
    instruction: 'Mark the letter A, B, C, or D to indicate the correct answer to each of the following questions.',
    questionIndices: Array.from({ length: 15 }, (_, i) => i + 1)
  },
  {
    id: 'sec-l11-u4-2',
    title: 'II. PREPOSITIONS (GIỚI TỪ)',
    instruction: 'Mark the letter A, B, C, or D to indicate the correct preposition to complete each of the following sentences.',
    questionIndices: Array.from({ length: 10 }, (_, i) => i + 16)
  },
  {
    id: 'sec-l11-u4-3',
    title: 'III. PHRASES & COLLOCATIONS (CỤM TỪ CỐ ĐỊNH & CỤM ĐỘNG TỪ)',
    instruction: 'Mark the letter A, B, C, or D to indicate the correct word or phrase to complete each of the following sentences.',
    questionIndices: Array.from({ length: 12 }, (_, i) => i + 26)
  },
  {
    id: 'sec-l11-u4-4',
    title: 'IV. WORD FORM (TỪ LOẠI)',
    instruction: 'Mark the letter A, B, C, or D to indicate the correct form of the word to complete each of the following sentences.',
    questionIndices: Array.from({ length: 13 }, (_, i) => i + 38)
  },
  {
    id: 'sec-l11-u4-5',
    title: 'V. VOCABULARY, WORD FORM & PREPOSITIONS (LUYỆN TẬP TỔNG HỢP)',
    instruction: 'Mark the letter A, B, C, or D to indicate the correct answer to each of the following questions.',
    questionIndices: Array.from({ length: 15 }, (_, i) => i + 51)
  },
  {
    id: 'sec-l11-u4-6',
    title: 'VI. SYNONYMS (TỪ ĐỒNG NGHĨA)',
    instruction: 'Mark the letter A, B, C, or D to indicate the word(s) CLOSEST in meaning to the underlined word(s) in each of the following questions.',
    questionIndices: Array.from({ length: 8 }, (_, i) => i + 66)
  },
  {
    id: 'sec-l11-u4-7',
    title: 'VII. ANTONYMS (TỪ TRÁI NGHĨA)',
    instruction: 'Mark the letter A, B, C, or D to indicate the word(s) OPPOSITE in meaning to the underlined word(s) in each of the following questions.',
    questionIndices: Array.from({ length: 7 }, (_, i) => i + 74)
  },
  {
    id: 'sec-l11-u4-8',
    title: 'VIII. GRAMMAR – GERUNDS AS SUBJECTS AND OBJECTS (NGỮ PHÁP UNIT 4)',
    instruction: 'Mark the letter A, B, C, or D to indicate the correct answer to each of the following questions.',
    questionIndices: Array.from({ length: 32 }, (_, i) => i + 81)
  },
  {
    id: 'sec-l11-u4-9',
    title: 'IX. TỰ LUẬN – SENTENCE TRANSFORMATION (VIẾT LẠI CÂU DÙNG GERUNDS)',
    instruction: 'Rewrite each of the following sentences without changing its original meaning, using Gerunds (V-ing) and the given cues. (Học sinh tự gõ câu viết lại vào ô trống bên dưới).',
    questionIndices: Array.from({ length: 24 }, (_, i) => i + 113)
  },
  {
    id: 'sec-l11-u4-10',
    title: 'X. TỰ LUẬN – SENTENCE COMBINATION (KẾT HỢP CÂU DÙNG GERUNDS)',
    instruction: 'Combine each pair of sentences into one meaningful sentence using a Gerund (V-ing) and the prompt in brackets. (Học sinh tự gõ câu hoàn chỉnh vào ô trống bên dưới).',
    questionIndices: Array.from({ length: 8 }, (_, i) => i + 137)
  }
];

function getSectionId(num) {
  const sec = SECTIONS.find((s) => s.questionIndices.includes(num));
  return sec ? sec.id : 'sec-l11-u4-1';
}

function getCognitiveLevel(num) {
  if (num <= 50) return 'Nhận biết';
  if (num <= 112) return 'Thông hiểu';
  if (num <= 136) return 'Vận dụng';
  return 'Vận dụng cao';
}

const EXPLANATIONS = {
  // Section 1: Vocabulary (1-15)
  1: 'Tính từ "qualified" (có đủ năng lực, đủ tiêu chuẩn) phù hợp với ngữ cảnh tuyển chọn ứng viên cho Chương trình Tình nguyện viên Thanh niên ASEAN.',
  2: 'Cụm từ "an eye-opening experience" nghĩa là một trải nghiệm mở mang tầm mắt, giúp học sinh học hỏi thêm nhiều điều mới mẻ.',
  3: 'Cụm danh từ cố định "make a significant contribution to..." (có đóng góp to lớn vào việc duy trì hòa bình, an ninh và thịnh vượng).',
  4: '"theme" (chủ đề) phù hợp với ngữ cảnh: chủ đề chính của Diễn đàn Thanh niên ASEAN năm nay là phát triển bền vững và hành động khí hậu.',
  5: '"representatives" (đại diện): Mỗi quốc gia thành viên ASEAN sẽ cử hai đại diện học sinh tham dự hội nghị quốc tế tại Singapore.',
  6: '"live-streamed" (được phát trực tiếp) trên trang chính thức của tổ chức để thanh niên khắp Đông Nam Á có thể theo dõi.',
  7: '"solidarity" (tình đoàn kết) giữa mười quốc gia thành viên là nền tảng cho một Cộng đồng ASEAN thống nhất và vững mạnh.',
  8: '"splash water on each other" (té nước vào nhau) là phong tục truyền thống trong lễ hội năm mới ở Lào và Thái Lan để cầu chúc may mắn.',
  9: '"proposal" (bản đề xuất): Đoàn Thanh niên trường đã nộp bản đề xuất tổ chức Ngày hội Văn hóa ASEAN cho học sinh khối 11.',
  10: '"tug of war" (trò chơi kéo co) là trò chơi dân gian truyền thống thường được tổ chức cùng nhảy sạp trong các lễ hội giao lưu văn hóa.',
  11: '"compliments" (lời khen ngợi): Cô ấy nhận được nhiều lời khen ấm áp từ ban giám khảo về bài thuyết trình tự tin và lưu loát.',
  12: '"prosperity" (sự thịnh vượng): ASEAN hướng tới thúc đẩy tăng trưởng kinh tế, tiến bộ xã hội và thịnh vượng khu vực.',
  13: 'Cấu trúc "It is a great honour for sb to do sth" (Thật là một vinh dự lớn cho ai khi được làm gì).',
  14: '"principles" (các nguyên tắc): ASEAN hoạt động dựa trên các nguyên tắc cơ bản về tôn trọng lẫn nhau và không can thiệp công việc nội bộ.',
  15: '"parade" (cuộc diễu hành): Học sinh mặc trang phục dân tộc và diễu hành trên đường phố đầy màu sắc trong đêm văn hóa.',

  // Section 2: Prepositions (16-25)
  16: 'Cụm động từ "apply for + sth" = nộp đơn xin cái gì (học bổng, công việc).',
  17: 'Cụm động từ "participate in + sth" = tham gia vào hoạt động/dự án gì.',
  18: 'Cấu trúc "be qualified for + sth" = đủ tiêu chuẩn/năng lực cho vị trí hoặc chương trình nào.',
  19: 'Cụm cố định "make a contribution to + N/V-ing" = đóng góp vào việc gì.',
  20: 'Cụm tính từ "related to + sth" = liên quan đến vấn đề gì.',
  21: 'Cấu trúc "congratulate sb on + N/V-ing" = chúc mừng ai vì điều gì.',
  22: 'Cụm tính từ "be keen on + N/V-ing" = hào hứng, say mê tham gia việc gì.',
  23: 'Cấu trúc "apologize (to sb) for + V-ing" = xin lỗi vì đã làm gì.',
  24: 'Cấu trúc "be beneficial to + sb/sth" = có lợi cho ai/cái gì.',
  25: 'Cụm danh từ "show respect for + sb/sth" = bày tỏ lòng kính trọng đối với ai (tổ tiên).',

  // Section 3: Phrases & Collocations (26-37)
  26: 'Cụm danh từ cố định "leadership skills" = kỹ năng lãnh đạo.',
  27: 'Cụm danh từ "current issues" = các vấn đề thời sự hiện nay.',
  28: 'Cụm danh từ "cultural exchange programme" = chương trình giao lưu văn hóa (tính từ "cultural" bổ nghĩa cho "exchange programme").',
  29: 'Cụm động từ "put out a call for..." = phát đi lời kêu gọi tình nguyện viên.',
  30: 'Collocation "make arrangements for..." = chuẩn bị, sắp xếp cho sự kiện gì.',
  31: 'Cụm động từ "wash away" = gột rửa, cuốn trôi (vận xui trong năm cũ).',
  32: 'Cụm động từ "scare away" = xua đuổi (tà ma, điều xấu).',
  33: 'Collocation "raise public awareness (of...)" = nâng cao nhận thức cộng đồng. ("rise" là nội động từ không có tân ngữ theo sau).',
  34: 'Cụm động từ "get together" = tụ họp, gặp gỡ cùng nhau để thảo luận giải pháp.',
  35: 'Collocation "reach one\'s goal" = đạt được mục tiêu đề ra.',
  36: 'Collocation "play a vital role in + V-ing" = đóng vai trò thiết yếu trong việc gì.',
  37: 'Collocation "gain hands-on experience" = tích lũy kinh nghiệm thực tế.',

  // Section 4: Word Form (38-50)
  38: 'Sau tính từ "strong" cần danh từ làm tân ngữ của "need": "qualifications" (bằng cấp, năng lực chuyên môn).',
  39: 'Song song với danh từ "economic growth" và sau tính từ "social" cần danh từ: "prosperity" (sự thịnh vượng).',
  40: 'Song song với danh từ "long-term peace" sau liên từ "and" cần danh từ: "stability" (sự ổn định).',
  41: 'Sau "All" cần danh từ số nhiều chỉ người thực hiện hành động: "participants" (những người tham gia).',
  42: 'Sau "aims to" cần động từ nguyên mẫu: "strengthen" (củng cố, tăng cường).',
  43: 'Sau mạo từ "a" và tính từ "detailed" cần danh từ đếm được số ít: "proposal" (bản đề xuất).',
  44: 'Cụm danh từ "student representative" = đại diện học sinh (danh từ chỉ người).',
  45: 'Trước cụm danh từ "traditional dance" cần tính từ bổ nghĩa: "graceful" (duyên dáng, uyển chuyển).',
  46: 'Trước cụm danh từ "working language" cần tính từ: "official" (ngôn ngữ làm việc chính thức).',
  47: 'Trước danh từ "cooperation" cần tính từ bổ nghĩa: "regional" (hợp tác khu vực).',
  48: 'Trước danh từ "effort" cần tính từ: "voluntary" (nỗ lực tự nguyện).',
  49: 'Động từ chính "take place" chia ở số nhiều nên chủ ngữ cần danh từ số nhiều: "celebrations" (các lễ kỷ niệm).',
  50: 'Sau "an active" cần danh từ chỉ chủ thể đóng góp: "contributor" (người/quốc gia đóng góp tích cực).',

  // Section 5: Extended Practice (51-65)
  51: 'Cụm "be qualified for..." = đủ điều kiện/năng lực cho chương trình (tính từ mang nghĩa tích cực phù hợp ngữ cảnh trở thành tình nguyện viên).',
  52: 'Động từ "represent" = đại diện (cho quốc gia của họ tại các sự kiện quốc tế).',
  53: '"Cultural exchange" (giao lưu văn hóa) là cách tốt nhất giúp giới trẻ hiểu giá trị và quan điểm của các quốc gia khác.',
  54: 'Cụm động từ "stand for" = là viết tắt của (ASEAN là viết tắt của Association of Southeast Asian Nations).',
  55: 'Collocation "make a major contribution to..." = đóng góp to lớn vào hòa bình khu vực.',
  56: 'Cụm động từ "focus on + sth" = tập trung vào điều gì.',
  57: '"teamwork skills" (kỹ năng làm việc nhóm) phù hợp với ngữ cảnh "work together to solve problems" (cùng nhau giải quyết vấn đề).',
  58: '"live-streamed event" = sự kiện được phát trực tiếp qua mạng Internet.',
  59: '"cooperative relations" = quan hệ hợp tác giữa hai quốc gia.',
  60: 'Cấu trúc "consist of" = bao gồm (ASEAN gồm mười quốc gia Đông Nam Á). "include/involve/contain" không đi với giới từ "of".',
  61: 'Chủ ngữ cần danh từ số nhiều khớp với động từ "have been developing" và chỉ quan hệ quốc tế giữa các quốc gia: "relations".',
  62: 'Cụm "be given more opportunities to do sth" = được trao nhiều cơ hội hơn để làm gì.',
  63: '"leadership skills" (kỹ năng lãnh đạo) gắn liền với việc giao tiếp tốt và điều phối làm việc nhóm hiệu quả.',
  64: 'Sau mạo từ "the" và trước giới từ "of" cần danh từ: "development" (sự phát triển của cộng đồng ASEAN).',
  65: 'Cụm động từ "stand for" = viết tắt của (Lao PDR = Lao People\'s Democratic Republic).',

  // Section 6: Synonyms (66-73)
  66: '"take part in" = tham gia vào, đồng nghĩa với "participate in". (give up: từ bỏ; put off: trì hoãn; look after: chăm sóc).',
  67: '"promote" = thúc đẩy, khuyến khích, đồng nghĩa với "encourage". (prevent: ngăn chặn; ignore: phớt lờ; reduce: giảm).',
  68: '"qualified" = có đủ năng lực/trình độ, đồng nghĩa với "competent". (inexperienced: thiếu kinh nghiệm; reluctant: miễn cưỡng; careless: bất cẩn).',
  69: '"eye-opening" = mở mang tầm mắt, khai sáng, đồng nghĩa với "enlightening". (boring: nhàm chán; exhausting: kiệt sức; ordinary: bình thường).',
  70: '"current" = hiện nay, đương thời, đồng nghĩa với "present". (outdated: lỗi thời; ancient: cổ xưa; minor: nhỏ nhặt).',
  71: '"strengthening" = củng cố, tăng cường, đồng nghĩa với "reinforcing". (weakening: làm suy yếu; breaking: phá vỡ; delaying: trì hoãn).',
  72: '"proposal" = đề xuất, kiến nghị, đồng nghĩa với "suggestion". (refusal: từ chối; complaint: phàn nàn; punishment: trừng phạt).',
  73: '"compliment" = lời khen ngợi, đồng nghĩa với "praise". (criticism: chỉ trích; warning: cảnh báo; request: yêu cầu).',

  // Section 7: Antonyms (74-80)
  74: '"qualified" (đủ tiêu chuẩn, đủ năng lực) trái nghĩa với "unqualified" (không đủ tiêu chuẩn).',
  75: '"prosperity" (sự thịnh vượng, giàu có) trái nghĩa với "poverty" (sự nghèo đói).',
  76: '"stability" (sự ổn định) trái nghĩa với "instability" (sự bất ổn).',
  77: '"voluntary" (tự nguyện) trái nghĩa với "compulsory" (bắt buộc).',
  78: '"internal" (nội bộ, bên trong) trái nghĩa với "external" (bên ngoài).',
  79: '"support" (ủng hộ) trái nghĩa với "oppose" (phản đối). (back/uphold/encourage đều mang nghĩa ủng hộ).',
  80: 'Thành ngữ "see eye to eye" (đồng tình, nhất trí hoàn toàn) trái nghĩa với "disagree strongly" (bất đồng sâu sắc).',

  // Section 8: Grammar - Gerunds (81-112)
  81: 'Danh động từ (Gerund: V-ing) làm chủ ngữ của câu đi với động từ số ít "requires": "Applying for...".',
  82: 'Cấu trúc "look forward to + V-ing" = mong đợi làm gì.',
  83: 'Cấu trúc "suggest + V-ing" = gợi ý làm gì.',
  84: 'Động từ "appreciate + V-ing" = trân trọng việc có cơ hội làm gì.',
  85: 'Động từ "involve + V-ing" = bao gồm việc tham gia làm gì.',
  86: 'Cấu trúc "get used to + V-ing" = làm quen với việc gì.',
  87: 'Động từ "plan + to V" = lên kế hoạch làm gì (ngoại lệ phân biệt với các động từ theo sau bởi V-ing).',
  88: 'Cấu trúc lịch sự "Do you mind + V-ing?" = Bạn có phiền làm gì giúp tôi không?',
  89: 'Động từ "imagine + V-ing" = tưởng tượng làm việc gì.',
  90: 'Danh động từ (V-ing) làm chủ ngữ cho mệnh đề sau "that" đi với động từ số ít "improves": "engaging in volunteer activities...".',
  91: 'Danh động từ (V-ing) làm bổ ngữ cho chủ ngữ ("My main goal ... is developing..."): diễn tả mục tiêu/hoạt động.',
  92: 'Cấu trúc "keep + V-ing" = cứ tiếp tục làm gì.',
  93: 'Động từ "avoid + V-ing" = tránh làm điều gì.',
  94: 'Cấu trúc "be worth + V-ing" = đáng để làm gì.',
  95: 'Cấu trúc "have difficulty (in) + V-ing" = gặp khó khăn khi làm gì.',
  96: 'Động từ "finish + V-ing" = hoàn thành việc gì ("finished using").',
  97: 'Cụm động từ "give up + V-ing" = từ bỏ thói quen làm gì.',
  98: 'Động từ "postpone + V-ing" = trì hoãn việc làm gì.',
  99: 'Cấu trúc "Would you mind + V-ing?" = Bạn vui lòng làm gì đó được không?',
  100: 'Động từ "suggest + V-ing" = đề xuất làm gì.',
  101: 'Cấu trúc "thank sb for + V-ing" = cảm ơn ai vì đã làm gì.',
  102: 'Động từ chỉ sở thích "like + V-ing" = thích làm gì.',
  103: 'Sau giới từ "of" trong "be afraid of" dùng danh động từ V-ing: "touching".',
  104: 'Cấu trúc "be looking forward to + V-ing" = mong chờ được gặp lại ai.',
  105: 'Động từ "avoid + V-ing" = tránh gặp ai.',
  106: 'Động từ "admit + V-ing" = thừa nhận đã làm gì.',
  107: 'Động từ "avoid + V-ing" = tránh làm tổn thương cảm xúc người khác.',
  108: 'Cấu trúc "look forward to + V-ing" = mong đợi nghe tin tức từ ai.',
  109: 'Động từ "enjoy + V-ing" = thích làm gì.',
  110: 'Cụm tính từ "be fond of + V-ing" = thích thú làm gì.',
  111: 'Cấu trúc "prevent sb from + V-ing" = ngăn cản ai làm gì.',
  112: 'Động từ "avoid + V-ing" = tránh gặp ai.',

  // Section 9: Sentence Transformation (113-136)
  113: 'Chuyển cấu trúc chủ ngữ giả "It is + adj + for sb + to V" sang danh động từ làm chủ ngữ: "V-ing + is + adj + for sb".',
  114: 'Chuyển "It is more convenient for sb to V" sang danh động từ làm chủ ngữ: "Applying for ASEAN scholarships online is more convenient for young people."',
  115: 'Chuyển "It is not easy to get selected..." sang danh động từ bị động làm chủ ngữ: "Getting selected ... is not easy."',
  116: 'Chuyển "made a suggestion that we should + V" sang cấu trúc ngắn gọn với danh động từ: "suggest + V-ing".',
  117: 'Câu đề nghị "Why don\'t we + V?" tường thuật bằng "suggested + V-ing" (có thể giữ "our" hoặc chuyển sang "their").',
  118: 'Chuyển câu nhờ vả "Could you + V?" sang dạng lịch sự "Would you mind + V-ing?".',
  119: 'Cụm "be eager to V" tương đương nghĩa với "look forward to + V-ing".',
  120: 'Cấu trúc "find it difficult to V" tương đương với "have difficulty (in) + V-ing".',
  121: 'Cấu trúc "be worried that + clause" chuyển sang "be worried about + V-ing".',
  122: 'Cấu trúc "manage to V" (xoay xở thành công làm gì) tương đương với "succeed in + V-ing".',
  123: 'Chuyển "It took + sb + time + to V" sang "sb + spent + time + V-ing".',
  124: 'Cụm "would like to V" tương đương với "fancy + V-ing" (thích/muốn làm gì).',
  125: 'Câu đề nghị trực tiếp "Why don\'t we + V?" tường thuật thành "Lan suggested + V-ing".',
  126: 'Chuyển "It takes + sb + time + to V" (hiện tại đơn) sang "sb + spends + time + V-ing".',
  127: 'Cấu trúc "would rather V1 than V2" tương đương với "prefer V1-ing to V2-ing".',
  128: 'Chuyển "It is + adj + to V" sang danh động từ làm chủ ngữ: "Learning English is really quite easy."',
  129: 'Cụm "don\'t want to V" tương đương với "don\'t feel like + V-ing" (không có hứng làm gì).',
  130: 'Chuyển "Could you + V?" sang cấu trúc lịch sự "Would you mind + V-ing?".',
  131: 'Cấu trúc "would rather V1 than V2" tương đương với "prefer V1-ing to V2-ing".',
  132: 'Câu đề nghị "Why don\'t we + V?" chuyển sang "I suggest + V-ing".',
  133: 'Chuyển "It is very interesting to V" sang danh động từ làm chủ ngữ: "Dancing around the campfire is very interesting."',
  134: 'Cụm "doesn\'t want to V" tương đương với "doesn\'t feel like + V-ing".',
  135: 'Chuyển "Could you + V?" sang cấu trúc "Would you mind + V-ing?".',
  136: 'Chuyển "It took + sb + time + to V" (quá khứ đơn) sang "sb + spent + time + V-ing".',

  // Section 10: Sentence Combination (137-144)
  137: 'Dùng "By + V-ing" để chỉ cách thức/phương tiện đạt được kết quả: "By participating in ASEAN youth forums, you can improve your English fluency."',
  138: 'Dùng "Before + V-ing" khi hai mệnh đề có cùng chủ ngữ "Hoa" (rút gọn mệnh đề thời gian trước khi nộp đề xuất).',
  139: 'Biến hành động ở câu đầu thành danh động từ làm chủ ngữ thay thế cho đại từ "This": "Joining the ASEAN Youth Volunteer Programme helps...".',
  140: 'Áp dụng cấu trúc "apologize to sb for + V-ing" (xin lỗi ai vì đã làm gì).',
  141: 'Áp dụng cấu trúc "congratulate sb on + V-ing" (chúc mừng ai vì đã đạt được điều gì).',
  142: 'Dùng giới từ "Besides + V-ing" (bên cạnh việc gì) để kết hợp hai hành động cùng chủ ngữ "the exchange students".',
  143: 'Dùng "Despite + V-ing" (mặc dù...) thay cho mệnh đề nhượng bộ có cùng chủ ngữ "the delegates".',
  144: 'Áp dụng cấu trúc "thank sb for + V-ing" (cảm ơn ai vì đã làm gì).'
};

const ESSAY_CONFIG = {
  113: {
    inputPrompt: 'Learning',
    cueLine: '→ Learning _____________________________________________________________.',
    correctAnswer: 'Learning about the cultures of ASEAN countries is very useful for students.',
    acceptableAnswers: [
      'Learning about the cultures of ASEAN countries is very useful for students.',
      'about the cultures of ASEAN countries is very useful for students.'
    ]
  },
  114: {
    inputPrompt: 'Applying',
    cueLine: '→ Applying _____________________________________________________________.',
    correctAnswer: 'Applying for ASEAN scholarships online is more convenient for young people.',
    acceptableAnswers: [
      'Applying for ASEAN scholarships online is more convenient for young people.',
      'for ASEAN scholarships online is more convenient for young people.'
    ]
  },
  115: {
    inputPrompt: 'Getting',
    cueLine: '→ Getting ______________________________________________________________.',
    correctAnswer: 'Getting selected for the Ship for Southeast Asian and Japanese Youth Programme is not easy.',
    acceptableAnswers: [
      'Getting selected for the Ship for Southeast Asian and Japanese Youth Programme is not easy.',
      'selected for the Ship for Southeast Asian and Japanese Youth Programme is not easy.'
    ]
  },
  116: {
    inputPrompt: 'Our class monitor suggested',
    cueLine: '→ Our class monitor suggested ___________________________________________.',
    correctAnswer: 'Our class monitor suggested organizing an ASEAN food festival.',
    acceptableAnswers: [
      'Our class monitor suggested organizing an ASEAN food festival.',
      'organizing an ASEAN food festival.'
    ]
  },
  117: {
    inputPrompt: 'Mai suggested',
    cueLine: '→ Mai suggested _______________________________________________________.',
    correctAnswer: 'Mai suggested live-streaming the ASEAN cultural performance on their school website.',
    acceptableAnswers: [
      'Mai suggested live-streaming the ASEAN cultural performance on their school website.',
      'live-streaming the ASEAN cultural performance on their school website.',
      'Mai suggested live-streaming the ASEAN cultural performance on our school website.',
      'live-streaming the ASEAN cultural performance on our school website.',
      'Mai suggested livestreaming the ASEAN cultural performance on their school website.',
      'Mai suggested livestreaming the ASEAN cultural performance on our school website.'
    ]
  },
  118: {
    inputPrompt: 'Would you mind',
    cueLine: '→ Would you mind ______________________________________________________?',
    correctAnswer: 'Would you mind helping me translate this ASEAN proposal into English?',
    acceptableAnswers: [
      'Would you mind helping me translate this ASEAN proposal into English?',
      'helping me translate this ASEAN proposal into English?',
      'Would you mind helping me to translate this ASEAN proposal into English?',
      'helping me to translate this ASEAN proposal into English?'
    ]
  },
  119: {
    inputPrompt: 'I look forward',
    cueLine: '→ I look forward _______________________________________________________.',
    correctAnswer: 'I look forward to meeting the young delegates from Singapore and Malaysia next week.',
    acceptableAnswers: [
      'I look forward to meeting the young delegates from Singapore and Malaysia next week.',
      'to meeting the young delegates from Singapore and Malaysia next week.',
      'I am looking forward to meeting the young delegates from Singapore and Malaysia next week.'
    ]
  },
  120: {
    inputPrompt: 'Nam has difficulty',
    cueLine: '→ Nam has difficulty ___________________________________________________.',
    correctAnswer: 'Nam has difficulty remembering the capitals of all ten ASEAN member states.',
    acceptableAnswers: [
      'Nam has difficulty remembering the capitals of all ten ASEAN member states.',
      'remembering the capitals of all ten ASEAN member states.',
      'Nam has difficulty in remembering the capitals of all ten ASEAN member states.',
      'in remembering the capitals of all ten ASEAN member states.'
    ]
  },
  121: {
    inputPrompt: 'Minh is worried',
    cueLine: '→ Minh is worried _____________________________________________________.',
    correctAnswer: 'Minh is worried about missing the deadline for the ASEAN Youth Volunteer Programme.',
    acceptableAnswers: [
      'Minh is worried about missing the deadline for the ASEAN Youth Volunteer Programme.',
      'about missing the deadline for the ASEAN Youth Volunteer Programme.'
    ]
  },
  122: {
    inputPrompt: 'Lan succeeded',
    cueLine: '→ Lan succeeded _______________________________________________________.',
    correctAnswer: 'Lan succeeded in winning a full scholarship to study in Singapore.',
    acceptableAnswers: [
      'Lan succeeded in winning a full scholarship to study in Singapore.',
      'in winning a full scholarship to study in Singapore.'
    ]
  },
  123: {
    inputPrompt: 'Our group spent',
    cueLine: '→ Our group spent _____________________________________________________.',
    correctAnswer: 'Our group spent three days preparing the presentation on ASEAN solidarity.',
    acceptableAnswers: [
      'Our group spent three days preparing the presentation on ASEAN solidarity.',
      'three days preparing the presentation on ASEAN solidarity.',
      'Our group spent 3 days preparing the presentation on ASEAN solidarity.',
      '3 days preparing the presentation on ASEAN solidarity.'
    ]
  },
  124: {
    inputPrompt: 'My parents fancy',
    cueLine: '→ My parents fancy ____________________________________________________.',
    correctAnswer: 'My parents fancy visiting Luang Prabang during the Lao New Year festival.',
    acceptableAnswers: [
      'My parents fancy visiting Luang Prabang during the Lao New Year festival.',
      'visiting Luang Prabang during the Lao New Year festival.'
    ]
  },
  125: {
    inputPrompt: 'Lan suggested',
    cueLine: '→ Lan suggested _______________________________________________________.',
    correctAnswer: 'Lan suggested going to the cinema.',
    acceptableAnswers: [
      'Lan suggested going to the cinema.',
      'going to the cinema.'
    ]
  },
  126: {
    inputPrompt: 'Hoa spends',
    cueLine: '→ Hoa spends _________________________________________________________.',
    correctAnswer: 'Hoa spends 2 hours a day doing her homework.',
    acceptableAnswers: [
      'Hoa spends 2 hours a day doing her homework.',
      '2 hours a day doing her homework.',
      'Hoa spends two hours a day doing her homework.',
      'two hours a day doing her homework.'
    ]
  },
  127: {
    inputPrompt: 'Daisy prefers',
    cueLine: '→ Daisy prefers _______________________________________________________.',
    correctAnswer: 'Daisy prefers eating vegetables and fruits to eating meat.',
    acceptableAnswers: [
      'Daisy prefers eating vegetables and fruits to eating meat.',
      'eating vegetables and fruits to eating meat.'
    ]
  },
  128: {
    inputPrompt: 'Learning English',
    cueLine: '→ Learning English ____________________________________________________.',
    correctAnswer: 'Learning English is really quite easy.',
    acceptableAnswers: [
      'Learning English is really quite easy.',
      'is really quite easy.'
    ]
  },
  129: {
    inputPrompt: "I don't feel like",
    cueLine: "→ I don't feel like ____________________________________________________.",
    correctAnswer: "I don't feel like going to the movie tonight.",
    acceptableAnswers: [
      "I don't feel like going to the movie tonight.",
      'going to the movie tonight.',
      'I do not feel like going to the movie tonight.'
    ]
  },
  130: {
    inputPrompt: 'Would you mind',
    cueLine: '→ Would you mind ______________________________________________________?',
    correctAnswer: 'Would you mind turning the radio down?',
    acceptableAnswers: [
      'Would you mind turning the radio down?',
      'turning the radio down?',
      'Would you mind turning down the radio?',
      'turning down the radio?'
    ]
  },
  131: {
    inputPrompt: 'Laura prefers',
    cueLine: '→ Laura prefers _______________________________________________________.',
    correctAnswer: 'Laura prefers reading books to watching television.',
    acceptableAnswers: [
      'Laura prefers reading books to watching television.',
      'reading books to watching television.',
      'Laura prefers reading books to watching TV.',
      'reading books to watching TV.'
    ]
  },
  132: {
    inputPrompt: 'I suggest',
    cueLine: '→ I suggest ___________________________________________________________.',
    correctAnswer: 'I suggest participating in the competition.',
    acceptableAnswers: [
      'I suggest participating in the competition.',
      'participating in the competition.'
    ]
  },
  133: {
    inputPrompt: 'Dancing',
    cueLine: '→ Dancing _____________________________________________________________.',
    correctAnswer: 'Dancing around the campfire is very interesting.',
    acceptableAnswers: [
      'Dancing around the campfire is very interesting.',
      'around the campfire is very interesting.'
    ]
  },
  134: {
    inputPrompt: "She doesn't feel like",
    cueLine: "→ She doesn't feel like ________________________________________________.",
    correctAnswer: "She doesn't feel like doing her homework.",
    acceptableAnswers: [
      "She doesn't feel like doing her homework.",
      'doing her homework.',
      'She does not feel like doing her homework.'
    ]
  },
  135: {
    inputPrompt: 'Would you mind',
    cueLine: '→ Would you mind ______________________________________________________?',
    correctAnswer: 'Would you mind closing the window?',
    acceptableAnswers: [
      'Would you mind closing the window?',
      'closing the window?'
    ]
  },
  136: {
    inputPrompt: 'They spent',
    cueLine: '→ They spent _________________________________________________________.',
    correctAnswer: 'They spent 2 years finishing this building.',
    acceptableAnswers: [
      'They spent 2 years finishing this building.',
      '2 years finishing this building.',
      'They spent two years finishing this building.',
      'two years finishing this building.'
    ]
  },
  137: {
    correctAnswer: 'By participating in ASEAN youth forums, you can improve your English fluency.',
    acceptableAnswers: [
      'By participating in ASEAN youth forums, you can improve your English fluency.',
      'You can improve your English fluency by participating in ASEAN youth forums.'
    ]
  },
  138: {
    correctAnswer: 'Before submitting her proposal for the scholarship, Hoa read the application guidelines carefully.',
    acceptableAnswers: [
      'Before submitting her proposal for the scholarship, Hoa read the application guidelines carefully.',
      'Hoa read the application guidelines carefully before submitting her proposal for the scholarship.'
    ]
  },
  139: {
    correctAnswer: 'Joining the ASEAN Youth Volunteer Programme helps students develop leadership and teamwork skills.',
    acceptableAnswers: [
      'Joining the ASEAN Youth Volunteer Programme helps students develop leadership and teamwork skills.'
    ]
  },
  140: {
    correctAnswer: 'Nick apologized to his teammates for arriving late for the rehearsal of the bamboo dance.',
    acceptableAnswers: [
      'Nick apologized to his teammates for arriving late for the rehearsal of the bamboo dance.'
    ]
  },
  141: {
    correctAnswer: "Linh's teacher congratulated her on winning the first prize in the ASEAN Quiz Competition.",
    acceptableAnswers: [
      "Linh's teacher congratulated her on winning the first prize in the ASEAN Quiz Competition."
    ]
  },
  142: {
    correctAnswer: 'Besides learning about Vietnamese history, the exchange students also tried traditional folk games like stilt walking.',
    acceptableAnswers: [
      'Besides learning about Vietnamese history, the exchange students also tried traditional folk games like stilt walking.',
      'Besides learning about Vietnamese history, the exchange students tried traditional folk games like stilt walking.'
    ]
  },
  143: {
    correctAnswer: 'Despite being very tired after the long flight, the delegates still joined the welcome parade enthusiastically.',
    acceptableAnswers: [
      'Despite being very tired after the long flight, the delegates still joined the welcome parade enthusiastically.',
      'Despite being very tired after the long flight, the delegates joined the welcome parade enthusiastically.',
      'The delegates still joined the welcome parade enthusiastically despite being very tired after the long flight.',
      'The delegates joined the welcome parade enthusiastically despite being very tired after the long flight.'
    ]
  },
  144: {
    correctAnswer: 'Tom thanked Mai for helping him complete his presentation on the ASEAN Charter.',
    acceptableAnswers: [
      'Tom thanked Mai for helping him complete his presentation on the ASEAN Charter.',
      'Tom thanked Mai for helping him to complete his presentation on the ASEAN Charter.'
    ]
  }
};

function decodeHtml(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\u00a0/g, ' ');
}

async function buildLop11Unit4() {
  const htmlRes = await mammoth.convertToHtml({ path: DOCX_PATH });
  const html = htmlRes.value || '';

  const parts = html.split(/<p><strong>Question\s+/);
  const questions = [];

  for (let i = 1; i < parts.length; i++) {
    const block = parts[i];
    const numMatch = block.match(/^(\d+)\./);
    if (!numMatch) continue;
    const num = parseInt(numMatch[1], 10);

    const cleanBlock = block.split(/<p><strong>(?:SECTION|PART)\s+/)[0];
    const pSplit = cleanBlock.split('<p>');
    let stemHtml = pSplit[0].replace(/^\d+\.\s*<\/strong>/, '').replace(/<\/p>$/, '').trim();
    // Bảo toàn từ cần tìm đồng nghĩa / trái nghĩa bằng thẻ <u>...</u> tương thích FormattedText.tsx
    stemHtml = stemHtml
      .replace(/<strong>([\s\S]*?)<\/strong>/gi, '<u>$1</u>')
      .replace(/<[^>]+>/g, (tag) => (/^<\/?u>$/i.test(tag) ? tag : ''));
    const stem = decodeHtml(stemHtml).replace(/\s+/g, ' ').trim();

    if (num <= 112) {
      const optHtml = pSplit.slice(1).join(' ');
      const optMatches = [...optHtml.matchAll(/<strong>([A-D])\.\s*([^<]*)<\/strong>([^<]*)/g)];
      let correctAnswer = '';
      const options = optMatches.map((m) => {
        const id = m[1];
        const boldText = decodeHtml(m[2]).trim();
        const normalText = decodeHtml(m[3]).replace(/<\/p>/g, '').trim();
        if (boldText.length > 0) correctAnswer = id;
        return {
          id,
          text: (boldText || normalText).replace(/\s+/g, ' ').trim()
        };
      });

      if (options.length !== 4 || !['A', 'B', 'C', 'D'].includes(correctAnswer)) {
        throw new Error(`Lỗi parse câu trắc nghiệm số ${num} trong đề Unit 4 Lớp 11.`);
      }

      questions.push({
        id: `l11-u4-q${num}`,
        index: num,
        sectionId: getSectionId(num),
        questionText: stem,
        type: 'single_choice',
        options,
        correctAnswer,
        explanation: EXPLANATIONS[num] || '',
        cognitiveLevel: getCognitiveLevel(num),
        points: 10 / 144
      });
    } else {
      const cfg = ESSAY_CONFIG[num];
      if (!cfg) {
        throw new Error(`Thiếu cấu hình tự luận cho câu ${num} trong đề Unit 4 Lớp 11.`);
      }

      const questionText = cfg.cueLine
        ? `[TỰ LUẬN] Rewrite the sentence using Gerunds (V-ing):\n${stem}\n${cfg.cueLine}`
        : `[TỰ LUẬN] Combine the sentences using Gerunds (V-ing):\n${stem}\n→ ____________________________________________________________________.`;

      questions.push({
        id: `l11-u4-q${num}`,
        index: num,
        sectionId: getSectionId(num),
        questionText,
        type: 'text_input',
        inputPrompt: cfg.inputPrompt,
        options: [],
        correctAnswer: cfg.correctAnswer,
        acceptableAnswers: cfg.acceptableAnswers,
        explanation: EXPLANATIONS[num] || '',
        cognitiveLevel: getCognitiveLevel(num),
        points: 10 / 144
      });
    }
  }

  if (questions.length !== 144) {
    throw new Error(`Số câu hỏi Unit 4 Lớp 11 không khớp 144 (nhận được ${questions.length}).`);
  }

  return {
    id: 'on-tap-unit-4-lop-11-144-cau',
    title: 'Đề Ôn Tập Tổng Hợp Lớp 11 - Unit 4: ASEAN and Viet Nam (144 Câu: Trắc Nghiệm & Tự Luận)',
    description:
      'Đề cương ôn tập tổng hợp Tiếng Anh 11 (Global Success) - Unit 4: ASEAN and Viet Nam (THPT Võ Nguyên Giáp, Đà Nẵng, năm học 2026-2027). Gồm 144 câu hỏi (112 trắc nghiệm + 32 tự luận): Từ vựng, Giới từ, Cụm từ cố định, Từ loại, Đồng nghĩa - Trái nghĩa (có gạch chân), Ngữ pháp Gerunds và Viết lại / Kết hợp câu tự luận kèm đáp án & lời giải chi tiết.',
    subject: 'Tiếng Anh',
    category: 'Ôn theo unit',
    categories: ['Ôn theo unit', 'Lớp 11', 'Unit 4'],
    grade: 'Lớp 11',
    durationMinutes: 90,
    totalQuestions: 144,
    originalFileName: 'Ôn tập Unit 4 lớp 11.docx',
    status: 'ready',
    createdAt: '2026-12-08T10:00:00.000Z',
    updatedAt: '2026-12-08T10:00:00.000Z',
    tags: [
      'Lớp 11',
      'Unit 4',
      'Global Success',
      'ASEAN and Viet Nam',
      'Ôn theo unit',
      'Gerunds',
      'Trắc nghiệm',
      'Tự luận',
      '144 câu'
    ],
    sections: SECTIONS,
    questions
  };
}

module.exports = {
  buildLop11Unit4
};
