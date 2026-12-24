// ==UserScript==
// @name         AUTO SỰ KIỆN FCO (Nhiệm vụ + Mở thẻ + Dự đoán + Đổi web — 22 sự kiện XMAS/THANGCAP/TOTY/SKHT/EPL...)
// @namespace    https://fconline.garena.vn/
// @version      1.1.0
// @description  Tăng tốc + AUTO mở thẻ các trang FC Online: cắt animation AN TOÀN (0.001s - không gãy luồng quay như bản 0s), nén timer, CHECK NV ĐÚNG 1 LẦN khi vào/reload trang (hết spam nhận nhiệm vụ), tự ĐÓNG bảng nhiệm vụ bằng nút X (không reload oan), đọc số lượt, lịch sử mở thẻ có ảnh. Panel 2 tab: MỞ THẺ + DỰ ĐOÁN (tab dự đoán chỉ hiện ở trang CÓ khu dự đoán); CÀI ĐẶT + LỊCH SỬ + VỊ TRÍ PANEL + TAB ĐANG MỞ lưu RIÊNG THEO TỪNG TRANG (v1.9.4 - mỗi web một bộ UI riêng). VQTG (Vòng Quanh Thế Giới 3.0): FULL chức năng + vào ngay KHÔNG CẦN XOAY màn hình; lượt TRẢ PHÍ chỉ quay khi bật tùy chọn riêng. auth.garena.com: tự bấm Đăng nhập (cả nút "Đăng Nhập Ngay" SSO khi còn phiên). IC26 - INVITATIONAL CUP 2026 (v1.9.4): FULL chức năng kick-off (nút CHƠI, LƯỢT SÚT, Cập nhật NV, cắt animation, popup quà tự đóng) + DỰ ĐOÁN TRẬN (KQ + Trên/Dưới 14.5 + CHỌN MVP + điểm cược - điền chậm rãi xác minh từng bước, tự chỉnh điểm theo giới hạn site, tự dừng khi hết điểm) + DỰ ĐOÁN PHỤ (đội vô địch / VPL / vua FD) + BỘ TỨ SIÊU ĐẲNG (tự tích ĐỦ 4 VĐV) - tất cả theo BẢNG PICK CHUYÊN GIA riêng của IC26 (TAG/GCT/NK/T1/ADV/ADJ, cập nhật 22/09/2026 theo tỷ lệ ủng hộ của sự kiện). Fix v1.9.1: CVVN bỏ GSAP (reduced-motion); ESC đóng ĐÚNG ReactModal; X Swal đúng. v1.9.2: bảng pick ASIAD knock-out cho CVVN. v1.9.3: nút "Đăng Nhập Ngay" SSO + VQTG tự quay ("M. Phí" có khoảng trắng). v1.9.5: TỰ CHỌN MVP từng trận (mổ CSS thật: dropdown MVP của IC26 chỉ hiện khi :hover nên bản cũ không bao giờ bấm được option - giờ bấm THẲNG option ẩn bằng click programmatic + xác minh class active/chữ trên ô chọn), BỘ TỨ SIÊU ĐẲNG = Wonder08 - Tabi - subin - TDKeane (đã đối chiếu roster API, tự bấm "Chọn lại" khi còn 4 lựa chọn cũ), CHECK NHIỆM VỤ NHANH GẤP ĐÔI trên MỌI trang (poll 300ms + chờ bảng NV tối đa ~2.8s thay vì chờ cứng 3.8s). v1.9.6: AUTO THEO LƯỢT (còn lượt tự BẬT AUTO - hết lượt TẮT NGAY, thay "tự bật khi vào trang"), fix oauth skht không bấm "Đăng nhập ngay" (quét rộng bỏ dấu + aria-label + iframe + thêm bước ĐỒNG Ý/ủy quyền, thử 4 lần), CHECK NV chỉ tính lần Cập nhật khi bảng NV THẬT SỰ mở + TỰ THỬ LẠI 4 lần khi chưa thấy bảng + nút CHECK NV NGAY (hết cảnh qua trang khác phải F5), SKHT TỰ ĐIỀU PHỐI TUẦN (ưu tiên tuần LỚN NHẤT, tuần hết lượt tự chuyển tuần kế), fix IC26 sau mỗi lần mở thẻ bị kéo xuống cuối trang bấm nhầm (chặn nhảy neo a[href=#], engine cấm đụng khu dự đoán/Bộ Tứ/footer, popup phải là lớp phủ thật). v1.9.7: FIX GỐC oauth skht không bấm "Đăng Nhập Ngay" - đã mổ BUNDLE THẬT auth.garena.com: nút SSO chính là button.primary[type=submit] của form (i18n login_form_button_login = "Đăng Nhập Ngay"), bản cũ thoát khi DOM có BẤT KỂ ô mật khẩu (kể cả ô ẩn/vô hiệu còn sót) nên trạng thái SSO skht bị chặn - giờ chỉ chặn khi ô mật khẩu ĐANG HIỆN (vis); tìm LẠI nút ngay trước khi bấm (chống Vue vẽ lại node), bấm lại tối đa 8 lần cách 6s rồi nhường poll bắt bước ĐỒNG Ý kế tiếp; Hủy chỉ tắt đúng app bị hủy (client_id); form trống quá 15s tự nhắc điền TK/MK. Phím: T, D, H, L. v1.9.8: FIX GỐC oauth auth.garena.com - ĐÃ KIỂM CHỨNG TRANG THẬT (browser thật mở đúng URL client_id=100072) + bundle router/LoginView: /universal/oauth KHÔNG có trạng thái SSO riêng, LUÔN là form TK/MK với nút submit nhãn "Đăng Nhập Ngay"; bệnh "không chạy gì cả - không thông báo" là do FORM TRỐNG (Chrome không autofill tới khi chưa focus ô) + tool im lặng chờ. Giờ: BADGE TRẠNG THÁI luôn hiện góc trái dưới (hết im lặng, có Hủy/Bật lại, Hủy tự hết hạn 5 phút) + TỰ FOCUS ô còn trống để mồi autofill trình duyệt + form đủ TK/MK là TỰ BẤM sau 3s (đang gõ thì hoãn) + bấm lại tối đa 8 lần cách 6s + site báo lỗi thì nghỉ 45s. AUTO THEO LƯỢT loại IC26 (web ic26 không có chức năng này). SKHT: ưu tiên TUẦN LỚN NHẤT ngay từ đầu (probe 1 lần/load, hết lượt mới lùi tuần nhỏ dần). v1.9.9: THÊM TỶ PHÚ 2.0 (typhu.fconline.garena.vn - Monopoly đổ xúc xắc, đã mổ bundle + kiểm chứng DOM thật): tự ĐỔ XÚC XẮC CHỈ BẰNG LƯỢT MIỄN PHÍ (nút "Chơi miễn phí" - KHÔNG BAO GIỜ bấm lượt trả phí 20/190/900/1800 FC/MC), tự đóng popup quà (modal-received-gift/gifts/jackpot nút confetti), THẺ CƠ HỘI (chọn 1/2 gói quà - tự chọn gói đầu + bấm Xác nhận swal, có thể tắt trong panel), check NV hằng ngày (nút nhiệm vụ -> update-daily -> tự đóng bảng), TỰ BẬT CHẾ ĐỘ NHANH của site (nút "Tắt hiệu ứng" - site bỏ hết animation xúc xắc/di chuyển), đọc lượt từ "Số lượt chơi miễn phí", AUTO theo lượt áp dụng bình thường. v1.9.10: IC26 CŨNG AUTO THEO LƯỢT như mọi web (bản cũ loại nhầm): ô "Lượt sút: N" > 0 -> TỰ BẬT AUTO (tự bấm Chơi), về 0 -> TẮT NGAY; hàng cài đặt 'AUTO theo lượt' hiện CẢ trên IC26. auth.garena.com FIX badge "form TRỐNG" báo SAI khi trình duyệt/autofill không cho JS đọc giá trị: nhận ô :-webkit-autofill là CÓ chữ, loại ô ảo visibility:hidden/opacity:0, ưu tiên ô CÓ chữ làm ô TK, thêm nút BẤM NGAY trên badge (bấm đăng nhập luôn, không cần đọc giá trị). IC26: thêm fallback selector danh sách MVP + bảng chọn VĐV phòng site đổi class. v1.9.11: FIX "TỰ XOÁ TÊN TÀI KHOẢN khi đến giờ đăng nhập" trên auth.garena.com - ô autofill mà trình duyệt chặn JS đọc .value thì KHÔNG bắn event sync (Vue đọc rỗng sẽ ghi đè xoá ô nhập ngay lúc đếm ngược xong) + sync() tự hoàn nguyên nếu ô bị xoá oan sau event + form chỉ có giá trị chặn-đọc thì KHÔNG tự bấm mà badge hướng dẫn gõ/dán lại (giữ nút BẤM NGAY). v1.9.12: BỎ lệnh cấm tự bấm của v1.9.11 - thực tế BẤM NGAY chạy tốt trên ô autofill chặn-đọc (v1.9.11 đã bỏ sync ô chặn-đọc nên bấm KHÔNG còn xoá ô nhập) -> form đủ TK/MK là TỰ BẤM sau 3s CẢ KHI trình duyệt chặn đọc giá trị; badge đếm ngược báo rõ trạng thái autofill, site báo lỗi thì nghỉ 45s tự thử lại (muốn chắc ăn: gõ/dán lại TK & MK). v1.9.13: FIX tiếp "TỰ ĐỘNG lỗi, BẤM NGAY mới chạy" - MK autofill mà TK đọc rỗng là TỰ BẤM LUÔN (trình duyệt đổ autofill LUÔN ĐÔI ô TK+MK, không đứng chờ gõ TK), val() nhận thêm pseudo chuẩn :autofill + màu nền đặc trưng Chrome của ô autofill (rgb(232,240,254)), node .field.error ẨN còn sót DOM không còn chặn auto vĩnh viễn. v1.9.14: FIX "TỰ ĐỘNG lỗi - tool tự ẤN VÀO Ô NHẬP tài khoản nên hỏng" - CHẾ ĐỘ CHỈ NHÌN trên auth.garena.com: BỎ HẲN lệnh focus/mồi autofill vào ô input (focus làm vỡ autofill trình duyệt di động), tool CHỈ nhìn + TỰ BẤM nút Đăng nhập: không đọc được giá trị nào (trình duyệt chặn đọc hoàn toàn) vẫn TỰ BẤM sau 6s như BẤM NGAY (site lỗi thì nghỉ 45s, tối đa 8 lần rồi nhường, gõ/dán lại TK & MK là tự chạy tiếp không cần F5); bỏ bắn phím Enter vào ô input (thay bằng tìm lại nút submit / form.requestSubmit). FIX "EPL không dừng khi hết lượt" (sự kiện mới LOVE EPL - TRỔ TÀI BẮN BÓNG, mổ bundle index-ce6427e0): bấm CHƠI khi 0 lượt hiện Swal "Bạn không có lượt mở quà" + STOP_RE nhận thêm biến thể hết lượt/chưa liên kết TK FCO + HOLD 10 phút chặn vòng lặp bật-tắt của cổng AUTO theo lượt khi ô số lượt đọc không được (đọc được lượt > 0 là tự chạy lại ngay). v1.9.15: FIX \"TỰ ĐỘNG lỗi, BẤM NGAY mới chạy\" - GỘP 3 nhánh (3.1)/(3.2)/(3.3) thành MỘT: thấy ô TK + ô MK hiện là TỰ BẤM nút \"Đăng Nhập Ngay\" sau 6s, KHÔNG đọc .value, KHÔNG điều kiện nào cả - giống hệt đường đi của nút BẤM NGAY (vốn chạy tốt). Lý do: val() trả 'autofilled'/'rỗng' tùy trình duyệt, điều kiện cũ rơi nhánh sai nên auto im lặng; browser đã tự fill + site tự xác thực nên tool không cần biết dữ liệu, chỉ cần bấm. v1.9.16: FIX GỐC "TỰ ĐỘNG luôn lỗi, BẤM NGAY luôn ăn" - đã tìm ra 2 đường KHÁC NHAU CƠ HỌC: auto đi doLogin bắn event sync vào ô mà trình duyệt chặn đọc (Vue đọc e.target.value rỗng -> ghi đè state -> site báo lỗi cả 2 ô như ảnh 27/09), còn BẤM NGAY là cú TAP THẬT vừa khiến browser di động COMMIT autofill vào DOM (chữ mới vào thật được state) vừa đi đường bấm thuần không sync. Giờ: (1) CHẠM BẤT KỲ ĐÂU trên trang đăng nhập (trừ ô input/nút/badge/captcha) = BẤM NGAY LẬP TỨC - reset phiên (errPause/gaveUp/tries/countdown/chuỗi retry), findLogin được thì doLogin(force), không thì dựng {TK,MK,nút submit quanh ô MK} rồi doLogin(force) - y hệt đường nút Bấm ngay; (2) sync CHỈ bắn trên ô JS ĐỌC ĐƯỢC chữ thật - hết bắn event vô ích vào ô chặn-đọc; (3) LỖI STALE: site còn hiện .field.error của lần bấm TRƯỚC commit nhưng tool đã đọc lại được TK/MK -> mở lại phiên bấm sau 4s (tối đa 5 lần - chặn lặp khi MK sai thật), hết ngủ chết 45s; (4) chuỗi retry 6s trong doLogin lưu id (retryTimer) để Hủy/Bấm ngay/chạm hủy được; (5) lastPointer (mốc chạm gần nhất) vào các guard "đang gõ" của countdown/poll. v1.9.17: FIX LẠI "TỰ ĐỘNG luôn lỗi, BẤM NGAY luôn ăn" sau khi v1.9.16 chưa ăn - GỠ HẾT 2 ĐƯỜNG BẤM MÙ (nhánh scheduleClick 6s khi val rỗng + nhánh else của gesture bấm force tức thì) vốn bấm vào state Vue còn rỗng -> site báo lỗi cả 2 ô; đồng thời bỏ vướng "tap ô bị guard lastPointer chặn 1.2s". Trigger MỚI = TÍN HIỆU THẬT: listener input/change isTrusted trên ô nhập của form TK/MK (trình duyệt bắn khi bạn chọn tài khoản từ dropdown autofill hoặc gõ tay) -> chờ im lặng 1200ms (browser ghi TK trước MK sau) -> findLogin() đủ TK+MK mới bấm; fallback = tap TRỰC TIẾP vào ô nhập (đủ dữ liệu thì bấm ngay, thiếu thì chờ 350ms kiểm lại, vẫn thiếu thì KHÔNG bấm chỉ báo hướng dẫn chọn autofill/gõ tay). KHÔNG bấm bao giờ khi chưa có dữ liệu thật; BẤM NGAY giữ nguyên là đường đảm bảo. Badge hướng dẫn đúng chỗ (form hiện = chờ tín hiệu ô nhập), thay thông điệp "chạm màn hình" sai lệch. Thêm chẩn đoán console độ dài giá trị (KHÔNG ghi mật khẩu) để đối chiếu lần test sau. v1.9.18: CHẠM LÀ BẤM ĐÚNG NGHĨA sau khi xác nhận 27/09 rằng trình duyệt này KHÔNG cho JS đọc giá trị ô nhập KỂ CẢ SAU KHI user điền (v1.9.17 gate theo findLogin nên tê liệt, badge báo "chưa có dữ liệu" vĩnh viễn) - giờ MỘT đường forceLogin() duy nhất (reset phiên + findLogin()||dựng {TK,MK,nút submit} + doLogin(force)) phục vụ CẢ nút Bấm ngay LẪN trigger mới: CHẠM 1 CÁI BẤT KỲ vào vùng trống (ngoài badge/nút/link/label/div-nút-cursor:pointer/ô nhập) trên trang đăng nhập = bấm submit NGAY LẬP TỨC không đọc gì cả; điền xong im ~1.2s cũng tự bấm (input/change isTrusted + quiet-check, chặn double với tap bằng biến lastTapClick RIÊNG - input event không được ghi vào biến dedupe); tap vào ô nhập KHÔNG trigger (tránh bấm oan khi user chỉ muốn sửa - việc gõ do quiet-check lo); giữ guard captcha/đang-gõ/Hủy + chuỗi retry/errPause/stale-retry của 1.9.16. v1.9.19: CHỐT CƠ CHẾ bằng bằng chứng 27/09 (2 ảnh + xác nhận user trên v1.9.18): đứng yên tool tự bấm vào autofill "ma" (val()='autofilled' - pseudo khớp nhưng .value rỗng, chữ chỉ là lớp vẽ của browser) -> site VẪN báo lỗi cả 2 ô; trong khi BẤM NGAY trên badge (cú TAP THẬT của user) vẫn ăn -> CHÍNH CÚ TAP làm browser đẩy dữ liệu vào ô thật, click từ timer không bao giờ commit được. Vì vậy: (1) tách valReal - 'autofilled' KHÔNG còn được coi là dữ liệu, findLogin() chỉ tính ô có CHỮ THẬT đọc được -> nhánh tự bấm 3s + stale-retry không còn grind vào state ma; (2) quiet-check 1.2s sau khi điền phân 3 nhánh: dữ liệu thật (gõ tay) là tự bấm; autofill ma thì KHÔNG bấm từ timer mà badge "CHẠM 1 CÁI BẤT KỲ vào vùng trống là bấm ngay"; không có gì thì hướng dẫn chọn autofill/gõ tay; (3) tap-anywhere + Bấm ngay giữ nguyên - đó là 2 đường gesture duy nhất có tác dụng đẩy dữ liệu vào ô. v1.9.20: FIX "chạm vùng trống mà tool chịu (không click)" - nguyên nhân: user chạm TRÚNG THÂN BADGE (badge rộng tới 78vw ở đáy trái, thông điệp lại mời "chạm 1 cái" nên user chạm luôn vào đó) trong khi guard cũ im lặng TUYỆT ĐỐI với mọi tap vào badge; phân tích DOM thật auth.garena.com (browser thật) xác nhận vùng trống là form/div cursor:auto, không container nào khớp wildcard "btn" và nút "Tạo tài khoản mới" là button thật nên các guard khác không phải nghi phạm. Giờ: (1) CHẠM LÊN BADGE (trừ nút Hủy/Bấm ngay - để handler riêng của chúng chạy) = BẤM NGAY luôn - badge trở thành nút bấm khổng lồ; (2) tap vào Ô NHẬP khi ĐÃ có dữ liệu thật (gõ tay) cũng được bấm hộ, autofill "ma" thì không bấm (tránh bấm oan khi user chỉ muốn sửa) mà badge nhắc chạm vùng trống/badge + log console lý do bỏ qua từng tap bị loại; (3) thông điệp badge đồng bộ mời chạm cả badge. v1.9.21 NHẬP TỰ ĐỘNG 2.0 (zero-chạm thật sự) - trả lời "nó vẫn cần tôi chạm vào trước nó mới đăng nhập": bản chất Quetta là TAP-THẬT-MỚI-COMMIT, tool không thể tự tạo gesture, nên con đường duy nhất là tool TỰ CẤP dữ liệu thay vì chờ autofill trình duyệt: badge thêm hàng lưu TK/MK (2 ô + LƯU/XÓA, GM_setValue 'fco_al_cred' - lưu máy bạn, không gửi đi đâu, không log giá trị), mỗi lần vào trang đăng nhập tool GÁN TRỰC TIẾP .value + bắn input/change (giá trị script-gán KHÔNG thuộc lớp autofill bị chặn đọc - Vue nhận THẬT) -> findLogin đủ -> tự bấm sau 3s. An toàn: chỉ gán khi cả 2 ô KHÔNG có dữ liệu thật và KHÔNG có autofill ma (có ma = nhường đường tap v1.9.20, nên tắt lưu mật khẩu trình duyệt cho site này); gán lại tối đa 3 lần (Vue re-render xoá trắng); site báo lỗi 2 lần khi cred đã điền = NGỪNG gán + badge "MK CÓ THỂ ĐÃ ĐỔI - XÓA lưu lại" (chặn vòng lặp tự điền sai vô hạn); tôn trọng Hủy/errPause; hàng cred cách ly stopPropagation + 2 lỗ guard đã vá theo QA vòng 6 (tap ô input của badge không bao giờ forceLogin; input/change từ badge bị signal handler bỏ qua - không đè message, không reset phiên). v1.9.22 FIX SKHT "check tuần nào mở tuần nào đóng bị lỗi": SỰ KIỆN SKHT ĐÃ ĐỔI (Đá Thảnh Thơi - Săn Quà Hời) — dải tab giờ gồm "Tuần Đặc Biệt" + "Tuần 2/3/4" và TRẠNG THÁI nằm ngay trên class (_play__bar__item--lock_ = KHÓA, --active_ = đang đứng, không ký hiệu = MỞ). skwScan nhận thêm "Tuần Đặc Biệt" (n=99 - ưu tiên cao nhất, bản cũ bỏ sót tuần này), đọc locked từ class (hết bấm thử từng tuần khoá tốn 4.5s/tuần), skwName() trả tên tuần đầy đủ cho mọi log/status, và log 1 lần/load: "SKHT: các tuần — Tuần Đặc Biệt: MỞ, Tuần 2: MỞ (đang đứng), Tuần 3: KHÓA, Tuần 4: KHÓA". Cascade hết lượt cũng bỏ tuần khoá. v1.9.23: THÊM SITE MỚI BÍ LẮC (bilac.fconline.garena.vn - Quẫy Bi Lắc săn dàn sao, game pachinko CSS-module riêng _spin-play-type_/_btn-mission_): CHỈ tự quay nút "Chơi miễn phí" (_btn-free_) - các nút TRẢ PHÍ _btn-1_(20FC)/_btn-10_(190FC)/_btn-50_(900FC) TUYỆT ĐỐI không nằm trong danh sách bấm; đọc lượt từ ô "Số lượt chơi miễn phí: N" (_spin-payment-type_); nút nhiệm vụ a[class*=btn-mission] mở bảng NV modal (missionBoardScope xử lý như VQTG/TYPHU); KHÔNG tự claim (chưa rõ nút claim riêng); SITE_NAME = BÍ LẮC. v1.9.24: (1) credFill GÁN ĐÈ lên autofill "ma" - hết bỏ qua (v1.9.21 skip ghost khiến máy có autofill vẫn phải chạm); giá trị script-gán Vue nhận thật, chỉ không đè khi user đang gõ tay (valReal khác rỗng); (2) CVVN (Cú Sút Chiến Thắng) TỰ CHỌN KHUNG THÀNH: cvfTick 3s đọc 2 khung (_section1__frame_ - Lửa Trẻ/Lửa Thép, "Lượt tích luỹ: N"), khung đang CHỌN vượt 52 lượt → TỰ bấm CHỌN khung còn lại; CẢ HAI khung đủ >= 52 → luôn chọn KHUNG LỬA TRẺ; chạy độc lập AUTO, tôn trọng bảng NV/popup đang mở. v1.9.25 NHẬP GIẢ TỰ NHIÊN - FIX GỐC "tool vẫn cần click mới đăng nhập": (0) FIX TDZ NGHIÊM TRỌNG v1.9.21-24: khối credFill dùng pwVis TRƯỚC khai báo const -> poll nổ ReferenceError mỗi tick -> credFill + nhánh tự bấm toàn DEAD CODE (bản cũ thực ra CHƯA BAO GIỜ tự điền được!); (1) credFill v2 = NHẬP GIẢ TỰ NHIÊN: focus ô -> selectAll -> execCommand('insertText') - browser tự chèn như gõ thật (event isTrusted, .value thật, Vue nhận) - ĐÃ KIỂM CHỨNG trang auth thật (cả ô text lẫn ô mật khẩu); fallback gán .value; (2) fcoFilling + sameAsCred: guard chống trả-độ bỏ qua event isTrusted do tool tạo và chỉ hủy khi giá trị ô KHÁC cred; (3) giữ nguyên: không đè user gõ tay, gán lại tối đa 3 lần, MK sai 2 lần ngừng, hết 3 lần -> mời tap. v1.9.26 HARDENING credFill: 3 cách ghi THEO THỨ TỰ có ĐỌC LẠI sau mỗi cách — (a) execCommand('insertText') trên ô focus (event isTrusted như gõ thật), (b) native setter HTMLInputElement.prototype.value (vượt value-tracker framework) + bắn input/change/keyup, (c) gán .value trực tiếp — cách nào đọc lại khớp cred thì dùng, cả 3 fail mới credBlocked + chuyển hẳn đường chạm-1-cái (hết retry vô ích). Console log tên cách + độ dài giá trị (không ghi MK) để chẩn đoán trên Quetta. v1.9.28 FIX 2 lỗi test thật trên SKHT (Đá Thảnh Thơi): (1) "đổi tuần xong quay 2 lần rồi quay về tuần trước" — advisor vòng 14 chốt site TỰ RESET tab về tuần mặc định sau quay/popup mà skwTick chỉ hành động khi zero||stopFlag; kèm SKW.probed không bao giờ đặt sau cascade (probe hop-scotch bấm nhầm tuần cũ) + zero stale mark full oan. Giờ: SKW.probed=true khi cascade thành công; ZERO-CONFIRM chờ ~2.4s trước khi mark full (display lag); RE-ASSERT — act là tuần đã full mà còn ứng viên là TỰ BẤM LẠI tuần còn lượt (cooldown 5s, tối đa 3 lần/load rồi dừng nhường user); (2) "hết lượt cuối không bấm Xác nhận" — zero-gate stopAuto bắn TRƯỚC khi site kịp hiện popup xác nhận cuối mà toàn bộ handler popup nằm sau if(!S.autoOn) return; -> thêm POPUP-CLEANER chạy vô điều kiện khi AUTO tắt (CHỈ popup text hết-lượt/giới-hạn-lượt, bấm confirm tối đa 5 lần) + STOP_RE/skht-stopFlag/noTurnHold thêm "giới hạn lượt|đạt giới hạn". Kèm chẩn đoán v1.9.27: cvfTick/skwTick tự log trạng thái khung/tuần/lượt vào LỊCH SỬ (đủ để chốt nguyên nhân nếu vẫn lỗi). v1.9.29 FIX THEO DÒ LỖI 2 AUDIT ĐỘC LẬP (advisor + QA audit song song, hợp nhất 1 BLOCKER + 2 MAJOR + 12 MINOR): (1) BLOCKER deadlock SKHT: return "phase=switch" trong doTick CHẶN TOÀN BỘ handler popup/bảng NV khi popup hiện trong cửa sổ chuyển tuần (skwTick guard popup -> không bao giờ kiểm deadline -> phase treo vĩnh viễn -> popup "hết lượt" không ai bấm) - giờ chỉ chặn khi deadline CÒN HẠN; (2) cascade ZERO thêm gate S.autoOn (AUTO tắt mà vẫn bấm tab tuần = bấm oan + phá cleaner); (3) mark-full theo timeout có BẰNG CHỨNG (trD đọc được lượt > 0 thì không loại) + delete full[act] khi đọc được lượt > 0 (chống loại vĩnh viễn); (4) popup-cleaner: dời lên TRƯỚC nhánh SKHT (thật sự vô điều kiện khi AUTO tắt), bỏ gate host (hết lỗ hổng trên epl/cvvn/bilac), dùng STOP_RE (hết bỏ sót "không đủ lượt/hết lượt mở quà"), counter chỉ tăng khi THẤY nút + reset khi popup mất (hết cháy quota 5 lần rồi im); (5) 2 catch nuốt lỗi skwTick/cvfTick thêm console.error (lần sau không mù). v1.9.30 FIX THEO AUDIT VÒNG 16 (QA trace interaction giữa các vá - phát hiện BLOCKER MỚI): (1) BLOCKER-B1: vá BUG2 của v1.9.29 (skwTick if(!S.autoOn) return) chặn nhầm trạng thái 'AUTO bị cổng tự-tắt khi hết lượt' -> zero-confirm không bao giờ hoàn tất + hold gia hạn mỗi tick -> TỰ CHUYỂN TUẦN SKHT CHẾT TOÀN PHẦN (regression so v1.9.28); fix: gate stopAuto cho SKHT MIỄN (cascade tự lo: chuyển tuần -> lượt>0 xóa hold; tuần hết thật -> stopAuto của skwTick), hết luôn log spam stop/start mỗi đổi tuần; (2) checkbox 'Nén timer JS' hết chết (S.compress giờ được đọc trong squeeze); (3) el.click() trong fireClick bọc try/catch (throw từng làm đứt chuỗi mcStep -> MC.running kẹt chặn vĩnh viễn skwTick/cvfTick/bảng NV); (4) nút CHECK NV NGAY reset luôn MC.retries (hết mất chuỗi retry 45s sau 4 lần); (5) gaveUp recover trần 3 chu kỳ (chống lặp 8 bấm->hồi phục vô hạn kích captcha); (6) addHistory dedupe 3s; (7) comment trD trung thực (dead-code mỏng - cơ chế chống loại oan thật là delete full ở đầu skwTick). v1.9.31: (1) THÊM 2 WEB MỚI — FCPRO (fcpro.fconline.garena.vn, 'FC PRO CHAMPIONS CUP 2026', engine _san__ giống IC26: nút kick-off `button[class*=_san__actions__play]`, ô 'Lượt sút: N', 'Cập nhật nhiệm vụ' trong div update, LỌC vùng cấm dự đoán như IC26, KHÔNG làm mục dự đoán) + SIÊU XOAY (sieuxoay.fconline.garena.vn, game quay: nút nhiệm vụ img btn-mission như TYPHU; nút quay `a[class*=_spin-play__btn]` — AN TOÀN TIỀN: CHỈ bấm khi lượt miễn phí >0 VÀ nút KHÔNG hiển thị giá <số>FC/MC, không xác định được thì CHỜ, KHÔNG bao giờ bấm nút 20/190/900/1800 FC; đọc lượt từ 'Lượt miễn phí đang có: N' bằng regex /đang có/). (2) FIX SKHT 'chuyển tuần rồi quay về tuần trước': thay curHint (stale) bằng cur=act tươi cho mọi quyết định mark/xoá full; và switch-success CHỈ nhận khi act===target (bản cũ nhận nhầm khi số lượt vẫn là của tuần CŨ đang có lượt -> phase=idle sớm -> quay về tuần cũ = ping-pong). v1.9.32: BẬT DỰ ĐOÁN cho FCPRO ("Trổ tài dự đoán" dùng cùng engine DOM IC26 đã kiểm chứng browser thật — cùng _predict_/_tabs_wiois_/_match__btn/_dreamTeam__btn): FEAT fcpro = {pred, ic26} (KHÔNG dream) -> engine icPredTick chạy dự đoán trận + dự đoán phụ; BỘ TỨ bị gate HAS_DREAM nên bị bỏ qua (nút Bộ Tứ ẩn, icStartDream return). Bảng pick IC_EXPERT là đội IC26: cặp FCPRO không khớp -> icFindMatch null -> tự chọn theo tỷ lệ ủng hộ hiển thị trong form (expertPick/EXPERT_POWER chỉ dành cho engine CVVN); ứng viên dự đoán phụ khác tên -> bỏ qua category nên AUTO không kẹt. v1.9.33 FIX 5 BUG THẬT (test live 2 site mới + audit tĩnh; bác bỏ false positive): (1) MAJOR fillOne: khi điều kiện thành công đến từ ĐỌC-LẠI giá trị (không phải execCommand trả true) thì code return luôn KHÔNG bắn input/change -> Vue state rỗng -> bấm submit lỗi 2 ô; giờ LUÔN bắn event trước khi return. (2) BLOCKER mcStep KHÔNG có try/catch: helper throw làm MC.running kẹt true VĨNH VIỄN -> chặn cascade tuần SKHT + cvfTick + bảng NV tới khi F5; giờ bọc try/catch, throw -> giải phóng MC.running. (3) MAJOR chuỗi tự-thử-lại 45s gọi missionCheckStart(true) reset MC.retries=0 -> gate (MC.retries<4) không bao giờ chặn -> retry vô hạn khi trang không hiện bảng NV; giờ thêm keepRetries. (4) MAJOR autoSeq khi bắt đầu Bộ Tứ từ nhánh side-xong thiếu gán =2 -> icDreamTick không advance -> lặp chu kỳ side/dream; giờ gán =2 (khớp nhánh khác). (5) MINOR OFFLIMIT_RE thêm bare 'prediction'. v1.9.34: (1) SKHT tu NHAN QUA tuan truoc khi chuyen tuan (quet nut claim con sang, bam + cho popup dong, toi da 3 lan); (2) AUTH zero-cham that: fill lac quan (read-back Quetta noi doi) + tu bam truc tiep form sau 3s khong cho findLogin + fcoFilling 1.5s + guard tra-do bo qua khi khong doc duoc; (3) FCPRO on dinh: isDisabled nhan loading/spinning, confirm popup throttle + Esc du phong, fallback nut Choi qua khoi update, nut disabled = dang chay khong tinh do. v1.9.35: AUTH-DIAG - badge GIU message trang thai (het ghi de moi 400ms) + TU NHAN TK/MK go tren badge ma quen bam LUU + hien chan doan [cred co/khong dien X/3] tren badge + loi fill thoang qua (Vue ve lai node) thi retry, chi khoa sau 2 loi lien tiep. v1.9.36: AUTH-PARTIAL - sua guard return-som khi chi 1 o doc duoc (benh that tu anh user: TK that + MK ma -> MK mai trong, tool dung im); dien theo tung truong thieu (bo qua o da dung CRED); chua co CRED thi badge bao thang 'nhap vao badge roi bam LUU'. v1.9.37: (1) FCPRO-DREAM - bat BO TU SIEU DANG cho fcpro (truoc day gate vi roster khac IC26): danh sach 4 VDV rieng trong Cai dat, chua dat thi tool tu mo bang QUET TEN ghi vao log de copy; (2) SESSION-DEAD - gap popup 'THONG BAO / An error occurred: Unauthorized' (het phien) o BAT KY web nao thi tu reload ngay de dang nhap lai (reload -> auth tu dang nhap -> quay lai trang), ke ca khi engine du doan dang chay. v1.9.38: ANIM-ALL - cat MOI animation ke ca JS/Web-Animations (kep duration element.animate() ve 1ms + quet finish() moi animation 4 lan/giay + tu vao lai cssKill) - FCPRO het 'khong cat animations', an ra qua tuc thi; SESSION-DEAD v2 - watchdog TOAN CUC doc lap AUTO bat popup 'An error occurred: Unauthorized' (het phien) o MOI web -> tu reload ngay (bam XAC NHAN truoc, dem rieng 4 lan/10 phut). v1.9.40: SESSION-DEAD v3 (reload sau ~0.5s, quet 400ms, tran 6 lan/10 phut, nhan them thong bao loi phien KHAC ngoai 'An error occurred: Unauthorized' nhung VAN TUYET DOI bo qua cau loi chung 'Da xay ra loi/vui long thu lai sau' va bao tri/502/503). v1.9.41: POPUP GATE TOAN CUC (user 22/10: "o moi su kien gap popup la tool phai tu tat") - thay popup/THONG BAO (ke ca toast, Swal, React Modal, role=dialog/alert, modal-dialog...) -> AUTO TU TAT ngay va KHONG bam gi trong popup; dong popup/thong bao -> TU BAT LAI AUTO ngay (~0.6s) mien con luot, chi dung han khi het luot; kem co che chong lap (cung 1 popup chi 1 log, popup con mo ma co cong bat lai thi tat im lang); mien tru UI cua tool, tooltip/menu, bang NHIEM VU do tool tu mo, container toast rong va vung aria-live tinh (tranh tat AUTO vinh vien); SESSION-DEAD (Unauthorized) van duoc deadWatch reload ~0.5s doc lap AUTO; CHECK NV tam hoan khi co popup. v1.9.42 FIX 3 NHOM LOI USER BAO (mo bundle TCSS that): (A) POPUP KET - popup ket qua qua/jackpot KHONG co nut X trong bundle nen cong popup v1.9.41 bat chung -> AUTO tat + tcssTick bi chan o guard PG.blocked -> popup treo VINH VIEN; gio 3 modal do duoc cong BO QUA va tcssTick dong bang click overlay + ESC luan phien (them modal-jackpot, nut .confetti cua site goi nham reward() nen tu no khong dong duoc); (B) KHONG NHAN NHIEM VU - TCSS CO nut a.btn-mission goi thang POST /api/user/update-daily (check + nhan luot trong 1 lan) roi mo modal-mission, y het TYPHU; ban cu TAT HAN chu trinh (UPDATE_SEL rong + 2 hard-return) nen chi quay khong bao gio nhan luot; gio bat lai (updMax=1, CLAIM_SEL van rong = khong tieu qua); (C) CAT ANIMATION CHUA 100% - TCSS bundle anime.js v4 nam trong MODULE (chi lo window.AnimeJS=[{engine}]) nen animSpeedLibs cu khong cham toi; gio doc thang window.AnimeJS[].engine.speed=20 (engine rAF nhan speed vao delta cua MOI animation) + ep animation-play-state:running (animation bi pause thi 0.001s cung khong chay); (D) nut "Choi mien phi" uu tien loai 1 luot (spin1.png) thay vi nut x10/x50/x100 dot sach luot; (E) doTick tren TCSS LUON return - khong roi xuong engine chung co popup-cleaner bam mu vao nut FC/MC. v1.9.43 DOI CHINH SACH POPUP (user 24/10: "luon giu auto mac ke moi thong bao - neu con luot thi tu tat popup roi quay cho het luot"): BO hoan toan viec gap popup la TAT AUTO; thay bang TU DONG DONG popup (nut X/Dong -> click overlay -> ESC, moi nut 1 lan, throttle 450ms) va GIU NGUYEN AUTO de tick sau quay tiep; chi dung han khi popup bao HET LUOT (STOP_RE) hoac phien chet (Unauthorized -> deadWatch reload); SKHT mien luat het-luot vi dac thu giu tuan; TCSS mien tru them 3 modal PHAI CHON TAY (.modal-select qua tich luy, .popup-select, .modal-spin-wheel vong quay Ve) de gate khong ESC mat luot chon; startAuto khong con tu choi khi dang co popup; co pgPaused cu tu dong khoi phuc AUTO khi reload. v1.9.44 THEM WEB QBV (qbv.fconline.garena.vn - "SU KIEN DONG HANH BINH CHON CAU THU XUAT SAC NHAT", 20-28/10): mo bundle that (index-BkPQRROj.js + Home-CkFOgbvD.js), su kien KHONG co FC/MC/Ve (quet sach 5 bundle) nen khong co duong tieu tien that; TU DONG QUAY nut "choi 1 lan" (data-action=play-once) - KHONG dung "choi 4 lan" vi dot 4 luot/lan; doc luot tu [class*=section1__turns-value] ("LUOT CHOI CON"); chan double-submit khi co [class*=section1__action--busy]; nut "cap nhat nhiem vu" (data-action=update-mission) vao chu trinh CHECK NV; AN TOAN: chi tu dong xu ly popup KET QUA (.result-reward/.spin-reward) + toast, MOI popup xac nhan khac (binh chon tieu PHIEU / doi qua tieu DIEM) deu KHONG tu bam va van phai tuong tac tay - CLAIM_SEL rong; TCSS FIX "khong xem duoc tool da mo ra the gi": TCSS return som o doTick nen addHistory cua engine chung khong bao gio chay -> gio ghi LICH SU ngay khi popup ket qua hien (anh + text, moi popup 1 lan qua recvLoggedEl). v1.9.45 QBV BINH CHON (user 24/10: "ko co binh chon cau thu xuat sac nhat a"): mo lai bundle Home-CkFOgbvD.js va lam DU luong binh chon that - tu lap o trong [data-testid=pick-slot] -> modal .modal-players -> tick N the [data-testid=player-card] (N doc tu nut "Xac nhan (h/g)" cua site: top10=10, top3=3, moi hang muc phu=1; site khoa trung bang player-card--disabled nen luon KHAC NHAU) -> [data-testid=players-confirm] -> nut xac nhan CUA HANG MUC (top10/top3/side-confirm-btn, bo qua nut da ghi "da xac nhan"/"dang cham"/"da hoan phieu" va hang muc dang "Thieu N phieu") -> Swal -> CHI bam dung nut "Xac nhan binh chon" khi cau Swal khop "Dung N phieu de binh chon" (Swal doi qua tieu DIEM KHONG khop -> nhuong user). qbvVoteTick chay TRUOC cong popup de gate khong dong ngang modal/Swal giua luong chon. MAC DINH TAT (checkbox "QBV: tu binh chon") vi PHIEU khong mua duoc va binh chon KHONG sua lai duoc.
// @match        https://xmas.fconline.garena.vn/*
// @match        https://thangcap.fconline.garena.vn/*
// @match        https://toty.fconline.garena.vn/*
// @match        https://dcss.fconline.garena.vn/*
// @match        https://legends.fconline.garena.vn/*
// @match        https://ngayhoi.fconline.garena.vn/*
// @match        https://fcohub.fconline.garena.vn/*
// @match        https://hocvien.fconline.garena.vn/*
// @match        https://cyber.fconline.garena.vn/*
// @match        https://vqtg.fconline.garena.vn/*
// @match        https://ic26.fconline.garena.vn/*
// @match        https://typhu.fconline.garena.vn/*
// @match        https://bilac.fconline.garena.vn/*
// @match        https://fcpro.fconline.garena.vn/*
// @match        https://sieuxoay.fconline.garena.vn/*
// @match        https://tcss.fconline.garena.vn/*
// @match        https://qbv.fconline.garena.vn/*
// @match        https://ncss.fconline.garena.vn/*
// @match        https://allstar.fconline.garena.vn/*
// @author       Super Z
// @match        https://skht.fconline.garena.vn/*
// @match        https://cvvn.fconline.garena.vn/*
// @match        https://epl.fconline.garena.vn/*
// @match        https://auth.garena.com/*
// @icon         https://cdn.vn.garenanow.com/web/fo4vn//Khoa/2023/T9/COUPON/favfc.png
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @run-at       document-start
// @noframes
// @homepageURL  https://github.com/httsvb/fco
// @supportURL   https://github.com/httsvb/fco/issues
// @downloadURL  https://raw.githubusercontent.com/httsvb/fco/main/auto-su-kien-fco.user.js
// @updateURL    https://raw.githubusercontent.com/httsvb/fco/main/auto-su-kien-fco.user.js
// @license      MIT
// ==/UserScript==
// v1.9.38: ANIM-ALL (chet that 'FCPRO hay bi khong cat animations': hieu ung chay bang element.animate() - WAAPI - CSS 0.001s KHONG cham toi duoc. Kep duration WAAPI ve 1ms ngay tu document-start + quet finish() MOI animation dang chay 4 lan/giay + tu vao lai style cssKill neu site xoa. Toggle 'Cat MOI animation (JS/WAAPI)' trong Cai dat) + SESSION-DEAD v2 (watchdog TOAN CUC doc lap AUTO: popup 'An error occurred: Unauthorized' o MOI web -> bam XAC NHAN neu co -> TU RELOAD NGAY de dang nhap lai; dem rieng 4 lan/10 phut chong lap vo han. v1.9.37 chi kiem tra trong nhanh AUTO nen AUTO tat la popup khong ai xu ly)
// v1.9.37: FCPRO-DREAM (bat Bo Tu cho fcpro: danh sach VDV rieng do user dat + che do QUET TEN khi chua dat) + SESSION-DEAD (popup 'An error occurred: Unauthorized' -> tu reload moi web de dang nhap lai)
// v1.9.36: AUTH-PARTIAL (review anh badge [cred khong]: TK doc duoc + MK ma -> guard cu return som lam MK mai trong + findLogin mai null. Dien THEO TRUONG THIEU, CRED la nguon that; thieu CRED thi badge bao thang 'bam LUU')
// v1.9.35: AUTH-DIAG (badge giu message trang thai 8s + tu nhan TK/MK go tren badge quen LUU + chan doan cred/dien/chan tren badge + loi fill thoang qua retry thay vi khoa vinh vien)
// v1.9.34: SKHT-CLAIM (nhan qua tuan truoc khi chuyen tuan) + AUTH-ZERO (fill lac quan + tu bam truc tiep, khong cho findLogin) + FCPRO-STABLE (confirm throttle + Esc, fallback nut Choi, isDisabled mo rong)
// v1.9.25: guard credFills thêm !fcoFilling + sameAsCred - event isTrusted từ execCommand tự điền phải được bỏ qua
// v1.9.40: SKHT FIX tuan full ma khong chuyen tuan (user 22/10) - xong tuan doc truc tiep so moc x/y
//   tren DOM (khong phu thuoc class --claimed hay API); popup dang mo chi HOAN BAM TAB, khong hoan
//   quyet dinh tuan; chan mo the vao TUAN CU ngay sau khi chuyen (chot 6s + kiem lai tuan vua roi).
//   SESSION-DEAD v3: reload ~0.5s, toi da 6 lan/10 phut, nhan them thong bao loi phien (token / het
//   phien / dang xuat / 401-403) va BO quet text toan trang (tranh tu reload vi log cua chinh tool).
// v1.9.39: SKHT TUA TUẦN TUẦN TỰ (Tuần Đặc Biệt id 1 -> Tuần 5; chỉ chuyển khi tuần cũ đủ 28/28 theo API
//   /user/state + 7 mốc DOM; hết lượt mà tuần chưa xong -> giữ nguyên tuần, KHÔNG nhảy tuần, KHÔNG tắt AUTO;
//   'hết quà' khi chưa xong -> chờ ngày mai) + TCSS (Tuyển Chọn Siêu Sao: CHỈ lượt miễn phí, không FC/MC;
//   modal chọn quà bắt buộc mặc định CHỜ BẠN, quà tích lũy luôn thủ công, không tiêu Vé) + ANIM-ALL 100%.
// v1.9.41: POPUP GATE TOÀN CỤC (user 22/10: "ở mọi sự kiện gặp popup là tool phải tự tắt"):
//   - Popup/thông báo (kể cả toast, Swal, ReactModal, role=dialog/alert, modal-dialog...) -> AUTO TỰ TẮT,
//     không bấm nút nào trong popup, không reload.
//   - Popup đóng -> TỰ BẬT LẠI AUTO NGAY (~0.6s) nếu còn lượt; chỉ dừng hẳn khi HẾT LƯỢT.
//   - Chống lặp: cùng 1 popup chỉ ghi log 1 lần; popup còn mở mà cổng khác bật AUTO -> tắt im lặng.
//   - Miễn trừ: UI tool, tooltip/menu, BẢNG NHIỆM VỤ (tool tự mở), container toast rỗng, vùng aria-live tĩnh.
//   - SESSION-DEAD (Unauthorized) vẫn do deadWatch reload ~0.5s, độc lập AUTO; CHECK NV tạm hoãn khi có popup.

(function () {
  'use strict';

  /* ============================================================
   * 0) WINDOWS + CHỐNG CHẠY TRÙNG + HOST
   * ============================================================ */
  const W = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;
  if (W.__FCO_SS_LOADED__) return;
  W.__FCO_SS_LOADED__ = true;
  const HOST = location.hostname;
  const SCRIPT_VER = (typeof GM_info !== 'undefined' && GM_info && GM_info.script && GM_info.script.version)
    ? String(GM_info.script.version)
    : '1.1.0';
  const IS_NCSS_TPL = (HOST === 'ncss.fconline.garena.vn' || HOST === 'dcss.fconline.garena.vn');
  const IS_TCSS_TPL = (HOST === 'tcss.fconline.garena.vn' || HOST === 'thangcap.fconline.garena.vn');
  const TCSS_TAG = (HOST === 'thangcap.fconline.garena.vn') ? 'THĂNG CẤP' : 'TCSS';
  // v1.9.4: MỌI dữ liệu cài đặt/UI/lịch sử lưu RIÊNG THEO TỪNG TRANG (key::<host>)
  // -> cùng 1 loại UI nhưng mỗi web lưu/hiện khác nhau (skht đổi cài đặt không ảnh hưởng epl...)
  const HK = (k) => k + '::' + String(HOST || '').toLowerCase().trim();

  /* ============================================================
   * 1) CÀI ĐẶT (v1.9.4: LƯU RIÊNG THEO TỪNG TRANG - lần đầu vào trang sẽ
   *    kế thừa cài đặt cũ từ key chung 'fco_ss_settings' nên không mất cấu hình)
   * ============================================================ */
  const DEFAULTS = {
    autoOn: false,     // AUTO mở thẻ liên tục
    cssKill: true,     // Cắt animation CSS (0s)
    compress: true,    // Nén timer JS (setTimeout/setInterval)
    factor: 5,         // Hệ số nén timer (x5)
    animAll: true,     // v1.9.38 ANIM-ALL: cắt MỌI animation kể cả JS/Web-Animations (ra quà tức thì, FCPRO hết "không cắt")
    delay: 160,        // v2.1.0: Nghỉ giữa 2 lượt mở (160ms - nhanh gọn, chính xác)
    autoUpdate: false, // v1.0.7: mặc định TẮT tự check NV khi chưa bật AUTO / AUTO SỰ KIỆN FCO
    waitPageLoad: true,// v2.2.0: CHỜ WEB TẢI XONG HOÀN TOÀN (HTML/ảnh + SPA + tắt loading + API xong + ổn định) mới bắt đầu chạy
    turnCheck: true,   // Đọc số lượt trên trang - CÒN LƯỢT MỚI QUAY
    autoReload: true,  // Tự reload khi trang đơ/lag (tối đa 3 lần / 5 phút)
    autoTurns: false,  // v1.0.7: mặc định TẮT tự bật AUTO khi vào trang (chỉ chạy khi bạn bật AUTO hoặc BẮT ĐẦU CHUỖI)
    maxOpens: 0,       // Giới hạn số lượt (0 = vô hạn)
    vqtgPaid: false,   // v1.8 CHỈ VQTG: tự quay cả lượt TRẢ PHÍ (10-20 FC/MC mỗi lượt); false = CHỈ quay lượt miễn phí
    // ---- v1.9.9 CHỈ TYPHU (Tỷ Phú 2.0) ----
    tyFast: true,      // Tự bấm "Tắt hiệu ứng" của site (chế độ nhanh - site bỏ animation xúc xắc/di chuyển)
    tyAutoGift: true,  // THẺ CƠ HỘI (chọn 1/2 gói quà - modal bắt buộc chọn): tự chọn gói ĐẦU TIÊN + xác nhận; false = chờ bạn tự chọn
    autoLogin: true,   // v1.9 CHỈ auth.garena.com: tự bấm Đăng nhập khi form đã được điền sẵn (browser autofill)
    // ---- DỰ ĐOÁN (CVVN / IC26 / FCPRO / ALLSTAR / EPL / QBV) ----
    predOn: false,        // AUTO dự đoán trận đấu
    predPoint: 7000,      // Điểm cược mỗi trận (tool TỰ CHỈNH nếu site chặn min/max/bước nhảy/số dư)
    predStar: false,      // Dùng Ngôi sao hy vọng nhân đôi điểm (IC26: CHỈ 1 lần/vòng - lỗi sẽ tự tắt)
    predResult: 'expert', // expert (theo bảng pick chuyên gia) | random | a (đội nhà) | draw (hòa) | b (đội khách)
    predGoal: 'expert',   // expert (theo bảng pick) | random | over (trên/tài) | under (dưới/xỉu)
    predAllLeagues: true, // Quét dự đoán hết TẤT CẢ các tab giải / các Day (IC26)
    predSpeed: 'normal',  // v2.1.0: mặc định 'normal' (nhanh gọn + vẫn xác minh từng bước) | slow | fast
    fcDream: '',        // v1.9.37 FCPRO: 4 ten VDV Bo Tu (cach nhau dau phay); trong = tool chi quet ten roi bao
    champTeam: '',        // CVVN: Đội vô địch muốn chọn ('' = theo khuyên của chuyên gia trong bảng pick)
    // ---- v1.9.39/v1.9.46 TCSS & PAID SPIN OPTIONS ----
    tcssGift: false,      // TCSS: tự chọn 1/2 gói quà BẮT BUỘC (false = tool chờ bạn chọn; quà tích lũy LUÔN thủ công)
    tcssPaid: false,      // v1.9.46 TCSS: tự quay cả lượt TRẢ PHÍ (10-20 FC/MC) khi hết lượt miễn phí (mặc định TẮT)
    typhuPaid: false,     // v1.9.46 TYPHU: tự quay lượt TRẢ PHÍ (10-20 FC/MC) khi hết lượt miễn phí (mặc định TẮT)
    bilacPaid: false,     // v1.9.46 BILAC: tự quay lượt TRẢ PHÍ (20 FC/MC) khi hết lượt miễn phí (mặc định TẮT)
    sieuxoayPaid: false,  // v1.9.46 SIÊU XOAY: tự quay lượt TRẢ PHÍ (20 FC/MC) + tự dùng Sút xoáy/Sút siêu xoáy (mặc định TẮT)
    sxSpecial: true,      // v1.9.46 SIÊU XOAY: tự bấm Sút xoáy / Sút siêu xoáy miễn phí khi có lượt (>0)
    // ---- v1.9.46 NCSS (NÂNG CẤP SIÊU SAO - ncss.fconline.garena.vn) ----
    ncssFast: true,          // NCSS: tự bấm "Tắt hiệu ứng" (_section1__toggle-animation) để ra quà tức thì
    ncssSpecial: true,       // NCSS: tự quay Lượt Chơi Đặc Biệt miễn phí (3/5/7/9/12 lượt từ Kệ Kẹo Phép)
    ncssSpecial10: false,    // NCSS: ưu tiên nút "chơi 10 LẦN" khi có >= 10 lượt chơi đặc biệt
    ncssPaid: false,         // NCSS: tự quay lượt TRẢ PHÍ 1 lần (20 FC/MC) khi hết lượt miễn phí & đặc biệt (mặc định TẮT)
    ncssCurrency: 'fc',      // NCSS: đơn vị tiền tệ khi quay trả phí ('fc' hoặc 'mc')
    ncssChanceGift: false,   // NCSS: Thẻ Cơ Hội (chọn 1 trong 2 kết quả quà): false = chờ bạn chọn, true = tự chọn gói giá trị cao hơn
    ncssAutoVoucher: false,  // NCSS: tự bật dùng Thẻ Cơ Hội / Thẻ Khí Vận (CÓ) khi Số lượng > 0 & tự loại hũ BP thấp nhất
    ncssAutoMilestone: true, // NCSS: tự nhận Quà tích lũy mốc cố định (1..75đ), tự quay Mốc 600/1250 khi có lượt & tự Tham gia Quay số may mắn
    ncssSelect3: false,      // NCSS: tự chọn quà ở các mốc "Chọn 1 trong 3" (100..1200đ): mặc định TẮT để bạn tự chọn
    // ---- v2.1.8 EPL (ĐỒNG HÀNH PREMIER LEAGUE 26/27 — PHONG ĐỘ THẬT + ĐỒNG TÌNH CAO) ----
    eplMotm: true,        // EPL: tự chọn cầu thủ Man of the Match (thưởng +4.000 điểm khi đúng)
    eplBig6: '',          // Để trống = tự lấy Top 6 thực tế trực tiếp từ BXH API EPL
    eplChamp: '',         // Để trống = tự lấy đội đầu bảng thực tế từ BXH API EPL
    eplScorer: 'Erling Haaland',
    eplPots: 'Bukayo Saka',
    eplPotm: 'Bukayo Saka',
    // ---- v1.9.45/v1.9.46 QBV (CHÍNH XÁC + ĐỦ CHỨC NĂNG) ----
    qbvVote: false,       // QBV: tự bình chọn theo BẢNG CHUYÊN GIA QBV 2026 (mặc định TẮT để bảo vệ phiếu)
    qbvVoteMode: 'expert',// 'expert' (theo Bảng Chuyên Gia Ballon d'Or 2026) | 'custom' (theo tên tự nhập)
    qbvPool: 'gold',      // QBV: tự chọn gói quà trước khi quay ('gold' = Vàng, 'silver' = Bạc, 'bronze' = Đồng, '' = giữ nguyên)
    qbvClaimAcc: true,    // QBV: tự nhận quà tích lũy cá nhân (mốc 4, 12, 20, 28, 34 lượt) và đổi phiếu dư (khi đã xong cả 3 hạng mục)
    qbvTop10: 'Harry Kane, Lamine Yamal, Kylian Mbappe, Rodri, Michael Olise, Lionel Messi, Ousmane Dembele, Jude Bellingham, Erling Haaland, Pau Cubarsi',
    qbvTop3: 'Harry Kane, Lamine Yamal, Kylian Mbappe',
    qbvYoung: 'Lamine Yamal',
    qbvGk: 'Joan Garcia',
    // ---- v2.2.1 LEGENDS (Legends Match 2026 — tự chọn Huyền Thoại + thẻ VN +1) ----
    legendsTeam: 'hazard', // 'hazard' (Team Hazard) | 'gerrard' (Team Gerrard) | 'manual' (tự chọn tay)
    legendsAutoCard: true, // Tự chọn thẻ đầu tiên trong modal "Chọn 1 cầu thủ trong line-up" (VN LM +1) để mở khoá quay
    // ---- v1.0.7 TOTY (27 Team of the Year — tự bình chọn đội hình) ----
    totyVote: true,        // TOTY: tự chọn sơ đồ + đủ 11 cầu thủ + gửi bình chọn (chỉ chạy khi AUTO hoặc chuỗi đang bật)
    totyFormation: '4-3-3',// '4-3-3' | '4-4-2' | '3-4-3' | '3-5-2'
    // ---- v1.9.41 POPUP GATE ----
    pgPaused: false       // AUTO đang bị TẠM DỪNG vì popup (nhớ để trang reload thì tự chạy tiếp)
  };
  // v1.0.8 FIX GỐC: khi chưa bật "AUTO SỰ KIỆN FCO" (ORCH.active) và chưa bật "BẬT AUTO" (S.autoOn),
  // tool TUYỆT ĐỐI không được tự check/nhận nhiệm vụ, tự nhận quà, tự bình chọn hay tự xác nhận popup.
  // Ngoài ra, các cờ chạy tức thời (autoOn / predOn / pgPaused) KHÔNG BAO GIỜ lưu dính sang lần mở web sau.
  function isOrchRunningNow() {
    try { return typeof ORCH !== 'undefined' && !!ORCH && !!ORCH.active; } catch (eOR) { return false; }
  }
  function isAutoWorkAllowed() {
    try { return isOrchRunningNow() || !!(typeof S !== 'undefined' && S && S.autoOn); } catch (eAW) { return false; }
  }
  function sanitizeSettingsForStorage(src) {
    const out = Object.assign({}, src || {});
    out.autoOn = false;
    out.predOn = false;
    out.pgPaused = false;
    return out;
  }
  const S = Object.assign({}, DEFAULTS, (function () {
    let per = null;
    try { per = GM_getValue(HK('fco_ss_settings'), null); } catch (e) {}
    if (per && typeof per === 'object') return per;
    let legacy = {};
    try { legacy = GM_getValue('fco_ss_settings', {}) || {}; } catch (e) {}
    try { GM_setValue(HK('fco_ss_settings'), sanitizeSettingsForStorage(legacy)); } catch (e) {}
    return legacy;
  })());
  // v1.0.8: luôn khởi tạo cờ chạy về false khi mở trang mới (chỉ bật khi người dùng bấm BẬT AUTO / BẮT ĐẦU CHUỖI hoặc ORCH.active đang chạy)
  S.autoOn = false;
  S.predOn = false;
  S.pgPaused = false;
  const saveS = () => { try { GM_setValue(HK('fco_ss_settings'), sanitizeSettingsForStorage(S)); } catch (e) {} }; // v1.9.4 + v1.0.8: key RIÊNG theo trang, không lưu dính autoOn/predOn/pgPaused
  // v1.0.8: dọn dẹp 1 lần cấu hình cũ (v1.0.6/v1.0.7 từng lưu dính autoOn/autoUpdate/autoTurns = true)
  if (S.v108IdleFix !== 1) {
    S.v108IdleFix = 1;
    S.autoOn = false;
    S.predOn = false;
    S.pgPaused = false;
    S.autoUpdate = false;
    S.autoTurns = false;
    saveS();
  }
  // Nâng cấp cài đặt từ bản cũ (v1.4: cược 7000 + pick chuyên gia; v1.5: điền form CHẬM RÃI xác minh từng bước)
  if (S.predResultVer !== 5) {
    S.predResultVer = 5;
    S.predSpeed = 'normal';
    if (!S.predPoint || S.predPoint < 1) S.predPoint = (HOST === 'epl.fconline.garena.vn') ? 1000 : 7000;
    saveS();
  }
  if (HOST === 'epl.fconline.garena.vn' && S.predPoint === 7000 && !S.eplPointInit) {
    S.eplPointInit = true;
    S.predPoint = 1000; // Luật EPL 26/27: 1.000 điểm tích lũy / trận
    saveS();
  }

  /* ============================================================
   * 1b) BYPASS "XOAY MÀN HÌNH" + MÀN CHỜ (v1.7 cho VQTG - v1.8 mở rộng)
   *     VQTG "Vòng Quanh Thế Giới 3.0" chặn màn DỌC bằng overlay thuần CSS:
   *       React luôn render <div class="app-screen-popup vertical"> với chữ
   *       "Please rotate your screen for best experience", CSS @media
   *       (orientation: portrait) biến nó thành overlay full màn hình
   *       (z-index 99999, nền đặc) -> phải xoay máy mới vào được sự kiện.
   *     -> Vô hiệu bằng CSS !important, KHÔNG đụng game logic. Class chỉ tồn
   *        tại trên VQTG nên chèn cho mọi trang đều vô hại với trang khác.
   *     v1.8: BỎ return sớm - VQTG chạy FULL engine như 3 trang mở thẻ kia
   *     (nút quay miễn phí a.free, refresh a.refresh, popup quà ReactModal).
   * ============================================================ */
  const VQ = Object.assign({ skipRotate: true, skipLoader: true }, GM_getValue('fco_vqtg_settings', {}));
  const saveVQ = () => { try { GM_setValue('fco_vqtg_settings', VQ); } catch (e) {} };

    // --- CSS chèn NGAY lập tức (document-start): overlay không kịp nháy lên ---
    const vqStyle = document.createElement('style');
    vqStyle.id = 'fco-vqtg-style';
    const vqApplyCss = () => {
      const r = [];
      if (VQ.skipRotate) r.push(
        '.app-screen-popup,.app-screen-popup.vertical,.app-screen-popup.horizontal{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}'
      );
      if (VQ.skipLoader) r.push('.screen-loader{display:none!important;visibility:hidden!important}');
      // v1.9.46/v2.2.1 FIX NCSS/DCSS ĐƠ TRANG: vô hiệu lớp phủ chặn cảm ứng của TourGuide (.tg-backdrop / .fco-tour-backdrop) và mở khóa cuộn trang
      if (IS_NCSS_TPL) {
        r.push('.tg-backdrop,.fco-tour-backdrop{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}');
        r.push('body.tg-no-scroll,html.tg-no-scroll{overflow:auto!important;position:static!important}');
      }
      vqStyle.textContent = r.join('\n');
    };
    vqApplyCss();
    const vqMount = () => {
      const p = document.head || document.documentElement;
      if (p) { if (!vqStyle.parentNode) p.appendChild(vqStyle); }
      else document.addEventListener('DOMContentLoaded', () => {
        const p2 = document.head || document.documentElement;
        if (p2 && !vqStyle.parentNode) p2.appendChild(vqStyle);
      }, { once: true });
    };
    vqMount();

  /* ============================================================
   * 1c) AUTO ĐĂNG NHẬP GARENA (v1.9 - CHỈ chạy trên auth.garena.com)
   *     v1.9.8 FIX GỐC - KIỂM CHỨNG TRÊN TRANG THẬT (headless browser) + MỖ bundle
   *     (router + LoginView trong auth_main_decoded.js / LoginView-01a7902c9):
   *       - /universal/oauth (client_id 100072 của skht, ic26...) KHÔNG CÓ trạng thái
   *         SSO "chỉ hiện nút, không có ô mật khẩu" như các bản cũ suy đoán. Bộ guard
   *         beforeEnter chỉ xử lý locale/theme/platform NGOÀI (Apple/FB/Google...);
   *         platform=1 (Garena) -> LUÔN render LoginView: ô tài khoản + ô mật khẩu
   *         ĐANG HIỆN + button.primary[type=submit] CÓ NHÃN "Đăng Nhập Ngay"
   *         (i18n login_form_button_login) - tức NÚT ĐÓ CHÍNH LÀ NÚT SUBMIT CỦA FORM.
   *       - BỆNH GỐC "không chạy gì cả, không thông báo" trên oauth skht: form TRỐNG
   *         (Chrome thường KHÔNG autofill cho đến khi ô được focus/chạm) ->
   *         findLogin chờ giá trị mãi, findQuick bị chặn vì ô mật khẩu đang hiện,
   *         và mọi bản cũ KHÔNG hiện gì lên màn hình = im lặng hoàn toàn.
   *       - Submit khi form trống chỉ sinh lỗi account_empty/password_empty (validator
   *         trong bundle) - vô ích -> tool KHÔNG bấm mù, mà làm đúng chuẩn:
   *         (1) BADGE TRẠNG THÁI luôn hiện góc trái dưới (HẾT IM LẶNG) + nút Hủy
   *             (tự hết hạn sau 5 phút, có nút Bật lại ngay);
   *         (2) form trống -> TỰ FOCUS ô còn trống để MỒI autofill của trình duyệt
   *             (thao tác chuẩn để trình quản lý mật khẩu đổ TK/MK);
   *         (3) form đủ TK & MK (autofill/gõ xong) -> đếm ngược 3s (bạn đang gõ thì
   *             hoãn) -> sync v-model -> bấm submit -> chưa rời trang thì bấm lại
   *             tối đa 8 lần cách 6s; site báo .field.error -> nghỉ 45s đợi sửa;
   *         (4) giữ quét rộng nút độc lập "Đăng Nhập Ngay"/Đồng ý/ủy quyền + iframe
   *             (chỉ khi KHÔNG có ô mật khẩu hiện) cho mọi trạng thái site đổi sau này.
   *     -> return sớm: các engine mở thẻ/panel KHÔNG chạy trên trang này.
   * ============================================================ */
  if (location.hostname === 'auth.garena.com') {
    (function () {
      if (S.autoLogin === false) return;
      const POLL_MS = 200, MAX_POLL = 600000, QUIET_MS = 2000; // v1.0.2: poll nhanh 200ms, chờ tối đa 10 phút
      const RETRY_MS = 6000, QMAX = 8, CANCEL_TTL = 300000;    // bấm lại cách 6s, tối đa 8 lần; Hủy tự hết hạn 5 phút
      // v1.9.8: nút Hủy chỉ tắt ĐÚNG app oauth (so client_id) và TỰ HẾT HẠN sau 5 phút -
      // bản cũ hủy 1 lần là im lặng VĨNH VIỄN trong tab (bị hiểu nhầm "không chạy gì cả")
      const AL_CID = (function () { try { return new URL(location.href).searchParams.get('client_id') || ''; } catch (e) { return ''; } })();
      let cancelAt = 0;
      try {
        const ck = JSON.parse(sessionStorage.getItem('fco_al_cancel') || 'null');
        if (ck && typeof ck.at === 'number' && ck.cid === AL_CID && Date.now() - ck.at < CANCEL_TTL) cancelAt = ck.at;
        else sessionStorage.removeItem('fco_al_cancel');
      } catch (e) { try { sessionStorage.removeItem('fco_al_cancel'); } catch (e2) {} }
      let lastKey = 0, tries = 0, stopped = cancelAt > 0, pending = false, qTries = 0;
      let lastPointer = 0, retryTimer = 0; // v1.9.16: mốc chạm gần nhất (tap = user gesture thật) + id chuỗi retry hủy được
      let errPauseUntil = 0, gaveUp = false, cdTimer = null, fastTimer = null, watchdogAt = 0; // v1.0.2: thêm fastTimer cho bấm nhanh khi chuỗi AUTO đang chạy
      function clearCountdown() {
        if (cdTimer) { clearInterval(cdTimer); cdTimer = null; }
        if (fastTimer) { clearTimeout(fastTimer); fastTimer = null; }
      }
      function isOrchRunning() {
        try {
          const o = GM_getValue('fco_orch_v1', null);
          return !!(o && o.active);
        } catch (eOR) { return false; }
      }
      let staleRetries = 0; // v1.9.16: số lần đã mở lại phiên bấm sau lỗi stale (trần 5 - chặn lặp khi MK sai thật)
      let gaveUpCycles = 0; // v1.9.30: trần chu kỳ gaveUp->hồi phục (3 rồi nhường hẳn)
      // v1.9.21 NHẬP TỰ ĐỘNG 2.0: cred = {a, p, at} user lưu 1 lần; tool tự gán vào ô
      // (giá trị script-gán KHÔNG thuộc lớp autofill bị trình duyệt chặn đọc - Vue nhận
      // THẬT) -> tự bấm sau 3s. ZERO-CHẠM, không phụ thuộc autofill của trình duyệt.
      /* __FCO_AUTH_CRED_START__ */
      function resolveAuthCred(orch, accs, legacyCred) {
        const rawList = (accs && Array.isArray(accs.list)) ? accs.list : [];
        const enabled = [];
        const seen = {};
        for (let i = 0; i < rawList.length; i++) {
          const it = rawList[i];
          if (!it || typeof it !== 'object') continue;
          const u = String(it.u || '').trim();
          const p = String(it.p || '');
          if (!u || !p) continue;
          const k = u.toLowerCase();
          if (seen[k]) continue;
          seen[k] = true;
          if (it.on !== false) enabled.push({ u: u, p: p });
        }
        if (orch && orch.active && orch.multiAccActive && Array.isArray(orch.accRunList) && orch.accRunList.length) {
          const idx = Math.max(0, Math.min(orch.accRunList.length - 1, Number(orch.accIdx) || 0));
          const targetU = String(orch.accRunList[idx] || '').trim().toLowerCase();
          const match = rawList.find((x) => x && String(x.u || '').trim().toLowerCase() === targetU && x.p);
          if (match) {
            return {
              a: String(match.u).trim(),
              p: String(match.p),
              multi: true,
              accIdx: idx,
              accTotal: orch.accRunList.length,
              source: 'orch'
            };
          }
        }
        if (enabled.length > 0) {
          return {
            a: enabled[0].u,
            p: enabled[0].p,
            multi: enabled.length > 1 || !!(accs && accs.enabled),
            accIdx: 0,
            accTotal: enabled.length,
            source: 'multi'
          };
        }
        if (legacyCred && legacyCred.a && legacyCred.p && rawList.length === 0) {
          return {
            a: String(legacyCred.a).trim(),
            p: String(legacyCred.p),
            multi: !!legacyCred.multi,
            accIdx: Number(legacyCred.accIdx) || 0,
            accTotal: Math.max(1, Number(legacyCred.accTotal) || 1),
            source: 'legacy'
          };
        }
        return null;
      }
      /* __FCO_AUTH_CRED_END__ */
      function loadActiveCred() {
        try {
          const orch = GM_getValue('fco_orch_v1', null);
          const accs = GM_getValue('fco_accounts_v1', null);
          const legacy = GM_getValue('fco_al_cred', null);
          return resolveAuthCred(orch, accs, legacy);
        } catch (eC0) {
          return null;
        }
      }
      let CRED = loadActiveCred();
      const multiAccTag = () => (CRED && CRED.a)
        ? (CRED.multi && (Number(CRED.accTotal) || 1) > 1
          ? ('[Acc ' + ((Number(CRED.accIdx) || 0) + 1) + '/' + (Number(CRED.accTotal) || 1) + ': ' + CRED.a + '] ')
          : ('[' + CRED.a + '] '))
        : '';
      function multiAccAdvanceOnAuthError(reasonTxt) {
        try {
          const orch = GM_getValue('fco_orch_v1', null);
          const accs = GM_getValue('fco_accounts_v1', null);
          if (!orch || !orch.active || !orch.multiAccActive || !Array.isArray(orch.accRunList) || !orch.accRunList.length) {
            return false;
          }
          const curIdx = Math.max(0, Number(orch.accIdx) || 0);
          const curU = orch.accRunList[curIdx] || (CRED && CRED.a) || '';
          orch.accResults = (orch.accResults && typeof orch.accResults === 'object') ? orch.accResults : {};
          if (curU) {
            orch.accResults[curU] = {
              u: curU,
              status: 'error',
              opens: 0,
              preds: 0,
              sitesDone: Object.keys(orch.results || {}).length,
              note: reasonTxt || 'Lỗi đăng nhập',
              at: Date.now()
            };
          }
          const list = (accs && Array.isArray(accs.list)) ? accs.list : [];
          let nextIdx = curIdx + 1;
          let nextAcc = null;
          while (nextIdx < orch.accRunList.length) {
            const uname = orch.accRunList[nextIdx];
            const found = list.find((x) => x && String(x.u || '').trim().toLowerCase() === String(uname || '').trim().toLowerCase() && x.p);
            if (found) { nextAcc = { u: String(found.u).trim(), p: String(found.p) }; break; }
            nextIdx++;
          }
          if (!nextAcc) {
            orch.active = false;
            orch.phase = 'done';
            orch.note = 'Hoàn tất Multi-Acc (Acc cuối lỗi đăng nhập: ' + (curU || '?') + ').';
            GM_setValue('fco_orch_v1', orch);
            badgeSet('FCO Multi-Acc: đã hết danh sách tài khoản (Acc "' + curU + '" lỗi đăng nhập).', '#ff8f8f', 12000);
            return true;
          }
          const nowTs = Date.now();
          orch.accIdx = nextIdx;
          orch.accRunId = 'r' + nowTs + '_' + nextIdx + '_' + nextAcc.u;
          orch.idx = 0;
          orch.results = {};
          orch.siteEnteredAt = 0;
          orch.phase = 'nav';
          orch.switchAt = 0;
          orch.accHostStage = {};
          try {
            const redir = new URL(location.href).searchParams.get('redirect_uri') || '';
            if (redir) {
              const rHost = new URL(redir).hostname;
              if (rHost && /\.fconline\.garena\.vn$/i.test(rHost)) {
                orch.accHostStage[rHost] = { runId: orch.accRunId, stage: 'login_sent', at: nowTs };
              }
            }
          } catch (eRU) {}
          orch.note = 'Acc "' + curU + '" lỗi -> chuyển sang Acc ' + (nextIdx + 1) + '/' + orch.accRunList.length + ' (' + nextAcc.u + ')...';
          GM_setValue('fco_orch_v1', orch);
          CRED = { a: nextAcc.u, p: nextAcc.p, at: nowTs, multi: true, accIdx: nextIdx, accTotal: orch.accRunList.length };
          GM_setValue('fco_al_cred', CRED);
          credFills = 0; credErrCount = 0; credBlocked = false; evPrev = false; credExcCount = 0;
          errPauseUntil = 0; tries = 0; gaveUp = false; pending = false; staleRetries = 0;
          clearCountdown();
          if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0; }
          badgeSet('FCO ' + multiAccTag() + 'Acc "' + curU + '" ' + (reasonTxt || 'lỗi đăng nhập') + ' -> tự chuyển sang "' + nextAcc.u + '"...', '#ffd75e', 5000);
          return true;
        } catch (eMA) {
          return false;
        }
      }
      let credFills = 0, credErrCount = 0, credBlocked = false, evPrev = false, pwVisTicks = 0;
      let credExcCount = 0; // v1.9.35: dem loi fill THOANG QUA (chua khai bao + strict mode = ReferenceError)
      let fcoFilling = false; // v1.9.25: ĐANG tự điền bằng execCommand (event isTrusted do tool tạo) - guard chống trả-độ phải bỏ qua
      let gestTimer = 0, lastTapClick = 0; // v1.9.18: timer quiet-check tín hiệu nhập + dedupe tap (TÁCH khỏi input event - input ghi lastTapClick sẽ tự chặn quiet-check)
      document.addEventListener('keydown', () => { lastKey = Date.now(); }, true);
      try { addEventListener('pageshow', () => { pending = false; qTries = 0; tries = 0; gaveUp = false; lastPointer = 0; if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0; } }, true); } catch (e) {} // Back/bfcache -> tool sống lại

      // v1.9.10 FIX "form ko trống vẫn bảo trống": vis() bản cũ chỉ coi getClientRects ->
      // ô ẢO (visibility:hidden / opacity:0 / nằm trong nhánh display:none nhưng vẫn còn
      // rects khi position:fixed...) bị tính là hiện -> tool đọc nhầm ô trống ảo thay vì ô
      // THẬT bạn đang điền -> badge báo "form TRỐNG" oan. Giờ đi lên cây DOM kiểm tra
      // computed style của từng cha: display:none / visibility:hidden / opacity:0 = KHÔNG hiện.
      const vis = (el) => {
        if (!el || el.disabled || !el.getClientRects || !el.getClientRects().length) return false;
        try {
          for (let n = el; n && n.nodeType === 1; n = n.parentElement) {
            const cs = (el.ownerDocument.defaultView || W).getComputedStyle(n);
            if (!cs || cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity || '1') === 0) return false;
          }
        } catch (e) {}
        return true;
      };
      // v1.9.10: val() nhận ô :-webkit-autofill là CÓ giá trị - một số trình duyệt
      // (nhất là trình duyệt di chuyển/fork Chromium) đổ TK/MK nhưng KHÔNG cho JS đọc
      // .value (vẫn trả chuỗi rỗng) -> bản cũ tưởng form trống mãi mãi. Trả về nhãn
      // 'autofilled' để các bước findLogin/scheduleClick/doLogin coi như đã đủ dữ liệu.
      // v1.9.13: nhận THÊM pseudo chuẩn :autofill + MÀU NỀN đặc trưng Chrome đổ lên ô
      // autofill (rgb(232,240,254)) - một số fork Chromium không khớp :-webkit-autofill
      // dù ô đã đầy -> thêm 2 tín hiệu nữa để auto không bỏ sót (đủ cặp là tự bấm).
      const val = (el) => {
        if (!el) return '';
        const v = (typeof el.value === 'string') ? el.value.trim() : '';
        if (v) return v;
        try { if (el.matches(':-webkit-autofill')) return 'autofilled'; } catch (e) {}
        try { if (el.matches(':autofill')) return 'autofilled'; } catch (e) {}
        try {
          const dv = el.ownerDocument && el.ownerDocument.defaultView;
          const cs = dv ? dv.getComputedStyle(el) : null;
          if (cs && cs.backgroundColor === 'rgb(232, 240, 254)') return 'autofilled';
        } catch (e) {}
        return '';
      };
      // v1.9.19: "dữ liệu THẬT" = val() trả CHỮ CÓ NỘI DUNG. Nhãn 'autofilled' (pseudo
      // :-webkit-autofill/:autofill/màu nền khớp nhưng .value rỗng) là AUTOFILL MA -
      // chữ chỉ là lớp vẽ của browser, dữ liệu chưa vào DOM/state. Bằng chứng 27/09
      // (2 ảnh + xác nhận user): đứng yên tool tự bấm vào state ma -> site vẫn báo lỗi
      // cả 2 ô; BẤM NGAY trên badge (cú TAP THẬT) vẫn ăn -> CHÍNH cú tap làm browser
      // đẩy dữ liệu vào ô thật, click từ timer không bao giờ commit được. Nên nhãn
      // 'autofilled' KHÔNG còn được coi là dữ liệu cho mọi điều kiện bấm của timer.
      const valReal = (el) => {
        const v = val(el);
        return v === 'autofilled' ? '' : v;
      };
      // v1.9.13: CHỈ tính .field.error ĐANG HIỆN - node lỗi CŨ bị ẩn còn sót trong DOM
      // (site dùng v-show giữ node) khiến scheduleClick/poll nghỉ 45s VĨNH VIỄN = "tự
      // động không chạy, BẤM NGAY vẫn chạy" (BẤM NGAY đi đường khác, không check lỗi).
      const errVis = () => Array.prototype.find.call(document.querySelectorAll('.field.error'), vis) || null;

      // v1.9.6: chuẩn hoá text - bỏ dấu + thường + gọn khoảng trắng ("Đăng Nhập Ngay" -> "dang nhap ngay")
      const deacc = (s) => String(s || '').replace(/\u00a0/g, ' ').toLowerCase().replace(/đ/g, 'd')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
      // dạng con "đăng nhập ngay"/"login now" - khớp cả khi nút có chữ phụ quanh
      const QUICK_SUB_RE = /dang nhap ngay|login now|sign in now/;
      // khớp NGUYÊN chuỗi: đăng nhập / đồng ý / cho phép / chấp nhận / ủy quyền ... (đã bỏ dấu)
      const QUICK_EQ_RE = /^(dang nhap( ngay| bay gio)?|login( now)?|sign in|continue|tiep tuc|dong y|cho phep|chap nhan|authorize|uy quyen|xac nhan|confirm|agre[ey])$/;
      function quickLike(elm) {
        let t = '';
        try { t = deacc(elm.innerText || elm.textContent || ''); } catch (e) {}
        if (!t && elm.getAttribute) t = deacc(elm.getAttribute('aria-label') || elm.getAttribute('title') || '');
        if (!t || t.length > 40) return false;
        return QUICK_SUB_RE.test(t) || QUICK_EQ_RE.test(t);
      }
      // v1.9.6: quét cả iframe CÙNG NGUỒN (form đăng nhập có lúc bị nhúng vào iframe,
      // @noframes khiến khung chính không thấy gì)
      function eachDoc(cb) {
        cb(document);
        const fr = document.querySelectorAll('iframe');
        for (let i = 0; i < fr.length; i++) {
          try { const d = fr[i].contentDocument; if (d && d.body) cb(d); } catch (e) {}
        }
      }

      // Tìm bộ (tài khoản + mật khẩu + nút đăng nhập) đã điền đủ
      function findLogin() {
        let hit = null;
        eachDoc((doc) => {
          if (hit) return;
          const pw = Array.prototype.find.call(doc.querySelectorAll('input[type="password"]'), vis);
          if (!pw || !valReal(pw)) return; // v1.9.19: 'autofilled' ma không tính
          const acc = Array.prototype.find.call(doc.querySelectorAll('input'), (el) =>
            el !== pw && vis(el) && !/^(hidden|checkbox|radio|button|submit|file|range)$/i.test(el.type || 'text') && valReal(el));
          if (!acc) return;
          let btn = Array.prototype.find.call(doc.querySelectorAll('button'), (b) =>
            vis(b) && !b.disabled && (b.getAttribute('type') || '').toLowerCase() === 'submit' &&
            /(^|\s)primary(\s|$)/.test(b.className || ''));
          if (!btn) {
            btn = Array.prototype.find.call(doc.querySelectorAll('button'), (b) =>
              vis(b) && !b.disabled && (b.getAttribute('type') || '').toLowerCase() === 'submit');
          }
          if (!btn) {
            btn = Array.prototype.find.call(doc.querySelectorAll('button, a, [role="button"]'), (b) =>
              vis(b) && /dang nhap|log\s?in|sign\s?in/i.test(deacc(b.innerText || '')));
          }
          hit = { acc: acc, pw: pw, btn: btn };
        });
        return hit;
      }

      // NHÁNH "ĐĂNG NHẬP NGAY" (SSO còn phiên) + BƯỚC ĐỒNG Ý/ỦY QUYỀN (v1.9.6/v1.9.7):
      // v1.9.7 FIX GỐC oauth skht: bản cũ thoát ngay khi DOM có BẤT KỂ ô mật khẩu
      // (querySelector - kể cả ô BỊ ẨN/VÔ HIỆU còn sót trong DOM) nên trạng thái SSO
      // "Đăng Nhập Ngay" của skht bị chặn vĩnh viễn (ic26 trúng do DOM khác lúc đó).
      // Chuẩn theo bundle: form TK/MK "thật" chỉ tính khi ô mật khẩu ĐANG HIỆN + BẬT
      // (vis()) - ô ẩn/disabled coi như không có -> quét nút bình thường.
      function findQuick() {
        let pwOn = false;
        eachDoc((doc) => {
          if (pwOn) return;
          const pw = Array.prototype.find.call(doc.querySelectorAll('input[type="password"]'), vis);
          if (pw) pwOn = true;
        });
        if (pwOn) return null; // form TK/MK đang HIỆN THẬT -> findLogin (autofill) xử lý
        let hit = null;
        eachDoc((doc) => {
          if (hit) return;
          let els = [];
          try {
            els = doc.querySelectorAll('a, button, [role="button"], input[type="submit"], input[type="button"], [class*="btn" i], [class*="button" i], [class*="login" i], [class*="sso" i]');
          } catch (e) { return; }
          for (const b of els) {
            if (!vis(b) || isDisabled(b)) continue;
            if (quickLike(b)) { hit = b; return; }
          }
        });
        return hit;
      }

      // v-model của Vue dùng lazy + trim -> phải bắn cả input lẫn change.
      // v1.9.11 CHỐNG XOÁ OAN: nếu site/framework nghe event xong GHI ĐÈ ô nhập thành
      // rỗng (đọc được rỗng khi trình duyệt chặn JS đọc .value) -> hoàn nguyên giá trị
      // cũ NGAY (KHÔNG bắn lại event - tránh framework xoá lần nữa; ô chặn-đọc thì
      // doLogin đã skip sync từ đầu nên nhánh này chỉ là lưới an toàn).
      function sync(el) {
        const v0 = (typeof el.value === 'string') ? el.value : '';
        ['input', 'change'].forEach((t) => { try { el.dispatchEvent(new Event(t, { bubbles: true })); } catch (e) {} });
        const v1 = (typeof el.value === 'string') ? el.value : '';
        if (v0 && !v1) { try { el.value = v0; } catch (e) {} }
      }

      /* ---- BADGE TRẠNG THÁI (v1.9.8) - LUÔN HIỆN, HẾT IM LẶNG: ghi rõ tool đang ở
       *   trạng thái nào (chờ render / form trống + đã focus / chờ MK / đếm ngược bấm /
       *   đã bấm / lỗi / đã Hủy). Nút Hủy: tắt đúng app này, TỰ BẬT LẠI sau 5 phút. ---- */
      let badge = null, badgeTxt = null, badgeBtn = null, badgeBtn2 = null;
      function badgeShow() {
        if (badge && badge.isConnected) return;
        if (!document.body && !document.documentElement) return;
        badge = document.createElement('div');
        badge.className = 'fco-al-badge'; // v1.9.16: marker cho gesture handler bỏ qua (tap vào badge = handler của badge tự xử)
        badge.style.cssText = 'position:fixed;left:14px;bottom:14px;z-index:2147483647;display:flex;align-items:center;flex-wrap:wrap;gap:8px;' +
          'background:#1e2430;color:#fff;padding:8px 10px 8px 12px;border-radius:10px;box-shadow:0 6px 24px rgba(0,0,0,.4);' +
          'font:12px/1.45 Segoe UI,Roboto,Arial,sans-serif;max-width:78vw';
        const dot = document.createElement('span');
        dot.style.cssText = 'width:8px;height:8px;border-radius:50%;background:#00e676;flex:none;animation:fcoAlPulse 1.2s infinite';
        badgeTxt = document.createElement('span');
        badgeBtn = document.createElement('button');
        badgeBtn.textContent = stopped ? 'Bật lại' : 'Hủy';
        badgeBtn.style.cssText = 'background:#3a4356;color:#fff;border:0;border-radius:6px;padding:3px 10px;cursor:pointer;font-size:11px;flex:none';
        // v1.9.10: nút "BẤM NGAY" - Chủ động bấm đăng nhập ngay lập tức, KHÔNG phụ thuộc
        // việc tool đọc được giá trị ô nhập (trình duyệt chặn đọc .value vẫn bấm được vì
        // dữ liệu thật nằm trong ô, site tự xác thực). Đây là lối thoát tuyệt đối cho lỗi
        // "form ko trống vẫn bảo trống".
        badgeBtn2 = document.createElement('button');
        badgeBtn2.textContent = 'Bấm ngay';
        badgeBtn2.style.cssText = 'background:#1b5e20;color:#fff;border:0;border-radius:6px;padding:3px 10px;cursor:pointer;font-size:11px;flex:none';
        badgeBtn2.addEventListener('click', () => {
          stopped = false; cancelAt = 0; gaveUp = false; errPauseUntil = 0; pending = false; staleRetries = 0;
          clearCountdown();
          if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0; }
          try { sessionStorage.removeItem('fco_al_cancel'); } catch (e) {}
          if (badgeBtn) badgeBtn.textContent = 'Hủy';
          const f = findLogin();
          if (f) { doLogin(f, true); return; }        // form TK/MK -> bấm submit LUÔN
          const q = findQuick();
          if (q) {                                    // nút SSO/Đồng ý -> bấm LUÔN
            try {
              if (typeof PointerEvent === 'function') ['pointerdown', 'pointerup'].forEach((t) => q.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true })));
              try { ['mousedown', 'mouseup'].forEach((t) => q.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true }))); } catch (e0) {}
              q.click();
            } catch (e) {}
            watchdogAt = Date.now();
            badgeSet('FCO: ĐÃ BẤM NGAY nút "' + String(q.innerText || q.getAttribute('aria-label') || '').trim().slice(0, 24) + '" - chờ trang chuyển...', '#7dffb0');
            return;
          }
          // v1.9.18: fallback đi qua MỘT đường forceLogin() duy nhất (cùng đường với
          // tap-anywhere) - hết song song 2 implementation; doLogin(force) giữ chuỗi
          // retry + watchdog + errPause (tốt hơn đơn phát cũ: trang chưa render xong
          // thì Bấm ngay cũ bấm 1 lần rồi im).
          forceLogin();
        });
        badgeBtn.addEventListener('click', () => {
          if (badgeBtn.textContent === 'Hủy') {
            stopped = true; pending = false;
            clearCountdown();
            if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0; }
            try { sessionStorage.setItem('fco_al_cancel', JSON.stringify({ cid: AL_CID, at: Date.now() })); } catch (e) {}
            badgeSet('FCO: auto đăng nhập ĐÃ TẮT (bạn bấm Hủy) - tự bật lại sau 5 phút, hoặc bấm Bật lại.', '#ffd75e');
            badgeBtn.textContent = 'Bật lại';
          } else {
            stopped = false; cancelAt = 0; gaveUp = false;
            try { sessionStorage.removeItem('fco_al_cancel'); } catch (e) {}
            badgeSet('FCO: đã BẬT LẠI auto đăng nhập.', '#7dffb0');
            badgeBtn.textContent = 'Hủy';
          }
        });
        badge.appendChild(dot); badge.appendChild(badgeTxt); badge.appendChild(badgeBtn2); badge.appendChild(badgeBtn);
        if (CRED && CRED.multi && (Number(CRED.accTotal) || 1) > 1) {
          const skipAccBtn = document.createElement('button');
          skipAccBtn.textContent = 'Bỏ qua Acc';
          skipAccBtn.style.cssText = 'background:#7a4b00;color:#fff;border:0;border-radius:6px;padding:3px 10px;cursor:pointer;font-size:11px;flex:none';
          skipAccBtn.addEventListener('click', (ev) => {
            ev.stopPropagation();
            multiAccAdvanceOnAuthError('bỏ qua thủ công');
          });
          badge.appendChild(skipAccBtn);
        }
        (document.body || document.documentElement).appendChild(badge);
        if (!document.getElementById('fco-al-style')) {
          const st = document.createElement('style');
          st.id = 'fco-al-style';
          st.textContent = '@keyframes fcoAlPulse{0%,100%{opacity:1}50%{opacity:.3}}';
          (document.head || document.documentElement).appendChild(st);
        }
      }
      let badgeHoldUntil = 0; // v1.9.35: moc giu message trang thai - poll idle khong ghi de khi con han
      let badgeInviteTap = false; // v1.9.20: badge đang hiện message MỜI CHẠM ("CHẠM 1 CÁI...") - tap thân badge = bấm
      function badgeSet(msg, color, holdMs) {
        badgeShow();
        if (holdMs > 0) badgeHoldUntil = Date.now() + holdMs; // v1.9.35: giu message nay, idle khong de
        badgeInviteTap = /CHẠM 1 CÁI/.test(msg); // v1.9.20: chỉ nhận forceLogin từ tap-badge khi đang mời chạm (QA vòng 5 - tránh bấm oan khi user định bấm Hủy mà lệch tay)
        if (badgeTxt) { badgeTxt.textContent = msg; badgeTxt.style.color = color || '#fff'; }
      }
      // Lập lịch bấm MỘT lần sau sec giây (badge đếm ngược; bạn đang gõ thì hoãn; site
      // báo lỗi thì bỏ; Hủy thì dừng). fire() nhận việc bấm + tự quản pending sau đó.
      function scheduleClick(sec, why, fire) {
        clearCountdown();
        let left = sec;
        pending = true;
        const tick = () => {
          if (stopped) { clearCountdown(); pending = false; return; }
          if (errVis() && !(findLogin() && staleRetries < 5)) { // v1.9.16: lỗi STALE (đã đọc được lại TK/MK) không dừng countdown
            clearCountdown(); pending = false;
            errPauseUntil = Date.now() + 45000;
            badgeSet('FCO: site báo lỗi đăng nhập - tạm dừng 45s đợi bạn kiểm tra TK/MK (chạm ô nhập hoặc gõ tay = bấm lại ngay).', '#ff8f8f');
            return;
          }
          if (Date.now() - lastKey < QUIET_MS || Date.now() - lastPointer < 1200) { badgeSet(why + ' - hoãn (bạn đang gõ/chạm)...', '#ffd75e'); return; }
          if (left <= 0) {
            clearCountdown();
            badgeSet('FCO: đang bấm nút đăng nhập...', '#7dffb0');
            fire();
            return;
          }
          badgeSet(why + ' - tự bấm sau ' + left + 's (Hủy để dừng)...', '#7dffb0');
          left--;
        };
        tick();
        cdTimer = setInterval(tick, 1000);
      }
      // v1.0.2: Lập lịch bấm nhanh (450ms) khi chuỗi AUTO / Multi-Acc đang chạy (vẫn tôn trọng Hủy, gõ tay và báo lỗi)
      function scheduleFastClick(delayMs, why, fire) {
        clearCountdown();
        pending = true;
        const waitMs = Math.max(250, Number(delayMs) || 450);
        badgeSet(why + ' - tự bấm nhanh (' + (waitMs / 1000).toFixed(1) + 's)...', '#7dffb0', 4000);
        const runFast = () => {
          fastTimer = null;
          if (stopped) { pending = false; return; }
          if (errVis() && !(findLogin() && staleRetries < 5)) {
            pending = false;
            errPauseUntil = Date.now() + 45000;
            badgeSet('FCO: site báo lỗi đăng nhập - tạm dừng 45s đợi bạn kiểm tra TK/MK.', '#ff8f8f');
            return;
          }
          if (Date.now() - lastKey < QUIET_MS || Date.now() - lastPointer < 1200) {
            badgeSet(why + ' - hoãn (bạn đang gõ/chạm)...', '#ffd75e');
            fastTimer = setTimeout(runFast, 500);
            return;
          }
          badgeSet('FCO: đang bấm nút đăng nhập...', '#7dffb0');
          fire();
        };
        fastTimer = setTimeout(runFast, waitMs);
      }

      // Bấm submit form TK/MK: sync v-model (Vue lazy+trim nghe input+change) rồi bấm nút.
      // 6s sau chưa rời trang -> lập lịch bấm lại (tối đa 8 lần); site báo lỗi -> nghỉ 45s.
      // v1.9.10: force=true = bấm từ nút "BẤM NGAY" trên badge - KHÔNG chê giá trị trống
      // (trình duyệt chặn đọc .value thì tool vẫn bấm, site tự xác thực dữ liệu thật).
      // v1.9.12: AUTO poll cũng vào đây với ô autofill chặn-đọc (bỏ lệnh cấm của v1.9.11)
      // - auto đi ĐÚNG đường đi như BẤM NGAY nên hành vi giống hệt cái đã chạy tốt.
      // v1.9.13: MK 'autofilled' + TK đọc rỗng = coi như ĐỦ dữ liệu (trình duyệt đổ autofill
      // LUÔN ĐÔI ô) -> bấm như force; sync chỉ chạy trên ô JS ĐỌC ĐƯỢC giá trị thật.
      // v1.9.11 FIX GỐC "TỰ XOÁ TÊN TÀI KHOẢN khi đến giờ đăng nhập": ô mà trình duyệt
      // CHẶN ĐỌC giá trị (val()='autofilled' - chữ hiện trên màn nhưng JS đọc .value
      // = rỗng) thì TUYỆT ĐỐI KHÔNG sync: Vue nghe event sẽ đọc e.target.value = RỖNG
      // rồi ghi đè state + vẽ lại ô nhập = TÊN TK BỊ XOÁ ngay lúc đếm ngược xong, bấm
      // submit với model rỗng -> site báo lỗi -> vòng lặp xoá - báo trống - autofill lại.
      // Chỉ sync ô mà JS ĐỌC ĐƯỢC giá trị THẬT (đọc được thì Vue đọc cũng được -> không xoá).
      function doLogin(f, force) {
        tries++;
        // v1.9.13: MK 'autofilled' mà TK đọc rỗng -> trình duyệt autofill LUÔN ĐÔI ô
        // (đổ MK là đã đổ TK kèm theo - bằng chứng: BẤM NGAY bấm là đăng nhập được)
        // -> coi TK như autofill: KHÔNG sync (Vue đọc e.target.value rỗng sẽ XOÁ ô)
        // + cho qua cổng thiếu-dữ liệu bên dưới. FIX A v1.9.11 giữ nguyên tinh thần.
        const pwAf = (val(f.pw) === 'autofilled');
        const accAf = (val(f.acc) === 'autofilled') || (pwAf && !val(f.acc));
        // v1.9.16 FIX GỐC "auto luôn lỗi, BẤM NGAY luôn ăn": sync CHỈ trên ô JS ĐỌC ĐƯỢC
        // CHỮ THẬT (val() trả chuỗi có nội dung). Ô chặn-đọc (val()='' - chữ chỉ là layer
        // vẽ của browser) bắn event thì Vue đọc e.target.value = RỖNG -> ghi đè state ->
        // site báo lỗi cả 2 ô (đúng symptom ảnh 27/09). BẤM NGAY ăn vì đường cũ không sync.
        if (!accAf && val(f.acc)) sync(f.acc);
        if (!pwAf && val(f.pw)) sync(f.pw);
        const accOk = !!val(f.acc) || accAf;
        const pwOk = !!val(f.pw) || pwAf;
        if (!force && (!accOk || !pwOk)) { pending = false; return; } // thiếu dữ liệu -> poll chờ đủ
        try {
          if (f.btn) {
            if (typeof PointerEvent === 'function') {
              ['pointerdown', 'pointerup'].forEach((t) => f.btn.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true })));
            }
            f.btn.click();
          } else {
            // v1.9.14 WATCH-ONLY: không tìm được nút -> TÌM LẠI nút submit gần ô MK rồi bấm;
            // vẫn không có -> form.requestSubmit(). BỎ fallback bắn phím Enter vào ô input
            // của bản cũ (bắn phím vào ô nhập cũng là "chạm" vào form - user yêu cầu
            // "chỉ cần nhìn và ấn vào đăng nhập, còn lại đừng đụng chạm vào gì").
            const pwEl = f.pw || f.acc;
            const frm = (pwEl && pwEl.closest && pwEl.closest('form')) || document;
            const sb = Array.prototype.find.call(frm.querySelectorAll('button, [role="button"], a'), (b) =>
              vis(b) && !isDisabled(b) &&
              ((b.getAttribute('type') || '').toLowerCase() === 'submit' || /dang nhap|log\s?in|sign\s?in/i.test(deacc(b.innerText || '')))) || null;
            if (sb) {
              if (typeof PointerEvent === 'function') {
                ['pointerdown', 'pointerup'].forEach((t) => sb.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true })));
              }
              sb.click();
            } else if (frm && typeof frm.requestSubmit === 'function') {
              try { frm.requestSubmit(); } catch (e2) {}
            }
          }
        } catch (e) {}
        try { console.info('[FCO AL] da bam nut dang nhap (lan ' + tries + ')'); } catch (e) {}
        watchdogAt = Date.now(); // mốc chống treo: tính từ lần click gần nhất
        badgeSet('FCO: ĐÃ bấm "Đăng Nhập Ngay" (lần ' + tries + '/8) - chờ trang chuyển... (chạm ô nhập hoặc gõ tay = bấm lại ngay)', '#7dffb0');
        retryTimer = setTimeout(() => {
          if (stopped) { pending = false; return; }
          const nf = findLogin();
          // v1.9.14: rời trang THẬT SỰ (không còn ô MK đang hiện) = đăng nhập xong.
          // Ô MK VẪN HIỆN nhưng findLogin=null = giá trị chỉ là chặn-đọc (chưa đăng nhập
          // được) -> KHÔNG reset tries như bản cũ (reset -> bấm lặp vô hạn); để chuỗi bấm
          // chạy hết 8 lần -> gaveUp nhường bạn, chống lặp khi bấm không ăn.
          const pwStill = Array.prototype.find.call(document.querySelectorAll('input[type="password"]'), vis);
          if (!nf && !pwStill) { pending = false; tries = 0; staleRetries = 0; gaveUpCycles = 0; return; } // form biến mất thật -> xong
          if (errVis()) {             // sai TK/MK -> nghỉ 45s (poll sẽ mở lại sớm nếu đọc được TK/MK - v1.9.16)
            pending = false; errPauseUntil = Date.now() + 45000;
            badgeSet('FCO: đăng nhập bị lỗi - kiểm tra lại TK/MK (tự thử lại sau 45s, chạm màn hình 1 lần = bấm lại ngay).', '#ff8f8f');
            return;
          }
          if (tries < 8) {
            scheduleClick(1, 'FCO: chưa chuyển trang - bấm lại', () => { const f2 = findLogin(); if (f2 && !stopped) doLogin(f2); else pending = false; });
          } else {
            pending = false; gaveUp = true;
            badgeSet('FCO: bấm 8 lần chưa chuyển được trang - bạn đăng nhập tay giúp (F5 để tool chạy lại).', '#ff8f8f');
          }
        }, RETRY_MS);
      }

      // v1.9.3/v1.9.6/v1.9.7: bấm nút "Đăng Nhập Ngay"/Đồng ý của SSO (không cần điền gì).
      // v1.9.7: TÌM LẠI nút ngay trước khi bấm (Vue có thể vẽ lại node -> bấm node
      // cũ = vô hiệu); sau 6s chưa rời trang thì bấm lại - tối đa 8 lần/chu kỳ;
      // hết chu kỳ NHƯỜNG poll chạy tiếp để bắt bước kế tiếp (trang ĐỒNG Ý/ủy quyền).
      function doQuick() {
        if (stopped) { pending = false; return; }
        const q = findQuick();
        if (!q) { pending = false; return; }   // nút biến mất = đang chuyển trang -> nhường poll
        // v1.9.8 an toàn: ô mật khẩu đang HIỆN = đây là form TK/MK thật (nhãn nút là
        // "Đăng Nhập Ngay" của form submit) - KHÔNG bấm mù khi form trống, nhường nhánh form
        if (Array.prototype.find.call(document.querySelectorAll('input[type="password"]'), vis)) { pending = false; return; }
        qTries++;
        try {
          if (typeof PointerEvent === 'function') {
            ['pointerdown', 'pointerup'].forEach((t) => q.dispatchEvent(new PointerEvent(t, { bubbles: true, cancelable: true })));
          }
          try { ['mousedown', 'mouseup'].forEach((t) => q.dispatchEvent(new MouseEvent(t, { bubbles: true, cancelable: true }))); } catch (e0) {}
          q.click();                           // .click() thật -> kích hoạt submit form chuẩn (form @submit.prevent của Vue)
        } catch (e) {}
        try { console.info('[FCO AL] da bam nut: ' + String(q.innerText || q.getAttribute('aria-label') || q.className || '').slice(0, 60)); } catch (e) {}
        watchdogAt = Date.now(); // mốc chống treo: tính từ lần click gần nhất
        badgeSet('FCO: ĐÃ bấm nút (' + qTries + '/' + QMAX + ') - chờ trang chuyển...', '#7dffb0');
        setTimeout(() => {
          if (stopped) { pending = false; return; }
          if (qTries < QMAX) doQuick();        // timer còn chạy = VẪN ở trang này -> thử lại
          else { pending = false; qTries = 0; } // hết chu kỳ -> poll tự tìm mục tiêu kế tiếp
        }, RETRY_MS);
      }

      const t0 = Date.now();
      const poll = setInterval(() => {
        badgeShow();
        if (!CRED || !CRED.a || !CRED.p) {
          const freshCred = loadActiveCred();
          if (freshCred && freshCred.a && freshCred.p) {
            CRED = freshCred;
            credFills = 0; credErrCount = 0; credBlocked = false; evPrev = false;
          }
        }
        // v1.9.21: đếm lần site báo lỗi KHI cred đã tự điền -> MK sai/đổi: NGỪNG gán
        // (chặn vòng lặp tự điền-sai vô hạn dễ kích captcha/khoá TK)
        const evN = !!errVis();
        let capActive = false;
        try { capActive = !!document.querySelector('iframe[src*="captcha"], iframe[src*="challenge"]'); } catch (eCap0) {}
        if (evN && !evPrev && credFills > 0 && !capActive) {
          credErrCount++;
          if (credErrCount >= 2 && !credBlocked) {
            credBlocked = true;
            if (!multiAccAdvanceOnAuthError('sai TK/MK')) {
              badgeSet('FCO ' + multiAccTag() + 'site báo lỗi sau khi TỰ ĐIỀN - kiểm tra lại TK/MK trong mục Nhiều tài khoản (Multi-Acc) ở panel tool.', '#ff8f8f');
            }
          }
        }
        evPrev = evN;
        if (Date.now() - t0 > MAX_POLL) {
          clearInterval(poll);
          badgeSet('FCO: hết 10 phút chờ - auto đăng nhập dừng. F5 để chạy lại.', '#ff8f8f');
          return;
        }
        if (stopped) {
          // đang bị Hủy (tự hết hạn) - đợi hết hạn hoặc bấm Bật lại trên badge
          if (cancelAt && Date.now() - cancelAt >= CANCEL_TTL) {
            stopped = false; cancelAt = 0;
            try { sessionStorage.removeItem('fco_al_cancel'); } catch (e) {}
            if (badgeBtn) badgeBtn.textContent = 'Hủy';
            badgeSet('FCO: hết thời hạn Hủy - auto đăng nhập BẬT LẠI.', '#7dffb0');
          } else if (cancelAt) {
            badgeSet('FCO: auto đăng nhập đang TẮT (bạn bấm Hủy) - tự bật lại sau ' + Math.ceil((CANCEL_TTL - (Date.now() - cancelAt)) / 1000) + 's hoặc bấm Bật lại.', '#ffd75e');
          }
          return;
        }
        // v1.9.14: TỰ HỒI PHỤC sau gaveUp - vừa đọc lại được ĐỦ TK & MK (bạn vừa gõ/dán,
        // hoặc trình duyệt vừa chịu nhả giá trị) -> tiếp tục tự bấm, KHÔNG cần F5.
        if (gaveUp && findLogin()) {
          gaveUpCycles = (gaveUpCycles || 0) + 1;
          if (gaveUpCycles >= 3) { // v1.9.30 MINOR-4: trần 3 chu kỳ - hết trần nhường hẳn (chạm/F5), chống lặp 8 bấm->hồi phục vô hạn kích captcha
            badgeSet('FCO: tool đã thử 3 chu kỳ bấm/hồi phục - dừng hẳn để tránh kích captcha. Chạm 1 cái là bấm, hoặc F5.', '#ff8f8f');
            return;
          }
          gaveUp = false; tries = 0;
          badgeSet('FCO: đã đọc được TK & MK - tự bấm đăng nhập tiếp (chu kỳ ' + gaveUpCycles + '/3)...', '#7dffb0');
        }
        if (gaveUp) { badgeSet('FCO: tool tạm nhường - gõ/dán lại TK & MK (tự chạy lại khi đọc được), HOẶC CHẠM 1 CÁI vào vùng trống là bấm ngay, hoặc F5.', '#ff8f8f'); return; }
        // v1.9.8 tự hồi phục: nếu pending kẹt true mà không có đếm ngược nào chạy
        // (callback bị mất do bfcache/throttle) -> nhường người dùng, KHÔNG treo badge vĩnh viễn
        if (pending && !cdTimer && !fastTimer) {
          if (!watchdogAt) watchdogAt = Date.now();
          if (Date.now() - watchdogAt > 25000) {
            pending = false; gaveUp = true; watchdogAt = 0;
            badgeSet('FCO: chuỗi bấm bị gián đoạn - bạn đăng nhập tay giúp (F5 để tool chạy lại).', '#ff8f8f');
            return;
          }
        } else watchdogAt = 0;
        if (pending) return;                    // đang đếm ngược/chuỗi bấm -> không đè
        // v1.9.16 FIX GỐC "auto lỗi, BẤM NGAY ăn" - LỖI STALE: site còn hiện .field.error
        // của lần bấm TRƯỚC khi autofill commit, nhưng giờ tool đã ĐỌC LẠI ĐƯỢC cả TK & MK
        // (bằng chứng data đã thật vào DOM) -> không ngủ chết 45s nữa: mở lại phiên bấm
        // (tối đa 5 lần - chặn vòng lặp khi MK sai thật; hết trần mới nhường 45s).
        if (Date.now() < errPauseUntil && findLogin() && staleRetries < 5 && Date.now() - watchdogAt > 4000) {
          errPauseUntil = 0; staleRetries++;
          badgeSet('FCO: đã đọc lại được TK & MK sau lỗi - tự bấm thử lại (lần ' + staleRetries + '/5)...', '#7dffb0');
        }
        if (Date.now() < errPauseUntil) {
          badgeSet('FCO: lỗi đăng nhập - tạm dừng ' + Math.ceil((errPauseUntil - Date.now()) / 1000) + 's đợi bạn sửa TK/MK (chạm ô nhập hoặc gõ tay = bấm lại ngay).', '#ff8f8f');
          return;
        }
        // v1.9.16: lỗi stale (đã đọc được lại TK/MK, còn trong trần 5 lần) KHÔNG re-arm 45s ở đây -
        // nếu re-arm thì stale-resume phía trên bị trung hòa (cháy 5 lượt trong 2s mà không click - QA bắt)
        if (errVis() && !(findLogin() && staleRetries < 5)) {
          errPauseUntil = Date.now() + 45000;
          badgeSet('FCO: site báo lỗi đăng nhập - tạm dừng 45s đợi bạn sửa TK/MK (chạm ô nhập hoặc gõ tay = bấm lại ngay).', '#ff8f8f');
          return;
        }
        if (Date.now() - lastKey < 1200 || Date.now() - lastPointer < 1200) return;  // v1.9.16: đang gõ HOẶC vừa chạm -> nhường

        // (1) NHÁNH nút độc lập (CHỈ khi KHÔNG có ô mật khẩu hiện - tránh bấm mù form trống):
        //     "Đăng Nhập Ngay"/Đồng ý/ủy quyền/tiếp tục... cho mọi trạng thái khác của site
        const pwVis = Array.prototype.find.call(document.querySelectorAll('input[type="password"]'), vis);
        // v1.9.21: NHẬP TỰ ĐỘNG 2.0 - form hiện ổn định 2 tick (~800ms) là tự điền cred
        // v1.9.25 FIX TDZ: khối này phải đứng SAU khai báo pwVis (v1.9.24 đứng trước ->
        // ReferenceError mỗi tick -> credFill + nhánh (1)/(2) + badge toàn dead code)
        pwVisTicks = pwVis ? (pwVisTicks + 1) : 0;
        const pwNeedTicks = (CRED && CRED.a && CRED.p) ? 1 : 2;
        if (pwVisTicks >= pwNeedTicks && !pending && !cdTimer && !fastTimer) credFill();
        if (!pwVis) {
          const q = findQuick();
          if (q) {
            const qLabel = 'FCO: thấy nút "' + String(q.innerText || q.getAttribute('aria-label') || '').trim().slice(0, 24) + '"';
            if (isOrchRunning()) scheduleFastClick(450, qLabel, doQuick);
            else scheduleClick(2, qLabel, doQuick);
            return;
          }
        }

        // (2) NHÁNH FORM TK/MK - trạng thái CHÍNH của /universal/oauth (đã kiểm chứng DOM
        //     thật + bundle LoginView/router): đủ TK & MK -> tự bấm submit.
        const f = findLogin();
        if (f) {
          // v1.0 Multi-Acc: nếu ô TK hiện đang là acc CŨ (khác CRED.a) -> KHÔNG bấm nhầm acc cũ, đợi credFill ghi đè đúng acc mới!
          const curAccVal = valReal(f.acc);
          if (CRED && CRED.multi && CRED.a && CRED.p && !credBlocked && curAccVal && curAccVal !== CRED.a) {
            credFill();
            return;
          }
          tries = 0;
          const af = (val(f.acc) === 'autofilled' || val(f.pw) === 'autofilled');
          const fWhy = 'FCO ' + multiAccTag() + 'form đã có tài khoản & mật khẩu' + (af ? ' (autofill)' : '');
          const fRun = () => { const f2 = findLogin(); if (f2 && !stopped) doLogin(f2); else pending = false; };
          if (isOrchRunning()) scheduleFastClick(450, fWhy, fRun);
          else scheduleClick(CRED && CRED.multi ? 1 : 2, fWhy, fRun);
          return;
        }

        // v1.9.8: Captcha/anti-bot (Datadome...) chen ngang -> báo rõ, không im lặng
        let capFr = null;
        try { capFr = document.querySelector('iframe[src*="captcha"], iframe[src*="challenge"]'); } catch (e) {}
        if (capFr) { badgeSet('FCO: site đang hiện CAPTCHA - bạn giải captcha giúp, tool tự tiếp tục ngay sau đó.', '#ffd75e'); return; }

        // v1.9.35: GIU message trang thai (dang giu thi idle khong de) + kem chan doan
        // ngan [cred co/khong, so lan dien/3] de screenshot sau noi het benh.
        if (Date.now() >= badgeHoldUntil) {
        const diag35 = ' [cred ' + (CRED && CRED.a ? 'co' : 'khong') + ' ' + credFills + '/3' + (credBlocked ? ' chan' : '') + (typeof credExcCount === 'number' && credExcCount ? ' loi' + credExcCount : '') + ']';
        const idleMsg = (!CRED || !CRED.a || !CRED.p)
          ? 'FCO: Chưa có TK/MK trong Multi-Acc — hãy nhập tài khoản trong ngăn "Nhiều tài khoản (Multi-Acc)" trên panel tool ở trang sự kiện (hoặc đăng nhập tay).' + diag35
          : (pwVis
            ? 'FCO ' + multiAccTag() + 'form TK/MK đã hiện - đang chờ tự điền/đăng nhập (hoặc bấm "Bấm ngay").' + diag35
            : 'FCO ' + multiAccTag() + 'đang chờ trang đăng nhập hiển thị (quét 200ms/lần)...' + diag35);
        badgeSet(idleMsg, !CRED || !CRED.a || !CRED.p ? '#ff8f8f' : '#ffd75e');
        }
      }, POLL_MS);
      // v1.9.18: MỘT đường bấm duy nhất cho cả nút "Bấm ngay" lẫn tap-anywhere.
      // Trình duyệt này val() KHÔNG BAO GIỜ đọc được (kể cả sau khi user điền - xác nhận
      // 27/09) nên KHÔNG gate theo dữ liệu: reset phiên + findLogin() đủ thì dùng, thiếu
      // thì dựng {TK, MK, nút submit quanh ô MK} rồi doLogin(force) - cùng cơ học bấm
      // pointer events + click đã chứng minh LUÔN ĂN trên nút Bấm ngay.
      function forceLogin() {
        errPauseUntil = 0; gaveUp = false; tries = 0; staleRetries = 0; pending = true;
        clearCountdown();
        if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0; }
        if (gestTimer) { clearTimeout(gestTimer); gestTimer = 0; }
        const pwNow = Array.prototype.find.call(document.querySelectorAll('input[type="password"]'), vis);
        const f = findLogin() || (pwNow && {
          acc: accField(pwNow),
          pw: pwNow,
          btn: (function () {
            const frm = loginForm(pwNow) || document;
            return Array.prototype.find.call(frm.querySelectorAll('button, [role="button"], a'), (b) =>
              vis(b) && !isDisabled(b) &&
              ((b.getAttribute('type') || '').toLowerCase() === 'submit' || /dang nhap|log\s?in|sign\s?in/i.test(deacc(b.innerText || '')))) || null;
          })()
        }) || null;
        if (f) {
          doLogin(f, true);
        } else {
          pending = false;
          badgeSet('FCO: chưa thấy form/nút đăng nhập nào trên trang (đợi render...).', '#ffd75e');
        }
      }

      // v1.9.17: helper cho trigger - form thật chứa ô MK + ô tài khoản CÙNG form
      const loginForm = (pw) => (pw && pw.closest && pw.closest('form')) || null;
      const accField = (pw) => {
        const frm = loginForm(pw);
        const scope = frm || document;
        const cands = Array.prototype.filter.call(scope.querySelectorAll('input, textarea'), (el) =>
          el !== pw && vis(el) && !/^(hidden|checkbox|radio|button|submit|file|range|color)$/i.test(el.type || 'text'));
        return cands.find((el) => val(el)) || cands[0] || null;
      };
      // v1.9.21: gán cred vào ô site + bắn input/change -> Vue nhận GIÁ TRỊ THẬT
      // (script-gán không thuộc lớp autofill bị chặn đọc - advisor vòng 6). Sau gán,
      // findLogin() truthy -> nhánh (2) tự scheduleClick(3) -> doLogin sync lại (vô hại).
      function credFill() {
        if (!CRED || !CRED.a || !CRED.p) {
          CRED = loadActiveCred();
        }
        if (credBlocked || credFills >= 3 || !CRED || !CRED.a || !CRED.p) return;
        if (stopped || Date.now() < errPauseUntil) return;
        const pw = Array.prototype.find.call(document.querySelectorAll('input[type="password"]'), vis);
        if (!pw) return;
        const acc = accField(pw);
        if (!acc) return;
        // v1.0 Multi-Acc: chỉ bỏ qua khi CẢ 2 ô đã khớp ĐÚNG tài khoản CRED mục tiêu
        // (nếu ô đang chứa acc cũ từ autofill trình duyệt thì PHẢI ghi đè bằng CRED mới!).
        if (valReal(acc) === CRED.a && valReal(pw) === CRED.p) return;
        if (!CRED || !CRED.a || !CRED.p) return; // khong co thong tin->[F3] badge bao bam LUU
        // v1.9.24: GÁN ĐÈ lên autofill "ma" (user yêu cầu zero-chạm: "có thông tin là nhập
        // luôn"). Giá trị script-gán KHÔNG thuộc lớp bị chặn đọc - Vue nhận THẬT; lớp vẽ
        // ma của browser có thể còn nhìn thấy nhưng site nhận cred thật. Có ghost mà user
        // vẫn tap thì tap chỉ commit autofill - bấm submit sau đó vẫn dùng state có cred.
        try {
          // v1.9.26 HARDENING: 3 cách ghi THEO THỨ TỰ, sau MỖI cách ĐỌC LẠI el.value —
          // cách nào cho giá trị khớp cred thì DÙNG, cả 3 fail mới kết luận bị chặn:
          //   (a) execCommand('insertText') trên ô focus — event isTrusted như gõ thật;
          //   (b) native setter của HTMLInputElement (vượt value-tracker của framework);
          //   (c) gán .value trực tiếp.
          // Console chỉ log ĐỘ DÀI giá trị + tên cách (KHÔNG BAO GIỜ ghi nội dung MK).
          fcoFilling = true;
          const nativeSet = (el, val) => {
            const proto = (String(el.tagName).toUpperCase() === 'TEXTAREA') ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
            const d = Object.getOwnPropertyDescriptor(proto, 'value');
            if (d && d.set) { d.set.call(el, val); return true; }
            el.value = val;
            return true;
          };
          const disp = (el) => ['input', 'change', 'keyup'].forEach((t) => { try { el.dispatchEvent(new Event(t, { bubbles: true })); } catch (eE) {} });
          const fillOne = (el, val, tag) => {
            const ways = [];
            let okE2 = false;
            // (a) execCommand — cần focus
            try {
              el.focus();
              document.execCommand('selectAll', false, null);
              const okE = document.execCommand('insertText', false, val);
              // v1.9.26: thành công nếu execCommand trả true (browser xác nhận đã chèn) HOẶC
              // đọc lại khớp — nếu Quetta chặn ĐỌC lệch world thì read-back nói dối, không
              // được dùng làm điều kiện phủ quyết (advisor vòng 11 — nguyên nhân #1)
              okE2 = (okE === true) || String(el.value) === val;
              ways.push('exec=' + (okE2 ? 'OK' : 'fail') + ' read=' + String(el.value).length);
            } catch (e1) { ways.push('exec=ERR'); }
            if (okE2 === true) { try { console.info('[FCO NV] fill ' + tag + ': ' + ways.join(' ')); } catch (eL1) {} disp(el); return true; } // v1.9.33 FIX A2: LUÔN bắn input/change trước khi return (okE2 có thể chỉ đúng do đọc-lại, execCommand chưa ghi state -> Vue rỗng)
            // (b) native setter + bắn input/change/keyup
            // v1.9.34 AUTH-ZERO: Quetta chan DOC lech world (site thay cred nhung tool doc
            // rong) nen read-back NOI DOI - ghi khong exception + da disp = coi nhu THANH CONG
            // (lac quan), chi log do dai doc duoc de chan doan, KHONG dung de phu quyet.
            try { nativeSet(el, val); disp(el); ways.push('native=OK read=' + String(el.value).length); } catch (e2) { ways.push('native=ERR'); }
            if (/native=OK/.test(ways.join(' '))) { try { console.info('[FCO NV] fill ' + tag + ': ' + ways.join(' ')); } catch (eL2) {} return true; }
            // (c) gán trực tiếp + bắn event
            try { el.value = val; disp(el); ways.push('assign=OK read=' + String(el.value).length); } catch (e3) { ways.push('assign=ERR'); }
            if (/assign=OK/.test(ways.join(' '))) { try { console.info('[FCO NV] fill ' + tag + ': ' + ways.join(' ')); } catch (eL4) {} return true; }
            try { console.info('[FCO NV] fill ' + tag + ': ' + ways.join(' ') + ' - MOI CACH BI CHAN'); } catch (eL5) {}
            return false;
          };
          let fcoFillCmdOk = false;
// v1.9.36: dien THEO TRUONG THIEU - bo qua o nao da co DUNG gia tri CRED (do DOM churn,
          // tranh de len chu user dang dung neu trung CRED); CRED la nguon that duy nhat.
          const needA = !(valReal(acc) === CRED.a);
          const needP = !(valReal(pw) === CRED.p);
          const okA = needA ? fillOne(acc, CRED.a, 'acc') : true;
          const okP = needP ? fillOne(pw, CRED.p, 'pw') : true;
          fcoFillCmdOk = okA && okP;
          if (fcoFillCmdOk) credExcCount = 0; // v1.9.35: dien duoc thi xoa dem loi thoang qua
          credFills++;
          setTimeout(() => { try { fcoFilling = false; } catch (eF) {} }, 1500); // v1.9.34 AUTH-ZERO: nha co TRE 1.5s (event change/blur lazy cua Vue fire tre, 300ms tu huy phien cua chinh minh)
          if (okA && okP) {
            const fastMode = isOrchRunning();
            const submitFilled = () => {
              if (stopped) { pending = false; return; }
              let a2 = (acc && acc.isConnected) ? acc : null;
              let p2 = (pw && pw.isConnected) ? pw : null;
              try { if (!p2) p2 = Array.prototype.find.call(document.querySelectorAll('input[type="password"]'), vis); } catch (eQ) {}
              try { if (p2 && !a2) a2 = accField(p2); } catch (eQ2) {}
              if (!p2) { pending = false; return; }
              const frm2 = loginForm(p2) || document;
              let btn2 = null;
              try {
                btn2 = Array.prototype.find.call(frm2.querySelectorAll('button, [role="button"], a'), (b) =>
                  vis(b) && !isDisabled(b) &&
                  ((b.getAttribute('type') || '').toLowerCase() === 'submit' || /dang nhap|log\s?in|sign\s?in/i.test(deacc(b.innerText || '')))) || null;
              } catch (eQ3) {}
              doLogin({ acc: a2, pw: p2, btn: btn2 }, true);
            };
            try {
              if (fastMode) {
                scheduleFastClick(450, 'FCO ' + multiAccTag() + 'ĐÃ TỰ ĐIỀN TK/MK', submitFilled);
              } else {
                const waitSec = (CRED && CRED.multi) ? 1 : 2;
                badgeSet('FCO ' + multiAccTag() + 'ĐÃ TỰ ĐIỀN TK/MK - tự bấm đăng nhập sau ' + waitSec + 's, KHÔNG cần chạm.', '#7dffb0', 6000);
                scheduleClick(waitSec, 'FCO ' + multiAccTag() + 'đã tự điền TK/MK', submitFilled);
              }
            } catch (eSC) {}
          } else {
            credBlocked = true; // cả 3 cách đều bị chặn -> retry vô ích, chuyển hẳn sang đường chạm
            badgeSet('FCO: trình duyệt chặn MỌI cách ghi giá trị vào ô - CHẠM 1 CÁI bất kỳ là bấm ngay (v1.9.20).', '#ffd75e', 8000);
          }
          setTimeout(() => {
            // Vue re-render có thể xoá trắng -> gán lại (trần chung 3 lần)
            try {
              if (!fcoFillCmdOk && !credBlocked && credFills < 3 && CRED && CRED.a && CRED.p && !valReal(acc) && !valReal(pw) && acc.isConnected && pw.isConnected) credFill();
              else if (!fcoFillCmdOk && credFills >= 3 && !valReal(acc) && !valReal(pw)) badgeSet('FCO: tool đã thử TỰ ĐIỀN 3 lần nhưng trình duyệt vẫn không nhận - CHẠM 1 CÁI vào vùng trống là bấm ngay (v1.9.20).', '#ffd75e');
            } catch (eCR2) {}
          }, 1000);
        } catch (eCF) {
          try { fcoFilling = false; } catch (eF2) {}
          credExcCount = (typeof credExcCount === 'number' ? credExcCount : 0) + 1;
          // v1.9.35: loi THOANG QUA (Vue ve lai node giua chung) thi retry o tick sau,
          // chi khoa vinh vien sau 2 loi LIEN TIEP - het chet lam sang kieu cu.
          if (credExcCount >= 2) {
            credBlocked = true;
            badgeSet('FCO: loi ghi o nhap x' + credExcCount + ' - dung duong cham 1 cai (v1.9.20).', '#ffd75e', 8000);
          }
        }
      }

      // ──────────────────────────────────────────────────────────────────────
      // ──────────────────────────────────────────────────────────────────────
      // ──────────────────────────────────────────────────────────────────────
      // ──────────────────────────────────────────────────────────────────────
      // ──────────────────────────────────────────────────────────────────────
      // v1.9.21: CHẠM LÀ BẤM ĐÚNG NGHĨA - tap THẬT của user = cú bấm ĐÚNG LÚC.
      //
      // BỐI CẢNH (từ v1.9.17): trình duyệt di động Quetta KHÔNG BAO GIỜ cho JS
      //   đọc .value của ô nhập (kể cả sau khi user đã điền xong) → mọi gate
      //   theo val()/findLogin() đều chết: findLogin() luôn trả null, tool
      //   chờ mãi "chưa đủ dữ liệu" trong khi site đã có chữ thật trên màn.
      //
      // ĐƯỜNG DUY NHẤT ĐÃ CHỨNG MINH ĂN: tap THẬT của user → bấm submit LẬP
      //   TỨC. Nút "Bấm ngay" trên badge làm đúng vậy và LUÔN thành công; click
      //   bắn từ timer (không có user gesture) luôn lỗi validate state rỗng.
      //   Lý do cơ học: tap thật khiến browser di mobile COMMIT autofill vào
      //   DOM/state ngay tại thời điểm đó — bấm ngay sau đó là bấm vào state
      //   ĐÃ CÓ chữ; bấm trễ/bấm mù là bấm vào state còn rỗng.
      //
      // v1.9.18 FIX: bỏ hoàn toàn gate findLogin() trước forceLogin().
      //   - User GÕ/CHỌN autofill (input/change isTrusted) → hẹn 1200ms im
      //     lặng (browser gõ TK trước MK sau) → forceLogin().
      //   - User CHẠM vùng trống trên trang form (click isTrusted, KHÔNG phải
      //     ô nhập/nút/link/label/div-nút) → forceLogin() LẬP TỨC.
      //   input/change + tap trống là BẰNG CHỨNG user đang thao tác form —
      //   không cần JS đọc được giá trị để tin rằng dữ liệu đã vào.
      //
      // v1.9.19 FIX: đứng yên để timer bấm → site VẪN lỗi validate (state
      //   rỗng); click từ timer KHÔNG BAO GIỜ commit được (bằng chứng 27/09);
      //   val() trả 'autofilled' (pseudo khớp, .value rỗng) = autofill MA,
      //   KHÔNG phải dữ liệu thật → không được dùng làm điều kiện bấm đường
      //   timer → quiet-check giờ chỉ bấm khi findLogin() thấy dữ liệu THẬT.
      //
      // v1.9.20 FIX: guard badge cũ im lặng hoàn toàn là NGHIÊM TRỌNG — badge
      //   rộng ~78vw góc đáy trái mang message mời "CHẠM 1 CÁI", user đọc xong
      //   chạm ngay chính THÂN badge thì bị nuốt im lặng hoàn toàn. Thân
      //   badge giờ trở thành NÚT BẤM KHỔNG LỒ (trừ 2 nút của badge: "Bấm
      //   ngay" tự chạy forceLogin, Hủy/Bật lại phải để handler của nó xử
      //   lý). Ô NHẬP cũng bấm hộ khi findLogin() thấy dữ liệu THẬT (user
      //   vừa gõ tay); autofill ma thì KHÔNG bấm (user có thể chỉ muốn sửa)
      //   mà badge nhắc chạm vùng trống.
      //
      // v1.9.20 theo QA vòng 5 (5 chỉnh chống regression):
      //   1) Badge có GATE badgeInviteTap — chỉ nhận forceLogin khi badge
      //      đang MỜI chạm (message "CHẠM 1 CÁI..."); tránh user định bấm
      //      Hủy mà lệch tay chạm chữ badge → forceLogin NGƯỢC ý.
      //      (badgeInviteTap do người tích hợp khai báo + badgeSet tự set
      //      theo nội dung message — KHÔNG khai báo trong snippet này.)
      //   2) Guard ô nhập BỎ badge nhắc, chỉ console.info — badge chỉ có 1
      //      ô text, nhắc sẽ ĐÈ message "ĐÃ bấm lần x/8"/đếm ngược đang
      //      hiển thị.
      //   3) Guard tương tác tách 2 LỚP + thêm svg,i: (6a) chặn cấu trúc
      //      a/button/[role=button]/select/label/svg/i — icon mắt hiện/ẩn
      //      MK thường là svg/i KHÔNG bọc button, hôm nay được guard
      //      cursor:pointer cứu là may mắn, phải chặn cấu trúc; (6b) wildcard
      //      class "btn/button" CHỈ chặn khi phần tử đó KHÔNG bọc form đăng
      //      nhập (container kiểu btnWrap/button-group bọc cả form phải
      //      được rơi xuống forceLogin).
      //   4) Guard cursor:pointer thêm container-check — bỏ trắng sẽ trơ
      //      icon mắt, giữ nhưng container lớn CHỨA form phải được qua.
      //   5) Hardening N6: site/anti-bot có thể stopPropagation ở window
      //      capture trước listener document của ta → cùng handler
      //      fcoAlTapHandler đăng ký trên CẢ window và document. Double-fire
      //      (window fire trước, document sau) được dedupe lastTapClick
      //      chặn — an toàn.
      //   6) Chẩn đoán N4: site preventDefault touchstart → click không
      //      fire → listener touchend passive đo: 700ms sau touchend nếu
      //      chưa thấy click isTrusted nào trong khi vừa có chạm → log
      //      cảnh báo tap-anywhere bất tác (chỉ chẩn đoán, không can thiệp).
      //
      // v1.9.21 (vòng 6): cách ly badge-input khỏi tap handler + signal handler — badge giờ có ô input TK/MK riêng: tap vào ô cred của badge TUYỆT ĐỐI không forceLogin; input/change từ ô cred trong badge không reset phiên, không quiet-check, không đè message.
      // CẤM TUYỆT ĐỐI trong block này: preventDefault / stopPropagation /
      //   stopImmediatePropagation (hủy native click = hủy chính cú tap đang
      //   commit autofill), .focus()/.blur() lên ô nhập (vỡ autofill - sự cố
      //   v1.9.14), gán .value, dispatchEvent, phím giả (đều là event không
      //   gesture → site validate state rỗng, y hệt bug timer).
      // ──────────────────────────────────────────────────────────────────────

      // v1.9.20 QA vòng 5 (SỬA 6): biến chẩn đoán N4 — mốc lần cuối thấy click
      // isTrusted (để biết touchend có sinh click không) + cờ đã log 1 lần.
      let fcoLastClickSeen = 0, fcoTouchDiagDone = false;

      // A) Listener lastPointer — GIỮ NGUYÊN từ v1.9.17 (capture, passive,
      //    chỉ ghi mốc chạm gần nhất dùng cho guard "đang chạm" của poll/
      //    countdown; KHÔNG đụng state nào khác nên không thể phá autofill).
      try {
        ['pointerdown', 'touchstart'].forEach((ev) => {
          document.addEventListener(ev, (evT) => { if (!evT.isTrusted) return; lastPointer = Date.now(); }, { capture: true, passive: true });
        });
      } catch (eLP) {}

      // B) Listener TÍN HIỆU 'input' + 'change' trên document (capture) —
      //    CHUNG 1 hàm handler (bắn forceLogin sau quiet cho cả gõ tay lẫn
      //    chọn từ dropdown autofill: dropdown có khi chỉ bắn change, không
      //    bắn input — phải nghe CẢ HAI mới không sót tín hiệu).
      //    Guard theo THỨ TỰ: event thật → tool chưa dừng → target hợp lệ →
      //    đúng loại ô nhập → đang ở trang có ô MK → ô thuộc form đăng nhập →
      //    không captcha. Guard chạy trước khi đụng gestTimer/state để event
      //    không thuộc form KHÔNG xáo trộn bộ hẹn của phiên đang chạy.
      //    LƯU Ý QUAN TRỌNG: KHÔNG ghi lastTapClick ở đây — input/change là
      //    TÍN HIỆU BÀN PHÍM, không phải tap; ghi mốc tap sẽ làm quiet-check
      //    "Date.now() - lastTapClick < 1600" tự chặn phiên của chính nó.
      try {
        document.addEventListener('input', fcoAlSignalHandler, { capture: true });
        document.addEventListener('change', fcoAlSignalHandler, { capture: true });
      } catch (eGS) {}

      function fcoAlSignalHandler(e) {
        if (!e.isTrusted) return; // (1) chỉ event do trình duyệt/user bắn, không phải event tool tự bắn
        if (stopped) return; // (2) đang Hủy - không còn phiên nào cả
        const t = e.target;
        if (!t || !t.closest) return; // (3) target phi DOM (text node/document) - bỏ qua an toàn
        if (t && t.closest && t.closest('.fco-al-badge')) return; // v1.9.21: input/change từ ô cred trong badge - không reset phiên, không quiet-check, không đè message
        // v1.9.24: cred đã TỰ ĐIỀN mà có input/change THẬT trên ô site (user chạm ô sau
        // khi cred gán) -> browser có thể TRẢ ĐỘ autofill ghi đè cred -> HỦY tự bấm, giao user
        if (credFills > 0 && !fcoFilling) {
          // v1.9.25: (a) !fcoFilling - đang tự điền bằng execCommand (event isTrusted do tool
          // tạo) thì bỏ qua; (b) giá trị ô vẫn khớp cred thì event vô hại, không hủy
          const pwG2 = Array.prototype.find.call(document.querySelectorAll('input[type="password"]'), vis);
          const accG2 = pwG2 ? accField(pwG2) : null;
          // v1.9.34 AUTH-ZERO: Quetta chan doc (.value luon rong) nen khi CA 2 o deu doc
          // rong la KHONG XAC MINH DUOC - bo qua guard (giu phien), chi huy khi doc duoc
          // gia tri THAT ma khac cred (browser tra do autofill de cred).
          const accV2 = accG2 ? String(accG2.value || '') : '';
          const pwV2 = pwG2 ? String(pwG2.value || '') : '';
          if (!accV2 && !pwV2) { /* khong doc duoc - giu phien, xu ly tiep nhu event thuong */ }
          else {
          const sameAsCred = CRED && accG2 && accV2 === CRED.a && pwV2 === CRED.p;
          if (!sameAsCred) {
            pending = false;
            if (gestTimer) { clearTimeout(gestTimer); gestTimer = 0; }
            clearCountdown();
            if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0; }
            badgeSet('FCO: bạn vừa chạm ô nhập sau khi tool TỰ ĐIỀN - kiểm tra lại TK/MK rồi bấm BẤM NGAY (tránh browser trả độ autofill đè cred).', '#ffd75e');
            return;
          }
          }
        }
        // (4) chỉ ô nhập chữ - div/span/button... không mang giá trị TK/MK
        if (!/^(input|textarea)$/i.test(t.tagName || '')) return;
        // (5) loại type không chứa TK/MK (checkbox/file/range... gõ vào cũng vô nghĩa)
        if (/^(hidden|checkbox|radio|button|submit|file|range|color)$/i.test(t.type || '')) return;
        // (6) chỉ khi đang ở trang form TK/MK (có ô mật khẩu ĐANG HIỆN) - tránh
        //     bấm oan khi user đang gõ ở ô tìm kiếm hay form khác của trang
        const pw = Array.prototype.find.call(document.querySelectorAll('input[type="password"]'), vis);
        if (!pw) return;
        // (7) ô phải thuộc form của ô MK - form khác trên cùng trang không tính
        const frm = loginForm(pw);
        if (frm && !frm.contains(t)) return;
        // (8) captcha đang hiện thì KHÔNG bấm - bấm lúc này chắc chắn fail, báo user giải
        try {
          if (document.querySelector('iframe[src*="captcha"], iframe[src*="challenge"]')) {
            badgeSet('FCO: site đang hiện CAPTCHA - bạn giải captcha giúp, tool tự tiếp tục ngay sau đó.', '#ffd75e');
            return;
          }
        } catch (eC) {}
        // ĐÃ QUA HẾT GUARD → reset phiên y hệt nút "Bấm ngay": mọi phiên cũ
        // (lỗi 45s, bỏ cuộc, chuỗi retry, countdown) chết, phiên mới bắt đầu.
        // KHÔNG ghi lastTapClick ở đây - đây là event gõ, không phải tap
        // (ghi sẽ làm quiet-check bên dưới tự chặn chính nó - bug v1.9.17).
        errPauseUntil = 0; gaveUp = false; tries = 0; pending = true; staleRetries = 0;
        clearCountdown();
        if (retryTimer) { clearTimeout(retryTimer); retryTimer = 0; }
        // Hẹn giờ im lặng 1200ms - mỗi input/change mới Reset lại bộ đếm
        // (browser gõ TK trước MK sau; bấm sớm là bấm khi mới có TK).
        if (gestTimer) clearTimeout(gestTimer);
        gestTimer = setTimeout(() => {
          gestTimer = 0;
          if (stopped) { pending = false; return; }
          // Đang gõ gần đây → nhường, bạn còn đang nhập
          if (Date.now() - lastKey < 1200) { pending = false; return; }
          // Vừa tap gần đây → đã có đường tap-anywhere lo, tránh bấm trùng
          if (Date.now() - lastTapClick < 1600) { pending = false; return; }
          // Chẩn đoán: ĐỘ DÀI giá trị JS đọc được (KHÔNG ghi nội dung, không lộ MK).
          // Trên Quetta gần như luôn 'n/a' - in ra để chứng minh gate .value đã chết.
          try {
            console.info('[FCO AL] nhap nhanh: value-acc=' + ((accField(pw) && typeof accField(pw).value === 'string') ? accField(pw).value.length : 'n/a') + ' value-pw=' + (typeof pw.value === 'string' ? pw.value.length : 'n/a'));
          } catch (eL) {}
          const fQ = findLogin();
          if (fQ) {
            forceLogin();          // dữ liệu THẬT (gõ tay) - bấm như cũ
          } else {
            // KHÔNG bấm từ timer: click không có gesture không bao giờ commit được (bằng chứng 27/09)
            pending = false;
            const accNow = accField(pw);
            const ghost = (val(pw) === 'autofilled') || (accNow && val(accNow) === 'autofilled');
            badgeSet(ghost
              ? 'FCO: trình duyệt đổ autofill "ma" (chữ hiện nhưng dữ liệu chưa thật vào ô) - CHẠM 1 CÁI BẤT KỲ vào vùng trống là tool bấm ngay (tap thật = dữ liệu vào ô thật).'
              : 'FCO: chưa có dữ liệu trong ô - chọn tài khoản từ autofill rồi CHẠM 1 CÁI vùng trống, hoặc gõ tay (gõ tay là tool tự bấm).', '#ffd75e');
          }
        }, 1200);
      }

      // C) Listener 'click' TAP-ANYWHERE — TRÁI TIM của v1.9.18: cú chạm
      //    THẬT của user vào trang form (trừ ô nhập thiếu dữ liệu thật, nút,
      //    link, svg/i, captcha; badge có gate riêng bên dưới) = BẤM NGAY
      //    LẬP TỨC, đúng cơ chế đã chứng minh ăn của nút "Bấm ngay" (tap thật
      //    → browser commit autofill → bấm ngay khi state vừa có chữ). Guard
      //    theo THỨ TỰ NGHIÊM NGẶT: tất cả guard chạy xong MỚI được đụng vào
      //    gestTimer/lastTapClick/state — một tap bị loại (tap vào nút...)
      //    KHÔNG được phép phá bộ hẹn quiet của phiên input/change đang chạy.
      //    v1.9.20 QA vòng 5 (SỬA 5): handler tách thành HÀM CÓ TÊN
      //    fcoAlTapHandler và đăng ký trên CẢ window và document (capture) —
      //    site/anti-bot có thể stopPropagation ở window capture trước khi
      //    event kịp tới document; đăng ký trên window đảm bảo ta vẫn thấy.
      //    Double-fire (window bắn trước, document bắn sau cùng 1 click) bị
      //    dedupe lastTapClick (guard 9) chặn — lần 2 là no-op an toàn.
      function fcoAlTapHandler(e) {
        if (!e.isTrusted) return; // (1) chỉ click thật của user - click timer/bắn giả không có gesture, luôn fail validate
        if (stopped) return; // (2) đang Hủy - chỉ nút "Bật lại" trên badge được phục hồi
        const t = e.target;
        if (!t || !t.closest) return; // (3) target phi DOM - bỏ qua an toàn
        // (4) v1.9.20 + QA vòng 5: chạm THÂN badge có GATE — chỉ bấm hộ khi
        // badge đang MỜI chạm (badgeInviteTap = true, badgeSet tự set theo
        // message "CHẠM 1 CÁI..."). Tránh user định bấm Hủy mà lệch tay chạm
        // chữ badge → forceLogin NGƯỢC ý. Nút bên trong badge (Bấm ngay/
        // Hủy/Bật lại) luôn để handler riêng của nó xử lý.
        if (t.closest('.fco-al-badge')) {
          if (t.closest('button')) return; // Hủy/Bật lại/Bấm ngay: handler riêng của nút tự chạy
          if (/^(input|textarea)$/i.test(t.tagName)) return; // v1.9.21: ô TK/MK của chính badge - user đang gõ cred, TUYỆT ĐỐI không forceLogin
          if (!badgeInviteTap) return;     // chỉ nhận forceLogin khi badge đang MỜI chạm (message "CHẠM 1 CÁI...")
          lastTapClick = Date.now();
          forceLogin();
          return;
        }
        // (5) v1.9.20 + QA vòng 5 (SỬA 2): tap vào Ô NHẬP - chỉ bấm hộ khi dữ
        // liệu THẬT đã đủ (gõ tay); autofill ma thì không bấm (tránh bấm oan
        // khi user chỉ muốn sửa). KHÔNG badge nhắc — badge chỉ có 1 ô text,
        // nhắc sẽ ĐÈ message "ĐÃ bấm lần x/8"/đếm ngược đang hiển thị.
        if (/^(input|textarea)$/i.test(t.tagName || '')) {
          if (!findLogin()) {
            try { console.info('[FCO AL] tap bo qua: o nhap (du lieu chua that)'); } catch (eT1) {}
            return;
          }
          // đủ dữ liệu thật (gõ tay) -> rơi xuống dedupe + forceLogin
        }
        // (6a) QA vòng 5 (SỬA 3): guard tương tác CỨNG tách khỏi wildcard —
        // chặn theo CẤU TRÚC cả svg/i: icon mắt hiện/ẩn MK thường là svg/i
        // KHÔNG bọc button, hôm nay được guard cursor:pointer cứu là may
        // mắn — phải chặn cấu trúc, không trông vào style.
        if (t.closest('a,button,[role="button"],select,label,svg,i')) {
          try { console.info('[FCO AL] tap bo qua: phan tu tuong tac (' + t.tagName + '.' + String(t.className || '').slice(0, 30) + ')'); } catch (eT2) {}
          return;
        }
        // Tính pwG TRƯỚC 6b và 7 — ô mật khẩu ĐANG HIỆN dùng cho
        // container-check của cả wildcard lẫn cursor (v1.9.19 KHÔNG có guard
        // "không có ô password vis → return" trong tap handler → giữ nguyên
        // hành vi, không thêm mới: pwG null = không phải trang form, 6b/7
        // chặn như cũ, an toàn).
        const pwG = Array.prototype.find.call(document.querySelectorAll('input[type="password"]'), vis);
        // (6b) QA vòng 5 (SỬA 3): wildcard class "btn/button" CHỈ chặn khi
        // phần tử đó KHÔNG bọc form đăng nhập — container kiểu btnWrap/
        // button-group bọc cả form phải cho rơi xuống forceLogin.
        const wEl = t.closest('[class*="btn" i],[class*="button" i]');
        if (wEl && !(pwG && wEl.contains(pwG))) {
          try { console.info('[FCO AL] tap bo qua: wildcard class (' + String(wEl.className || '').slice(0, 30) + ')'); } catch (eT3) {}
          return;
        }
        // (7) QA vòng 5 (SỬA 4): nút div TỰ LÀM của site hầu như luôn set
        // cursor:pointer — nhưng thêm container-check: wrapper lớn CHỨA ô
        // MK (bỏ trắng sẽ trơ icon mắt khi style không khớp 6a) phải được
        // qua. Bắt style trong try/catch vì getComputedStyle có thể nổ trên
        // môi trường lạ.
        try {
          if ((t.ownerDocument.defaultView || window).getComputedStyle(t).cursor === 'pointer' && !(pwG && t.contains(pwG))) return; // nút/div-nút thật; wrapper lớn chứa form thì qua
        } catch (eT4) {}
        // (8) captcha đang hiện → KHÔNG bấm, báo user giải
        try {
          if (document.querySelector('iframe[src*="captcha"], iframe[src*="challenge"]')) {
            badgeSet('FCO: site đang hiện CAPTCHA - bạn giải captcha giúp, tool tự tiếp tục ngay sau đó.', '#ffd75e');
            return;
          }
        } catch (eC2) {}
        // (9) dedupe 1 tap = 1 lần bấm (mobile bắn cả touchstart→click, và
        //     double-tap không được thành 2 lần forceLogin liên tiếp; cũng
        //     chặn double-fire window→document từ SỬA 5)
        if (Date.now() - lastTapClick < 1500) return;
        // ĐÃ QUA HẾT GUARD → ghi mốc tap rồi bấm NGAY, không hẹn giờ, không
        // kiểm findLogin (luôn null trên trình duyệt này) — y hệt đường nút
        // "Bấm ngay" vốn luôn thành công.
        lastTapClick = Date.now();
        // forceLogin() tự clear gestTimer + reset phiên (errPause/gaveUp/
        // tries/countdown/retry) + dựng form + doLogin(f, true). Snippet
        // KHÔNG đụng thêm gì sau lời gọi để tránh xáo trộn phiên nó vừa mở.
        forceLogin();
        // CẤM TUYỆT ĐỐI ở đây: preventDefault/stopPropagation/
        // stopImmediatePropagation (hủy native click = hủy cú tap đang
        // commit autofill vào state), .focus()/.blur() (vỡ autofill),
        // gán .value/dispatchEvent/phím giả (event không gesture → site
        // validate state rỗng, đúng bug timer của v1.9.14-16).
      }
      // SỬA 5: cùng 1 hàm fcoAlTapHandler trên CẢ window và document
      // (capture) — window bắt được click kể cả khi site stopPropagation
      // ở window capture trước listener document của ta.
      try { window.addEventListener('click', fcoAlTapHandler, { capture: true }); } catch (eW) {}
      try { document.addEventListener('click', fcoAlTapHandler, { capture: true }); } catch (eD) {}

      // D) Chẩn đoán N4 (SỬA 6): site có thể preventDefault touchstart →
      //    tap không sinh click → tap-anywhere BẤT TÁC mà không có log nào.
      //    Đo thụ động: mỗi touchend hẹn 700ms — nếu trong 700ms đó KHÔNG
      //    thấy click isTrusted nào trong khi vừa có chạm (lastPointer gần
      //    đây) thì log cảnh báo đúng 1 lần. CHỈ console.info, không can
      //    thiệp vào event, không đụng state phiên.
      try {
        document.addEventListener('click', (eC) => { if (eC.isTrusted) fcoLastClickSeen = Date.now(); }, { capture: true });
        document.addEventListener('touchend', () => {
          if (fcoTouchDiagDone) return;
          setTimeout(() => {
            if (!fcoTouchDiagDone && Date.now() - fcoLastClickSeen > 700 && Date.now() - lastPointer < 2000) {
              fcoTouchDiagDone = true;
              try { console.info('[FCO AL] touchend khong sinh click - site co the preventDefault touchstart (tap-anywhere bat tac)'); } catch (eTD) {}
            }
          }, 700);
        }, { capture: true, passive: true });
      } catch (eTD2) {}
    })();
    return; // auth.garena.com KHÔNG chạy các engine mở thẻ/panel
  }


  // v1.6: ĐÃ BỎ quét NV định kỳ 3-8s/lần (nguyên nhân spam "mở nhận nhiệm vụ" liên tục).
  // NV chỉ được check ĐÚNG 1 LẦN khi mới vào/reload trang - xem máy trạng thái MC bên dưới.
  const CLAIM_CAP_DAY = 60;    // trần NHẬN lượt/ngày (van an toàn)

  /* ============================================================
   * 2) TIMER GỐC (dùng cho chính script, KHÔNG bị nén)
   * ============================================================ */
  const raw = {
    st: W.setTimeout.bind(W),
    si: W.setInterval.bind(W),
    ct: W.clearTimeout.bind(W)
  };

  /* ============================================================
   * 3) NÉN TIMER CỦA TRANG (document-start nên chạy trước app)
   *    - Chỉ nén timer >= 350ms (timer ngắn giữ nguyên cho an toàn)
   *    - Sàn 60ms
   * ============================================================ */
  if (!W.__FCO_SS_TIMER_PATCHED__) {
    W.__FCO_SS_TIMER_PATCHED__ = true;
    // v2.0.3 ANIM-100+: khi bật "CẮT 100%" thì nén mạnh mọi timer hiệu ứng (40ms..15s) kể cả khi S.compress tắt;
    // giữ an toàn timer polling dài (>15s) và setInterval dài để không spam server Garena hoặc treo main thread.
    const squeeze = (d, isInt) => {
      const hard = !!S.animAll;
      if (!S.compress && !hard) return d;
      if (typeof d !== 'number' || !isFinite(d)) return d;
      if (hard) {
        if (isInt) {
          if (d <= 250) return d;
          if (d <= 1500) return Math.max(50, Math.round(d / 4));
          return Math.min(d, Math.max(350, Math.round(d / Math.max(1, Number(S.factor) || 5))));
        }
        if (d <= 120) return d;
        if (d <= 15000) return Math.max(20, Math.round(d / 35));
        return S.compress ? Math.max(4000, Math.round(d / Math.max(1, Number(S.factor) || 5))) : d;
      }
      if (d <= 350) return d;
      const f = Math.max(1, Number(S.factor) || 1);
      return Math.min(d, Math.max(60, Math.round(d / f)));
    };
    W.setTimeout = function (fn, d, ...rest) { return raw.st(fn, squeeze(d, false), ...rest); };
    W.setInterval = function (fn, d, ...rest) { return raw.si(fn, squeeze(d, true), ...rest); };
  }

  /* ============================================================
   * 3c) "PREFERS-REDUCED-MOTION: REDUCE" (v1.9.1 - fix CVVN không skip được animation)
   * ============================================================ */
  if (!W.__FCO_SS_PRM_PATCHED__) {
    W.__FCO_SS_PRM_PATCHED__ = true;
    try {
      const _mm = W.matchMedia;
      if (typeof _mm === 'function') {
        W.matchMedia = function (q) {
          const m = _mm.call(W, q);
          try {
            const qs = String(q || '');
            if (m && /prefers-reduced-motion\s*:/i.test(qs)) {
              const force = !!(S.cssKill || S.animAll);
              const val = force ? /:\s*reduce/i.test(qs) : m.matches;
              return Object.create(m, { matches: { value: val, configurable: true } });
            }
          } catch (e) {}
          return m;
        };
      }
    } catch (e) {}
  }

  /* ============================================================
   * 3d) CẮT MỌI ANIMATION - Web Animations API + rAF Time-Warp (v2.1.1 SAFE)
   *     - WAAPI: kẹp duration 1ms + playbackRate=100 + finish dự phòng
   *     - rAF + performance.now() Time-Warp ĐƠN ĐIỆU (monotonic):
   *       Nhảy đều trên _rawRaf khi rảnh (không spawn setTimeout 3ms gây đơ Chrome),
   *       và chỉ bật tối đa 2 sub-tick 12ms trong 1.2s khi vừa bấm mở thẻ để bóng/vòng quay về đích tức thì.
   * ============================================================ */
  let animWarpOffset = 0;
  let animBurstUntil = 0;
  const _rawPerfNow = (W.performance && typeof W.performance.now === 'function')
    ? W.performance.now.bind(W.performance)
    : (() => Date.now());
  const _rawDateNow = (W.Date && typeof W.Date.now === 'function')
    ? W.Date.now.bind(W.Date)
    : (() => Date.now());
  /* __FCO_GSAP_TICKER_START__ */
  let animGsapSkew = 0;
  let animGsapTakeOne = false;
  let animSuppressRaf = false;
  const animGsapCbCache = (typeof WeakMap === 'function') ? new WeakMap() : null;
  function animIsGsapTicker(cb) {
    if (typeof cb !== 'function') return false;
    if (animGsapCbCache && animGsapCbCache.has(cb)) return animGsapCbCache.get(cb);
    let hit = false;
    try {
      const s = Function.prototype.toString.call(cb);
      // GSAP 3.x core ticker p(m) (kể cả khi đóng gói ESM riêng như legends.fconline.garena.vn không lộ window.gsap):
      // đọc thời gian bằng Date.now() và cập nhật ++ticker.frame + ticker.time*1e3 (hoặc *1000).
      hit = /\.frame\b/.test(s) && /\.time\s*\*\s*(?:1e3|1000)\b/.test(s);
    } catch (eGT) {}
    if (animGsapCbCache) { try { animGsapCbCache.set(cb, hit); } catch (eGC) {} }
    return hit;
  }
  /* __FCO_GSAP_TICKER_END__ */
  if (!W.__FCO_SS_DATENOW_PATCHED__ && W.Date && typeof W.Date.now === 'function') {
    W.__FCO_SS_DATENOW_PATCHED__ = true;
    const patchedDateNow = function () {
      const t = _rawDateNow();
      if (animGsapTakeOne) {
        animGsapTakeOne = false;
        return t + animGsapSkew;
      }
      return t;
    };
    try {
      Object.defineProperty(W.Date, 'now', { configurable: true, writable: true, value: patchedDateNow });
    } catch (eDN) {
      try { W.Date.now = patchedDateNow; } catch (eDN2) {}
    }
  }
  function animVirtualNow() {
    return _rawPerfNow() + animWarpOffset;
  }
  if (!W.__FCO_SS_RAF_PATCHED__ && typeof W.requestAnimationFrame === 'function') {
    W.__FCO_SS_RAF_PATCHED__ = true;
    const _rawRaf = W.requestAnimationFrame.bind(W);
    const _rawCaf = (typeof W.cancelAnimationFrame === 'function') ? W.cancelAnimationFrame.bind(W) : (() => {});
    try {
      if (W.performance && typeof W.performance.now === 'function') {
        Object.defineProperty(W.performance, 'now', {
          configurable: true,
          writable: true,
          value: function () { return _rawPerfNow() + animWarpOffset; }
        });
      }
    } catch (ePN) {
      try { W.performance.now = function () { return _rawPerfNow() + animWarpOffset; }; } catch (ePN2) {}
    }

    let rafSeq = 1;
    let rafQueue = new Map();
    let rafScheduled = false;
    let rafBurstDepth = 0;
    let inRafFlush = false;
    const rafDeferred = new Map();

    function animIsActiveBurst(nowMs) {
      try {
        if (!S.animAll) return false;
        if (nowMs < animBurstUntil) return true;
        return !!(S.autoOn && engine && engine.lastPlay && (nowMs - engine.lastPlay) < 1200);
      } catch { return false; }
    }

    function rafEnqueueNow(id, cb) {
      rafQueue.set(id, cb);
      if (!rafScheduled) {
        rafScheduled = true;
        _rawRaf(rafFlushBatch);
      }
    }

    function rafFlushBatch() {
      if (!rafQueue.size) {
        rafScheduled = false;
        rafBurstDepth = 0;
        return;
      }
      // Giữ rafScheduled=true TRONG KHI chạy batch để callback gọi lại requestAnimationFrame KHÔNG tự tách nhánh nhân đôi timer!
      // v2.1.6 FIX GỐC ĐƠ EPL: LUÔN chạy trên _rawRaf thật (KHÔNG dùng setTimeout(12) cắt mặt React commit)
      // để các SPA React 18 (như EPL ke(): k(!0) -> rAF(() => if (!re.current) return)) luôn kịp mount DOM ref trước khi chạy frame đầu!
      rafScheduled = true;
      const batch = rafQueue;
      rafQueue = new Map();
      const nowMs = _rawDateNow();
      const isBurst = animIsActiveBurst(nowMs);
      if (S.animAll) {
        // Nhảy < 120ms mỗi frame thật (~5-7 frame = ~90ms xong hẳn bay bóng/vòng quay, vừa siêu nhanh vừa không gãy ref React hay lagSmoothing)
        animWarpOffset += isBurst ? 115 : 85;
      }
      const ts = animVirtualNow();
      inRafFlush = true;
      batch.forEach((cb) => {
        // v2.2.1 FIX GỐC CẮT ANIMATION LEGENDS (GSAP ESM ticker dùng Date.now() + lagSmoothing(500,33), không lộ window.gsap):
        // Bơm 10 bước x 420ms (<500ms để không chạm lagSmoothing) chỉ cho duy nhất lần gọi Date.now() đầu tiên của ticker,
        // giúp toàn bộ timeline mở thẻ 3.2s trên LEGENDS kết thúc gọn trong đúng 1 frame (~16ms) mà không lệch giờ hệ thống!
        if (S.animAll && animIsGsapTicker(cb)) {
          const steps = (isBurst || HOST === 'toty.fconline.garena.vn' || HOST === 'legends.fconline.garena.vn' || HOST === 'dcss.fconline.garena.vn' || HOST === 'fcpro.fconline.garena.vn' || HOST === 'bilac.fconline.garena.vn') ? 10 : 3;
          for (let k = 0; k < steps; k++) {
            animGsapSkew += 420;
            animSuppressRaf = (k < steps - 1);
            animGsapTakeOne = true;
            try { cb(ts); } catch (eCBg) {}
            finally {
              animGsapTakeOne = false;
              animSuppressRaf = false;
            }
          }
          return;
        }
        try { cb(ts); } catch (eCB) {}
      });
      inRafFlush = false;
      rafScheduled = false;
      if (rafQueue.size) {
        rafScheduled = true;
        _rawRaf(rafFlushBatch);
      } else {
        rafBurstDepth = 0;
      }
    }

    W.requestAnimationFrame = function (cb) {
      if (typeof cb !== 'function') return 0;
      if (animSuppressRaf) return rafSeq++;
      const id = rafSeq++;
      // v2.1.6 FIX GỐC ĐƠ EPL: Garena ke() gọi setState(true) (React 18 MessageChannel commit) rồi gọi NGAY rAF(() => if (!re.current) return).
      // Nếu VSync chạy trước khi MessageChannel kịp commit -> re.current === null -> bóng đơ vĩnh viễn!
      // Với lời gọi rAF cấp ngoài (!inRafFlush) trên EPL, chờ 1 nhịp macrotask (20ms) để React commit xong 100% rồi mới đưa vào _rawRaf.
      if (HOST === 'epl.fconline.garena.vn' && !inRafFlush) {
        const tid = raw.st(() => {
          rafDeferred.delete(id);
          if (!S.animAll) {
            _rawRaf((realTs) => {
              try { cb(animWarpOffset > 0 ? animVirtualNow() : realTs); } catch (eCB0) {}
            });
          } else {
            rafEnqueueNow(id, cb);
          }
        }, 20);
        rafDeferred.set(id, tid);
        return id;
      }
      if (!S.animAll) {
        return _rawRaf((realTs) => {
          try { cb(animWarpOffset > 0 ? animVirtualNow() : realTs); } catch (eCB0) {}
        });
      }
      rafEnqueueNow(id, cb);
      return id;
    };
    W.cancelAnimationFrame = function (id) {
      if (rafDeferred.has(id)) {
        try { raw.ct(rafDeferred.get(id)); } catch (eCD) {}
        rafDeferred.delete(id);
        return;
      }
      if (rafQueue.has(id)) {
        rafQueue.delete(id);
        return;
      }
      try { _rawCaf(id); } catch (eCAF) {}
    };
  }

  if (!W.__FCO_SS_ANIMAPI_PATCHED__) {
    W.__FCO_SS_ANIMAPI_PATCHED__ = true;
    try {
      const _an38 = W.Element && W.Element.prototype && W.Element.prototype.animate;
      if (typeof _an38 === 'function') {
        W.Element.prototype.animate = function (kf, opt) {
          try { if (S.animAll) opt = animClampOpt(opt); } catch (eA38) {}
          const a = _an38.call(this, kf, opt);
          try {
            if (S.animAll && a) {
              try { a.playbackRate = 100; } catch (eAPR) {}
              raw.st(function () { try { if (a.playState !== 'finished') animFinishOne(a); } catch (eAF) {} }, 4);
            }
          } catch (eA38b) {}
          return a;
        };
      }
    } catch (eA38c) {}
    try {
      const _ap = W.Animation && W.Animation.prototype && W.Animation.prototype.play;
      if (typeof _ap === 'function' && !W.__FCO_SS_ANIMPLAY_PATCHED__) {
        W.__FCO_SS_ANIMPLAY_PATCHED__ = true;
        W.Animation.prototype.play = function () {
          try {
            if (S.animAll && this.effect && this.effect.getTiming && this.effect.updateTiming) {
              const tm = this.effect.getTiming();
              if (tm && tm.iterations !== Infinity && (tm.duration > 2 || tm.delay > 0 || tm.endDelay > 0)) {
                this.effect.updateTiming({ duration: 1, delay: 0, endDelay: 0 });
              }
            }
          } catch (eAPT) {}
          const r = _ap.apply(this, arguments);
          try {
            if (S.animAll) {
              const a = this;
              try { a.playbackRate = 100; } catch (eAPR2) {}
              raw.st(function () { try { if (a.playState !== 'finished') animFinishOne(a); } catch (eAPF) {} }, 4);
            }
          } catch (eAP) {}
          return r;
        };
      }
    } catch (eAP2) {}
  }

  /* ============================================================
   * 3b) BẮT SỐ DƯ ĐIỂM (v1.5 - phục vụ TỰ CHECK điểm tối thiểu trước khi dự đoán)
   *     Ưu tiên đọc DOM [data-testid="shop-points"] ("điểm hiện có: X" trong khu shop),
   *     fallback: nghe ngầm API /me/get_balance của site.
   * ============================================================ */
  const NET = {
    balance: null, at: 0, turns: null, turnsAt: 0,
    spinInFlight: 0, lastSpinReqAt: 0, lastSpinResAt: 0,
    authState: 'unknown', authAt: 0,
    // v2.2.0: Theo dõi mọi request mạng cùng trang / API Garena để chắc chắn web tải xong hoàn toàn mới chạy
    inFlight: 0, lastNetReqAt: 0, lastNetDoneAt: 0, netCompleted: 0
  };
  const RAW_FETCH = (function () {
    try {
      if (typeof W.fetch === 'function') return W.fetch.bind(W);
      if (typeof fetch === 'function') return fetch.bind(window);
    } catch (eRF) {}
    return null;
  })();
  const PAGE_NET_IGNORE_RE = /(?:google-analytics|googletagmanager|gtag|doubleclick|facebook\.net|fbevents|hotjar|clarity\.ms|sentry|datadog|newrelic|mixpanel|amplitude|tiktok|segment\.io|socket\.io|\/sockjs|\/events\?stream|\/beacon|\/collect\?)/i;
  function isTrackedPageNetUrl(url) {
    try {
      const u = String(url || '').trim();
      if (!u || /^data:|^blob:|^about:|^javascript:/i.test(u)) return false;
      if (PAGE_NET_IGNORE_RE.test(u)) return false;
      if (u.charAt(0) === '/' && u.charAt(1) !== '/') return true;
      if (!/^https?:\/\//i.test(u) && u.indexOf('//') !== 0) return true;
      const parsed = new URL(u, location.href);
      const h = (parsed.hostname || '').toLowerCase();
      return h === String(HOST || '').toLowerCase() || /(?:^|\.)fconline\.garena\.vn$/i.test(h) || /(?:^|\.)garena\.vn$/i.test(h);
    } catch (eTN) {
      return false;
    }
  }
  const AUTH_URL_RE = /\/(?:api\/)?(?:app\/)?(?:user\/(?:get|me|state|info|profile)|me(?:\/get_balance)?|auth\/(?:me|user|status))(?:\b|\/|\?|$)/i;
  const SPIN_ACTION_URL_RE = /\/(?:[a-z0-9_-]*?(?:spin|play|shoot|kick|draw|roll|dice|open|gacha|wheel|pull)[a-z0-9_-]*)(?:\/|\?|$)/i;
  function netScanAuth(url, status, txt) {
    try {
      const u = String(url || '').split('#')[0];
      const isAuthUrl = AUTH_URL_RE.test(u);
      if (!isAuthUrl && status !== 401) return;
      if (status === 401) {
        NET.authState = 'out';
        NET.authAt = Date.now();
        return;
      }
      if (!txt || typeof txt !== 'string') return;
      const j = JSON.parse(txt);
      if (!j || typeof j !== 'object') return;
      const errStr = [
        j.error_code, j.error, j.message,
        j.payload && j.payload.error_code, j.payload && j.payload.message,
        j.data && j.data.error_code, j.data && j.data.message
      ].filter((x) => typeof x === 'string').join(' ');
      if (
        /not_logged_in|unauthori|unauthenticated|need_login|chưa đăng nhập/i.test(errStr) ||
        j.code === 401 || j.isLoggedIn === false || j.authenticated === false
      ) {
        NET.authState = 'out';
        NET.authAt = Date.now();
        return;
      }
      if (status >= 200 && status < 300 && j.status !== 'fail' && j.status !== 'error') {
        const containers = [
          j, j.payload, j.data, j.user, j.result, j.userState,
          j.payload && j.payload.user_info, j.payload && j.payload.user,
          j.data && j.data.user_info, j.data && j.data.user
        ];
        for (let i = 0; i < containers.length; i++) {
          const c = containers[i];
          if (!c || typeof c !== 'object') continue;
          if (
            c.uid || c.userId || c.user_id || c.accountId || c.account_id ||
            c.garena_uid || c.garenaUid || c.nickname || c.username ||
            c.account_name || c.accountName || c.managerName || c.manager_name || c.displayName ||
            c.isLoggedIn === true || c.authenticated === true ||
            typeof c.remainingSpins === 'number' || typeof c.totalSpins === 'number' || typeof c.p2TotalSpins === 'number'
          ) {
            NET.authState = 'in';
            NET.authAt = Date.now();
            return;
          }
        }
      }
    } catch (eNA) {}
  }
  function fmtN(n) { try { return Number(n).toLocaleString('vi-VN'); } catch (e) { return String(n); } }
  function netScanTurns(txt) {
    try {
      const j = JSON.parse(txt);
      if (!j || typeof j !== 'object') return;
      let rem = null;
      (function walkT(o, d) {
        if (!o || typeof o !== 'object' || d > 4 || rem !== null) return;
        // 1) Trường số lượt còn lại trực tiếp (remainingSpins, freeSpins, remainTurn, availableSpins, spinRemain, turnsLeft...)
        for (const k of ['remainingSpins', 'remainSpins', 'freeSpins', 'free_spin', 'remainTurn', 'remainingTurns', 'availableSpins', 'spinRemain', 'turnsLeft', 'freeTurn', 'playTurns']) {
          if (typeof o[k] === 'number' && o[k] >= 0) { rem = o[k]; return; }
        }
        // 2) Cặp totalSpins - spentSpins / totalTurns - usedTurns (cấu trúc chuẩn Garena EPL/IC26/SKHT/QBV/TOTY)
        // v1.0.6 TOTY: userState chứa cả Phase 1 (totalSpins) lẫn Phase 2 (p2TotalSpins) -> khi p2TotalSpins > 0 ưu tiên Phase 2
        if (HOST === 'toty.fconline.garena.vn' && typeof o.p2TotalSpins === 'number' && typeof o.p2SpentSpins === 'number' && o.p2TotalSpins > 0) {
          rem = Math.max(0, o.p2TotalSpins - o.p2SpentSpins); return;
        }
        if (typeof o.totalSpins === 'number' && typeof o.spentSpins === 'number') {
          rem = Math.max(0, o.totalSpins - o.spentSpins); return;
        }
        if (typeof o.p2TotalSpins === 'number' && typeof o.p2SpentSpins === 'number') {
          rem = Math.max(0, o.p2TotalSpins - o.p2SpentSpins); return;
        }
        if (typeof o.totalTurns === 'number' && typeof o.usedTurns === 'number') {
          rem = Math.max(0, o.totalTurns - o.usedTurns); return;
        }
        if (typeof o.totalTurn === 'number' && typeof o.usedTurn === 'number') {
          rem = Math.max(0, o.totalTurn - o.usedTurn); return;
        }
        for (const k in o) {
          if (!Object.prototype.hasOwnProperty.call(o, k)) continue;
          if (/^(periods|userPeriods|missions|quests|matches|categories|candidates|leaders|ranks|shop|config|history)$/i.test(k)) continue;
          if (o[k] && typeof o[k] === 'object') walkT(o[k], d + 1);
        }
      })(j, 0);
      if (rem !== null && isFinite(rem)) {
        NET.turns = rem;
        NET.turnsAt = Date.now();
      }
    } catch (eNT) {}
  }
  function netScanBalance(txt) {
    netScanTurns(txt);
    try {
      const j = JSON.parse(txt);
      const KEYS = /^(point|points|balance|score|totalPoint|pointBalance|availablePoint|currentPoint|totalTokens)$/; // v1.9.4: + totalTokens (IC26 /user/state)
      let found = null, dup = false;
      (function walk(o, d) {
        if (o == null || d > 3 || dup) return;
        if (typeof o === 'object') {
          for (const k in o) {
            if (!Object.prototype.hasOwnProperty.call(o, k)) continue;
            if (typeof o[k] === 'number' && KEYS.test(k)) { if (found == null) found = o[k]; else if (found !== o[k]) dup = true; }
            else walk(o[k], d + 1);
          }
        }
      })(j, 0);
      if (found != null && !dup) { NET.balance = found; NET.at = Date.now(); }
      if (j && j.payload && Array.isArray(j.payload.teams) && typeof eplIngestLivePayload === 'function') {
        eplIngestLivePayload(j.payload, EPL_LIVE);
      }
    } catch (e) {}
  }
  // v2.0.3: BẮT TRỰC TIẾP 100% KẾT QUẢ MỞ THẺ TỪ API MẠNG (W.fetch + W.XMLHttpRequest của trang thật / Axios)
  // Fix gốc "lúc lưu lúc ko": trước đây chỉ patch XMLHttpRequest của sandbox Tampermonkey (không bắt được Axios!),
  // bỏ sót camelCase/snake_case (item_name/gift_name/playOnce/spin1/kickoff) và throw khi xhr.responseType==='json'.
  const REWARD_URL_RE = /\/(?:[a-z0-9_-]*?(?:spin|play|shoot|kick|draw|roll|dice|open|claim|reward|gift|turn|lottery|lucky|gacha|box|card|wheel|prize|jackpot|pull|goal|hit|bonus)[a-z0-9_-]*)(?:\/|\?|$)/i;
  const IGNORE_URL_RE = /\/(?:site|config|param|leaders|ranking|rank|history|period-history|matches|questions|candidates|players|login|logout|update-daily|update-mission|missions\/update|user\/rewards|get_balance|static|assets|manifest)(\b|_|\/|\?|$)/i;
  function netExtractRewards(obj, out, depth, inRewardContainer) {
    if (!obj || depth > 6 || out.length >= 100) return;
    if (Array.isArray(obj)) {
      for (let i = 0; i < obj.length; i++) netExtractRewards(obj[i], out, depth + 1, inRewardContainer);
      return;
    }
    if (typeof obj !== 'object') return;
    // Nhận diện object phần thưởng (hỗ trợ cả camelCase lẫn snake_case của mọi API Garena FC Online, kể cả product_name của EPL & desc của TYPHU)
    const name = obj.itemName || obj.item_name || obj.productName || obj.product_name ||
      obj.rewardName || obj.reward_name ||
      obj.giftName || obj.gift_name || obj.prizeName || obj.prize_name ||
      obj.cardName || obj.card_name || obj.packageName || obj.package_name ||
      obj.title || obj.name || obj.label || (inRewardContainer ? (obj.desc || obj.description) : null);
    const img = obj.itemImg || obj.item_img || obj.itemImage || obj.item_image ||
      obj.productImg || obj.product_img || obj.productImage || obj.product_image ||
      obj.rewardImg || obj.reward_img || obj.rewardImage || obj.reward_image ||
      obj.giftImg || obj.gift_img || obj.giftImage || obj.gift_image ||
      obj.prizeImg || obj.prize_img || obj.cardImg || obj.card_img ||
      obj.imageUrl || obj.image_url || obj.imgUrl || obj.img_url ||
      obj.iconUrl || obj.icon_url || obj.thumbUrl || obj.thumb_url ||
      obj.image || obj.img || obj.icon || obj.thumb || obj.thumbnail;
    const hasExplicitNameKey = !!(obj.itemName || obj.item_name || obj.productName || obj.product_name ||
      obj.rewardName || obj.reward_name ||
      obj.giftName || obj.gift_name || obj.prizeName || obj.prize_name || obj.cardName || obj.card_name || obj.packageName || obj.package_name);
    const hasRewardMeta = !!(img || obj.itemId || obj.item_id || obj.productId || obj.product_id ||
      obj.rewardId || obj.reward_id ||
      obj.giftId || obj.gift_id || obj.prizeId || obj.prize_id || obj.amount || obj.quantity || obj.qty || inRewardContainer);
    const isRewardKey = hasExplicitNameKey || (typeof name === 'string' && hasRewardMeta);
    const badName = typeof name === 'string' && /^(ok|success|true|false|error|unauthorized|null|undefined|pending|done|fail|failed|\d+)$/i.test(name.trim());
    if (isRewardKey && typeof name === 'string' && name.trim().length >= 2 && !badName) {
      const qty = Number(obj.quantity || obj.amount || obj.qty || obj.count || 1);
      const label = (qty > 1 && !/x\s*\d+/i.test(name)) ? (name.trim() + ' x' + qty) : name.trim();
      const imgs = (typeof img === 'string' && img.length > 4) ? [img] : [];
      out.push({ text: label, imgs: imgs });
      return;
    }
    const prioKeys = ['reward', 'rewards', 'bingoReward', 'bingo_reward', 'gift', 'gifts', 'prize', 'prizes', 'items', 'item', 'cards', 'card', 'result', 'results', 'data', 'payload', 'bonus', 'extraReward', 'extra_reward', 'jackpot', 'won', 'rewards_list'];
    let scannedPrio = false;
    for (const k of prioKeys) {
      if (Object.prototype.hasOwnProperty.call(obj, k) && obj[k] && typeof obj[k] === 'object') {
        scannedPrio = true;
        const isContainer = /^(reward|rewards|bingoReward|bingo_reward|gift|gifts|prize|prizes|items|item|cards|card|bonus|extraReward|extra_reward|jackpot|won|rewards_list)$/i.test(k);
        netExtractRewards(obj[k], out, depth + 1, inRewardContainer || isContainer);
      }
    }
    if (!scannedPrio && depth <= 3) {
      for (const k in obj) {
        if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
        if (/^(user|state|periods|missions|quests|matches|categories|candidates|leaders|ranks|shop|config|meta|pagination)$/i.test(k)) continue;
        if (obj[k] && typeof obj[k] === 'object') netExtractRewards(obj[k], out, depth + 1, inRewardContainer);
      }
    }
  }
  let netRewardSeq = 0;
  function netScanReward(url, txt) {
    try {
      if (!txt || typeof txt !== 'string') return;
      netScanTurns(txt);
      const u = String(url || '').split('#')[0];
      if (!u || IGNORE_URL_RE.test(u)) return;
      if (!REWARD_URL_RE.test(u)) return;
      const j = JSON.parse(txt);
      if (!j || typeof j !== 'object') return;
      if (j.error === true || typeof j.error === 'string' || j.status === 'error' || j.status === 'fail') return;
      if (j.payload && typeof j.payload === 'object' && j.payload.error_code) return;
      if (typeof j.code === 'number' && j.code !== 0 && j.code !== 1 && j.code !== 200) return;
      const list = [];
      netExtractRewards(j, list, 0, false);
      if (!list.length) return;
      const batchId = 'net_' + Date.now() + '_' + (++netRewardSeq) + '_' + Math.random().toString(36).slice(2, 6);
      for (let i = 0; i < list.length; i++) {
        if (typeof addHistory === 'function') {
          addHistory(list[i].text, list[i].imgs, batchId + '_' + i);
        }
      }
    } catch (eNR) {}
  }
  function netReadXhrText(xhr) {
    try {
      if (!xhr) return '';
      if (xhr.responseType === 'json') {
        return xhr.response ? JSON.stringify(xhr.response) : '';
      }
      if (!xhr.responseType || xhr.responseType === 'text') {
        return typeof xhr.responseText === 'string' ? xhr.responseText : '';
      }
    } catch (eXT) {}
    return '';
  }
  function netPatchXhrProto(proto) {
    if (!proto || proto.__fcoBalPatched) return;
    proto.__fcoBalPatched = true;
    const ox = proto.open;
    const os = proto.send;
    proto.open = function (m, u, ...r) {
      try {
        this.__fcoBalU = String(u || '');
        this.__fcoBalM = String(m || 'GET').toUpperCase();
        this.__fcoTrackedSpin = false;
        this.__fcoTrackedPageNet = false;
        // Đăng ký listener ngay trong open() (TRƯỚC khi Axios/app gán xhr.onload)
        // để luôn bắt và lưu đồng bộ lịch sử TRƯỚC khi callback trang chạy!
        if (!this.__fcoLoadBound) {
          this.__fcoLoadBound = true;
          this.addEventListener('load', function () {
            try {
              const uc = String(this.__fcoBalU || '');
              const isPost = this.__fcoBalM === 'POST' || this.__fcoBalM === 'PUT';
              const isAuth = AUTH_URL_RE.test(uc) || this.status === 401;
              if (!isAuth && !isBalUrlGlobal(uc) && !REWARD_URL_RE.test(uc) && !(isPost && !IGNORE_URL_RE.test(uc) && /\/api\//i.test(uc))) return;
              const txt = netReadXhrText(this);
              if (isAuth) netScanAuth(uc, this.status, txt);
              if (!txt) return;
              if (isBalUrlGlobal(uc)) netScanBalance(txt);
              netScanReward(uc, txt);
            } catch (eXL) {}
          });
          this.addEventListener('loadend', function () {
            if (this.__fcoTrackedSpin) {
              this.__fcoTrackedSpin = false;
              NET.spinInFlight = Math.max(0, (NET.spinInFlight || 0) - 1);
              NET.lastSpinResAt = Date.now();
            }
            if (this.__fcoTrackedPageNet) {
              this.__fcoTrackedPageNet = false;
              NET.inFlight = Math.max(0, (NET.inFlight || 0) - 1);
              NET.lastNetDoneAt = Date.now();
              NET.netCompleted = (NET.netCompleted || 0) + 1;
            }
          });
        }
      } catch (e) {}
      return ox.call(this, m, u, ...r);
    };
    proto.send = function (...args) {
      try {
        const uc = String(this.__fcoBalU || '');
        const isPost = this.__fcoBalM === 'POST' || this.__fcoBalM === 'PUT';
        if (isTrackedPageNetUrl(uc)) {
          this.__fcoTrackedPageNet = true;
          NET.inFlight = (NET.inFlight || 0) + 1;
          NET.lastNetReqAt = Date.now();
        }
        if (isPost && !IGNORE_URL_RE.test(uc) && SPIN_ACTION_URL_RE.test(uc)) {
          this.__fcoTrackedSpin = true;
          NET.spinInFlight = (NET.spinInFlight || 0) + 1;
          NET.lastSpinReqAt = Date.now();
        }
      } catch (eXS) {}
      return os.apply(this, args);
    };
  }
  const isBalUrlGlobal = (u) => {
    u = String(u || '');
    return u.indexOf('get_balance') >= 0 || /\/(me|user\/state|user\/get|update-daily|update-mission|missions\/update|quest|mission)(\b|\/|\?|$)/i.test(u.split('#')[0]);
  };
  if (!W.__FCO_SS_BAL_PATCHED__) {
    W.__FCO_SS_BAL_PATCHED__ = true;
    const of_ = W.fetch;
    if (of_) {
      W.fetch = function (...a) {
        let trackedSpin = false;
        let trackedPageNet = false;
        const u = (a[0] && a[0].url) || a[0];
        const init = a[1] || {};
        const method = String((a[0] && a[0].method) || init.method || 'GET').toUpperCase();
        const isPost = method === 'POST' || method === 'PUT';
        const uc = String(u || '');
        if (isTrackedPageNetUrl(uc)) {
          trackedPageNet = true;
          NET.inFlight = (NET.inFlight || 0) + 1;
          NET.lastNetReqAt = Date.now();
        }
        if (isPost && !IGNORE_URL_RE.test(uc) && SPIN_ACTION_URL_RE.test(uc)) {
          trackedSpin = true;
          NET.spinInFlight = (NET.spinInFlight || 0) + 1;
          NET.lastSpinReqAt = Date.now();
        }
        const finishTracked = () => {
          if (trackedSpin) {
            trackedSpin = false;
            NET.spinInFlight = Math.max(0, (NET.spinInFlight || 0) - 1);
            NET.lastSpinResAt = Date.now();
          }
          if (trackedPageNet) {
            trackedPageNet = false;
            NET.inFlight = Math.max(0, (NET.inFlight || 0) - 1);
            NET.lastNetDoneAt = Date.now();
            NET.netCompleted = (NET.netCompleted || 0) + 1;
          }
        };
        const p = of_.apply(this, a);
        try {
          p.then((r) => {
            finishTracked();
            try {
              const isAuth = AUTH_URL_RE.test(uc) || r.status === 401;
              if (r.status === 401) netScanAuth(uc, r.status, '');
              if (isAuth || isBalUrlGlobal(uc) || REWARD_URL_RE.test(uc) || (isPost && !IGNORE_URL_RE.test(uc) && /\/api\//i.test(uc))) {
                r.clone().text().then((t) => {
                  if (isAuth) netScanAuth(uc, r.status, t);
                  if (isBalUrlGlobal(uc)) netScanBalance(t);
                  netScanReward(uc, t);
                }).catch(() => {});
              }
            } catch (e2) {}
          }).catch(() => {
            finishTracked();
          });
        } catch (e) {
          finishTracked();
        }
        return p;
      };
    }
    // v2.0.3 FIX GỐC: patch CẢ W.XMLHttpRequest (Axios của trang thật) LẪN XMLHttpRequest sandbox!
    try { if (W.XMLHttpRequest && W.XMLHttpRequest.prototype) netPatchXhrProto(W.XMLHttpRequest.prototype); } catch (eXP1) {}
    try { if (typeof XMLHttpRequest !== 'undefined' && XMLHttpRequest.prototype) netPatchXhrProto(XMLHttpRequest.prototype); } catch (eXP2) {}
  }
  function readBalance() {
    // v1.9.4 IC26 + v1.9.46 EPL: "Điểm hiện có: X" (khu dự đoán + shop + modal) / "Điểm tích lũy: X"
    if (HAS_IC || HAS_EPL) {
      const nodes = document.querySelectorAll('[class*="_point_wiois"], .modal-description p.text-center, [class*="dreamTeam__point"], [class*="_predict__top"] span, [class*="predict"] span, [class*="predict"] p, [class*="predict"] div, [class*="shop"] span, [class*="point"]');
      for (const c of nodes) {
        if (!visible(c)) continue;
        const m = /(?:điểm hiện có|điểm tích lũy)\s*:?\s*([\d.,]+)/i.exec(textOf(c));
        if (m) {
          const n = parseInt(m[1].replace(/[.,]/g, ''), 10);
          if (!isNaN(n)) { NET.balance = n; NET.at = Date.now(); return n; }
        }
      }
    }
    const el = document.querySelector('[data-testid="shop-points"]');
    if (el && visible(el)) {
      const m = /([\d.,]+)/.exec((el.innerText || el.textContent || '').replace(/\s+/g, ' '));
      if (m) { const n = parseInt(m[1].replace(/[.,]/g, ''), 10); if (!isNaN(n)) { NET.balance = n; NET.at = Date.now(); return n; } }
    }
    return NET.balance;
  }

  /* ============================================================
   * 4) CẮT ANIMATION CSS (toggle được)
   * ============================================================ */
  // v1.6 FIX "Cắt animation lỗi 100% = hết mở thẻ nhanh": bản cũ dùng 0s - theo spec CSS,
  // transition 0s KHÔNG chạy -> transitionend không bao giờ phát; nhiều trường hợp animationend
  // của animation 0s cũng bị bỏ. Các bước quay/thẻ của site đang CHỜ sự kiện này -> TREO luồng,
  // engine đứng im rồi bị coi là "đơ" -> reload oan. Giờ dùng 0.001s: sự kiện vẫn phát đủ,
  // nhìn vẫn tức thì, luồng quay không bao giờ gãy.
  const ANIM_ROOTS = new Set();
  const ANIM_FRAMES = new Set();
  let animInlineAt = 0, animMo = null, animMoAt = 0, animBusy = false, animBurstAt = 0;
  const ANIM_TOOL_SEL = '[id^="fco-ss-"], .fco-al-badge';

  const KILL_CSS = `
    :root:root.fco-ss-kill:not(#__fco_never__) *,
    :root:root.fco-ss-kill:not(#__fco_never__) *::before,
    :root:root.fco-ss-kill:not(#__fco_never__) *::after {
      animation-duration: 0.001s !important;
      animation-delay: 0s !important;
      animation-iteration-count: 1 !important;
      animation-play-state: running !important;
      transition-duration: 0.001s !important;
      transition-delay: 0s !important;
      scroll-behavior: auto !important;
    }
    ::view-transition-group(*),
    ::view-transition-old(*),
    ::view-transition-new(*) {
      animation-duration: 0.001s !important;
      animation-delay: 0s !important;
      animation-iteration-count: 1 !important;
    }
  `;
  const SHADOW_KILL_CSS = `
    :host, :host *, :host *::before, :host *::after {
      animation-duration: 0.001s !important;
      animation-delay: 0s !important;
      animation-iteration-count: 1 !important;
      animation-play-state: running !important;
      transition-duration: 0.001s !important;
      transition-delay: 0s !important;
      scroll-behavior: auto !important;
    }
  `;
  function applyCssKill() {
    const on = !!(S.cssKill || S.animAll);
    let st = document.getElementById('fco-ss-kill-style');
    if (!on) {
      if (st) st.remove();
      document.documentElement.classList.remove('fco-ss-kill');
      try {
        for (const r of ANIM_ROOTS) {
          const sx = r.querySelector && r.querySelector('style[data-fco-anim]');
          if (sx) sx.remove();
          r.__fcoKillEvt = false;
        }
      } catch (eKS) {}
      try {
        for (const d of ANIM_FRAMES) {
          try { d.documentElement.classList.remove('fco-ss-kill'); } catch (eKF) {}
          const sx = d.getElementById && d.getElementById('fco-ss-kill-style');
          if (sx) sx.remove();
        }
      } catch (eKF2) {}
      return;
    }
    const targetParent = document.head || document.documentElement;
    if (!targetParent) {
      document.addEventListener('DOMContentLoaded', applyCssKill, { once: true });
      return;
    }
    if (!st) {
      st = document.createElement('style');
      st.id = 'fco-ss-kill-style';
      targetParent.appendChild(st);
    } else if (targetParent.lastElementChild !== st) {
      // v2.0.3: luôn đặt style kill ở CUỐI <head> để thắng mọi CSS bundle nạp sau!
      targetParent.appendChild(st);
    }
    if (st.textContent !== KILL_CSS) st.textContent = KILL_CSS;
    if (document.documentElement) document.documentElement.classList.add('fco-ss-kill');
    try { if (document.body) animPatchFrames(); } catch (eKF3) {}
  }
  applyCssKill();

  // v2.0.3 ANIM-100+ =========================================================
  function animClampOpt(opt) {
    if (typeof opt === 'number') return Math.min(opt, 1);
    if (opt && typeof opt === 'object') {
      const o = Object.assign({}, opt);
      if (typeof o.duration === 'number') o.duration = Math.min(o.duration, 1);
      if (typeof o.delay === 'number') o.delay = 0;
      if (typeof o.endDelay === 'number') o.endDelay = 0;
      if (typeof o.iterations === 'number' && o.iterations !== Infinity) o.iterations = 1;
      return o;
    }
    return opt;
  }
  function animFinishOne(a) {
    if (!a || !a.effect) return;
    try {
      if (a.playState === 'finished') return;
      const tm = a.effect.getTiming ? a.effect.getTiming() : null;
      if (tm && tm.iterations === Infinity) {
        try { a.playbackRate = Math.max(Number(a.playbackRate) || 1, 64); } catch (eInf) {}
        return;
      }
      try { a.playbackRate = 100; } catch (ePR) {}
      if (typeof a.finish === 'function') a.finish();
    } catch (eFO) {}
  }
  function animKillList(list) {
    if (!list || !list.length) return;
    for (const a of list) {
      try {
        const tg = a.effect && a.effect.target;
        if (tg && tg.closest && tg.closest(ANIM_TOOL_SEL)) continue;
      } catch (eT) {}
      animFinishOne(a);
    }
  }
  function animEvt(e) {
    if (!S.animAll) return;
    try {
      const t = e.target;
      if (!t) return;
      if (t.closest && t.closest(ANIM_TOOL_SEL)) return;
      const list = t.getAnimations ? t.getAnimations() : null;
      if (list) animKillList(list);
    } catch (eEV) {}
  }
  function animPatchRoot(root) {
    if (!root || !S.animAll) return;
    try { ANIM_ROOTS.add(root); } catch (eR0) {}
    try {
      const d = root.ownerDocument || document;
      let st = root.querySelector ? root.querySelector('style[data-fco-anim]') : null;
      if (!st) {
        st = d.createElement('style');
        st.setAttribute('data-fco-anim', 'shadow');
        st.textContent = SHADOW_KILL_CSS;
        root.appendChild(st);
      } else {
        st.textContent = SHADOW_KILL_CSS;
      }
      if (!root.__fcoKillEvt) {
        root.__fcoKillEvt = true;
        ['animationstart', 'transitionrun', 'transitionstart'].forEach((k) => {
          try { root.addEventListener(k, animEvt, true); } catch (eR1) {}
        });
      }
    } catch (eR2) {}
  }
  function animScanRoot(root) {
    try {
      const list = root.querySelectorAll('*');
      for (const e of list) {
        if (e.shadowRoot) { animPatchRoot(e.shadowRoot); animScanRoot(e.shadowRoot); }
      }
    } catch (eSR) {}
  }
  function animScanNow() {
    if (!S.animAll) return;
    try {
      const all = document.querySelectorAll('*');
      for (const e of all) {
        if (e.shadowRoot) { animPatchRoot(e.shadowRoot); animScanRoot(e.shadowRoot); }
      }
    } catch (eSN) {}
    animPatchFrames();
  }
  function animPatchFrame(f) {
    try {
      const d = f && f.contentDocument;
      if (!d || !d.documentElement) return;
      if (d.__fcoAnimFrame) { ANIM_FRAMES.add(d); return; }
      d.__fcoAnimFrame = true;
      const st = d.createElement('style');
      st.id = 'fco-ss-kill-style';
      st.textContent = KILL_CSS;
      (d.head || d.documentElement).appendChild(st);
      d.documentElement.classList.add('fco-ss-kill');
      ['animationstart', 'transitionrun', 'transitionstart'].forEach((k) => {
        try { d.addEventListener(k, animEvt, true); } catch (eIF1) {}
      });
      try {
        d.addEventListener('play', animVideo, true);
        d.addEventListener('playing', animVideo, true);
        d.addEventListener('loadedmetadata', animVideo, true);
      } catch (eIFV) {}
      const w = f.contentWindow;
      if (w && !w.__FCO_SS_FRAME_PRM__) {
        w.__FCO_SS_FRAME_PRM__ = true;
        try {
          const _m = w.matchMedia;
          if (typeof _m === 'function') {
            w.matchMedia = function (q) {
              const m = _m.call(w, q);
              try {
                if (m && /prefers-reduced-motion\s*:/i.test(String(q || ''))) {
                  const force = !!(S.cssKill || S.animAll);
                  const val = force ? /:\s*reduce/i.test(String(q)) : m.matches;
                  return Object.create(m, { matches: { value: val, configurable: true } });
                }
              } catch (eIFM) {}
              return m;
            };
          }
        } catch (eIFM2) {}
      }
      if (w && !w.__FCO_SS_FRAME_ANIM__) {
        w.__FCO_SS_FRAME_ANIM__ = true;
        try {
          const _a = w.Element && w.Element.prototype && w.Element.prototype.animate;
          if (typeof _a === 'function') {
            w.Element.prototype.animate = function (kf, opt) {
              try { if (S.animAll) opt = animClampOpt(opt); } catch (eIFA) {}
              const a = _a.call(this, kf, opt);
              try {
                if (S.animAll && a) {
                  try { a.playbackRate = 100; } catch (eIFP) {}
                  raw.st(function () { try { if (a.playState !== 'finished') animFinishOne(a); } catch (eIFF) {} }, 12);
                }
              } catch (eIFB) {}
              return a;
            };
          }
        } catch (eIFC) {}
      }
      ANIM_FRAMES.add(d);
    } catch (eIF) {}
  }
  function animPatchFrames() {
    if (!S.animAll) return;
    try {
      const list = document.querySelectorAll('iframe');
      for (const f of list) animPatchFrame(f);
    } catch (eFS) {}
  }
  function animFramesTick() { if (S.animAll) animPatchFrames(); }
  function animInlineFix() {
    const now = Date.now();
    if (now - animInlineAt < 280 || animBusy) return;
    animInlineAt = now;
    let nodes;
    // v2.0.3: quét CẢ inline style không có !important (VD: vòng quay React set style="transition: transform 5s")
    try { nodes = document.querySelectorAll('[style*="animation"], [style*="transition"]'); } catch (eIQ) { return; }
    let n = 0;
    for (const el of nodes) {
      try {
        if (el.closest && el.closest(ANIM_TOOL_SEL)) continue;
        const st = el.getAttribute('style') || '';
        const hasAnim = /animation/i.test(st);
        const hasTrans = /transition/i.test(st);
        let touched = false;
        if (hasAnim && (el.style.getPropertyValue('animation-duration') !== '0.001s' || el.style.getPropertyPriority('animation-duration') !== 'important')) {
          animBusy = true;
          el.style.setProperty('animation-duration', '0.001s', 'important');
          el.style.setProperty('animation-delay', '0s', 'important');
          el.style.setProperty('animation-iteration-count', '1', 'important');
          el.style.setProperty('animation-play-state', 'running', 'important');
          touched = true;
        }
        if (hasTrans && (el.style.getPropertyValue('transition-duration') !== '0.001s' || el.style.getPropertyPriority('transition-duration') !== 'important')) {
          animBusy = true;
          el.style.setProperty('transition-duration', '0.001s', 'important');
          el.style.setProperty('transition-delay', '0s', 'important');
          touched = true;
        }
        if (touched) animBusy = false;
      } catch (eIS) { animBusy = false; }
      if (++n >= 160) break;
    }
    animBusy = false;
  }
  function animSpeedLibs() {
    if (!S.animAll) return;
    try {
      if (W.gsap && W.gsap.globalTimeline && W.gsap.globalTimeline.timeScale() < 100) W.gsap.globalTimeline.timeScale(100);
      if (W.gsap && W.gsap.ticker && typeof W.gsap.ticker.lagSmoothing === 'function') W.gsap.ticker.lagSmoothing(0);
    } catch (eG) {}
    try { if (W.TweenMax && W.TweenMax.globalTimeline && W.TweenMax.globalTimeline.timeScale() < 100) W.TweenMax.globalTimeline.timeScale(100); } catch (eTM) {}
    try { if (W.TweenLite && W.TweenLite.globalTimeline && W.TweenLite.globalTimeline.timeScale() < 100) W.TweenLite.globalTimeline.timeScale(100); } catch (eTL) {}
    try { if (W.anime && W.anime.speed !== undefined && W.anime.speed < 100) W.anime.speed = 100; } catch (eAN) {}
    try { if (W.jQuery && W.jQuery.fx) W.jQuery.fx.off = true; } catch (eJQ) {}
    try { if (W.lottie && typeof W.lottie.setSpeed === 'function') W.lottie.setSpeed(100); } catch (eLT) {}
    try { if (W.bodymovin && typeof W.bodymovin.setSpeed === 'function') W.bodymovin.setSpeed(100); } catch (eBM) {}
    try { if (W.PIXI && W.PIXI.Ticker && W.PIXI.Ticker.shared && W.PIXI.Ticker.shared.speed < 30) W.PIXI.Ticker.shared.speed = 30; } catch (ePX) {}
    try {
      const reg = W.AnimeJS;
      if (reg && reg.length) {
        for (let i = 0; i < reg.length && i < 8; i++) {
          const en = reg[i] && reg[i].engine;
          if (!en) continue;
          if (typeof en.speed === 'number' && en.speed < 100) en.speed = 100;
          else if (typeof en.speed !== 'number' && en._speed != null && en._speed < 100) en._speed = 100;
        }
      }
    } catch (eAJ) {}
  }
  function animSkipVideoEl(v) {
    if (!S.animAll || !v || v.tagName !== 'VIDEO') return;
    try {
      if (v.loop && v.muted) { v.playbackRate = Math.max(Number(v.playbackRate) || 1, 4); return; }
      v.playbackRate = Math.max(Number(v.playbackRate) || 1, 16);
      if (!v.paused && isFinite(v.duration) && v.duration > 0.3 && v.currentTime < v.duration - 0.08) {
        v.currentTime = Math.max(0, v.duration - 0.04);
      }
    } catch (eV) {}
  }
  function animVideo(e) {
    if (!S.animAll || !e) return;
    animSkipVideoEl(e.target);
  }
  let ncssSweepAt = 0;
  function animSweep() {
    if (IS_NCSS_TPL) {
      const nowSw = Date.now();
      if (nowSw - ncssSweepAt < 120) return;
      ncssSweepAt = nowSw;
    }
    try {
      if (S.cssKill || S.animAll) {
        const stEl = document.getElementById('fco-ss-kill-style');
        if (!stEl || (document.head && document.head.lastElementChild !== stEl)) applyCssKill();
        if (!document.documentElement.classList.contains('fco-ss-kill')) {
          document.documentElement.classList.add('fco-ss-kill');
        }
      }
    } catch (eCK39) {}
    if (!S.animAll) return;
    try { if (document.getAnimations) animKillList(document.getAnimations()); } catch (eDGA) {}
    for (const root of ANIM_ROOTS) {
      try { if (!root.querySelector('style[data-fco-anim]')) animPatchRoot(root); } catch (eRS) {}
      try { if (root.getAnimations) animKillList(root.getAnimations()); } catch (eRA) {}
    }
    for (const d of ANIM_FRAMES) {
      try { if (d.documentElement && !d.documentElement.classList.contains('fco-ss-kill')) d.documentElement.classList.add('fco-ss-kill'); } catch (eFC) {}
      try { if (d.getAnimations) animKillList(d.getAnimations()); } catch (eFA) {}
    }
    try {
      const vids = document.querySelectorAll('video');
      for (let i = 0; i < vids.length && i < 12; i++) animSkipVideoEl(vids[i]);
    } catch (eVS) {}
    animInlineFix();
    animSpeedLibs();
  }
  function animBurst(ms) {
    if (!S.animAll) return;
    const now = Date.now();
    // Chỉ kích hoạt rAF Time-Warp ngắn (mặc định 1200ms) ngay khi vừa bấm nút quay/mở thẻ
    animBurstUntil = Math.max(animBurstUntil, now + (ms || 1200));
    if (now - animBurstAt < 80) return;
    animBurstAt = now;
    [0, 25, 80, 180].forEach((d) => { try { raw.st(animSweep, d); } catch (eB) {} });
  }
  let histMoTimer = 0;
  function animObserve() {
    if (animMo) return;
    try {
      animMo = new MutationObserver((muts) => {
        // Bỏ qua mutation nội bộ từ panel của chính tool hoặc khi không thêm node mới
        let hasExternalAdd = false;
        for (let i = 0; i < muts.length; i++) {
          const m = muts[i];
          if (!m.addedNodes || !m.addedNodes.length) continue;
          const tg = m.target;
          if (tg && tg.closest && tg.closest(ANIM_TOOL_SEL)) continue;
          hasExternalAdd = true;
          break;
        }
        if (!hasExternalAdd) return;
        const now = Date.now();
        // Bắt tức thì popup quà vừa mount trước cả nhịp doTick
        if (!histMoTimer) {
          histMoTimer = raw.st(() => {
            histMoTimer = 0;
            try { if (typeof histScanPopupsNow === 'function') histScanPopupsNow(); } catch (eHM) {}
          }, 40);
        }
        if (!S.animAll) return;
        if (now - animMoAt < 140) return;
        animMoAt = now;
        try { raw.st(animSweep, 16); } catch (eMO) {}
      });
      // CHỈ theo dõi childList (KHÔNG observe style/class tránh nổ CPU khi thanh lực sút rAF cập nhật style.left 60 lần/giây!)
      animMo.observe(document.documentElement, { childList: true, subtree: true });
    } catch (eMO2) {}
  }
  try {
    ['animationstart', 'transitionrun', 'transitionstart'].forEach((k) => {
      try { document.addEventListener(k, animEvt, true); } catch (eDE) {}
    });
    document.addEventListener('play', animVideo, true);
    document.addEventListener('playing', animVideo, true);
    document.addEventListener('loadedmetadata', animVideo, true);
  } catch (eDE2) {}
  if (!W.__FCO_SS_SHADOW_PATCHED__) {
    W.__FCO_SS_SHADOW_PATCHED__ = true;
    try {
      const _as = W.Element && W.Element.prototype && W.Element.prototype.attachShadow;
      if (typeof _as === 'function') {
        W.Element.prototype.attachShadow = function (init) {
          const root = _as.call(this, init);
          try { if (S.animAll) animPatchRoot(root); } catch (eAS) {}
          return root;
        };
      }
    } catch (eAS2) {}
  }

  /* ============================================================
   * 5) CẤU HÌNH TỪNG TRANG (dựa trên phân tích bundle thật)
   * ============================================================ */

  const PLAY_SEL = {
    'skht.fconline.garena.vn': ['a[class*="btn-play"]'],
    'cvvn.fconline.garena.vn': ['[data-testid="spin-now"]', 'a[class*="spin-now"]'],
    'epl.fconline.garena.vn': ['a[class*="spin-new__btn--play"]', '[class*="spin"][class*="btn"][class*="play"]', '[data-action="play-once"]'],
    // v1.9.4 IC26 - INVITATIONAL CUP 2026: nút kick-off là BUTTON "Chơi" (disabled khi bóng đang bay)
    'ic26.fconline.garena.vn': ['button[class*="_san__actions__play"]'],
    // v1.9.23 BILAC (Quẫy Bi Lắc): CHỈ nút "Chơi miễn phí" (_btn-free_) - các nút trả phí
    // _btn-1_ (20 FC) / _btn-10_ (190 FC) / _btn-50_ (900 FC) TUYỆT ĐỐI KHÔNG thêm vào đây
    'bilac.fconline.garena.vn': ['a[class*="_btn-free_"]'],
    // v2.2.5 FCPRO (FC Pro All-Star 2026, 09/12–21/12): máy lắc bóng play-new — CHỈ dùng nút "CHƠI 1 LẦN"
    // (play-new__play-once-btn) để không bao giờ vướng lỗi "Bạn cần ít nhất 4 lượt chơi!" khi còn < 4 lượt.
    'fcpro.fconline.garena.vn': ['button[class*="play-new__play-once-btn"]', '[class*="play-new__play-once-btn"]', 'button[class*="_san__actions__play"]'],
    // v1.9.39 TCSS: fallback - findPlay() lọc CHÍNH XÁC span.free "Chơi miễn phí"
    'tcss.fconline.garena.vn': ['.spin__play__mid a'],
    // v1.9.44 QBV (Bình chọn QBV 2026): CHỈ nút "chơi 1 lần" (data-action=play-once).
    // "chơi 4 lần" (play-four) đốt 4 lượt/lần -> KHÔNG dùng. Sự kiện KHÔNG có FC/MC/Vé
    // (đã quét sạch 5 bundle) nên không có đường tiêu tiền thật.
    'qbv.fconline.garena.vn': ['[data-action="play-once"]'],
    // v1.9.46 NCSS (Nâng Cấp Siêu Sao): nút "chơi miễn phí" (_section1__free-play-btn) + "chơi 1 LẦN" đặc biệt (_section1__play-once-btn)
    'ncss.fconline.garena.vn': ['[class*="_section1__free-play-btn"]', '[class*="_section1__play-once-btn"]'],
    // v1.9.47 ALLSTAR (All-Star Việt Nam 2026): 100% miễn phí (không có FC/MC), nút kick-off BUTTON "Chơi" (_san__actions__play, disabled khi bóng bay/đang gọi /spin)
    'allstar.fconline.garena.vn': ['button[class*="_san__actions__play"]'],
    // v2.1.5 NGAYHOI (Ngày Hội Bóng Đá): 100% miễn phí — CHỈ dùng "Chơi 1 lần" (_btn--play1_), không đụng Shop đổi xu
    'ngayhoi.fconline.garena.vn': ['[class*="_btn--play1_"]', '[class*="btn--play1"]'],
    // v2.1.8 LEGENDS (Legends Match 2026): 100% miễn phí — CHỈ dùng "CHƠI 1 LẦN" (section1-spin-1), không chọn hộ Team/Shop/Đội hình
    'legends.fconline.garena.vn': ['[data-testid="section1-spin-1"]', '[class*="section1__btn--play1"]'],
    // v2.1.9 DCSS (Đường Chuyền Siêu Sao): dùng cùng khung NCSS — CHỈ bấm "chơi miễn phí" (_section1__free-play-btn) + đặc biệt miễn phí; khóa 100% FC/MC
    'dcss.fconline.garena.vn': ['[class*="_section1__free-play-btn"]', '[class*="_section1__play-once-btn"]'],
    // v1.0.4 TOTY (27 Team of the Year, 15/12/2026–22/01/2027): 100% miễn phí — CHỈ dùng nút "quay 1 lần" (:first-child trong lucky-wheel__spin-actions)
    'toty.fconline.garena.vn': ['[class*="lucky-wheel__spin-actions"] button:first-child'],
    // v1.1.0 XMAS FEST 2026 (xmas.fconline.garena.vn, 22/12/2026–05/01/2027): CHỈ nút "CHƠI 1 LẦN" (lucky-globe__play-one-btn)
    'xmas.fconline.garena.vn': ['button[class*="lucky-globe__play-one-btn"]', '[class*="lucky-globe__play-one-btn"]'],
    // v1.1.0 THĂNG CẤP ĐỈNH CAO (thangcap.fconline.garena.vn, 24/12/2026–02/01/2027): tcssFreeBtn() lọc CHÍNH XÁC span[class*="free"] "Chơi miễn phí", khóa 100% FC/MC
    'thangcap.fconline.garena.vn': ['[class*="spin-play"] a[class*="spin-play__btn"]']
  };
  const UPDATE_SEL = {
    'skht.fconline.garena.vn': ['a[class*="btn-update"]'],
    'cvvn.fconline.garena.vn': ['a[class*="refresh-quest"]'],
    'epl.fconline.garena.vn': ['a[class*="spin-new__btn--update"]', '[class*="spin"][class*="update"]', '[data-action="update-mission"]'],
    // v1.9.1 FIX "VQTG không chọn đúng chỗ check nhiệm vụ": a.refresh là nút cập nhật
    // SỐ DƯ FC/MC (Swal xác nhận) - KHÔNG phải nhiệm vụ. Nút đúng là a.btn-mission:
    // MỞ bảng "Nhiệm vụ" (ReactModal .modal-mission) để đọc trạng thái NV lượt miễn phí
    'vqtg.fconline.garena.vn': ['a.btn-mission'],
    // v1.9.4 IC26: link "Cập nhật nhiệm vụ" nằm trong div _san__actions__update (cùng ô "Lượt sút: N")
    'ic26.fconline.garena.vn': ['[class*="_san__actions__update"] a'],
    // v1.9.9 TYPHU: nút nhiệm vụ là <a href="#"><img src="/images/btn-mission.png"></a>.
    // Bấm nút này site tự gọi POST /api/user/update-daily (check + NHẬN lượt NV trong 1 lần)
    // rồi MỞ bảng NV (.modal-mission - ReactModal, nút X = a.close[data-dismiss=modal]) ->
    // missionBoardScope()/closeMissionBoard() sẵn xử lý đúng cấu trúc này (như VQTG).
    'typhu.fconline.garena.vn': ['img[src*="btn-mission"]'],
    // v1.9.23 BILAC: nút nhiệm vụ a[class*="btn-mission"] (CSS-module _btn-mission_z61ud_)
    // mở bảng NV modal - missionBoardScope()/closeMissionBoard() xử lý như VQTG/TYPHU
    'bilac.fconline.garena.vn': ['a[class*="btn-mission"]'],
    // v2.2.5 FCPRO (FC Pro All-Star 2026): nút "CẬP NHẬT NV" là button.play-new__mission-btn (gọi POST /api/missions/update)
    'fcpro.fconline.garena.vn': ['button[class*="play-new__mission-btn"]', '[class*="play-new__mission-btn"]', '[class*="_san__actions__update"] a'],
    // v1.9.31 SIÊU XOAY: nút nhiệm vụ là <a href="#"><span><img src="/images/btn-mission.png"></span></a>
    // (KHÔNG có chữ -> fallback theo text vô hiệu) - selector img như TYPHU
    'sieuxoay.fconline.garena.vn': ['img[src*="btn-mission"]'],
    // v1.9.42 TCSS: nút nhiệm vụ <a href="#" class="btn-mission"><img src="/images/btn-mission.png"></a>
    // (mổ bundle index-Dnwat2Pt.js: onClick gọi THẲNG POST /api/user/update-daily -> check +
    // nhận lượt miễn phí trong 1 lần gọi rồi mở modal-mission) - giống hệt TYPHU.
    'tcss.fconline.garena.vn': ['a.btn-mission', 'img[src*="btn-mission"]'],
    // v1.9.44 QBV: nút "cập nhật nhiệm vụ" (data-action=update-mission) gọi POST
    // /user/update-mission rồi mở modal đọc-only. KHÔNG có btn-mission như các site khác.
    'qbv.fconline.garena.vn': ['[data-action="update-mission"]', '[class*="update-mission-btn"]'],
    // v1.9.46 NCSS: nút "nhận nhiệm vụ" (_section1__free-mission-btn) để nhận/cập nhật nhiệm vụ thắng 1 trận Xếp Hạng mỗi ngày
    'ncss.fconline.garena.vn': ['[class*="_section1__free-mission-btn"]', '[class*="free-mission-btn"]'],
    // v1.9.47 ALLSTAR: link "Cập nhật nhiệm vụ" trong _san__actions__update gọi POST /api/app/missions/update
    'allstar.fconline.garena.vn': ['[class*="_san__actions__update"] a'],
    // v2.1.5 NGAYHOI: nút "Cập nhật nhiệm vụ" (_btn--mission_) gọi POST /user/update-mission rồi mở modal "Tiến độ nhiệm vụ"
    'ngayhoi.fconline.garena.vn': ['[class*="_btn--mission_"]', '[class*="btn--mission"]'],
    // v2.1.5 FCOHUB (HLV quay lại): nút cập nhật trong _mission__actions_ gọi POST /missions/refresh
    'fcohub.fconline.garena.vn': ['[class*="_mission__actions_"] a', '[class*="_mission__actions_"] button'],
    // v2.1.5 HOCVIEN (Tân thủ): nút a.btn-update "Cập nhật nhiệm vụ"
    'hocvien.fconline.garena.vn': ['a.btn-update', 'a.btn.btn-update'],
    // v2.2.4 FIX CYBER (Phòng máy đối tác): trên /missions-cyber nút đỏ ĐẦU TIÊN là "Lịch sử ghi nhận" -> CHỈ bấm nút "Cập nhật" trong .missions-cyber__missions__note / .missions-cyber__missions
    'cyber.fconline.garena.vn': ['.missions-cyber__missions__note a.btn--red', '.missions-cyber__missions a.btn--red', 'a.btn-update', 'button.btn-update', 'a[class*="btn-mission"]'],
    // v2.1.8 LEGENDS (Legends Match 2026): nút "CẬP NHẬT NV" (section1-update-mission) gọi POST /api/app/user/check-mission
    'legends.fconline.garena.vn': ['[data-testid="section1-update-mission"]', '[class*="section1__btn--update"]'],
    // v2.1.9 DCSS (Đường Chuyền Siêu Sao): nút "nhận nhiệm vụ" (_section1__free-mission-btn) nhận & cập nhật lượt thắng 1 trận XH mỗi ngày
    'dcss.fconline.garena.vn': ['[class*="_section1__free-mission-btn"]', '[class*="free-mission-btn"]'],
    // v1.0.4 TOTY (27 Team of the Year): nút "cập nhật nhiệm vụ" gọi thẳng POST /api/app/user/update-mission
    'toty.fconline.garena.vn': ['button[class*="lucky-wheel__mission-update-btn"]'],
    // v1.1.0 XMAS FEST 2026: nút "CẬP NHẬT NHIỆM VỤ" gọi POST /user/update-mission rồi mở modal-mission-update
    'xmas.fconline.garena.vn': ['button[class*="lucky-globe__mission-btn"]', '[class*="lucky-globe__mission-btn"]'],
    // v1.1.0 THĂNG CẤP ĐỈNH CAO: nút img btn-mission gọi POST /api/user/update-daily (nhận & cập nhật lượt miễn phí) rồi mở .modal-mission
    'thangcap.fconline.garena.vn': ['img[src*="btn-mission"]']
  };
  // Nút NHẬN thưởng/lượt nhiệm vụ (chỉ bấm khi state = claimable, tránh nút locked/claimed)
  const CLAIM_SEL = {
    'skht.fconline.garena.vn': [],
    // v1.9.46 CVVN: tự nhận mốc tích lũy khung thành + mốc chung + mốc Chung tay tiếp lửa khi mở khóa
    'cvvn.fconline.garena.vn': ['[class*="claimable"]:not([class*="shop"])', '[class*="milestone"][class*="active"] a'],
    // v2.2.3 FIX EPL: bundle thật gắn CẢ --claimable VÀ --locked lên <div> mốc chưa mở -> CHỈ bấm thẻ <a>/<button> KHÔNG có --locked/--claimed
    'epl.fconline.garena.vn': [
      'a[class*="goal-accumulation__claim-btn--claimable"]:not([class*="--locked"]):not([class*="--claimed"])',
      'button[class*="goal-accumulation__claim-btn--claimable"]:not([class*="--locked"]):not([class*="--claimed"])'
    ],
    'vqtg.fconline.garena.vn': [],  // shop đổi quà bằng VÉ: KHÔNG tự claim (tránh tiêu vé oan)
    // v1.9.46 IC26 & FCPRO: tự nhận quà mốc Sưu Tập Thẻ VĐV & Team Color khi mở khóa (không đụng shop điểm)
    'ic26.fconline.garena.vn': ['[class*="collection"][class*="claimable"]', '[class*="team-color"][class*="claimable"]'],
    'typhu.fconline.garena.vn': [],
    'bilac.fconline.garena.vn': [],
    'fcpro.fconline.garena.vn': ['[class*="collection"][class*="claimable"]', '[class*="team-color"][class*="claimable"]'],
    'sieuxoay.fconline.garena.vn': [],
    'tcss.fconline.garena.vn': [],
    // v1.9.46 QBV: tự nhận Quà tích lũy cá nhân (mốc 4, 12, 20, 28, 34 lượt) do qbvAuxTick đảm nhiệm riêng
    'qbv.fconline.garena.vn': [],
    // v1.9.46 NCSS: quà tích lũy & quay số may mắn do ncssAuxTick xử lý an toàn riêng
    'ncss.fconline.garena.vn': [],
    // v1.9.47 ALLSTAR: mốc Sưu Tập Thẻ VĐV (4/12/25/40/55/70/85/100) tự nhận theo spentSpins (không có nút bấm); Shop Đổi Điểm TUYỆT ĐỐI không tự bấm
    'allstar.fconline.garena.vn': [],
    // v2.1.5 NGAYHOI: Shop đổi xu TUYỆT ĐỐI không tự bấm
    'ngayhoi.fconline.garena.vn': [],
    // v2.1.5/v2.2.3 FCOHUB & HOCVIEN: nút "Nhận quà" nhiệm vụ & mốc cuối (đã lọc chặt text & class disabled trong findMissionClaim)
    'fcohub.fconline.garena.vn': [
      '[class*="_mission__button_"]:not([class*="_disabled_"])',
      '[class*="_mission__reward_"] a:not([class*="_disabled_"])',
      '[class*="_mission__reward-final_"] a:not([class*="_disabled_"])'
    ],
    'hocvien.fconline.garena.vn': ['.mission__item a.btn:not(.disabled)', '.mission__item button:not(:disabled)', '.congrat a:not(.disabled)'],
    // v2.1.5 CYBER: giữ Shop đổi điểm hoàn toàn thủ công
    'cyber.fconline.garena.vn': [],
    // v2.1.8 LEGENDS: mốc tích lũy tự cộng khi quay; Shop điểm / Đội hình / chọn Team Hazard-Gerrard giữ hoàn toàn thủ công
    'legends.fconline.garena.vn': [],
    // v2.1.9 DCSS: quà tích lũy & quay số may mắn do ncssAuxTick xử lý an toàn riêng (khóa FC/MC & chọn cầu thủ)
    'dcss.fconline.garena.vn': [],
    // v1.0.4 TOTY 2027: quà tích lũy 4–112 lượt tự cộng khi quay; Shop điểm / Bình chọn / Đối đầu chuyên gia giữ hoàn toàn thủ công
    'toty.fconline.garena.vn': [],
    // v1.1.0 XMAS FEST 2026: điểm danh & mốc lượt tự cộng khi cập nhật NV / quay; Shop BP & Voucher giữ hoàn toàn thủ công
    'xmas.fconline.garena.vn': [],
    // v1.1.0 THĂNG CẤP ĐỈNH CAO: khóa tuyệt đối FC/MC, vòng quay Vé & mốc chọn quà tích lũy
    'thangcap.fconline.garena.vn': []
  };
  // ĐỌC SỐ LƯỢT hiển thị trên trang (để chỉ quay khi còn lượt)
  const TURN_SEL = {
    'skht.fconline.garena.vn': {
      sel: '[class*="spin-time"]',
      re: /số lượt quay\s*:?\s*([\d.,]+)/i
    },
    'cvvn.fconline.garena.vn': {
      sel: '[class*="spin-remaining"]',
      re: /lượt chơi còn lại\s*:?\s*([\d.,]+)/i
    },
    // v1.9.14: xác minh lại theo bundle MỚI index-ce6427e0.js (sự kiện LOVE EPL - TRỔ TÀI
    // BẮN BÓNG): machine-count vẫn còn, text đổi thành "SỐ LƯỢT CHƠI: N" (viết hoa) ->
    // regex /i cũ vẫn khớp. Nút CHƠI a[href="#"] spin-new__btn--play KHÔNG tự disable khi
    // hết lượt (site chỉ bắn Swal "Bạn không có lượt mở quà") -> hết lượt phải dừng qua
    // readTurns (n=0) hoặc STOP_RE -> xem HOLD noTurnHoldUntil trong doTick chống lặp.
    'epl.fconline.garena.vn': {
      sel: '[class*="machine-count"], [class*="spin-new__count"], [class*="spin-count"], [class*="turns-value"], [class*="turn-count"], [class*="spin-new"]',
      re: /(?:số\s*lượt\s*chơi|lượt\s*chơi\s*còn(?:\s*lại)?|lượt\s*bắn\s*bóng(?:\s*còn)?|số\s*lượt\s*bắn\s*bóng|số\s*lượt\s*mở\s*quà)\s*:?\s*([\d.,]+)/i
    },
    // v1.8 VQTG: lượt quay = số lượt MIỄN PHÍ trên nút "Có X lượt M. Phí - Chơi ngay"
    // v1.9.3: nới re - chỉ cần "<số> lượt" (nút trả phí không chứa chữ "lượt" nên vẫn an toàn)
    'vqtg.fconline.garena.vn': {
      sel: '.spin__type__actions a',
      re: /([\d.,]+)\s*lượt/i
    },
    // v1.9.4 IC26: ô "Lượt sút: N" (N = tổng lượt - lượt đã dùng) trong div _san__actions__update
    'ic26.fconline.garena.vn': {
      sel: '[class*="_san__actions__update"] span',
      re: /lượt sút\s*:?\s*([\d.,]+)/i
    },
    // v1.9.9 TYPHU: dòng "Số lượt chơi miễn phí: N" (.spin__actions__free-spin).
    // Số có thể định dạng 1.234 (hs()) -> parseInt bỏ dấu chấm. Khi N=0 các nút
    // a.btn-spin chuyển sang giá FC/MC (không còn nút miễn phí) -> findPlay() = null -> CHỜ.
    'typhu.fconline.garena.vn': {
      sel: '.spin__actions__free-spin',
      re: /miễn phí\s*:?\s*([\d.,]+)/i
    },
    // v1.9.23 BILAC: ô "Số lượt chơi miễn phí: N" (div _spin-payment-type_)
    'bilac.fconline.garena.vn': {
      sel: '[class*="spin-payment-type"]',
      re: /số lượt chơi miễn phí\s*:?\s*([\d.,]+)/i
    },
    // v2.2.5 FCPRO (FC Pro All-Star 2026): dòng "lượt CHƠI hiện có: N" trong play-new__turns-text (kèm fallback cũ)
    'fcpro.fconline.garena.vn': {
      sel: '[class*="play-new__turns-text"], [class*="play-new__turns"], [class*="_san__actions__update"] span',
      re: /(?:lượt\s*chơi\s*hiện\s*có|lượt\s*sút)\s*:?\s*([\d.,]+)/i
    },
    // v1.9.31 SIÊU XOAY: text thật "Lượt miễn phí đang có: N" (_spin-actions__free-spin).
    // Số nằm SAU chữ "đang có" nên regex cũ của TYPHU (/miễn phí\s*:?\s*N/) KHÔNG khớp.
    'sieuxoay.fconline.garena.vn': {
      sel: '[class*="_spin-actions__free-spin"]',
      re: /đang có\s*:?\s*([\d.,]+)/i
    },
    // v1.9.39 TCSS: "Lượt miễn phí đang có: N" (.spin__user-point--free)
    // - CHỈ đọc lượt FREE, không đọc "Tổng điểm đang có"
    'tcss.fconline.garena.vn': {
      sel: '[class*="spin__user-point"]',
      re: /(?:lượt chơi|lượt miễn phí|số lượt)[^0-9]{0,24}([\d.,]+)/i
    },
    // v1.9.44 QBV: "LƯỢT CHƠI CÒN" -> [class*="section1__turns-value"] (số nằm RIÊNG,
    // nhãn ở turns-label) nên đọc thẳng text của value, không cần regex nhãn.
    'qbv.fconline.garena.vn': {
      sel: '[class*="section1__turns-value"]',
      re: /([\d.,]+)/
    },
    // v1.9.46 NCSS: "Lượt miễn phí đang có: N" (_section1__free-turns) + "Lượt CHƠI ĐẶC BIỆT: N" (_section1__special-play)
    'ncss.fconline.garena.vn': {
      sel: '[class*="_section1__free-turns"], [class*="_section1__special-play"]',
      re: /(?:đang\s*có|đặc\s*biệt)\s*:?\s*([\d.,]+)/i
    },
    // v1.9.47 ALLSTAR: ô "Lượt sút: N" (totalSpins - spentSpins) trong _san__actions__update
    'allstar.fconline.garena.vn': {
      sel: '[class*="_san__actions__update"] span',
      re: /lượt sút\s*:?\s*([\d.,]+)/i
    },
    // v2.1.5 NGAYHOI: dòng .counter-box "Lượt chơi hiện có: N"
    'ngayhoi.fconline.garena.vn': {
      sel: '.counter-box, [class*="counter-box"]',
      re: /lượt chơi hiện có\s*:?\s*([\d.,]+)/i
    },
    // v2.1.8 LEGENDS: "Lượt chơi hiện có: N" -> span[data-testid="section1-spins-left"]
    'legends.fconline.garena.vn': {
      sel: '[data-testid="section1-spins-left"]',
      re: /([\d.,]+)/
    },
    // v2.1.9 DCSS (Đường Chuyền Siêu Sao): "Lượt miễn phí đang có: N" (_section1__free-play) + "Lượt CHƠI ĐẶC BIỆT: N" (_section1__special-play)
    'dcss.fconline.garena.vn': {
      sel: '[class*="_section1__free-play"] [class*="_section1__turns-label"], [class*="_section1__free-play"], [class*="_section1__special-play"]',
      re: /(?:đang\s*có|đặc\s*biệt)\s*:?\s*([\d.,]+)/i
    },
    // v1.0.4 TOTY 2027 (27 Team of the Year): "Lượt quay hiện có" -> h2[class*="lucky-wheel__spin-count"]
    'toty.fconline.garena.vn': {
      sel: '[class*="lucky-wheel__spin-count"]',
      re: /([\d.,]+)/
    },
    // v1.1.0 XMAS FEST 2026: "LƯỢT CHƠI CÒN LẠI: N" -> [class*="lucky-globe__turns-left"]
    'xmas.fconline.garena.vn': {
      sel: '[class*="lucky-globe__turns-left"]',
      re: /lượt\s*chơi\s*còn\s*lại\s*:?\s*([\d.,]+)/i
    },
    // v1.1.0 THĂNG CẤP ĐỈNH CAO: "Lượt miễn phí đang có: N" (.mission-free-spin)
    'thangcap.fconline.garena.vn': {
      sel: '.mission-free-spin, [class*="spin-actions__free-spin"]',
      re: /(?:đang\s*có|lượt\s*miễn\s*phí|số\s*lượt)[^0-9]{0,24}([\d.,]+)/i
    }
  };

  // Nút mở thẻ: khớp chính xác text (tránh bấm nhầm "Quay lại"...)
  const PLAY_TEXT_RE = /^(quay ngay|quay( 1 lần)?|chơi( 1 lần)?|bắn( bóng)?( 1 lần)?|lắc ngay|mở thẻ|mở quà|mở ngay|mở( 1 lần)?|play)$/i;
  // Nút đóng/xác nhận popup kết quả (chỉ tìm TRONG modal)
  const CONFIRM_RE = /^(xác nhận|xac nhan|ok|nhận|nhận quà|tiếp tục|đồng ý|đóng|close|kết thúc)$/i;
  // Dấu hiệu hết lượt / cần dừng (chỉ tập trung vào LƯỢT MỞ - lỗi claim thưởng khác
  // sẽ do cơ chế "popup kẹt" xử lý, tránh dừng oan khi vẫn còn lượt)
  // v1.9.14 FIX "EPL không dừng khi hết lượt": mổ bundle MỚI index-ce6427e0.js (sự kiện
  // "LOVE EPL - PLAY" - TRỔ TÀI BẮN BÓNG): bấm CHƠI với 0 lượt -> Swal popup-small
  // "Bạn không có lượt mở quà" (khớp "không có lượt" từ trước). Bổ sung thêm biến thể
  // hết lượt + lỗi CHƯA LIÊN KẾT TK FCO ("Bạn vui lòng liên kết tài khoản FCO." - popup
  // này lặp vô tận trước đây = cảm giác "không dừng") + text sự kiện bắn bóng.
  const STOP_RE = /(hết lượt|không có lượt|không đủ lượt|cần ít nhất\s*\d+\s*lượt|hết số lượt|hết lượt chơi|hết lượt quay|hết lượt bắn bóng|hết lượt mở quà|hết lượt mở thẻ|giới hạn lượt|đạt giới hạn|cần phải tấn công|sự kiện chưa bắt đầu|vòng quay chưa mở|chưa đến thời gian nhận quà|thời gian làm nhiệm vụ đã kết thúc|sự kiện đã kết thúc|đang trao điểm|không đủ fc|chưa đăng nhập|vui lòng liên kết tài khoản|cần liên kết tài khoản garena với fc online|đã liên kết với 1 tài khoản khác|đã được liên kết với tài khoản khác|người chơi không hoạt động|không tìm thấy user|không tìm thấy tài khoản|chưa tạo (?:đội|hlv|nhân vật)|chưa có nhân vật|chưa đăng nhập vào game|đã nhận hết quà|nhận hết quà|quay lại vào ngày mai|hết quà)/i;

  const SITE_NAME = {
    'xmas.fconline.garena.vn': 'XMAS - Xmas Fest 2026',
    'thangcap.fconline.garena.vn': 'THANGCAP - Thăng Cấp Đỉnh Cao',
    'toty.fconline.garena.vn': 'TOTY - 27 Team of the Year',
    'skht.fconline.garena.vn': 'SKHT - Đá Thảnh ThƠi',
    'cvvn.fconline.garena.vn': 'CVVN - Cổ Vũ Việt Nam',
    'epl.fconline.garena.vn': 'EPL - Premier League 26/27',
    'vqtg.fconline.garena.vn': 'VQTG - Vòng Quanh Thế Giới 3.0',
    'ic26.fconline.garena.vn': 'IC26 - Invitational Cup 2026',
    'typhu.fconline.garena.vn': 'TYPHU - Tỷ Phú 2.0 (Monopoly)',
    'bilac.fconline.garena.vn': 'BÍ LẮC',
    'fcpro.fconline.garena.vn': 'FCPRO - FC Pro All-Star 2026',
    'sieuxoay.fconline.garena.vn': 'SIÊU XOAY',
    'tcss.fconline.garena.vn': 'TCSS - Tuyển Chọn Siêu Sao',
    'qbv.fconline.garena.vn': 'QBV - Bình Chọn Cầu Thủ Xuất Sắc',
    'ncss.fconline.garena.vn': 'NCSS - Nâng Cấp Siêu Sao',
    'allstar.fconline.garena.vn': 'ALLSTAR - All-Star Việt Nam 2026',
    'ngayhoi.fconline.garena.vn': 'NGAYHOI - Ngày Hội Bóng Đá',
    'fcohub.fconline.garena.vn': 'FCOHUB - FC Online Hub (HLV quay lại)',
    'hocvien.fconline.garena.vn': 'HOCVIEN - Học Viện FC Online (Tân thủ)',
    'cyber.fconline.garena.vn': 'CYBER - Cyber Arena (Phòng máy)',
    'legends.fconline.garena.vn': 'LEGENDS - Legends Match 2026',
    'dcss.fconline.garena.vn': 'DCSS - Đường Chuyền Siêu Sao'
  }[HOST] || HOST;

  /* ============================================================
   * 5b) CẤU HÌNH DỰ ĐOÁN - CVVN "Trổ tài dự đoán" (trích từ bundle thật)
   *   Luồng: nút trận "dự đoán ngay" -> modal .modal-predict-match ->
   *   chọn kết quả (đội A thắng / Hòa / đội B thắng) + bàn thắng (Dưới/Trên X)
   *   + nhập điểm cược (+ sao hy vọng nhân đôi) -> Gửi -> Swal "Xác nhận"
   * ============================================================ */
  // v1.9.4: tính năng theo từng trang - CVVN có "Trổ tài dự đoán", IC26 có "TRỔ TÀI DỰ ĐOÁN" + "BỘ TỨ SIÊU ĐẲNG"
  const FEAT = {
    'cvvn.fconline.garena.vn': { pred: true },
    'ic26.fconline.garena.vn': { pred: true, ic26: true, dream: true },
    'fcpro.fconline.garena.vn': { pred: true, ic26: true, dream: true },
    // v1.9.46 EPL (LOVE EPL 26/27): bật đầy đủ TRỔ TÀI DỰ ĐOÁN (Dự đoán trận 1.000đ + Man of the Match + Big 6 + TOTW + POTM + Top Scorer/POTS/Vô địch)
    'epl.fconline.garena.vn': { pred: true, epl: true },
    // v1.9.46 QBV (Quả Bóng Vàng 2026): bật tab DỰ ĐOÁN / BÌNH CHỌN chuyên sâu (Top 10, Top 3 đúng thứ tự, Cầu thủ trẻ Kopa, Thủ môn Yashin)
    'qbv.fconline.garena.vn': { pred: true, qbv: true },
    // v1.9.47 ALLSTAR (All-Star Việt Nam 2026): cùng template IC26/FCPRO (Kick-Off miễn phí + Trổ Tài Dự Đoán KHÔNG có ô MVP + Bộ Tứ Siêu Đẳng)
    'allstar.fconline.garena.vn': { pred: true, ic26: true, dream: true, allstar: true }
  };
  const FE = FEAT[HOST] || {};
  const HAS_PRED = !!FE.pred;
  const HAS_IC = !!FE.ic26;
  const HAS_DREAM = !!FE.dream;
  const HAS_EPL = !!FE.epl;
  const HAS_QBV = !!FE.qbv; // v1.9.32: Bộ Tứ SIÊU ĐẲNG chỉ chạy khi site được cấu hình dream (roster VĐV khác nhau giữa các sự kiện)
  const HAS_ALLSTAR = !!FE.allstar;
  const PRED_SEL = {
    matchBtn: '[class*="section3__match-btn--predict-now"]', // nút "dự đoán ngay"
    modal: '.modal-predict-match',                            // form "Trổ tài dự đoán"
    rate: 'a[class*="predict-popup__rate"]',                  // [Đội A thắng, Hòa, Đội B thắng]
    goal: 'a[class*="predict-popup__goal"]',                  // [Dưới X, Trên X]
    star: 'a[class*="predict-popup__switch"]',                // công tắc ngôi sao hy vọng
    submit: 'a[class*="predict-popup__submit"]',              // nút GỬI dự đoán
    phase: 'a[class*="section3__phase-btn"]',                 // tab "dự đoán trận"/"đội vô địch"
    leagueTab: 'a[class*="section3__tab"]'                    // các tab giải đấu
  };
  // Popup lỗi phải DỪNG hẳn AUTO dự đoán
  // (Lỗi "vượt quá số điểm" xử lý RIÊNG bên dưới: tự chỉnh mức cược rồi gửi lại, không dừng)
  const PRED_STOP_RE = /(đã nhập sai quá|đăng nhập|sự kiện đã kết thúc)/i;
  // Hết Ngôi sao hy vọng -> tự tắt nhân đôi rồi chạy tiếp không sao
  const PRED_NOSTAR_RE = /hết Ngôi sao hy vọng/i;
  // Lỗi theo từng trận -> bỏ qua trận này, sang trận khác
  const PRED_SKIP_RE = /(đã kết thúc|chưa mở dự đoán|chưa mở|sẽ được mở vào|đã dự đoán)/i;
  // Hộp xác nhận trước khi gửi cược
  const PRED_CONFIRM_RE = /chắc chắn với dự đoán/i;
  // Báo thành công
  const PRED_OK_RE = /dự đoán thành công/i;

  /* ============================================================
   * 5b2) IC26 - INVITATIONAL CUP 2026 (v1.9.4 - mổ bundle fco-ic26-2026-react)
   *   6 đội: TAG (TA Global), NK (NK FC Online), T1, GCT (Gen City),
   *          ADV (Advice Esports), ADJ (Alpha Electronic Gaming) - 24 VĐV.
   *   "TRỔ TÀI DỰ ĐOÁN" = dự đoán trận (KQ + Trên/Dưới 14.5 + MVP + điểm cược)
   *     + 3 dự đoán phụ (đội vô địch / VPL = vua phá lưới / vua FD = nhiều bàn sút FD).
   *   "BỘ TỨ SIÊU ĐẲNG" = mỗi tuần chọn ĐỦ 4 VĐV, OVR + điểm tuần theo màn trình diễn.
   *   Modal dự đoán: ReactModal "modal-predict-match" (TRÙNG class CVVN), form:
   *     - 2 khối predict-area__info-team (click predict-area__team, active trên predict-area__team__img)
   *     - ô điểm input[inputmode=numeric]
   *     - bàn thắng: a.btn "Dưới X"/"Trên X" (active class _active_17298_1835)
   *     - MVP: .selection--mvp (span mở danh sách) -> a trong predict-area__mvp-col
   *     - NSHV: a.predict-area__lucky-star (img /images/checked.png = đang bật) - CHỈ 1 lần/vòng
   *     - gửi: a.btn "Xác nhận" (btn--disabled khi form thiếu) -> Swal "Bạn có chắc chắn..."
   *   Lỗi điểm của site: "Điểm dự đoán tối thiểu là X" / "tối đa là X" / "phải chia hết cho X"
   *     / "Số điểm dự đoán vượt quá số điểm hiện có của bạn".
   * ============================================================ */
  const IC_SEL = {
    matchBtn: 'a[class*="_match__btn"]',          // "Dự đoán ngay" (lọc theo text - loại "Đã dự đoán"/"Dừng dự đoán"/"Chưa bắt đầu")
    roundTab: '[class*="_predict-match__round"]', // tab Day 1 / Day 2 / Day 3
    modal: '.modal-predict-match',
    teamBlocks: '[class*="predict-area__info-team"]',
    teamClick: '[class*="predict-area__team"]',
    teamName: '[class*="predict-area__team__name"]',
    teamImg: '[class*="predict-area__team__img"]',
    pointInput: 'input[inputmode="numeric"]',
    mvpBox: '.selection--mvp',
    mvpLink: '[class*="predict-area__mvp-col"] a',
    star: 'a[class*="predict-area__lucky-star"]',
    sideTabs: '[class*="_predict__top__right"] [class*="_tabs_"] a, #prediction [class*="_tabs_"] a, [class*="_tabs_wiois"] a', // "Dự đoán trận" + dự đoán phụ (không phụ thuộc hash CSS module)
    sideList: '.list-team__wrap a',               // các ứng viên (đội/VĐV), span.select = "Chọn"
    sideBtn: 'a.btn.btn-blue',                    // "Dự đoán" / "Đã dự đoán"
    dreamBtn: 'button[class*="_dreamTeam__btn"]', // "Chọn cầu thủ" / "Đã kết thúc"
    dreamModal: '.modal-choose-players',
    dreamRow: '.modal-choose-players__tr',
    dreamCheck: 'input.modal-choose-players__checkbox',
    dreamOk: 'a.modal-choose-players__btn--primary'
  };

  /* ---- BẢNG PICK CHUYÊN GIA IC26 (cập nhật 22/09/2026 tối) ----
   * Nguồn chính: chính số liệu ủng hộ của sự kiện (matchVolumes: TAG-ADJ 76-24,
   * ADV-GCT 3-97, NK-T1 72-28, TAG-GCT 19-81, ADJ-ADV 22-78) + đẳng cấp giải quốc nội.
   * result: 'a' = đội a (trong bảng) thắng, 'b' = đội b thắng (IC26 KHÔNG có hòa).
   * goal: so tổng bàn trận đấu (line 14.5) - chênh lệch lớn = thắng nhanh -> Dưới;
   *       cặp cân nhau kéo đủ game -> Trên. MVP: ngôi sao của đội được pick thắng.
   * LƯU Ý: pick Trên/Dưới + MVP có rủi ro cao hơn pick kết quả (thiếu dữ liệu trước giải). */
  const IC_EXPERT = {
    updated: '23/09/2026',
    source: 'tỷ lệ ủng hộ sự kiện + phong độ giải quốc nội (Bộ Tứ theo chỉ định người chơi, đã đối chiếu roster API)',
    matches: [
      { a: 'TAG', b: 'ADJ', result: 'a', goal: 'under', mvp: 'LieTa', note: 'Trận 1 (11h30 25/9): TAG được ủng hộ 76%-24%, đẳng cấp hơn hẳn ADJ; thắng nhanh -> Dưới. MVP: LieTa - thủ lĩnh tấn công TAG' },
      { a: 'ADV', b: 'GCT', result: 'b', goal: 'under', mvp: 'Wonder08', note: 'Trận 2 (13h): GCT được ủng hộ 97%-3% - chênh lệch lớn nhất giải, thắng nhanh -> Dưới. MVP: Wonder08 - ngôi sao GCT' },
      { a: 'NK', b: 'T1', result: 'a', goal: 'over', mvp: 'ThanhMan', note: 'Trận 3 (14h30): NK 72%-28% nhưng T1 là đội mạnh ngang - cặp cân nhau nhất Day 1, khả năng kéo đủ 3 game -> Trên. MVP: ThanhMan' },
      { a: 'TAG', b: 'GCT', result: 'b', goal: 'over', mvp: 'Wonder08', note: 'Trận 4 (16h): GCT 81%-19% nhưng TAG là đối thủ xứng tầm nhất -> TAG có thể lấy 1 game, trận kéo dài -> Trên. MVP: Wonder08' },
      { a: 'ADJ', b: 'ADV', result: 'b', goal: 'under', mvp: 'TDKeane', note: 'Trận 5 (17h30): ADV 78%-22%, kinh nghiệm quốc tế (Advice Esports) hơn hẳn ADJ -> Dưới. MVP: TDKeane' }
    ],
    side: {
      champ: 'GCT',
      champNote: 'GCT (Gen City) được cộng đồng tin tuyệt đối: 97% và 81% ở 2 trận - ứng viên số 1 vô địch (50000 điểm)',
      vpl: 'Wonder08',
      vplNote: 'VPL = Vua Phá Lưới (ghi nhiều bàn nhất). Wonder08 (GCT) được dự đoán thắng cả 2 trận Day 1 -> cơ hội ghi bàn cao nhất',
      fd: 'LieTa'
    },
    fdNote: 'Vua FD = VĐV ghi nhiều bàn sút FD (siết lực sút xa) nhất. Chưa có số liệu FD trước giải - LieTa (TAG) nổi tiếng kỹ thuật, sút xa chuẩn: lựa chọn an toàn nhất',
    dream: ['Wonder08', 'Tabi', 'subin', 'TDKeane'],
    dreamNote: 'Bộ Tứ theo lựa chọn chỉ định: Wonder08 (GCT) - Tabi (TAG) - subin/ADJxSubin (ADJ) - TDKeane (ADV) - đã đối chiếu roster API 24 VĐV. Điểm tuần tính theo màn trình diễn thật (thắng/bàn/MVP), tool tự tích đủ 4 VĐV này - đổi được trong tuần'
  };

  // v1.9.37 FCPRO-DREAM: roster VDV FCPRO (Team Color) khac IC26 nen danh sach Bo Tu nam rieng
  // trong Cai dat (S.fcDream, 4 ten cach nhau dau phay). Trong = che do QUET TEN (mo bang,
  // ghi ten VDV vao log de copy, khong tich mu).
  function fcDreamList() {
    const raw = String((typeof S !== 'undefined' && S.fcDream) || '');
    return raw.split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean).slice(0, 4);
  }
  /* ---- v1.9.46: BẢNG CHUYÊN GIA QUẢ BÓNG VÀNG 2026 (QBV_EXPERT) ----
   * Nguồn: Khảo sát 100 chuyên gia/nhà báo quốc tế The Athletic, BXH The Independent,
   * tỷ lệ cược William Hill / 10bet & đồng thuận cộng đồng FC Online (cập nhật 24/10/2026):
   * - Top 3 (theo đúng thứ tự Vàng - Bạc - Đồng để ăn trọn +30 điểm: +5/người + 15 thưởng thứ tự):
   *   1. Harry Kane (Bayern Munich / Anh - 61 bàn CLB, 73 bàn cả mùa, dẫn đầu tuyệt đối 1.103đ khảo sát)
   *   2. Lamine Yamal (Barcelona / TBN - Vô địch World Cup 2026 & La Liga, 24 bàn + 18 kiến tạo, 991đ)
   *   3. Kylian Mbappe (Real Madrid / Pháp - Chiếc giày vàng World Cup 10 bàn, Vua phá lưới C1 & La Liga, 728đ)
   *   (Phương án dự phòng thứ hạng 3: Rodri - Quả bóng vàng World Cup 2026)
   * - Top 10 (không xét thứ tự, +2 điểm/cầu thủ đúng = tối đa 20 điểm):
   *   Harry Kane, Lamine Yamal, Kylian Mbappe, Rodri, Michael Olise,
   *   Lionel Messi, Ousmane Dembele, Jude Bellingham, Erling Haaland, Pau Cubarsi
   *   (Dự phòng nếu thiếu tên trên DOM: Khvicha Kvaratskhelia, Vinicius Junior, Declan Rice, Vitinha, Lautaro Martinez)
   * - Đề cử phụ (+2 điểm/hạng mục = 4 điểm):
   *   + Cầu thủ trẻ xuất sắc nhất (Kopa Trophy): Lamine Yamal (dự phòng: Pau Cubarsi, Yan Diomande, Joao Neves)
   *   + Thủ môn xuất sắc nhất (Yashin Trophy): Joan Garcia (dự phòng: Unai Simon, David Raya, Thibaut Courtois, Emiliano Martinez)
   */
  const QBV_EXPERT = {
    updated: '24/10/2026',
    source: 'Khảo sát 100 nhà báo The Athletic • The Independent • William Hill (24/10/2026)',
    top3: ['Harry Kane', 'Lamine Yamal', 'Kylian Mbappe'],
    top3Alt: ['Rodri', 'Michael Olise', 'Lionel Messi'],
    top10: [
      'Harry Kane', 'Lamine Yamal', 'Kylian Mbappe', 'Rodri', 'Michael Olise',
      'Lionel Messi', 'Ousmane Dembele', 'Jude Bellingham', 'Erling Haaland', 'Pau Cubarsi',
      'Vitinha', 'Raphinha', 'Mohamed Salah', 'Vinicius Junior', 'Declan Rice',
      'Khvicha Kvaratskhelia', 'Pedri', 'Achraf Hakimi', 'Cole Palmer', 'Lautaro Martinez',
      'Robert Lewandowski', 'Florian Wirtz', 'Joao Neves', 'Nuno Mendes', 'Desire Doue'
    ],
    young: ['Lamine Yamal', 'Pau Cubarsi', 'Joao Neves', 'Yan Diomande'],
    gk: ['Joan Garcia', 'Unai Simon', 'David Raya', 'Thibaut Courtois', 'Emiliano Martinez']
  };
  function qbvParseList(str, fallbackArr) {
    const raw = String(str || '').trim();
    if (!raw) return fallbackArr.slice();
    const list = raw.split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
    return list.length ? list : fallbackArr.slice();
  }
  function qbvWantTop3() {
    if (S.qbvVoteMode === 'custom' && S.qbvTop3) return qbvParseList(S.qbvTop3, QBV_EXPERT.top3).slice(0, 3);
    return QBV_EXPERT.top3.slice();
  }
  function qbvWantTop10() {
    if (S.qbvVoteMode === 'custom' && S.qbvTop10) return qbvParseList(S.qbvTop10, QBV_EXPERT.top10);
    return QBV_EXPERT.top10.slice();
  }
  function qbvWantYoung() {
    if (S.qbvVoteMode === 'custom' && S.qbvYoung) return qbvParseList(S.qbvYoung, QBV_EXPERT.young);
    return QBV_EXPERT.young.slice();
  }
  function qbvWantGk() {
    if (S.qbvVoteMode === 'custom' && S.qbvGk) return qbvParseList(S.qbvGk, QBV_EXPERT.gk);
    return QBV_EXPERT.gk.slice();
  }

  /* ---- v2.1.8: DỰ ĐOÁN NGOẠI HẠNG ANH THEO PHONG ĐỘ THẬT (BXH LIVE API) + ĐỒNG TÌNH CAO ----
   * Fix gốc lỗi chọn MU thắng Brentford: bản cũ dùng bảng clubPower cứng từ Vòng 8 (25/10/2026: MUN=86 > BRE=77)
   * và đám đông bị thiên lệch fan MU (73%) dù thực tế BXH 26/27 BRE đứng #6 (20đ, +13) còn MUN đứng #19 (8đ, -13).
   * Bản v2.1.8 đọc trực tiếp BXH thật (teams: position, played, points, goals_for, goals_against), kết quả vòng gần nhất,
   * mốc tổng bàn thắng (total_goal) và tỷ lệ đồng tình từ /api/user/get của epl.fconline.garena.vn:
   * - Phong độ thật + lợi thế sân nhà quyết định nền tảng (không bị cuốn theo thiên lệch fan đám đông).
   * - Tỷ lệ đồng tình cao (>=60% / >=75%) hỗ trợ cộng hưởng và phá thế cân bằng ở các trận hai đội ngang cơ.
   * - Tài/Xỉu tính trực tiếp bằng bàn thắng kỳ vọng từ GF/GA thật của 2 đội so với mốc total_goal (2.5).
   * - MOTM ưu tiên ngôi sao của đội được dự đoán thắng; Big 6 & Vô địch tự cập nhật theo BXH thực tế.
   */
  /* __FCO_EPL_MODEL_START__ */
  const EPL_CLUB_ALIASES = {
    'ars': 'ARS', 'arsenal': 'ARS',
    'mci': 'MCI', 'man city': 'MCI', 'manchester city': 'MCI',
    'bha': 'BHA', 'brighton': 'BHA', 'brighton hove': 'BHA', 'brighton and hove albion': 'BHA', 'brighton hove albion': 'BHA',
    'liv': 'LIV', 'liverpool': 'LIV',
    'bou': 'BOU', 'bournemouth': 'BOU', 'afc bournemouth': 'BOU',
    'bre': 'BRE', 'brentford': 'BRE',
    'lee': 'LEE', 'leeds': 'LEE', 'leeds united': 'LEE',
    'tot': 'TOT', 'tottenham': 'TOT', 'tottenham hotspur': 'TOT', 'spurs': 'TOT',
    'hul': 'HUL', 'hull': 'HUL', 'hull city': 'HUL',
    'eve': 'EVE', 'everton': 'EVE',
    'che': 'CHE', 'chelsea': 'CHE',
    'new': 'NEW', 'newcastle': 'NEW', 'newcastle united': 'NEW',
    'avl': 'AVL', 'aston villa': 'AVL', 'villa': 'AVL',
    'not': 'NOT', 'nottingham': 'NOT', 'nottingham forest': 'NOT', 'nottm forest': 'NOT', 'nfo': 'NOT',
    'ips': 'IPS', 'ipswich': 'IPS', 'ipswich town': 'IPS',
    'cov': 'COV', 'coventry': 'COV', 'coventry city': 'COV',
    'ful': 'FUL', 'fulham': 'FUL',
    'sun': 'SUN', 'sunderland': 'SUN',
    'mun': 'MUN', 'mu': 'MUN', 'man utd': 'MUN', 'man united': 'MUN', 'manchester united': 'MUN',
    'cry': 'CRY', 'crystal palace': 'CRY', 'palace': 'CRY',
    'whu': 'WHU', 'west ham': 'WHU', 'west ham united': 'WHU',
    'wol': 'WOL', 'wolves': 'WOL', 'wolverhampton': 'WOL',
    'lei': 'LEI', 'leicester': 'LEI', 'leicester city': 'LEI',
    'sou': 'SOU', 'southampton': 'SOU'
  };
  const EPL_CLUB_MOTM = {
    ARS: ['Bukayo Saka', 'Martin Odegaard', 'Declan Rice', 'Kai Havertz', 'Gabriel Magalhaes', 'William Saliba'],
    MCI: ['Erling Haaland', 'Phil Foden', 'Rodri', 'Josko Gvardiol', 'Bernardo Silva', 'Savinho'],
    BHA: ['Kaoru Mitoma', 'Joao Pedro', 'Danny Welbeck', 'Georginio Rutter', 'Yankuba Minteh', 'Carlos Baleba'],
    LIV: ['Mohamed Salah', 'Virgil van Dijk', 'Cody Gakpo', 'Luis Diaz', 'Alexis Mac Allister', 'Dominik Szoboszlai'],
    BOU: ['Antoine Semenyo', 'Justin Kluivert', 'Evanilson', 'Marcus Tavernier', 'Milos Kerkez', 'Ryan Christie'],
    BRE: ['Bryan Mbeumo', 'Yoane Wissa', 'Mikkel Damsgaard', 'Kevin Schade', 'Christian Norgaard', 'Mark Flekken'],
    LEE: ['Daniel James', 'Joel Piroe', 'Brenden Aaronson', 'Wilfried Gnonto', 'Ao Tanaka', 'Ethan Ampadu'],
    TOT: ['Son Heung Min', 'James Maddison', 'Dejan Kulusevski', 'Dominic Solanke', 'Brennan Johnson', 'Pedro Porro'],
    HUL: ['Mohamed Belloumi', 'Liam Millar', 'Oscar Zambrano', 'Abu Kamara', 'Regan Slater', 'Lewie Coyle'],
    EVE: ['Iliman Ndiaye', 'Dwight McNeil', 'Dominic Calvert Lewin', 'Jordan Pickford', 'Jarrad Branthwaite', 'Abdoulaye Doucoure'],
    CHE: ['Cole Palmer', 'Nicolas Jackson', 'Enzo Fernandez', 'Moises Caicedo', 'Noni Madueke', 'Pedro Neto'],
    NEW: ['Alexander Isak', 'Anthony Gordon', 'Bruno Guimaraes', 'Sandro Tonali', 'Joelinton', 'Harvey Barnes'],
    AVL: ['Ollie Watkins', 'Morgan Rogers', 'Youri Tielemans', 'Emiliano Martinez', 'John McGinn', 'Leon Bailey'],
    NOT: ['Chris Wood', 'Morgan Gibbs White', 'Anthony Elanga', 'Callum Hudson Odoi', 'Murillo', 'Matz Sels'],
    IPS: ['Liam Delap', 'Omari Hutchinson', 'Leif Davis', 'Sam Morsy', 'Sammie Szmodics', 'Jack Clarke'],
    COV: ['Haji Wright', 'Ellis Simms', 'Jack Rudoni', 'Tatsuhiro Sakamoto', 'Milan van Ewijk', 'Ben Sheaf'],
    FUL: ['Raul Jimenez', 'Emile Smith Rowe', 'Alex Iwobi', 'Antonee Robinson', 'Andreas Pereira', 'Adama Traore'],
    SUN: ['Jobe Bellingham', 'Wilson Isidor', 'Chris Rigg', 'Patrick Roberts', 'Dan Neil', 'Trai Hume'],
    MUN: ['Bruno Fernandes', 'Amad Diallo', 'Alejandro Garnacho', 'Kobbie Mainoo', 'Rasmus Hojlund', 'Matthijs de Ligt'],
    CRY: ['Eberechi Eze', 'Jean Philippe Mateta', 'Ismaila Sarr', 'Marc Guehi', 'Adam Wharton', 'Daniel Munoz']
  };
  const EPL_FALLBACK_POWER = {
    ARS: 95, MCI: 85, BHA: 88, LIV: 84, BOU: 80, BRE: 83, LEE: 79, TOT: 72,
    HUL: 68, EVE: 64, CHE: 61, NEW: 60, AVL: 56, NOT: 44, IPS: 42, COV: 39,
    FUL: 41, SUN: 27, MUN: 22, CRY: 16
  };
  function eplNormClubStr(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/đ/g, 'd')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }
  function eplClubKey(raw) {
    const n = eplNormClubStr(raw);
    if (!n) return '';
    if (EPL_CLUB_ALIASES[n]) return EPL_CLUB_ALIASES[n];
    const tokens = n.split(' ');
    for (let i = 0; i < tokens.length; i++) {
      const tk = tokens[i];
      if (tk.length === 3 && EPL_CLUB_ALIASES[tk]) return EPL_CLUB_ALIASES[tk];
    }
    for (const k in EPL_CLUB_ALIASES) {
      if (k.length >= 4 && (n.indexOf(k) >= 0 || k.indexOf(n) >= 0)) return EPL_CLUB_ALIASES[k];
    }
    return n.slice(0, 3).toUpperCase();
  }
  function eplParsePct(raw) {
    if (typeof raw === 'number' && isFinite(raw)) return raw;
    const m = /(\d{1,3})/.exec(String(raw || ''));
    return m ? parseInt(m[1], 10) : -1;
  }
  function eplCreateLiveStore() {
    return {
      loaded: false,
      updatedAt: 0,
      roundId: 0,
      totalGoal: 2.5,
      byCode: {},
      teamsSorted: [],
      matches: [],
      matchesByPair: {},
      liveBig6: [],
      liveChamp: []
    };
  }
  function eplIngestLivePayload(payload, store) {
    if (!payload || typeof payload !== 'object' || !store) return false;
    const teams = Array.isArray(payload.teams) ? payload.teams : [];
    const matches = Array.isArray(payload.matches) ? payload.matches : [];
    if (!teams.length && !matches.length) return false;

    if (typeof payload.total_goal === 'number' && payload.total_goal > 0) {
      store.totalGoal = payload.total_goal;
    }
    if (payload.round && payload.round.round_id) {
      store.roundId = Number(payload.round.round_id) || store.roundId;
    }

    const byCode = {};
    const sorted = teams.slice().sort((a, b) => (Number(a.position) || 99) - (Number(b.position) || 99));
    for (let i = 0; i < sorted.length; i++) {
      const t = sorted[i];
      if (!t) continue;
      const code = eplClubKey(t.code || t.name);
      if (!code) continue;
      const played = Math.max(0, Number(t.played) || 0);
      const pts = Math.max(0, Number(t.points) || 0);
      const gf = Math.max(0, Number(t.goals_for) || 0);
      const ga = Math.max(0, Number(t.goals_against) || 0);
      const pos = Number(t.position) || (i + 1);
      byCode[code] = {
        code: code,
        name: String(t.name || code),
        position: pos,
        played: played,
        points: pts,
        gf: gf,
        ga: ga,
        gd: gf - ga,
        ppg: played > 0 ? (pts / played) : 1.2,
        gdpg: played > 0 ? ((gf - ga) / played) : 0,
        recentDelta: 0
      };
    }

    // Cộng/trừ điểm phong độ trận gần nhất (result "0-4", "3-2"...) để bắt sát nhịp lên/xuống phong độ
    const byPair = {};
    for (let i = 0; i < matches.length; i++) {
      const m = matches[i];
      if (!m) continue;
      const c1 = eplClubKey(m.team_1);
      const c2 = eplClubKey(m.team_2);
      if (!c1 || !c2) continue;
      const p1 = eplParsePct(m.win_rate);
      const pD = eplParsePct(m.draw_rate);
      const p2 = eplParsePct(m.lose_rate);
      const hasRes = typeof m.result === 'string' && /^\s*\d+\s*[-:]\s*\d+\s*$/.test(m.result);
      if (hasRes) {
        const parts = m.result.split(/[-:]/).map((x) => parseInt(x.trim(), 10));
        const g1 = parts[0], g2 = parts[1];
        if (isFinite(g1) && isFinite(g2)) {
          const diff = g1 - g2;
          if (byCode[c1]) {
            const d1 = diff > 0 ? Math.min(6, 3 + diff) : diff < 0 ? Math.max(-7, -3 + diff) : 0;
            byCode[c1].recentDelta = Math.max(-8, Math.min(8, (byCode[c1].recentDelta || 0) + d1));
          }
          if (byCode[c2]) {
            const d2 = diff < 0 ? Math.min(7, 4 + Math.abs(diff)) : diff > 0 ? Math.max(-6, -2 - diff) : 1;
            byCode[c2].recentDelta = Math.max(-8, Math.min(8, (byCode[c2].recentDelta || 0) + d2));
          }
        }
      } else {
        // Lưu tỷ lệ đồng tình các trận chưa đá theo cặp đội
        byPair[c1 + '|' + c2] = { pctA: p1, pctDraw: pD, pctB: p2, roundId: Number(m.round_id) || 0 };
      }
    }

    if (sorted.length) {
      store.byCode = byCode;
      store.teamsSorted = sorted;
      store.liveBig6 = sorted.slice(0, 8).map((t) => String(t.name || t.code));
      store.liveChamp = sorted.slice(0, 5).map((t) => String(t.name || t.code));
    }
    store.matches = matches;
    store.matchesByPair = byPair;
    store.loaded = true;
    store.updatedAt = Date.now();
    return true;
  }
  function eplComputeTeamFormScore(stat, fallbackCode) {
    if (stat && stat.played >= 1) {
      // Thang điểm phong độ thật thuần túy từ BXH hiện tại (PPG + hiệu số/trận + thứ hạng + nhịp trận gần nhất)
      return (stat.ppg * 32) + (stat.gdpg * 14) + ((21 - stat.position) * 1.1) + (stat.recentDelta || 0);
    }
    return EPL_FALLBACK_POWER[fallbackCode] != null ? EPL_FALLBACK_POWER[fallbackCode] : 55;
  }
  function eplPredictMatch(teamA, teamB, ctx, liveStore) {
    const codeA = eplClubKey(teamA);
    const codeB = eplClubKey(teamB);
    if (!codeA || !codeB) return null;

    const st = liveStore || EPL_LIVE;
    const statA = st && st.byCode ? st.byCode[codeA] : null;
    const statB = st && st.byCode ? st.byCode[codeB] : null;

    // Đọc tỷ lệ đồng tình từ DOM (ctx) hoặc fallback trực tiếp từ API /user/get
    let pctA = (ctx && typeof ctx.pctA === 'number' && ctx.pctA >= 0) ? ctx.pctA : -1;
    let pctDraw = (ctx && typeof ctx.pctDraw === 'number' && ctx.pctDraw >= 0) ? ctx.pctDraw : -1;
    let pctB = (ctx && typeof ctx.pctB === 'number' && ctx.pctB >= 0) ? ctx.pctB : -1;
    if ((pctA < 0 || pctB < 0) && st && st.matchesByPair) {
      const apiM = st.matchesByPair[codeA + '|' + codeB];
      const apiFlip = !apiM ? st.matchesByPair[codeB + '|' + codeA] : null;
      if (apiM) {
        pctA = apiM.pctA; pctDraw = apiM.pctDraw; pctB = apiM.pctB;
      } else if (apiFlip) {
        pctA = apiFlip.pctB; pctDraw = apiFlip.pctDraw; pctB = apiFlip.pctA;
      }
    }

    const scoreA = eplComputeTeamFormScore(statA, codeA);
    const scoreB = eplComputeTeamFormScore(statB, codeB);
    const homeAdv = 6; // Lợi thế sân nhà Ngoại hạng Anh (~0.25 điểm/trận)
    const formDiff = (scoreA + homeAdv) - scoreB;

    // Tỷ lệ đồng tình cao: chỉ cộng hưởng hoặc phá thế cân bằng, bị giới hạn trần ±28 để KHÔNG đè phong độ thật chênh lớn
    let consensusBonus = 0;
    if (pctA >= 0 && pctB >= 0) {
      const maxP = Math.max(pctA, pctB);
      const w = maxP >= 75 ? 0.35 : maxP >= 60 ? 0.25 : 0.12;
      consensusBonus = Math.max(-28, Math.min(28, (pctA - pctB) * w));
    }

    const combined = formDiff + consensusBonus;
    let result = 'a';
    if ((pctDraw >= 15 && Math.abs(combined) <= 5) || (pctDraw > Math.max(pctA, pctB) && Math.abs(combined) <= 10)) {
      result = 'draw';
    } else {
      result = combined >= 0 ? 'a' : 'b';
    }

    // Dự đoán Tài/Xỉu từ trung bình bàn thắng/thua thật của 2 đội so với mốc total_goal (2.5)
    const goalLine = (st && typeof st.totalGoal === 'number' && st.totalGoal > 0) ? st.totalGoal : 2.5;
    let expGoals = null;
    let goal = Math.abs(combined) >= 28 ? 'over' : 'under';
    if (statA && statB && statA.played >= 1 && statB.played >= 1) {
      expGoals = (((statA.gf + statA.ga) / statA.played) + ((statB.gf + statB.ga) / statB.played)) / 2;
      goal = expGoals >= goalLine ? 'over' : 'under';
    }

    const winCode = result === 'b' ? codeB : codeA;
    const loseCode = result === 'b' ? codeA : codeB;
    const motm = []
      .concat(EPL_CLUB_MOTM[winCode] || [])
      .concat(EPL_CLUB_MOTM[loseCode] || [])
      .concat(EPL_EXPERT.totw);

    const fmtStat = (c, s) => s
      ? ('#' + s.position + ' ' + c + ' ' + s.points + 'đ/' + (s.gd >= 0 ? '+' : '') + s.gd)
      : (c + ' (' + Math.round(eplComputeTeamFormScore(null, c)) + ')');
    const pctStr = (pctA >= 0 && pctB >= 0) ? (' | đồng tình ' + pctA + '%-' + (pctDraw >= 0 ? pctDraw + '%-' : '') + pctB + '%') : '';
    const goalStr = expGoals != null ? (' | ~' + expGoals.toFixed(1) + ' bàn → ' + (goal === 'over' ? 'Tài' : 'Xỉu')) : '';
    const pickPct = result === 'a' && pctA >= 0 ? (pctA + '%') : result === 'b' && pctB >= 0 ? (pctB + '%') : result === 'draw' && pctDraw >= 0 ? (pctDraw + '%') : '';

    return {
      result: result,
      goal: goal,
      motm: motm,
      pct: pickPct,
      formDiff: Math.round(formDiff * 10) / 10,
      consensusBonus: Math.round(consensusBonus * 10) / 10,
      combined: Math.round(combined * 10) / 10,
      expGoals: expGoals != null ? Math.round(expGoals * 100) / 100 : null,
      src: (statA && statB) ? ('Phong độ thật V' + (st.roundId || 'live') + ' + Đồng tình') : 'Phong độ 26/27 + Đồng tình',
      note: fmtStat(codeA, statA) + ' vs ' + fmtStat(codeB, statB) + pctStr + goalStr
    };
  }
  /* __FCO_EPL_MODEL_END__ */

  const EPL_LIVE = eplCreateLiveStore();
  let eplLiveFetchStarted = false;
  function eplEnsureLiveData(onReady) {
    if (EPL_LIVE.loaded) {
      if (typeof onReady === 'function') onReady(EPL_LIVE);
      return;
    }
    if (HOST !== 'epl.fconline.garena.vn' || eplLiveFetchStarted) return;
    eplLiveFetchStarted = true;
    try {
      const rf = (W.fetch && W.fetch.bind(W)) || fetch;
      rf('/api/user/get', { credentials: 'same-origin' })
        .then((r) => (r && r.ok ? r.json() : null))
        .then((j) => {
          if (j && j.payload && eplIngestLivePayload(j.payload, EPL_LIVE)) {
            if (typeof onReady === 'function') onReady(EPL_LIVE);
            try { if (typeof W.__fcoEplRefreshBox === 'function') W.__fcoEplRefreshBox(); } catch (eR) {}
          }
        })
        .catch(() => { eplLiveFetchStarted = false; });
    } catch (eLF) { eplLiveFetchStarted = false; }
  }
  if (HOST === 'epl.fconline.garena.vn') {
    raw.st(() => eplEnsureLiveData(), 150);
  }

  const EPL_EXPERT = {
    updated: 'Live BXH 26/27 + Đồng tình cao',
    source: 'BXH & kết quả thực tế từ epl.fconline.garena.vn kết hợp tỷ lệ đồng tình',
    matches: [],
    clubPower: EPL_FALLBACK_POWER,
    big6: ['Arsenal', 'Man City', 'Brighton Hove', 'Liverpool', 'Bournemouth', 'Brentford', 'Leeds United', 'Tottenham'],
    totw: [
      'Bukayo Saka', 'Erling Haaland', 'Mohamed Salah', 'Bryan Mbeumo', 'Kaoru Mitoma',
      'Cole Palmer', 'Alexander Isak', 'Antoine Semenyo', 'Yoane Wissa', 'Joao Pedro',
      'Martin Odegaard', 'Declan Rice', 'Phil Foden', 'Virgil van Dijk', 'William Saliba',
      'Gabriel Magalhaes', 'Josko Gvardiol', 'Son Heung Min', 'Bruno Fernandes', 'Ollie Watkins',
      'Justin Kluivert', 'Daniel James', 'Iliman Ndiaye', 'Chris Wood', 'Anthony Gordon',
      'Alexis Mac Allister', 'Dominik Szoboszlai', 'Cody Gakpo', 'Luis Diaz', 'Nicolas Jackson',
      'David Raya', 'Alisson', 'Ederson', 'Jordan Pickford', 'Emiliano Martinez', 'Mark Flekken'
    ],
    potm: ['Bukayo Saka', 'Erling Haaland', 'Bryan Mbeumo', 'Kaoru Mitoma', 'Mohamed Salah'],
    topScorer: ['Erling Haaland', 'Bryan Mbeumo', 'Mohamed Salah', 'Bukayo Saka', 'Alexander Isak'],
    pots: ['Bukayo Saka', 'Erling Haaland', 'Mohamed Salah', 'Kaoru Mitoma', 'Declan Rice'],
    champ: ['Arsenal', 'Man City', 'Brighton Hove', 'Liverpool', 'Bournemouth']
  };
  function eplTeamMatch(name1, code, full) {
    const c1 = eplClubKey(name1);
    const c2 = eplClubKey(code || full);
    return !!(c1 && c2 && c1 === c2);
  }
  function eplFindMatch(tA, tB, ctx) {
    if (!tA || !tB) return null;
    return eplPredictMatch(tA, tB, ctx || null, EPL_LIVE);
  }

  function dreamWantList() {
    return (HOST === 'fcpro.fconline.garena.vn' || HAS_ALLSTAR) ? fcDreamList() : IC_EXPERT.dream;
  }
  // So khớp tên đội IC26: mã ngắn (T1, NK) CHỈ khớp chính xác; tên dài chấp nhận chứa nhau
  function icEq(n1, n2) {
    if (!n1 || !n2) return false;
    if (n1 === n2) return true;
    if (n1.length < 3 || n2.length < 3) return false;
    return n1.indexOf(n2) >= 0 || n2.indexOf(n1) >= 0;
  }
  // So khớp tên VĐV (LieTa <-> TAGxLieTa)
  function icEqP(n1, n2) {
    if (!n1 || !n2) return false;
    if (n1 === n2) return true;
    if (n1.length < 3 || n2.length < 3) return false;
    return n1.indexOf(n2) >= 0 || n2.indexOf(n1) >= 0;
  }
  // Làm sạch text ứng viên ("1GCTChọn" -> "gct", "3T1Chọn" -> "t1")
  function icCandText(t) {
    return normName(t).replace(/chon/g, ' ').replace(/^[0-9\s]+/, '').trim();
  }
  // Tìm trận trong bảng pick theo tên 2 đội hiển thị (không cần đúng thứ tự)
  // Trả về { m, flipped } hoặc null
  function icFindMatch(tA, tB) {
    // v1.9.47 ALLSTAR / v2.2.5 FCPRO (FC Pro All-Star 2026): 12 VĐV cá nhân — không dùng bảng đội IC26 cũ -> tự bám tỷ lệ ủng hộ thực tế
    if (HAS_ALLSTAR || HOST === 'fcpro.fconline.garena.vn') return null;
    const nA = normName(tA), nB = normName(tB);
    if (!nA || !nB) return null;
    for (const m of IC_EXPERT.matches) {
      if (icEq(nA, normName(m.a)) && icEq(nB, normName(m.b))) return { m: m, flipped: false };
      if (icEq(nA, normName(m.b)) && icEq(nB, normName(m.a))) return { m: m, flipped: true };
    }
    return null;
  }

  /* ============================================================
   * 5c) BẢNG PICK "CHUYÊN GIA / SIÊU MÁY TÍNH" (tra cứu web, cập nhật 22/09/2026 tối)
   *   Vòng bảng XONG: bảng C chốt VN (4đ) nhì bảng, UZB (9đ) nhất bảng.
   *   TỨ KẾT: TK1 25/9 12h00 UZB - Saudi | TK2 25/9 17h30 HÀN QUỐC - VIỆT NAM
   *           TK3 26/9 13h00 Nhất B - Nhì A | TK4 26/9 17h30 Nhất A - Nhì B
   *           BK 30/9, Chung kết 3/10.
   *   Nguồn: siêu máy tính BeSoccer, PredictNext, ChatGPT + báo thể thao VN.
   *   result: 'a' = đội a (trong bảng) thắng, 'b' = đội b thắng, 'draw' = hòa.
   *   Tool so tên đội hiển thị trong popup với bảng (không cần đúng thứ tự nhà/khách).
   *   Trận chưa có trong bảng -> chọn đội mạnh hơn theo thang tham chiếu EXPERT_POWER.
   * ============================================================ */
  const EXPERT = {
    updated: '22/09/2026',
    source: 'BeSoccer • PredictNext • ChatGPT • báo VN',
    champ: 'U23 Nhật Bản', // ứng cử viên vô địch: chủ nhà, ghi 9 bàn sau 2 trận vòng bảng, thắng cả 3 lần đối đầu gần nhất trước Thái Lan
    matches: [
      // ---- Lượt cuối vòng bảng (23/9) ----
      { a: 'Nhật Bản', b: 'Thái Lan', result: 'a', goal: 'over', note: '23/9: Nhật thắng 3 lần đối đầu gần nhất (1-0, 4-0, 1-0), ghi 9 bàn vòng bảng; 2 đội đã vào TK nên chơi cởi mở -> Trên' },
      { a: 'Trung Quốc', b: 'UAE', result: 'a', goal: 'under', note: '23/9: TQ 4đ cần điểm chắc vé, UAE đã bị loại (1đ); TQ chỉ thủng 1 bàn sau 2 trận' },
      { a: 'Iran', b: 'Triều Tiên', result: 'a', goal: 'under', note: '23/9: Iran thắng TQ 3-1 lượt 1, đang nhất bảng B; Triều Tiên chỉ ghi 1 bàn sau 2 trận' },
      { a: 'Kyrgyzstan', b: 'Hong Kong', result: 'b', goal: 'over', note: '23/9: chung bảng bế mạc (cả 2 bị loại), trận cởi mở; HK thủng ít hơn (7 so với 10) - 50-50, nghiêng nhẹ HK' },
      // ---- TỨ KẾT (25-26/9) ----
      { a: 'Uzbekistan', b: 'Saudi Arabia', result: 'a', goal: 'under', note: 'TK1 25/9: UZB toàn thắng 3 trận (5-1, 2-0, 2-0); Saudi nhì bảng D sau khi thua Hàn Quốc 0-2' },
      { a: 'Hàn Quốc', b: 'Việt Nam', result: 'a', goal: 'under', note: 'TK2 25/9: Hàn nhất bảng D (thắng Qatar 4-1, Saudi 2-0); VN vừa thua UZB 0-2 ở lượt cuối' },
      // ---- Các cặp khả dĩ TK3/TK4 (chốt sau 23/9) ----
      { a: 'Nhật Bản', b: 'Trung Quốc', result: 'a', goal: 'under', note: 'TK 26/9 (nếu ghép cặp): Nhật quá vượt trội; TQ thủng vỏn vẹn 1 bàn sau 2 trận -> Dưới' },
      { a: 'Nhật Bản', b: 'Iran', result: 'a', goal: 'under', note: 'TK 26/9 (nếu ghép cặp): nhất A vs nhì B cao nhất; Nhật ghi 9 bàn nhưng Iran thủ chắc -> Dưới' },
      { a: 'Trung Quốc', b: 'Thái Lan', result: 'b', goal: 'under', note: 'TK 26/9 (nếu ghép cặp): Thái ghi 8 bàn vòng bảng, nhỉnh hơn TQ về hàng công -> Thái thắng' },
      { a: 'Iran', b: 'Thái Lan', result: 'a', goal: 'under', note: 'TK 26/9 (nếu ghép cặp): Iran mạnh trọn vẹn hơn Thái, từng thắng TQ 3-1' },
      // ---- Bán kết / Chung kết (cặp khả dĩ có VN) ----
      { a: 'Việt Nam', b: 'Thái Lan', result: 'a', goal: 'under', note: 'BK 30/9 (nếu gặp): VN là ĐKVĐ ASEAN Cup 2026 (thắng Thái chung kết 4-2), cân bằng hơn thang sức mạnh' },
      { a: 'Việt Nam', b: 'Trung Quốc', result: 'a', goal: 'under', note: 'BK 30/9 (nếu gặp): VN nhỉnh hơn về đẳng cấp và kinh nghiệm knock-out' },
      { a: 'Việt Nam', b: 'Uzbekistan', result: 'b', goal: 'under', note: 'CK 3/10 (nếu gặp lại): UZB toàn thắng giải, vừa thắng VN 2-0 ở vòng bảng (22/9)' }
    ]
  };
  // Thang sức mạnh tham chiếu (0-100) cho trận chưa có trong bảng
  const EXPERT_POWER = {
    'nhat ban': 95, 'uzbekistan': 89, 'han quoc': 88, 'saudi arabia': 86, 'a rap xe ut': 86,
    'iran': 86, 'australia': 85, 'iraq': 84, 'qatar': 82, 'trung quoc': 80, 'jordan': 80,
    'uae': 79, 'indonesia': 78, 'thai lan': 78, 'viet nam': 77, 'oman': 77,
    'bahrain': 75, 'an do': 74, 'kuwait': 68, 'trieu tien': 69, 'malaysia': 66, 'philippines': 62,
    'hong kong': 60, 'hong kong trung quoc': 60, 'singapore': 60, 'myanmar': 58, 'kyrgyzstan': 57, 'campuchia': 52, 'pakistan': 55
  };
  function normName(s) {
    return String(s || '').toLowerCase()
      .replace(/đ/g, 'd')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/u\s*2\s*3|doi tuyen/g, ' ')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }
  function nameMatch(n1, n2) {
    if (!n1 || !n2) return false;
    if (n1 === n2) return true;
    const sh = n1.length <= n2.length ? n1 : n2;
    const lo = n1.length <= n2.length ? n2 : n1;
    if (sh.length < 3) return false;
    return lo.indexOf(sh) >= 0;
  }
  // Trả về {result:'a'|'draw'|'b' THEO THỨ TỰ teamA/teamB thực tế, goal, note, src}
  function expertPick(teamA, teamB) {
    const nA = normName(teamA), nB = normName(teamB);
    for (const m of EXPERT.matches) {
      const mA = normName(m.a), mB = normName(m.b);
      if (nameMatch(nA, mA) && nameMatch(nB, mB)) {
        return { result: m.result, goal: m.goal, note: m.note, src: 'bảng pick ' + EXPERT.updated };
      }
      if (nameMatch(nA, mB) && nameMatch(nB, mA)) {
        const flipped = m.result === 'a' ? 'b' : m.result === 'b' ? 'a' : 'draw';
        return { result: flipped, goal: m.goal, note: m.note, src: 'bảng pick ' + EXPERT.updated };
      }
    }
    const pA = EXPERT_POWER[nA], pB = EXPERT_POWER[nB];
    if (pA != null || pB != null) {
      return {
        result: (pA || 50) >= (pB || 50) ? 'a' : 'b', goal: 'under',
        note: 'đội mạnh hơn (' + (pA == null ? '?' : pA) + ' vs ' + (pB == null ? '?' : pB) + ')',
        src: 'thang sức mạnh tham chiếu'
      };
    }
    return null;
  }

  /* ============================================================
   * 6) TIỆN ÍCH DOM
   * ============================================================ */
  function visible(el) {
    if (!el || !el.getBoundingClientRect) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return false;
    const cs = W.getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    return true;
  }
  function classOf(el) {
    return (el && el.className && el.className.baseVal !== undefined)
      ? String(el.className.baseVal) : String((el && el.className) || '');
  }
  function isDisabled(el) {
    if (!el) return true;
    if (el.disabled === true) return true;
    if (el.getAttribute && el.getAttribute('aria-disabled') === 'true') return true;
    if (/(--)?disabled|\bdisable\b|is-disabled|btn-disable|btn--lock|loading|spinning|spining/i.test(classOf(el))) return true; // v1.1.0: + \bdisable\b (thangcap mid-spin) + loading/spinning
    return false;
  }
  // v1.9.6: VÙNG CẤM bấm của engine mở thẻ - khu DỰ ĐOÁN / BỘ TỨ SIÊU ĐẲNG / chân trang...
  // (fix IC26: engine mở thẻ từng bấm nhầm xuống cuối trang sau mỗi lượt mở)
  // v1.9.39 TCSS: modal chọn quà/đăng ký/vòng quay/quà đã nhận KHÔNG phải nút mở thẻ
  const OFFLIMIT_RE = /_predict|predict-|predict_|prediction|dreamTeam|dream-team|_tabs_|_shop_|_shop__|btn-code|footer|Footer|navbar|nav-|menu-|sidebar|modal-register-info|modal-drap-gift|modal-select|modal-spin-wheel|modal-received-gift|popup-select|_section2|_section3|_section4|_card-special|_section1__pay-buttons|_section1__voucher-box|_section1__currency-box/i; // v1.9.47: + ALLSTAR shop/code
  function offLimits(elm) {
    let p = elm, i = 0;
    while (p && p !== document.body && i++ < 12) {
      if (OFFLIMIT_RE.test(classOf(p) + ' ' + (p.id || ''))) return true;
      p = p.parentElement;
    }
    return false;
  }
  function textOf(el) {
    return (el && (el.innerText || el.textContent) || '').replace(/\s+/g, ' ').trim();
  }
  function fireClick(el) {
    try {
      el.dispatchEvent(new W.MouseEvent('pointerdown', { bubbles: true, cancelable: true }));
      el.dispatchEvent(new W.MouseEvent('mousedown', { bubbles: true, cancelable: true }));
      el.dispatchEvent(new W.MouseEvent('pointerup', { bubbles: true, cancelable: true }));
      el.dispatchEvent(new W.MouseEvent('mouseup', { bubbles: true, cancelable: true }));
    } catch (e) {}
    // v1.9.6 FIX IC26 "sau mỗi lần mở thẻ lại bị kéo xuống cuối trang bấm lung tung":
    // click vào <a href="#..."> phát sinh HÀNH VI MẶC ĐỊNH là NHẢY NEO -> trang tự
    // cuộn đi chỗ khác. Chặn hành vi mặc định TRƯỚC khi dispatch: site vẫn nhận đủ
    // sự kiện click (bubbles lên #root, React onClick vẫn chạy) nhưng trang KHÔNG bị
    // cuộn/nhảy nữa.
    try {
      if (el && el.tagName === 'A') {
        const h = el.getAttribute('href');
        if (!h || h.charAt(0) === '#' || /^javascript:/i.test(h)) {
          const sup = (ev) => { ev.preventDefault(); };
          el.addEventListener('click', sup, { once: true, capture: true });
          raw.st(() => { try { el.removeEventListener('click', sup, true); } catch (e2) {} }, 900);
        }
      }
    } catch (e) {}
    try { el.click(); } catch (eC) { console.error('[FCO fireClick]', eC); } // v1.9.30: throw ở đây từng làm đứt chuỗi mcStep -> MC.running kẹt
  }

  // Tìm popup/modal đang hiển thị (SweetAlert2 + modal thường)
  const MODAL_SCOPE_SEL = '.swal2-container, [class*="popup"], [class*="Popup"], [class*="modal"], [class*="Modal"], dialog[open]';
  function findPopup() {
    const swal = document.querySelector('.swal2-container .swal2-popup');
    if (swal && visible(swal)) return swal;
    // Modal "Trổ tài dự đoán" do engine DỰ ĐOÁN quản lý riêng - engine mở thẻ KHÔNG đụng vào
    const pm = document.querySelector(PRED_SEL.modal);
    const mm = document.querySelector('[class*="modal-missions"], .modal-mission'); // v1.8: + VQTG (khung NV là .modal-mission trực tiếp)
    // v1.9.4 IC26: các modal quản lý riêng (chọn VĐV, hướng dẫn, lịch sử, nhập code) -
    // engine mở thẻ KHÔNG được bấm vào/reload oan. CHỈ .modal-reward (quà quay) được đóng tự động.
    let icSkip = null;
    if (HAS_IC) {
      icSkip = Array.prototype.find.call(
        document.querySelectorAll('.modal-choose-players, .modal-history, .modal-rule, .modal-code'),
        visible) || null;
    }
    const list = document.querySelectorAll(MODAL_SCOPE_SEL);
    // v1.9.6 FIX IC26 "mỗi lần mở thẻ lại bị kéo xuống cuối trang bấm nhầm": chỉ nhận
    // POPUP THẬT (đúng là lớp phủ overlay/modal - ReactModal/Swal/dialog/fixed), bỏ qua
    // section thường ở cuối trang vắng mặt chữ "popup"/"modal" trong class -> hết bấm
    // nhầm nút "Nhận"/"Xác nhận" ở khu dưới trang. VQTG giữ hành vi cũ (popup quà đặc biệt).
    const strict = HOST !== 'vqtg.fconline.garena.vn';
    for (const c of list) {
      if (c.classList && c.classList.contains('swal2-container')) continue;
      if (pm && (c === pm || pm.contains(c) || c.contains(pm))) continue;
      if (mm && (c === mm || mm.contains(c) || c.contains(mm))) continue; // modal nhiệm vụ: quản lý riêng, KHÔNG tự đóng (v1.5 chống spam)
      if (icSkip && (c === icSkip || icSkip.contains(c) || c.contains(icSkip))) continue;
      if (typeof pgIsPredictModal === 'function' && pgIsPredictModal(c)) continue; // v1.9.46: mọi modal dự đoán do engine dự đoán quản lý riêng
      if (visible(c) && textOf(c).length > 0) {
        if (!strict) return c; // VQTG: giữ như bản cũ
        if (c.tagName === 'DIALOG') return c;
        // (1) nằm trong lớp phủ ReactModal/Swal -> popup thật
        if (c.closest && c.closest('[class*="ReactModal__Overlay"], .swal2-container')) return c;
        // (2) hoặc bản thân/cụ tổ có position:fixed và chiếm diện tích lớn (modal)
        let anc = c, k = 0, overlay = false;
        while (anc && anc !== document.body && k++ < 8) {
          if (W.getComputedStyle(anc).position === 'fixed') { overlay = true; break; }
          anc = anc.parentElement;
        }
        if (overlay) {
          const r2 = c.getBoundingClientRect();
          if (r2.width >= 260 && r2.height >= 130) return c;
        }
      }
    }
    return null;
  }
  // Nút xác nhận/đóng trong modal
  function findConfirmIn(scope) {
    if (!scope) return null;
    let nodes = scope.querySelectorAll('.swal2-confirm, button, a, [role="button"], [class*="btn"], [class*="Btn"]');
    for (const b of nodes) {
      if (!visible(b) || isDisabled(b)) continue;
      const t = textOf(b);
      if (b.classList && b.classList.contains('swal2-confirm') && (t === '' || !STOP_RE.test(t))) return b;
      if (CONFIRM_RE.test(t)) return b;
    }
    // Fallback: nút đóng kiểu chữ/X icon
    // v1.9.1 FIX (SKHT "không thể ấn thoát bảng nhiệm vụ"): nút X của SweetAlert2
    // (.swal2-close) có CHỮ "×" - không rỗng, không khớp CONFIRM_RE nên trước đây
    // KHÔNG BAO GIỜ được bấm. Bảng NV của SKHT là Swal CHỈ CÓ nút X (showConfirmButton:false)
    // -> kẹt mãi -> "popup kẹt" -> reload oan. Giờ nhận diện thẳng .swal2-close + chữ ×
    const closers = scope.querySelectorAll('.swal2-close, [class*="close"], [class*="Close"], [aria-label*="lose" i]');
    for (const b of closers) {
      if (!visible(b) || isDisabled(b)) continue;
      if (b.classList && b.classList.contains('swal2-close')) return b;
      const t = textOf(b);
      if (t === '' || CONFIRM_RE.test(t) || /^[×✕✖]$/.test(t)) return b;
    }
    return null;
  }

  // v1.9.37 SESSION-DEAD: text popup bao het phien (VD "THÔNG BÁO / An error occurred:
  // Unauthorized" khi token Garena het han) -> reload de dang nhap lai (MOI web, ke ca khi
  // engine du doan dang chay - noi do khong ai xu ly popup nay).
  // v1.9.39 DEAD-WATCH v2: CHỈ nhận nhóm "Lỗi hệ thống / phiên đăng nhập" (user chốt).
  // TUYỆT ĐỐI KHÔNG nhận câu chung chung ("Đã xảy ra lỗi", "Vui lòng thử lại sau", bảo trì/502/503)
  // -> tránh reload oan khi chỉ 1 request lỗi tạm.
  //   - DEAD_401_RE: mã 401/403 CHỈ tính khi đi kèm từ khoá lỗi/phiên (không bắt số 401/403 đơn lẻ).
  //   - "an error occurred" trần KHÔNG đủ: chỉ nhận khi kèm mã lỗi/ngữ cảnh phiên (xem cuối hàm).
  //   - "An error occurred: Unauthorized" vẫn true nhờ nhánh |unauthorized| riêng.
  const DEAD_401_RE = /\b(401|403)\b[^]{0,40}(error|unauthor|forbidden|denied|expired|lỗi|hết hạn|hết phiên|phiên|token|session)|(error|unauthor|forbidden|denied|expired|lỗi|hết hạn|code|status|mã)[^]{0,20}\b(401|403)\b/i;
  const DEAD_STRONG_RE = /hết phiên|phiên(?:\s+(?:đăng nhập|làm việc))?\s*(?:đã\s+|bị\s+)?(?:hết hạn|không tồn tại|không hợp lệ|đã kết thúc)|hết hạn phiên|đăng nhập lại|yêu cầu đăng nhập|session[\s_\-]*expired|your session has (been )?(expired|ended|invalidated)/i;
  function isDeadSessionText(t) {
    if (!t) return false;
    // v1.9.40 QA#3: BỎ "an error occurred" trần khỏi nhánh chính (bản cũ coi "An error occurred"
    // đơn độc là hết phiên -> reload oan mỗi khi site báo lỗi chung). Giờ "an error occurred" chỉ
    // tính KHI kèm từ khoá lỗi phiên (xem điều kiện KÉP ở cuối hàm).
    if (/unauthorized|unauthenticated|invalid (access |refresh )?token|token[ _\-]?(invalid|expired|hết hạn)|session[\s_\-]*(expired|invalid|ended|timeout)|your session has (been )?(expired|ended|invalidated)|log ?in again|please (re-?login|log ?in)|account[^]{0,20}log ?out|logged ?out/i.test(t)) return true;
    if (DEAD_STRONG_RE.test(t)) return true;
    if (/đăng xuất/i.test(t) || /đăng nhập lại/i.test(t)) return true;
    if (/\b(401|403)\b/.test(t) && DEAD_401_RE.test(t)) return true; // mã lỗi kèm ngữ cảnh lỗi/phiên
    // v1.9.39: "An error occurred" kèm MÃ LỖI in hoa (Unauthorized/Forbidden/Token Expired/Vui lòng
    // đăng nhập...) - như popup Garena; KHÔNG nhận "An error occurred" đơn độc.
    if (/an error occurred/i.test(t) && /unauthorized|unauthenticated|forbidden|token|expired|denied|phiên|đăng nhập/i.test(t)) return true;
    return false;
  }
  // v1.9.38 SESSION-DEAD v2 - watchdog TOÀN CỤC (độc lập hoàn toàn với AUTO/dự đoán):
  //   v1.9.37 chỉ kiểm tra popup TRONG nhánh AUTO của engine mở thẻ -> AUTO tắt là popup
  //   "An error occurred: Unauthorized" không ai xử lý (đúng cảnh user chụp ở FCPRO).
  //   deadFire: bấm XÁC NHẬN (nếu có) rồi TỰ RELOAD (sau ~500ms) để chạy lại chuỗi đăng nhập;
  //   đếm RIÊNG tối đa 6 lần/10 phút (không đụng quota reload-do-đơ) để phiên hỏng hẳn không lặp vô hạn.
  //   deadWatch: quét mỗi 400ms (boot: raw.si(deadWatch, 400)) - findPopup trước, rồi quét RỘNG
  //   theo class popup/modal/alert/toast/dialog + portal toastify/ant-message/notification/mui/
  //   Swal/notify/[aria-live]/[role=status] (bắt cả popup riêng của FCPRO mà findPopup bỏ sót do
  //   bộ lọc strict). BỎ QUA mọi node nằm TRONG panel của tool (#fco-ss-panel, [id^="fco-ss-"],
  //   .fco-al-badge, thẻ FCO-*) -> log lịch sử của chính tool có chữ "Unauthorized" KHÔNG bao
  //   giờ gây reload. v1.9.40: KHÔNG quét innerText toàn trang nữa (xem cuối deadWatch).
  //   Chống đốt trần: mỗi element chỉ deadFire 1 lần trong CÙNG một lần load (data-fco-dead);
  //   sau reload element biến mất, còn nếu popup VẪN còn (server hỏng thật) thì bộ đếm
  //   sessionStorage fco_ss_dead vẫn đếm tiếp ở lần load mới.
  const DEAD_MAX = 6;          // trần reload do hết phiên / 10 phút
  const DEAD_DELAY = 500;      // ms chờ trước khi reload
  // v1.9.40 QA#3: KHÔNG tham chiếu sessionStorage trần (nếu trang chặn storage -> ReferenceError,
  // luôn rơi vào catch -> box luôn reset -> TRẦN 6 LẦN KHÔNG BAO GIỜ CÓ TÁC DỤNG).
  function deadStore() {
    try { if (typeof sessionStorage !== 'undefined' && sessionStorage) return sessionStorage; } catch (eSS) {}
    return null;
  }
  function deadFire(node) {
    if (engine.reloading) return; // đang trong lệnh reload khác - không chồng lệnh
    const st = deadStore();
    let box = { n: 0, t: Date.now() };
    try { const rb = st ? st.getItem('fco_ss_dead') : null; if (rb) box = JSON.parse(rb); } catch (eDB) {}
    if (!box || typeof box.n !== 'number' || Date.now() - box.t > 10 * 60 * 1000) box = { n: 0, t: Date.now() };
    box.n++;
    try { if (st) st.setItem('fco_ss_dead', JSON.stringify(box)); } catch (eDS) {}
    if (box.n > DEAD_MAX) {
      // Quá trần: GIỮ popup cho user thấy mà tự xử lý (không bấm, không reload nữa)
      deadMarkNode(node);
      setStatus('Phiên hết hạn / lỗi đăng nhập: đã tự tải lại ' + DEAD_MAX + ' lần vẫn lỗi — bạn kiểm tra đăng nhập giúp.', 'bad');
      return;
    }
    deadMarkNode(node);
    try { const cf = findConfirmIn(node); if (cf) fireClick(cf); } catch (eDF) {} // đóng popup trước (một số trang đóng xong tự chuyển login)
    engine.reloading = true; // chặn dồn dập trong lúc chờ reload
    setStatus('Phiên đăng nhập hết hạn / lỗi đăng nhập — tự tải lại (lần ' + box.n + '/' + DEAD_MAX + ') để đăng nhập lại...', 'bad');
    addLog('Phiên đăng nhập hết hạn / lỗi đăng nhập — tự tải lại (lần ' + box.n + '/' + DEAD_MAX + ').', 'bad');
    raw.st(() => { location.reload(); }, DEAD_DELAY); // v1.9.39: 800ms -> 500ms (user chốt "reload nhanh")
  }
  const DEAD_SCAN_SEL = '[class*="popup"], [class*="Popup"], [class*="modal"], [class*="Modal"], [class*="alert"], [class*="Alert"], [class*="toast"], [class*="Toast"], [class*="Toastify"], [class*="ant-message"], [class*="ant-notification"], [class*="notification"], [class*="Notification"], [class*="MuiSnackbar"], [class*="MuiAlert"], [class*="Swal"], [class*="swal"], [class*="notify"], [class*="Notify"], [aria-live], [role="status"], [role="dialog"], [role="alert"], dialog[open], .swal2-container';
  // Node thuộc PANEL/LOG CỦA CHÍNH TOOL -> không bao giờ đọc (bug thật: log in chữ "Unauthorized").
  function deadOwnUI(n) {
    let p = n, k = 0;
    while (p && p.nodeType === 1 && p !== document.body && p !== document.documentElement && k++ < 12) {
      const tag = String(p.tagName || '').toUpperCase();
      const id = p.id || '';
      const cn = ' ' + (p.className || '') + ' ';
      // v1.9.40 QA#3: id/class ui của tool -> LUÔN là tool (dù node rỗng).
      if (id === 'fco-ss-panel' || id.indexOf('fco-ss-') === 0) return true;
      if (cn.indexOf(' fco-al-badge ') >= 0 || cn.indexOf(' fco-ss-') >= 0) return true;
      // Thẻ FCO-* (FCO-PANEL, FCO-BUBBLE, FCO-HIST...): bản cũ chỉ so đúng 'FCO-PANEL'. Nhưng
      // thẻ FCO-* RỖNG (không có chữ) chỉ là vỏ bọc/neo - nếu coi cả nhánh là "tool" thì thông báo
      // THẬT của site đặt cạnh nó bị bỏ qua. Vì vậy: chỉ coi là tool khi bản thân/tiền tố FCO-*
      // CÓ chữ.
      if (tag.indexOf('FCO-') === 0 && (String(p.textContent || '').trim() !== '')) return true;
      p = p.parentElement;
    }
    return false;
  }
  // Đã deadFire trên CHÍNH element này trong lần load hiện tại -> không đếm lại (trần 6 không bị đốt).
  function deadMarkNode(c) {
    try { if (c && c.setAttribute) c.setAttribute('data-fco-dead', '1'); } catch (eDMK) {}
  }
  function deadMarked(c) {
    try { return !!(c && c.getAttribute && c.getAttribute('data-fco-dead') === '1'); } catch (eDM) { return false; }
  }
  // v1.9.39 DEAD-WATCH v2: popup báo lỗi "hết phiên / lỗi đăng nhập" (Unauthorized, 401/403 kèm
  // ngữ cảnh, token/session expired, đăng xuất, đăng nhập lại...) -> deadFire tự reload sau ~500ms,
  // tối đa DEAD_MAX = 6 lần/10 phút. KHÔNG nhận câu chung chung ("Đã xảy ra lỗi", "Vui lòng thử
  // lại sau", bảo trì/502/503). Chỉ đọc THÔNG BÁO (findPopup + DEAD_SCAN_SEL), bỏ node UI của tool.
  function deadWatch() {
    // v1.0.8: không tự bấm popup hay tự reload khi người dùng chưa bật AUTO / AUTO SỰ KIỆN FCO / DỰ ĐOÁN
    if (!isAutoWorkAllowed() && !S.predOn) return;
    if (engine.reloading) return; // đang trong lệnh reload khác - không chồng lệnh
    let hit = null;
    try { hit = findPopup(); } catch (eFP38) {}
    if (hit && !deadOwnUI(hit) && !deadMarked(hit) && isDeadSessionText(textOf(hit))) { deadFire(hit); return; }
    let nodes = null;
    try { nodes = document.querySelectorAll(DEAD_SCAN_SEL); } catch (eQS38) { return; }
    if (!nodes || !nodes.length) return; // không có popup/toast nào -> KHÔNG có thông báo để đọc
    const cap = Math.min(nodes.length, 100); // chặn trần để không lag trang nặng
    for (let i = 0; i < cap; i++) {
      const c = nodes[i];
      if (!visible(c)) continue;
      if (deadOwnUI(c)) continue; // log/panel của tool -> bỏ qua tuyệt đối
      if (deadMarked(c)) continue;
      const t = textOf(c);
      if (!t || t.length > 400) continue; // popup nhỏ; bỏ qua khối nội dung lớn (tránh dương tính giả)
      if (isDeadSessionText(t)) { deadFire(c); return; }
    }
    // v1.9.40 QA#3: ĐÃ BỎ "tầng 3" (quét innerText TOÀN TRANG). Lý do (đo thật, test D3):
    //   - text cả trang luôn chứa cả LOG CỦA TOOL ("Phiên đăng nhập hết hạn… / Unauthorized"),
    //     bộ gỡ UI (cloneNode) không chạy trên mọi DOM -> trang nào cũng khớp -> reload VÔ HẠN
    //     (chỉ bị chặn bởi trần 6 lần/10 phút, rồi treo "kiểm tra đăng nhập" dù phiên còn sống);
    //   - trái yêu cầu "chỉ reload khi có THÔNG BÁO lỗi": không có popup/toast = không có thông báo.
    // Tầng 1 (findPopup) + tầng 2 (DEAD_SCAN_SEL: popup/modal/alert/toast/notification/aria-live/
    // role=status|alert|dialog) đã phủ mọi thông báo thực tế của site.
  }

    /* ---- v1.9.43 POPUP GATE: LUÔN GIỮ AUTO - GẶP POPUP THÌ TỰ ĐÓNG ----
     YÊU CẦU NGƯỜI DÙNG (24/10, ảnh mới nhất): "luôn giữ auto mặc kệ mọi thông báo
     (nếu còn lượt, tự tắt popup rồi quay cho hết lượt)".
     Hành vi:
       - Thấy popup/thông báo -> PG.blocked = true (engine KHÔNG bấm nút quay tick đó)
         + TỰ BẤM ĐÓNG popup (nút X/Đóng -> overlay -> ESC). AUTO **KHÔNG bị tắt**.
       - Popup biến mất -> tick sau engine quay tiếp với đúng AUTO cũ.
       - Ngoại lệ dừng hẳn: popup chứa STOP_RE (hết lượt/không đủ lượt...) -> stopAuto,
         vì "nếu còn lượt" mới quay. SKHT miễn: luật SKHT giữ AUTO chờ ngày mai.
       - Phiên chết (Unauthorized/token) -> 'dead', nhường deadWatch reload ~0.5s.
     Ưu tiên: SESSION-DEAD > BẢNG NHIỆM VỤ (tool tự mở) > POPUP GATE > engine. */
  const POPUP_GATE_SEL = '.ReactModal__Overlay, .ReactModal__Content, [role="dialog"], [role="alertdialog"], dialog[open], .swal2-container, .swal2-popup, .modal-dialog, .modal.show, .modal.in, .ant-modal-wrap, .ant-modal, .MuiDialog-root, .MuiModal-root, .el-dialog__wrapper, .v-modal, .v-dialog__content, .cdk-overlay-container .cdk-overlay-pane, [class*="popup"], [class*="Popup"], [class*="modal"], [class*="Modal"], .swal2-toast, [class*="toast"], [class*="Toast"], [role="alert"], [role="status"]';
  // UI của CHÍNH TOOL -> không phải popup của site.
  const PG_OWN_RE = /^(fco-ss-panel|fco-al-badge)|^fco-ss-|^FCO-/;
  // Tooltip / menu / dropdown: không phải popup chặn thao tác.
  const PG_SKIP_SEL = '.react-tooltip, [data-tooltip-id], [role="menu"], [role="listbox"], [role="tooltip"], [role="log"]';
  // Bảng nhiệm vụ (tool tự mở để CHECK NV) -> không phải popup của site.
  const PG_MISSION_SEL = '.modal-mission, [class*="modal-mission"], .popup-mission, [class*="popup-mission"], .modal-missions';
  // v1.9.42 TCSS: popup KẾT QUẢ (quà đã nhận / jackpot) - theo bundle index-Dnwat2Pt.js chúng
  // KHÔNG có nút X, CHỈ đóng được bằng ESC hoặc click overlay (ReactModal onRequestClose).
  // Nếu để cổng popup bắt chúng -> AUTO tắt + tcssTick bị chặn ở guard PG.blocked -> popup
  // kẹt VĨNH VIỄN (đúng lỗi user báo "tool không tắt được popup TCSS"). Vì vậy cổng BỎ QUA
  // 3 loại này để tcssTick tự đóng; mọi popup khác vẫn tắt AUTO như quy định.
  // (v1.9.42: .modal-drap-gift KHÔNG tồn tại trong build TCSS hiện tại - nhánh "tự chọn quà"
  //  trong tcssTick là dead code; modal chọn quà thật là .modal-select ở index-B58HZN4U.js
  //  và LUÔN thủ công. Chỉ miễn 3 popup KẾT QUẢ bên dưới.)
  // v1.9.43: thêm 3 modal NGƯỜI DÙNG phải tự chọn -> gate KHÔNG được ESC/đóng hộ:
  //   .modal-select / .popup-select = quà tích lũy (đóng là mất lượt chọn),
  //   .modal-spin-wheel = vòng quay Vé (quyết định tiêu Vé).
  // 3 modal kết quả (quà đã nhận / jackpot) thì tcssTick tự đóng (xem nhánh (e)).
  const PG_TCSS_RESULT_SEL = '.modal-received-gift, .modal-received-gifts, .modal-jackpot, .modal-select, .popup-select, .modal-spin-wheel, .modal-drap-gift';
  const PG_TOAST_RE = /toast/i;
  const PG_CLOSE_RE = /^(×|✕|✖|x|X|Đóng|Đóng lại|Close|close|OK|Ok|ok|Huỷ|Hủy|Cancel)$/;
  // v2.1.4: Nhận diện thông báo lỗi/hệ thống/hết lượt AN TOÀN để tự bấm XÁC NHẬN/Đóng ngay cả khi AUTO đang tắt (0 lượt)
  const PG_DANGER_CONFIRM_RE = /(?:\b\d+\s*(?:fc|mc)\b|trả phí|tiêu\s|trừ\s|mua\s|đổi quà|đổi điểm|bình chọn|dùng\s+\d+\s+phiếu|chắc chắn với dự đoán|dự đoán|chọn gói|chọn quà|chọn khung|vô địch|không thể thay đổi|không thể đổi legend|lựa chọn huyền thoại|ủng hộ legend|chọn 1 thẻ|xác nhận thông tin|mã qr|xác nhận đổi|xác nhận mua|xác nhận quay|tốn\s+\d+)/i;
  const PG_SAFE_DISMISS_RE = /\[error[^\]]*\]|\berror[_-][a-z0-9_-]+\b|không thể thực hiện|chưa thể thực hiện thao tác|thao tác trước chưa xong|hệ thống đang bận|mất kết nối tới máy chủ|vui lòng thử lại|thử lại sau|đã xảy ra lỗi|có lỗi xảy ra|lỗi hệ thống|lỗi kết nối|lỗi máy chủ|máy chủ bận|thất bại|không thành công|không hợp lệ|thao tác quá nhanh|quá nhiều yêu cầu|too many requests|rate limit|bad request|server error|not found|timeout|hết thời gian|quá thời gian|chưa đến thời gian|chưa đến giờ|chưa mở|vòng quay chưa mở|sẽ được mở vào|chưa bắt đầu|thời gian làm nhiệm vụ đã kết thúc|sự kiện đã kết thúc|đã kết thúc|đã hết hạn|bảo trì|chưa tạo (?:đội|hlv|nhân vật)|chưa có nhân vật|chưa được cấp quyền|chưa đăng nhập vào game|đăng nhập vào game để tạo hlv|chưa liên kết|vui lòng liên kết tài khoản|đã liên kết với 1 tài khoản khác|đã được liên kết với tài khoản khác|người chơi không hoạt động|không tìm thấy user|không tìm thấy tài khoản|không tìm thấy|không đủ (?:lượt|điều kiện)|không có lượt|hết lượt|đạt giới hạn|giới hạn lượt|đã nhận rồi|đã nhận trước đó|không thể nhận|không được tham gia[n]?|chưa hoàn thành hết nhiệm vụ|nhận quà thành công|nhận thêm\s+\d+\s+lượt|nhận điểm thành công|nhận đủ điểm trong ngày|nhận điểm tối đa trong tuần|chọn câu lạc bộ yêu thích thành công|đã hoàn thành nhiệm vụ|cập nhật.*thành công|hoàn thành nhiệm vụ|chưa hoàn thành|vui lòng kiểm tra/i;
  function isSafeAutoDismissPopup(text, el) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    if (!t) return false;
    if (typeof isDeadSessionText === 'function' && isDeadSessionText(t)) return false;
    // v2.2.3 FIX DCSS: .popup-tactic-notice ("Bạn đang có N lượt nhận Thẻ Chiến Thuật. Hãy mở Góc Chiến Thuật để chọn quà nhé!")
    // chỉ là thông báo nhắc nhở (không tiêu tài nguyên), trước đây bị chặn oan vì chứa chữ "chọn quà".
    if (HOST === 'dcss.fconline.garena.vn') {
      let isTacticNotice = /thẻ chiến thuật.*góc chiến thuật|không hiển thị lại trong hôm nay/i.test(t);
      try {
        if (!isTacticNotice && el && ((el.matches && el.matches('.popup-tactic-notice')) || (el.querySelector && el.querySelector('.popup-tactic-notice')))) {
          isTacticNotice = true;
        }
      } catch (eTN) {}
      if (isTacticNotice) return true;
    }
    if (PG_DANGER_CONFIRM_RE.test(t)) return false;
    if (HOST === 'qbv.fconline.garena.vn' && /phiếu|điểm/i.test(t)) return false;
    if (HOST === 'legends.fconline.garena.vn' && /lựa chọn huyền thoại|ủng hộ legend|không thể đổi legend|chọn 1 thẻ|chọn 1 cầu thủ|xác nhận thông tin|mã qr|đổi quà/i.test(t)) return false;
    if (HOST === 'bilac.fconline.garena.vn' && /lịch sử/i.test(t) && !/chúc mừng|bạn đã nhận được/i.test(t)) return false;
    if (IS_TCSS_TPL && el) {
      try {
        if ((el.matches && el.matches(PG_TCSS_RESULT_SEL)) || (el.closest && el.closest(PG_TCSS_RESULT_SEL))) return false;
      } catch (eSD1) {}
    }
    if (HOST === 'xmas.fconline.garena.vn') {
      if (/mua\s*gói|dùng\s*ngay|phiếu\s*giảm\s*giá|holiday\s*shop|tiêu\s*bp/i.test(t)) return false;
      try {
        if (el && ((el.matches && el.matches('[class*="modal-confirm-buy"], [class*="modal-buy-pack"], [class*="modal-voucher-received"]')) || (el.querySelector && el.querySelector('[class*="modal-confirm-buy"], [class*="modal-buy-pack"], [class*="modal-voucher-received"]')))) return false;
      } catch (eSDX) {}
    }
    return STOP_RE.test(t) || PG_SAFE_DISMISS_RE.test(t);
  }
  // v2.2.2 FIX GỐC ĐƠ POPUP "CHÚC MỪNG / BẠN ĐÃ NHẬN ĐƯỢC / [XÁC NHẬN]" KHI LƯỢT CUỐI VỀ 0:
  // Trên LEGENDS (và nhiều sự kiện SweetAlert2), state lượt tụt về 0 TRƯỚC khi popup thưởng lượt cuối
  // (hoặc chuỗi BINGO! / mốc thưởng nối tiếp) kịp hiện -> cổng autoTurns tắt S.autoOn=false trước ->
  // popup chỉ có nút XÁC NHẬN bị treo vĩnh viễn và khóa chuyển web.
  // Hàm isSafeRewardPopup() CHỈ chấp nhận popup thông báo nhận thưởng thuần (KHÔNG có nút Hủy/Cancel,
  // KHÔNG khớp bất kỳ từ khóa tiêu FC/MC / đổi quà / bình chọn / chọn gói / chọn Huyền Thoại / mã QR nào).
  const PG_REWARD_POPUP_RE = /(?:chúc mừng|bạn đã nhận được|phần thưởng|quà đã nhận|nhận thành công|bingo!)/i;
  const PG_REWARD_DOM_SEL = '.result-reward, .result-rewards, .popup-rewards, .spin-reward, .modal-reward, .modal-received-gift, .modal-received-gifts, .modal-jackpot, [class*="modal-single-gift"], [class*="modal-received-gifts"]';
  const PG_CANCEL_BTN_RE = /^(hủy|huỷ|cancel|không|quay lại|từ chối|đóng lại)$/i;
  function hasVisibleCancelBtn(el) {
    if (!el || !el.querySelectorAll) return false;
    try {
      const btns = el.querySelectorAll('.swal2-cancel, .swal2-deny, button, a, [role="button"]');
      const cap = Math.min(btns.length, 20);
      for (let i = 0; i < cap; i++) {
        const b = btns[i];
        if (!visible(b) || isDisabled(b)) continue;
        if (b.classList && (b.classList.contains('swal2-cancel') || b.classList.contains('swal2-deny'))) return true;
        const bt = String(textOf(b) || '').trim();
        if (bt && PG_CANCEL_BTN_RE.test(bt)) return true;
      }
    } catch (eCB) {}
    return false;
  }
  function isSafeRewardPopup(text, el) {
    const t = String(text || '').replace(/\s+/g, ' ').trim();
    if (!t) return false;
    if (typeof isDeadSessionText === 'function' && isDeadSessionText(t)) return false;
    if (PG_DANGER_CONFIRM_RE.test(t)) return false;
    if (IS_TCSS_TPL) return false;
    if (HOST === 'xmas.fconline.garena.vn') {
      if (/mua\s*gói|dùng\s*ngay|phiếu\s*giảm\s*giá|để\s*sau/i.test(t)) return false;
      try {
        if (el && ((el.matches && el.matches('[class*="modal-confirm-buy"], [class*="modal-buy-pack"], [class*="modal-voucher-received"]')) || (el.querySelector && el.querySelector('[class*="modal-confirm-buy"], [class*="modal-buy-pack"], [class*="modal-voucher-received"]')))) return false;
      } catch (eRX) {}
    }
    if (HOST === 'legends.fconline.garena.vn' && /lựa chọn huyền thoại|ủng hộ legend|không thể đổi legend|chọn 1 thẻ|chọn 1 cầu thủ|xác nhận thông tin|mã qr|đổi quà/i.test(t)) return false;
    if (HOST === 'bilac.fconline.garena.vn' && /lịch sử/i.test(t) && !/chúc mừng|bạn đã nhận được/i.test(t)) return false;
    if (HOST === 'typhu.fconline.garena.vn') {
      if (/chọn quà|thẻ cơ hội/i.test(t)) return false;
      try {
        if (el && ((el.matches && el.matches('.modal-drap-gift')) || (el.querySelector && el.querySelector('.modal-drap-gift')))) return false;
      } catch (eRT) {}
    }
    if (el && hasVisibleCancelBtn(el)) return false;
    let hasRewardDom = false;
    try {
      if (el) {
        hasRewardDom = !!((el.matches && el.matches(PG_REWARD_DOM_SEL)) || (el.querySelector && el.querySelector(PG_REWARD_DOM_SEL)));
      }
    } catch (eRD) {}
    if (HOST === 'qbv.fconline.garena.vn') {
      if (/phiếu|điểm/i.test(t) && !hasRewardDom) return false;
      return hasRewardDom;
    }
    return hasRewardDom || PG_REWARD_POPUP_RE.test(t);
  }
  function pgDismissSafeConfirm(el) {
    if (!el) return false;
    const nowC = Date.now();
    if (el.__fcoSafeCloseAt && (nowC - el.__fcoSafeCloseAt) < 380) return true;
    el.__fcoSafeCloseAt = nowC;
    el.__fcoSafeTries = (el.__fcoSafeTries || 0) + 1;
    try {
      const cf = findConfirmIn(el);
      if (cf && visible(cf) && !isDisabled(cf) && el.__fcoSafeTries <= 3) {
        fireClick(cf);
        return true;
      }
    } catch (eDC) {}
    return pgClosePopup(el);
  }
  const PG = {
    at: 0,          // throttle 400ms
    lastEl: null,   // popup đã ghi log lần trước
    holdUntil: 0,   // cửa sổ 60s cho cổng autoTurns (chỉ khi hết lượt/lỗi, không phải popup)
    blocked: false, // ĐANG có popup -> engine KHÔNG bấm nút quay tick này (chờ gate đóng)
    kind: '',       // loại popup đã phát hiện lần cuối
    noResume: false,// hết lượt -> không tự bật lại nữa (chỉ bật tay)
    finds: 0,       // đếm số lần phát hiện popup (QA)
    closers: new WeakSet(), // nút đã bấm để đóng popup này (chống bấm lặp vô hạn)
    beat: 0,        // nhịp đóng: luân phiên nút X -> overlay -> ESC
    closeAt: 0,     // throttle bấm đóng (450ms)
    triesEl: null,  // popup đang đếm số lần thử đóng
    tries: 0,       // số lần đã thử đóng popup đó (nhường engine sau 10 lần)
  };
  /* v1.9.43 TỰ ĐÓNG POPUP (user 24/10: "luôn giữ auto mặc kệ mọi thông báo - nếu còn lượt
     thì tự tắt popup rồi quay cho hết lượt"). Thứ tự an toàn:
       1) nút X / "Đóng" / [data-dismiss=modal]  -> bấm (mọi site)
       2) nút xác nhận OK  -> CHỈ site khác TCSS (TCSS "Xác nhận" có thể là quay FC/MC)
       3) click overlay -> ESC (ReactModal onRequestClose)
     Mỗi nút chỉ bấm 1 lần (WeakSet) để không spam. */
  function pgClosePopup(el) {
    if (!el) return false;
    // v2.1.8 LEGENDS: KHÔNG tự đóng/bấm popup chọn Team Hazard/Gerrard, chọn 1 thẻ VN +1 hoặc đăng ký vé QR
    if (HOST === 'legends.fconline.garena.vn') {
      const lt = textOf(el);
      if (/lựa chọn huyền thoại|ủng hộ legend|không thể đổi legend|chọn 1 thẻ|xác nhận thông tin|mã qr|đổi quà/i.test(lt)) {
        return false;
      }
    }
    // v1.0.3 EPL: KHÔNG đóng ngang modal bắt buộc .modal-team ("Lựa chọn đội bóng yêu thích") hoặc Swal xác nhận CLB -> nhường eplTeamTick tự chọn & xác nhận
    if (HOST === 'epl.fconline.garena.vn') {
      try {
        if ((el.matches && el.matches('.modal-team')) || (el.closest && el.closest('.modal-team')) || (el.querySelector && el.querySelector('.modal-team'))) return false;
      } catch (ePGe1) {}
      if (/lựa chọn đội bóng yêu thích|chắc chắn chọn clb/i.test(textOf(el))) return false;
    }
    try { extractPopupRewards(el); } catch (ePR) {} // v1.9.46: luôn ghi lịch sử phần thưởng TRƯỚC khi Popup Gate đóng popup
    const nowClose = Date.now();
    // Chờ animation/timer đóng (VD: ALLSTAR .swing-out-top-bck + setTimeout 300ms) hoàn tất trước khi bấm tiếp
    if (el.__fcoCloseAt && (nowClose - el.__fcoCloseAt) < 420) return true;
    let btn = null;
    try {
      const list = el.querySelectorAll('.swal2-close, a.close, button.close, [class*="close"], [class*="Close"], [data-dismiss="modal"], [aria-label*="lose" i], [aria-label*="Đóng"], [aria-label*="đóng"]');
      const cap = Math.min(list.length, 25);
      for (let i = 0; i < cap; i++) {
        const b = list[i];
        if (!visible(b) || isDisabled(b) || PG.closers.has(b)) continue;
        // Nhận nút đóng THẬT: dấu × / chữ Đóng / data-dismiss / aria-label Close / <a class="close"> / <button class="close">
        const t = String(textOf(b) || '').trim();
        const okTxt = /^(×|✕|✖|x|X|Đóng|Đóng lại|Close|close)$/.test(t);
        const okAttr = !!(b.matches && b.matches('.swal2-close, [data-dismiss="modal"], [aria-label*="lose" i], [aria-label*="Đóng"], [aria-label*="đóng"]'));
        const okIconClose = !!(b.matches && b.matches('a.close, button.close, [class*="modal"] a[class*="close"], [class*="modal"] button[class*="close"]') && t === '');
        if (!okTxt && !okAttr && !okIconClose) continue;
        btn = b; break;
      }
    } catch (ePC1) {}
    // v1.9.43: KHÔNG bấm nút "Xác nhận/OK" của site khi tự đóng hộ - trên vài sự kiện nút đó
    // là mua/quay FC-MC. Chỉ nút X/Đóng -> overlay -> ESC (ESC = huỷ an toàn mọi nơi).
    if (btn && visible(btn) && !isDisabled(btn)) {
      try { PG.closers.add(btn); } catch (ePC3) {}
      el.__fcoCloseAt = nowClose;
      fireClick(btn);
      return true;
    }
    // Không có nút đóng (hoặc nút đã bấm mà modal vẫn mở): luân phiên overlay -> ESC
    el.__fcoCloseAt = nowClose;
    PG.beat = (PG.beat || 0) + 1;
    if (PG.beat % 2 === 1) {
      let ov = null;
      try { ov = el.closest('.ReactModal__Overlay, [class*="overlay" i], [class*="backdrop" i], [class*="mask" i], [class*="Overlay" i], [class*="Backdrop" i]'); } catch (ePC4) {}
      if (ov && visible(ov)) { fireClick(ov); return true; }
    }
    try { sendEsc(); } catch (ePC5) {}
    return true;
  }
  function pgOwn(el) {
    let p = el, k = 0;
    while (p && (p.nodeType == null || p.nodeType === 1) && k++ < 12) {
      try {
        const tag = String(p.tagName || '').toUpperCase();
        if (PG_OWN_RE.test(String(p.id || '')) || PG_OWN_RE.test(tag)) return true;
        if (p.classList && (p.classList.contains('fco-al-badge') || p.classList.contains('fco-ss-panel'))) return true;
      } catch (ePG1) {}
      p = p.parentElement;
    }
    return false;
  }
  // ĐANG HIỆN: có hộp, không display:none / visibility:hidden / opacity 0.
  function pgVisibleOverlay(el) {
    if (!el || !el.getBoundingClientRect) return false;
    try {
      const cs = W.getComputedStyle(el) || {};
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') return false;
      if (el.getAttribute && el.getAttribute('aria-hidden') === 'true') return false;
      const r = el.getBoundingClientRect();
      return !!(r && r.width > 0 && r.height > 0);
    } catch (ePG2) { return false; }
  }
  // Bảng nhiệm vụ: bỏ cả chính node VÀ tổ tiên/con của nó (overlay cha bao ngoài bảng NV
  // KHÔNG được coi là popup - nếu không thì tool tự mở bảng NV -> tự tắt AUTO).
  function pgIsMission(el) {
    try {
      if (el.closest && el.closest(PG_MISSION_SEL)) return true;
      if (el.querySelector && el.querySelector(PG_MISSION_SEL)) return true;
    } catch (ePG3) {}
    return false;
  }
  // Popup/thông báo THẬT của site. Bỏ: UI tool, tooltip/menu, bảng NV, và mọi
  // [class*="popup"/"modal"] không đủ hình dạng overlay (tránh bắt nhầm khối trang trí).
  // v1.9.46 FIX GỐC "Mở bảng dự đoán rồi thoát":
  // Nhận diện mọi modal dự đoán (.modal-predict-match, .modal-choose-players, .modal-players,
  // ReactModal dự đoán trận/cầu thủ/Big6/TOTW) và hộp thoại xác nhận dự đoán để Popup Gate
  // TUYỆT ĐỐI KHÔNG tự bấm nút X / ESC đóng ngang hoặc khóa PG.blocked làm đơ predTick!
  const PG_PRED_MODAL_SEL = '.modal-predict-match, .modal-choose-players, .modal-players, [class*="modal-predict"], [class*="predict-popup"], [class*="predict-modal"], [class*="choose-players"], [class*="predict-area"], .selection--mvp';
  function pgIsPredictEngineActive() {
    return !!(HAS_PRED && (
      S.predOn ||
      (typeof PRED !== 'undefined' && PRED.busy) ||
      (typeof EPLP !== 'undefined' && EPLP.mode !== 'idle') ||
      (typeof ICP !== 'undefined' && ICP.mode !== 'idle') ||
      (typeof QBV !== 'undefined' && (S.qbvVote || QBV.manualRun))
    ));
  }
  function pgIsPredictModal(el) {
    if (!el || el === document.body || el === document.documentElement) return false;
    try {
      const t = textOf(el);
      if (typeof isDeadSessionText === 'function' && isDeadSessionText(t)) return false;
      if (el.matches && el.matches(PG_PRED_MODAL_SEL)) return true;
      if (el.closest && el.closest(PG_PRED_MODAL_SEL)) return true;
      if (el.querySelector && el.querySelector(PG_PRED_MODAL_SEL)) return true;
      // Kiểm tra ReactModal / dialog chứa nội dung form dự đoán trận / chọn cầu thủ / chọn đội
      const cls = classOf(el);
      const isDialogOrOverlay = /ReactModal|modal|popup|dialog/i.test(cls) || (el.getAttribute && el.getAttribute('role') === 'dialog');
      if (isDialogOrOverlay && /dự đoán|man of the match|chọn mvp|mvp trận|chọn cầu thủ|chọn vđv|ngôi sao hy vọng|điểm dự đoán|số bàn thắng|tỷ lệ bình chọn|bình chọn cầu thủ/i.test(t)) {
        // Loại trừ popup thông báo hết lượt mở thẻ của vòng quay chính
        if (!STOP_RE.test(t)) return true;
      }
      // Khi engine dự đoán đang chạy, miễn trừ luôn hộp thoại SweetAlert2 xác nhận cược / chỉnh điểm / báo thành công dự đoán
      if (pgIsPredictEngineActive()) {
        const isSwal = (el.classList && (el.classList.contains('swal2-popup') || el.classList.contains('swal2-container'))) ||
                       !!(el.closest && el.closest('.swal2-container'));
        if (isSwal && /dự đoán|chắc chắn|lựa chọn|tối thiểu|tối đa|chia hết|vượt quá số điểm|ngôi sao|thành công|bình chọn|phiếu|vđv/i.test(t)) {
          return true;
        }
      }
    } catch (ePM) {}
    return false;
  }

  function pgIsPopup(el) {
    if (!pgVisibleOverlay(el)) return false;
    if (pgOwn(el)) return false;
    if (pgIsMission(el) || pgIsPredictModal(el)) return false;
    // v1.9.42/v2.2.1/v1.1.0 TCSS/THANGCAP/NCSS/DCSS: popup kết quả không có nút đóng -> để tcssTick/ncssTick xử lý (xem PG_TCSS_RESULT_SEL).
    if (IS_TCSS_TPL || IS_NCSS_TPL) {
      try { if (el.closest && el.closest(PG_TCSS_RESULT_SEL)) return false; } catch (ePGc1) {}
      try { if (el.querySelector && el.querySelector(PG_TCSS_RESULT_SEL)) return false; } catch (ePGc2) {}
    }
    // v1.9.46 FIX NCSS/DCSS ĐƠ TRANG: TourGuide (.tg-dialog / .fco-tour) KHÔNG được làm khóa Popup Gate; tự bấm "Bỏ qua" và gỡ ngay
    try {
      if ((el.matches && el.matches('.tg-dialog, .fco-tour, .tg-backdrop, .fco-tour-backdrop')) ||
          (el.closest && el.closest('.tg-dialog, .fco-tour'))) {
        if (typeof ncssKillTour === 'function') ncssKillTour();
        return false;
      }
    } catch (ePGtg) {}
    if (IS_NCSS_TPL) {
      try {
        if (el.closest && el.closest('[class*="card-special"], [class*="modal-special"], [class*="modal-select"]')) return false;
        const nt = textOf(el);
        if (/chọn 1 trong 3|thẻ cơ hội|thẻ khí vận/i.test(nt)) return false;
        if (/tuyển chọn siêu sao/i.test(nt) && !/chúc mừng|bạn (?:đã )?nhận được/i.test(nt)) return false;
      } catch (ePGnc) {}
    }
    // v2.2.1 LEGENDS: miễn trừ 3 modal chọn Huyền Thoại / Xác nhận Legend / Chọn 1 cầu thủ VN LM (+1) để legendsTick tự xử lý
    if (HOST === 'legends.fconline.garena.vn') {
      try {
        if (el.querySelector && el.querySelector('[data-testid="legend-confirm"], [data-testid="player-claim"], [role="radiogroup"][aria-label="Chọn Legend"], [role="radiogroup"][aria-label="Chọn 1 cầu thủ"], [role="radio"][data-testid^="legend-"]')) {
          return false;
        }
        const lt2 = textOf(el);
        if (/lựa chọn huyền thoại|ủng hộ legend|không thể đổi legend|chọn 1 cầu thủ trong line-up|chọn 1 thẻ/i.test(lt2)) {
          return false;
        }
      } catch (ePGlg) {}
    }
    // v1.0.3 EPL: miễn trừ modal bắt buộc .modal-team ("Lựa chọn đội bóng yêu thích", onRequestClose: ()=>!1)
    // và Swal "Bạn có chắc chắn chọn CLB ..." để eplTeamTick tự xử lý triệt để, không bị Popup Gate kẹt ESC/Hủy.
    if (HOST === 'epl.fconline.garena.vn') {
      try {
        if ((el.matches && el.matches('.modal-team')) || (el.closest && el.closest('.modal-team')) || (el.querySelector && el.querySelector('.modal-team'))) {
          return false;
        }
        const et2 = textOf(el);
        if (/lựa chọn đội bóng yêu thích|chắc chắn chọn clb/i.test(et2)) {
          return false;
        }
      } catch (ePGepl) {}
    }
    // v1.9.43 TYPHU: .modal-drap-gift (THẺ CƠ HỘI) là modal BẮT BUỘC chọn 1 trong 2 gói quà;
    // bundle đặt shouldCloseOnEsc/shouldCloseOnOverlayClick = false nên ESC + overlay KHÔNG đóng
    // được -> tự đóng hộ = kẹt vĩnh viễn. Để engine TYPHU tự chọn quà (hoặc chờ user nếu tắt
    // "Tự chọn quà" trong panel).
    if (HOST === 'typhu.fconline.garena.vn') {
      try { if (el.closest && el.closest('.modal-drap-gift')) return false; } catch (ePGc3) {}
      try { if (el.querySelector && el.querySelector('.modal-drap-gift')) return false; } catch (ePGc4) {}
    }
    try { if (el.closest && el.closest(PG_SKIP_SEL)) return false; } catch (ePG4) {}
    const cls = classOf(el);
    const role = String((el.getAttribute && el.getAttribute('role')) || '');
    const r = el.getBoundingClientRect();
    let pos = '';
    try { pos = String((W.getComputedStyle(el) || {}).position || ''); } catch (ePG6) {}
    const hasTxt = () => {
      if (_hasTxt === null) {
        try { _hasTxt = String(textOf(el) || '').replace(/\s+/g, ' ').trim().length > 0; }
        catch (ePG6b) { _hasTxt = false; }
      }
      return _hasTxt;
    };
    let _hasTxt = null;
    // Toast / thông báo nhỏ (kể cả role=alert/status): user chốt "tắt hết" -> VẪN tính,
    // NHƯNG phải có chữ (bỏ container toast RỖNG nằm sẵn trên trang) và role=status phải
    // là toast nổi (fixed/absolute) - tránh vùng aria-live/score ticker tĩnh làm AUTO tắt vĩnh viễn.
    // Selector CHẶT: overlay ReactModal / Swal / dialog / ant / MUI... -> popup ngay.
    try {
      if (el.matches('.ReactModal__Overlay, .ReactModal__Content, dialog[open], .swal2-container, .swal2-popup, .modal-dialog, .modal.show, .modal.in, .ant-modal-wrap, .ant-modal, .MuiDialog-root, .MuiModal-root, .el-dialog__wrapper, .v-dialog__content, .cdk-overlay-pane')) return true;
      if (role === 'dialog' || role === 'alertdialog') return true;
      if (role === 'alert') return hasTxt();
      if (role === 'status') return hasTxt() && (pos === 'fixed' || pos === 'absolute');
    } catch (ePG5) {}
    // Toast của site (SweetAlert2 toast / react-toastify / ant-message...): tính là thông báo.
    if (PG_TOAST_RE.test(cls) || cls.indexOf('swal2-toast') >= 0) return hasTxt() || !!el.querySelector('img, svg');
    // Wildcard (popup/modal trong class): phải position fixed/absolute + >=260x130 +
    // (nút đóng HOẶC overlay cùng cấp che >=600x300). Không nhận chỉ vì "có nút X" (ad/chat).
    if (pos !== 'fixed' && pos !== 'absolute') return false;
    if (r.width < 260 || r.height < 130) return false;
    let hasClose = false;
    try {
      const btns = el.querySelectorAll('button, [class*="close"], [class*="Close"], [aria-label*="lose"], [aria-label*="Đóng"], [aria-label*="đóng"]');
      for (let i = 0; i < btns.length && i < 20; i++) {
        const b = btns[i];
        if (!pgVisibleOverlay(b)) continue;
        const bc = classOf(b);
        if (PG_CLOSE_RE.test(textOf(b)) || /close/i.test(bc) || /close|Đóng|đóng/i.test(String((b.getAttribute && b.getAttribute('aria-label')) || ''))) { hasClose = true; break; }
      }
    } catch (ePG7) {}
    if (hasClose) return true;
    try {
      const par = el.parentElement;
      if (par) {
        for (const sib of par.children) {
          if (sib === el || !pgVisibleOverlay(sib)) continue;
          const sc = classOf(sib);
          const sr = sib.getBoundingClientRect();
          if (sr.width >= 600 && sr.height >= 300 && /overlay|backdrop|mask|Overlay|Backdrop|Mask/.test(sc)) return true;
        }
      }
    } catch (ePG8) {}
    return false;
  }
  function pgKindOf(el) {
    try {
      const cls = classOf(el);
      const role = String((el.getAttribute && el.getAttribute('role')) || '');
      if (/ReactModal__Overlay/.test(cls)) return 'ReactModal overlay';
      if (/ReactModal__Content/.test(cls)) return 'ReactModal content';
      if (/swal2-toast/.test(cls)) return 'thông báo (toast)';
      if (/swal2/.test(cls)) return 'Swal';
      if (/ant-modal|ant-message|ant-notification/.test(cls)) return 'Ant modal/thông báo';
      if (/Mui/.test(cls)) return 'MUI dialog';
      if (/el-dialog/.test(cls)) return 'Element dialog';
      if (/cdk-overlay/.test(cls)) return 'CDK overlay';
      if (PG_TOAST_RE.test(cls)) return 'thông báo (toast)';
      if (role === 'alert') return 'thông báo (alert)';
      if (role === 'status') return 'thông báo trạng thái';
      if (role === 'alertdialog') return 'alertdialog';
      if (role === 'dialog') return 'dialog';
      if (String(el.tagName || '').toUpperCase() === 'DIALOG') return 'dialog[open]';
      return 'modal';
    } catch (ePG9) { return 'popup'; }
  }
  // Trả { el, kind } của popup/thông báo ĐANG HIỆN hoặc null.
  function popupGateFind() {
    let nodes = null;
    try { nodes = document.querySelectorAll(POPUP_GATE_SEL); } catch (ePG10) { return null; }
    if (!nodes || !nodes.length) return null;
    const cap = Math.min(nodes.length, 120);
    for (let i = 0; i < cap; i++) {
      const el = nodes[i];
      try {
        if (!el || (el.nodeType != null && el.nodeType !== 1)) continue;
        // Bỏ node con của một popup đã xét (overlay -> content -> title...) để không trùng.
        if (el.parentElement && el.parentElement.closest && el.parentElement.closest(POPUP_GATE_SEL) &&
            pgIsPopup(el.parentElement.closest(POPUP_GATE_SEL))) continue;
        if (!pgIsPopup(el)) continue;
        return { el: el, kind: pgKindOf(el) };
      } catch (ePG11) { /* DOM lỗi từng node -> bỏ node đó */ }
    }
    return null;
  }
  /* Chạy MỖI tick ở MỌI site (trước mọi engine). Trả:
       'dead'    - popup hết phiên (nhường deadWatch reload ~0.5s)
       'mission' - bảng nhiệm vụ tool tự mở (không phải popup)
       'hit'     - có popup/thông báo -> PG.blocked = true + đã tự bấm đóng
       null      - không có gì */
  function popupGateTick(now) {
    now = (typeof now === 'number') ? now : Date.now();
    // v1.9.46: Khi bảng dự đoán (EPL/IC26/FCPRO/CVVN/QBV) đang mở trên màn hình,
    // TUYỆT ĐỐI KHÔNG cho Popup Gate đóng bảng hoặc khóa PG.blocked (để predTick điền & bấm Gửi).
    try {
      const openPredModal = document.querySelector(PG_PRED_MODAL_SEL) || (typeof eplFindModal === 'function' && HAS_EPL ? eplFindModal() : null);
      if (openPredModal && visible(openPredModal)) {
        PG.blocked = false;
        return null;
      }
    } catch (ePGp) {}
    // v1.9.45 QBV: 2 loại popup KHÔNG được đóng mù -
    //   (a) Swal "Dùng N phiếu để bình chọn" / đổi quà: TIÊU tài nguyên không hồi, đóng
    //       ngang = huỷ giao dịch giữa lúc user vừa bấm. Chỉ qbvVoteTick được bấm.
    //   (b) popup KẾT QUẢ quay/quà: bấm X để đóng = MẤT phần thưởng chưa nhận; phải để
    //       doTick bấm đúng nút nhận.
    if (HOST === 'qbv.fconline.garena.vn') {
      try {
        const pq = findPopup();
        if (pq && visible(pq)) {
          if (pq.querySelector('.result-reward, .spin-reward__item, .spin-reward__frame') ||
              pq.querySelector('[class*="result-reward"], [class*="spin-reward"]')) return null;
          if (/phiếu|điểm/i.test(String(textOf(pq) || ''))) return null;
        }
      } catch (ePGq) {}
    }
    if (now - (PG.at || 0) < 180) return PG.blocked ? 'hit' : null;
    PG.at = now;
    // (1) SESSION-DEAD thắng: để deadWatch bấm Xác nhận + reload, gate KHÔNG ghi "bật lại".
    try {
      const dp = findPopup();
      if (dp && isDeadSessionText(textOf(dp))) {
        PG.blocked = true; PG.kind = 'phiên đăng nhập';
        return 'dead';
      }
    } catch (ePG12) {}
    // (2) Bảng nhiệm vụ tool tự mở -> không tính.
    try { if (missionBoardScope()) { PG.blocked = false; PG.kind = ''; return 'mission'; } } catch (ePG13) {}
    // (3) Popup/thông báo thật.
    let hit = null;
    try { hit = popupGateFind(); } catch (ePG14) { hit = null; }
    if (!hit) {
      PG.blocked = false;
      PG.kind = '';
      PG.lastEl = null;
      PG.triesEl = null;
      PG.tries = 0;
      return null;
    }
    PG.blocked = true;
    PG.kind = hit.kind;
    // Phiên chết (Unauthorized/token...) -> nhường deadWatch reload ~0.5s, KHÔNG stopAuto.
    try {
      if (isDeadSessionText(textOf(hit.el))) { PG.kind = 'phiên đăng nhập'; return 'dead'; }
    } catch (ePG15c) {}
    try { if (SKW && typeof SKW === 'object') SKW.blockSpin = true; } catch (ePG15) {}
    // v1.9.43: popup báo HẾT LƯỢT -> đúng lúc phải dừng ("nếu còn lượt" mới quay).
    // SKHT miễn: luật riêng - hết quà giữa tuần thì giữ AUTO chờ ngày mai, không tắt.
    let stopText = '';
    try { stopText = String(textOf(hit.el) || ''); } catch (ePGb0) {}
    // v1.0.5 TOTY: nếu hiện modal chọn phương thức đăng nhập (.popup-login) khi chuỗi đang chạy -> chuyển thẳng /user/login (Garena) thay vì đứng im
    if (HOST === 'toty.fconline.garena.vn' && (/lựa chọn phương thức đăng nhập/i.test(stopText) || (hit.el.matches && hit.el.matches('.popup-login')) || (hit.el.querySelector && hit.el.querySelector('.popup-login, .login-platforms__item--garena')))) {
      if (now - (PG.closeAt || 0) >= 800) {
        PG.closeAt = now;
        const gBtn = hit.el.querySelector && hit.el.querySelector('a.login-platforms__item--garena');
        if (ORCH && ORCH.active && gBtn && gBtn.getAttribute('href')) {
          try { W.location.assign(gBtn.getAttribute('href')); } catch (eTLg) {}
        } else {
          try { pgClosePopup(hit.el); } catch (eTLc) {}
        }
      }
      return 'hit';
    }
    // v1.0.5 TOTY: tài khoản chưa liên kết FC Online -> TUYỆT ĐỐI KHÔNG bấm nút Xác nhận ("Liên kết" -> /user/bind/login); bấm "Để sau" (.swal2-cancel) / X rồi dừng sạch!
    if (HOST === 'toty.fconline.garena.vn' && /cần liên kết tài khoản garena với fc online/i.test(stopText)) {
      engine.noTurnHoldUntil = Math.max(engine.noTurnHoldUntil || 0, now + 30000);
      if (S.autoOn) {
        PG.lastEl = hit.el;
        PG.finds++;
        stopAuto('TOTY: tài khoản chưa liên kết FC Online -> bỏ qua an toàn.', 'warn');
      }
      if (now - (PG.closeAt || 0) >= 340) {
        PG.closeAt = now;
        const laterBtn = hit.el.querySelector && hit.el.querySelector('.swal2-cancel, .swal2-close');
        if (laterBtn && visible(laterBtn) && !isDisabled(laterBtn)) {
          fireClick(laterBtn);
        } else {
          try { pgClosePopup(hit.el); } catch (eTUc) {}
        }
      }
      return 'hit';
    }
    if (stopText && STOP_RE.test(stopText) && HOST !== 'skht.fconline.garena.vn') {
      // "nếu còn lượt" -> đọc được lượt > 0 thì KHÔNG dừng, vẫn đóng popup rồi quay tiếp
      // (chống dừng oan vì toast "đã nhận hết quà" của bộ đếm khác).
      let zeroTurn = true;
      try {
        const trG = readTurns();
        if (trG && trG.found && trG.n !== null && trG.n > 0) zeroTurn = false;
      } catch (ePGb1) {}
      if (zeroTurn) {
        if (S.autoOn) {
          PG.lastEl = hit.el;
          PG.finds++;
          stopAuto('Hết lượt/thông báo dừng (' + hit.kind + ') — AUTO tắt.', 'bad');
        }
        // v2.1.4: Vẫn tự đóng popup hết lượt thay vì để treo trên màn hình khóa chuỗi chuyển web
        if (now - (PG.closeAt || 0) >= 340) {
          PG.closeAt = now;
          if (PG.triesEl !== hit.el) { PG.triesEl = hit.el; PG.tries = 0; }
          if (PG.tries < 6) {
            PG.tries++;
            try { pgDismissSafeConfirm(hit.el); } catch (ePGs0) {}
          }
        }
        return 'hit';
      }
    }
    // v2.1.4 FIX GỐC: Popup lỗi/thông báo vô hại có nút "XÁC NHẬN" (VD: [error_time_invalid],
    // "Hiện không thể thực hiện, vui lòng thử lại sau") trước đây bị hasConfirm trả null nhường
    // doTick, nhưng khi hết lượt (S.autoOn=false) doTick return sớm -> thông báo treo vĩnh viễn
    // và chặn chuỗi chuyển web! Giờ tự bấm XÁC NHẬN/Đóng ngay lập tức cho mọi thông báo an toàn.
    const safeNotice = isSafeAutoDismissPopup(stopText, hit.el);
    if (safeNotice) {
      if (PG.triesEl !== hit.el) { PG.triesEl = hit.el; PG.tries = 0; }
      if (PG.tries >= 8) {
        PG.blocked = false;
        return null;
      }
      if (now - (PG.closeAt || 0) >= 320) {
        PG.closeAt = now;
        const firstSafe = PG.lastEl !== hit.el;
        PG.lastEl = hit.el;
        PG.finds++;
        PG.tries++;
        if (firstSafe) {
          engine.popups++;
          engine.spinLockUntil = 0;
          markProgress();
          renderStats();
          try { addLog('Tự đóng thông báo (' + hit.kind + '): ' + stopText.slice(0, 70), 'info'); } catch (ePGsn) {}
        }
        try { pgDismissSafeConfirm(hit.el); } catch (ePGsc) {}
      }
      return 'hit';
    }
    // v1.9.43 QUAN TRỌNG: popup có nút XÁC NHẬN/OK khác (quà/xác nhận mua/chọn) thì NHƯỜNG ENGINE
    // của site tự bấm - ESC/click overlay ở đây có thể HUỶ luồng nhận quà.
    let hasConfirm = false;
    try {
      const bns = hit.el.querySelectorAll('.swal2-confirm, button, a, [role="button"], [class*="btn"], [class*="Btn"]');
      const capC = Math.min(bns.length, 30);
      for (let i = 0; i < capC; i++) {
        const b = bns[i];
        if (!visible(b) || isDisabled(b)) continue;
        const bt = String(textOf(b) || '').trim();
        if (!bt || STOP_RE.test(bt)) continue;
        if (CONFIRM_RE.test(bt) && !/^(đóng|close)$/i.test(bt)) { hasConfirm = true; break; }
      }
    } catch (ePGcf) { hasConfirm = false; }
    // Modal THÔNG TIN user tự mở (TYPHU: hướng dẫn/lịch sử/siêu sao) -> tôn trọng, không đóng hộ.
    let infoModal = false;
    try {
      if (HOST === 'typhu.fconline.garena.vn' &&
          hit.el.closest('.modal-rule, .modal-guide, .modal-history, .modal-period-history, .modal-player, .modal-card-special')) infoModal = true;
    } catch (ePGinf) {}
    if (hasConfirm || infoModal) { PG.blocked = false; return null; }
    // v1.9.43: còn lượt -> GIỮ AUTO, TỰ ĐÓNG popup (throttle 450ms), tick sau quay tiếp.
    if (PG.triesEl !== hit.el) { PG.triesEl = hit.el; PG.tries = 0; }
    if (PG.tries >= 10) {
      // Đóng 10 lần không được = site CHẶN đóng (shouldCloseOnEsc/OverlayClick:false) hoặc
      // đây là popup phải bấm Xác nhận. MỞ cổng cho engine riêng của site xử lý thay vì
      // kẹt mãi; popup đổi element (đóng xong/cái mới) là bộ đếm reset.
      PG.blocked = false;
      try { if (SKW && typeof SKW === 'object') SKW.blockSpin = false; } catch (ePGt) {}
      return null;
    }
    if (now - (PG.closeAt || 0) >= 320) {
      PG.closeAt = now;
      const first = PG.lastEl !== hit.el;
      PG.lastEl = hit.el;
      PG.finds++;
      PG.tries++;
      if (first) {
        engine.popups++;
        engine.spinLockUntil = 0; // Đã thấy popup kết quả -> mở khóa spin ngay khi popup đóng
        markProgress();
        clearReloadGuard();
        renderStats();
      }
      try { pgClosePopup(hit.el); } catch (ePGc0) {}
      if (first && S.autoOn) { try { addLog('Gặp ' + hit.kind + ' — tự đóng, giữ AUTO chạy tiếp.', 'info'); } catch (ePGc1a) {} }
    }
    return 'hit';
  }
  // Kiểm tra có overlay modal nào đang che viewport (kể cả khi nội dung đang fade-out .swing-out-top-bck)
  function hasBlockingOverlay() {
    try {
      const ovs = document.querySelectorAll('.ReactModal__Overlay, .swal2-container, [role="dialog"][aria-modal="true"], dialog[open]');
      for (let i = 0; i < ovs.length; i++) {
        const el = ovs[i];
        if (!el || pgOwn(el)) continue;
        if (!visible(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width >= 180 && r.height >= 120) return el;
      }
    } catch (eHBO) {}
    return null;
  }
  // v1.9.46 NGUYÊN TẮC CỐ ĐỊNH TOÀN CỤC: Mọi trang web có quay trả phí (FC/MC) TUYỆT ĐỐI KHÔNG tự động
  // ấn quay trả phí; việc có quay trả phí hay không hoàn toàn phụ thuộc 100% vào lựa chọn của người dùng.
  function isSitePaidEnabled() {
    if (HOST === 'vqtg.fconline.garena.vn') return S.vqtgPaid === true;
    if (HOST === 'typhu.fconline.garena.vn') return S.typhuPaid === true;
    if (HOST === 'bilac.fconline.garena.vn') return S.bilacPaid === true;
    if (HOST === 'sieuxoay.fconline.garena.vn') return S.sieuxoayPaid === true;
    if (IS_TCSS_TPL) return S.tcssPaid === true;
    if (IS_NCSS_TPL) return S.ncssPaid === true;
    return false;
  }
  function isPaidSpinButton(el) {
    if (!el) return false;
    const t = textOf(el);
    const cls = classOf(el) + ' ' + (el.parentElement ? classOf(el.parentElement) : '');
    if (/\b\d+[\d.,]*\s*(fc|mc)\b/i.test(t)) return true;
    if (/quay\s*lần\s*đầu|trả\s*phí|mua\s*lượt/i.test(t)) return true;
    if (/pay-\d+fc|pay-buttons|section1__pay-btn|_btn-(1|10|50|100)_|btn-spin--(10|50|100)/i.test(cls)) return true;
    return false;
  }

// Tìm nút MỞ THẺ chính của trang
  function findPlay() {
    // v1.9.39/v1.1.0 TCSS & THĂNG CẤP: CHỈ trả nút "Chơi miễn phí" - KHÔNG BAO GIỜ FC/MC
    if (IS_TCSS_TPL) return tcssFreeBtn();
    // v1.1.0 XMAS FEST 2026: CHỈ bấm nút "CHƠI 1 LẦN" (lucky-globe__play-one-btn), chờ khi đang lắc quả cầu / gọi API
    if (HOST === 'xmas.fconline.garena.vn') {
      if (document.querySelector('[class*="lucky-globe__globe-body--shaking"], [class*="lucky-globe__inner-light--glowing"]')) return null;
      const b = document.querySelector('button[class*="lucky-globe__play-one-btn"], [class*="lucky-globe__play-one-btn"]');
      return (b && visible(b) && !isDisabled(b)) ? b : null;
    }
    // v1.9.46 NCSS / v2.1.9 DCSS: ưu tiên Lượt miễn phí -> Lượt chơi đặc biệt -> Lượt trả phí (chỉ khi user tự bật S.ncssPaid)
    if (IS_NCSS_TPL) return ncssFindPlay();
    // v1.9.44 QBV: CHỈ "chơi 1 lần"; đang gọi API (--busy) thì chờ, không double-submit.
    if (HOST === 'qbv.fconline.garena.vn') {
      if (document.querySelector('[class*="section1__action--busy"]')) return null;
      const b = document.querySelector('[data-action="play-once"]');
      return (b && visible(b) && !isDisabled(b)) ? b : null;
    }
    // v1.0.4 TOTY 2027 (27 Team of the Year): CHỈ bấm nút "quay 1 lần" trong lucky-wheel__spin-actions; chờ khi đang quay (isProcessing/disabled)
    if (HOST === 'toty.fconline.garena.vn') {
      if (document.querySelector('[class*="_isProcessing_"], .isProcessing')) return null;
      const btns = document.querySelectorAll('[class*="lucky-wheel__spin-actions"] button');
      for (let i = 0; i < btns.length; i++) {
        const b = btns[i];
        if (!visible(b) || isDisabled(b)) continue;
        if (/^quay\s*1\s*lần$/i.test(textOf(b))) return b;
      }
      const first = document.querySelector('[class*="lucky-wheel__spin-actions"] button:first-child');
      return (first && visible(first) && !isDisabled(first)) ? first : null;
    }
    // v2.2.1 LEGENDS (Legends Match 2026): CHỈ nút "CHƠI 1 LẦN" (section1-spin-1); tạm nhường khi modal chọn Huyền Thoại / thẻ VN +1 đang mở
    if (HOST === 'legends.fconline.garena.vn') {
      if (typeof legendsModalOpen === 'function' && legendsModalOpen()) return null;
      const b = document.querySelector('[data-testid="section1-spin-1"], [class*="section1__btn--play1"]');
      if (b && visible(b) && !isDisabled(b)) return b;
      return null;
    }
    // v2.1.5 NGAYHOI (Ngày Hội Bóng Đá): CHỈ nút "Chơi 1 lần" (_btn--play1_) — không bấm Chơi 4 lần hay Shop đổi xu
    if (HOST === 'ngayhoi.fconline.garena.vn') {
      const b = document.querySelector('[class*="_btn--play1_"], [class*="btn--play1"]');
      if (b && visible(b) && !isDisabled(b)) return b;
      const allN = document.querySelectorAll('a, button, [role="button"]');
      for (const el of allN) {
        if (!visible(el) || isDisabled(el) || offLimits(el)) continue;
        if (/^chơi\s*1\s*lần$/i.test(textOf(el))) return el;
      }
      return null;
    }
    // v2.1.5 FCOHUB / HOCVIEN / CYBER: trang làm nhiệm vụ + nhận quà trực tiếp (không có vòng quay mở thẻ)
    if (HOST === 'fcohub.fconline.garena.vn' || HOST === 'hocvien.fconline.garena.vn' || HOST === 'cyber.fconline.garena.vn') {
      return null;
    }
    // v1.9.39 SKHT: SKW đang chuyển tuần/chờ lượt -> không cho bấm mở thẻ
    if (HOST === 'skht.fconline.garena.vn' && (SKW.blockSpin || SKW.phase === 'switch')) return null;
    // v1.8: VQTG - nút quay đặc thù trong .spin__type__actions:
    //   free = "Có X lượt M. Phí - Chơi ngay" (lượt miễn phí)
    //   first = "quay lần đầu - 10 FC" | nút thường = "1 Lần - 20 FC" (TRẢ PHÍ)
    //   v1.9.3 FIX "VQTG không tự quay": bundle render "M. Phí" CÓ KHOẢNG TRẮNG
    //   sau dấu chấm (children: ["Có ", n, " lượt M. Phí - Chơi ngay"]) nên regex
    //   cũ /m\.ph/ KHÔNG BAO GIỜ khớp -> free = null -> return null -> đứng im.
    // Ưu tiên lượt miễn phí CÒN (>0); hết lượt -> CHỈ quay trả phí khi bật vqtgPaid.
    if (HOST === 'vqtg.fconline.garena.vn') {
      const acts = [];
      document.querySelectorAll('.spin__type__actions a').forEach((a) => {
        if (visible(a) && !a.classList.contains('is-spinning') && !isDisabled(a)) acts.push(a);
      });
      if (!acts.length) return null;
      const free = acts.find((a) => /m\.\s*ph|miễn phí|mien phi/i.test(textOf(a)));
      if (free) {
        const m = /([\d.,]+)\s*lượt/i.exec(textOf(free));
        const nFree = m ? (parseInt(m[1].replace(/[.,]/g, ''), 10) || 0) : 0;
        if (nFree > 0) return free;
      }
      if (!S.vqtgPaid) return null;
      // Trả phí: ưu tiên rẻ nhất - quay lần đầu 10 FC -> 1 Lần 20 FC -> nút khác
      return acts.find((a) => /quay lần đầu/i.test(textOf(a))) ||
             acts.find((a) => /1\s*lần/i.test(textOf(a))) ||
             acts.find((a) => a !== free) || null;
    }
    if (HOST === 'typhu.fconline.garena.vn') {
      const btns = [];
      document.querySelectorAll('a.btn-spin').forEach((a) => {
        if (visible(a) && !a.classList.contains('disable') && !a.classList.contains('is-spinning') && !isDisabled(a)) btns.push(a);
      });
      if (!btns.length) return null;
      const frees = btns.filter((a) => {
        const t = textOf(a);
        return /miễn phí|mien phi/i.test(t) && !/(fc|mc)/i.test(t);
      });
      if (frees.length) {
        frees.sort((a, b) => (/btn-spin--1(?!\d)/.test(classOf(a)) ? 0 : 1) - (/btn-spin--1(?!\d)/.test(classOf(b)) ? 0 : 1));
        return frees[0];
      }
      if (!S.typhuPaid) return null; // hết lượt miễn phí -> chỉ quay trả phí khi bật typhuPaid
      return btns.find((a) => /btn-spin--1(?!\d)/.test(classOf(a))) || btns[0] || null;
    }
    if (HOST === 'bilac.fconline.garena.vn') {
      const freeB = Array.prototype.find.call(
        document.querySelectorAll('a[class*="_btn-free_"]'),
        (a) => visible(a) && !isDisabled(a)
      );
      if (freeB) return freeB;
      if (!S.bilacPaid) return null;
      return Array.prototype.find.call(
        document.querySelectorAll('a[class*="_btn-1_"]'),
        (a) => visible(a) && !isDisabled(a) && !/_btn-10_|_btn-50_/.test(classOf(a))
      ) || null;
    }
    if (HOST === 'sieuxoay.fconline.garena.vn') {
      // v1.9.46 SIÊU XOAY: ưu tiên kiểm tra lượt Sút Xoáy / Sút Siêu Xoáy miễn phí tích lũy được
      if (S.sxSpecial !== false) {
        const spBtns = document.querySelectorAll('[class*="btn-spin-special"], a[class*="spin-special"]');
        for (const sb of spBtns) {
          if (!visible(sb) || isDisabled(sb)) continue;
          const par = sb.parentElement || sb;
          const mSp = /lượt đang có\s*:?\s*([\d.,]+)/i.exec(textOf(par));
          if (mSp && (parseInt(mSp[1].replace(/[.,]/g, ''), 10) || 0) > 0) return sb;
        }
      }
      const trSX = readTurns();
      const hasFree = trSX.found && trSX.n !== null && trSX.n > 0;
      const cands = Array.prototype.filter.call(
        document.querySelectorAll('a[class*="_spin-play__btn"]'),
        (a) => visible(a) && !isDisabled(a)
      );
      if (hasFree) {
        const freeSX = cands.find((a) => {
          const t = textOf(a);
          if (/_btn-(10|50|100)_/.test(classOf(a))) return false;
          if (/\d[\d.,]*\s*(fc|mc)/i.test(t)) return false;
          return true;
        });
        if (freeSX) return freeSX;
      }
      if (!S.sieuxoayPaid) return null;
      return cands.find((a) => !/_btn-(10|50|100)_/.test(classOf(a))) || null;
    }
    const sels = PLAY_SEL[HOST] || [];
    const out = [];
    for (const sel of sels) {
      document.querySelectorAll(sel).forEach((el) => { if (visible(el)) out.push(el); });
    }
    // v1.9.46 EPL: trang có 2 nút "CHƠI 1 lần" và "CHƠI 4 LẦN" (LOVE EPL - TRỔ TÀI BẮN BÓNG).
    // Ưu tiên tuyệt đối nút "CHƠI 1 lần" và quét thêm theo chữ nếu site đổi tên class CSS module.
    if (HOST === 'epl.fconline.garena.vn') {
      if (!out.length) {
        document.querySelectorAll('a, button, [role="button"]').forEach((el) => {
          if (!visible(el) || isDisabled(el) || offLimits(el)) return;
          if (/^chơi\s*1\s*lần$/i.test(textOf(el))) out.push(el);
        });
      }
      if (out.length > 1) {
        out.sort((a, b) => (/1\s*lần/i.test(textOf(a)) ? 0 : 1) - (/1\s*lần/i.test(textOf(b)) ? 0 : 1));
      }
    }
    // v1.9.6 IC26 / v1.9.31 FCPRO / v1.9.47 ALLSTAR: nút chơi phải nằm NGOÀI vùng cấm (khu dự đoán/Bộ Tứ/Shop/footer)
    const outOk = HAS_IC ? out.filter((x) => !offLimits(x)) : out;
    if (outOk.length) {
      outOk.sort((a, b) => (isDisabled(a) ? 1 : 0) - (isDisabled(b) ? 1 : 0));
      return outOk[0];
    }
    // v2.2.5 FCPRO-ALLSTAR / v1.9.47 ALLSTAR: fallback nút Chơi ưu tiên play-new__controls ("CHƠI 1 LẦN") rồi mới tới _san__actions__update
    if (HOST === 'fcpro.fconline.garena.vn' || HAS_ALLSTAR) {
      try {
        const playRow = document.querySelector('[class*="play-new__play-row"], [class*="play-new__controls"]');
        if (playRow) {
          const rowBtns = Array.prototype.slice.call(playRow.querySelectorAll('button'));
          const onceBtn = rowBtns.find((b) => visible(b) && !isDisabled(b) && !offLimits(b) && (/once/i.test(classOf(b)) || /chơi\s*1\s*lần/i.test(textOf(b))));
          if (onceBtn) return onceBtn;
        }
        const upd = document.querySelector('[class*="_san__actions__update"]');
        const wrap = upd ? (upd.closest('[class*="_san"]') || upd.parentElement) : null;
        const fb = wrap ? wrap.querySelector('button') : null;
        if (fb && visible(fb) && !isDisabled(fb) && !offLimits(fb)) return fb;
      } catch (eFB) {}
    }
    // Fallback tổng quát theo text (chặn tuyệt đối mọi nút có dấu hiệu trả phí FC/MC nếu người dùng không bật)
    const all = document.querySelectorAll('a, button, [role="button"]');
    for (const el of all) {
      if (!visible(el) || isDisabled(el)) continue;
      if (/update|cập nhật|refresh/i.test(classOf(el))) continue;
      if (offLimits(el)) continue; // v1.9.6: không bao giờ dùng nút ở khu dự đoán/Bộ Tứ/footer làm nút MỞ THẺ
      if (!isSitePaidEnabled() && isPaidSpinButton(el)) continue;
      if (PLAY_TEXT_RE.test(textOf(el))) return el;
    }
    return null;
  }

  // Tìm nút "Cập nhật NV" (chỉ dùng trong chu trình CHECK NV 1 LẦN của MC - v1.6)
  function findUpdate() {
    const sels = UPDATE_SEL[HOST] || [];
    for (const sel of sels) {
      const els = document.querySelectorAll(sel);
      for (const c of els) {
        if (!visible(c) || isDisabled(c)) continue;
        if (/lịch sử|hướng dẫn|quy tắc|thể lệ/i.test(textOf(c))) continue;
        return c;
      }
    }
    // v1.8: fallback theo CHỮ khớp chính xác (phòng lúc site đổi class nút) -
    // chỉ nhận "Cập nhật"/"Cập nhật NV"/"Cập nhật nhiệm vụ", không khớp nút khác
    const all = document.querySelectorAll('a, button, [role="button"]');
    for (const c of all) {
      if (!visible(c) || isDisabled(c)) continue;
      if (offLimits(c)) continue; // v1.9.6: không đụng nút ở khu dự đoán/Bộ Tứ/footer
      if (/^(cập nhật|update)(\s*(nv|nhiệm vụ|nhiem vu|quest))?$/i.test(textOf(c))) return c;
    }
    return null;
  }

  // Tìm nút NHẬN lượt/thưởng nhiệm vụ đang claimable (VD: EPL tích lũy lượt chơi, FCOHUB/HOCVIEN nhận quà NV)
  function findMissionClaim() {
    const sels = CLAIM_SEL[HOST] || [];
    const strictTextHost = (HOST === 'fcohub.fconline.garena.vn' || HOST === 'hocvien.fconline.garena.vn');
    for (const sel of sels) {
      const els = document.querySelectorAll(sel);
      for (const c of els) {
        if (!visible(c) || isDisabled(c) || offLimits(c)) continue;
        // v2.2.3: Tuyệt đối không bấm mốc đang khóa (--locked) hoặc đã nhận (--claimed) trên mọi sự kiện (đặc biệt EPL)
        if (/--locked\b|--claimed\b/i.test(classOf(c))) continue;
        if (MC && MC.claimedEls && MC.claimedEls.has(c)) continue;
        if (strictTextHost) {
          const ct = textOf(c);
          const isHvCongrat = (HOST === 'hocvien.fconline.garena.vn' && !!(c.closest && c.closest('.congrat')));
          const okClaimTxt = isHvCongrat
            ? /^(nhận quà|nhận thưởng|nhận ngay|nhận|hoàn thành|xác nhận)$/i.test(ct)
            : /^(nhận quà|nhận thưởng|nhận ngay|nhận|hoàn thành)$/i.test(ct);
          if (!okClaimTxt) continue;
        }
        return c;
      }
    }
    return null;
  }

  // Đọc số lượt còn lại hiển thị trên trang. Trả về {found, n}
  // found=false -> không tìm thấy phần tử số lượt; n=null -> thấy nhưng chưa parse được
  function readTurns() {
    // v1.9.46/v2.2.1 NCSS & DCSS: đọc tổng Lượt miễn phí đang có + Lượt chơi đặc biệt
    if (IS_NCSS_TPL) {
      return ncssReadTurns();
    }
    // v1.9.39 TCSS: đọc đúng dòng "Lượt miễn phí đang có: N" (không đọc tổng điểm)
    if (HOST === 'tcss.fconline.garena.vn') {
      const nodes = document.querySelectorAll('[class*="spin__user-point"]');
      for (const c of nodes) {
        if (!visible(c)) continue;
        const m = /(?:lượt chơi|lượt miễn phí|số lượt)[^0-9]{0,24}([\d.,]+)/i.exec(textOf(c));
        if (!m) continue;
        const n = parseInt(m[1].replace(/[.,]/g, ''), 10);
        if (!isNaN(n)) return { found: true, n: n };
      }
      return { found: false, n: null };
    }
    const cfg = TURN_SEL[HOST];
    if (!cfg) return { found: false, n: null };
    const nodes = document.querySelectorAll(cfg.sel);
    // Tầng 1: Quét các phần tử khớp selector đang hiển thị (visible)
    for (const c of nodes) {
      if (!visible(c)) continue;
      const t = textOf(c);
      if (HOST === 'epl.fconline.garena.vn' && /đã\s*chơi/i.test(t) && !/số\s*lượt\s*chơi\s*:/i.test(t)) continue;
      const m = cfg.re.exec(t);
      if (m) {
        const n = parseInt(m[1].replace(/[.,]/g, ''), 10);
        if (!isNaN(n)) return { found: true, n: n };
      }
    }
    // Tầng 2: Quét phần tử khớp selector ngay cả khi đang cuộn khuất màn hình hoặc CSS child float làm rect=0
    for (const c of nodes) {
      try {
        const cs = W.getComputedStyle(c);
        if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) continue;
      } catch (eCS) {}
      const t = textOf(c);
      if (HOST === 'epl.fconline.garena.vn' && /đã\s*chơi/i.test(t) && !/số\s*lượt\s*chơi\s*:/i.test(t)) continue;
      const m = cfg.re.exec(t);
      if (m) {
        const n = parseInt(m[1].replace(/[.,]/g, ''), 10);
        if (!isNaN(n)) return { found: true, n: n };
      }
    }
    // Tầng 3 (Đặc trị EPL & các trang đổi tên class CSS module): Quét vùng quanh nút Chơi / Cập nhật NV hoặc các thẻ ngắn trên trang
    if (HOST === 'epl.fconline.garena.vn') {
      const eplRe = /(?:số\s*lượt\s*chơi|lượt\s*chơi\s*còn(?:\s*lại)?|lượt\s*bắn\s*bóng(?:\s*còn)?|số\s*lượt\s*bắn\s*bóng|số\s*lượt\s*mở\s*quà)\s*:?\s*([\d.,]+)/i;
      // 3a) Tìm từ nút Chơi / Cập nhật NV đi ngược lên khung chứa khu bắn bóng
      const anchor = document.querySelector('a[class*="spin-new__btn"], a[class*="btn--update"], [data-action="play-once"]');
      if (anchor) {
        for (let p = anchor.parentElement, k = 0; p && p !== document.body && k < 6; p = p.parentElement, k++) {
          const pt = textOf(p);
          const mP = eplRe.exec(pt);
          if (mP) {
            const nP = parseInt(mP[1].replace(/[.,]/g, ''), 10);
            if (!isNaN(nP)) return { found: true, n: nP };
          }
        }
      }
      // 3b) Quét mọi phần tử lá/ngắn trên DOM có chứa nhãn "SỐ LƯỢT CHƠI: N" (tuyệt đối loại trừ "SỐ LƯỢT ĐÃ CHƠI: N")
      const allEls = document.querySelectorAll('div, span, p, strong, b, h3, h4');
      for (let i = 0; i < allEls.length; i++) {
        const el = allEls[i];
        if (el.children && el.children.length > 4) continue;
        if (deadOwnUI(el)) continue;
        const txt = textOf(el);
        if (!txt || txt.length > 90) continue;
        if (/đã\s*chơi/i.test(txt) && !/số\s*lượt\s*chơi\s*:/i.test(txt)) continue;
        const mE = eplRe.exec(txt);
        if (mE) {
          const nE = parseInt(mE[1].replace(/[.,]/g, ''), 10);
          if (!isNaN(nE)) return { found: true, n: nE };
        }
      }
    }
    // Tầng 4: Fallback từ dữ liệu API mạng vừa bắt được (/user/state, /me, /update-mission...)
    if (NET.turns !== null && Date.now() - (NET.turnsAt || 0) < 300000) {
      return { found: true, n: NET.turns };
    }
    return { found: false, n: null };
  }

  // Đọc "Tổng số lượt tối đa hiện có trong ngày: X/Y" (chỉ có khi modal nhiệm vụ đang mở)
  function readMissionSpins() {
    // v2.2.2: hỗ trợ cả mission-turns-today (LEGENDS) lẫn mission-spins-today (các web khác)
    const n = document.querySelector('[data-testid="mission-spins-today"], [data-testid="mission-turns-today"]');
    if (n && visible(n)) {
      const m = /([\d.,]+)\s*\/\s*([\d.,]+)/.exec(textOf(n));
      if (m) return { x: parseInt(m[1].replace(/[.,]/g, ''), 10) || 0, y: parseInt(m[2].replace(/[.,]/g, ''), 10) || 0 };
    }
    // v1.9.1 SKHT: Swal "Tiến độ nhiệm vụ" hiển thị "tổng số lượt tối đa hiện có
    // trong ngày (X/Y)" trong .mission-total span
    const mt = document.querySelector('.swal2-popup .mission-total span');
    if (mt && visible(mt)) {
      const m2 = /([\d.,]+)\s*\/\s*([\d.,]+)/.exec(textOf(mt));
      if (m2) return { x: parseInt(m2[1].replace(/[.,]/g, ''), 10) || 0, y: parseInt(m2[2].replace(/[.,]/g, ''), 10) || 0 };
    }
    // v1.0.6 TOTY: "Nhiệm vụ hôm nay X/4" (hoặc X/8 ngày x2 lượt) trong lucky-wheel__missions-count
    if (HOST === 'toty.fconline.garena.vn') {
      const tm = document.querySelector('[class*="lucky-wheel__missions-count"]');
      if (tm) {
        const mT = /([\d.,]+)\s*\/\s*([\d.,]+)/.exec(textOf(tm));
        if (mT) return { x: parseInt(mT[1].replace(/[.,]/g, ''), 10) || 0, y: parseInt(mT[2].replace(/[.,]/g, ''), 10) || 0 };
      }
    }
    // v1.1.0 XMAS FEST 2026: "LƯỢT NHẬN HÔM NAY: X/Y" trong modal-mission-update hoặc lucky-globe__claims-today-r2
    if (HOST === 'xmas.fconline.garena.vn') {
      const xm = document.querySelector('[class*="modal-mission-update__total-label-r2"], [class*="lucky-globe__claims-today-r2"]');
      if (xm) {
        const mX = /([\d.,]+)\s*\/\s*([\d.,]+)/.exec(textOf(xm));
        if (mX) return { x: parseInt(mX[1].replace(/[.,]/g, ''), 10) || 0, y: parseInt(mX[2].replace(/[.,]/g, ''), 10) || 0 };
      }
    }
    return null;
  }

  /* ============================================================
   * 7) ENGINE AUTO
   * ============================================================ */
  const engine = {
    tickTimer: null,
    opens: 0,
    claims: 0,
    popups: 0,
    log: [],
    lastPlay: 0,
    lastPopupText: '',
    lastPopupEl: null,   // v1.6: nhận diện popup theo ELEMENT (text thay đổi vẫn là cùng popup)
    popupSeenAt: 0,      // v1.6: thời điểm popup element xuất hiện lần đầu
    popupRepeat: 0,
    lastProgress: 0,
    lastTurnCount: -1,
    everSawPlay: false,
    reloading: false,
    noTurnHoldUntil: 0,  // v1.9.14: cấm cổng "có lượt tự bật" trong 10 phút sau khi dừng vì HẾT LƯỢT (chống vòng lặp bật-tắt)
    spinLockUntil: 0,
    eplBallSince: 0,     // v2.1.6: phát hiện bóng bay EPL bị treo > 7s không ra popup
    deadClickStreak: 0,  // v2.1.6: phát hiện nút quay bị đơ (bấm nhưng lượt/API/popup không phản hồi)
    lastPlayTurns: null,
    lastPlayPopups: 0,
    lastPlaySpinReq: 0,
    running: false
  };

  function isEplSpinningDom() {
    if (HOST !== 'epl.fconline.garena.vn') return false;
    try {
      const el = document.querySelector('[class*="spin-new__machine-balls--shaking"], [class*="spin-new__flying-ball"]');
      return !!(el && visible(el));
    } catch (eES) { return false; }
  }

  /* ---- v1.6 CHECK NHIỆM VỤ: CHẠY ĐÚNG 1 LẦN KHI MỚI VÀO/RELOAD TRANG ----
     v1.5 quét NV lặp 3-8s/lần -> spam "mở nhận nhiệm vụ" liên tục. Giờ chỉ chạy
     1 chu trình ngắn khi vào trang: Nhận (claim) -> Cập nhật NV -> nhận nốt lượt
     mới -> đọc X/Y lượt NV trong ngày -> đóng bảng NV bằng nút X -> XONG.
     Sau đó tool KHÔNG đụng đến NV nữa cho tới khi bạn TỰ reload trang (F5). */
  const MC = { running: false, done: false, phase: '', tries: 0, updUsed: 0, gotClaims: 0, updAt: 0, sawBoard: false, updNoEffect: 0, retries: 0 };

  // Bảng nhiệm vụ "Tiến độ nhiệm vụ": ReactModal có className="modal-mission" (SỐ ÍT),
  // còn class*="modal-missions" (SỐ NHIỀU) chỉ là div nội dung bên trong.
  // v1.5 tìm nút X trong div nội dung -> KHÔNG BAO GIỜ thấy X -> giờ tìm đúng trên khung modal.
  function missionBoardScope() {
    // v1.8: VQTG đặt class .modal-mission TRỰC TIẾP trên khung ReactModal
    // (không có div nội dung class*="modal-missions" như CVVN) -> check khung trước
    // v1.9.1: EPL đặt .modal-mission trên DIV BÊN TRONG (khung ReactModal là
    // modal-update-mission) -> nếu có khung ReactModal__Content bao ngoài thì LẤY KHUNG
    // để tìm đủ nút đóng; CVVN/VQTG closest trả về chính nó nên vô hại.
    const direct = document.querySelector('.modal-mission');
    if (direct && visible(direct)) {
      return direct.closest('[class*="ReactModal__Content"]') || direct;
    }
    // v1.9.23 BILAC: CSS-module class có hash (_modal-mission_z9zfq_) - .modal-mission
    // CHÍNH XÁC trượt, thêm wildcard chứa "modal-mission" (phủ cả số ít lẫn số nhiều)
    const directB = document.querySelector('[class*="modal-mission"]');
    if (directB && visible(directB)) {
      return directB.closest('[class*="ReactModal__Content"]') || directB;
    }
    // v1.9.1: SKHT - bảng NV là SweetAlert2 popup customClass "popup-mission"
    // ("Tiến độ nhiệm vụ", KHÔNG có nút Xác nhận - chỉ có nút X)
    const swm = document.querySelector('.swal2-popup.popup-mission');
    if (swm && visible(swm)) return swm;
    const inner = document.querySelector('[class*="modal-missions"]');
    if (!inner || !visible(inner)) return null;
    return inner.closest('.modal-mission') ||
           inner.closest('[class*="ReactModal__Content"]') ||
           inner.parentElement || inner;
  }
  function closeMissionBoard() {
    const scope = missionBoardScope();
    if (!scope) return false;
    const ms = readMissionSpins();
    if (ms) {
      DAY.mx = ms.x; DAY.my = ms.y; saveDay();
      if (ms.y > 0 && ms.x >= ms.y) setQuestDone(true, '(bảng NV ' + ms.x + '/' + ms.y + ' lượt)');
    }
    // Nút X thật của site (ReactModal a.close + SweetAlert2 .swal2-close trên SKHT/FCPRO)
    const x = scope.querySelector('.swal2-close, a.close, [data-dismiss="modal"], [aria-label="Close" i], [aria-label*="close" i], [aria-label*="đóng" i], a[class*="close"], [class*="Close"]');
    if (x && visible(x)) { fireClick(x); return true; }
    // Fallback: phím ESC -> onRequestClose của ReactModal (site tự đóng có animation)
    sendEsc();
    return true;
  }
  // Gửi phím ESC cho trang.
  // v1.9.1 FIX QUAN TRỌNG (EPL/VQTG "không thể ấn thoát bảng nhiệm vụ"): ReactModal
  // (bảng "Tiến độ nhiệm vụ" EPL = modal-update-mission, bảng "Nhiệm vụ" VQTG, popup quà)
  // xử lý ESC qua onKeyDown = React synthetic event GẮN TRÊN .ReactModal__Content,
  // KHÔNG phải listener trên document. Event dispatch trên document KHÔNG BAO GIỜ
  // chạm tới React -> ESC cũ vô hiệu từ trước tới giờ -> modal KHÔNG có nút X thì kẹt mãi.
  // -> Phải dispatch TRỰC TIẾP trên .ReactModal__Content (nằm trong portal container,
  //    React vẫn bắt được khi event nổi lên) và thêm code:'Escape' (react-modal khớp
  //    code HOẶC keyCode===27). Vẫn dispatch trên document cho SweetAlert2.
  function sendEsc() {
    let cm = null;
    try { cm = document.querySelector('.ReactModal__Content'); } catch (e) {}
    const targets = (cm && visible(cm)) ? [cm, document] : [document];
    for (const tg of targets) {
      try {
        tg.dispatchEvent(new W.KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true }));
        tg.dispatchEvent(new W.KeyboardEvent('keyup', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true }));
      } catch (e) {}
    }
  }

  /* ---- THEO DÕI NGÀY: tự check nhiệm vụ hôm nay đã nhận ĐỦ lượt chưa (v1.9.4: lưu theo từng trang) ---- */
  const TODAY = new Date().toISOString().slice(0, 10);
  let DAY = GM_getValue(HK('fco_ss_day'), null);
  if (!DAY || DAY.d !== TODAY) DAY = { d: TODAY, claims: 0, opens: 0, done: null, mx: 0, my: 0 };
  if (DAY.mx == null) DAY.mx = 0;
  if (DAY.my == null) DAY.my = 0;
  function saveDay() { try { GM_setValue(HK('fco_ss_day'), DAY); } catch (e) {} }
  function setQuestDone(v, viaText) {
    if (DAY.done === v) return;
    DAY.done = v; saveDay();
    if (v === true) addLog('NHIỆM VỤ HÔM NAY: ĐÃ NHẬN ĐỦ LƯỢT ✓ ' + (viaText || '') + ' (tổng ' + DAY.claims + ' lượt nhận)', 'good');
  }

  function addLog(text, kind) {
    engine.log.unshift({ t: new Date(), text: String(text).slice(0, 90), kind: kind || 'info' });
    if (engine.log.length > 30) engine.log.pop();
    renderLog();
  }

  /* ---- v2.1.1 BẢO VỆ TRẠNG THÁI ĐĂNG NHẬP & CHỐNG LẶP CHUYỂN HƯỚNG AUTH.GARENA.COM ----
     Nguyên nhân gốc trên VQTG (và các trang React tải /api/user/get bất đồng bộ):
     nút a.btn-mission / nút quay hiện ra NGAY trước khi /api/user/get trả về userId -> bấm quá sớm
     hoặc bấm khi chưa đăng nhập sẽ kích window.location="/user/login" -> auth.garena.com -> bật ngược
     lại trang -> lặp vô hạn mỗi ~2s. Bộ bảo vệ 3 lớp dưới đây chặn triệt để:
     (1) siteAuthState(): đối chiếu cả DOM (Đăng xuất/nickname vs Đăng nhập) lẫn NET.authState;
     (2) mcStep pha 'app': chờ phiên đăng nhập tải xong (tối đa 3.5s) trước khi bấm; nếu chưa đăng nhập -> bỏ qua sạch;
     (3) Circuit breaker sessionStorage: nếu vừa bấm nút NV mà trang bật qua auth rồi quay lại >= 2 lần trong 90s -> tự khóa 90s. */
  let PAGE_BOOT_AT = Date.now();
  /* __FCO_PAGE_READY_START__ */
  function evaluatePageReady(inp) {
    const o = inp || {};
    if (o.enabled === false) {
      return { ready: true, allOk: true, status: 'bypass', reason: 'Đã tắt chế độ chờ tải trang' };
    }
    if (o.alreadyReady) {
      return { ready: true, allOk: true, status: 'ready', reason: 'Web đã tải xong hoàn toàn' };
    }
    const elapsedMs = Math.max(0, Number(o.elapsedMs) || 0);
    const maxWaitMs = Math.max(4000, Number(o.maxWaitMs) || 15000);
    const readyState = String(o.readyState || 'loading');
    const pageLoadEventFired = !!o.pageLoadEventFired;
    const spaMounted = !!o.spaMounted;
    const hasInteractive = !!o.hasInteractive;
    const hasLoadingOverlay = !!o.hasLoadingOverlay;
    const inFlight = Math.max(0, Number(o.inFlight) || 0);
    const netQuietMs = Math.max(0, Number(o.netQuietMs) || 0);
    const sinceLoadMs = Math.max(0, Number(o.sinceLoadMs) || 0);
    const fontsReady = o.fontsReady !== false;
    const stableMs = Math.max(0, Number(o.stableMs) || 0);

    // Chống treo tuyệt đối: quá hạn chờ tối đa (mặc định 15s) -> tự nhả để tiếp tục chạy
    if (elapsedMs >= maxWaitMs && (readyState !== 'loading' || elapsedMs >= maxWaitMs + 5000)) {
      return {
        ready: true,
        allOk: false,
        status: 'timeout',
        reason: 'Quá ' + Math.round(maxWaitMs / 1000) + 's chờ tải trang — tự bắt đầu chạy'
      };
    }
    // Lớp 1: HTML + script + CSS + ảnh ban đầu tải xong (document.readyState === 'complete' & window.load)
    if (readyState !== 'complete' || !pageLoadEventFired) {
      return { ready: false, allOk: false, status: 'doc', reason: 'Đang tải HTML, ảnh & tài nguyên...' };
    }
    // Lớp 2: SPA (#root/#app/#__next) đã dựng giao diện thật
    if (!spaMounted) {
      return { ready: false, allOk: false, status: 'spa', reason: 'Đang chờ giao diện sự kiện dựng xong...' };
    }
    // Lớp 3: Không còn màn hình chờ / preloader / loading overlay che trang
    if (hasLoadingOverlay) {
      return { ready: false, allOk: false, status: 'overlay', reason: 'Đang chờ màn hình loading tắt hẳn...' };
    }
    // Lớp 4: Mọi API khởi tạo của trang đã phản hồi xong & yên tĩnh tối thiểu 650ms
    // (Nếu trang có polling ngầm liên tục quá 9s mà giao diện đã sẵn sàng không còn loading -> cho qua)
    const allowPollingBypass = elapsedMs >= 9000 && spaMounted && !hasLoadingOverlay && hasInteractive;
    if (!allowPollingBypass) {
      if (inFlight > 0) {
        return { ready: false, allOk: false, status: 'net', reason: 'Đang chờ ' + inFlight + ' kết nối API hoàn tất...' };
      }
      if (netQuietMs < 650) {
        return { ready: false, allOk: false, status: 'net_settle', reason: 'Đang chờ dữ liệu API ổn định...' };
      }
    }
    // Lớp 5: Nút tương tác / khu vực sự kiện đã hiển thị trên trang
    if (!hasInteractive && elapsedMs < 7000) {
      return { ready: false, allOk: false, status: 'ui', reason: 'Đang chờ nút sự kiện hiển thị...' };
    }
    // Lớp 6: Font chữ & độ lắng tối thiểu sau sự kiện window.load
    if (!fontsReady && elapsedMs < 4500) {
      return { ready: false, allOk: false, status: 'fonts', reason: 'Đang hoàn tất tải font hiển thị...' };
    }
    if (sinceLoadMs < 600) {
      return { ready: false, allOk: false, status: 'settle', reason: 'Đang xác nhận trang tải xong hẳn...' };
    }
    // Lớp 7: Toàn bộ điều kiện trên phải giữ ổn định liên tục >= 800ms (chống React re-render / spinner bật muộn)
    if (stableMs < 800) {
      return {
        ready: false,
        allOk: true,
        status: 'stabilizing',
        reason: 'Web đã tải xong — xác nhận ổn định (' + (stableMs / 1000).toFixed(1) + '/0.8s)...'
      };
    }
    return { ready: true, allOk: true, status: 'ready', reason: 'Web đã tải xong hoàn toàn' };
  }
  /* __FCO_PAGE_READY_END__ */

  const PAGE_READY = {
    ready: false,
    readyAt: 0,
    logged: false,
    windowLoaded: document.readyState === 'complete',
    windowLoadedAt: document.readyState === 'complete' ? Date.now() : 0,
    stableSince: 0,
    lastStatus: 'doc',
    lastReason: 'Đang chờ web tải xong hoàn toàn...',
    lastUiAt: 0
  };
  try {
    if (!PAGE_READY.windowLoaded) {
      W.addEventListener('load', () => {
        PAGE_READY.windowLoaded = true;
        if (!PAGE_READY.windowLoadedAt) PAGE_READY.windowLoadedAt = Date.now();
      }, { once: true });
    }
  } catch (eWL) {}

  function isWaitPageLoadOn() {
    if (typeof ORCH !== 'undefined' && ORCH.active) return ORCH.waitPageLoad !== false;
    if (typeof ORCH !== 'undefined' && ORCH.waitPageLoad === false) return false;
    return S.waitPageLoad !== false;
  }

  function detectSpaMounted() {
    try {
      const rootEl = document.querySelector('#root, #app, #__next');
      if (rootEl) {
        if (!rootEl.children || rootEl.children.length === 0) return false;
        const txt = ((rootEl.innerText || rootEl.textContent || '').replace(/\s+/g, ' ').trim());
        if (txt.length >= 12) return true;
        const mediaCount = rootEl.querySelectorAll('img, canvas, svg, button, a, input').length;
        return mediaCount >= 2;
      }
      const body = document.body;
      if (!body) return false;
      let nonOwnNodes = 0;
      let nonOwnTextLen = 0;
      const kids = body.children || [];
      for (let i = 0; i < kids.length; i++) {
        const el = kids[i];
        if (!el || deadOwnUI(el)) continue;
        if (/^(SCRIPT|STYLE|LINK|NOSCRIPT|META)$/i.test(el.tagName)) continue;
        nonOwnNodes++;
        nonOwnTextLen += ((el.innerText || '').trim()).length;
      }
      return nonOwnNodes > 0 && (nonOwnTextLen >= 20 || document.querySelectorAll('button, a, img').length >= 3);
    } catch (eSM) {
      return true;
    }
  }

  function detectPageLoadingOverlay() {
    try {
      const vw = W.innerWidth || document.documentElement.clientWidth || 1024;
      const vh = W.innerHeight || document.documentElement.clientHeight || 768;
      const directSels = '.preloader, .page-loader, .page-loading, .loading-screen, .loading-overlay, .global-loading, .app-loading, .splash-screen, .full-loading, #loading, #preloader, [data-loading="true"], [aria-busy="true"], .ant-spin-spinning, .el-loading-mask, .v-overlay--active, .n-spin-body';
      const nodes = document.querySelectorAll(directSels);
      for (let i = 0; i < nodes.length && i < 40; i++) {
        const el = nodes[i];
        if (!el || deadOwnUI(el) || !visible(el)) continue;
        const r = el.getBoundingClientRect();
        const st = getComputedStyle(el);
        const bigFixed = (st.position === 'fixed' || st.position === 'sticky') && r.width >= vw * 0.4 && r.height >= vh * 0.4;
        const bigBox = r.width >= 160 && r.height >= 120;
        const txt = textOf(el).slice(0, 120);
        if (bigFixed || bigBox || /^(đang tải|vui lòng chờ|loading|initializing|đang kết nối|đang chuẩn bị)\b/i.test(txt)) {
          return true;
        }
      }
      // Quét lớp phủ toàn màn hình có class chứa loading/loader/spinner
      const wideNodes = document.querySelectorAll('[class*="loading"], [class*="loader"], [class*="spinner"]');
      for (let j = 0; j < wideNodes.length && j < 50; j++) {
        const el = wideNodes[j];
        if (!el || deadOwnUI(el) || !visible(el)) continue;
        const cls = classOf(el);
        if (/lazy|loaded|no-loading|not-loading/i.test(cls)) continue;
        const st = getComputedStyle(el);
        if (st.position !== 'fixed' && st.position !== 'absolute') continue;
        const r = el.getBoundingClientRect();
        if (r.width >= vw * 0.55 && r.height >= vh * 0.55 && Number(st.zIndex || 0) >= 10) {
          return true;
        }
      }
    } catch (eLO) {}
    return false;
  }

  function detectPageInteractive() {
    try {
      if (findPlay() || findUpdate()) return true;
      const rt = readTurns();
      if (rt && rt.found) return true;
      const cands = document.querySelectorAll('a, button, [role="button"], input, select');
      for (let i = 0; i < cands.length && i < 120; i++) {
        const el = cands[i];
        if (!el || deadOwnUI(el) || !visible(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width >= 24 && r.height >= 18) return true;
      }
    } catch (ePI) {}
    return false;
  }

  function checkPageReady() {
    const now = Date.now();
    if (!isWaitPageLoadOn()) {
      PAGE_READY.ready = true;
      if (!PAGE_READY.readyAt) PAGE_READY.readyAt = now;
      return { ready: true, allOk: true, status: 'bypass', reason: 'Đã tắt chế độ chờ tải trang' };
    }
    if (PAGE_READY.ready) {
      return { ready: true, allOk: true, status: 'ready', reason: 'Web đã tải xong hoàn toàn' };
    }
    if (document.readyState === 'complete' && !PAGE_READY.windowLoaded) {
      PAGE_READY.windowLoaded = true;
      PAGE_READY.windowLoadedAt = now;
    }
    const elapsedMs = now - PAGE_BOOT_AT;
    const sinceLoadMs = PAGE_READY.windowLoadedAt > 0 ? (now - PAGE_READY.windowLoadedAt) : 0;
    const lastNetMark = Math.max(NET.lastNetDoneAt || 0, NET.lastNetReqAt || 0);
    const netQuietMs = NET.inFlight > 0 ? 0 : (lastNetMark > 0 ? (now - lastNetMark) : elapsedMs);
    const fontsReady = !(document.fonts && document.fonts.status && document.fonts.status !== 'loaded');
    const baseInput = {
      enabled: true,
      alreadyReady: false,
      readyState: document.readyState,
      pageLoadEventFired: PAGE_READY.windowLoaded,
      elapsedMs: elapsedMs,
      sinceLoadMs: sinceLoadMs,
      spaMounted: detectSpaMounted(),
      hasInteractive: detectPageInteractive(),
      hasLoadingOverlay: detectPageLoadingOverlay(),
      inFlight: NET.inFlight || 0,
      netQuietMs: netQuietMs,
      fontsReady: fontsReady,
      stableMs: PAGE_READY.stableSince > 0 ? (now - PAGE_READY.stableSince) : 0,
      maxWaitMs: 15000
    };
    const res = evaluatePageReady(baseInput);
    if (res.allOk) {
      if (!PAGE_READY.stableSince) PAGE_READY.stableSince = now;
    } else if (!res.ready) {
      PAGE_READY.stableSince = 0;
    }
    // Đánh giá lại ngay với stableMs mới nhất
    const finalRes = res.allOk
      ? evaluatePageReady(Object.assign({}, baseInput, { stableMs: now - PAGE_READY.stableSince }))
      : res;

    PAGE_READY.lastStatus = finalRes.status;
    PAGE_READY.lastReason = finalRes.reason;
    if (finalRes.ready) {
      PAGE_READY.ready = true;
      PAGE_READY.readyAt = now;
      if (!PAGE_READY.logged) {
        PAGE_READY.logged = true;
        const sec = (elapsedMs / 1000).toFixed(1);
        if (finalRes.status === 'timeout') {
          addLog('Chờ tải web quá 15s (' + finalRes.reason + ') — bắt đầu chạy để tránh treo.', 'warn');
        } else {
          addLog('Web đã tải xong hoàn toàn (' + sec + 's) — bắt đầu chạy các bước.', 'info');
        }
      }
    }
    return finalRes;
  }

  function findSiteLoginLink() {
    try {
      const sels = 'a[href*="/user/login"], a[href*="/auth/login"], a[href*="/login"], a[href*="auth.garena.com"], a.login, button.login';
      const direct = document.querySelectorAll(sels);
      for (let i = 0; i < direct.length && i < 30; i++) {
        const el = direct[i];
        if (el && !deadOwnUI(el) && visible(el)) return el;
      }
      const navs = document.querySelectorAll('header a, header button, nav a, nav button, [class*="header"] a, [class*="header"] button, [class*="nav"] a, [class*="nav"] button');
      for (let i = 0; i < navs.length && i < 60; i++) {
        const el = navs[i];
        if (!el || deadOwnUI(el) || !visible(el)) continue;
        const txt = textOf(el).replace(/\s+/g, ' ').trim();
        if (/^(đăng nhập|dang nhap|login|sign in)$/i.test(txt)) return el;
      }
    } catch (eFL) {}
    return null;
  }
  function findSiteLogoutLink() {
    try {
      const sels = 'a[href*="/user/logout"], a[href*="/auth/logout"], a[href*="/logout"], a.logout, button.logout';
      const direct = document.querySelectorAll(sels);
      for (let i = 0; i < direct.length && i < 30; i++) {
        const el = direct[i];
        if (el && !deadOwnUI(el) && (el.tagName === 'A' || visible(el))) return el;
      }
      const navs = document.querySelectorAll('header a, header button, nav a, nav button, [class*="header"] a, [class*="header"] button, [class*="nav"] a, [class*="nav"] button');
      for (let i = 0; i < navs.length && i < 60; i++) {
        const el = navs[i];
        if (!el || deadOwnUI(el) || !visible(el)) continue;
        const txt = textOf(el).replace(/\s+/g, ' ').trim();
        if (/^(đăng xuất|dang xuat|thoát|logout|sign out)$/i.test(txt)) return el;
      }
    } catch (eFLO) {}
    return null;
  }
  function siteAuthState() {
    // v2.2.1 FIX BỎ WEB OAN: Nếu API mạng (/api/user/get, /api/user/state...) đã xác nhận ĐÃ ĐĂNG NHẬP
    // thì tin tuyệt đối API (tránh header mobile ẩn nút Đăng xuất trong menu hamburger hoặc còn link /login phụ gây báo nhầm 'out'!).
    if (NET.authState === 'in') return 'in';
    try {
      const logoutEl = document.querySelector(
        'a[href*="/logout"], a[href*="/user/logout"], a[href*="/auth/logout"], .user-info .nickname, header .nickname, [class*="header"] .nickname, [class*="user-name"]'
      );
      if (logoutEl && !deadOwnUI(logoutEl)) {
        const lt = textOf(logoutEl).replace(/\s+/g, ' ').trim();
        if (logoutEl.tagName === 'A' && /logout/i.test(logoutEl.getAttribute('href') || '')) return 'in';
        if (visible(logoutEl) && lt && lt.length >= 2 && !/^(đăng nhập|dang nhap|login|sign in)$/i.test(lt)) return 'in';
      }
      const navNodes = document.querySelectorAll(
        'header a, header button, nav a, nav button, [class*="header"] a, [class*="header"] button, [class*="nav"] a, [class*="nav"] button, a[href*="/login"], a[href*="/user/login"], a[href*="auth.garena.com"], a.login, button.login'
      );
      let sawLogin = false;
      const cap = Math.min(navNodes.length, 80);
      for (let i = 0; i < cap; i++) {
        const el = navNodes[i];
        if (!el || deadOwnUI(el) || !visible(el)) continue;
        const href = el.tagName === 'A' ? String(el.getAttribute('href') || '') : '';
        const txt = textOf(el).replace(/\s+/g, ' ').trim();
        if (/\/logout\b/i.test(href) || /^(đăng xuất|dang xuat|logout|sign out)$/i.test(txt)) return 'in';
        if (/\/(?:user\/|auth\/)?login\b|auth\.garena\.com/i.test(href) || /^(đăng nhập|dang nhap|login|sign in)$/i.test(txt)) {
          sawLogin = true;
        }
      }
      if (sawLogin) {
        if (NET.authState === 'out') return 'out';
        try {
          const trCheck = readTurns();
          if (trCheck && trCheck.found && trCheck.n !== null && trCheck.n > 0) return 'in';
        } catch (eAS2) {}
        return 'out';
      }
    } catch (eAS) {}
    if (NET.authState === 'out') return 'out';
    try {
      const tr2 = readTurns();
      if (tr2 && tr2.found) return 'in';
    } catch (eAS3) {}
    return 'unknown';
  }
  function mcMarkClick() {
    try {
      const st = deadStore();
      if (st) st.setItem('fco_ss_mc_click', JSON.stringify({ host: HOST, at: Date.now() }));
    } catch (e) {}
  }
  function mcClearClick() {
    try {
      const st = deadStore();
      if (st) st.removeItem('fco_ss_mc_click');
    } catch (e) {}
  }
  function mcClearBounce() {
    try {
      const st = deadStore();
      if (st) {
        st.removeItem('fco_ss_mc_click');
        st.removeItem('fco_ss_mc_bounce');
      }
    } catch (e) {}
  }
  function mcBounceInfo() {
    try {
      const st = deadStore();
      const rawB = st ? st.getItem('fco_ss_mc_bounce') : null;
      if (!rawB) return { n: 0, at: 0 };
      const b = JSON.parse(rawB);
      if (b && b.host === HOST && typeof b.n === 'number' && Date.now() - (b.at || 0) < 90000) {
        return b;
      }
    } catch (e) {}
    return { n: 0, at: 0 };
  }
  function mcBounceBlocked() {
    return mcBounceInfo().n >= 2;
  }
  (function mcRecordBounceOnLoad() {
    try {
      const st = deadStore();
      if (!st) return;
      const rawC = st.getItem('fco_ss_mc_click');
      if (!rawC) return;
      st.removeItem('fco_ss_mc_click');
      const c = JSON.parse(rawC);
      if (c && c.host === HOST && Date.now() - (c.at || 0) < 15000) {
        const prev = mcBounceInfo();
        st.setItem('fco_ss_mc_bounce', JSON.stringify({ host: HOST, n: (prev.n || 0) + 1, at: Date.now() }));
      }
    } catch (e) {}
  })();

  /* ---- v1.6 MÁY TRẠNG THÁI CHECK NV (1 LẦN DUY NHẤT / MỖI LẦN VÀO TRANG) ----
     Dùng timer GỐC (raw) nên không bị nén, độc lập với AUTO mở thẻ và AUTO dự đoán. */
  function mcFinish(note, skipRetry) {
    MC.running = false; MC.done = true;
    mcClearClick();
    if (MC.gotClaims === 0 && DAY.mx > 0 && DAY.my > 0 && DAY.mx >= DAY.my) {
      setQuestDone(true, '(bảng NV ' + DAY.mx + '/' + DAY.my + ' lượt)');
    }
    if (skipRetry) {
      setStatus('CHECK NV: ' + (note || 'bỏ qua') + '.', 'warn');
      addLog('CHECK NV bỏ qua (' + (note || 'chưa đăng nhập') + ').', 'warn');
    } else {
      setStatus('Check NV xong: +' + MC.gotClaims + ' lượt.' + (MC.sawBoard ? ' F5 hoặc bấm "CHECK NV NGAY" để check lại.' : ''), MC.gotClaims > 0 ? 'good' : '');
      addLog('CHECK NV xong (' + (note || 'xong') + '): nhận ' + MC.gotClaims + ' lượt.', MC.gotClaims > 0 ? 'good' : 'info');
    }
    // v1.9.6: cả chu trình mà CHƯA TỪNG thấy bảng NV -> TỰ THỬ LẠI tối đa 4 LẦN, cách 45s.
    // v2.1.1: KHÔNG retry mù nếu trang chưa đăng nhập hoặc đang bị khóa chống lặp auth!
    if (!skipRetry && !MC.sawBoard && DAY.done !== true && (MC.retries || 0) < 4 && siteAuthState() !== 'out' && !mcBounceBlocked() && !(typeof ORCH !== 'undefined' && ORCH.active)) {
      MC.retries = (MC.retries || 0) + 1;
      let nvDiag = '';
      try {
        const qAll = document.querySelectorAll('a[class*="refresh-quest"], a[class*="quest"], [class*="mission"]');
        let qVis = 0;
        Array.prototype.forEach.call(qAll, (x) => { if (visible(x)) qVis++; });
        const loggedOut = siteAuthState() === 'out';
        nvDiag = ' — nút NV: ' + qAll.length + ' tổng/' + qVis + ' hiện' + (loggedOut ? ' | TRANG CHƯA ĐĂNG NHẬP' : '');
        try { console.info('[FCO NV] chua thay bang NV' + nvDiag); } catch (eD1) {}
      } catch (eD2) {}
      setStatus('Check NV chưa thấy bảng NV — tự thử lại sau 45s (lần ' + MC.retries + '/4, không cần F5).', '');
      addLog('CHECK NV: lần này chưa thấy bảng NV' + nvDiag + ' — sẽ tự thử lại (lần ' + MC.retries + '/4).', 'warn');
      raw.st(() => {
        if (!MC.running && isAutoWorkAllowed() && (S.autoUpdate || isOrchRunningNow()) && siteAuthState() !== 'out' && !mcBounceBlocked()) {
          MC.done = false;
          missionCheckStart(true, true);
        }
      }, 45000);
    }
    renderStats();
  }
  function mcStep() {
    if (!MC.running) return;
    if (typeof PG !== 'undefined' && PG.blocked) { raw.st(mcStep, 300); return; }
    try {
    const now = Date.now();
    markProgress();
    if (missionBoardScope()) {
      MC.sawBoard = true; MC.updNoEffect = 0;
      mcClearBounce(); // bảng NV đã mở thật -> xóa cờ bounce
      closeMissionBoard();
      if (MC.phase === 'updwait') { MC.updUsed++; MC.phase = 'round'; }
      raw.st(mcStep, 200); return;
    }
    const sw = swalPopup();
    if (sw) {
      const swTxt = textOf(sw);
      if (PG_DANGER_CONFIRM_RE.test(swTxt)) {
        mcFinish('gặp popup xác nhận tiêu FC/MC hoặc đổi quà — dừng check NV để bảo vệ tài nguyên');
        return;
      }
      if (IS_TCSS_TPL) {
        const st = tcssNorm(swTxt);
        if (!/bạn có chắc chắn chọn quà này không|bạn đã chọn quà thành công|bạn đã đổi quà thành công/.test(st)) {
          MC.phase = 'round';
          mcFinish(TCSS_TAG + ': gặp popup lạ - KHÔNG tự bấm (tránh xác nhận FC/MC)');
          return;
        }
      }
      const cf = findConfirmIn(sw); if (cf) fireClick(cf); raw.st(mcStep, 160); return;
    }

    if (MC.phase === 'updwait') {
      // v2.1.0 TURBO: poll 140ms, timeout 1400ms (thay vì 400ms/2800ms) -> nhận diện bảng NV cực nhanh
      if (Date.now() - MC.updAt > 1400) {
        mcClearClick();
        MC.updNoEffect = (MC.updNoEffect || 0) + 1;
        if (MC.updNoEffect >= 2) { mcFinish('bấm "Cập nhật NV" không có phản hồi'); return; }
        MC.phase = 'round'; raw.st(mcStep, 140); return;
      }
      raw.st(mcStep, 140); return;
    }
    if (MC.phase === 'app') {
      // v2.1.1 AUTH-SAFE: chờ trạng thái đăng nhập (đặc biệt VQTG/TYPHU/TCSS tải /api/user/get sau khi render DOM)
      const auth = siteAuthState();
      const sinceBoot = now - PAGE_BOOT_AT;
      const sinceStart = now - (MC.startedAt || PAGE_BOOT_AT);
      if (auth === 'out') {
        if (NET.authState === 'out' && sinceStart >= 500) {
          mcFinish('chưa đăng nhập — bỏ qua check NV để tránh lặp auth', true);
          return;
        }
        if (sinceStart >= 5000 || ++MC.tries > 45) {
          mcFinish('chưa đăng nhập — bỏ qua check NV để tránh lặp auth', true);
          return;
        }
        raw.st(mcStep, 120); return;
      }
      if (auth === 'unknown' && sinceBoot < 1200) {
        raw.st(mcStep, 120); return;
      }
      const ready = findPlay() || findUpdate() || findMissionClaim() || readTurns().found;
      if (ready) { MC.phase = 'round'; raw.st(mcStep, 100); return; }
      const maxAppTries = (typeof ORCH !== 'undefined' && ORCH.active) ? 20 : 35;
      if (++MC.tries > maxAppTries) { mcFinish('trang không có bảng NV khả dụng'); return; }
      raw.st(mcStep, 120); return;
    }
    if (MC.phase === 'round') {
      if (siteAuthState() === 'out') {
        mcFinish('chưa đăng nhập — không bấm nút NV để tránh lặp auth', true);
        return;
      }
      // 1) Ưu tiên NHẬN mọi thứ đang claimable (400ms mỗi nút thay vì 1400ms -> nhanh gấp 3.5x)
      const claim = findMissionClaim();
      if (claim && DAY.claims < CLAIM_CAP_DAY) {
        try { if (!MC.claimedEls) MC.claimedEls = new WeakSet(); MC.claimedEls.add(claim); } catch (eClw) {}
        fireClick(claim);
        engine.claims++; MC.gotClaims++;
        DAY.claims++; saveDay(); setQuestDone(false);
        markProgress(); renderStats();
        setStatus('NV: vừa NHẬN lượt/thưởng #' + engine.claims + '...', 'good');
        raw.st(mcStep, 400);
        return;
      }
      // 2) Cập nhật NV thông minh: mở 1 lần đọc tiến độ; CHỈ cập nhật lần 2 nếu vòng 1 thực sự có nhận thưởng (tránh mở đóng bảng 2 lần vô ích)
      const singleUpdHost = (HOST === 'xmas.fconline.garena.vn' || HOST === 'toty.fconline.garena.vn' || HOST === 'vqtg.fconline.garena.vn' || HOST === 'typhu.fconline.garena.vn' || HOST === 'bilac.fconline.garena.vn' || IS_TCSS_TPL || IS_NCSS_TPL || HOST === 'fcohub.fconline.garena.vn' || HOST === 'hocvien.fconline.garena.vn' || HOST === 'cyber.fconline.garena.vn');
      const updMax = singleUpdHost ? 1 : (MC.gotClaims > 0 ? 2 : 1);
      if (MC.updUsed < updMax) {
        const upd = findUpdate();
        if (upd) {
          const hrefU = upd.tagName === 'A' ? String(upd.getAttribute('href') || '') : '';
          if (/\/(?:user\/|auth\/)?login\b|auth\.garena\.com/i.test(hrefU)) {
            mcFinish('nút NV trỏ về trang đăng nhập — bỏ qua', true);
            return;
          }
          mcMarkClick();
          fireClick(upd);
          markProgress();
          if (IS_NCSS_TPL) {
            const tplTag = (HOST === 'dcss.fconline.garena.vn') ? 'DCSS' : 'NCSS';
            MC.sawBoard = true;
            MC.updUsed = updMax;
            mcClearBounce();
            setStatus(tplTag + ': đã bấm "Nhận nhiệm vụ" hằng ngày — đang chờ cộng lượt ✓', 'good');
            raw.st(() => { mcFinish('đã bấm Nhận nhiệm vụ ' + tplTag); }, 900);
            return;
          }
          if (HOST === 'toty.fconline.garena.vn') {
            MC.sawBoard = true;
            MC.updUsed = updMax;
            mcClearBounce();
            setStatus('TOTY: đã bấm "Cập nhật nhiệm vụ" hằng ngày — đang chờ cộng lượt ✓', 'good');
            raw.st(() => { mcFinish('đã bấm Cập nhật nhiệm vụ TOTY'); }, 900);
            return;
          }
          if (HOST === 'fcohub.fconline.garena.vn' || HOST === 'hocvien.fconline.garena.vn' || HOST === 'cyber.fconline.garena.vn') {
            MC.sawBoard = true;
            MC.updUsed = updMax;
            mcClearBounce();
            setStatus('NV: đã cập nhật nhiệm vụ — đang kiểm tra quà có thể nhận...', 'good');
            raw.st(mcStep, 550);
            return;
          }
          setStatus('NV: đang cập nhật nhiệm vụ (' + (MC.updUsed + 1) + '/' + updMax + ')...', '');
          MC.updAt = Date.now(); MC.phase = 'updwait';
          raw.st(mcStep, 140);
          return;
        }
      }
      // 3) Không còn gì khả dụng -> KẾT THÚC NGAY
      mcFinish('hết NV khả dụng');
      return;
    }
    mcFinish('xong');
    } catch (eMc) { console.error('[FCO mcStep]', eMc); mcClearClick(); MC.running = false; MC.done = true; }
  }
  function missionCheckStart(force, keepRetries, fromUser) {
    if (!fromUser && !isAutoWorkAllowed()) return;
    if (!S.autoUpdate && !force && !isOrchRunningNow()) return;
    if (MC.running || (MC.done && !force)) return;
    if (!fromUser && isWaitPageLoadOn() && !checkPageReady().ready) return;
    if (!fromUser && mcBounceBlocked()) {
      MC.done = true;
      setStatus('Tạm khóa tự CHECK NV 90s (tránh lặp auth.garena.com) — bấm "CHECK NV NGAY" nếu đã đăng nhập.', 'warn');
      addLog('CHECK NV: phát hiện chuyển hướng lặp — tạm khóa tự check 90s.', 'warn');
      renderStats();
      return;
    }
    MC.running = true; MC.done = false; MC.phase = 'app'; MC.tries = 0; MC.updUsed = 0; MC.gotClaims = 0;
    MC.sawBoard = false; MC.updNoEffect = 0; MC.startedAt = Date.now();
    if (force && !keepRetries) MC.retries = 0;
    renderStats();
    if (force) addLog('CHECK NV: chạy nhanh theo yêu cầu.', 'info');
    else addLog('CHECK NV: bắt đầu quét nhanh 1 lần khi vào trang.', 'info');
    raw.st(mcStep, 80); // v2.1.0: bắt đầu sau 80ms thay vì 500ms
  }

  /* ---- LỊCH SỬ MỞ THẺ: CHỈ LƯU ĐÚNG THẺ/PHẦN THƯỞNG + DÙNG CHUNG MỌI SỰ KIỆN (v2.1.3) ---- */
  const HIST_KEY = 'fco_ss_history_all_v1';
  const HIST_MAX = 1000;
  const HIST_SITE_LIST = [
    { host: 'xmas.fconline.garena.vn',    code: 'XMAS',    name: 'Xmas Fest 2026' },
    { host: 'thangcap.fconline.garena.vn',code: 'THANGCAP',name: 'Thăng Cấp Đỉnh Cao' },
    { host: 'toty.fconline.garena.vn',    code: 'TOTY',    name: '27 Team of the Year' },
    { host: 'dcss.fconline.garena.vn',    code: 'DCSS',    name: 'Đường Chuyền Siêu Sao' },
    { host: 'legends.fconline.garena.vn', code: 'LEGENDS', name: 'Legends Match 2026' },
    { host: 'allstar.fconline.garena.vn', code: 'ALLSTAR', name: 'All-Star 2026' },
    { host: 'ngayhoi.fconline.garena.vn', code: 'NGAYHOI', name: 'Ngày Hội Bóng Đá' },
    { host: 'skht.fconline.garena.vn',    code: 'SKHT',    name: 'Đá Thảnh Thơi' },
    { host: 'cvvn.fconline.garena.vn',    code: 'CVVN',    name: 'Cổ Vũ Việt Nam' },
    { host: 'epl.fconline.garena.vn',     code: 'EPL',     name: 'Love EPL 26/27' },
    { host: 'ic26.fconline.garena.vn',    code: 'IC26',    name: 'Invitational Cup 26' },
    { host: 'fcpro.fconline.garena.vn',   code: 'FCPRO',   name: 'FC Pro All-Star 2026' },
    { host: 'ncss.fconline.garena.vn',    code: 'NCSS',    name: 'Nâng Cấp Siêu Sao' },
    { host: 'qbv.fconline.garena.vn',     code: 'QBV',     name: 'Quả Bóng Vàng 2026' },
    { host: 'tcss.fconline.garena.vn',    code: 'TCSS',    name: 'Tuyển Chọn Siêu Sao' },
    { host: 'typhu.fconline.garena.vn',   code: 'TYPHU',   name: 'Tỷ Phú 2.0' },
    { host: 'bilac.fconline.garena.vn',   code: 'BILAC',   name: 'Quẫy Bi Lắc' },
    { host: 'sieuxoay.fconline.garena.vn',code: 'S.XOAY',  name: 'Siêu Xoay' },
    { host: 'vqtg.fconline.garena.vn',    code: 'VQTG',    name: 'Vòng Quanh Thế Giới' },
    { host: 'fcohub.fconline.garena.vn',  code: 'FCOHUB',  name: 'FC Online Hub' },
    { host: 'hocvien.fconline.garena.vn', code: 'HOCVIEN', name: 'Học Viện FC Online' },
    { host: 'cyber.fconline.garena.vn',   code: 'CYBER',   name: 'Cyber Arena' }
  ];
  const HIST_BAD_IMG_RE = /close|icon-close|btn-|button|confetti|logo|bg-|background|frame|border|star|sparkle|error|warn|warning|alert|info|fail|sad|empty|avatar-default|garena-logo/i;
  const HIST_JUNK_RE = /\[error[^\]]*\]|\berror[_-][a-z0-9_-]+\b|an error occurred|không thể thực hiện|vui lòng thử lại|thử lại sau|đã xảy ra lỗi|có lỗi xảy ra|lỗi hệ thống|lỗi kết nối|lỗi máy chủ|máy chủ bận|thất bại|không thành công|không hợp lệ|thao tác quá nhanh|quá nhiều yêu cầu|too many requests|rate limit|bad request|server error|internal error|not found|forbidden|unauthorized|timeout|network error|hết thời gian|quá thời gian|chưa đến thời gian|chưa đến giờ|chưa mở|chưa bắt đầu|sự kiện đã kết thúc|đã kết thúc|đã hết hạn|đang bảo trì|bảo trì hệ thống|chưa đăng nhập|vui lòng đăng nhập|đăng nhập lại|hết phiên|phiên đăng nhập|chưa tạo (?:đội|hlv|nhân vật)|chưa liên kết|không tìm thấy|không đủ (?:lượt|điểm|fc|mc|vé|phiếu|điều kiện)|không có lượt|hết lượt|đạt giới hạn|giới hạn lượt|đã nhận rồi|đã nhận trước đó|không thể nhận|chắc chắn với dự đoán|dự đoán thành công|bình chọn thành công|dùng\s+\d+\s+phiếu|bạn có chắc chắn|bạn có muốn|trả phí|quay trả phí|xác nhận (?:bình chọn|dự đoán|đổi quà|mua|sử dụng|chọn|quay)|tốn\s+\d+|tiêu\s+\d+|trừ\s+\d+|hướng dẫn|thể lệ|bảng xếp hạng|lịch sử nhận quà|tiến độ nhiệm vụ|nhiệm vụ hằng ngày|danh sách nhiệm vụ|tổng số lượt tối đa|cập nhật nhiệm vụ|hoàn thành nhiệm vụ|chưa hoàn thành|dự đoán trận đấu|điểm hiện có|điểm dự đoán|tối thiểu là|tối đa là|chia hết cho|vượt quá số điểm|ngôi sao hi vọng|chọn mvp|chọn vđv|chọn cầu thủ|chọn khung thành|chọn gói quà|đang tải|vui lòng chờ|loading|xoay ngang màn hình|vui lòng xoay/i;
  const HIST_CARD_POS_RAW_RE = /(?:chúc mừng|bạn (?:đã )?nhận được|nhận được quà|trúng thưởng|trúng giải|phần thưởng|quà tặng)/i;
  const HIST_CARD_POS_CLEAN_RE = /(?:\b(?:bp|fc|mc|sp|ovr|icon|tm|cu|mdl|ut|bdo|wb|ws|gru|hg|rt|cc|dc|jnm|ln|spl|boe|ec|it|le|no7|svip|vip|ssr|ur|sr|toty|tots|euro|ucl|24ts|25ts|26ts|24ep|25ep|25hr|26hr|eu24|wc|vn|kl|ch|fco|dc|btb|cap|eb|ln|ntg|rm|rtg|up|vtr|wc22|23hw|23ng|24hr|25ng|25ty|26ty)\b|(?:^|[\s([+])(?:gói|thẻ|cầu thủ|hlv|hộp|rương|mảnh|chìa|vé|phiếu|xu|điểm|lượt|quà|túi|bộ|áo|huy hiệu|khung|biểu cảm|vật phẩm|giải đặc biệt|giải phụ|jackpot)(?:[\s)\]:.,!?]|$)|\d[\d.,]*\s*(?:bp|fc|mc|sp|triệu|tỷ|k\b|m\b)|\bx\s*\d+\b|\+\s*\d)/i;

  function histSiteInfo(host, fallbackSite) {
    const h = String(host || HOST || '').toLowerCase().trim();
    const found = HIST_SITE_LIST.find((x) => x.host === h);
    if (found) return found;
    const sub = h ? h.split('.')[0].toUpperCase() : '';
    return {
      host: h || HOST,
      code: sub || String(fallbackSite || SITE_NAME || 'FCO').split(/\s|-/)[0].toUpperCase().slice(0, 8),
      name: String(fallbackSite || h || SITE_NAME || 'Sự kiện FCO')
    };
  }
  function cleanHistText(raw) {
    let s = String(raw || '').replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!s) return '';
    // Bóc lặp ký hiệu nút đóng (×, ✕) và tiêu đề khung thông báo/chúc mừng ở đầu chuỗi
    let prev = '';
    while (s !== prev) {
      prev = s;
      s = s
        .replace(/^(?:[×✕✖✗✘]\s*)+/g, '')
        .replace(/^(?:thông báo|chúc mừng bạn đã nhận được|chúc mừng bạn nhận được|chúc mừng bạn|chúc mừng|bạn đã nhận được|bạn nhận được|phần thưởng của bạn|phần thưởng|quà nhận được|kết quả quay|kết quả mở thẻ|kết quả)\s*:?\s*/i, '')
        .replace(/\s*(?:xác nhận|đóng|tiếp tục|nhận quà|nhận ngay|quay tiếp|mở tiếp|ok|chia sẻ|share|[×✕✖✗✘])\s*$/i, '')
        .trim();
    }
    // Chuẩn hóa kiểu "1 30,000,000 BP" -> "30,000,000 BP" (giữ nguyên "1 Vé Quay" hay "1 Gói...")
    s = s.replace(/^1\s+(?=\d[\d.,]*\s*(?:bp|fc|mc|sp|xu|điểm|triệu|tỷ)\b)/i, '');
    return s.replace(/\s+/g, ' ').trim();
  }
  function normHistText(s) {
    return cleanHistText(s).toLowerCase();
  }
  function filterHistImgs(imgs) {
    if (!Array.isArray(imgs)) return [];
    const out = [];
    for (let i = 0; i < imgs.length && out.length < 3; i++) {
      const u = String(imgs[i] || '').trim();
      if (u && !HIST_BAD_IMG_RE.test(u) && out.indexOf(u) < 0) out.push(u);
    }
    return out;
  }
  function isValidCardEntry(rawText, imgs, opts) {
    const rawStr = String(rawText || '').replace(/[\r\n\t]+/g, ' ').replace(/\s+/g, ' ').trim();
    if (!rawStr) return false;
    const clean = cleanHistText(rawStr);
    if (!clean || clean.length < 2 || clean.length > 220) return false;
    if (/^(đang tải|loading|vui lòng chờ|ok|xác nhận|đóng|hủy|thông báo|chúc mừng|phần thưởng|kết quả|lỗi|error|success|true|false|null|undefined|\d{1,2})$/i.test(clean)) return false;
    if (HIST_JUNK_RE.test(rawStr) || HIST_JUNK_RE.test(clean)) return false;
    if (typeof PG_DANGER_CONFIRM_RE !== 'undefined' && (PG_DANGER_CONFIRM_RE.test(rawStr) || PG_DANGER_CONFIRM_RE.test(clean))) return false;
    if (typeof STOP_RE !== 'undefined' && (STOP_RE.test(rawStr) || STOP_RE.test(clean))) return false;
    if (typeof isDeadSessionText === 'function' && (isDeadSessionText(rawStr) || isDeadSessionText(clean))) return false;

    const o = opts || {};
    if (o.isNet || o.isExplicitReward) return true;
    // Popup chung / dữ liệu cũ di trú: BẮT BUỘC phải có dấu hiệu phần thưởng/thẻ thật (không nhận thông báo linh tinh)
    if (HIST_CARD_POS_RAW_RE.test(rawStr) || HIST_CARD_POS_CLEAN_RE.test(clean)) return true;
    return false;
  }
  function histNormalizeItem(it, fallbackHost) {
    if (!it || typeof it !== 'object') return null;
    const rawText = String(it.text || '');
    const imgs = filterHistImgs(it.imgs);
    const isNet = it.src === 'api' || (it.uid && String(it.uid).indexOf('net_') === 0);
    const isExp = !!it.exp;
    if (!isValidCardEntry(rawText, imgs, { isNet: isNet, isExplicitReward: isExp })) return null;
    const clean = cleanHistText(rawText).slice(0, 200);
    const info = histSiteInfo(it.host || fallbackHost || HOST, it.site);
    const t = Number(it.t) > 0 ? Number(it.t) : Date.now();
    const outItem = {
      t: t,
      text: clean,
      imgs: imgs,
      uid: it.uid ? String(it.uid) : ('mig_' + info.code + '_' + t + '_' + normHistText(clean).slice(0, 40)),
      src: isNet ? 'api' : 'dom',
      host: info.host,
      code: info.code,
      site: info.name
    };
    if (isExp) outItem.exp = true;
    if (it._domBound) outItem._domBound = true;
    return outItem;
  }
  function histMergeList(baseArr, extraArr, fallbackHost) {
    const out = [];
    const seenUid = new Set();
    const seenLegacySig = new Set();
    const pushOne = (rawItem, fbHost) => {
      const item = histNormalizeItem(rawItem, fbHost);
      if (!item) return;
      const uid = item.uid || '';
      const hasRealUid = !!(uid && uid.indexOf('mig_') !== 0);
      if (uid && seenUid.has(uid)) return;
      // v2.1.7 FIX GỐC "hết 4 lượt nhưng lịch sử chỉ thấy 3":
      // KHÔNG gộp theo seenSig (host|text|t/2000) đối với các mục có uid thật (net_/dom_/op_)!
      // Khi quay nhanh 4 lượt liên tiếp hoặc CHƠI 4 LẦN mà có 2 thẻ trùng tên trong cùng 2 giây,
      // trước đây seenSig đã âm thầm xóa mất 1 thẻ trùng. Chỉ dùng seenLegacySig cho dữ liệu cũ chưa có uid.
      if (!hasRealUid) {
        const sig = item.host + '|' + normHistText(item.text) + '|' + Math.floor(item.t / 2000);
        if (seenLegacySig.has(sig)) return;
        seenLegacySig.add(sig);
      }
      if (uid) seenUid.add(uid);
      out.push(item);
    };
    if (Array.isArray(baseArr)) baseArr.forEach((x) => pushOne(x, x && x.host));
    if (Array.isArray(extraArr)) extraArr.forEach((x) => pushOne(x, fallbackHost || (x && x.host)));
    out.sort((a, b) => (b.t || 0) - (a.t || 0));
    if (out.length > HIST_MAX) out.length = HIST_MAX;
    return out;
  }

  const HIST = [];
  function syncHistFromGM(withMigration) {
    let remote = [];
    try {
      const gm = GM_getValue(HIST_KEY, null);
      if (Array.isArray(gm)) remote = gm;
    } catch (e) {}
    let merged = histMergeList(HIST, remote, null);
    let migrated = false;
    if (withMigration) {
      // Di trú dữ liệu hợp lệ từ các key cũ theo từng web + dọn sạch thông báo rác cũ
      const legacyHosts = HIST_SITE_LIST.map((s) => s.host);
      if (HOST && legacyHosts.indexOf(HOST) < 0) legacyHosts.push(HOST);
      legacyHosts.forEach((h) => {
        const k = 'fco_ss_history::' + String(h).toLowerCase().trim();
        let oldArr = null;
        try { oldArr = GM_getValue(k, null); } catch (e1) {}
        if (Array.isArray(oldArr) && oldArr.length) {
          merged = histMergeList(merged, oldArr, h);
          migrated = true;
          try { GM_setValue(k, []); } catch (eClear) {}
        }
      });
      try {
        const lsOld = localStorage.getItem(HK('fco_ss_history'));
        if (lsOld) {
          const parsed = JSON.parse(lsOld);
          if (Array.isArray(parsed) && parsed.length) {
            merged = histMergeList(merged, parsed, HOST);
            migrated = true;
          }
          localStorage.removeItem(HK('fco_ss_history'));
        }
      } catch (eLs) {}
      try {
        const gmLegacy = GM_getValue('fco_ss_history', null);
        if (Array.isArray(gmLegacy) && gmLegacy.length) {
          merged = histMergeList(merged, gmLegacy, HOST);
          migrated = true;
          GM_setValue('fco_ss_history', []);
        }
      } catch (eLeg) {}
    }
    HIST.length = 0;
    for (let i = 0; i < merged.length; i++) HIST.push(merged[i]);
    if (migrated || remote.length !== HIST.length) {
      try { GM_setValue(HIST_KEY, HIST.slice(0, HIST_MAX)); } catch (eSv) {}
    }
    return HIST;
  }
  syncHistFromGM(true);

  function saveH(forceOverwrite) {
    let toSave = HIST;
    if (!forceOverwrite) {
      try {
        const remote = GM_getValue(HIST_KEY, null);
        if (Array.isArray(remote) && remote.length) {
          const merged = histMergeList(HIST, remote, null);
          HIST.length = 0;
          for (let i = 0; i < merged.length; i++) HIST.push(merged[i]);
          toSave = HIST;
        }
      } catch (e) {}
    }
    const sliced = toSave.slice(0, HIST_MAX);
    try { GM_setValue(HIST_KEY, sliced); } catch (e) {}
  }
  try {
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) { syncHistFromGM(false); updateHistBtn(); }
    });
  } catch (eSHL) {}
  function updateHistBtn() {
    const hb = document.getElementById('fco-ss-hist-btn');
    if (hb) hb.textContent = 'XEM LỊCH SỬ MỞ THẺ (' + HIST.length + ')';
  }
  let histDomSeq = 0;
  function addHistory(text, imgs, uid, opts) {
    const isNet = !!(uid && String(uid).indexOf('net_') === 0);
    const isExplicitReward = !!(opts && opts.isExplicitReward);
    const cleanImgs = filterHistImgs(imgs);
    if (!isValidCardEntry(text, cleanImgs, { isNet: isNet, isExplicitReward: isExplicitReward })) return false;
    const clean = cleanHistText(text);
    if (!clean || clean.length < 2) return false;

    // Đồng bộ mới nhất từ GM trước khi thêm để dùng chung 100% giữa mọi web/tab
    syncHistFromGM(false);
    const now = Date.now();
    const key = uid || ('op' + engine.opens + '_' + (++histDomSeq) + '_' + now + ':' + clean.slice(0, 90));
    const normNew = normHistText(clean);
    const info = histSiteInfo(HOST, SITE_NAME);

    // Kiểm tra chống trùng 1-1 trên 12 mục gần nhất cùng web (v2.1.7):
    // - API (net_) CHỈ chặn nếu trùng chính xác uid -> 2 lượt quay liên tiếp (hoặc CHƠI 4 LẦN) ra trùng thẻ LUÔN lưu ĐỦ 100%!
    // - DOM (dom_) ghép 1-1 với đúng 1 mục net_ chưa gắn (_domBound) trong vòng 3s để bổ sung ảnh và tránh ghi đúp,
    //   KHÔNG nuốt nhầm lượt quay kế tiếp nếu lượt kế chỉ bắt qua DOM.
    const scanCap = Math.min(HIST.length, 12);
    for (let i = 0; i < scanCap; i++) {
      const h = HIST[i];
      if (!h) continue;
      if (h.uid && h.uid === key) return false;
      if (!isNet && !h._domBound && h.host === info.host && (now - h.t) < 3000 && h.uid && String(h.uid).indexOf('net_') === 0) {
        const normOld = normHistText(h.text);
        if (normOld && (normOld === normNew || normNew.indexOf(normOld) >= 0 || normOld.indexOf(normNew) >= 0)) {
          h._domBound = true;
          if (cleanImgs.length) {
            if (!Array.isArray(h.imgs)) h.imgs = [];
            for (let j = 0; j < cleanImgs.length && h.imgs.length < 3; j++) {
              if (cleanImgs[j] && h.imgs.indexOf(cleanImgs[j]) < 0) {
                h.imgs.push(cleanImgs[j]);
              }
            }
          }
          saveH(true);
          return false;
        }
      }
    }

    const entry = {
      t: now,
      text: clean.slice(0, 200),
      imgs: cleanImgs,
      uid: key,
      src: isNet ? 'api' : 'dom',
      host: info.host,
      code: info.code,
      site: info.name
    };
    if (isExplicitReward) entry.exp = true;
    HIST.unshift(entry);
    if (HIST.length > HIST_MAX) HIST.length = HIST_MAX;
    updateHistBtn();
    saveH(true);
    return true;
  }
  function extractImgsFromNode(root, maxCount) {
    const imgs = [];
    if (!root) return imgs;
    try {
      root.querySelectorAll('img').forEach((im) => {
        const src = (im.getAttribute && (im.getAttribute('src') || im.getAttribute('data-src'))) || im.src || '';
        if (src && !HIST_BAD_IMG_RE.test(src) && imgs.indexOf(src) < 0 && imgs.length < maxCount) imgs.push(src);
      });
      if (imgs.length < maxCount) {
        root.querySelectorAll('[style*="background-image"]').forEach((bn) => {
          const m = /url\(["']?([^"')]+)["']?\)/i.exec(bn.getAttribute('style') || '');
          if (m && m[1] && !HIST_BAD_IMG_RE.test(m[1]) && imgs.indexOf(m[1]) < 0 && imgs.length < maxCount) imgs.push(m[1]);
        });
      }
    } catch (eEI) {}
    return imgs;
  }
  function histPopupIsAlertOrError(popup) {
    if (!popup || !popup.querySelector) return false;
    try {
      const cls = String(popup.className || '');
      if (/\b(?:swal2-icon-error|swal2-icon-warning|swal2-icon-question|modal-error|popup-error|alert-error)\b/i.test(cls)) return true;
      if (popup.querySelector('.swal2-icon-error.swal2-icon-show, .swal2-icon-warning.swal2-icon-show, .swal2-icon-question.swal2-icon-show, .swal2-error, .swal2-warning')) return true;
    } catch (e) {}
    return false;
  }
  // Trích xuất tất cả thẻ/vật phẩm từ một popup kết quả (v2.1.3: lọc gắt mọi popup lỗi/thông báo không liên quan)
  function extractPopupRewards(popup, isExplicitReward) {
    if (!popup || popup.__fcoHistLogged) return 0;
    try {
      if (popup.getAttribute && popup.getAttribute('data-fco-hist-logged') === '1') return 0;
      if (popup.closest && popup.closest('[data-fco-hist-logged="1"]')) return 0;
      if (popup.querySelector && popup.querySelector('[data-fco-hist-logged="1"]')) return 0;
      if (typeof pgIsMission === 'function' && pgIsMission(popup)) return 0;
      if (typeof pgIsPredictModal === 'function' && pgIsPredictModal(popup)) return 0;
      const mb = typeof missionBoardScope === 'function' ? missionBoardScope() : null;
      if (mb && (popup === mb || popup.contains(mb) || mb.contains(popup))) return 0;
    } catch (eDHL) {}
    if (histPopupIsAlertOrError(popup)) {
      popup.__fcoHistLogged = true;
      try { if (popup.setAttribute) popup.setAttribute('data-fco-hist-logged', '1'); } catch (eSE) {}
      return 0;
    }
    const ptext = textOf(popup);
    if (!ptext) return 0;
    if (STOP_RE.test(ptext) || isDeadSessionText(ptext) || HIST_JUNK_RE.test(ptext)) {
      popup.__fcoHistLogged = true;
      try { if (popup.setAttribute) popup.setAttribute('data-fco-hist-logged', '1'); } catch (eSJ) {}
      return 0;
    }
    const cleanCheck = cleanHistText(ptext);
    if (!cleanCheck || cleanCheck.length < 2) return 0; // shell rỗng chưa render xong -> chờ đọc lại

    const explicitFlag = !!isExplicitReward || !!(popup.matches && popup.matches(
      '.modal-received-gift, .modal-received-gifts, .modal-jackpot, .result-reward, .result-rewards, .popup-rewards, .spin-reward, [class*="modal-reward"], [class*="reward-popup"]'
    ));
    const itemNodes = popup.querySelectorAll(
      '.item-result-multi__item, .spin-reward__item, .result-reward__item, .result-rewards__card, .modal-received-gifts .gift-item, ' +
      '.reward-list__item, .list-gift__item, [class*="reward-item"], [class*="reward__item"], ' +
      '[class*="gift-item"], [class*="gift__item"], [class*="prize-item"], [class*="card-item"]'
    );
    let count = 0;
    const baseUid = 'dom_' + Date.now() + '_' + (++histDomSeq) + '_' + engine.opens;
    if (itemNodes && itemNodes.length > 1) {
      itemNodes.forEach((node, idx) => {
        const itxt = textOf(node);
        if (!itxt || cleanHistText(itxt).length < 2) return;
        const imgs = extractImgsFromNode(node, 2);
        if (addHistory(itxt, imgs, baseUid + '_' + idx, { isExplicitReward: explicitFlag || true })) {
          count++;
        }
      });
    }
    if (count === 0) {
      const imgs = extractImgsFromNode(popup, 3);
      if (addHistory(ptext, imgs, baseUid, { isExplicitReward: explicitFlag })) {
        count = 1;
      }
    }
    popup.__fcoHistLogged = true;
    try { if (popup.setAttribute) popup.setAttribute('data-fco-hist-logged', '1'); } catch (eSHL) {}
    return count;
  }
  // v2.1.3: Quét tức thì popup quà (tách rõ modal quà thật vs popup thông báo/Swal chung để không bao giờ lưu nhầm lỗi)
  function histScanPopupsNow() {
    try {
      const seen = new Set();
      const pm = document.querySelector(PRED_SEL.modal);
      const mm = (typeof missionBoardScope === 'function' && missionBoardScope()) || document.querySelector('[class*="modal-missions"], .modal-mission');
      const explicitNodes = document.querySelectorAll(
        '.modal-received-gift, .modal-received-gifts, .modal-jackpot, ' +
        '.result-reward, .result-rewards, .popup-rewards, .spin-reward, [class*="modal-reward"], [class*="reward-popup"]'
      );
      for (let i = 0; i < explicitNodes.length; i++) {
        const n = explicitNodes[i];
        if (!n || seen.has(n) || n.__fcoHistLogged || !visible(n)) continue;
        if (typeof deadOwnUI === 'function' && deadOwnUI(n)) continue;
        if (typeof pgIsMission === 'function' && pgIsMission(n)) continue;
        if (typeof pgIsPredictModal === 'function' && pgIsPredictModal(n)) continue;
        if (mm && (n === mm || mm.contains(n) || n.contains(mm))) continue;
        seen.add(n);
        extractPopupRewards(n, true);
      }
      const genericNodes = document.querySelectorAll('.swal2-popup, [class*="modal-result"], ' + MODAL_SCOPE_SEL + ', [role="dialog"]');
      for (let i = genericNodes.length - 1; i >= 0; i--) {
        const c = genericNodes[i];
        if (!c || seen.has(c) || c.__fcoHistLogged || !visible(c)) continue;
        if (c.classList && c.classList.contains('swal2-container')) continue;
        if (typeof deadOwnUI === 'function' && deadOwnUI(c)) continue;
        if (typeof pgIsMission === 'function' && pgIsMission(c)) continue;
        if (pm && (c === pm || pm.contains(c) || c.contains(pm))) continue;
        if (mm && (c === mm || mm.contains(c) || c.contains(mm))) continue;
        if (typeof pgIsPredictModal === 'function' && pgIsPredictModal(c)) continue;
        // Chỉ nhận modal/overlay thực sự (dialog, ReactModal, Swal, hoặc fixed đủ kích thước)
        let isModal = c.tagName === 'DIALOG' || c.getAttribute('role') === 'dialog' ||
          (c.classList && c.classList.contains('swal2-popup')) ||
          !!(c.closest && c.closest('[class*="ReactModal__Overlay"], .swal2-container'));
        if (!isModal) {
          let anc = c, k = 0;
          while (anc && anc !== document.body && k++ < 8) {
            if (W.getComputedStyle(anc).position === 'fixed') { isModal = true; break; }
            anc = anc.parentElement;
          }
        }
        if (!isModal) continue;
        const r = c.getBoundingClientRect();
        if (r.width < 220 || r.height < 100) continue;
        seen.add(c);
        extractPopupRewards(c, false);
      }
    } catch (eHS) {}
  }

  /* ---- TIẾN ĐỘ + CHỐNG ĐƠ ---- */
  function markProgress() {
    engine.lastProgress = Date.now();
  }
  function clearReloadGuard() {
    try { sessionStorage.removeItem('fco_ss_reloads'); } catch (e) {}
    try { sessionStorage.removeItem('fco_ss_dead'); } catch (e2) {} // v1.9.38: mở được thẻ = phiên còn sống -> xóa đếm "reload vì hết phiên"
  }
  function scheduleReload(reason) {
    if (engine.reloading) return;
    engine.reloading = true;
    let box = { count: 0, start: Date.now() };
    try {
      const rb = sessionStorage.getItem('fco_ss_reloads');
      if (rb) box = JSON.parse(rb);
    } catch (e) {}
    if (Date.now() - box.start > 5 * 60 * 1000) box = { count: 0, start: Date.now() };
    box.count++;
    try { sessionStorage.setItem('fco_ss_reloads', JSON.stringify(box)); } catch (e) {}
    if (box.count > 3) {
      engine.reloading = false;
      stopAuto('Reload 3 lần vẫn đơ - AUTO tắt để bạn kiểm tra thủ công.', 'bad');
      return;
    }
    setStatus(reason + ' (reload ' + box.count + '/3...)', 'bad');
    addLog(reason, 'bad');
    raw.st(() => { location.reload(); }, 800);
  }

  function setStatus(msg, kind) {
    const el = document.getElementById('fco-ss-status');
    if (!el) return;
    el.textContent = msg;
    el.style.color = kind === 'bad' ? '#ff6b6b' : kind === 'good' ? '#39e75f' : '#ffd75e';
  }

  function stopAuto(reason, kind) {
    S.autoOn = false; saveS();
    engine.running = false;
    syncUI();
    setStatus(reason, kind || 'bad');
    addLog(reason, 'bad');
    // v1.9.41: mọi lần TỰ tắt (hết lượt/lỗi) khoá cổng "có lượt tự bật" 60s, tránh vòng lặp
    // bật->tắt->bật khi site còn báo lỗi. Chỉ BẬT TAY mới xoá khoá.
    // v1.9.43: POPUP KHÔNG còn đi qua stopAuto nữa (gate tự đóng, giữ AUTO) -> khoá này
    // không ảnh hưởng luồng "đóng popup rồi quay tiếp".
    try { if (typeof PG !== 'undefined') PG.holdUntil = Date.now() + 60000; } catch (ePG0) {}
  }

  /* ============================================================
   * 7a) AUTO THEO LƯỢT + SKHT TỰ ĐIỀU PHỐI TUẦN (v1.9.6)
   * ============================================================ */
  // v1.9.6: Bật AUTO dùng chung (nút panel + cổng "có lượt tự bật")
  function startAuto(msg) {
    // v2.1.0 CHỐNG XUNG ĐỘT: bật Mở thẻ thì tự tắt Dự đoán (không để 2 engine tranh modal/nút bấm)
    if (S.predOn && !HAS_QBV) {
      try { stopPred('Tự nhường luồng cho Mở thẻ (chống xung đột).', 'info'); } catch (eX0) {}
    }
    S.autoOn = true; S.pgPaused = false; saveS();
    engine.running = true;
    engine.lastPopupEl = null; engine.popupRepeat = 0;
    engine.lastTurnCount = -1; engine.everSawPlay = false;
    engine.lastProgress = Date.now(); engine.reloading = false;
    engine.manualStartAt = Date.now();
    engine.lastPlay = 0;
    engine.deadClickStreak = 0;
    engine.spinLockUntil = 0;
    engine.eplBallSince = 0;
    engine.gateAt = 0;
    if (typeof NET !== 'undefined') {
      NET.turns = null;
      NET.turnsAt = 0;
    }
    if (typeof NCSS !== 'undefined') {
      NCSS.manualChecked = false;
      NCSS.manualProbed = false;
      NCSS.lastStatus = '';
      NCSS.lastKey = '';
    }
    engine.noTurnHoldUntil = 0;
    try { if (typeof PG !== 'undefined') { PG.holdUntil = 0; PG.lastEl = null; PG.noResume = false; PG.triesEl = null; PG.tries = 0; PG.closeAt = 0; } } catch (ePG1) {}
    syncUI();
    setStatus(msg || 'AUTO mở thẻ đang chạy...', 'good');
    addLog(msg || ('Bật Mở thẻ trên ' + SITE_NAME), 'info');
  }

  /* ---- v1.9.39 (TCSS): TUYỂN CHỌN SIÊU SAO - CHỈ CHƠI LƯỢT MIỄN PHÍ ----
     Quy tắc an toàn:
       - CHỈ bấm anchor có text CHÍNH XÁC "Chơi miễn phí" (span.free) và đang bật.
       - TUYỆT ĐỐI không bấm "10 FC", "20 FC", "190 FC", "Chơi bằng FC/MC"...
       - Modal BẮT BUỘC chọn 1 trong 2 phần quà (.modal-drap-gift):
         mặc định CHỜ BẠN chọn; chỉ tự chọn khi bật "TCSS: tự chọn quà".
       - Modal quà tích lũy (.modal-select): LUÔN để bạn chọn tay (quyết định giá trị).
       - Vòng quay đặc biệt dùng Vé: KHÔNG tự quay/tiêu Vé.
       - Popup quà đã nhận (.modal-received-gift(s)): chỉ đóng, không chọn.
       - Mọi modal React lạ (đăng ký/draft/dùng thẻ...) -> KHÔNG bấm.
     Prefix log/status: "TCSS:". */
  const TCSS = { swalAt: 0, giftCount: 0, giftAt: 0, recvAt: 0, recvTries: 0, lastKey: '', lastStatus: '', recvLoggedEl: null };
  function tcssNorm(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }
  function tcssSay(msg, kind, key) {
    if (key && TCSS.lastKey !== key) {
      TCSS.lastKey = key;
      addLog(TCSS_TAG + ': ' + msg, kind === 'bad' ? 'bad' : kind === 'good' ? 'good' : 'info');
    }
    if (TCSS.lastStatus !== msg) {
      TCSS.lastStatus = msg;
      setStatus(TCSS_TAG + ': ' + msg, kind || '');
    }
  }
  // CHỈ anchor "Chơi miễn phí" đang bật. scope = modal (nếu có), mặc định khu quay chính.
  // v1.9.42 TCSS + v1.1.0 THĂNG CẤP ĐỈNH CAO:
  //   - TCSS: .spin__play__mid a chứa span.free === "Chơi miễn phí", ưu tiên img spin1.png.
  //   - THANGCAP: [class*="spin-play"] a[class*="spin-play__btn"] chứa span[class*="free"] === "Chơi miễn phí"
  //     (ưu tiên btn-first-free / btn-1; khóa tuyệt đối btn-first 10FC và mọi nút 20/190/900/1800 FC/MC).
  function tcssFreeBtn(scope) {
    if (!IS_TCSS_TPL) return null;
    const isThangCap = (HOST === 'thangcap.fconline.garena.vn');
    const root = scope || document;
    const nodes = root.querySelectorAll(scope ? 'a' : (isThangCap ? '[class*="spin-play"] a[class*="spin-play__btn"], a[class*="spin-play__btn"]' : '.spin__play__mid a'));
    const parseBtnCount = (a) => {
      if (isThangCap) {
        const cls = classOf(a);
        if (/btn-first-free|btn-1(?:_|(?:\b|$))/i.test(cls) && !/btn-10|btn-100/i.test(cls)) return 1;
        if (/btn-100/i.test(cls)) return 100;
        if (/btn-50/i.test(cls)) return 50;
        if (/btn-10/i.test(cls)) return 10;
        return 1;
      }
      const im = a.querySelector('img');
      const src = String((im && im.getAttribute && im.getAttribute('src')) || '');
      const mm = /spin(\d+)\.png/i.exec(src);
      return mm ? (parseInt(mm[1], 10) || 1) : 1;
    };
    let best = null, bestN = Infinity;
    for (const a of nodes) {
      if (!visible(a) || isDisabled(a)) continue;
      const p = a.parentElement;
      if (p && isDisabled(p)) continue; // .spin__play__mid.disabled
      const fs = isThangCap ? a.querySelector('span[class*="free"]') : a.querySelector('span.free');
      if (!fs) continue;
      const t = tcssNorm(textOf(fs));
      if (t !== 'chơi miễn phí') continue; // CHÍNH XÁC, không dính FC/MC
      if (/(fc|mc|\d)/i.test(t)) continue;
      const fullTxt = tcssNorm(textOf(a));
      if (/(fc|mc|\d)/i.test(fullTxt)) continue;
      const href = a.getAttribute && a.getAttribute('href');
      if (href && /^https?:/i.test(href)) continue;
      const n = parseBtnCount(a);
      if (n < bestN) { bestN = n; best = a; }
      if (n === 1) break;
    }
    // v1.9.46: nếu hết lượt miễn phí và người dùng BẬT tùy chọn quay trả phí (ORCH luôn khóa false)
    if (!best && S.tcssPaid) {
      let paidBest = null, paidN = Infinity;
      for (const a of nodes) {
        if (!visible(a) || isDisabled(a)) continue;
        const p = a.parentElement;
        if (p && isDisabled(p)) continue;
        const n = parseBtnCount(a);
        if (n < paidN) { paidN = n; paidBest = a; }
        if (n === 1) break;
      }
      return paidBest;
    }
    return best;
  }
  function tcssFindBtn(scope, re) {
    const nodes = scope.querySelectorAll('a.btn, button.btn, button, a');
    for (const b of nodes) {
      if (!visible(b) || isDisabled(b)) continue;
      if (re.test(tcssNorm(textOf(b)))) return b;
    }
    return null;
  }
  // true = đã xử lý/khóa engine chung cho tick này.
  function tcssTick(now) {
    if (!IS_TCSS_TPL) return false;
    // v1.9.41 POPUP GATE: đang có popup/thông báo -> KHÔNG bấm gì (kể cả khi AUTO đã tắt),
    // và trả TRUE để engine chung không chen vào.
    if (typeof PG !== 'undefined' && PG.blocked) return true;
    if (engine.reloading) return true;
    // v1.9.39 (QA L4): popup HẾT PHIÊN (Unauthorized) là Swal/ReactModal -> nhường deadWatch xử lý.
    if (typeof isDeadSessionText === 'function' && typeof findPopup === 'function') {
      const dp = findPopup();
      if (dp && isDeadSessionText(textOf(dp))) return false;
    }
    // v1.1.0: đóng popup quà/thông báo Giáng sinh (.modal-received-gift/.modal-jackpot) ngay cả trước pha NV nếu bảng NV không mở
    const recvEarly = !missionBoardScope()
      ? Array.prototype.find.call(document.querySelectorAll('.modal-received-gift, .modal-received-gifts, .modal-jackpot'), visible)
      : null;
    if (recvEarly && isAutoWorkAllowed()) {
      try {
        if (TCSS.recvLoggedEl !== recvEarly) {
          TCSS.recvLoggedEl = recvEarly;
          extractPopupRewards(recvEarly);
        }
      } catch (eTCSSH0) { console.error('[FCO tcss hist]', eTCSSH0); }
      if (now - TCSS.recvAt >= 500) {
        TCSS.recvAt = now;
        TCSS.recvTries = (TCSS.recvTries || 0) + 1;
        const x0 = recvEarly.querySelector('a.close, [data-dismiss="modal"], .close');
        if (x0 && visible(x0) && !isDisabled(x0)) fireClick(x0);
        else {
          const ovR0 = recvEarly.closest('[class*="ReactModal__Overlay"]');
          if (ovR0 && TCSS.recvTries % 2 === 1) fireClick(ovR0);
          else sendEsc();
        }
      }
      tcssSay('popup quà/thông báo - chỉ đóng, không chọn thêm.', '', 'recv');
      return true;
    }
    if (MC.running || missionBoardScope()) return false; // nhường chu trình CHECK NV
    if (S.autoOn) markProgress(); // trang đang được điều khiển = còn sống

    // (a) Swal: chỉ bấm Xác nhận cho đúng luồng chọn quà; Swal khác nhường engine chung
    const sw = swalPopup();
    if (sw) {
      if (!isAutoWorkAllowed()) return true;
      const st = tcssNorm(textOf(sw));
      const needConfirm = /bạn có chắc chắn chọn quà này không|bạn có chắc chắn muốn đổi quà/.test(st) ||
        (S.tcssPaid && /bạn có chắc chắn muốn chơi|fc|mc/i.test(st));
      const done = /bạn đã chọn quà thành công|bạn đã đổi quà thành công/.test(st);
      if (needConfirm || done) {
        if (now - TCSS.swalAt >= 1000) {
          TCSS.swalAt = now;
          const cf = sw.querySelector('.swal2-confirm') || findConfirmIn(sw);
          if (cf && !isDisabled(cf)) {
            fireClick(cf);
            tcssSay(done ? 'đã chọn quà xong - đóng thông báo.' : 'đã bấm "Xác nhận" chọn quà.', 'good', done ? 'swal-done' : 'swal-confirm');
          }
        }
        return true;
      }
      // v1.9.39 SAFETY: Swal lạ -> KHÔNG tự bấm. Có thể là xác nhận quay FC/MC hoặc lỗi.
      if (/không có lượt|hết lượt|không đủ lượt/.test(st) && S.autoOn) {
        stopAuto(TCSS_TAG + ': site báo hết lượt miễn phí - AUTO tắt (chờ lượt mới).', 'bad');
        return true;
      }
      tcssSay('popup thông báo khác - tool KHÔNG tự bấm (tránh xác nhận quay FC/MC). Bạn tự đóng/xử lý.', 'warn', 'swal-other');
      return true;
    }

    // (b) Modal BẮT BUỘC chọn 1 trong 2 phần quà
    const drap = Array.prototype.find.call(document.querySelectorAll('.modal-drap-gift'), visible);
    if (drap) {
      if (!isAutoWorkAllowed() || !S.tcssGift) {
        tcssSay('modal BẮT BUỘC chọn 1 trong 2 phần quà - đang chờ BẠN chọn (bật AUTO & tự chọn quà nếu muốn).', 'warn', 'gift-wait');
        return true;
      }
      if (TCSS.giftCount >= 3) {
        tcssSay('đã bấm "Chọn quà" 3 lần nhưng modal chưa đóng - bạn chọn tay giúp.', 'warn', 'gift-stuck');
        return true;
      }
      if (now - TCSS.giftAt >= 2500) {
        const pick = tcssFindBtn(drap, /^chọn quà$/i);
        if (pick) {
          TCSS.giftAt = now; TCSS.giftCount++;
          fireClick(pick);
          tcssSay('bắt buộc chọn 1 trong 2 phần quà - đã bấm "Chọn quà" đầu tiên (lần ' + TCSS.giftCount + '/3).', 'good', 'gift-pick');
        } else {
          tcssSay('modal chọn quà: không thấy nút "Chọn quà" đang bật - chờ...', 'warn', 'gift-nobtn');
        }
      }
      return true;
    }

    // (c) Vòng quay đặc biệt (Vé) - KHÔNG tự quay/tiêu Vé
    const wheel = Array.prototype.find.call(document.querySelectorAll('.modal-spin-wheel'), visible);
    if (wheel) {
      tcssSay('Vòng quay đặc biệt dùng Vé - tool KHÔNG tự quay/tiêu Vé. Bạn tự quay hoặc đóng modal.', 'warn', 'wheel-wait');
      return true;
    }

    // (d) Modal quà tích lũy (.modal-select): LUÔN thủ công - quyết định giá trị
    const sel = Array.prototype.find.call(document.querySelectorAll('.modal-select'), visible);
    if (sel) {
      tcssSay('modal quà tích lũy - đang chờ BẠN chọn (tool KHÔNG tự chọn quà tích lũy).', 'warn', 'sel-wait');
      return true;
    }

    // (e) Popup KẾT QUẢ (quà đã nhận / jackpot): chỉ đóng khi AUTO/chuỗi đang chạy
    const recv = Array.prototype.find.call(document.querySelectorAll('.modal-received-gift, .modal-received-gifts, .modal-jackpot'), visible);
    if (recv) {
      try {
        if (TCSS.recvLoggedEl !== recv) {
          TCSS.recvLoggedEl = recv;
          extractPopupRewards(recv);
        }
      } catch (eTCSSH) { console.error('[FCO tcss hist]', eTCSSH); }
      if (!isAutoWorkAllowed()) return true;
      if (now - TCSS.recvAt >= 500) {
        TCSS.recvAt = now;
        TCSS.recvTries = (TCSS.recvTries || 0) + 1;
        const x = recv.querySelector('a.close, [data-dismiss="modal"], .close');
        if (x && visible(x) && !isDisabled(x)) fireClick(x);
        else {
          const ovR = recv.closest('[class*="ReactModal__Overlay"]');
          if (ovR && TCSS.recvTries % 2 === 1) fireClick(ovR);
          else sendEsc();
        }
      }
      tcssSay('popup quà đã nhận - chỉ đóng, không chọn thêm.', '', 'recv');
      return true;
    }
    TCSS.recvTries = 0;

    // (f) Mọi modal React lạ (đăng ký/draft/chọn cầu thủ/dùng thẻ...) -> KHÔNG bấm
    const other = Array.prototype.find.call(document.querySelectorAll('.ReactModal__Overlay'), visible);
    if (other) {
      tcssSay('modal khác đang mở - KHÔNG tự bấm (tránh auto-register/draft/dùng thẻ). Đóng modal để AUTO chạy tiếp.', 'warn', 'other-modal');
      return true;
    }

    // (g) AUTO theo lượt
    const tr = readTurns();
    const zero = tr.found && tr.n !== null && tr.n <= 0 && !S.tcssPaid;
    if (S.autoTurns && S.turnCheck && !engine.reloading) {
      if (zero) {
        if (S.autoOn && (now - (engine.manualStartAt || 0)) >= 2200) stopAuto(TCSS_TAG + ': hết lượt miễn phí - AUTO tắt (chế độ theo lượt).', 'bad');
        else if (!S.autoOn) tcssSay('hết lượt miễn phí - chờ lượt mới.', '', 'zero');
        return true;
      }
      if (!S.autoOn && isOrchRunningNow() && ORCH.phase === 'cards' && tr.found && tr.n !== null && tr.n > 0) {
        const pgHoldT = (typeof PG !== 'undefined' && PG.holdUntil) ? PG.holdUntil : 0;
        if (now >= pgHoldT) startAuto(TCSS_TAG + ': còn ' + tr.n + ' lượt miễn phí - tự bật AUTO.');
      }
    }
    if (!S.autoOn) {
      if (typeof PG !== 'undefined' && PG.blocked) tcssSay('đang đóng thông báo — xong tự quay tiếp.', '', 'idle');
      else tcssSay('AUTO đang tắt - bật AUTO để tự chơi lượt miễn phí.', '', 'idle');
      return IS_TCSS_TPL;
    }

    // (h) Giới hạn lượt
    if (S.maxOpens > 0 && engine.opens >= S.maxOpens) {
      stopAuto(TCSS_TAG + ': đã đạt giới hạn ' + S.maxOpens + ' lượt - AUTO tắt.', 'bad');
      return true;
    }
    if (now - engine.lastPlay < Math.max(100, Number(S.delay) || 400)) return true;

    // (i) Bấm ĐÚNG nút "Chơi miễn phí"
    const play = tcssFreeBtn();
    if (!play) {
      tcssSay('không thấy nút "Chơi miễn phí" đang bật (chờ trang hoặc đã hết lượt) - KHÔNG bấm nút FC/MC.', '', 'nofree');
      return true;
    }
    fireClick(play);
    engine.opens++; DAY.opens++; saveDay();
    engine.lastPlay = now;
    markProgress();
    tcssSay('đang quay lượt #' + engine.opens + ' (chỉ lượt miễn phí).', 'good', 'spin');
    renderStats();
    return true;
  }

  /* ---- v1.9.46 (NCSS): SỰ KIỆN NÂNG CẤP SIÊU SAO (ncss.fconline.garena.vn) ----
     Đã quét toàn bộ DOM thực tế & bundle fco-halloween-rev-2026 (index-BIfpWmOb.js / Home-C-n5dC9.js):
       1. Tích lũy Cấp 1 -> Cấp 7 (_section1__level-track, _section1__candy-jars):
          - Mỗi lượt chơi nhận 1 quà theo cấp hiện tại + điểm tích lũy (+1..+30đ).
          - Đạt 50% và 100% tiến độ mỗi cấp nhận 1 Kẹo Phép ngẫu nhiên tại Kệ Kẹo Phép (_section1__shelf, 12 quà).
       2. Lượt chơi Miễn Phí & Nhận Nhiệm Vụ (_section1__free-turns, _section1__free-play-btn, _section1__free-mission-btn):
          - Tự bấm "Nhận nhiệm vụ" khi vào trang (để hệ thống ghi nhận thắng 1 trận Xếp Hạng/ngày).
          - Tự quay "chơi miễn phí" (_section1__free-play-btn) khi Lượt miễn phí đang có > 0.
       3. Lượt Chơi Đặc Biệt (_section1__special-play, _section1__play-once-btn, _section1__play-ten-btn):
          - Nhận 3/5/7/9/12 lượt từ Kệ Kẹo Phép (hoàn toàn miễn phí, tính đủ điểm tích lũy + Quay số may mắn).
          - Tự đọc "Lượt CHƠI ĐẶC BIỆT: N" và tự bấm "chơi 1 LẦN" (hoặc "chơi 10 LẦN" nếu bật ncssSpecial10 và N >= 10).
       4. Tắt hiệu ứng (_section1__toggle-animation):
          - Tự động bấm "Tắt hiệu ứng" để bỏ qua animation phù thủy/hũ kẹo, hiện quà tức thì.
       5. Voucher Kệ Kẹo Phép (_section1__voucher-box: Thẻ Cơ Hội & Thẻ Khí Vận):
          - Thẻ Cơ Hội: hiển thị 2 kết quả quà, chọn 1 bên (tự chấm điểm chọn gói xịn hơn nếu bật ncssChanceGift, mặc định chờ bạn chọn).
          - Thẻ Khí Vận: loại bỏ 1 hũ quà không mong muốn (nếu bật ncssAutoVoucher, tự bật CÓ khi Số lượng > 0 và loại hũ 18M BP 1 điểm thấp nhất).
       6. Quay Số May Mắn (#lottery / _section3) & Quà Tích Lũy (_section4, Mốc 1..1250đ, Mốc 600 Giữa Chặng, Tuyển Chọn Siêu Sao _card-special):
          - Tự bấm "Tham gia" Quay số may mắn ngày/toàn sự kiện khi đủ điều kiện.
          - Tự nhận các mốc Quà tích lũy cố định (1, 10, 25, 50, 75 điểm) và tự bấm "Quay" ở Mốc 600 / Mốc 1.250 khi có số lượt quay > 0.
          - Bảo vệ tuyệt đối các mốc "Chọn 1 trong 3" (100..1200đ) và "Tuyển Chọn Siêu Sao" (săn Gareth Bale Infinite Prime) — chỉ tự chọn khi bật ncssSelect3.
       7. Lượt Trả Phí (_section1__pay-buttons & _section1__currency-box):
          - Mặc định TẮT (không bao giờ đụng FC/MC). Khi bật ncssPaid, tự chọn đơn vị FC/MC và chỉ bấm nút 1 lần (20 FC/MC, áp dụng giảm giá 15%..35% nếu có). */
  /* ---- v2.2.1 (LEGENDS): TỰ CHỌN HUYỀN THOẠI (HAZARD / GERRARD) + THẺ VN LM (+1) ----
     Đã đối chiếu trực tiếp bundle thật fco-legend-match-dau-2026-react (index-Bj06jzyk.js):
       1. Modal "Lựa chọn huyền thoại" (wM / bM): div[role="radio"][data-testid^="legend-"]
       2. Modal "Xác nhận ủng hộ Legend" (_M): button[data-testid="legend-confirm"] ("Xác nhận")
       3. Modal "Chọn 1 cầu thủ trong line-up" (ZL / KL): div[role="radio"][data-testid^="player-"]
          + button[data-testid="player-claim"] ("Nhận thẻ") */
  const LEGENDS_RT = { actAt: 0, logAt: 0, lastKind: '' };
  function legendsModalOpen() {
    if (HOST !== 'legends.fconline.garena.vn') return null;
    try {
      const cf = document.querySelector('button[data-testid="legend-confirm"]');
      if (cf && visible(cf)) return 'confirm';
      const lgPanels = document.querySelectorAll('div[role="radio"][data-testid^="legend-"]');
      for (let i = 0; i < lgPanels.length; i++) {
        if (visible(lgPanels[i])) return 'legend';
      }
      const pc = document.querySelector('button[data-testid="player-claim"]');
      if (pc && visible(pc)) return 'player';
      const pg = document.querySelector('[role="radiogroup"][aria-label="Chọn 1 cầu thủ"]');
      if (pg && visible(pg)) return 'player';
    } catch (eLM) {}
    return null;
  }
  function legendsSay(msg, tone, kind) {
    const now = Date.now();
    if (kind !== LEGENDS_RT.lastKind || now - LEGENDS_RT.logAt >= 6000) {
      LEGENDS_RT.lastKind = kind || '';
      LEGENDS_RT.logAt = now;
      setStatus('LEGENDS: ' + msg, tone || '');
      addLog('LEGENDS: ' + msg, tone === 'good' ? 'good' : (tone === 'warn' ? 'warn' : 'info'));
    }
  }
  function legendsTick(now) {
    if (HOST !== 'legends.fconline.garena.vn') return false;
    const modal = legendsModalOpen();
    if (!modal) {
      LEGENDS_RT.lastKind = '';
      return false;
    }
    markProgress();
    const pref = String(S.legendsTeam || 'hazard').toLowerCase();
    // 1) Modal Xác nhận chọn Legend ("Xác nhận")
    if (modal === 'confirm') {
      if (pref === 'manual') {
        legendsSay('đang chờ bạn tự bấm Xác nhận Huyền Thoại (chế độ Thủ công).', 'warn', 'confirm-manual');
        return true;
      }
      if (now - LEGENDS_RT.actAt >= 420) {
        const cf = document.querySelector('button[data-testid="legend-confirm"]');
        if (cf && visible(cf) && !isDisabled(cf)) {
          LEGENDS_RT.actAt = now;
          fireClick(cf);
          legendsSay('đã bấm "Xác nhận" chọn Huyền Thoại ✓', 'good', 'confirm-click');
        }
      }
      return true;
    }
    // 2) Modal Lựa chọn huyền thoại (Team Hazard / Team Gerrard)
    if (modal === 'legend') {
      if (pref === 'manual') {
        legendsSay('đang chờ bạn tự chọn Team Hazard hoặc Team Gerrard (chế độ Thủ công).', 'warn', 'legend-manual');
        return true;
      }
      if (now - LEGENDS_RT.actAt >= 480) {
        const panels = Array.prototype.filter.call(
          document.querySelectorAll('div[role="radio"][data-testid^="legend-"]'),
          (p) => visible(p) && p.getAttribute('aria-disabled') !== 'true'
        );
        if (panels.length) {
          let chosen = panels.find((p) => {
            const hay = ((p.getAttribute('aria-label') || '') + ' ' + textOf(p)).toLowerCase();
            return hay.indexOf(pref) >= 0;
          });
          if (!chosen) chosen = panels[0];
          LEGENDS_RT.actAt = now;
          fireClick(chosen);
          const lbl = String(chosen.getAttribute('aria-label') || pref.toUpperCase()).trim();
          legendsSay('đang tự chọn ' + lbl + '...', 'good', 'legend-pick');
        }
      }
      return true;
    }
    // 3) Modal Chọn 1 cầu thủ trong line-up (4 thẻ VN LM +1)
    if (modal === 'player') {
      if (S.legendsAutoCard === false) {
        legendsSay('đang chờ bạn chọn 1 thẻ cầu thủ VN LM (+1) trong line-up.', 'warn', 'player-manual');
        return true;
      }
      if (now - LEGENDS_RT.actAt >= 450) {
        const claimBtn = document.querySelector('button[data-testid="player-claim"]');
        const cards = Array.prototype.filter.call(
          document.querySelectorAll('div[role="radio"][data-testid^="player-"]'),
          (c) => visible(c) && c.getAttribute('aria-disabled') !== 'true'
        );
        const alreadyChecked = cards.find((c) => c.getAttribute('aria-checked') === 'true');
        if (alreadyChecked && claimBtn && visible(claimBtn) && !isDisabled(claimBtn)) {
          LEGENDS_RT.actAt = now;
          fireClick(claimBtn);
          legendsSay('đã bấm "Nhận thẻ" cầu thủ VN LM (+1) ✓', 'good', 'player-claim');
        } else if (cards.length) {
          LEGENDS_RT.actAt = now;
          fireClick(cards[0]);
          const cname = String(cards[0].getAttribute('aria-label') || textOf(cards[0]) || 'thẻ #1').trim();
          legendsSay('đang chọn ' + cname + ' trong line-up...', 'good', 'player-pick');
        }
      }
      return true;
    }
    return true;
  }

  /* v1.0.3 EPL ONBOARDING (.modal-team - "LỰA CHỌN ĐỘI BÓNG YÊU THÍCH"):
     Đã kiểm chứng trực tiếp bundle thật epl.fconline.garena.vn (index-ea70d65a.js):
       - Modal bắt buộc với onRequestClose: () => !1 (ESC/overlay KHÔNG đóng được)
       - 1) Modal .modal-team: danh sách CLB `.modal-team .team a.team__item` (active = đã chọn) + nút `.modal-team a.btn` ("Xác nhận")
       - 2) Swal "Bạn có chắc chắn chọn CLB <strong>...</strong> không?" -> bấm `.swal2-confirm`
       - 3) Swal "Bạn đã chọn câu lạc bộ yêu thích thành công." -> tự đóng bởi PG_SAFE_DISMISS_RE */
  const EPL_TEAM_RT = { actAt: 0, logAt: 0, lastKind: '' };
  function eplTeamModalOpen() {
    if (HOST !== 'epl.fconline.garena.vn') return null;
    try {
      const sw = document.querySelector('.swal2-popup');
      if (sw && visible(sw) && /chắc chắn chọn clb/i.test(textOf(sw))) return 'confirm';
      const mt = document.querySelector('.modal-team');
      if (mt && visible(mt)) return 'team';
    } catch (eETM) {}
    return null;
  }
  function eplTeamSay(msg, tone, kind) {
    const now = Date.now();
    if (kind !== EPL_TEAM_RT.lastKind || now - EPL_TEAM_RT.logAt >= 6000) {
      EPL_TEAM_RT.lastKind = kind || '';
      EPL_TEAM_RT.logAt = now;
      setStatus('EPL: ' + msg, tone || '');
      addLog('EPL: ' + msg, tone === 'good' ? 'good' : (tone === 'warn' ? 'warn' : 'info'));
    }
  }
  function eplTeamTick(now) {
    if (HOST !== 'epl.fconline.garena.vn') return false;
    const modal = eplTeamModalOpen();
    if (!modal) {
      EPL_TEAM_RT.lastKind = '';
      return false;
    }
    markProgress();
    if (modal === 'confirm') {
      if (now - EPL_TEAM_RT.actAt >= 420) {
        const cf = document.querySelector('.swal2-popup .swal2-confirm');
        if (cf && visible(cf) && !isDisabled(cf)) {
          EPL_TEAM_RT.actAt = now;
          fireClick(cf);
          eplTeamSay('đã xác nhận chọn CLB yêu thích ✓', 'good', 'confirm-click');
        }
      }
      return true;
    }
    if (modal === 'team') {
      if (now - EPL_TEAM_RT.actAt >= 450) {
        const mt = document.querySelector('.modal-team');
        if (mt && visible(mt)) {
          const activeItem = mt.querySelector('.team a.team__item.active');
          const confirmBtn = mt.querySelector('a.btn');
          if (activeItem && visible(activeItem) && confirmBtn && visible(confirmBtn) && !isDisabled(confirmBtn)) {
            EPL_TEAM_RT.actAt = now;
            fireClick(confirmBtn);
            eplTeamSay('đang bấm "Xác nhận" CLB yêu thích...', 'good', 'team-confirm');
          } else {
            const items = Array.prototype.filter.call(
              mt.querySelectorAll('.team a.team__item'),
              (a) => visible(a) && !isDisabled(a)
            );
            if (items.length) {
              EPL_TEAM_RT.actAt = now;
              fireClick(items[0]);
              eplTeamSay('đang chọn CLB yêu thích mặc định (#1)...', 'good', 'team-pick');
            }
          }
        }
      }
      return true;
    }
    return true;
  }

  /* v1.0.7 TOTY AUTO-VOTE (toty.fconline.garena.vn — 27 Team of the Year):
     Đã kiểm chứng trực tiếp bundle production FormationSelect-Dt33_Uqv.js + PlayerSelect-DVykui_l.js:
       - 4 sơ đồ: 4-3-3 (1/4/3/3), 4-4-2 (1/4/4/2), 3-4-3 (1/3/4/3), 3-5-2 (1/3/5/2).
       - Bước 1: `[class*="_formation-card_"]` có `h2[class*="formation-card__name"]`, chọn `button[class*="formation-card__btn--base"]` -> Swal xác nhận sơ đồ.
       - Bước 2: `[class*="player-select__picked-count"]` ("Đã chọn X/11" hoặc "đã gửi"/"đóng cổng"). Tab FW/MF/DF/GK: `[class*="player-select__tab-forward|midfielder|defender|goalkeeper"]`.
                 Bấm card `[role="button"][class*="player-select__player-card"][aria-pressed="false"]` -> mở `[id^="player-detail-"]` -> bấm `button[class*="player-detail__cta"]` ("Chọn cầu thủ").
       - Bước 3: `button[class*="player-select__confirm-btn"]` ("XÁC NHẬN BÌNH CHỌN") -> Swal `.popup-lineup-confirm` ("gửi sơ đồ ... 11 cầu thủ") -> `.swal2-confirm` -> Swal thành công.
       - AN TOÀN: CHỈ chạy khi isAutoWorkAllowed() && bật totyVote/totyAutoVote. TUYỆT ĐỐI không chạm Shop đổi điểm / So tài chuyên gia / FC/MC. */
  const TOTY_FORMATIONS = {
    '4-3-3': { FW: 3, MF: 3, DF: 4, GK: 1 },
    '4-4-2': { FW: 2, MF: 4, DF: 4, GK: 1 },
    '3-4-3': { FW: 3, MF: 4, DF: 3, GK: 1 },
    '3-5-2': { FW: 2, MF: 5, DF: 3, GK: 1 }
  };
  const TOTY_TAB_SEL = {
    FW: '[class*="player-select__tab-forward"]',
    MF: '[class*="player-select__tab-midfielder"]',
    DF: '[class*="player-select__tab-defender"]',
    GK: '[class*="player-select__tab-goalkeeper"]'
  };
  const TOTY_VOTE = { done: false, actAt: 0, logAt: 0, lastKind: '', attempts: 0, tabIdx: 0 };
  function totyVoteSay(msg, tone, kind) {
    const now = Date.now();
    if (kind !== TOTY_VOTE.lastKind || now - TOTY_VOTE.logAt >= 6000) {
      TOTY_VOTE.lastKind = kind || '';
      TOTY_VOTE.logAt = now;
      setStatus('TOTY Vote: ' + msg, tone || '');
      addLog('TOTY Vote: ' + msg, tone === 'good' ? 'good' : (tone === 'warn' ? 'warn' : 'info'));
    }
  }
  function totyReadFormationCards() {
    const all = document.querySelectorAll('[class*="_formation-card_"]');
    const cards = [];
    for (let i = 0; i < all.length; i++) {
      const c = all[i];
      if (!visible(c)) continue;
      const h = c.querySelector('h2[class*="formation-card__name"]');
      if (!h) continue;
      const rawName = textOf(h).replace(/\s+/g, '');
      const fm = /(\d-\d-\d)/.exec(rawName);
      if (!fm) continue;
      cards.push({
        el: c,
        name: fm[1],
        selected: /formation-card--selected/.test(classOf(c)),
        btn: c.querySelector('button[class*="formation-card__btn--base"]')
      });
    }
    return cards;
  }
  function totyVoteTick(now) {
    if (HOST !== 'toty.fconline.garena.vn') return false;
    if (!isAutoWorkAllowed()) return false;
    const voteAllowed = isOrchRunningNow() ? (ORCH.totyAutoVote !== false && S.totyVote !== false) : !!S.totyVote;
    if (!voteAllowed) return false;
    if (TOTY_VOTE.done) return false;
    if (MC.running || missionBoardScope() || engine.reloading) return false;
    if (siteAuthState() === 'out') return false;

    // 1) Xử lý Swal xác nhận sơ đồ / xác nhận bình chọn / thành công (TUYỆT ĐỐI tránh Shop điểm / FC / MC / Liên kết TK)
    const sw = swalPopup();
    if (sw && visible(sw)) {
      const st = textOf(sw);
      if (/cần liên kết tài khoản garena với fc online/i.test(st)) return false;
      if (/đổi\s*điểm|điểm\s*đổi|sử dụng\s*\d+\s*(fc|mc|điểm)|trừ\s*\d+\s*(fc|mc)|so\s*tài/i.test(st)) return false;
      if (/bình chọn của bạn đã được gửi|gửi bình chọn thành công|bạn đã gửi bình chọn/i.test(st)) {
        TOTY_VOTE.done = true;
        const cfDone = sw.querySelector('.swal2-confirm') || findConfirmIn(sw);
        if (cfDone && visible(cfDone) && !isDisabled(cfDone) && now - TOTY_VOTE.actAt >= 350) {
          TOTY_VOTE.actAt = now;
          fireClick(cfDone);
        }
        totyVoteSay('đã gửi bình chọn đội hình 27 TOTY thành công ✓', 'good', 'done');
        return true;
      }
      const isFormConfirm = /chắc chắn muốn chọn sơ đồ/i.test(st);
      const isLineupConfirm = (/chắc chắn muốn gửi sơ đồ/i.test(st) || (sw.classList && sw.classList.contains('popup-lineup-confirm'))) && /11\s*cầu thủ/i.test(st);
      if (isFormConfirm || isLineupConfirm) {
        if (now - TOTY_VOTE.actAt >= 480) {
          const cf = sw.querySelector('.swal2-confirm') || findConfirmIn(sw);
          if (cf && visible(cf) && !isDisabled(cf)) {
            TOTY_VOTE.actAt = now;
            TOTY_VOTE.attempts++;
            fireClick(cf);
            totyVoteSay(isFormConfirm ? 'đã xác nhận sơ đồ TOTY.' : 'đã xác nhận gửi 11 cầu thủ bình chọn TOTY.', 'good', isFormConfirm ? 'cf-form' : 'cf-lineup');
          }
        }
        return true;
      }
      return false;
    }

    // 2) Kiểm tra trạng thái đã bình chọn / đóng cổng ở thanh đếm cầu thủ
    const cntEl = document.querySelector('[class*="player-select__picked-count"]');
    const cntTxt = cntEl ? textOf(cntEl) : '';
    if (cntTxt && /đã gửi|không thể thay đổi/i.test(cntTxt)) {
      TOTY_VOTE.done = true;
      totyVoteSay('tài khoản đã gửi bình chọn TOTY trước đó.', 'good', 'already');
      return false;
    }
    if (cntTxt && /đóng cổng|đã kết thúc/i.test(cntTxt)) {
      TOTY_VOTE.done = true;
      totyVoteSay('cổng bình chọn TOTY đã đóng.', 'warn', 'closed');
      return false;
    }
    if (TOTY_VOTE.attempts >= 45) {
      TOTY_VOTE.done = true;
      totyVoteSay('đã đạt giới hạn thử bình chọn (45 bước) — dừng để tránh lặp.', 'warn', 'cap');
      return false;
    }

    // 3) Đảm bảo đã chọn sơ đồ ở #section-formation
    const fCards = totyReadFormationCards();
    const selectedCard = fCards.find((x) => x.selected);
    const activeFormationName = selectedCard ? selectedCard.name : (S.totyFormation && TOTY_FORMATIONS[S.totyFormation] ? S.totyFormation : '4-3-3');
    const quotas = TOTY_FORMATIONS[activeFormationName] || TOTY_FORMATIONS['4-3-3'];
    if (fCards.length > 0 && !selectedCard) {
      const want = String(S.totyFormation || '4-3-3');
      const targetCard = fCards.find((x) => x.name === want) || fCards[0];
      if (targetCard && targetCard.btn && visible(targetCard.btn) && !isDisabled(targetCard.btn)) {
        if (now - TOTY_VOTE.actAt >= 650) {
          TOTY_VOTE.actAt = now;
          TOTY_VOTE.attempts++;
          fireClick(targetCard.btn);
          totyVoteSay('đang chọn sơ đồ ' + targetCard.name + '...', 'good', 'pick-form-' + targetCard.name);
        }
        return true;
      }
    }

    // Nếu chưa thấy khu chọn cầu thủ thì chờ render
    const pm = /đã chọn\s*(\d+)\s*\/\s*(\d+)/i.exec(cntTxt);
    const picked = pm ? parseInt(pm[1], 10) : 0;
    const target = pm ? parseInt(pm[2], 10) : 11;
    const hasPlayerArea = !!cntEl || !!document.querySelector('[class*="player-select__player-card"]');
    if (!hasPlayerArea) return false;

    // 4) Đủ 11 cầu thủ -> bấm "XÁC NHẬN BÌNH CHỌN"
    if (picked >= target && target > 0) {
      const submitBtn = document.querySelector('button[class*="player-select__confirm-btn"]');
      if (submitBtn && visible(submitBtn) && !isDisabled(submitBtn)) {
        if (now - TOTY_VOTE.actAt >= 800) {
          TOTY_VOTE.actAt = now;
          TOTY_VOTE.attempts++;
          fireClick(submitBtn);
          totyVoteSay('đã chọn đủ ' + picked + '/' + target + ' cầu thủ — bấm XÁC NHẬN BÌNH CHỌN...', 'good', 'submit');
        }
        return true;
      }
      return false;
    }

    // 5) Nếu đang mở popover/sheet chi tiết cầu thủ -> bấm nút "Chọn cầu thủ" (KHÔNG bấm "Bỏ chọn" / --ghost)
    const detailBtn = Array.prototype.find.call(
      document.querySelectorAll('button[class*="player-detail__cta"]'),
      (b) => visible(b) && !isDisabled(b) && !/player-detail__cta--ghost/.test(classOf(b)) && /^chọn cầu thủ$/i.test(textOf(b).trim())
    );
    if (detailBtn) {
      if (now - TOTY_VOTE.actAt >= 360) {
        TOTY_VOTE.actAt = now;
        TOTY_VOTE.attempts++;
        fireClick(detailBtn);
        totyVoteSay('đang thêm cầu thủ (' + (picked + 1) + '/' + target + ')...', 'good', 'detail-pick');
      }
      return true;
    }

    // 6) Đọc tab đang mở; nếu còn thiếu vị trí đó thì bấm thẻ đầu tiên chưa chọn, đủ rồi chuyển tab tiếp theo
    const posOrder = ['FW', 'MF', 'DF', 'GK'];
    let activePos = null;
    for (let i = 0; i < posOrder.length; i++) {
      const t = document.querySelector(TOTY_TAB_SEL[posOrder[i]]);
      if (t && /player-select__tab--on/.test(classOf(t))) { activePos = posOrder[i]; break; }
    }
    const allCards = Array.prototype.filter.call(
      document.querySelectorAll('[role="button"][class*="player-select__player-card"]'),
      (c) => visible(c)
    );
    const pickedInTab = allCards.filter((c) => c.getAttribute('aria-pressed') === 'true' || /player-select__player-card--picked/.test(classOf(c))).length;
    const unpickedInTab = allCards.filter((c) => c.getAttribute('aria-pressed') === 'false' && !/player-select__player-card--(picked|denied)/.test(classOf(c)));
    const tabNeed = activePos ? (quotas[activePos] || 0) : 0;

    if (activePos && pickedInTab < tabNeed && unpickedInTab.length > 0) {
      if (now - TOTY_VOTE.actAt >= 380) {
        TOTY_VOTE.actAt = now;
        TOTY_VOTE.attempts++;
        fireClick(unpickedInTab[0]);
        totyVoteSay('mở thẻ ' + activePos + ' (' + pickedInTab + '/' + tabNeed + ')...', 'good', 'card-' + activePos);
      }
      return true;
    }

    // Chuyển sang tab vị trí tiếp theo
    if (now - TOTY_VOTE.actAt >= 450) {
      const curIdx = activePos ? posOrder.indexOf(activePos) : -1;
      for (let step = 1; step <= posOrder.length; step++) {
        const nextIdx = (curIdx + step) % posOrder.length;
        const nextPos = posOrder[nextIdx];
        const tabEl = document.querySelector(TOTY_TAB_SEL[nextPos]);
        if (tabEl && visible(tabEl) && !isDisabled(tabEl)) {
          TOTY_VOTE.actAt = now;
          TOTY_VOTE.attempts++;
          TOTY_VOTE.tabIdx = nextIdx;
          fireClick(tabEl);
          totyVoteSay('chuyển sang tab ' + nextPos + ' (đã chọn ' + picked + '/' + target + ')...', 'info', 'tab-' + nextPos);
          return true;
        }
      }
    }
    return false;
  }

  const NCSS_TAG = (HOST === 'dcss.fconline.garena.vn') ? 'DCSS' : 'NCSS';
  const NCSS = {
    auxAt: 0, swalAt: 0, recvAt: 0, recvTries: 0, recvLoggedEl: null,
    giftAt: 0, giftCount: 0, fastDone: false, tourClosed: false, tourTries: 0,
    manualChecked: false, manualProbed: false,
    lastKey: '', lastStatus: '', lotteryAt: 0, mileAt: 0, voucherAt: 0
  };
  function ncssSay(msg, kind, key) {
    if (key && NCSS.lastKey !== key) {
      NCSS.lastKey = key;
      addLog(NCSS_TAG + ': ' + msg, kind === 'bad' ? 'bad' : kind === 'good' ? 'good' : 'info');
    }
    if (NCSS.lastStatus !== msg) {
      NCSS.lastStatus = msg;
      setStatus(NCSS_TAG + ': ' + msg, kind || '');
    }
  }
  // v1.9.46 FIX GỐC "NCSS lỗi đơ không làm được gì cả" (ảnh 34539.jpg):
  // Hộp thoại TourGuide ("1 / 6 Nhận quà và tích điểm" - .tg-dialog / .fco-tour + .tg-backdrop)
  // tự hiện khi mở trang và khóa cứng toàn bộ cảm ứng/cuộn trang.
  // Trước đây querySelector('.tg-dialog-close-btn, [class*="close"], button') lấy phần tử đầu tiên
  // trong DOM là .tg-dialog-close-btn (đang ẩn display:none) hoặc nút "Quay lại" (bị khóa ở bước 1/6)
  // nên KHÔNG BAO GIỜ bấm được nút "Bỏ qua"!
  // Hàm ncssKillTour() duyệt tìm đúng nút "Bỏ qua" đang hiển thị để bấm đóng sạch, đồng thời gỡ bỏ
  // hoàn toàn .tg-backdrop / .tg-dialog và mở khóa cuộn trang ngay lập tức.
  function ncssKillTour() {
    try {
      const tours = document.querySelectorAll('.tg-dialog, .fco-tour, [class*="tg-dialog"]');
      const backdrops = document.querySelectorAll('.tg-backdrop, .fco-tour-backdrop, [class*="tg-backdrop"]');
      if (!tours.length && !backdrops.length) return false;
      let clickedSkip = false;
      for (const tour of tours) {
        if (!visible(tour)) continue;
        // 1) Tìm chính xác nút "Bỏ qua" / "Skip" / "Đóng" / "Kết thúc" đang hiển thị
        const btns = tour.querySelectorAll('button, a, span, div, [role="button"]');
        for (const b of btns) {
          if (!visible(b) || isDisabled(b)) continue;
          if (b.children && b.children.length > 2) continue;
          const t = skwDeacc(textOf(b).trim());
          if (/^(bo qua|skip|dong|close|ket thuc|hoan tat|x|×)$/i.test(t) ||
              (b.classList && b.classList.contains('tg-dialog-close-btn'))) {
            fireClick(b);
            clickedSkip = true;
            break;
          }
        }
      }
      // 2) Click vào backdrop nếu có (TourGuideJS đóng tour khi click backdrop)
      for (const bd of backdrops) {
        if (visible(bd)) {
          try { fireClick(bd); } catch (eBd) {}
        }
      }
      // 3) Gỡ khóa cuộn và ẩn/xóa triệt để lớp phủ TourGuide để trang KHÔNG BAO GIỜ bị đơ cảm ứng
      NCSS.tourTries = (NCSS.tourTries || 0) + 1;
      if (NCSS.tourTries >= 1) {
        tours.forEach((el) => {
          try {
            el.style.setProperty('display', 'none', 'important');
            el.style.setProperty('visibility', 'hidden', 'important');
            el.style.setProperty('pointer-events', 'none', 'important');
            if (NCSS.tourTries >= 2) el.remove();
          } catch (eT1) {}
        });
        backdrops.forEach((el) => {
          try {
            el.style.setProperty('display', 'none', 'important');
            el.style.setProperty('visibility', 'hidden', 'important');
            el.style.setProperty('pointer-events', 'none', 'important');
            if (NCSS.tourTries >= 2) el.remove();
          } catch (eT2) {}
        });
        try {
          document.body.classList.remove('tg-no-scroll', 'fco-tour-open');
          document.documentElement.classList.remove('tg-no-scroll', 'fco-tour-open');
          if (document.body.style.overflow === 'hidden') document.body.style.overflow = '';
          if (document.documentElement.style.overflow === 'hidden') document.documentElement.style.overflow = '';
        } catch (eT3) {}
      }
      if (!NCSS.tourClosed && (clickedSkip || NCSS.tourTries >= 1)) {
        NCSS.tourClosed = true;
        addLog('NCSS: Đã tự động bỏ qua bảng hướng dẫn 1/6 (mở khóa cuộn & cảm ứng trang).', 'good');
      }
      return true;
    } catch (eKT) {
      return false;
    }
  }
  // Đọc chi tiết số lượt của NCSS: { found, n, free, special }
  function ncssReadTurns() {
    let free = null, special = null;
    // 1) Đọc "Lượt miễn phí đang có: N" (NCSS: _section1__free-turns | DCSS: _section1__free-play _section1__turns-label)
    const freeNodes = document.querySelectorAll('[class*="_section1__free-turns"], [class*="free-turns"], [class*="_section1__free-play"] [class*="_section1__turns-label"], [class*="_section1__free-play"]');
    for (const fn of freeNodes) {
      const m = /(?:đang\s*có|miễn\s*phí)\s*:?\s*([\d.,]+)/i.exec(textOf(fn));
      if (m) {
        const v = parseInt(m[1].replace(/[.,]/g, ''), 10);
        if (!isNaN(v)) { free = v; break; }
      }
    }
    // 2) Đọc "Lượt CHƠI ĐẶC BIỆT: N" (_section1__special-play)
    const specNodes = document.querySelectorAll('[class*="_section1__special-play"], [class*="special-play"]');
    for (const sn of specNodes) {
      const m = /đặc\s*biệt\s*:?\s*([\d.,]+)/i.exec(textOf(sn));
      if (m) {
        const v = parseInt(m[1].replace(/[.,]/g, ''), 10);
        if (!isNaN(v)) { special = v; break; }
      }
    }
    // 3) Fallback quét text ngắn trong _section1 nếu class hash thay đổi
    if (free === null || special === null) {
      const sec1 = document.querySelector('[class*="_section1"]') || document.body;
      const leaves = sec1 ? sec1.querySelectorAll('div, span, p, strong, b') : [];
      for (let i = 0; i < leaves.length; i++) {
        const el = leaves[i];
        if (el.children && el.children.length > 5) continue;
        if (deadOwnUI(el)) continue;
        const t = textOf(el);
        if (!t || t.length > 90) continue;
        if (free === null) {
          const mf = /lượt\s*miễn\s*phí\s*đang\s*có\s*:?\s*([\d.,]+)/i.exec(t);
          if (mf) {
            const vf = parseInt(mf[1].replace(/[.,]/g, ''), 10);
            if (!isNaN(vf)) free = vf;
          }
        }
        if (special === null) {
          const ms = /lượt\s*chơi\s*đặc\s*biệt\s*:?\s*([\d.,]+)/i.exec(t);
          if (ms) {
            const vs = parseInt(ms[1].replace(/[.,]/g, ''), 10);
            if (!isNaN(vs)) special = vs;
          }
        }
      }
    }
    if (free !== null || special !== null) {
      const fVal = free !== null ? free : 0;
      const sVal = (special !== null && S.ncssSpecial !== false) ? special : 0;
      return { found: true, n: fVal + sVal, free: fVal, special: special !== null ? special : 0 };
    }
    if (NET.turns !== null && Date.now() - (NET.turnsAt || 0) < 300000) {
      return { found: true, n: NET.turns, free: NET.turns, special: 0 };
    }
    return { found: false, n: null, free: 0, special: 0 };
  }
  // Đọc thông tin Cấp độ hiện tại, Điểm đang có, Kệ Kẹo Phép và Số dư FC/MC trên NCSS
  function ncssReadInfo() {
    const info = { level: '', points: null, totalPoints: null, fc: null, mc: null, shelf: '' };
    try {
      const sec1 = document.querySelector('[class*="_section1"]') || document.body;
      const t1 = textOf(sec1);
      const mLv = /cấp\s*hiện\s*tại\s*(cấp\s*\d+)/i.exec(t1);
      if (mLv) info.level = mLv[1].toUpperCase();
      const mPt = /điểm\s*đang\s*có\s*:?\s*([\d.,]+)/i.exec(t1);
      if (mPt) info.points = parseInt(mPt[1].replace(/[.,]/g, ''), 10);
      const mSh = /(đã\s*mở\s*\d+\s*·\s*kệ\s*còn\s*\d+\/12)/i.exec(t1);
      if (mSh) info.shelf = mSh[1];
      const curBox = document.querySelector('[class*="_section1__currency-box"]');
      const curTxt = curBox ? textOf(curBox) : t1;
      const mFc = /fc\s*có\s*:?\s*([\d.,]+)/i.exec(curTxt);
      if (mFc) info.fc = parseInt(mFc[1].replace(/[.,]/g, ''), 10);
      const mMc = /mc\s*có\s*:?\s*([\d.,]+)/i.exec(curTxt);
      if (mMc) info.mc = parseInt(mMc[1].replace(/[.,]/g, ''), 10);
      const sec4 = document.querySelector('[class*="_section4"]');
      if (sec4) {
        const mTot = /tổng\s*điểm\s*hiện\s*tại\s*:?\s*([\d.,]+)/i.exec(textOf(sec4));
        if (mTot) info.totalPoints = parseInt(mTot[1].replace(/[.,]/g, ''), 10);
      }
    } catch (eNI) {}
    return info;
  }
  // Chấm điểm gói quà trên NCSS (dùng khi người dùng bật tự chọn Thẻ Cơ Hội 1/2 hoặc Quà tích lũy Chọn 1 trong 3)
  function ncssScoreRewardText(txt) {
    const d = skwDeacc(txt || '');
    if (!d) return 0;
    let score = 0;
    if (/infinite\s*prime|henry|eto|bale|ronaldo|messi|gullit|suarez|benzema|totti/i.test(d)) score += 5000;
    if (/the\s*co\s*hoi|the\s*khi\s*van/i.test(d)) score += 2500;
    if (/icon\s*the\s*moment|icon\s*tm/i.test(d)) score += 2200;
    if (/\b(le|wb)\b/i.test(d)) score += 1600;
    if (/top\s*price\s*(\d+)/i.test(d)) {
      const mt = /top\s*price\s*(\d+)/i.exec(d);
      score += 1400 - Math.min(1000, parseInt(mt[1], 10) || 0);
    }
    if (/chi\s*dinh\s*(\d+)/i.test(d)) {
      const mc = /chi\s*dinh\s*(\d+)/i.exec(d);
      score += 1200 - Math.min(800, parseInt(mc[1], 10) || 0);
    }
    if (/\(\+(1[0-2]|8|9)\)/.test(d)) score += 900;
    const mFc = /(\d[\d.,]*)\s*(fc|mc)\b/i.exec(d);
    if (mFc) score += (parseInt(mFc[1].replace(/[.,]/g, ''), 10) || 0) * 3;
    const mBp = /(\d[\d.,]*)\s*bp\b/i.exec(d);
    if (mBp) score += Math.round((parseInt(mBp[1].replace(/[.,]/g, ''), 10) || 0) / 1000000);
    return score;
  }
  // Tìm nút quay an toàn trên NCSS theo thứ tự:
  //   1) Nút "chơi miễn phí" (_section1__free-play-btn) khi free > 0 (hoặc khi tắt Đọc số lượt S.turnCheck)
  //   2) Nút "chơi 1 LẦN" / "chơi 10 LẦN" trong khung Lượt Chơi Đặc Biệt (_section1__special-play) khi special > 0
  //   3) Nút trả phí 1 lần (_section1__pay-20fc-btn) KHI VÀ CHỈ KHI bật S.ncssPaid và số dư FC/MC >= 13
  function ncssFindPlay() {
    if (!IS_NCSS_TPL) return null;
    const tr = ncssReadTurns();
    // 1) Ưu tiên Lượt miễn phí (chỉ bấm khi có lượt miễn phí > 0)
    if (tr.found && tr.free > 0) {
      const freeBtns = document.querySelectorAll('[class*="_section1__free-play-btn"], [class*="_section1__free-play"] button, [class*="_section1__free-play"] a');
      for (const b of freeBtns) {
        if (!visible(b) || isDisabled(b)) continue;
        const bt = textOf(b);
        if (/nhiệm\s*vụ|mission/i.test(bt) || /mission/i.test(classOf(b))) continue;
        if (isPaidSpinButton(b)) continue;
        return b;
      }
    }
    // 2) Lượt Chơi Đặc Biệt miễn phí (nhận từ Kệ Kẹo Phép / mốc sự kiện)
    if (S.ncssSpecial !== false && tr.found && tr.special > 0) {
      if (S.ncssSpecial10 && tr.special >= 10) {
        const b10 = document.querySelector('[class*="_section1__special-play"] [class*="_section1__play-ten-btn"], [class*="_section1__play-ten-btn"]');
        if (b10 && visible(b10) && !isDisabled(b10) && !isPaidSpinButton(b10)) return b10;
      }
      const b1 = document.querySelector('[class*="_section1__special-play"] [class*="_section1__play-once-btn"], [class*="_section1__play-once-btn"]');
      if (b1 && visible(b1) && !isDisabled(b1) && !b1.closest('[class*="_section1__pay-buttons"]') && !isPaidSpinButton(b1)) {
        return b1;
      }
    }
    // 3) Lượt Trả PhÍ (10-20 FC/MC - 1 lần): CHỈ bấm khi người dùng chủ động bật S.ncssPaid
    if (S.ncssPaid) {
      const info = ncssReadInfo();
      const wantMc = S.ncssCurrency === 'mc';
      const bal = wantMc ? info.mc : info.fc;
      if (bal !== null && bal < 10) return null;
      const curTarget = document.querySelector(wantMc ? '[class*="_section1__currency-mc"]' : '[class*="_section1__currency-fc"]');
      if (curTarget && visible(curTarget) && !isDisabled(curTarget)) {
        const isCurActive = /active|selected|checked|--on/i.test(classOf(curTarget)) ||
          !!(curTarget.querySelector && curTarget.querySelector('input:checked'));
        if (!isCurActive) {
          fireClick(curTarget);
        }
      }
      const pay1 = document.querySelector('button[class*="_section1__pay-20fc-btn"], button[class*="_section1__pay-btn--once"], [class*="_section1__pay-buttons"] button[class*="20fc"]');
      if (pay1 && visible(pay1) && !isDisabled(pay1)) return pay1;
    }
    return null;
  }
  // Xử lý các tính năng phụ trên NCSS / DCSS (chạy định kỳ hoặc chạy ngay khi người dùng bấm BẬT AUTO):
  //   - Gỡ bỏ Tour hướng dẫn (.tg-dialog / .fco-tour / .tg-backdrop)
  //   - Tự bật "Tắt hiệu ứng" (_section1__toggle-animation)
  //   - Tự bật Voucher Thẻ Cơ Hội / Thẻ Khí Vận (nếu bật S.ncssAutoVoucher)
  //   - Tự bấm "Tham gia" Quay số may mắn (#lottery / _section3)
  //   - Tự nhận Quà tích lũy (_section4__top-gift-list / _section4__gift-grid / _section4__lower) & tự bấm "QUAY" ở Mốc đặc biệt
  function ncssAuxTick(now, forceNow) {
    if (!IS_NCSS_TPL) return;
    // Luôn kiểm tra và đóng ngay TourGuide ở mọi nhịp (không bị throttle)
    ncssKillTour();
    if (!forceNow && now - (NCSS.auxAt || 0) < 900) return;
    NCSS.auxAt = now;

    // 1) Tự bấm "Tắt hiệu ứng" (_section1__toggle-animation) để bỏ qua animation
    if (S.ncssFast !== false) {
      const animBtn = document.querySelector('[class*="_section1__toggle-animation"], .toggle-animation a');
      if (animBtn && visible(animBtn)) {
        const at = textOf(animBtn).trim();
        if (/^tắt\s*hiệu\s*ứng/i.test(at) && !/bật\s*hiệu\s*ứng/i.test(at)) {
          fireClick(animBtn);
          if (!NCSS.fastDone) {
            NCSS.fastDone = true;
            addLog(NCSS_TAG + ': Đã bật chế độ "Tắt hiệu ứng" (nhận quà tức thì).', 'good');
          }
          return;
        }
      }
    }

    // 2) Tự bật Voucher Thẻ Cơ Hội / Thẻ Khí Vận khi có Số lượng > 0 (nếu người dùng bật S.ncssAutoVoucher)
    if (S.ncssAutoVoucher && (forceNow || now - (NCSS.voucherAt || 0) > 2500)) {
      const vItems = document.querySelectorAll('[class*="_section1__voucher-item"]');
      for (const vi of vItems) {
        if (!visible(vi)) continue;
        const vt = textOf(vi);
        const mQty = /số\s*lượng\s*:?\s*([\d.,]+)/i.exec(vt);
        const qty = mQty ? (parseInt(mQty[1].replace(/[.,]/g, ''), 10) || 0) : 0;
        if (qty > 0) {
          const yesBtn = vi.querySelector('[class*="_section1__voucher-yes"]');
          if (yesBtn && visible(yesBtn) && !isDisabled(yesBtn)) {
            const isYes = /active|selected|checked|--on/i.test(classOf(yesBtn)) ||
              !!(yesBtn.querySelector && yesBtn.querySelector('input:checked'));
            if (!isYes) {
              NCSS.voucherAt = now;
              fireClick(yesBtn);
              ncssSay('tự bật CÓ cho Voucher (Số lượng: ' + qty + ').', 'good', 'voucher-on');
              return;
            }
          }
        }
      }
      const jars = document.querySelectorAll('[class*="_section1__candy-jar-item"]');
      if (jars.length > 0) {
        for (const j of jars) {
          if (!visible(j)) continue;
          const jt = textOf(j);
          if (/18[.,]000[.,]000\s*bp|20[.,]000[.,]000\s*bp/i.test(jt) && /selectable|choose|eliminate|active-select/i.test(classOf(j))) {
            NCSS.voucherAt = now;
            fireClick(j);
            ncssSay('Thẻ Khí Vận: tự chọn loại bỏ hũ BP thấp nhất (' + jt.slice(0, 28) + ').', 'good', 'jar-elim');
            return;
          }
        }
      }
    }

    // 3) Tự động "Tham gia" Quay Số May Mắn (#lottery / _section3) & Nhận Quà Tích Lũy (_section4)
    if (S.ncssAutoMilestone !== false) {
      // 3a) Quay số may mắn (#lottery / _section3): bấm nút "Tham gia" / "Nhận" nếu đủ điều kiện
      if (forceNow || now - (NCSS.lotteryAt || 0) > 3500) {
        const lotSec = document.getElementById('lottery') || document.querySelector('[class*="_section3"]');
        if (lotSec) {
          const lotBtns = lotSec.querySelectorAll('button, a, [role="button"]');
          for (const lb of lotBtns) {
            if (!isDisabled(lb)) {
              const lbt = textOf(lb).trim();
              if (/^(tham\s*gia|nhận\s*thưởng|nhận\s*quà|nhận\s*fc)$/i.test(lbt) && !/chưa\s*đủ|đã\s*tham\s*gia|đã\s*nhận|hướng\s*dẫn|lịch\s*sử/i.test(lbt)) {
                NCSS.lotteryAt = now;
                fireClick(lb);
                ncssSay('Quay số may mắn: tự bấm "' + lbt + '"!', 'good', 'lottery-join');
                return;
              }
            }
          }
        }
      }

      // 3b) Quà tích lũy (_section4):
      //     - Mốc 600 (_section4__btn-spin): bấm "QUAY" khi "số lượt quay hiện có: N" > 0
      //     - Mốc 1..75 điểm (_section4__top-gift-list / _section4__top-gift-item): tự nhận khi có nút sáng
      //     - Mốc 100..1200 điểm (_section4__gift-grid / _section4__gift-card) & Mốc 1250 (_section4__btn-claim-grand):
      //       tự mở/nhận khi người dùng bật S.ncssSelect3
      if (forceNow || now - (NCSS.mileAt || 0) > 2200) {
        const sec4 = document.querySelector('[class*="_section4"]');
        if (sec4) {
          // Mốc 600: nút _section4__btn-spin ("QUAY")
          const spinBtns = sec4.querySelectorAll('[class*="_section4__btn-spin"], [class*="_section4__spin-btn"], [class*="_section4__roll-btn"], button, a');
          for (const sb of spinBtns) {
            if (isDisabled(sb)) continue;
            const sbt = textOf(sb).trim();
            if (!/^quay$/i.test(sbt)) continue;
            const box = sb.closest('[class*="mid"], [class*="final"], [class*="gift-card"], [class*="grid-item"], [class*="frame"]') || sb.parentElement;
            const boxTxt = textOf(box || sec4);
            const mAvail = /số\s*lượt\s*quay\s*hiện\s*có\s*:?\s*([\d.,]+)/i.exec(boxTxt);
            if (mAvail && (parseInt(mAvail[1].replace(/[.,]/g, ''), 10) || 0) > 0) {
              NCSS.mileAt = now;
              fireClick(sb);
              ncssSay('Quà đặc biệt Mốc 600: còn ' + mAvail[1] + ' lượt quay — tự bấm QUAY!', 'good', 'mile-spin');
              return;
            }
          }
          // Mốc 1..75 điểm (NCSS: _section4__top-gift-item / _section4__gift-box | DCSS: _section4__top-gift + _section4__top-gift-btn)
          const topItems = sec4.querySelectorAll('[class*="_section4__top-gift-item"], [class*="_section4__gift-box"], [class*="_section4__top-gift"]:not([class*="--claimed"]):not([class*="_section4__top-gift-list"]):not([class*="_section4__top-gifts"])');
          for (const ti of topItems) {
            const btns = ti.querySelectorAll('[class*="_section4__top-gift-btn"], button, a, [role="button"]');
            for (const b of btns) {
              if (isDisabled(b)) continue;
              if (/--locked\b|--claimed\b/i.test(classOf(b))) continue;
              const bt = textOf(b).trim();
              if (/^(nhận|nhận\s*quà)$/i.test(bt) && !/đã\s*nhận|chưa\s*đủ/i.test(bt)) {
                NCSS.mileAt = now;
                fireClick(b);
                ncssSay('tự nhận Quà tích lũy mốc đầu (' + bt + ').', 'good', 'mile-top-claim');
                return;
              }
            }
          }
          // Mốc 100..1200 điểm (_section4__gift-card / _section4__grid-item) & Mốc 1250 (_section4__btn-claim-grand) khi bật S.ncssSelect3
          if (S.ncssSelect3) {
            const gridItems = sec4.querySelectorAll('[class*="_section4__gift-card"], [class*="_section4__grid-item"], [class*="_section4__grand-gift"], [class*="_section4__lower"]');
            for (const gi of gridItems) {
              const gt = textOf(gi);
              const mCan = /số\s*lần\s*có\s*thể\s*chọn\s*quà\s*:?\s*([\d.,]+)/i.exec(gt);
              if (mCan && (parseInt(mCan[1].replace(/[.,]/g, ''), 10) || 0) <= 0) continue;
              const btns = gi.querySelectorAll('[class*="_section4__btn-select"], [class*="_section4__btn-claim-grand"], button, a');
              for (const b of btns) {
                if (isDisabled(b)) continue;
                const bt = textOf(b).trim();
                if (/^(nhận|nhận\s*quà|chọn\s*1\s*trong\s*3|chọn\s*quà)$/i.test(bt) && !/đã\s*nhận|chưa\s*đủ/i.test(bt)) {
                  NCSS.mileAt = now;
                  fireClick(b);
                  ncssSay('mở bảng chọn Quà tích lũy (' + bt + ')...', 'good', 'mile-open3');
                  return;
                }
              }
            }
          }
        }
      }
    }
  }
  // Vòng lặp chính cho sự kiện NCSS / DCSS
  function ncssTick(now) {
    if (!IS_NCSS_TPL) return false;
    const allowWork = isAutoWorkAllowed();
    if (allowWork) {
      // Luôn ưu tiên gỡ bỏ ngay hộp thoại TourGuide 1/6 khi AUTO/chuỗi đang chạy
      ncssKillTour();
    }
    if (engine.reloading) return true;
    if (typeof isDeadSessionText === 'function' && typeof findPopup === 'function') {
      const dp = findPopup();
      if (dp && isDeadSessionText(textOf(dp))) return false;
    }
    if (allowWork) {
      try { ncssAuxTick(now, false); } catch (eNA) {}
    }
    if (S.autoOn) markProgress();

    // (a) Xử lý hộp thoại SweetAlert2 (.swal2-popup)
    const sw = swalPopup();
    if (sw) {
      if (!allowWork) return true;
      const st = tcssNorm(textOf(sw));
      // v2.2.3 DCSS: Thông báo nhắc "Thẻ Chiến Thuật" (.popup-tactic-notice) -> tick "Không hiển thị lại trong hôm nay" + đóng ngay
      if ((sw.classList && sw.classList.contains('popup-tactic-notice')) || /thẻ chiến thuật.*góc chiến thuật/i.test(st)) {
        if (now - NCSS.swalAt >= 320) {
          NCSS.swalAt = now;
          try {
            const chk = sw.querySelector('input[type="checkbox"]');
            if (chk && !chk.checked) fireClick(chk);
          } catch (eTC) {}
          const cfT = sw.querySelector('.swal2-confirm, .swal2-close') || findConfirmIn(sw);
          if (cfT && !isDisabled(cfT)) fireClick(cfT);
          ncssSay('đã tự đóng thông báo nhắc Góc Chiến Thuật.', 'good', 'tactic-notice');
        }
        return true;
      }
      const isRewardSwal = /chúc mừng|bạn (?:đã )?nhận được|phần thưởng|kẹo phép|nâng cấp|thành công|nhận quà/i.test(st) &&
        !/bạn có chắc chắn/i.test(st);
      if (isRewardSwal) {
        try {
          if (NCSS.recvLoggedEl !== sw) {
            NCSS.recvLoggedEl = sw;
            engine.popups++;
            extractPopupRewards(sw, true);
            renderStats();
          }
        } catch (eNSH) {}
        if (now - NCSS.swalAt >= 320) {
          NCSS.swalAt = now;
          const cf = sw.querySelector('.swal2-confirm') || findConfirmIn(sw);
          if (cf && !isDisabled(cf)) fireClick(cf);
        }
        return true;
      }
      const isSafeConfirm = /chắc chắn chọn quà|chắc chắn muốn đổi|nhiệm vụ|tham gia/i.test(st) ||
        (S.ncssPaid && /chắc chắn|chơi|fc|mc/i.test(st));
      if (isSafeConfirm) {
        if (now - NCSS.swalAt >= 450) {
          NCSS.swalAt = now;
          const cf = sw.querySelector('.swal2-confirm') || findConfirmIn(sw);
          if (cf && !isDisabled(cf)) {
            fireClick(cf);
            ncssSay('đã bấm Xác nhận trên hộp thoại.', 'good', 'swal-confirm');
          }
        }
        return true;
      }
      if (STOP_RE.test(st)) {
        const cf = sw.querySelector('.swal2-confirm') || findConfirmIn(sw);
        if (cf && now - NCSS.swalAt >= 400) {
          NCSS.swalAt = now;
          fireClick(cf);
        }
        const trNow = ncssReadTurns();
        if ((!trNow.found || trNow.n <= 0) && !S.ncssPaid && S.autoOn) {
          const stopMsg = NCSS_TAG + ': hết lượt chơi (' + st.slice(0, 50) + ') — AUTO tắt.';
          NCSS.lastStatus = stopMsg;
          stopAuto(stopMsg, 'bad');
        }
        return true;
      }
      if (/fc|mc|chắc chắn/i.test(st) && !S.ncssPaid) {
        ncssSay('hộp thoại xác nhận FC/MC đang mở — tool KHÔNG tự bấm (bảo vệ FC/MC).', 'warn', 'swal-paid-guard');
        return true;
      }
      const cfAny = findConfirmIn(sw);
      if (cfAny && now - NCSS.swalAt >= 450) {
        NCSS.swalAt = now;
        fireClick(cfAny);
      }
      return true;
    }

    // (b) Modal Tuyển Chọn Siêu Sao (chọn cầu thủ Gareth Bale / Frank Lampard) -> nhường người chơi chọn;
    // v2.2.4 FIX DCSS: loại trừ tuyệt đối modal KẾT QUẢ quà (.modal-received-gift / .modal-box-reveal / "chúc mừng" / "bạn đã nhận được")
    // để không đóng băng nhầm khi phần thưởng quay ra có tên "Infinite Prime" hoặc "Lampard"!
    const specialModal = Array.prototype.find.call(
      document.querySelectorAll('[class*="card-special"][class*="modal"], .modal-player, .modal-players, .ReactModal__Content'),
      (m) => {
        if (!visible(m)) return false;
        if (m.matches && m.matches('.modal-received-gift, .modal-received-gifts, .modal-jackpot, .modal-box-reveal, .modal-mission')) return false;
        const mt = textOf(m);
        if (/chúc mừng|bạn (?:đã )?nhận được|nhiệm vụ hằng ngày/i.test(mt)) return false;
        const isPickerClass = !!(m.matches && m.matches('[class*="card-special"][class*="modal"], .modal-player, .modal-players'));
        return isPickerClass || /tuyển chọn siêu sao/i.test(mt);
      }
    );
    if (specialModal) {
      ncssSay('bảng Tuyển Chọn Siêu Sao đang mở — chờ bạn chọn cầu thủ.', 'warn', 'bale-wait');
      return true;
    }

    // (c) Modal Thẻ Cơ Hội (hiển thị 2 kết quả quà từ 1 lượt chơi, chọn 1 bên)
    const chanceModal = Array.prototype.find.call(
      document.querySelectorAll('.modal-drap-gift, [class*="modal-chance"], .ReactModal__Content'),
      (m) => visible(m) && (/thẻ cơ hội/i.test(textOf(m)) || m.classList.contains('modal-drap-gift'))
    );
    if (chanceModal) {
      if (!allowWork || !S.ncssChanceGift) {
        ncssSay('Thẻ Cơ Hội (chọn 1 trong 2 kết quả quà) — đang chờ BẠN chọn (bật AUTO & "NCSS: Thẻ Cơ Hội tự chọn quà" nếu muốn tự động).', 'warn', 'chance-wait');
        return true;
      }
      if (now - NCSS.giftAt >= 1200) {
        const pickBtns = Array.prototype.filter.call(
          chanceModal.querySelectorAll('button, a.btn, a, [role="button"]'),
          (b) => visible(b) && !isDisabled(b) && /^(chọn|chọn quà|nhận|nhận quà)$/i.test(tcssNorm(textOf(b)))
        );
        if (pickBtns.length > 0) {
          let bestBtn = pickBtns[0], bestScore = -1;
          for (const b of pickBtns) {
            const box = b.parentElement || chanceModal;
            const sc = ncssScoreRewardText(textOf(box));
            if (sc > bestScore) { bestScore = sc; bestBtn = b; }
          }
          NCSS.giftAt = now;
          fireClick(bestBtn);
          ncssSay('Thẻ Cơ Hội: đã tự chọn gói quà có giá trị cao hơn!', 'good', 'chance-pick');
        }
      }
      return true;
    }

    // (d) Modal Quà Tích Lũy "Chọn 1 trong 3" (.modal-select / .popup-select)
    const sel3Modal = Array.prototype.find.call(
      document.querySelectorAll('.modal-select, .popup-select, .ReactModal__Content'),
      (m) => visible(m) && (/chọn 1 trong 3/i.test(textOf(m)) || m.classList.contains('modal-select'))
    );
    if (sel3Modal) {
      if (!allowWork || !S.ncssSelect3) {
        ncssSay('bảng Quà tích lũy (Chọn 1 trong 3) đang mở — chờ BẠN chọn gói cầu thủ mong muốn.', 'warn', 'sel3-wait');
        return true;
      }
      if (now - NCSS.giftAt >= 1200) {
        const opts = Array.prototype.filter.call(
          sel3Modal.querySelectorAll('button, a.btn, a, [role="button"], [class*="item"]'),
          (b) => visible(b) && !isDisabled(b)
        );
        let bestOpt = null, bestSc = -1;
        for (const o of opts) {
          const sc = ncssScoreRewardText(textOf(o));
          if (sc > bestSc) { bestSc = sc; bestOpt = o; }
        }
        if (bestOpt) {
          NCSS.giftAt = now;
          fireClick(bestOpt);
          const cf3 = tcssFindBtn(sel3Modal, /^(xác nhận|chọn|chọn quà|nhận)$/i);
          if (cf3 && cf3 !== bestOpt) raw.st(() => fireClick(cf3), 350);
          ncssSay('đã tự chọn gói ưu tiên trong bảng Chọn 1 trong 3.', 'good', 'sel3-pick');
        }
      }
      return true;
    }

    // (e) Popup KẾT QUẢ QUAY (quà nhận được / điểm tích lũy / Jackpot): lưu lịch sử & tự đóng (loại trừ bảng nhiệm vụ hằng ngày để MC đóng gọn)
    const recv = Array.prototype.find.call(
      document.querySelectorAll('.modal-received-gift, .modal-received-gifts, .modal-jackpot, .modal-box-reveal, [class*="modal-reward"], [class*="modal-result"], .ReactModal__Content'),
      (m) => {
        if (!visible(m)) return false;
        if (m.classList.contains('modal-mission') || (m.closest && m.closest('.modal-mission'))) return false;
        const mt = textOf(m);
        if (/nhiệm vụ hằng ngày|trạng thái\s*:\s*(hoàn thành|chưa hoàn thành)/i.test(mt)) return false;
        if (/bảng chiến thuật|danh sách chiến thuật|cài đặt chọn nhanh|ưu tiên chiến thuật/i.test(mt)) return false;
        if (/hướng dẫn|lịch sử|bảng xếp hạng/i.test(mt) && !/nhận được|chúc mừng|phần thưởng|điểm/i.test(mt)) return false;
        return true;
      }
    );
    if (recv) {
      try {
        if (NCSS.recvLoggedEl !== recv) {
          NCSS.recvLoggedEl = recv;
          extractPopupRewards(recv);
        }
      } catch (eNRH) {}
      if (!allowWork) return true;
      if (now - NCSS.recvAt >= 380) {
        NCSS.recvAt = now;
        NCSS.recvTries = (NCSS.recvTries || 0) + 1;
        const closeBtn = findConfirmIn(recv) || recv.querySelector('a.close, button.close, [data-dismiss="modal"], [class*="close"]');
        if (closeBtn && visible(closeBtn) && !isDisabled(closeBtn)) {
          fireClick(closeBtn);
        } else {
          const ov = recv.closest('[class*="ReactModal__Overlay"]');
          if (ov && NCSS.recvTries % 2 === 1) fireClick(ov);
          else sendEsc();
        }
      }
      ncssSay('đã lưu lịch sử quà vừa mở & tự đóng bảng kết quả.', 'good', 'recv-close');
      return true;
    }
    NCSS.recvTries = 0;

    // (f) Đọc lượt & điều phối AUTO
    const tr = ncssReadTurns();
    const info = ncssReadInfo();
    const lvTag = info.level ? (' [' + info.level + (info.points != null ? ' • ' + info.points + 'đ' : '') + ']') : '';
    const hasPaidAvail = S.ncssPaid && ((S.ncssCurrency === 'mc' ? info.mc : info.fc) === null || (S.ncssCurrency === 'mc' ? info.mc : info.fc) >= 13);
    const zero = tr.found && tr.n !== null && tr.n <= 0 && !hasPaidAvail;

    // Khi người dùng vừa bấm BẬT AUTO thủ công mà số lượt đang hiển thị = 0:
    //   - Tự bấm "Nhận nhiệm vụ" (_section1__free-mission-btn) 1 lần để cập nhật lượt thắng Xếp Hạng mới nhất
    //   - Tự quét ngay Quà tích lũy + Mốc 600 + Quay số may mắn (ncssAuxTick force)
    //   - Giữ AUTO bật trong cửa sổ 3.2s để tránh cảm giác bấm "BẬT AUTO" bị tắt phụt ngay sau 0.15s
    if (S.autoOn && zero && S.turnCheck) {
      if (!NCSS.manualChecked) {
        NCSS.manualChecked = true;
        try { ncssAuxTick(now, true); } catch (eMF) {}
        const mBtn = findUpdate();
        if (mBtn && visible(mBtn) && !isDisabled(mBtn)) {
          fireClick(mBtn);
          ncssSay('Đang bấm "Nhận nhiệm vụ" & kiểm tra Quà tích lũy / Quay số may mắn' + lvTag + '...', 'good', 'manual-check');
          return true;
        }
      }
      if (now - (engine.manualStartAt || 0) < 3200) {
        ncssSay('Đang kiểm tra Nhiệm vụ, Quà tích lũy & lượt chơi' + lvTag + ' (Free: ' + tr.free + ' | Đặc biệt: ' + tr.special + ')...', 'good', 'manual-wait');
        return true;
      }
    }

    if (S.autoTurns && S.turnCheck && !engine.reloading) {
      if (zero) {
        if (S.autoOn) {
          const stopMsg = NCSS_TAG + lvTag + ': Đã kiểm tra xong — hiện hết lượt Miễn phí & Đặc biệt (AUTO tự dừng).';
          NCSS.lastStatus = stopMsg;
          stopAuto(stopMsg, 'bad');
        } else if (!NCSS.lastStatus || NCSS.lastStatus.indexOf('Đã kiểm tra xong') < 0) {
          ncssSay('hết lượt (Free: 0 | Đặc biệt: ' + tr.special + ')' + lvTag + ' — chờ lượt mới.', '', 'zero');
        }
        return true;
      }
      if (!S.autoOn && isOrchRunningNow() && tr.found && tr.n !== null && tr.n > 0) {
        const pgHoldN = (typeof PG !== 'undefined' && PG.holdUntil) ? PG.holdUntil : 0;
        if (now >= pgHoldN) {
          startAuto(NCSS_TAG + lvTag + ': còn ' + tr.n + ' lượt (Free: ' + tr.free + ' | Đặc biệt: ' + tr.special + ') — tự bật AUTO!');
        }
      }
    }

    if (!S.autoOn) {
      if (!NCSS.lastStatus || NCSS.lastStatus.indexOf('Đã kiểm tra xong') < 0) {
        ncssSay('Sẵn sàng' + lvTag + ' (Free: ' + tr.free + ' | Đặc biệt: ' + tr.special + ') — bật AUTO để tự chơi.', '', 'idle');
      }
      return true;
    }

    // (g) Giới hạn số lượt mở
    if (S.maxOpens > 0 && engine.opens >= S.maxOpens) {
      stopAuto(NCSS_TAG + ': đã đạt giới hạn ' + S.maxOpens + ' lượt — AUTO tắt.', 'bad');
      return true;
    }
    if (now - engine.lastPlay < Math.max(100, Number(S.delay) || 400)) return true;

    // (h) Bấm nút chơi (Free -> Đặc biệt -> Trả phí nếu bật)
    const play = ncssFindPlay(!S.turnCheck);
    if (!play) {
      ncssSay('chưa thấy nút chơi khả dụng' + lvTag + ' (Free: ' + tr.free + ' | Đặc biệt: ' + tr.special + ') — đang chờ...', '', 'noplay');
      return true;
    }
    const isSpecialBtn = /play-once-btn|play-ten-btn/i.test(classOf(play)) || !!(play.closest && play.closest('[class*="_section1__special-play"]'));
    const isPaidBtn = /20fc/i.test(classOf(play)) || !!(play.closest && play.closest('[class*="_section1__pay-buttons"]'));
    fireClick(play);
    engine.opens++; DAY.opens++; saveDay();
    engine.lastPlay = now;
    markProgress();
    const spinKind = isPaidBtn ? ('lượt trả phí ' + (S.ncssCurrency || 'fc').toUpperCase())
      : isSpecialBtn ? ('Lượt Chơi Đặc Biệt (còn ' + tr.special + ')')
      : ('Lượt Miễn Phí (còn ' + tr.free + ')');
    ncssSay('đang quay lượt #' + engine.opens + ' bằng ' + spinKind + lvTag + '...', 'good', 'spin');
    renderStats();
    return true;
  }

  /* ---- v1.9.39 (SKHT): ĐIỀU PHỐI TUẦN TUẦN TỰ - ĐÚNG THỨ TỰ DOM/ID ----
     - Thứ tự tuần = đúng thứ tự site render: Tuần Đặc Biệt (id 1) -> Tuần 2 -> ... -> Tuần 5.
     - Một tuần chỉ coi là XONG khi đủ maxSpins (28 = 7 mốc x 4 lượt): v1.9.40 đọc SỐ "x/y" của
       7 mốc trên DOM (mốc đang mở = bằng chứng mạnh nhất), API /api/app/user/state
       (userPeriods[].spentSpins) cho các tuần khác, class --claimed chỉ là fallback.
     - Tuần đầu tiên CHƯA XONG (bỏ tab khóa) là tuần phải chơi. Xong tuần nào chuyển
       ngay tuần kế tiếp; không nhảy cóc, không quay lui nếu tuần trước chưa xong.
     - Toàn cục hết lượt mà tuần CHƯA xong -> GIỮ NGUYÊN tuần, chờ lượt, KHÔNG mark full,
       KHÔNG chuyển tuần, KHÔNG tắt AUTO.
     - Không còn nút "Nhận" tuần (quà mốc tự trao) -> đã bỏ skwFindWeekClaim. */
  const SKW = {
    tabs: [], at: 0, phase: 'idle', target: null, targetIndex: -1, deadline: 0,
    // v1.9.39 (QA L9): bỏ state chết SKW.full / SKW.stopFlag / SKW.lastApiTurns /
    // SKW.logged - không nơi nào đọc. blockSpin: chặn bấm trước quyết định đầu tiên.
    blockSpin: true,
    api: null, apiAt: 0, apiTryAt: 0, meta: null, metaAt: 0, metaTryAt: 0, fetching: false, metaFetching: false,
    fail: 0, failLogged: false,
    lastDomTurns: null, refreshUntil: 0,
    switchTries: 0, lastClickAt: 0, allDoneAt: 0, noMoreUntil: 0,
    lastKey: '', lastLogAt: 0, lastStatus: '', sumLogged: false,
    spinWeek: '', spinWeekAt: 0, fromWeek: '', fromTarget: '', // v1.9.40: chốt "vừa sang tuần" (không mở thẻ vào tuần cũ)
    domSlotsAt: -1, domSlotsCache: null, // v1.9.40: cache mốc DOM trong cùng 1 tick (nhẹ cho mobile)
    endClean: null
  };
  const SKW_SPIN_PER_MILESTONE = 4;
  function skwDeacc(s) {
    return String(s || '').toLowerCase().replace(/đ/g, 'd')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, ' ').trim();
  }
  function skwNum(v) { const n = Number(v); return isFinite(n) ? n : 0; }
  // v1.9.46: Xác định số thứ tự tuần từ nhãn ("Tuần Đặc Biệt"/"Tuần 1" -> 1, "Tuần 2" -> 2, ..., "Tuần 5" -> 5)
  function skwWeekOrder(label, idx) {
    const d = skwDeacc(label);
    if (/dac biet|tuan 1\b/.test(d)) return 1;
    const m = /tuan\s*(\d+)/.exec(d);
    if (m) return parseInt(m[1], 10) || (idx + 1);
    return idx + 1;
  }
  function skwTabsRaw() {
    const arr = [];
    const nodes = document.querySelectorAll('a[class*="play__bar__item"]');
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (!visible(el)) continue;
      const cls = classOf(el) + ' ' + (el.parentElement ? classOf(el.parentElement) : '');
      const label = textOf(el.querySelector('span') || el) || ('Tuần ' + (i + 1));
      const wOrd = skwWeekOrder(label, arr.length);
      arr.push({
        el: el, i: arr.length, weekOrd: wOrd, label: label,
        locked: /--lock/i.test(cls),
        active: /--active/i.test(cls),
        id: null, maxSpins: 28, name: label
      });
    }
    // Sắp xếp nghiêm ngặt từ tuần nhỏ đến tuần lớn (Tuần 1/Đặc Biệt -> Tuần 2 -> Tuần 3 -> Tuần 4 -> Tuần 5)
    arr.sort((a, b) => (a.weekOrd - b.weekOrd) || (a.i - b.i));
    return arr;
  }
  function skwMetaPeriods() {
    if (!SKW.meta || !SKW.meta.periods) return [];
    return SKW.meta.periods.slice().sort((a, b) => skwNum(a.id) - skwNum(b.id));
  }
  function skwBindPeriods(tabs) {
    const ps = skwMetaPeriods();
    const byName = {};
    for (const p of ps) byName[skwDeacc(p.name)] = p;
    for (let idx = 0; idx < tabs.length; idx++) {
      const t = tabs[idx];
      const p = byName[skwDeacc(t.label)] || ps[idx] || null;
      if (p) { t.id = p.id; t.maxSpins = Math.max(1, skwNum(p.maxSpins) || 28); t.name = p.name || t.label; }
      else { t.id = t.weekOrd || (idx + 1); t.maxSpins = 28; t.name = t.label; }
    }
    return tabs;
  }
  function skwScan() {
    const tabs = skwBindPeriods(skwTabsRaw());
    SKW.tabs = tabs;
    SKW.domSlotsCache = null; // v1.9.40: quét lại tab (đổi tuần/trang vẽ lại) -> bỏ cache mốc DOM
    return tabs;
  }
  function skwActiveTab() {
    for (const t of SKW.tabs) if (t.active) return t;
    return null;
  }
  // v1.9.40: tìm tab theo khóa "id#vị trí" (dùng cho chốt chống mở thẻ vào tuần VỪA RỜI)
  function skwFindTabKey(key) {
    if (!key) return null;
    for (const t of SKW.tabs) if ((String(skwNum(t.id)) + '#' + t.i) === key) return t;
    return null;
  }
  function skwUserPeriods() {
    return (SKW.api && Array.isArray(SKW.api.userPeriods)) ? SKW.api.userPeriods : [];
  }
  function skwSpent(t) {
    const rows = skwUserPeriods();
    for (const r of rows) {
      const pid = (r.periodId != null ? r.periodId : r.id);
      if (skwNum(pid) === skwNum(t.id)) return skwNum(r.spentSpins);
    }
    return null;
  }
  function skwApiTurns() {
    if (!SKW.api || !SKW.api.userState) return null;
    return skwNum(SKW.api.userState.totalSpins) - skwNum(SKW.api.userState.spentSpins);
  }
  function skwDomMilestones() {
    let items = [];
    try { items = document.querySelectorAll('[class*="play__content__item"]'); } catch (eQM) { return { total: 0, claimed: 0 }; }
    let total = 0, claimed = 0;
    for (const el of items) {
      const cls = classOf(el);
      if (/--acc/i.test(cls)) continue;
      if (!el.hasAttribute('data-slot') && !el.hasAttribute('data-index')) continue;
      total++;
      if (/--claimed/i.test(cls)) claimed++;
    }
    return { total: total, claimed: claimed };
  }
  // v1.9.40: đọc 7 mốc trực tiếp từ DOM (KHÔNG phụ thuộc class --claimed của site).
  // Site render mỗi mốc: <span>{Math.min(R,F)}/{F}</span> với F = (H+1)*tn (tn=4) -> mốc
  // thứ i đạt khi lũy kế >= (i+1)*4. Đây là nguồn CHÍNH XÁC NHẤT cho tab đang mở, vì nếu
  // site đổi tên class (--claimed/--acc) thì cách đếm class sẽ sai -> "tuần full mà tool
  // tưởng chưa xong" (đúng bệnh user báo 22/10).
  function skwDomSlots() {
    // v1.9.40 QA#3 (hiệu năng mobile): trong CÙNG một tick, skwTabDone/skwNeed/skwDomWeekState
    // được gọi nhiều lần (skwFirstPending lặp từng tuần) -> selector [class*=...] chạy lặp lại
    // gây đọc DOM nhiều lần. Cache theo SKW.at (nhịp tick 300ms) - DOM đổi giữa 2 tick vẫn thấy.
    const stamp = SKW.at;
    if (SKW.domSlotsAt === stamp && SKW.domSlotsCache) return SKW.domSlotsCache;
    const out = [];
    let items = [];
    try { items = document.querySelectorAll('[class*="play__content__item"]'); } catch (eQS) {
      SKW.domSlotsAt = stamp; SKW.domSlotsCache = out; return out; // selector lỗi -> coi như chưa render
    }
    for (const el of items) {
      const cls = classOf(el);
      if (/--acc/i.test(cls)) continue; // mốc tích lũy đặc biệt (2/5/7) KHÔNG tính vào 7 mốc
      const slotAttr = el.getAttribute('data-slot');
      const idxAttr = el.getAttribute('data-index');
      if (slotAttr == null && idxAttr == null) continue;
      const spanTxt = textOf(el.querySelector('span') || el);
      const m = /([\d.,]+)\s*\/\s*([\d.,]+)/.exec(spanTxt);
      const cur = m ? parseInt(m[1].replace(/[.,]/g, ''), 10) : NaN;
      const cap = m ? parseInt(m[2].replace(/[.,]/g, ''), 10) : NaN;
      const isClaimed = /--claimed/i.test(cls);
      out.push({ el: el, cur: cur, cap: cap, claimed: isClaimed });
    }
    SKW.domSlotsAt = stamp;
    SKW.domSlotsCache = out;
    return out;
  }
  // "xong tuần" theo DOM: mọi mốc đều đạt (cur >= cap) hoặc có class --claimed.
  // Trả { known, done, spentHint } - spentHint = lũy kế lớn nhất đọc được từ DOM.
  function skwDomWeekState() {
    const slots = skwDomSlots();
    if (!slots.length) return { known: false, done: false, spentHint: null, total: 0, reached: 0 };
    let reached = 0, spent = 0, known = true, done = true, cur = 0;
    for (const s of slots) {
      const ok = s.claimed || (isFinite(s.cur) && isFinite(s.cap) && s.cap > 0 && s.cur >= s.cap);
      if (ok) reached++; else done = false;
      if (isFinite(s.cap) && s.cap > spent) spent = s.cap; // mốc cuối cùng -> maxSpins
      if (!isFinite(s.cur) && !s.claimed) known = false;
      // lũy kế thật = lấy mốc CAO NHẤT đã đạt (cur của nó), nếu không có thì 0
      if (s.claimed && isFinite(s.cap) && s.cap > cur) cur = s.cap;
      else if (isFinite(s.cur) && s.cur > cur) cur = s.cur;
    }
    return { known: known, done: done, spentHint: cur, total: slots.length, reached: reached };
  }
  function skwNeed(t) {
    const slots = skwDomSlots();
    if (slots.length >= 1 && slots.length <= 12) return slots.length;
    return Math.max(1, Math.floor((skwNum(t.maxSpins) || 28) / SKW_SPIN_PER_MILESTONE));
  }
  // v1.9.46: Ghi nhớ trạng thái tuần đã kiểm tra 100% trên DOM (key = weekOrd) và kiểm tra
  // nút nhận quà mốc tích lũy trên tuần đang mở trước khi kết luận tuần đã xong 100%.
  function skwUnclaimedBtn() {
    try {
      const items = document.querySelectorAll('[class*="play__content__item"]');
      for (const el of items) {
        if (!visible(el)) continue;
        const cls = classOf(el);
        if (/--claimed|--lock/i.test(cls)) continue;
        if (/--claimable|--active|--ready/i.test(cls)) {
          const btn = el.querySelector('a, button') || el;
          if (visible(btn) && !isDisabled(btn)) return btn;
        }
      }
    } catch (eUC) {}
    return null;
  }
  function skwTabDone(t, isActive) {
    const max = skwNum(t.maxSpins) || 28;
    const wKey = String(t.weekOrd || t.id || t.i);
    SKW.domDoneMap = SKW.domDoneMap || {};
    // 1) Nếu tuần đang mở trên DOM: kiểm tra trực tiếp tất cả mốc x/y (phải đạt 100%, ví dụ 28/28)
    //    và không còn mốc nào chưa nhận quà.
    if (isActive) {
      // Nếu vừa mới bấm chuyển tab chưa đầy 450ms thì chờ DOM tuần mới vẽ xong, không đọc mốc của tuần cũ
      if (SKW.lastSwitchAt && Date.now() - SKW.lastSwitchAt < 450) {
        return !!SKW.domDoneMap[wKey];
      }
      const ds = skwDomWeekState();
      if (ds.known) {
        const full100 = ds.done && (!ds.spentHint || ds.spentHint >= max) && !skwUnclaimedBtn();
        SKW.domDoneMap[wKey] = !!full100;
        return !!full100;
      }
      const dm = skwDomMilestones();
      const need = skwNeed(t);
      if (dm.total >= need && dm.claimed >= need && !skwUnclaimedBtn()) {
        SKW.domDoneMap[wKey] = true;
        return true;
      }
    }
    // 2) Nếu tuần này đã được kiểm tra trực tiếp trên DOM trong phiên này: dùng kết quả thực tế
    if (Object.prototype.hasOwnProperty.call(SKW.domDoneMap, wKey)) {
      return !!SKW.domDoneMap[wKey];
    }
    // 3) API /api/app/user/state: chỉ coi là xong nếu spentSpins >= maxSpins (100% = 28/28)
    const spent = skwSpent(t);
    if (spent != null) return spent >= max;
    // 4) Chưa có dữ liệu API và chưa kiểm tra DOM -> trả false để tool BẮT BUỘC duyệt từ tuần nhỏ nhất lên!
    return false;
  }
  function skwFirstPending() {
    // Duyệt nghiêm ngặt theo thứ tự từ tuần nhỏ đến tuần lớn (Tuần 1/Đặc Biệt -> Tuần 2 -> Tuần 3 -> Tuần 4 -> Tuần 5)
    for (const t of SKW.tabs) {
      if (t.locked) continue;
      if (!skwTabDone(t, t.active)) return t;
    }
    return null;
  }
  function skwFetchState(force) {
    if (SKW.fetching) return;
    // v1.9.39: throttle cả khi LỖI (api null) - trước đây lỗi là gọi lại mỗi 300ms
    if (!force && Date.now() - (SKW.apiTryAt || 0) < 2500) return;
    SKW.apiTryAt = Date.now();
    const f = W.fetch;
    if (typeof f !== 'function') { SKW.fail = 99; return; }
    SKW.fetching = true;
    let ctl = null, to = 0, pr = null;
    try { if (typeof W.AbortController === 'function') { ctl = new W.AbortController(); to = W.setTimeout(function () { try { ctl.abort(); } catch (eA) {} }, 4000); } } catch (eC) {}
    try {
      pr = f.call(W, '/api/app/user/state', {
        method: 'GET', credentials: 'include', cache: 'no-store',
        headers: { 'Accept': 'application/json' },
        signal: ctl ? ctl.signal : undefined
      });
    } catch (eCall) {
      SKW.fetching = false; SKW.fail++;
      if (to) { try { W.clearTimeout(to); } catch (eT0) {} }
      return;
    }
    pr.then(function (r) {
      if (!r || !r.ok) throw new Error('HTTP ' + (r ? r.status : '?'));
      return r.json();
    }).then(function (j) {
      // v1.9.39: chấp nhận cả API bọc {data}/{payload} (phòng client khác phiên bản)
      if (j && !j.userState && !j.userPeriods) {
        if (j.payload && (j.payload.userState || j.payload.userPeriods)) j = j.payload;
        else if (j.data && (j.data.userState || j.data.userPeriods)) j = j.data;
      }
      if (!j || (!j.userState && !j.userPeriods)) throw new Error('bad json');
      SKW.api = j; SKW.apiAt = Date.now(); SKW.fail = 0; SKW.failLogged = false;
    }).catch(function (eF) {
      SKW.fail++;
      if (SKW.fail >= 3 && !SKW.failLogged) {
        SKW.failLogged = true;
        addLog('SKHT: không đọc được API /user/state (' + (eF && eF.message ? eF.message : eF) + ') — dùng DOM tuần tự.', 'warn');
      }
    }).then(function () {
      SKW.fetching = false;
      try { if (to) W.clearTimeout(to); } catch (eT) {}
    });
  }
  function skwFetchMeta() {
    if (SKW.metaFetching) return;
    if (SKW.meta && Date.now() - SKW.metaAt < 600000) return;
    // v1.9.39: lỗi /site -> thử lại 30s/lần (trước đây lỗi là gọi lại mỗi 300ms)
    if (Date.now() - (SKW.metaTryAt || 0) < 30000) return;
    SKW.metaTryAt = Date.now();
    const f = W.fetch;
    if (typeof f !== 'function') return;
    SKW.metaFetching = true;
    let pr = null;
    try {
      pr = f.call(W, '/api/app/site', {
        method: 'GET', credentials: 'include', cache: 'no-store',
        headers: { 'Accept': 'application/json' }
      });
    } catch (eCallM) { SKW.metaFetching = false; return; }
    pr.then(function (r) {
      if (!r || !r.ok) throw new Error('HTTP ' + (r ? r.status : '?'));
      return r.json();
    }).then(function (j) {
      if (j && !Array.isArray(j.periods)) {
        if (j.payload && Array.isArray(j.payload.periods)) j = j.payload;
        else if (j.data && Array.isArray(j.data.periods)) j = j.data;
      }
      if (j && Array.isArray(j.periods)) { SKW.meta = j; SKW.metaAt = Date.now(); }
    }).catch(function () {}).then(function () { SKW.metaFetching = false; });
  }
  function skwClick(t) {
    let el = t.el;
    if (!(el.matches && el.matches('a, button'))) {
      const up = el.closest && el.closest('a, button, [role="button"]');
      if (up) el = up;
    }
    fireClick(el);
  }
  function skwLogOnce(key, text, kind) {
    const now = Date.now();
    if (SKW.lastKey === key) return;
    if (now - SKW.lastLogAt < 1200) return;
    SKW.lastKey = key; SKW.lastLogAt = now;
    addLog(text, kind || 'info');
  }
  function skwSetStatus(text, kind) {
    if (SKW.lastStatus === text) return;
    SKW.lastStatus = text;
    setStatus(text, kind || '');
  }
  function skwGlobalTurns(domTr) {
    if (domTr && domTr.found && domTr.n !== null) return domTr.n;
    return skwApiTurns();
  }
  function skwToastStop() {
    let nodes;
    try { nodes = document.querySelectorAll('[class*="toast"], [class*="Toast"], [role="alert"], [role="status"], .swal2-toast'); } catch (eQ) { return null; }
    for (const el of nodes) {
      try {
        if (!visible(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width > 700 || r.height > 400) continue; // bỏ banner/modal lớn
        const t = textOf(el);
        if (!t || t.length > 300) continue;
        if (STOP_RE.test(t) || /hết quà|nhận hết quà|quay lại vào ngày mai/i.test(t)) return { el: el, text: t };
      } catch (e2) {}
    }
    return null;
  }
  function skwOnNoMore() {
    if (HOST !== 'skht.fconline.garena.vn') return;
    const act = skwActiveTab();
    let done = false;
    try { done = !!(act && skwTabDone(act, true)); } catch (eD) {}
    if (done) {
      SKW.noMoreUntil = 0;
      SKW.blockSpin = true;
      setStatus('SKHT: ' + (act ? act.name : 'tuần này') + ' đã đủ mốc — chuyển tuần kế tiếp...', 'good');
      return;
    }
    // v1.9.39: toast 'hết quà' có thể tồn tại vài giây -> chỉ log/status 1 lần
    if (SKW.noMoreUntil > Date.now()) { SKW.blockSpin = true; return; }
    // Server báo hết quà khi tuần CHƯA đủ -> thường là hạn mức quà trong ngày.
    // Giữ nguyên tuần, chờ tới ngày mai; KHÔNG nhảy tuần, KHÔNG mark full, KHÔNG tắt AUTO.
    const d = new Date();
    d.setHours(24, 0, 5, 0);
    SKW.noMoreUntil = d.getTime();
    SKW.blockSpin = true;
    const name = act ? act.name : 'tuần hiện tại';
    setStatus('SKHT: server báo hết quà khi ' + name + ' chưa đủ mốc — giữ nguyên tuần, chờ ngày mai (không nhảy tuần).', 'warn');
    addLog('SKHT: "hết quà" khi ' + name + ' chưa đủ 28/28 — giữ nguyên tuần, chờ ngày mai. Không đánh dấu hoàn thành, không chuyển tuần.', 'warn');
  }
  function skwTick(now) {
    if (HOST !== 'skht.fconline.garena.vn') return;
    if (now - SKW.at < 300) return;
    SKW.at = now;
    if (!S.autoOn) { SKW.blockSpin = false; return; }
    // v1.9.41 POPUP GATE: đang có popup/thông báo -> không bấm tab tuần, không mở thẻ.
    if (typeof PG !== 'undefined' && PG.blocked) { SKW.blockSpin = true; return; }
    // v1.9.40 QA#4 FIX (user #1 "tuần full mà không chuyển tuần"): TRƯỚC ĐÂY return ở đây
    // khiến mọi quyết định tuần bị HOÃN vô hạn chỉ vì có popup/modal/toast nào đó đang mở
    // (findPopup bắt cả [class*="popup"] không phải overlay). Nay: vẫn SCAN + QUYẾT ĐỊNH,
    // chỉ hoãn ĐỘNG TÁC BẤM TAB (xem nhánh !same bên dưới) + chẩn đoán 1 lần/phút.
    const blockedBy = MC.running ? 'CHECK NV'
      : missionBoardScope() ? 'bảng nhiệm vụ'
      : swalPopup() ? 'popup Swal'
      : findPopup() ? 'popup/modal'
      : '';
    if (blockedBy && now - (SKW.blockLogAt || 0) > 60000) {
      SKW.blockLogAt = now;
      addLog('SKHT: tạm hoãn BẤM TAB vì đang mở ' + blockedBy + ' (vẫn kiểm tra tuần, không đánh dấu hoàn thành).', 'info');
    }
    if (!SKW.meta) skwFetchMeta();
    const tabs = skwScan();
    if (!tabs.length) { SKW.blockSpin = true; return; }
    if (!SKW.sumLogged) {
      SKW.sumLogged = true;
      addLog('SKHT: ' + tabs.length + ' tuần — ' + tabs.map(t => t.name + (t.locked ? ' (KHÓA)' : '') + (t.active ? ' (đang đứng)' : '')).join(' | '), 'info');
    }
    const act = skwActiveTab();
    const dmTr = readTurns();
    const turns = skwGlobalTurns(dmTr);
    // phát hiện vừa quay xong (số lượt giảm) -> chặn bấm + refresh state ngay
    if (dmTr.found && dmTr.n !== null) {
      if (SKW.lastDomTurns != null && dmTr.n < SKW.lastDomTurns) {
        SKW.refreshUntil = now + 700;
        skwFetchState(true);
      }
      SKW.lastDomTurns = dmTr.n;
    }
    // Toast lỗi của site (SweetAlert toast/react-toastify) - không phải modal nên findPopup bỏ sót
    const toast = skwToastStop();
    if (toast) {
      const actT = skwActiveTab();
      const actDone = !!(actT && skwTabDone(actT, true));
      if (/hết quà|nhận hết quà|quay lại vào ngày mai/i.test(toast.text)) {
        try { skwOnNoMore(); } catch (eTN) {}
      } else if (!actDone) {
        SKW.blockSpin = true;
        skwSetStatus('SKHT: site báo "' + toast.text.slice(0, 60) + '" — giữ nguyên tuần, chờ...', 'warn');
        return;
      }
    }
    if (now < SKW.noMoreUntil) {
      SKW.blockSpin = true;
      skwSetStatus('SKHT: đang chờ hạn mức quà mới — giữ nguyên ' + (act ? act.name : 'tuần hiện tại') + ' (không nhảy tuần).', 'warn');
      return;
    }
    skwFetchState(false);
    if (now < SKW.refreshUntil) { SKW.blockSpin = true; return; }
    const pending = skwFirstPending();
    // v1.9.40 QA#3: ghi nhận "vừa sang tuần" (chốt chống mở thẻ vào TUẦN CŨ nằm ở cuối skwTick).
    // fromWeek CHỈ có nghĩa khi tab đang đứng (act) KHÁC tuần cần chơi - nếu act === pending thì
    // không phải "vừa rời tuần nào" (vd. resume sau reload) -> phải xoá, tránh tự chặn 6s vô cớ.
    const pendDs = (function () { try { return skwDomWeekState(); } catch (ePD) { return { known: false }; } })();
    if (pending && pendDs.known && !pendDs.done) {
      const pendKey = String(skwNum(pending.id)) + '#' + pending.i;
      if (SKW.spinWeek !== pendKey) {
        SKW.spinWeek = pendKey;
        SKW.spinWeekAt = now;
        const actKey = act ? (String(skwNum(act.id)) + '#' + act.i) : '';
        SKW.fromWeek = (actKey && actKey !== pendKey) ? actKey : '';
      }
    }
    if (!pending) {
      SKW.blockSpin = true;
      if (S.autoOn && now - (SKW.allDoneAt || 0) > 60000) {
        SKW.allDoneAt = now;
        const locked = tabs.filter(t => t.locked).length;
        const unknown = tabs.filter(t => !t.locked && skwSpent(t) == null && !(t.active && skwDomWeekState().known)).length;
        // v1.9.40: KHÔNG tắt AUTO khi còn tuần mà ta CHƯA XÁC ĐỊNH được trạng thái
        // (thiếu API + DOM không đọc được) -> tránh "tưởng xong hết" rồi dừng oan.
        if (unknown > 0) {
          skwSetStatus('SKHT: chưa xác định được trạng thái ' + unknown + ' tuần (thiếu API) — tiếp tục chờ, AUTO giữ nguyên.', 'warn');
          skwLogOnce('unknown|' + unknown, 'SKHT: ' + unknown + ' tuần chưa đọc được tiến độ (API lỗi + DOM không có số mốc) — KHÔNG đánh dấu hoàn thành, KHÔNG tắt AUTO.', 'warn');
          return;
        }
        stopAuto('SKHT: tất cả tuần đã mở đều đủ mốc' + (locked ? ' (còn ' + locked + ' tuần chưa mở)' : '') + ' — AUTO tắt.', 'good');
      }
      return;
    }
    // đang chuyển tuần
    if (SKW.phase === 'switch') {
      if (act && skwNum(act.id) === skwNum(SKW.target) && act.i === SKW.targetIndex) {
        SKW.phase = 'idle'; SKW.switchTries = 0; SKW.deadline = 0; SKW.blockSpin = false;
        // v1.9.40 QA#3: vừa ĐẾN tuần target -> ghi mốc thời gian + tuần vừa rời để chốt chống
        // mở thẻ vào tuần CŨ (site tự reset tab về tuần mặc định ~6s sau khi bấm, lúc đó lưới mốc
        // có thể còn là của tuần cũ một nhịp).
        SKW.spinWeek = String(skwNum(SKW.target)) + '#' + SKW.targetIndex;
        SKW.spinWeekAt = now;
        SKW.fromWeek = SKW.fromTarget || '';
        SKW.fromTarget = '';
        skwFetchState(true);
        addLog('SKHT: đã sang ' + (act.name || pending.name) + ' — bắt đầu kiểm tra mốc...', 'good');
        return;
      }
      if (now > SKW.deadline) {
        SKW.phase = 'idle';
        SKW.switchTries++;
        if (SKW.switchTries >= 2) {
          SKW.blockSpin = true;
          stopAuto('SKHT: không chuyển được sang ' + (pending.name || 'tuần kế') + ' sau 2 lần bấm — kiểm tra tab (khóa) rồi bật lại AUTO. Không nhảy cóc tuần.', 'bad');
          return;
        }
        addLog('SKHT: chưa chuyển được sang ' + (pending.name || 'tuần kế') + ' — thử lại lần ' + (SKW.switchTries + 1) + '/2...', 'warn');
      } else {
        SKW.blockSpin = true;
        return;
      }
    }
    // nếu đang đứng không phải tuần đầu tiên chưa xong -> bấm sang (kể cả LÙI tuần)
    const same = !!(act && skwNum(act.id) === skwNum(pending.id) && act.i === pending.i);
    if (!same) {
      if (now - (SKW.lastClickAt || 0) < 1200) { SKW.blockSpin = true; return; }
      if (blockedBy) {
        // v1.9.40: có popup/bảng NV đang mở -> KHÔNG bấm tab (tránh bấm nhầm trong popup),
        // nhưng vẫn nói rõ lý do để không "đứng yên im lặng" nữa.
        SKW.blockSpin = true;
        skwSetStatus('SKHT: cần sang ' + pending.name + ' nhưng đang mở ' + blockedBy + ' — chờ đóng rồi chuyển.', 'warn');
        return;
      }
      SKW.lastClickAt = now;
      SKW.lastSwitchAt = now;
      if (skwNum(SKW.target) !== skwNum(pending.id)) SKW.switchTries = 0;
      SKW.phase = 'switch'; SKW.target = pending.id; SKW.targetIndex = pending.i;
      SKW.fromTarget = act ? (String(skwNum(act.id)) + '#' + act.i) : '';
      SKW.deadline = now + 4500; SKW.blockSpin = true;
      skwClick(pending);
      const from = act ? act.name : '?';
      addLog('SKHT: tuần đầu tiên chưa đủ là ' + pending.name + ' — chuyển từ ' + from + ' sang ' + pending.name + '...', 'info');
      skwSetStatus('SKHT: chuyển sang ' + pending.name + ' (tuần tự 1→5)...', '');
      return;
    }
    // đang đứng đúng tuần cần chơi
    const spent = skwSpent(pending);
    const max = skwNum(pending.maxSpins) || 28;
    const ds = skwDomWeekState();
    // v1.9.40: tiến độ hiển thị lấy DOM trước (site luôn vẽ "x/y" của tuần đang mở)
    const progress = ds.known ? (ds.spentHint + '/' + max) : (spent != null ? (spent + '/' + max) : '?');
    const doneTag = ds.known ? (ds.done ? ' [DOM: ĐÃ ĐỦ]' : '') : '';
    // v1.9.40 QA#3 FIX (user #1: "chuyển về tuần 1 để check nhưng tuần 1 full lại ko qua tuần
    // tiếp theo rồi tuần tiếp theo nữa"): SỐ LƯỢT TOÀN CỤC KHÔNG đại diện cho lượt của TUẦN.
    // Ngay sau khi bấm sang tuần kế, cả tuần CŨ lẫn tuần MỚI cùng hiển thị 0/28 -> code cũ thấy
    // "0 lượt" là CHẶN mở thẻ vài nhịp -> dễ quay vào tuần cũ / đứng yên với status "chờ lượt"
    // đời đời trên trình duyệt bật "tiết kiệm pin" (timer bị bóp của CHÍNH tool). Giờ: đang đúng
    // tuần cần chơi + lưới mốc đọc được + CHƯA đủ -> MỞ THẺ; chốt chống nhảy-tuần-cũ:
    //   - tuần vừa rời (act !== pending) thì KHÔNG mở trong ~6s (chờ DOM của tuần mới vẽ xong, nếu
    //     mở ngay thì thẻ vẫn thuộc tuần cũ);
    //   - trước khi mở kiểm tra lại: tuần CŨ (vừa rời) đã đủ mốc trên DOM thì KHÔNG mở nữa.
    if (ds.known && !ds.done) {
      const curKey = String(skwNum(pending.id)) + '#' + pending.i;
      if (SKW.spinWeek !== curKey) { SKW.spinWeek = curKey; SKW.spinWeekAt = now; }
      const fromLive = SKW.fromWeek && SKW.fromWeek !== curKey ? skwFindTabKey(SKW.fromWeek) : null;
      let fromFull = false;
      try { fromFull = !!(fromLive && fromLive.active && skwDomWeekState().known && skwDomWeekState().done); } catch (eFF) {}
      const ucBtn = skwUnclaimedBtn();
      if (ucBtn && now - (SKW.lastClaimAt || 0) > 1000) {
        SKW.lastClaimAt = now;
        SKW.blockSpin = true;
        fireClick(ucBtn);
        addLog('SKHT: tự nhận mốc thưởng trên ' + pending.name + '...', 'good');
        return;
      }
      const settle = 1400; // v1.9.46: chờ 1.4s cho DOM tuần mới ổn định (tránh kẹt 6s lâu khi duyệt tuần từ nhỏ đến lớn)
      if (fromFull || (fromLive && now - (SKW.spinWeekAt || 0) < settle)) {
        SKW.blockSpin = true;
        skwSetStatus('SKHT: vừa sang ' + pending.name + ' (' + progress + ') — kiểm tra mốc 100% rồi mở thẻ...', '');
        return;
      }
      if (turns != null && turns <= 0) {
        SKW.blockSpin = true;
        skwSetStatus('SKHT: ' + pending.name + ' (' + progress + ') còn 0 lượt toàn cục — đứng đúng tuần có mốc chưa đủ, chờ lượt (KHÔNG chuyển tuần).', 'warn');
        skwLogOnce('wait|' + pending.id + '|' + progress, 'SKHT: hết lượt toàn cục, ' + pending.name + ' chưa đủ (' + progress + ') — đứng đúng tuần chờ lượt.', 'warn');
        return;
      }
      SKW.blockSpin = false;
      skwSetStatus('SKHT: ' + pending.name + ' (' + progress + ') — đang mở thẻ (tuần đủ mốc là tự sang tuần kế).',
        turns != null && turns <= 0 ? 'warn' : 'good');
      return;
    }
    if (turns == null) {
      SKW.blockSpin = false;
      skwSetStatus('SKHT: ' + pending.name + ' (' + progress + ')' + doneTag + ' — chưa đọc được số lượt, thử bấm...', '');
      return;
    }
    if (turns <= 0) {
      SKW.blockSpin = true;
      skwSetStatus('SKHT: ' + pending.name + ' (' + progress + ') CHƯA đủ mốc nhưng toàn cục còn 0 lượt — giữ nguyên tuần, chờ lượt (không chuyển tuần).', 'warn');
      skwLogOnce('wait|' + pending.id + '|' + progress, 'SKHT: ' + pending.name + ' chưa đủ (' + progress + ') và hết lượt toàn cục — giữ nguyên tuần, chờ lượt. Không mark full, không nhảy tuần.', 'warn');
      return;
    }
    SKW.blockSpin = false;
    skwSetStatus('SKHT: ' + pending.name + ' (' + progress + ')' + doneTag + ' — còn ' + turns + ' lượt toàn cục, đang mở thẻ...', 'good');
  }

  /* ---- v1.9.45 QBV: TỰ BÌNH CHỌN (user 24/10: "ko có bình chọn cầu thủ xuất sắc nhất à") ----
     Mổ bundle Home-CkFOgbvD.js, luồng THẬT:
       1. Bấm ô chờ [data-testid="pick-slot"] (mỗi hạng mục có requiredCount ô)
       2. Site mở ReactModal .modal-players, danh sách [data-testid="player-card"]
       3. Tick đủ requiredCount thẻ KHÁC NHAU -> nút [data-testid="players-confirm"] "Xác nhận (h/s)"
       4. Modal đóng, các ô đã có người -> bấm [class*=top10-confirm-btn] / top3 / side
       5. Swal "Dùng N phiếu để bình chọn." (nút "Xác nhận bình chọn") -> POST /user/vote
     GIỚI HẠN THẬT đọc từ bundle (Zn/gw):
       - categoryType top_10 -> requiredCount = 10 phiếu
       - categoryType top_3  -> requiredCount = 3 phiếu (xếp thứ tự, thưởng điểm)
       - categoryType others -> requiredCount = 1 phiếu, TỐI ĐA 3 hạng mục (slice(0,3))
       - điều kiện bấm: mw() = đủ N ô KHÁC NHAU + có >= N phiếu; userVotes đã có -> "Bạn đã xác nhận"
     AN TOÀN: phiếu là tài nguyên KHÔNG hồi (không mua được), bình chọn KHÔNG sửa lại được.
     Vì vậy mặc định S.qbvVote = false (chỉ auto khi user bật). Chỉ bấm nút xác nhận CỦA
     CHÍNH hạng mục (class riêng), KHÔNG bao giờ bấm swal2-confirm mù (đó cũng là nút shop). */
  const QBV = { at: 0, cardAt: 0, auxAt: 0, lastSay: '', activeSlotKind: 'top10', activeSlotIdx: 0, modalOpen: false, forceTop10: false, lastCfSel: -1, triedKeys: new Set() };
  // Chuẩn hóa tên cầu thủ để so khớp chính xác với thẻ [data-testid="player-card"] trên trang QBV
  function qbvNormPlayer(s) {
    return String(s || '').toLowerCase()
      .replace(/đ/g, 'd')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }
  function qbvCardFullText(card) {
    if (!card) return '';
    let raw = textOf(card) + ' ' + (card.getAttribute('title') || '') + ' ' + (card.getAttribute('aria-label') || '');
    try {
      card.querySelectorAll('img[alt], [title]').forEach((n) => {
        raw += ' ' + (n.getAttribute('alt') || '') + ' ' + (n.getAttribute('title') || '');
      });
    } catch (e) {}
    return qbvNormPlayer(raw);
  }
  function qbvCardKey(card, idx) {
    const t = qbvCardFullText(card);
    return t ? (t + '|' + idx) : ('card_' + idx);
  }
  function qbvIsCardSelected(c) {
    if (!c) return false;
    return /player-card--selected/.test(classOf(c));
  }
  function qbvMatchCard(card, wantName) {
    const cTxt = qbvCardFullText(card);
    const wTxt = qbvNormPlayer(wantName);
    if (!cTxt || !wTxt) return false;
    if (cTxt.indexOf(wTxt) >= 0) return true;
    const parts = wTxt.split(' ').filter((p) => p.length >= 4);
    if (parts.length && parts.every((p) => cTxt.indexOf(p) >= 0)) return true;
    const last = parts[parts.length - 1];
    if (last && last.length >= 4) {
      const re = new RegExp('(^|\\s)' + last + '(\\s|$)');
      if (re.test(cTxt) || (last.length >= 5 && cTxt.indexOf(last) >= 0)) return true;
    }
    return false;
  }
  // Chọn ứng viên thông minh trong modal .modal-players theo BẢNG CHUYÊN GIA QBV 2026 (hoặc danh sách user đặt).
  // Dùng QBV.triedKeys (Set chuỗi bền vững qua React re-render) để KHÔNG BAO GIỜ bấm lặp vào 1 thẻ không ăn hoặc kẹt ở cầu thủ thứ 3.
  function qbvPickBestCard(cards, wantList, triedKeys) {
    if (!cards || !cards.length) return null;
    const canPick = (c, idx) => !qbvIsCardSelected(c) && !(triedKeys && triedKeys.has(qbvCardKey(c, idx)));
    // 1) Ưu tiên khớp theo thứ tự danh sách chuyên gia / người dùng cấu hình
    for (let i = 0; i < wantList.length; i++) {
      const w = wantList[i];
      for (let idx = 0; idx < cards.length; idx++) {
        const c = cards[idx];
        if (canPick(c, idx) && qbvMatchCard(c, w)) {
          return { card: c, key: qbvCardKey(c, idx), name: w, reason: 'bảng chuyên gia #' + (i + 1) };
        }
      }
    }
    // 2) Nếu thẻ có hiển thị tỷ lệ % bình chọn, ưu tiên thẻ có % cao nhất
    let bestPctCard = null, bestPctIdx = -1, bestPct = -1;
    for (let idx = 0; idx < cards.length; idx++) {
      const c = cards[idx];
      if (!canPick(c, idx)) continue;
      const m = /(\d+(?:[.,]\d+)?)\s*%/.exec(textOf(c));
      if (m) {
        const p = parseFloat(m[1].replace(',', '.'));
        if (p > bestPct) { bestPct = p; bestPctCard = c; bestPctIdx = idx; }
      }
    }
    if (bestPctCard) return { card: bestPctCard, key: qbvCardKey(bestPctCard, bestPctIdx), name: textOf(bestPctCard).slice(0, 28), reason: 'tỷ lệ ủng hộ ' + bestPct + '%' };
    // 3) Fallback cuối: chọn thẻ đầu tiên khả dụng chưa thử
    for (let idx = 0; idx < cards.length; idx++) {
      const c = cards[idx];
      if (canPick(c, idx)) {
        return { card: c, key: qbvCardKey(c, idx), name: textOf(c).slice(0, 28) || ('Cầu thủ #' + (idx + 1)), reason: 'danh sách đề cử' };
      }
    }
    return null;
  }
  // Tìm khung DOM của từng hạng mục dựa trực tiếp vào nút confirm riêng biệt (section2__top10-confirm-btn / top3 / side)
  function qbvFindCategoryBox(btnSel, otherBtnSel) {
    const btn = document.querySelector(btnSel);
    if (!btn) return null;
    const otherBtn = otherBtnSel ? document.querySelector(otherBtnSel) : null;
    let best = null;
    for (let p = btn.parentElement, k = 0; p && p !== document.body && k < 8; p = p.parentElement, k++) {
      if (otherBtn && p.contains(otherBtn)) break;
      if (p.querySelectorAll('[data-testid="pick-slot"]').length > 0) {
        best = p;
        break;
      }
    }
    return best;
  }
  // Xác định chính xác hạng mục và vị trí của ô slot trên trang QBV:
  // - Khối Top 10: chứa nút section2__top10-confirm-btn hoặc có >= 4 ô [data-testid="pick-slot"] (kể cả khi chia 2 hàng x 5 ô)
  // - Khối Top 3: chứa nút section2__top3-confirm-btn và có đúng 3 ô [data-testid="pick-slot"]
  // - Khối Đề cử phụ (Kopa / Yashin): có 1 ô mỗi hạng mục (section2__side-confirm-btn)
  function qbvDetectSlotInfo(slotEl) {
    const box10 = qbvFindCategoryBox('[class*="section2__top10-confirm-btn"]', '[class*="section2__top3-confirm-btn"]');
    if (box10 && box10.contains(slotEl)) {
      const all10 = Array.prototype.slice.call(box10.querySelectorAll('[data-testid="pick-slot"]'));
      const idx10 = Math.max(0, all10.indexOf(slotEl));
      return { kind: 'top10', idx: idx10, label: 'TOP 10 (#' + (idx10 + 1) + '/10)' };
    }
    const box3 = qbvFindCategoryBox('[class*="section2__top3-confirm-btn"]', '[class*="section2__top10-confirm-btn"]');
    if (box3 && box3.contains(slotEl)) {
      const all3 = Array.prototype.slice.call(box3.querySelectorAll('[data-testid="pick-slot"]'));
      const idx3 = Math.max(0, all3.indexOf(slotEl));
      return { kind: 'top3', idx: idx3 < 3 ? idx3 : 0, label: 'TOP 3 (#' + (idx3 + 1) + '/3)' };
    }
    let catBox = null;
    for (let p = slotEl.parentElement, k = 0; p && p !== document.body && k < 7; p = p.parentElement, k++) {
      const pc = classOf(p);
      const has10Btn = !!p.querySelector('[class*="section2__top10-confirm-btn"]');
      const has3Btn = !!p.querySelector('[class*="section2__top3-confirm-btn"]');
      if (has10Btn && has3Btn) break; // Dừng ngay khi chạm khung chung chứa cả Top 10 và Top 3
      if (/top10|top_10|top-10/i.test(pc) || has10Btn) {
        const all10 = Array.prototype.slice.call(p.querySelectorAll('[data-testid="pick-slot"]'));
        const idx10 = Math.max(0, all10.indexOf(slotEl));
        return { kind: 'top10', idx: idx10, label: 'TOP 10 (#' + (idx10 + 1) + '/10)' };
      }
      if (/top3|top_3|top-3/i.test(pc) || has3Btn) {
        const all3 = Array.prototype.slice.call(p.querySelectorAll('[data-testid="pick-slot"]'));
        const idx3 = Math.max(0, all3.indexOf(slotEl));
        return { kind: 'top3', idx: idx3 < 3 ? idx3 : 0, label: 'TOP 3 (#' + (idx3 + 1) + '/3)' };
      }
      const slotsInP = p.querySelectorAll('[data-testid="pick-slot"]');
      // Chỉ coi là khung Top 10 khi có từ 6..10 ô (hoặc đúng 5 ô cùng 1 hàng của Top 10 mà không chứa nút confirm phụ/top3)
      if (slotsInP.length >= 6 && slotsInP.length <= 10 && !has3Btn && !p.querySelector('[class*="side-confirm-btn"]')) {
        const idx10 = Math.max(0, Array.prototype.indexOf.call(slotsInP, slotEl));
        return { kind: 'top10', idx: idx10, label: 'TOP 10 (#' + (idx10 + 1) + '/10)' };
      }
      if (slotsInP.length === 3 && !has10Btn && !p.querySelector('[class*="side-confirm-btn"]')) {
        const idx3 = Math.max(0, Array.prototype.indexOf.call(slotsInP, slotEl));
        return { kind: 'top3', idx: idx3, label: 'TOP 3 (#' + (idx3 + 1) + '/3)' };
      }
      if (slotsInP.length >= 1) catBox = p;
    }
    const slotTxt = textOf((catBox || slotEl.parentElement || slotEl));
    if (/thủ môn|yashin|goalkeeper/i.test(slotTxt)) return { kind: 'gk', idx: 0, label: 'Thủ môn xuất sắc (Yashin)' };
    if (/cầu thủ trẻ|kopa|young/i.test(slotTxt)) return { kind: 'young', idx: 0, label: 'Cầu thủ trẻ xuất sắc (Kopa)' };
    // Lưu ý: mô tả của Top 10 có chữ "không tính thứ hạng", TUYỆT ĐỐI không dùng chữ "thứ hạng" đơn lẻ để gán thành top3!
    if (/top\s*10|10\s*cầu\s*thủ|không\s*(tính|xếp)\s*thứ\s*hạng/i.test(slotTxt)) return { kind: 'top10', idx: 0, label: 'TOP 10' };
    if (/top\s*3|3\s*cầu\s*thủ/i.test(slotTxt)) return { kind: 'top3', idx: 0, label: 'TOP 3' };
    return { kind: 'top10', idx: 0, label: 'TOP 10' };
  }
  // v1.9.46: Tự động làm các tính năng phụ trên trang QBV (Chọn gói quà Vàng/Bạc/Đồng, Nhận quà mốc tích lũy 4/12/20/28/34, Đổi phiếu dư sang điểm)
  function qbvAuxTick(now) {
    if (HOST !== 'qbv.fconline.garena.vn') return;
    if (!isAutoWorkAllowed()) return;
    if (now - (QBV.auxAt || 0) < 1200) return;
    if (document.querySelector('[class*="section1__action--busy"]')) return;
    QBV.auxAt = now;
    // 1) Tự động chọn gói quà (Vàng / Bạc / Đồng) nếu chưa đúng gói người dùng cấu hình
    if (S.qbvPool) {
      const poolMap = { gold: /gói quà vàng/i, silver: /gói quà bạc/i, bronze: /gói quà đồng/i };
      const targetRe = poolMap[S.qbvPool];
      if (targetRe) {
        const pools = document.querySelectorAll('[class*="section1__pool"], [class*="pool-item"], [class*="gift-pool"], [data-pool]');
        for (const p of pools) {
          if (!visible(p)) continue;
          const pt = textOf(p);
          if (!targetRe.test(pt)) continue;
          const isChosen = /--active|--selected|is-active/i.test(classOf(p)) || /đã chọn/i.test(pt) && p.querySelector('[class*="active"], [class*="selected"]');
          const btn = p.querySelector('button, a, [role="button"]') || p;
          if (!isChosen && visible(btn) && !isDisabled(btn) && !/^đã chọn$/i.test(textOf(btn).trim())) {
            fireClick(btn);
            qbvSay('đã chọn ' + (S.qbvPool === 'gold' ? 'Gói Quà Vàng' : S.qbvPool === 'silver' ? 'Gói Quà Bạc' : 'Gói Quà Đồng') + '.');
            return;
          }
        }
      }
    }
    // 2) Tự nhận Quà tích lũy cá nhân (mốc 4, 12, 20, 28, 34 lượt) khi đủ điều kiện
    if (S.qbvClaimAcc !== false) {
      const mileBtns = document.querySelectorAll('[class*="milestone"] button, [class*="milestone"] a, [class*="accum"] button, [class*="accum"] a, [data-action*="claim"], [class*="claim-btn"]');
      for (const b of mileBtns) {
        if (!visible(b) || isDisabled(b)) continue;
        if (b.closest('[class*="shop"]')) continue; // TUYỆT ĐỐI không đụng Shop đổi điểm
        const bt = textOf(b).trim();
        if (/^(nhận|nhận quà|claim)$/i.test(bt) && !/đã nhận|chưa đủ/i.test(bt)) {
          fireClick(b);
          qbvSay('tự nhận Quà tích lũy cá nhân (' + bt + ').');
          return;
        }
      }
      // 3) Tự bấm "Đổi phiếu dư" sang điểm KHI VÀ CHỈ KHI cả 3 hạng mục bình chọn đã xác nhận xong (tránh đổi mất phiếu khi chưa bình chọn)
      const allConfirmed = (function () {
        const cBtns = document.querySelectorAll('[class*="section2__top10-confirm-btn"], [class*="section2__top3-confirm-btn"], [class*="section2__side-confirm-btn"]');
        if (!cBtns || cBtns.length < 3) return false;
        for (const cb of cBtns) {
          if (!/đã xác nhận|đang chấm|đã hoàn phiếu/i.test(textOf(cb))) return false;
        }
        return true;
      })();
      if (allConfirmed) {
        const exBtn = Array.prototype.find.call(document.querySelectorAll('button, a, [role="button"]'), (b) =>
          visible(b) && !isDisabled(b) && /^đổi phiếu dư$/i.test(textOf(b).trim())
        );
        if (exBtn && now - (QBV.exAt || 0) > 15000) {
          QBV.exAt = now;
          fireClick(exBtn);
          qbvSay('cả 3 hạng mục đã bình chọn xong — tự bấm Đổi phiếu dư sang điểm.');
        }
      }
    }
  }
  function qbvVoteTick(now) {
    if (HOST !== 'qbv.fconline.garena.vn') return false;
    try { qbvAuxTick(now); } catch (eAux) {}
    if (!S.qbvVote && !QBV.manualRun) return false;
    // Đang bận gọi API quay số -> chờ, tránh bấm chồng.
    if (document.querySelector('[class*="section1__action--busy"]')) return true;

    // (A) Swal CHỐT PHIẾU hoặc thông báo yêu cầu chọn đủ 10 cầu thủ.
    const sw = document.querySelector('.swal2-container');
    if (sw && visible(sw)) {
      const st = String(textOf(sw) || '');
      // Nếu site báo "Chọn đủ 10 cầu thủ mới được xác nhận" -> bật cờ bắt buộc chọn đủ 10 cầu thủ và đóng thông báo ngay
      if (/10\s*cầu\s*thủ|chọn\s*đủ\s*10/i.test(st)) {
        QBV.forceTop10 = true;
        QBV.activeSlotKind = 'top10';
        const closeSw = findConfirmIn(sw);
        if (closeSw && now - QBV.at >= 400) {
          QBV.at = now;
          fireClick(closeSw);
        }
        return true;
      }
      if (!/phiếu\s+để\s+bình\s+chọn/i.test(st)) return false;
      const ok = Array.prototype.find.call(sw.querySelectorAll('.swal2-confirm'), (b) =>
        visible(b) && !isDisabled(b) && /^xác nhận bình chọn$/i.test(String(textOf(b) || '').replace(/\s+/g, ' ').trim())
      );
      if (!ok) return true;
      if (now - QBV.at >= 700) {
        QBV.at = now;
        fireClick(ok);
        qbvSay('đã bấm "Xác nhận bình chọn" (chốt phiếu theo Bảng Chuyên Gia QBV 2026).');
        if (typeof predAddLog === 'function') predAddLog('QBV: Đã xác nhận bình chọn hạng mục thành công ✓', 'good');
      }
      return true;
    }

    // (B) Modal "Danh sách cầu thủ" của site (.modal-players).
    const modal = document.querySelector('.modal-players');
    if (modal && visible(modal)) {
      if (!QBV.modalOpen) {
        QBV.modalOpen = true;
        QBV.lastCfSel = -1;
        QBV.triedKeys = new Set();
      }
      const cf = modal.querySelector('[data-testid="players-confirm"]') ||
        Array.prototype.find.call(modal.querySelectorAll('button, a, [role="button"]'), (b) => visible(b) && /xác nhận/i.test(textOf(b)));
      const allCards = Array.prototype.filter.call(
        modal.querySelectorAll('[data-testid="player-card"]'),
        (c) => visible(c)
      );
      const cards = allCards.filter((c) => !/player-card--disabled/.test(classOf(c)) && !isDisabled(c));
      const cfTxt = cf ? String(textOf(cf) || '').replace(/\s+/g, ' ') : '';
      const mCf = /(\d+)\s*\/\s*(\d+)/.exec(cfTxt);
      // Lấy text tiêu đề/mô tả của modal (không lấy text bên trong các thẻ cầu thủ)
      let modalHeaderTxt = '';
      try {
        modal.querySelectorAll('[class*="title"], [class*="header"], [class*="head"], [class*="desc"], [class*="sub"], h2, h3, p').forEach((n) => {
          if (!n.closest('[data-testid="player-card"]')) modalHeaderTxt += ' ' + textOf(n);
        });
      } catch (eMH) {}
      const mModal = !mCf ? /(\d+)\s*\/\s*(10|3|1)\b/.exec(modalHeaderTxt) : null;
      const needFromBtn = mCf ? parseInt(mCf[2], 10) : (mModal ? parseInt(mModal[2], 10) : 0);
      const selDom = allCards.filter((c) => qbvIsCardSelected(c)).length;
      const selFromBtn = mCf ? parseInt(mCf[1], 10) : -1;
      const sel = selFromBtn >= 0 ? Math.max(selFromBtn, selDom) : selDom;

      let kind = QBV.activeSlotKind || 'top10';
      if (needFromBtn === 10 || /\/\s*10\b|top\s*10|10\s*cầu\s*thủ|không\s*(tính|xếp)\s*thứ\s*hạng/i.test(cfTxt + ' ' + modalHeaderTxt)) {
        kind = 'top10';
      } else if (needFromBtn === 3 && !/top\s*10|10\s*cầu\s*thủ/i.test(modalHeaderTxt)) {
        kind = 'top3';
      } else if (needFromBtn === 1 && /thủ môn|yashin/i.test(modalHeaderTxt)) {
        kind = 'gk';
      } else if (needFromBtn === 1 && /cầu thủ trẻ|kopa/i.test(modalHeaderTxt)) {
        kind = 'young';
      } else if (QBV.forceTop10) {
        kind = 'top10';
      } else if (/thủ môn|yashin/i.test(modalHeaderTxt)) {
        kind = 'gk';
      } else if (/cầu thủ trẻ|kopa/i.test(modalHeaderTxt)) {
        kind = 'young';
      }

      if (cf) {
        let need = needFromBtn > 0 ? needFromBtn : (kind === 'top10' ? 10 : kind === 'top3' ? 3 : 1);
        // CHỐT CHẶN TUYỆT ĐỐI:
        // (1) Nếu modal là Top 10 (hoặc nút Xác nhận đang khóa khi đã chọn >= 3 thẻ) -> bắt buộc chọn đủ 10 thẻ!
        // (2) Nếu nút Xác nhận ghi rõ (h/3) hoặc (h/1) và đã mở khóa (!isDisabled(cf)) khi đủ 3 hoặc 1 thẻ -> bấm Xác nhận đúng mốc đó!
        if (kind === 'top10' && needFromBtn !== 3 && needFromBtn !== 1) {
          need = 10;
        } else if (sel >= 3 && need <= 3 && (isDisabled(cf) || QBV.lastCfSel === sel)) {
          kind = 'top10';
          QBV.activeSlotKind = 'top10';
          QBV.forceTop10 = true;
          need = 10;
        }

        let wantList = [];
        if (kind === 'top10' || need === 10) {
          wantList = qbvWantTop10();
        } else if (kind === 'top3' && need === 3) {
          const t3 = qbvWantTop3();
          wantList = [t3[sel] || t3[0], ...t3, ...QBV_EXPERT.top3Alt, ...QBV_EXPERT.top10];
        } else if (kind === 'gk') {
          wantList = qbvWantGk();
        } else if (kind === 'young') {
          wantList = qbvWantYoung();
        } else {
          wantList = qbvWantTop10();
        }

        if (sel < need || (isDisabled(cf) && sel < 10)) {
          const targetNeed = Math.max(need, isDisabled(cf) ? 10 : need);
          if (now - QBV.cardAt < 320) return true;
          let pick = qbvPickBestCard(cards, wantList, QBV.triedKeys);
          if (!pick) {
            QBV.triedKeys.clear();
            pick = qbvPickBestCard(cards, wantList, QBV.triedKeys);
          }
          if (pick && pick.card) {
            QBV.cardAt = now;
            if (pick.key) QBV.triedKeys.add(pick.key);
            fireClick(pick.card);
            const msg = 'chọn ' + pick.name + ' (' + (sel + 1) + '/' + targetNeed + ' — ' + pick.reason + ')';
            qbvSay(msg);
            if (typeof predStatus === 'function') predStatus('QBV: ' + msg, 'good');
            return true;
          }
          return true;
        }
        if (now - QBV.at >= 700) {
          QBV.at = now;
          QBV.lastCfSel = sel;
          QBV.forceTop10 = false;
          fireClick(cf);
          qbvSay('đã chọn đủ ' + (need || sel) + '/' + (need || sel) + ' cầu thủ theo Bảng Chuyên Gia — bấm Xác nhận danh sách.');
        }
        return true;
      }
      // Modal 1-lựa-chọn (khi bấm từng ô riêng lẻ của Đề cử phụ Cầu thủ trẻ / Thủ môn):
      if (now - QBV.cardAt >= 320) {
        let wantSingle = [];
        if (kind === 'top10') {
          const picked10 = [];
          try {
            const b10 = qbvFindCategoryBox('[class*="section2__top10-confirm-btn"]', '[class*="section2__top3-confirm-btn"]') || document.querySelector('.section2__items') || document;
            b10.querySelectorAll('[data-testid="pick-slot"]').forEach((s) => {
              if (!/section2__slot--empty/.test(classOf(s))) {
                const st = qbvNormPlayer(textOf(s));
                if (st) picked10.push(st);
              }
            });
          } catch (eP10) {}
          wantSingle = qbvWantTop10().filter((w) => {
            const nw = qbvNormPlayer(w);
            return !picked10.some((pt) => pt.indexOf(nw) >= 0 || nw.indexOf(pt) >= 0);
          });
          if (!wantSingle.length) wantSingle = qbvWantTop10();
        } else if (kind === 'top3') {
          const t3 = qbvWantTop3();
          const idx = QBV.activeSlotIdx || 0;
          wantSingle = [t3[idx] || t3[0], ...t3, ...QBV_EXPERT.top3Alt];
        } else if (kind === 'gk') {
          wantSingle = qbvWantGk();
        } else if (kind === 'young') {
          wantSingle = qbvWantYoung();
        } else {
          wantSingle = qbvWantTop10();
        }
        let pick = qbvPickBestCard(cards, wantSingle, QBV.triedKeys);
        if (!pick) {
          QBV.triedKeys.clear();
          pick = qbvPickBestCard(cards, wantSingle, QBV.triedKeys);
        }
        if (pick && pick.card) {
          QBV.cardAt = now;
          if (pick.key) QBV.triedKeys.add(pick.key);
          fireClick(pick.card);
          const msg = 'chọn ' + pick.name + ' cho ' + (kind === 'top10' ? ('TOP 10 (#' + ((QBV.activeSlotIdx || 0) + 1) + '/10)') : kind === 'top3' ? ('TOP ' + ((QBV.activeSlotIdx || 0) + 1)) : kind === 'gk' ? 'Thủ môn xuất sắc' : kind === 'young' ? 'Cầu thủ trẻ xuất sắc' : 'ô trống') + ' (' + pick.reason + ')';
          qbvSay(msg);
          if (typeof predAddLog === 'function') predAddLog('QBV: ' + msg, 'info');
        }
      }
      return true;
    }
    QBV.modalOpen = false;

    // (C) Ngoài modal: LUÔN ƯU TIÊN điền đủ 10 cầu thủ của TOP 10 trước tiên (Top 10 -> Top 3 -> Đề cử phụ),
    //     sau đó mới bấm Xác nhận theo đúng thứ tự (Top 10 -> Top 3 -> Đề cử phụ).
    if (now - QBV.at < 700) return false;
    const items = document.querySelector('.section2__items') || document;
    const emptySlots = Array.prototype.filter.call(
      items.querySelectorAll('[data-testid="pick-slot"]'),
      (s) => visible(s) &&
        /section2__slot--empty/.test(classOf(s)) &&
        !/section2__slot--locked/.test(classOf(s)) &&
        s.getAttribute('aria-disabled') !== 'true'
    );
    if (emptySlots.length) {
      // Sắp xếp ưu tiên tuyệt đối: tất cả ô trống của TOP 10 phải được điền đủ 10/10 trước, rồi mới tới TOP 3 và Đề cử phụ
      const rankOfKind = (k) => (k === 'top10' ? 0 : k === 'top3' ? 1 : 2);
      const decorated = emptySlots.map((s) => ({ slot: s, info: qbvDetectSlotInfo(s) }));
      decorated.sort((a, b) => rankOfKind(a.info.kind) - rankOfKind(b.info.kind) || a.info.idx - b.info.idx);
      const chosen = decorated[0];
      QBV.activeSlotKind = chosen.info.kind;
      QBV.activeSlotIdx = chosen.info.idx;
      if (chosen.info.kind === 'top10') QBV.forceTop10 = true;
      QBV.at = now;
      fireClick(chosen.slot);
      qbvSay('mở ô ' + chosen.info.label + ' để chọn đủ ứng viên...');
      return true;
    }
    // Khi tất cả ô đã điền xong: nếu đang chạy chế độ "Chỉ điền sẵn ứng viên (không tự bấm Xác nhận tốn phiếu)" thì dừng tại đây
    if (QBV.fillOnly) {
      QBV.manualRun = false;
      QBV.fillOnly = false;
      qbvSay('đã điền xong toàn bộ ứng viên (đủ 10 cầu thủ Top 10, Top 3 & Đề cử phụ)! Bạn kiểm tra và bấm Xác nhận nhé.');
      if (typeof predStatus === 'function') predStatus('Đã điền đủ 10 cầu thủ Top 10 + Top 3 + Đề cử phụ QBV 2026 ✓ (chờ bạn bấm Xác nhận)', 'good');
      return false;
    }
    // Thứ tự xác nhận hạng mục: BẮT BUỘC xác nhận Top 10 trước tiên, sau đó tới Top 3 và Đề cử phụ
    const confSels = [
      '[class*="section2__top10-confirm-btn"]',
      '[class*="section2__top3-confirm-btn"]',
      '[class*="section2__side-confirm-btn"]'
    ];
    for (const sel of confSels) {
      const btns = items.querySelectorAll(sel);
      for (let i = 0; i < btns.length; i++) {
        const b = btns[i];
        if (!visible(b) || isDisabled(b)) continue;
        const lb = String(textOf(b) || '').replace(/\s+/g, ' ').trim();
        if (!/xác nhận/i.test(lb) || /^đã xác nhận$/i.test(lb)) continue;
        const sec = b.closest('[class*="section2__"]');
        if (sec && /Thiếu\s+\d+\s+phiếu/i.test(String(textOf(sec) || ''))) continue;
        // Nếu là nút xác nhận Top 10 mà trong khung Top 10 vẫn chưa đủ 10 cầu thủ (còn ô trống), mở lại ô để chọn cho đủ 10
        if (sel.indexOf('top10') >= 0) {
          const box10 = qbvFindCategoryBox('[class*="section2__top10-confirm-btn"]', '[class*="section2__top3-confirm-btn"]');
          if (box10) {
            const slots10 = box10.querySelectorAll('[data-testid="pick-slot"]');
            const emp10 = Array.prototype.find.call(slots10, (s) => /section2__slot--empty/.test(classOf(s)));
            if (emp10) {
              QBV.activeSlotKind = 'top10';
              QBV.forceTop10 = true;
              QBV.at = now;
              fireClick(emp10);
              qbvSay('Top 10 chưa đủ 10 cầu thủ — mở lại bảng để chọn đủ 10/10...');
              return true;
            }
          }
        }
        QBV.at = now;
        fireClick(b);
        qbvSay('đủ ứng viên & đủ phiếu — bấm "' + lb + '", chờ popup xác nhận.');
        return true;
      }
    }
    if (QBV.manualRun) {
      QBV.manualRun = false;
      if (typeof predStatus === 'function') predStatus('QBV: Đã kiểm tra/điền xong các hạng mục đủ điều kiện.', 'good');
    }
    return false;
  }
  // Chỉ ghi LỊCH SỬ khi đổi loại việc (tránh 1 dòng/tick làm ngập log).
  function qbvSay(msg) {
    try {
      setStatus('QBV: ' + msg, '');
      const key = msg.replace(/\d+/g, '#');
      if (key !== QBV.lastSay) {
        QBV.lastSay = key;
        addLog('QBV: ' + msg, 'info');
      }
    } catch (eQB) {}
  }

  /* ---- v1.9.24 (CVVN): TỰ CHỌN KHUNG THÀNH (Cú Sút Chiến Thắng) ----
     2 khung "khung thành lửa trẻ" / "khung thành lửa thép", mỗi khung tích lũy lượt
     riêng với các mốc 4/20/36/52. Nguyên tắc (user chỉ định 27/09):
       - Khung đang CHỌN mà tích lũy > 52 -> TỰ chuyển sang khung còn lại.
       - CẢ HAI khung đều đủ >= 52 -> luôn chọn "khung thành lửa trẻ".
     Trạng thái trên DOM: _section1__frame_ (--dimmed_ = KHÔNG được chọn),
     "Lượt tích luỹ: N lượt", nút "CHỌN" nằm trong khung chưa được chọn. */
  const CVF = { at: 0, warned: {}, cool: 0, sumLogged: false, blockLogged: false, luotFailTicks: 0, chosenWarned: false };
  function cvfTick(now) {
    if (HOST !== 'cvvn.fconline.garena.vn') return;
    if (typeof PG !== 'undefined' && PG.blocked) return; // v1.9.41: đang có popup -> không bấm chọn khung
    if (MC.running || missionBoardScope() || swalPopup() || findPopup() || engine.reloading) {
      // v1.9.27 chẩn đoán: báo 1 lần mỗi "đợt chặn" nếu bị bảng NV/popup chặn lâu
      if (!CVF.blockLogged) {
        CVF.blockLogged = true;
        try { addLog('CVVN: tự chọn khung TẠM DỪNG (bảng NV/popup đang mở hoặc trang đang tải).', 'info'); } catch (eCB) {}
      }
      return;
    }
    CVF.blockLogged = false;
    if (now - CVF.at < 3000 || now < CVF.cool) return; // nhịp 3s + nghỉ 5s sau mỗi lần bấm CHỌN (advisor vòng 9)
    CVF.at = now;
    const frames = [];
    document.querySelectorAll('[class*="_section1__frame_"]').forEach((el) => {
      if (!visible(el)) return;
      const d = skwDeacc(textOf(el));
      const tm = /khung thanh (lua tre|lua thep)/.exec(d);
      if (!tm) return;
      const lm = /tich luy\s*:?\s*([\d.,]+)/.exec(d);
      const luot = lm ? parseInt(lm[1].replace(/[.,]/g, ''), 10) : null;
      frames.push({ name: tm[1], luot: luot, chosen: /da chon/.test(d), el: el });
    });
    if (frames.length < 2) return;
    const fTre = frames.find((f) => f.name === 'lua tre');
    const fThep = frames.find((f) => f.name === 'lua thep');
    if (!fTre || !fThep || fTre.luot == null || fThep.luot == null) {
      // v1.9.27 chẩn đoán: FAILURE phải fail liên tiếp ~10 tick (~30s) mới log — tránh
      // chốt nhầm khi trang còn đang render số lượt (advisor vòng 13)
      if (!CVF.sumLogged) {
        CVF.luotFailTicks = (CVF.luotFailTicks || 0) + 1;
        if (CVF.luotFailTicks >= 10) {
          CVF.sumLogged = true;
          try { addLog('CVVN: CHẨN ĐOÁN — thấy ' + frames.length + ' khung nhưng CHƯA ĐỌC ĐƯỢC số lượt tích luỹ sau ~30 giây (trang đổi cấu trúc?). Báo dòng này cho trợ lý.', 'warn'); } catch (eCL) {}
        }
      }
      return;
    }
    if (!CVF.sumLogged) {
      CVF.sumLogged = true;
      try { addLog('CVVN: Khung Lửa Trẻ: ' + fTre.luot + ' lượt' + (fTre.chosen ? ' (ĐANG CHỌN)' : '') + ' | Khung Lửa Thép: ' + fThep.luot + ' lượt' + (fThep.chosen ? ' (ĐANG CHỌN)' : '') + '. Quy tắc: khung đang chọn >= 52 là tự chuyển; cả 2 >= 52 chọn Lửa Trẻ.', 'info'); } catch (eCL2) {}
    }
    const chosen = frames.find((f) => f.chosen);
    if (!chosen) {
      if (!CVF.chosenWarned) {
        CVF.chosenWarned = true;
        try { addLog('CVVN: CHẨN ĐOÁN — không xác định được khung đang CHỌN (chữ "ĐÃ CHỌN" có thể đã đổi trên trang).', 'warn'); } catch (eCW) {}
      }
      return;
    } // đang trong lúc site chuyển/không rõ trạng thái -> chờ tick sau
    const fName = (f) => (f.name === 'lua tre' ? 'Khung Lửa Trẻ' : 'Khung Lửa Thép');
    let target = null;
    if (fTre.luot >= 52 && fThep.luot >= 52) {
      target = (chosen.name === 'lua tre') ? null : fTre;   // CẢ HAI đủ 52 -> Lửa Trẻ
    } else if (chosen.luot >= 52) { // v1.9.24: >= (mốc 52 hoàn thành đúng tại 52 - chờ 53 là lãng phí)
      target = (chosen.name === 'lua tre') ? fThep : fTre;  // khung đang chọn vượt 52 -> chuyển
    }
    if (!target) return;
    // nút CHỌN trong khung đích: element chữ ngắn đúng "chon" (đã CHỌN = "da chon" thì loại)
    let btn = Array.prototype.find.call(
      target.el.querySelectorAll('a, button, [role="button"], span, div'),
      (b) => visible(b) && /^chon$/.test(skwDeacc(textOf(b)))
    );
    if (btn && btn.closest) {
      const upB = btn.closest('a, button, [role="button"]'); // bấm thẻ bấm được chắc chắn hơn span/div
      if (upB) btn = upB;
    }
    if (!btn) {
      if (!CVF.warned[target.name]) {
        CVF.warned[target.name] = true;
        addLog('CVVN: cần chuyển sang ' + fName(target) + ' (' + target.luot + ' lượt) nhưng chưa thấy nút CHỌN — thử lại sau.', 'warn');
      }
      return;
    }
    fireClick(btn);
    CVF.cool = now + 5000; // nghỉ 5s chờ site re-render khung (advisor vòng 9)
    addLog('CVVN: ' + fName(chosen) + ' đã ' + chosen.luot + ' lượt (quá mốc 52) — TỰ chuyển sang ' + fName(target) + ' (' + target.luot + ' lượt).', 'info');
  }

  /* ============================================================
   * 7b) ENGINE DỰ ĐOÁN (TAB RIÊNG - chỉ có trên trang CVVN)
   *     State machine: tìm trận "dự đoán ngay" -> mở form -> điền
   *     (kết quả + bàn thắng + điểm + sao) -> Gửi -> Swal Xác nhận ->
   *     chờ "Dự đoán thành công" -> lặp lại trận tiếp theo.
   * ============================================================ */
  const PRED = {
    busy: false,      // đang chạy 1 luồng dự đoán
    step: 'idle',     // idle | opening | submitted | sent
    stepAt: 0,
    fillMiss: 0,      // số lần điền form thất bại liên tiếp
    ok: 0, err: 0,
    errRun: 0,        // lỗi liên tục (>=5 thì tự tắt)
    log: [],
    cooldown: 0,      // nghỉ đến thời điểm này (ms)
    tabsTried: -1,    // số tab giải đã quét trong chu kỳ hiện tại
    lastEnd: 0,
    effPoint: 0,      // mức điểm đang dùng cho trận hiện tại (site chặn -> tự chỉnh)
    adjust: 0,        // số lần đã chỉnh điểm cược cho trận hiện tại
    fillStage: '',    // v1.5 máy trạng thái điền form: '' | rate | goal | point | star | submit
    fillWait: 0,      // chờ đến thời điểm này mới làm bước kế (pacing chậm rãi)
    stageTries: 0,    // số lần thử của bước hiện tại
    formTries: 0,     // số vòng quét lại toàn form
    bal: null,        // điểm hiện có (DOM/API) - để TỰ CHECK điểm tối thiểu
    minBet: 1, stepBet: 1, // giới hạn cược của site (tự học từ lỗi)
    pickNote: '', goalNote: '', lastTeamA: '', lastTeamB: ''
  };

  function predSetStep(step) { PRED.step = step; PRED.stepAt = Date.now(); }
  // Quét lại form từ đầu (form vẫn mở) - dùng khi gửi lỗi/thiếu chọn/hết sao/đổi mức cược
  function predRefill(ms) {
    PRED.fillStage = 'rate'; PRED.stageTries = 0; PRED.formTries = 0;
    PRED.fillWait = Date.now() + (ms || 450);
    predSetStep('opening');
  }

  function predStatus(msg, kind) {
    const n = document.getElementById('fco-ss-pred-status');
    if (!n) return;
    n.textContent = msg;
    n.style.color = kind === 'bad' ? '#ff6b6b' : kind === 'good' ? '#7dffb0' : '#ffd75e';
  }

  function renderPredLog() {
    const box = document.getElementById('fco-ss-pred-log');
    if (!box) return;
    box.innerHTML = '';
    PRED.log.slice(0, 8).forEach((l) => {
      const li = el('li', {
        style: 'list-style:none;padding:3px 6px;margin:0 0 3px;background:#0d1f17;border-radius:6px;' +
          'font-size:10.5px;line-height:1.35;color:' + (l.kind === 'bad' ? '#ff8f8f' : l.kind === 'good' ? '#7dffb0' : l.kind === 'warn' ? '#ffd75e' : '#cfe8da') +
          ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'
      });
      li.textContent = '[' + l.t.toLocaleTimeString('vi-VN') + '] ' + l.text;
      li.title = l.text;
      box.appendChild(li);
    });
  }

  function predAddLog(text, kind) {
    PRED.log.unshift({ t: new Date(), text: String(text).slice(0, 110), kind: kind || 'info' });
    if (PRED.log.length > 40) PRED.log.pop();
    renderPredLog();
  }

  function renderPredStats() {
    const s = document.getElementById('fco-ss-pred-stats');
    if (!s) return;
    let bTxt = '...';
    try { const b = readBalance(); if (b != null) bTxt = fmtN(b); } catch (e) {}
    s.textContent = 'Điểm hiện có: ' + bTxt + '  |  Thành công: ' + PRED.ok + '  |  Lỗi: ' + PRED.err + '  |  ' + (PRED.busy ? 'đang xử lý...' : 'chờ trận mở');
  }

  function syncPredUI() {
    const btn = document.getElementById('fco-ss-pred-toggle');
    if (btn) {
      btn.textContent = S.predOn ? 'TẮT AUTO DỰ ĐOÁN' : 'BẬT AUTO DỰ ĐOÁN';
      btn.style.background = S.predOn ? 'linear-gradient(135deg,#ff5252,#c62828)' : 'linear-gradient(135deg,#ffd75e,#c8971a)';
      btn.style.color = S.predOn ? '#ffffff' : '#241a02';
    }
    const cb = (id, key) => { const n = document.getElementById(id); if (n) n.checked = !!S[key]; };
    cb('fco-ss-predStar', 'predStar');
    cb('fco-ss-predAllLeagues', 'predAllLeagues');
    const rs = document.getElementById('fco-ss-predResult'); if (rs) rs.value = S.predResult;
    const gs = document.getElementById('fco-ss-predGoal'); if (gs) gs.value = S.predGoal;
    const spSel = document.getElementById('fco-ss-predSpeed'); if (spSel) spSel.value = S.predSpeed || 'normal';
    const pi = document.getElementById('fco-ss-predPoint'); if (pi) pi.value = String(S.predPoint);
    const fci = document.getElementById('fco-ss-fcDream'); if (fci) fci.value = String(S.fcDream || ''); // v1.9.37
    const ci = document.getElementById('fco-ss-champTeam'); if (ci) ci.value = S.champTeam || '';
    renderPredStats();
  }

  function stopPred(reason, kind) {
    S.predOn = false; saveS();
    PRED.busy = false; PRED.step = 'idle';
    ICP.mode = 'idle'; ICP.step = ''; // v1.9.4: dừng cả engine IC26
    if (typeof EPLP !== 'undefined') { EPLP.mode = 'idle'; EPLP.step = ''; }
    syncPredUI();
    predStatus(reason, kind || 'bad');
    predAddLog(reason, 'bad');
  }

  function predAbort(msg) {
    PRED.err++; PRED.errRun++;
    predAddLog(msg, 'bad');
    PRED.busy = false; PRED.step = 'idle';
    PRED.cooldown = Date.now() + 4000;
    PRED.lastEnd = Date.now();
    renderPredStats();
    if (PRED.errRun >= 5) {
      stopPred('Lỗi dự đoán liên tục ' + PRED.errRun + ' lần - AUTO DỰ ĐOÁN tắt để bạn kiểm tra.', 'bad');
      return;
    }
    predStatus('Lỗi: ' + msg + ' - thử trận khác sau 4s...', 'bad');
  }

  function predCloseModal() {
    const modal = document.querySelector(PRED_SEL.modal);
    if (!modal) return;
    const c = modal.querySelector('.modal-description a.close, a[class*="close"]');
    if (c) { fireClick(c); return; }
    // Fallback: form dự đoán là ReactModal -> mặc định đóng khi bấm ESC
    try {
      document.dispatchEvent(new W.KeyboardEvent('keydown', { key: 'Escape', keyCode: 27, which: 27, bubbles: true }));
      document.dispatchEvent(new W.KeyboardEvent('keyup', { key: 'Escape', keyCode: 27, which: 27, bubbles: true }));
    } catch (e) {}
  }

  function swalPopup() {
    const s = document.querySelector('.swal2-container .swal2-popup');
    return (s && visible(s)) ? s : null;
  }

  function clickSwalOk(scope) {
    const b = findConfirmIn(scope);
    if (b) fireClick(b);
  }

  /* ---- v2.1.0: TỐC ĐỘ ĐIỀN FORM NHANH GỌN + VẪN XÁC MINH TỪNG BƯỚC ---- */
  const PRED_SPEEDS = {
    slow:   { open: 420, step: 380, retry: 320, submit: 260 },
    normal: { open: 220, step: 200, retry: 180, submit: 150 },
    fast:   { open: 100, step: 100, retry: 120, submit: 90 }
  };
  // Trạng thái "đã chọn" của ô kết quả/bàn thắng: class CSS module `_active_<hash>` / `active`
  function isActiveCls(elm) {
    const toks = classOf(elm).split(/\s+/);
    return toks.some((t) => t === 'active' || t.indexOf('active_') === 0 || t.indexOf('_active_') === 0);
  }
  function rateLinksOf(modal) { return Array.prototype.filter.call(modal.querySelectorAll(PRED_SEL.rate), visible); }
  function goalLinksOf(modal) { return Array.prototype.filter.call(modal.querySelectorAll(PRED_SEL.goal), visible); }

  // BẤM ô kết quả theo chế độ (việc xác minh "đã chọn" do máy trạng thái lo)
  function clickRate(modal) {
    const links = Array.prototype.filter.call(modal.querySelectorAll(PRED_SEL.rate), visible);
    if (!links.length) return false;
    const drawIdx = links.findIndex((a) => /hòa/i.test(textOf(a)));
    const teamA = textOf(links[0]).replace(/\s*thắng\s*$/i, '');
    const teamB = textOf(links[links.length - 1]).replace(/\s*thắng\s*$/i, '');
    let mode = S.predResult, pick = null, why = '';
    if (mode === 'expert') {
      const ep = expertPick(teamA, teamB);
      if (ep) { pick = ep; why = ' — ' + ep.src + ' — ' + ep.note; }
      else { mode = 'a'; why = ' — không có trong bảng pick, chọn đội nhà'; }
    }
    let target = null;
    if (pick) {
      if (pick.result === 'draw') target = drawIdx >= 0 ? links[drawIdx] : null;
      else if (pick.result === 'a') target = links[0];
      else target = links[links.length - 1];
    } else if (mode === 'draw') target = drawIdx >= 0 ? links[drawIdx] : null;
    else if (mode === 'a') target = links[drawIdx > 0 ? drawIdx - 1 : 0];
    else if (mode === 'b') target = links[drawIdx >= 0 && drawIdx < links.length - 1 ? drawIdx + 1 : links.length - 1];
    else target = links[Math.floor(Math.random() * links.length)];
    if (!target) target = links[0];
    fireClick(target);
    const label = pick
      ? (pick.result === 'draw' ? 'Hòa' : pick.result === 'a' ? teamA + ' thắng' : teamB + ' thắng')
      : mode;
    PRED.pickNote = label + why;
    return true;
  }

  // BẤM ô số bàn thắng theo chế độ (xác minh do máy trạng thái lo)
  function clickGoal(modal) {
    const links = Array.prototype.filter.call(modal.querySelectorAll(PRED_SEL.goal), visible);
    if (!links.length) return false;
    let mode = S.predGoal, why = '';
    if (mode === 'expert') {
      const ep = expertPick(PRED.lastTeamA, PRED.lastTeamB);
      if (ep) { mode = ep.goal; why = ' — ' + ep.src; }
      else { mode = 'under'; why = ' — mặc định an toàn (không có trong bảng pick)'; }
    }
    let target = null;
    if (mode === 'over') target = links.find((a) => /^trên/i.test(textOf(a)));
    else if (mode === 'under') target = links.find((a) => /^dưới/i.test(textOf(a)));
    if (!target) target = links[Math.floor(Math.random() * links.length)];
    if (!target) return false;
    fireClick(target);
    PRED.goalNote = mode + why;
    return true;
  }

  // Điền điểm cược vào input React (bắt buộc dùng native setter + event input)
  // Dùng PRED.effPoint - mức đã tự chỉnh theo giới hạn site (tối đa/tối thiểu/bước nhảy/số dư)
  function setPoint(modal) {
    const inp = modal.querySelector('input[type="text"], input[type="number"], input:not([type])');
    if (!inp) return false;
    const val = String(Math.max(1, Math.floor(PRED.effPoint || S.predPoint || 1)));
    try {
      const desc = Object.getOwnPropertyDescriptor(W.HTMLInputElement.prototype, 'value');
      if (desc && desc.set) desc.set.call(inp, val);
      else inp.value = val;
    } catch (e) { inp.value = val; }
    inp.dispatchEvent(new W.Event('input', { bubbles: true }));
    inp.dispatchEvent(new W.Event('change', { bubbles: true }));
    return true;
  }

  // Xác minh ô điểm đã khớp mức cần cược chưa (site có thể tự format "7.000")
  function pointIsOk(modal) {
    const inp = modal.querySelector('input[type="text"], input[type="number"], input:not([type])');
    if (!inp) return false;
    const digits = String(inp.value || '').replace(/[^\d]/g, '');
    return digits !== '' && digits === String(Math.max(1, Math.floor(PRED.effPoint || S.predPoint || 1)));
  }

  // Đưa ngôi sao hy vọng về đúng cấu hình (img src chứa "btn-radio-button-2" = đang bật)
  function ensureStar(modal) {
    const sw = modal.querySelector(PRED_SEL.star);
    if (!sw || !visible(sw)) return 'none'; // form không có switch -> bỏ qua
    const on = !!sw.querySelector('img[src*="btn-radio-button-2"]');
    if (!!S.predStar === on) return 'ok';
    fireClick(sw);
    return 'clicked';
  }

  /* ---- v1.5 MÁY TRẠNG THÁI ĐIỀN FORM: mỗi tick chỉ làm 1 việc, XÁC MINH xong mới sang bước kế ----
     rate -> goal -> point -> star -> submit. CHỈ bấm Gửi khi: ô kết quả đã active,
     ô bàn thắng đã active, điểm đã khớp, nút Gửi KHÔNG bị khóa (class disabled)
     -> hết cảnh "chưa chọn/điền thiếu thông tin mà vẫn gửi". */
  function predFillStage(modal) {
    const sp = PRED_SPEEDS[S.predSpeed] || PRED_SPEEDS.slow;
    const now = Date.now();
    if (now < PRED.fillWait) return;

    if (PRED.fillStage === 'rate') {
      const links = rateLinksOf(modal);
      if (links.some(isActiveCls)) { PRED.fillStage = 'goal'; PRED.stageTries = 0; PRED.fillWait = now + sp.step; return; }
      if (links.length && PRED.stageTries === 0) {
        PRED.lastTeamA = textOf(links[0]).replace(/\s*thắng\s*$/i, '');
        PRED.lastTeamB = textOf(links[links.length - 1]).replace(/\s*thắng\s*$/i, '');
      }
      if (!clickRate(modal)) return failFill(modal, 'không bấm được ô kết quả');
      PRED.stageTries++;
      if (PRED.stageTries > 4) return failFill(modal, 'chọn kết quả không ăn (không thấy trạng thái đã chọn)');
      PRED.fillWait = now + sp.retry;
      return;
    }

    if (PRED.fillStage === 'goal') {
      const links = goalLinksOf(modal);
      if (links.some(isActiveCls)) { PRED.fillStage = 'point'; PRED.stageTries = 0; PRED.fillWait = now + sp.step; return; }
      if (!clickGoal(modal)) return failFill(modal, 'không bấm được ô số bàn thắng');
      PRED.stageTries++;
      if (PRED.stageTries > 4) return failFill(modal, 'chọn bàn thắng không ăn');
      PRED.fillWait = now + sp.retry;
      return;
    }

    if (PRED.fillStage === 'point') {
      if (pointIsOk(modal)) { PRED.fillStage = 'star'; PRED.stageTries = 0; PRED.fillWait = now + sp.step; return; }
      if (!setPoint(modal)) return failFill(modal, 'form không có ô điểm cược');
      PRED.stageTries++;
      if (PRED.stageTries > 3) { PRED.fillStage = 'star'; PRED.stageTries = 0; PRED.fillWait = now + sp.step; return; } // để site tự báo nếu sai
      PRED.fillWait = now + sp.retry;
      return;
    }

    if (PRED.fillStage === 'star') {
      const st = ensureStar(modal);
      if (st === 'ok' || st === 'none' || PRED.stageTries >= 2) { PRED.fillStage = 'submit'; PRED.stageTries = 0; PRED.fillWait = now + sp.step; return; }
      PRED.stageTries++;
      PRED.fillWait = now + sp.retry;
      return;
    }

    if (PRED.fillStage === 'submit') {
      const sub = modal.querySelector(PRED_SEL.submit);
      if (!sub) return failFill(modal, 'không thấy nút gửi dự đoán');
      if (isDisabled(sub)) {
        // Site khóa nút Gửi = form chưa hợp lệ -> quét lại toàn bộ từ đầu (tối đa 2 vòng)
        PRED.formTries = (PRED.formTries || 0) + 1;
        if (PRED.formTries > 2) return failFill(modal, 'site báo form chưa hợp lệ dù đã điền đủ');
        PRED.fillStage = 'rate'; PRED.stageTries = 0;
        PRED.fillWait = now + sp.retry * 2;
        predStatus('Nút gửi đang bị khóa - kiểm tra lại toàn bộ form...', 'warn');
        return;
      }
      predAddLog('Trận ' + (PRED.lastTeamA || '?') + ' vs ' + (PRED.lastTeamB || '?') + ' | ' +
        (PRED.pickNote || '?') + ' | ' + (PRED.goalNote || '?') + ' | cược ' + (PRED.effPoint || S.predPoint) + ' điểm', 'info');
      fireClick(sub);
      predSetStep('submitted');
      predStatus('Đã điền ĐỦ + xác minh xong - chờ hộp xác nhận...', '');
      return;
    }
  }

  function failFill(modal, msg) {
    PRED.fillMiss++;
    if (PRED.fillMiss > 4) { predCloseModal(); predAbort('Form dự đoán lỗi: ' + msg); return; }
    PRED.fillStage = 'rate'; PRED.stageTries = 0;
    PRED.fillWait = Date.now() + 600;
    predStatus('Điền lại form (' + PRED.fillMiss + '/4): ' + msg + '...', 'warn');
  }

  function findPredictBtn() {
    const nodes = document.querySelectorAll(PRED_SEL.matchBtn);
    for (const b of nodes) if (visible(b) && !isDisabled(b)) return b;
    return null;
  }

  /* ============================================================
   * 7c) ENGINE DỰ ĐOÁN IC26 (v1.9.4) - INVITATIONAL CUP 2026
   *   ICP.mode: 'idle' | 'match' (AUTO dự đoán trận) | 'side' (vô địch/VPL/FD) | 'dream' (Bộ Tứ)
   *   AUTO (S.predOn): quét trận mở theo Day -> hết trận tự chạy 'side' -> 'dream' -> nghỉ 60s.
   *   Nút một-lần: "CHỌN DỰ ĐOÁN PHỤ" (icStartSide), "CHỌN BỘ TỨ SIÊU ĐẲNG" (icStartDream).
   *   Điền form CHẬM RÃI xác minh từng bước như CVVN: team -> goal -> point -> mvp -> star -> submit.
   * ============================================================ */
  const ICP = {
    mode: 'idle',
    step: '',        // bước hiện tại: scan | opening | filling | confirm | sent | next | pick
    stepAt: 0,
    tries: 0,
    wait: 0,         // chờ đến mốc thời gian (pacing)
    fillStage: '', fillWait: 0, stageTries: 0, formTries: 0,
    effPoint: 0, adjust: 0,
    sideIdx: 0,      // 0 = vô địch, 1 = VPL, 2 = vua FD
    autoSeq: 0,      // 0 = quét trận, 1 = đang auto side, 2 = đang auto dream
    pick: null,      // lựa chọn của trận hiện tại { idx, goal, mvp, col, note }
    curNote: '',
    mvpWant: '',     // v1.9.5: tên VĐV MVP vừa bấm (xác minh đã chọn qua chữ trên ô select)
    dreamResets: 0   // v1.9.5: số lần đã bấm "Chọn lại" trong 1 lần chọn Bộ Tứ
  };
  const IC_SIDE_KEYS = ['champ', 'vpl', 'fd'];
  const IC_SIDE_LABEL = { champ: 'Vô địch', vpl: 'VPL (Vua phá lưới)', fd: 'Vua FD' };
  const IC_SIDE_TAB_RE = { champ: /^dự đoán (?:đội|vđv) vô địch/i, vpl: /^dự đoán vpl/i, fd: /^dự đoán vua fd/i };

  function icSpeed() { return PRED_SPEEDS[S.predSpeed] || PRED_SPEEDS.normal; }
  function icSetStep(step) { ICP.step = step; ICP.stepAt = Date.now(); ICP.tries = 0; }
  function icWait(ms) { ICP.wait = Date.now() + ms; }
  function icClickSwalOk() { const s = swalPopup(); if (s) { const c = findConfirmIn(s); if (c) fireClick(c); } }

  // Xong việc một-lần / dừng chế độ hiện tại -> về idle
  function icIdle(msg, kind) {
    ICP.mode = 'idle'; ICP.step = '';
    if (msg) { predStatus(msg, kind || ''); if (kind === 'bad') predAddLog(msg, 'bad'); else if (kind !== 'warn') predAddLog(msg, kind || 'info'); }
  }
  // Lỗi one-shot (side/dream): báo + về idle, KHÔNG tắt AUTO dự đoán trận
  function icFail(msg) {
    predAddLog(msg, 'bad');
    predStatus(msg, 'bad');
    ICP.mode = 'idle'; ICP.step = '';
    PRED.cooldown = Date.now() + 15000;
  }
  // Đóng form dự đoán IC26 (ReactModal chỉ đóng qua ESC - v1.9.1 sendEsc đã dispatch đúng chỗ)
  function icCloseModal() { sendEsc(); }

  function icStartSide() {
    if (!HAS_IC) return;
    if (S.autoOn && !HAS_QBV) stopAuto('Đang chạy dự đoán phụ...', 'info');
    ICP.sideIdx = 0; ICP.mode = 'side'; icSetStep(''); ICP.stageTries = 0;
    icWait(160);
    predStatus('Đang tự chọn DỰ ĐOÁN PHỤ (vô địch + VPL + vua FD) theo bảng pick...', '');
    predAddLog('Bắt đầu chọn DỰ ĐOÁN PHỤ: vô địch ' + IC_EXPERT.side.champ + ' | VPL ' + IC_EXPERT.side.vpl + ' | vua FD ' + IC_EXPERT.side.fd, 'info');
  }
  function icStartDream() {
    if (!HAS_IC || !HAS_DREAM) return;
    if ((HOST === 'fcpro.fconline.garena.vn' || HAS_ALLSTAR) && !dreamWantList().length && ICP.dreamDiscovered) return;
    if (S.autoOn && !HAS_QBV) stopAuto('Đang chọn Bộ Tứ...', 'info');
    ICP.mode = 'dream'; icSetStep(''); ICP.stageTries = 0; ICP.dreamResets = 0;
    icWait(160);
    predStatus('Đang tự chọn BỘ TỨ SIÊU ĐẲNG (4 VĐV) theo bảng pick...', '');
    predAddLog('Bắt đầu chọn BỘ TỨ SIÊU ĐẲNG: ' + (dreamWantList().length ? dreamWantList().join(' - ') : '(chưa đặt tên - mở bảng quét tên VĐV ' + (HAS_ALLSTAR ? 'ALLSTAR' : 'FCPRO') + ')'), 'info');
  }

  // Tìm nút "Dự đoán ngay" (bỏ qua "Đã dự đoán"/"Dừng dự đoán"/"Chưa bắt đầu")
  function icFindPredictBtn() {
    const nodes = document.querySelectorAll(IC_SEL.matchBtn);
    for (const b of nodes) {
      if (!visible(b) || isDisabled(b)) continue;
      if (/^dự đoán ngay$/i.test(textOf(b))) return b;
    }
    return null;
  }

  // Chặn trước khi mở form: hết điểm -> dừng; điểm thấp hơn mức cược -> tự hạ
  function icBalanceGate() {
    const bal = readBalance();
    PRED.bal = bal;
    if (bal == null) return true;
    if (bal <= 0) {
      stopPred('Không đủ điểm để dự đoán (còn ' + fmtN(bal) + ' điểm) - AUTO DỰ ĐOÁN TỰ DỪNG.', 'bad');
      ICP.mode = 'idle'; ICP.step = '';
      return false;
    }
    if (bal < ICP.effPoint) {
      ICP.effPoint = bal;
      predAddLog('Điểm hiện có ' + fmtN(bal) + ' < mức cược -> tự hạ còn ' + fmtN(bal) + ' điểm/trận.', 'warn');
    }
    return true;
  }

  // Bắt đầu chu trình điền form (mới mở hoặc điền lại sau lỗi)
  function icRefill(ms) {
    ICP.fillStage = 'team'; ICP.stageTries = 0; ICP.formTries = 0;
    ICP.fillWait = Date.now() + (ms || 500);
    icSetStep('filling');
  }

  function icMatchTick(now) {
    const sp = icSpeed();
    const modal = document.querySelector(IC_SEL.modal);

    // Form đang mở -> điền/kiểm tra tiếp (nếu vừa bấm Gửi xong thì chờ Swal xác nhận/phản hồi tối đa 5s, không reset form ngay)
    if (modal && visible(modal)) {
      if ((ICP.step === 'confirm' || ICP.step === 'sent') && now - ICP.stepAt < 5000) return;
      if (ICP.step !== 'filling') icRefill(600);
      else icFillTick(modal, sp, now);
      return;
    }
    if (ICP.step === 'opening') {
      if (now - ICP.stepAt > 12000) { predAddLog('Không mở được form dự đoán', 'bad'); icSetStep('next'); icWait(800); }
      return;
    }
    if (ICP.step === 'confirm') {
      if (now - ICP.stepAt > 8000) { icCloseModal(); icSetStep('next'); icWait(800); }
      return;
    }
    if (ICP.step === 'sent') {
      if (now - ICP.stepAt > 9000) { icCloseModal(); predAddLog('Không có phản hồi sau khi gửi', 'bad'); icSetStep('next'); icWait(800); }
      return;
    }

    // ---- scan / next: tìm trận "Dự đoán ngay" còn mở ----
    const btn = icFindPredictBtn();
    if (btn) {
      ICP.effPoint = Math.max(1, Math.floor(Number(S.predPoint) || 1));
      ICP.adjust = 0; ICP.formTries = 0; ICP.stageTries = 0; ICP.mvpWant = '';
      if (!icBalanceGate()) return;
      fireClick(btn);
      icSetStep('opening');
      predStatus('Thấy trận mở - đang điền form dự đoán (chậm rãi, xác minh đủ mới gửi)...', '');
      return;
    }

    // Hết trận ở Day/Nhánh hiện tại -> quét Day/Nhánh khác (nếu bật "Quét hết các Day/Nhánh")
    if (S.predAllLeagues) {
      let rounds = HAS_ALLSTAR
        ? Array.prototype.slice.call(document.querySelectorAll('[class*="_predict-match__round"] > div > a'))
        : Array.prototype.filter.call(document.querySelectorAll(IC_SEL.roundTab), visible);
      if (rounds.length > 1) {
        if (ICP.step === 'next') ICP.tries = 0; // vừa xong 1 trận -> quét lại từ Day/Nhánh đầu
        if (ICP.tries < rounds.length) {
          fireClick(rounds[ICP.tries % rounds.length]);
          const used = ICP.tries + 1;
          icSetStep('scan');
          ICP.tries = used; // icSetStep reset tries -> phải gán lại để luân chuyển Day/Nhánh
          predStatus((HAS_ALLSTAR ? 'Đổi Nhánh' : 'Đổi Day') + ' để quét trận mở (' + ICP.tries + '/' + rounds.length + ')...', '');
          icWait(350); // v2.1.0 TURBO: 2000 -> 350ms
          return;
        }
      }
    }

    // ---- Hết trận: AUTO luân phiên DỰ ĐOÁN PHỤ -> BỘ TỨ SIÊU ĐẲNG -> nghỉ 60s ----
    if (S.predOn) {
      if (ICP.autoSeq === 0) { ICP.autoSeq = 1; icStartSide(); return; }
      if (ICP.autoSeq === 1) {
        ICP.autoSeq = 2;
        const skipDiscoverDone = (HOST === 'fcpro.fconline.garena.vn' || HAS_ALLSTAR) && !dreamWantList().length && ICP.dreamDiscovered;
        if (HAS_DREAM && !skipDiscoverDone) { icStartDream(); return; }
      }
      ICP.autoSeq = 0;
      predStatus('Đã quét hết các Day + dự đoán phụ + Bộ Tứ - quét lại sau 60s...', '');
      PRED.cooldown = now + 60000;
      icSetStep('scan');
      return;
    }
    predStatus('Chưa thấy trận nào "dự đoán ngay" - quét lại sau 5s...', '');
    PRED.cooldown = now + 5000;
    icSetStep('scan');
  }

  /* ---- ĐIỀN FORM DỰ ĐOÁN IC26: mỗi tick 1 việc, xác minh xong mới sang bước kế ---- */
  function icFillTick(modal, sp, now) {
    if (now < ICP.fillWait) return;
    const fail = (msg) => {
      ICP.stageTries = 0; ICP.formTries = (ICP.formTries || 0) + 1;
      if (ICP.formTries > 2) {
        icCloseModal();
        predAddLog('Form dự đoán lỗi: ' + msg, 'bad');
        icSetStep('next'); icWait(1500);
        return;
      }
      ICP.fillStage = 'team'; ICP.fillWait = now + sp.retry;
      predStatus('Điền lại form (' + ICP.formTries + '/2): ' + msg + '...', 'warn');
    };

    /* ---- BƯỚC 1: CHỌN ĐỘI THẮNG ---- */
    if (ICP.fillStage === 'team') {
      const blocks = Array.prototype.filter.call(modal.querySelectorAll(IC_SEL.teamBlocks), visible);
      if (blocks.length < 2) return fail('không thấy đủ 2 đội trong form');
      const nA = textOf(blocks[0].querySelector(IC_SEL.teamName));
      const nB = textOf(blocks[1].querySelector(IC_SEL.teamName));
      const fm = icFindMatch(nA, nB);
      let pickIdx = 0, goal = 'under', mvp = '', mvpCol = 0, why = '';
      if (S.predResult === 'b') { pickIdx = 1; why = ' — chế độ chọn đội khách'; }
      else if (S.predResult === 'random') { pickIdx = Math.random() < 0.5 ? 0 : 1; why = ' — ngẫu nhiên'; }
      else if (fm) {
        const m = fm.m;
        const res = fm.flipped ? (m.result === 'a' ? 'b' : m.result === 'b' ? 'a' : 'draw') : m.result;
        pickIdx = res === 'b' ? 1 : 0; // IC26 không có hòa (allowDraw: false)
        goal = m.goal;
        mvp = m.mvp || '';
        why = ' — bảng pick IC26 ' + IC_EXPERT.updated + ' — ' + m.note;
      } else {
        // Không có trong bảng pick -> tin tỷ lệ ủng hộ hiển thị ngay trong form
        const pct = (bl) => { const m2 = /(\d+)\s*%/.exec(textOf(bl)); return m2 ? parseInt(m2[1], 10) : -1; };
        const p0 = pct(blocks[0]), p1 = pct(blocks[1]);
        pickIdx = p1 > p0 ? 1 : 0;
        // v1.9.47 ALLSTAR: cặp cân (chênh <= 20%) dễ kéo dài -> Trên; chênh lớn -> Dưới
        if (HAS_ALLSTAR && p0 >= 0 && p1 >= 0) goal = Math.abs(p0 - p1) <= 20 ? 'over' : 'under';
        why = ' — chọn theo tỷ lệ ủng hộ cao hơn (' + (p0 >= 0 ? p0 + '% vs ' + p1 + '%' : 'mặc định') + ')';
      }
      const gOv = S.predGoal === 'over' ? 'over' : S.predGoal === 'under' ? 'under' : S.predGoal === 'random' ? (Math.random() < 0.5 ? 'over' : 'under') : null;
      if (gOv) goal = gOv;
      mvpCol = pickIdx; // MVP mặc định lấy từ cột đội được pick
      ICP.pick = { idx: pickIdx, goal: goal, mvp: mvp, col: mvpCol, note: why };
      const goalLineTxt = HAS_ALLSTAR ? '10.5' : '14.5';
      ICP.curNote = (pickIdx === 0 ? nA : nB) + ' thắng | ' + (goal === 'over' ? 'TRÊN' : 'DƯỚI') + ' ' + goalLineTxt + (mvp ? ' | MVP ' + mvp : '');
      const img = blocks[pickIdx].querySelector(IC_SEL.teamImg);
      if (img && isActiveCls(img)) { ICP.fillStage = 'goal'; ICP.stageTries = 0; ICP.fillWait = now + sp.step; return; }
      const clickEl = blocks[pickIdx].querySelector(IC_SEL.teamClick) || blocks[pickIdx];
      fireClick(clickEl);
      ICP.stageTries++;
      if (ICP.stageTries > 4) return fail('chọn đội thắng không ăn');
      ICP.fillWait = now + sp.retry;
      return;
    }

    /* ---- BƯỚC 2: SỐ BÀN THẮNG (Dưới/Trên 14.5) ---- */
    if (ICP.fillStage === 'goal') {
      const links = Array.prototype.filter.call(modal.querySelectorAll('a.btn'), (a) => visible(a) && /^(dưới|trên)/i.test(textOf(a)));
      if (!links.length) return fail('không thấy ô số bàn thắng');
      const wantRe = ICP.pick.goal === 'over' ? /^trên/i : /^dưới/i;
      const done = links.find((a) => isActiveCls(a));
      if (done && wantRe.test(textOf(done))) { ICP.fillStage = 'point'; ICP.stageTries = 0; ICP.fillWait = now + sp.step; return; }
      const target = links.find((a) => wantRe.test(textOf(a)));
      if (!target) return fail('không tìm thấy ô ' + (ICP.pick.goal === 'over' ? 'TRÊN' : 'DƯỚI'));
      fireClick(target);
      ICP.stageTries++;
      if (ICP.stageTries > 4) return fail('chọn bàn thắng không ăn');
      ICP.fillWait = now + sp.retry;
      return;
    }

    /* ---- BƯỚC 3: ĐIỂM CƯỢC ---- */
    if (ICP.fillStage === 'point') {
      const inp = modal.querySelector(IC_SEL.pointInput) || modal.querySelector('input[type="text"]');
      if (!inp) return fail('form không có ô điểm cược');
      const digits = String(inp.value || '').replace(/[^\d]/g, '');
      if (digits === String(Math.max(1, Math.floor(ICP.effPoint || S.predPoint || 1)))) { ICP.fillStage = 'mvp'; ICP.stageTries = 0; ICP.fillWait = now + sp.step; return; }
      const val = String(Math.max(1, Math.floor(ICP.effPoint || S.predPoint || 1)));
      try {
        const desc = Object.getOwnPropertyDescriptor(W.HTMLInputElement.prototype, 'value');
        if (desc && desc.set) desc.set.call(inp, val);
        else inp.value = val;
      } catch (e) { inp.value = val; }
      inp.dispatchEvent(new W.Event('input', { bubbles: true }));
      inp.dispatchEvent(new W.Event('change', { bubbles: true }));
      ICP.stageTries++;
      if (ICP.stageTries > 3) { ICP.fillStage = 'mvp'; ICP.stageTries = 0; ICP.fillWait = now + sp.step; return; }
      ICP.fillWait = now + sp.retry;
      return;
    }

    /* ---- BƯỚC 4: MVP TRẬN ĐẤU (bắt buộc chọn mới gửi được) ----
       v1.9.5 FIX "tool ko tự chọn MVP từng trận": mổ CSS thật của IC26 phát hiện
       danh sách MVP CHỈ hiện khi rê chuột (CSS thuần:
       .selection__list{opacity:0;visibility:hidden} -> chỉ
       .selection:hover .selection__list{visibility:visible}), KHÔNG có handler
       click để mở -> bản cũ chờ option "visible" mãi nên KHÔNG BAO GIỜ bấm được,
       form thiếu MVP -> nút Xác nhận khóa vĩnh viễn -> dự đoán không gửi đi.
       Fix: BẤM THẲNG option (kể cả option đang ẨN) bằng click programmatic -
       event vẫn nổi lên #root nên React vẫn nhận onClick bình thường.
       Xác minh "đã chọn" bằng 2 tín hiệu KHÔNG cần visibility:
       (1) option mang class "active" (site gắn cho option đang chọn),
       (2) ô select hiện tên VĐV vừa bấm (hết placeholder "Chọn MVP trận đấu").
       Nếu site nhớ lựa chọn cũ khác pick -> chủ động bấm lại đúng VĐV của bảng pick. */
    if (ICP.fillStage === 'mvp') {
      const box = modal.querySelector(IC_SEL.mvpBox);
      if (!box) {
        // v1.9.47 ALLSTAR / v2.2.5 FCPRO (FC Pro All-Star 2026): form dự đoán trận chỉ gồm VĐV thắng + Trên/Dưới + Điểm + NSHV (KHÔNG có ô MVP)
        if (HAS_ALLSTAR || HOST === 'fcpro.fconline.garena.vn' || !modal.querySelector('[class*="mvp"]')) {
          ICP.fillStage = 'star'; ICP.stageTries = 0; ICP.fillWait = now + sp.step; return;
        }
        return fail('không thấy khu chọn MVP');
      }
      let all = Array.prototype.slice.call(modal.querySelectorAll(IC_SEL.mvpLink)); // LẤY CẢ OPTION ĐANG ẨN
      // v1.9.10 fallback: site đổi class cột MVP -> còn bắt được option qua khối .selection--mvp
      // (span mở danh sách KHÔNG phải option nên selector chỉ lấy a trong .selection__list)
      if (!all.length) all = Array.prototype.slice.call(modal.querySelectorAll('.selection--mvp .selection__list a'));
      if (!all.length) return fail('danh sách MVP trống');
      const chosen = all.find((a) => isActiveCls(a));
      const spanTxt = normName(textOf(box.querySelector('span') || box));
      const want = normName(ICP.pick.mvp || '');
      const wantEl = want ? all.find((a) => icEqP(normName(textOf(a)), want)) : null;
      const okByCls = !!chosen && (!wantEl || chosen === wantEl);
      const okByLabel = !chosen && !!ICP.mvpWant && !!spanTxt && spanTxt.indexOf(ICP.mvpWant) >= 0;
      if (okByCls || okByLabel) { ICP.fillStage = 'star'; ICP.stageTries = 0; ICP.fillWait = now + sp.step; return; }
      let target = wantEl;
      if (!target && chosen) { ICP.fillStage = 'star'; ICP.stageTries = 0; ICP.fillWait = now + sp.step; return; } // site chọn sẵn (không có pick khớp) -> dùng luôn
      if (!target) {
        // Không có pick khớp -> chọn VĐV đầu tiên của cột đội được pick
        const cols = modal.querySelectorAll('[class*="predict-area__mvp-col"]');
        const col = cols[ICP.pick.col] || cols[0];
        target = col ? Array.prototype.find.call(col.querySelectorAll('a'), (a) => all.indexOf(a) >= 0) : null;
      }
      if (!target) target = all[0];
      ICP.mvpWant = normName(textOf(target));
      fireClick(target);
      ICP.stageTries++;
      if (ICP.stageTries > 6) return fail('chọn MVP không ăn');
      ICP.fillWait = now + sp.retry;
      return;
    }

    /* ---- BƯỚC 5: NGÔI SAO HY VỌNG (IC26: CHỈ 1 lần/vòng - mặc định KHÔNG dùng) ---- */
    if (ICP.fillStage === 'star') {
      const st = modal.querySelector(IC_SEL.star);
      if (!st || !visible(st)) { ICP.fillStage = 'submit'; ICP.stageTries = 0; ICP.fillWait = now + sp.step; return; }
      const on = /checked/i.test((st.querySelector('img') || {}).src || '');
      const wantOn = !!S.predStar;
      if (on === wantOn) { ICP.fillStage = 'submit'; ICP.stageTries = 0; ICP.fillWait = now + sp.step; return; }
      fireClick(st);
      ICP.stageTries++;
      if (ICP.stageTries >= 2) { ICP.fillStage = 'submit'; ICP.stageTries = 0; ICP.fillWait = now + sp.step; return; }
      ICP.fillWait = now + sp.retry;
      return;
    }

    /* ---- BƯỚC 6: GỬI (a.btn "Xác nhận", khóa khi form thiếu -> điền lại) ---- */
    if (ICP.fillStage === 'submit') {
      const subs = Array.prototype.filter.call(modal.querySelectorAll('a.btn'), (a) => visible(a) && /^xác nhận$/i.test(textOf(a)));
      const sub = subs[subs.length - 1];
      if (!sub) return fail('không thấy nút Xác nhận');
      if (isDisabled(sub) || /btn--disabled/.test(classOf(sub))) {
        ICP.formTries = (ICP.formTries || 0) + 1;
        if (ICP.formTries > 2) { icCloseModal(); predAddLog('Site báo form chưa hợp lệ dù đã điền đủ', 'bad'); icSetStep('next'); icWait(1500); return; }
        ICP.fillStage = 'team'; ICP.stageTries = 0;
        ICP.fillWait = now + sp.retry * 2;
        predStatus('Nút gửi đang bị khóa - kiểm tra lại toàn bộ form...', 'warn');
        return;
      }
      predAddLog('Trận ' + (ICP.curNote || '?') + ' | cược ' + ICP.effPoint + ' điểm', 'info');
      fireClick(sub);
      icSetStep('confirm');
      predStatus('Đã điền ĐỦ + xác minh xong - chờ hộp xác nhận...', '');
      return;
    }
  }

  /* ---- DỰ ĐOÁN PHỤ: đội vô địch / VPL / vua FD (mỗi category chọn 1 ứng viên) ---- */
  function icSideTick(now) {
    const sp = icSpeed();
    if (ICP.step === 'sent') {
      if (now - ICP.stepAt > 9000) { icSetStep('pick'); ICP.stageTries = 0; icWait(600); }
      return;
    }
    const isTwoSideEvent = HAS_ALLSTAR || HOST === 'fcpro.fconline.garena.vn';
    const sideKeys = isTwoSideEvent ? ['champ', 'vpl'] : IC_SIDE_KEYS;
    const key = sideKeys[ICP.sideIdx];
    if (!key) {
      if (ICP.autoSeq === 1) { ICP.autoSeq = 2; if (!HAS_DREAM) { ICP.mode = 'match'; icSetStep('scan'); icWait(160); return; } ICP.mode = 'dream'; icSetStep(''); icWait(220); return; }
      icIdle(isTwoSideEvent ? 'Xong DỰ ĐOÁN PHỤ (VĐV vô địch + VPL) ✓' : 'Xong DỰ ĐOÁN PHỤ (vô địch + VPL + vua FD) ✓', 'good');
      return;
    }
    // Đảm bảo đang đứng đúng tab dự đoán phụ
    const tabs = Array.prototype.filter.call(document.querySelectorAll(IC_SEL.sideTabs), visible);
    const tab = tabs.find((a) => IC_SIDE_TAB_RE[key].test(textOf(a)));
    if (!tab) {
      ICP.stageTries = (ICP.stageTries || 0) + 1;
      if (ICP.stageTries > 2) { ICP.stageTries = 0; ICP.sideIdx++; }
      else icWait(220); // v2.1.0 TURBO: 8x600ms -> 2x220ms
      return;
    }
    if (!isActiveCls(tab)) {
      if (/đã kết thúc/i.test(textOf(tab)) || tab.getAttribute('aria-disabled') === 'true') { ICP.sideIdx++; return; }
      fireClick(tab);
      icSetStep('pick'); ICP.stageTries = 0;
      icWait(sp.open);
      return;
    }
    // Đang ở tab đúng
    const pickBtn = Array.prototype.find.call(document.querySelectorAll(IC_SEL.sideBtn), (a) => visible(a) && /^dự đoán$/i.test(textOf(a)));
    const doneBtn = Array.prototype.find.call(document.querySelectorAll(IC_SEL.sideBtn), (a) => visible(a) && /đã dự đoán/i.test(textOf(a)));
    if (doneBtn && !pickBtn) {
      predAddLog(IC_SIDE_LABEL[key] + ': đã dự đoán trước đó - bỏ qua.', 'info');
      ICP.sideIdx++;
      icWait(220);
      return;
    }
    if (!ICP.step) icSetStep('pick');
    if (ICP.step === 'pick') {
      const items = Array.prototype.filter.call(document.querySelectorAll(IC_SEL.sideList), visible);
      if (!items.length) {
        ICP.stageTries++;
        if (ICP.stageTries > 6) icFail('Không thấy danh sách ứng viên cho ' + IC_SIDE_LABEL[key]);
        else icWait(260);
        return;
      }
      const want = normName(IC_EXPERT.side[key]);
      const target = items.find((a) => icEqP(icCandText(textOf(a)), want));
      if (!target) {
        predAddLog(IC_SIDE_LABEL[key] + ': không có "' + IC_EXPERT.side[key] + '" trong bảng của trang này - bỏ qua.', 'warn');
        ICP.sideIdx++;
        icWait(220);
        return;
      }
      const sel = target.querySelector('.select');
      if (sel && isActiveCls(sel)) { icSetStep('confirm'); ICP.stageTries = 0; return; }
      fireClick(target);
      ICP.stageTries++;
      if (ICP.stageTries > 5) { icFail('Chọn "' + IC_EXPERT.side[key] + '" không ăn'); return; }
      icWait(sp.retry);
      return;
    }
    if (ICP.step === 'confirm') {
      if (!pickBtn) {
        ICP.stageTries++;
        if (ICP.stageTries > 6) icFail('Không thấy nút Dự đoán cho ' + IC_SIDE_LABEL[key]);
        else icWait(220);
        return;
      }
      fireClick(pickBtn);
      icSetStep('sent');
      icWait(240);
      return;
    }
  }

  /* ---- BỘ TỨ SIÊU ĐẲNG: mở bảng "Chọn cầu thủ", tích ĐỦ 4 VĐV, Xác nhận ---- */
  function icDreamTick(now) {
    const sp = icSpeed();
    if (ICP.step === 'sent') {
      if (now - ICP.stepAt > 9000) {
        if (ICP.autoSeq === 2) { ICP.autoSeq = 3; ICP.mode = 'match'; icSetStep('scan'); return; }
        icIdle('Xong BỘ TỨ SIÊU ĐẲNG ✓', 'good');
      }
      return;
    }
    const btn = Array.prototype.find.call(document.querySelectorAll(IC_SEL.dreamBtn), visible);
    if (!btn) {
      const cards = Array.prototype.filter.call(document.querySelectorAll('[class*="dreamTeam__detail__card"]'), (c) => visible(c) && textOf(c).length > 0);
      if (ICP.autoSeq === 2) {
        ICP.autoSeq = 0;
        if (S.predOn) PRED.cooldown = Date.now() + 60000;
        icIdle('BỘ TỨ SIÊU ĐẲNG: đã chọn từ trước - bỏ qua.', 'info');
        return;
      }
      icIdle(cards.length ? 'BỘ TỨ SIÊU ĐẲNG: đã chọn từ trước (tool không đụng lại).' : 'Không thấy nút "Chọn cầu thủ" (tuần đã chốt hoặc chưa mở).', 'warn');
      return;
    }
    if (/đã kết thúc/i.test(textOf(btn)) || isDisabled(btn)) {
      if (S.predOn) { ICP.autoSeq = 0; PRED.cooldown = Date.now() + 60000; }
      icIdle('Tuần này đã hết thời gian chọn Bộ Tứ.', 'warn');
      return;
    }
    if (ICP.step !== 'pick') {
      fireClick(btn);
      icSetStep('pick'); ICP.stageTries = 0;
      icWait(sp.open);
      return;
    }
    const modal = document.querySelector(IC_SEL.dreamModal);
    if (!modal || !visible(modal)) {
      ICP.stageTries++;
      if (ICP.stageTries > 6) icFail('Không mở được bảng "Chọn cầu thủ"');
      else icWait(240);
      return;
    }
    let rows = Array.prototype.filter.call(modal.querySelectorAll(IC_SEL.dreamRow), visible);
    if (!rows.length) rows = Array.prototype.filter.call(modal.querySelectorAll('tbody tr'), visible);
    if (!rows.length) {
      ICP.stageTries++;
      if (ICP.stageTries > 6) icFail('Bảng chọn cầu thủ trống');
      else icWait(240);
      return;
    }
    // v1.9.37 FCPRO / v1.9.47 ALLSTAR discovery: chưa đặt tên VĐV -> KHÔNG tích mù: ghi tên các VĐV trong bảng
    // vào log LỊCH SỬ (copy 4 tên vào Cài đặt -> ô Bộ Tứ), đóng bảng, idle + bật cooldown nếu đang auto.
    const wantList37 = dreamWantList();
    if (!wantList37.length) {
      const siteTag = HAS_ALLSTAR ? 'ALLSTAR' : 'FCPRO';
      const names37 = rows.slice(0, 16).map((r) => textOf(r).slice(0, 60));
      predAddLog(siteTag + ': quét tên VĐV trong bảng chọn (copy 4 tên muốn chọn vào Cài đặt -> ô Bộ Tứ ' + siteTag + '):', 'warn');
      names37.forEach((nm, ix) => predAddLog('VĐV[' + (ix + 1) + ']: ' + nm, 'info'));
      ICP.dreamDiscovered = true;
      icCloseModal();
      if (S.predOn) {
        ICP.autoSeq = 0;
        PRED.cooldown = Date.now() + 60000;
      }
      icIdle(siteTag + ': chưa đặt 4 tên VĐV Bộ Tứ - xem LỊCH SỬ lấy tên, nhập vào Cài đặt rồi bấm CHỌN BỘ TỨ lại.', 'warn');
      return;
    }
    // Mỗi tick tích ĐÚNG 1 ô (pacing chậm rãi) - đủ 4 rồi mới Xác nhận
    let clicked = false;
    for (const w of wantList37) {
      const nW = normName(w);
      const row = rows.find((r) => icEqP(normName(textOf(r)), nW));
      if (!row) { icFail('Không tìm thấy VĐV "' + w + '" trong bảng chọn'); return; }
      const cb = row.querySelector(IC_SEL.dreamCheck);
      if (!cb) continue;
      if (!cb.checked) {
        if (cb.disabled) {
          // v1.9.5: còn 4 lựa chọn CŨ (site khóa checkbox) -> TỰ BẤM "Chọn lại"
          // (modal-choose-players__btn--secondary, handler xóa hết lựa chọn) rồi tích lại từ đầu
          ICP.dreamResets = (ICP.dreamResets || 0) + 1;
          if (ICP.dreamResets > 3) { icFail('Không tích thêm được VĐV (đã đủ 4 lựa chọn cũ)'); return; }
          const reset = modal.querySelector('.modal-choose-players__btn--secondary');
          if (reset) { fireClick(reset); icWait(sp.retry + 300); return; }
          icFail('Không tích thêm được VĐV (không thấy nút "Chọn lại")'); return;
        }
        fireClick(cb);
        clicked = true;
        break;
      }
    }
    if (clicked) {
      ICP.stageTries++;
      if (ICP.stageTries > 24) { icFail('Tích ô chọn VĐV không ăn'); return; }
      icWait(sp.retry + 200);
      return;
    }
    const ok = modal.querySelector(IC_SEL.dreamOk);
    if (!ok) { icFail('Không thấy nút Xác nhận bảng chọn VĐV'); return; }
    fireClick(ok);
    icSetStep('sent');
    icWait(500);
  }

  /* ---- VÒNG LẶP CHÍNH IC26 (gọi từ predTick, 300ms/lần) ---- */
  function icPredTick() {
    const now = Date.now();
    if (typeof PG !== 'undefined' && PG.blocked && !document.querySelector(IC_SEL.modal) && !document.querySelector(IC_SEL.dreamModal) && !swalPopup()) return;
    if (ICP.mode === 'idle') {
      if (!S.predOn) return;
      if (now < PRED.cooldown) return;
      if (swalPopup()) { icClickSwalOk(); return; } // dọn popup sót trước khi bắt đầu
      ICP.autoSeq = 0;
      ICP.mode = 'match';
      icSetStep('scan');
      return;
    }
    if (now < ICP.wait) return;

    /* ---- POPUP Swal trung tâm: xác nhận / lỗi điểm / thành công ---- */
    const swal = swalPopup();
    if (swal) {
      const t = textOf(swal);
      if (/(dự đoán thành công|chọn vdv thành công)/i.test(t)) {
        icClickSwalOk();
        if (ICP.mode === 'match') {
          PRED.ok++; PRED.errRun = 0; renderPredStats();
          predAddLog('Dự đoán thành công ✓ ' + (ICP.curNote || ''), 'good');
          predStatus('Dự đoán thành công #' + PRED.ok + ' - tìm trận tiếp theo...', 'good');
          icCloseModal();
          icSetStep('next'); icWait(350);
        } else {
          predAddLog((ICP.mode === 'side' ? 'DỰ ĐOÁN PHỤ: ' : 'BỘ TỨ SIÊU ĐẲNG: ') + 'thành công ✓', 'good');
          predStatus('Đã chọn thành công ✓', 'good');
          if (ICP.mode === 'side') { ICP.sideIdx++; ICP.mode = 'side'; icSetStep(''); icWait(260); }
          else if (ICP.autoSeq === 2) { ICP.autoSeq = 3; ICP.mode = 'match'; icSetStep('scan'); }
          else { ICP.mode = 'idle'; ICP.step = ''; }
        }
        return;
      }
      if (/chắc chắn với (dự đoán|lựa chọn)/i.test(t)) {
        const cf = findConfirmIn(swal);
        if (cf) { fireClick(cf); icSetStep('sent'); icWait(220); }
        return;
      }
      const mMin = /tối thiểu là\s*([\d.,]+)/i.exec(t);
      const mMax = /tối đa là\s*([\d.,]+)/i.exec(t);
      const mStep = /chia hết cho\s*([\d.,]+)/i.exec(t);
      if (ICP.mode === 'match' && (mMin || mMax || mStep || /vượt quá số điểm hiện có/i.test(t))) {
        icClickSwalOk();
        ICP.adjust++;
        const prevPt = ICP.effPoint || S.predPoint || 1;
        const parsedMax = mMax ? parseInt(mMax[1].replace(/[.,]/g, ''), 10) : NaN;
        if ((mMax && parsedMax === 0) || ICP.adjust > 6) {
          icCloseModal();
          predAddLog('Không khớp được mức cược với giới hạn của site', 'bad');
          icSetStep('next');
          icWait(500);
          return;
        }
        if (mMin) ICP.effPoint = Math.max(1, parseInt(mMin[1].replace(/[.,]/g, ''), 10) || 1);
        if (mMax && !isNaN(parsedMax) && parsedMax > 0) ICP.effPoint = Math.min(ICP.effPoint || S.predPoint, parsedMax);
        if (mStep) {
          const stp = parseInt(mStep[1].replace(/[.,]/g, ''), 10) || 1;
          ICP.effPoint = Math.max(stp, Math.floor((ICP.effPoint || S.predPoint) / stp) * stp);
        }
        if (!mMin && !mMax && !mStep) {
          const half = Math.floor((ICP.effPoint || S.predPoint) / 2);
          if (half < 1) { icCloseModal(); predAddLog('Điểm của bạn không đủ để dự đoán', 'bad'); icSetStep('next'); icWait(500); return; }
          ICP.effPoint = Math.max(1, half);
        }
        if (ICP.effPoint === prevPt) {
          icCloseModal();
          predAddLog('Mức cược ' + prevPt + ' không hợp lệ với giới hạn site -> bỏ qua trận.', 'warn');
          icSetStep('next');
          icWait(350);
          return;
        }
        predAddLog('Site giới hạn cược -> tự chỉnh còn ' + ICP.effPoint + ' điểm rồi gửi lại...', 'warn');
        icRefill(240);
        return;
      }
      if (/ngôi sao hi vọng cho vòng này/i.test(t)) {
        icClickSwalOk();
        S.predStar = false; saveS(); syncPredUI();
        predAddLog('NSHV vòng này đã dùng rồi - tự tắt sao, điền lại không sao.', 'warn');
        icRefill(240);
        return;
      }
      if (/phải chọn đủ 4/i.test(t)) {
        icClickSwalOk();
        ICP.formTries = (ICP.formTries || 0) + 1;
        if (ICP.formTries > 2) { icCloseModal(); icFail('Chọn đủ 4 VĐV không thành công'); return; }
        ICP.mode = 'dream'; icSetStep('pick'); ICP.stageTries = 0; icWait(240);
        return;
      }
      if (PRED_SKIP_RE.test(t) || /đã kết thúc|chưa bắt đầu|sẽ được mở vào|chưa mở/i.test(t)) {
        icClickSwalOk();
        icCloseModal();
        if (ICP.mode === 'match') {
          predStatus('Bỏ qua: ' + t.slice(0, 50), 'warn');
          icSetStep('next');
          icWait(300);
        } else if (ICP.mode === 'side') {
          predAddLog('DỰ ĐOÁN PHỤ: ' + t.slice(0, 60) + ' -> chuyển mục tiếp.', 'warn');
          ICP.sideIdx++;
          ICP.stageTries = 0;
          icSetStep('');
          icWait(220);
        } else {
          if (ICP.autoSeq === 2 && S.predOn) {
            ICP.autoSeq = 0;
            PRED.cooldown = Date.now() + 60000;
          }
          icIdle('Bỏ qua: ' + t.slice(0, 60), 'warn');
        }
        return;
      }
      if (/vui lòng (chọn|nhập)/i.test(t)) {
        icClickSwalOk();
        if (ICP.mode === 'match') { icRefill(240); return; }
        ICP.step = 'pick'; ICP.stageTries = 0; icSetStep('pick'); icWait(240);
        return;
      }
      if (PRED_STOP_RE.test(t) || /chưa đăng nhập/i.test(t)) {
        icClickSwalOk();
        if (ICP.mode === 'match') stopPred('Dừng dự đoán: ' + t.slice(0, 60), 'bad');
        else icFail('Dừng: ' + t.slice(0, 60));
        ICP.mode = 'idle'; ICP.step = '';
        return;
      }
      // Popup khác -> OK + bỏ qua việc hiện tại
      icClickSwalOk();
      if (ICP.mode === 'match') {
        predAddLog('Lỗi dự đoán: ' + t.slice(0, 70), 'bad');
        icCloseModal();
        icSetStep('next'); icWait(600);
      } else icFail('Lỗi: ' + t.slice(0, 70));
      return;
    }

    /* ---- THEO MODE ---- */
    if (ICP.mode === 'match') icMatchTick(now);
    else if (ICP.mode === 'side') icSideTick(now);
    else if (ICP.mode === 'dream') icDreamTick(now);
  }

  /* ============================================================
   * 7d) ENGINE DỰ ĐOÁN RIÊNG CHO EPL 26/27 (LOVE EPL - ĐỒNG HÀNH PREMIER LEAGUE)
   *     Hỗ trợ đầy đủ cấu trúc thực tế của epl.fconline.garena.vn:
   *     1. DỰ ĐOÁN TRẬN (Vòng 7 / Vòng 8 / Vòng 9...):
   *        - Nút "Dự đoán ngay" (bỏ qua "Dừng dự đoán" / "Đã dự đoán")
   *        - Chọn Thắng / Hòa / Thua theo Bảng Chuyên Gia EPL 26/27 + tỷ lệ % cộng đồng trên trang
   *        - Tự chọn cầu thủ Man of the Match (MOTM, đúng nhận +4.000 điểm)
   *        - Tự điền điểm cược chuẩn 1.000 điểm (hoặc theo ô cài đặt / giới hạn site)
   *     2. DỰ ĐOÁN VÒNG (BIG 6 - chọn đủ 6 đội theo thứ tự nhận +7.000đ, & TEAM OF THE WEEK)
   *     3. DỰ ĐOÁN THÁNG (PLAYER OF THE MONTH - POTM)
   *     4. DỰ ĐOÁN THEO GIAI ĐOẠN (TOP SCORER / POTS / ĐỘI VÔ ĐỊCH)
   * ============================================================ */
  const EPLP = {
    mode: 'idle',      // idle | match | sub
    subTarget: '',     // 'big6' | 'totw' | 'potm' | 'scorer' | 'pots' | 'champ'
    autoSeq: 0,        // 0: match, 1: big6, 2: totw, 3: potm, 4: scorer, 5: pots
    step: '',          // scan | opening | filling | confirm | sent | next | sub_work
    stepAt: 0,
    wait: 0,
    fillStage: '',     // rate | score_goal | motm | point | star | verify_all | submit
    fillWait: 0,
    stageTries: 0,
    formTries: 0,
    effPoint: 1000,
    adjust: 0,
    roundsTried: 0,
    curMatchNote: '',
    curMotmList: [],
    pickCol: 0,
    mvpWant: '',
    subPickedKeys: new Set(),
    subTries: 0,
    lastClickedBtn: null,
    lastMatchKey: '',
    skippedMatches: new Set(),
    needCloseModal: false,
    subFillOnly: false
  };
  function eplWait(ms) { EPLP.wait = Date.now() + ms; }
  function eplSetStep(st) { EPLP.step = st; EPLP.stepAt = Date.now(); }

  // Tạo khóa nhận diện duy nhất cho từng trận đấu trên trang EPL (để khi gặp [time_is_up] sẽ nhớ và bỏ qua ngay)
  function eplMatchKeyOfBtn(b, idxHint) {
    if (!b) return '';
    const rowEl = b.closest('[class*="match"], tr, li') || b.parentElement;
    const rt = rowEl ? skwDeacc(textOf(rowEl)).replace(/\s+/g, ' ').trim() : '';
    if (rt && rt.length >= 6) return rt.slice(0, 90);
    return 'btn_' + (idxHint != null ? idxHint : 0);
  }

  // Đánh dấu trận hiện tại đã hết hạn dự đoán ([time_is_up] / đã kết thúc) để KHÔNG BAO GIỜ bấm lặp lại
  function eplMarkCurrentMatchSkipped(reason) {
    try {
      if (EPLP.lastClickedBtn) {
        EPLP.lastClickedBtn.setAttribute('data-fco-skip-match', '1');
        const rowEl = EPLP.lastClickedBtn.closest('[class*="match"], tr, li');
        if (rowEl) {
          rowEl.setAttribute('data-fco-skip-match', '1');
          rowEl.querySelectorAll('a, button, [role="button"]').forEach((el) => {
            el.setAttribute('data-fco-skip-match', '1');
          });
        }
      }
      if (EPLP.lastMatchKey) {
        EPLP.skippedMatches.add(EPLP.lastMatchKey);
      }
      if (EPLP.lastMatchRowText) {
        EPLP.skippedMatches.add(skwDeacc(EPLP.lastMatchRowText).replace(/\s+/g, ' ').trim().slice(0, 90));
      }
    } catch (eMS) {}
  }

  // Tìm nút "Dự đoán ngay" của trận đấu đang mở (bỏ qua các trận đã bị [time_is_up] hoặc đã đánh dấu skip)
  function eplFindMatchBtn() {
    const sels = [
      'a[class*="match-btn--predict-now"]',
      '[class*="match__btn"]',
      '[class*="match-item"] a',
      '[class*="match-item"] button',
      '[class*="predict-match"] a',
      '[class*="predict-match"] button',
      'a, button, [role="button"]'
    ];
    let idx = 0;
    for (const sel of sels) {
      const nodes = document.querySelectorAll(sel);
      for (const b of nodes) {
        idx++;
        if (!visible(b) || isDisabled(b)) continue;
        if (deadOwnUI(b)) continue;
        if (b.getAttribute('data-fco-skip-match') === '1') continue;
        const rowEl = b.closest('[class*="match"], tr, li');
        if (rowEl && rowEl.getAttribute('data-fco-skip-match') === '1') continue;
        const t = textOf(b).trim();
        if (!/^dự\s*đoán\s*ngay$/i.test(t)) continue;
        const mKey = eplMatchKeyOfBtn(b, idx);
        if (mKey && EPLP.skippedMatches && EPLP.skippedMatches.has(mKey)) continue;
        return b;
      }
    }
    return null;
  }

  // Tìm popup THÔNG BÁO trên trang EPL (bao gồm cả SweetAlert2 lẫn custom modal/popup "THÔNG BÁO / [time_is_up] / XÁC NHẬN" như ảnh 34546.jpg!)
  function eplFindAlertPopup() {
    const sw = swalPopup();
    if (sw) return sw;
    const cands = document.querySelectorAll('.ReactModal__Content, [role="dialog"], [role="alertdialog"], .popup-small, [class*="popup"], [class*="Popup"], [class*="modal"], [class*="Modal"]');
    let best = null, bestArea = Infinity;
    for (const el of cands) {
      if (!visible(el) || deadOwnUI(el)) continue;
      if (missionBoardScope() && (el === missionBoardScope() || el.contains(missionBoardScope()))) continue;
      const t = textOf(el);
      if (!t || t.length > 450) continue;
      // Không lấy nhầm bản thân form "TRỔ TÀI DỰ ĐOÁN" (trừ khi el chỉ là hộp THÔNG BÁO con nằm riêng)
      if (/cầu thủ xuất sắc|tổng số bàn thắng/i.test(t)) continue;
      if (/thông báo|time_is_up|không thể thực hiện|thử lại sau|chắc chắn|thành công|vui lòng|tối thiểu|tối đa|vượt quá|đã kết thúc|dừng dự đoán|hết hạn|quá hạn/i.test(t)) {
        const r = el.getBoundingClientRect();
        if (r.width >= 180 && r.height >= 90) {
          const area = r.width * r.height;
          if (area < bestArea) {
            bestArea = area;
            best = el;
          }
        }
      }
    }
    return best;
  }

  // Đóng form "TRỔ TÀI DỰ ĐOÁN" trên EPL (bấm nút X màu xanh góc phải trên của modal như trong ảnh 34546.jpg, hoặc click overlay / gửi ESC)
  function eplClosePredictModal() {
    const modal = eplFindModal();
    if (modal) {
      // 1) Tìm nút X / đóng ở góc trên phải của modal TRỔ TÀI DỰ ĐOÁN
      const closers = modal.querySelectorAll('a.close, button.close, [class*="close"], [class*="Close"], [aria-label*="close" i], [aria-label*="đóng" i], button, a, span, div');
      for (const c of closers) {
        if (!visible(c) || isDisabled(c)) continue;
        if (c.children && c.children.length > 2) continue;
        const t = textOf(c).trim();
        const cls = classOf(c);
        if (/^(×|✕|✖|x|X|đóng|close)$/i.test(t) || (/close/i.test(cls) && t.length <= 6)) {
          fireClick(c);
          raw.st(sendEsc, 180);
          return true;
        }
      }
      // 2) Click vào lớp phủ overlay bao ngoài modal
      const ov = modal.closest('[class*="ReactModal__Overlay"], [class*="overlay" i], [class*="backdrop" i]');
      if (ov && visible(ov)) {
        fireClick(ov);
      }
    }
    predCloseModal();
    sendEsc();
    return false;
  }

  // Tìm modal dự đoán đang mở trên trang EPL (ReactModal / modal-predict-match / modal chọn cầu thủ/CLB)
  function eplFindModal() {
    const m1 = document.querySelector('.modal-predict-match, .modal-players, .modal-choose-players, [class*="modal-predict"], [class*="predict-popup"], [class*="predict-modal"], [class*="choose-players"]');
    if (m1 && visible(m1)) return m1;
    const overlays = document.querySelectorAll('.ReactModal__Content, [role="dialog"], [class*="modal"], [class*="popup"]');
    for (const ov of overlays) {
      if (!visible(ov) || deadOwnUI(ov)) continue;
      if (ov.classList && (ov.classList.contains('swal2-popup') || ov.classList.contains('swal2-container'))) continue;
      if (missionBoardScope() && (ov === missionBoardScope() || ov.contains(missionBoardScope()))) continue;
      const r = ov.getBoundingClientRect();
      if (r.width < 220 || r.height < 160) continue;
      const t = textOf(ov);
      // Loại trừ hộp thoại THÔNG BÁO nhỏ (không chứa form dự đoán)
      if (!/trổ tài dự đoán|cầu thủ xuất sắc|tổng số bàn thắng|man of the match|player of the match|chọn cầu thủ/i.test(t)) continue;
      return ov;
    }
    return null;
  }

  // Đọc textContent nguyên bản (kể cả khi phần tử đang bị ẩn bởi CSS visibility:hidden / display:none / opacity:0)
  function rawTextOf(el) {
    return String((el && el.textContent) || '').replace(/\s+/g, ' ').trim();
  }

  // Kiểm tra 1 phần tử có đang ở trạng thái ĐÃ CHỌN (active / selected / checked / đổi màu nền nổi bật so với nút chưa chọn)
  function eplIsOptionSelected(el, peerList) {
    if (!el) return false;
    if (isActiveCls(el)) return true;
    const cls = classOf(el);
    if (/(--|_|-|\b)(active|selected|checked|chosen|current|on)(\b|_|-|$)|is-active|is-selected|player-card--selected/i.test(cls)) return true;
    if (el.getAttribute && (el.getAttribute('aria-selected') === 'true' || el.getAttribute('aria-checked') === 'true' || el.getAttribute('data-selected') === 'true')) return true;
    if (el.tagName === 'INPUT' && el.checked) return true;
    const childAct = el.querySelector('[class*="active"], [class*="selected"], [class*="checked"], input:checked, [aria-selected="true"], [aria-checked="true"], img[src*="checked"], img[src*="radio-button-2"]');
    if (childAct) return true;
    // Kiểm tra màu nền trực quan (như trên ảnh thật EPL: nút chưa chọn có nền tối #0d1520, nút đã chọn đổi sang nền xanh lá hoặc tím)
    if (peerList && peerList.length >= 2) {
      try {
        const sig = (n) => {
          const cs = W.getComputedStyle(n);
          return (cs.backgroundColor || '') + '|' + (cs.backgroundImage || '');
        };
        const mySig = sig(el);
        const others = peerList.filter((p) => p !== el).map(sig);
        // Nếu phần tử này có màu nền khác với các nút anh em (và màu nền không phải màu đen/tối mặc định rgb(0..35, 0..35, 0..45))
        if (others.length >= 1 && others.every((o) => o !== mySig)) {
          const cs = W.getComputedStyle(el);
          const bg = String(cs.backgroundColor || '') + ' ' + String(cs.backgroundImage || '');
          const mRgb = /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(bg);
          if (/gradient/i.test(bg)) return true;
          if (mRgb && (parseInt(mRgb[1], 10) > 45 || parseInt(mRgb[2], 10) > 60 || parseInt(mRgb[3], 10) > 65)) return true;
        }
      } catch (eVS) {}
    }
    return false;
  }

  // Bấm ĐÚNG 1 LẦN vào phần tử đích (KHÔNG bấm kép cả con lẫn cha làm đóng lại dropdown/toggle vừa mở!)
  function eplSmartClickOption(target) {
    if (!target) return;
    let clickNode = target;
    try {
      const inner = target.querySelector('[class*="predict-area__team"], input[type="radio"], input[type="checkbox"], a, button, [role="button"]');
      if (inner && visible(inner)) clickNode = inner;
    } catch (eSC) {}
    fireClick(clickNode);
  }

  // Đọc tên 2 đội và tỷ lệ % ủng hộ từ modal + từ dòng trận đấu trên trang (loại trừ từ "Thắng"/"Hòa" khỏi tên đội!)
  function eplExtractMatchContext(modal) {
    let teamA = '', teamB = '', pctA = -1, pctDraw = -1, pctB = -1;
    // 1) Đọc tên đội từ dòng trận đấu vừa bấm trên trang (VD: "SUN 77% Hoà 10% LEE 13%")
    const rowTxt = String(EPLP.lastMatchRowText || '');
    if (rowTxt) {
      const rowMatches = rowTxt.match(/([A-Za-zÀ-ỹ]{2,15})\s+(\d{1,3})\s*%/g);
      if (rowMatches && rowMatches.length >= 2) {
        const rParsed = rowMatches.map((s) => {
          const m = /([A-Za-zÀ-ỹ]+)\s+(\d{1,3})\s*%/.exec(s);
          return m ? { label: m[1], pct: parseInt(m[2], 10) } : null;
        }).filter(Boolean);
        const rTeams = rParsed.filter((p) => !/^(hoa|draw|thang|thua|win|lose)$/i.test(skwDeacc(p.label)));
        const rDraw = rParsed.find((p) => /^(hoa|draw)$/i.test(skwDeacc(p.label)));
        if (rTeams.length >= 2) {
          teamA = rTeams[0].label;
          teamB = rTeams[rTeams.length - 1].label;
          pctA = rTeams[0].pct;
          pctB = rTeams[rTeams.length - 1].pct;
        }
        if (rDraw) pctDraw = rDraw.pct;
      }
    }
    // 2) Đọc thêm từ tên CLB hoặc alt/src ảnh logo trong modal nếu có
    if (!teamA || !teamB) {
      const tNames = modal.querySelectorAll('[class*="team__name"], [class*="team-name"], [class*="club-name"]');
      if (tNames.length >= 2) {
        const cA = textOf(tNames[0]).replace(/\s*\d+\s*%\s*/g, '').replace(/\s*(thắng|win|hòa|hoà|draw)\s*/gi, '').trim();
        const cB = textOf(tNames[tNames.length - 1]).replace(/\s*\d+\s*%\s*/g, '').replace(/\s*(thắng|win|hòa|hoà|draw)\s*/gi, '').trim();
        if (cA && !/^(thang|hoa|draw)$/i.test(skwDeacc(cA))) teamA = cA;
        if (cB && !/^(thang|hoa|draw)$/i.test(skwDeacc(cB))) teamB = cB;
      }
    }
    // 3) Đọc trực tiếp tỷ lệ % trên 3 nút kết quả trong modal (VD: [Thắng 76%] [Hòa 11%] [Thắng 13%])
    const opts = eplGetOutcomeOptions(modal);
    if (opts.list.length >= 2) {
      const p0 = /(\d{1,3})\s*%/.exec(textOf(opts.list[0]));
      const pLast = /(\d{1,3})\s*%/.exec(textOf(opts.list[opts.list.length - 1]));
      if (p0) pctA = parseInt(p0[1], 10);
      if (pLast) pctB = parseInt(pLast[1], 10);
      if (opts.list.length >= 3) {
        const pMid = /(\d{1,3})\s*%/.exec(textOf(opts.list[1]));
        if (pMid) pctDraw = parseInt(pMid[1], 10);
      }
    }
    return { teamA, teamB, pctA, pctDraw, pctB };
  }

  // Tìm chính xác 3 nút chọn kết quả [Thắng X% | Hòa Y% | Thắng Z%] trong modal dự đoán trận EPL
  function eplGetOutcomeOptions(modal) {
    // Layout 1: Tìm phần tử nút/ô "Hòa" / "Hoà" / "Draw" (VD: "Hòa 11%" trong ảnh chụp thật) -> lấy 3 phần tử cùng cấp [Thắng 76%, Hòa 11%, Thắng 13%]
    const allNodes = modal.querySelectorAll('a, button, [role="button"], label, div, li, span');
    for (const d of allNodes) {
      if (!visible(d) || isDisabled(d)) continue;
      const dt = skwDeacc(textOf(d).trim());
      if (/^(hoa|draw)(\s+\d+\s*%|\s*\(\d+\s*%\))?$/i.test(dt)) {
        for (let p = d.parentElement, depth = 0; p && p !== modal && depth < 4; p = p.parentElement, depth++) {
          const kids = Array.prototype.filter.call(p.children || [], (c) => visible(c) && !/^(vs|:|-)$/i.test(textOf(c).trim()));
          if (kids.length === 3 && (kids[1] === d || kids[1].contains(d))) {
            return { type: 'links', list: kids };
          }
        }
      }
    }

    // Layout 2: 3 nút a[class*="predict-popup__rate"] hoặc các nút rate/outcome chuyên biệt
    const rateLinks = Array.prototype.filter.call(
      modal.querySelectorAll('a[class*="predict-popup__rate"], [class*="predict-popup__rate"], [class*="rate-btn"], [class*="outcome-btn"], [class*="result-btn"], [class*="predict-option"], [class*="match-option"]'),
      visible
    );
    if (rateLinks.length >= 2) return { type: 'links', list: rateLinks };

    // Layout 3: Quét các nút a/button/div trong modal có chữ "Thắng X%" hoặc "Hòa Y%"
    const btns = Array.prototype.filter.call(
      modal.querySelectorAll('a, button, [role="button"], label, [class*="option"], [class*="choice"], [class*="item"], [class*="btn"]'),
      (b) => {
        if (!visible(b) || isDisabled(b)) return false;
        const rawT = textOf(b).trim();
        const dt = skwDeacc(rawT);
        if (!dt || dt.length > 35) return false;
        // Không lấy container cha chứa cả 3 nút ("Thắng 76% Hòa 11% Thắng 13%")
        if ((dt.match(/thang|hoa|draw/gi) || []).length > 1) return false;
        if (/^(xac nhan|gui|dong|huy|chon|du doan|du doan ngay|binh chon|cau thu xuat sac|tong so ban thang|chon cau thu)/i.test(dt)) return false;
        if (/^(duoi|tren|tai|xiu)\b/i.test(dt)) return false;
        return /^(thang|hoa|draw|win)(\s+\d+\s*%)?$/i.test(dt) ||
               /^\s*[A-Za-z]{3}\s+\d+\s*%\s*$/i.test(rawT);
      }
    );
    if (btns.length >= 2) return { type: 'links', list: btns };

    // Layout 4: Khối đội bóng kiểu IC26 ([class*="predict-area__info-team"])
    const teamBlocks = Array.prototype.filter.call(
      modal.querySelectorAll('[class*="predict-area__info-team"], [class*="team-option"], [class*="team-pick"]'),
      visible
    );
    if (teamBlocks.length >= 2) return { type: 'blocks', list: teamBlocks };

    return { type: 'none', list: [] };
  }

  // Tìm chính xác dòng "Cầu thủ xuất sắc" -> ô bên phải "Chọn cầu thủ v" trong modal EPL
  // Trả về: { labelEl, rowEl, rightCol, triggerEl, selectEl, currentText, isPlaceholder }
  function eplInspectMotmRow(modal) {
    let labelEl = null;
    // Tìm phần tử sâu nhất (deepest) có chữ "Cầu thủ xuất sắc" (hoặc "Man of the Match" / "Player of the Match")
    const all = modal.querySelectorAll('div, span, label, p, h3, h4, td, th, button, a');
    for (const el of all) {
      if (!visible(el)) continue;
      const dt = skwDeacc(textOf(el).trim());
      if (/^(cau thu xuat sac( nhat)?|man of the match|player of the match|chon mvp( tran dau)?)$/i.test(dt)) {
        labelEl = el; // lấy phần tử con sâu nhất khớp chính xác nhãn
      }
    }

    let rowEl = null, rightCol = null;
    if (labelEl) {
      for (let p = labelEl.parentElement, d = 0; p && p !== modal && d < 4; p = p.parentElement, d++) {
        const kids = Array.prototype.filter.call(p.children || [], (k) => visible(k) && !k.contains(labelEl) && k !== labelEl);
        if (kids.length >= 1) {
          rowEl = p;
          rightCol = kids[kids.length - 1];
          break;
        }
      }
    }

    // Nếu không tìm qua nhãn trái, tìm trực tiếp phần tử có chữ "Chọn cầu thủ" hoặc class .selection / select
    if (!rightCol) {
      for (const el of all) {
        if (!visible(el)) continue;
        const dt = skwDeacc(textOf(el).trim());
        if (/^chon cau thu$/i.test(dt)) {
          rightCol = el.parentElement || el;
          break;
        }
      }
    }
    if (!rightCol) {
      rightCol = modal.querySelector('.selection--mvp, [class*="selection--mvp"], [class*="mvp-select"], [class*="motm-select"], .selection, [role="combobox"]');
    }

    const selectEl = (rightCol && (rightCol.tagName === 'SELECT' ? rightCol : rightCol.querySelector('select'))) || modal.querySelector('select');

    // Tìm phần tử con sâu nhất (innermost) hiển thị chữ của ô chọn cầu thủ để click không bị trượt
    let triggerEl = rightCol;
    if (rightCol) {
      const innerCands = rightCol.querySelectorAll('select, button, a, [role="combobox"], [role="button"], span, div');
      for (const ic of innerCands) {
        if (!visible(ic) || isDisabled(ic)) continue;
        const idt = skwDeacc(textOf(ic).trim());
        if (/^chon cau thu$/i.test(idt)) {
          triggerEl = ic; // lấy node sâu nhất có chữ "Chọn cầu thủ"
        }
      }
    }

    // Đọc chữ ĐANG HIỂN THỊ trên ô chọn cầu thủ (nếu là <select> thì đọc option đang chọn; nếu là custom dropdown thì đọc text của trigger)
    let currentText = '';
    if (selectEl && selectEl.options && selectEl.selectedIndex >= 0 && selectEl.options[selectEl.selectedIndex]) {
      currentText = String(selectEl.options[selectEl.selectedIndex].text || '').trim();
    } else if (triggerEl) {
      // Chỉ lấy dòng đầu tiên (tránh trường hợp dropdown đang mở làm innerText nối thêm tên các cầu thủ bên dưới)
      const firstLine = String((triggerEl.innerText || triggerEl.textContent || '')).split(/[\r\n]+/).map((s) => s.trim()).filter(Boolean)[0] || '';
      currentText = firstLine;
    }

    const normCur = skwDeacc(currentText);
    const isPlaceholder = !normCur || /^(chon cau thu|chon mvp|chon|vui long chon|man of the match|player of the match|cau thu xuat sac|--|select)/i.test(normCur);

    return {
      labelEl: labelEl,
      rowEl: rowEl,
      rightCol: rightCol,
      triggerEl: triggerEl,
      selectEl: selectEl,
      currentText: currentText,
      isPlaceholder: isPlaceholder
    };
  }

  // Tìm tất cả các phần tử ứng viên cầu thủ (hỗ trợ cả <select>, danh sách ẩn CSS :hover bằng textContent, danh sách mở trong rightCol/modal, và React Portal ở body!)
  function eplFindMotmOptions(modal, motmInfo) {
    const out = [];
    const seen = new Set();
    const isNoiseText = (dt) => {
      if (!dt || dt.length < 2 || dt.length > 55) return true;
      if (/^(tro tai du doan|vs|thang|hoa|thua|draw|win|cau thu xuat sac|chon cau thu|tong so ban thang|tren|duoi|du doan|xac nhan|gui|dong|huy|chon|man of the match|player of the match)$/i.test(dt)) return true;
      if (/^(thang|hoa|thua|tren|duoi)\s+\d+/i.test(dt)) return true;
      return false;
    };

    // 1) Quét bên trong rightCol / rowEl của mục "Cầu thủ xuất sắc" (dùng rawTextOf = textContent để bắt được cả danh sách ẩn bởi CSS visibility:hidden / display:none!)
    const localScope = (motmInfo && motmInfo.rightCol) || (motmInfo && motmInfo.rowEl);
    if (localScope) {
      const descendants = localScope.querySelectorAll('option, a, li, button, [role="option"], [class*="item"], [class*="option"], div, span');
      for (const n of descendants) {
        if (seen.has(n) || n === localScope || n === (motmInfo && motmInfo.triggerEl) || n === (motmInfo && motmInfo.labelEl)) continue;
        if (isDisabled(n) || /disabled/i.test(classOf(n))) continue;
        const rt = rawTextOf(n);
        const dt = skwDeacc(rt);
        if (isNoiseText(dt)) continue;
        // Chỉ lấy phần tử lá (không chứa các phần tử con có text khác nhau để tránh lấy nhầm cả khối menu cha)
        let hasChildOption = false;
        if (n.children && n.children.length > 0) {
          for (const ch of n.children) {
            const chDt = skwDeacc(rawTextOf(ch));
            if (chDt && !isNoiseText(chDt) && chDt !== dt) { hasChildOption = true; break; }
          }
          // Nếu cha có đúng 1 con có cùng text (VD: <li class="item"><span>Haaland</span></li>), ưu tiên lấy thẻ li/a/button/div.item thay vì span
          if (!hasChildOption && n.tagName === 'SPAN' && n.parentElement && n.parentElement !== localScope && rawTextOf(n.parentElement) === rt) {
            continue;
          }
        }
        if (hasChildOption) continue;
        seen.add(n);
        out.push(n);
      }
    }

    // 2) Quét trong modal & trong các React Portal (dropdown menu treo ở cuối body khi mở "Chọn cầu thủ")
    const scopes = [modal];
    document.querySelectorAll('[role="listbox"], [class*="select-dropdown"], [class*="dropdown-menu"], [class*="selection__list"], [class*="mvp-list"], [class*="motm-list"], [class*="menu-list"], [class*="options"], .modal-players, .modal-choose-players').forEach((p) => {
      if (visible(p) && !modal.contains(p) && !deadOwnUI(p)) scopes.push(p);
    });
    // Cũng kiểm tra các div trực tiếp dưới body (React portal của select/dropdown không dùng class chuẩn)
    Array.prototype.forEach.call(document.body.children || [], (bChild) => {
      if (!visible(bChild) || bChild === modal || bChild.contains(modal) || deadOwnUI(bChild)) return;
      if (bChild.id === 'root' || bChild.id === 'app' || bChild.classList.contains('swal2-container')) return;
      const r = bChild.getBoundingClientRect();
      if (r.width >= 100 && r.width <= 600 && r.height >= 40 && r.height <= 500) {
        scopes.push(bChild);
      }
    });

    const selList = [
      '[class*="predict-area__mvp-col"] a',
      '[class*="mvp-col"] a, [class*="mvp-col"] li, [class*="mvp-col"] button, [class*="mvp-col"] [class*="item"]',
      '[class*="motm-col"] a, [class*="motm-col"] li, [class*="motm-col"] button, [class*="motm-col"] [class*="item"]',
      '.selection--mvp .selection__list a, .selection--mvp .selection__list li, .selection--mvp .selection__list div',
      '.selection .selection__list a, .selection .selection__list li, .selection .selection__list div',
      '[class*="selection__list"] a, [class*="selection__list"] li, [class*="selection__list"] [class*="item"], [class*="selection__list"] [class*="option"], [class*="selection__list"] div',
      '[class*="dropdown"] a, [class*="dropdown"] li, [class*="dropdown"] [class*="item"], [class*="dropdown"] [class*="option"]',
      '[class*="select"] ul li, [class*="select"] [class*="option"], [class*="select"] [class*="item"], [class*="select"] [class*="list"] a, [class*="select"] [class*="list"] div',
      '[class*="mvp"] a, [class*="mvp"] li, [class*="mvp"] button, [class*="mvp"] [class*="item"], [class*="mvp"] [class*="option"]',
      '[class*="motm"] a, [class*="motm"] li, [class*="motm"] button, [class*="motm"] [class*="item"], [class*="motm"] [class*="option"]',
      '[class*="player-select"] a, [class*="player-select"] li, [class*="player-select"] [class*="item"], [class*="player-select"] [class*="option"]',
      '[class*="player-list"] a, [class*="player-list"] li, [class*="player-list"] [class*="item"], [class*="player-list"] [class*="card"]',
      '[data-testid="player-card"], [class*="player-card"], [class*="player-item"], [class*="motm-item"], [class*="mvp-item"], [class*="candidate-item"]',
      '[role="option"], [role="listbox"] li, [role="listbox"] a, [role="listbox"] [class*="item"], [role="listbox"] [class*="option"], [role="listbox"] div'
    ].join(', ');

    for (const sc of scopes) {
      const nodes = sc.querySelectorAll(selList);
      for (const n of nodes) {
        if (seen.has(n)) continue;
        if (isDisabled(n) || /disabled/i.test(classOf(n))) continue;
        if (n.querySelector && n.querySelector('[data-testid="player-card"], [class*="player-card"], [class*="player-item"], [role="option"], li, a')) continue;
        const rt = rawTextOf(n);
        const dt = skwDeacc(rt);
        if (isNoiseText(dt)) continue;
        seen.add(n);
        out.push(n);
      }
    }
    return out;
  }

  // Đặt giá trị cho thẻ <select> trong React (vượt qua _valueTracker của React 16/17/18 để state cập nhật 100%)
  function eplSetReactSelect(selEl, bestIdx) {
    if (!selEl || !selEl.options || !selEl.options[bestIdx]) return false;
    const prevVal = selEl.value;
    const nextOpt = selEl.options[bestIdx];
    const nextVal = nextOpt.value !== undefined ? nextOpt.value : nextOpt.text;
    selEl.selectedIndex = bestIdx;
    nextOpt.selected = true;
    try {
      const proto = W.HTMLSelectElement ? W.HTMLSelectElement.prototype : HTMLSelectElement.prototype;
      const desc = Object.getOwnPropertyDescriptor(proto, 'value');
      if (desc && desc.set) desc.set.call(selEl, nextVal);
      else selEl.value = nextVal;
    } catch (eS1) {
      selEl.value = nextVal;
    }
    try {
      if (selEl._valueTracker) {
        selEl._valueTracker.setValue(prevVal === nextVal ? '__fco_force_select__' : prevVal);
      }
    } catch (eS2) {}
    selEl.dispatchEvent(new W.Event('input', { bubbles: true, cancelable: true }));
    selEl.dispatchEvent(new W.Event('change', { bubbles: true, cancelable: true }));
    return true;
  }

  // Tìm các nút chọn "Tổng số bàn thắng" ([Trên 2.5] | [Dưới 2.5]) trong modal EPL
  function eplGetGoalOptions(modal) {
    const gLinks = Array.prototype.filter.call(
      modal.querySelectorAll('a[class*="predict-popup__goal"], [class*="goal"] a, [class*="goal"] button, a.btn, button, a, [role="button"], div, span'),
      (a) => {
        if (!visible(a) || isDisabled(a)) return false;
        const dt = skwDeacc(textOf(a).trim());
        if (!dt || dt.length > 25) return false;
        // Không lấy container cha chứa cả "Trên 2.5 Dưới 2.5"
        if (/tren/i.test(dt) && /duoi/i.test(dt)) return false;
        if (a.querySelector && a.querySelector('a, button, [role="button"]')) return false;
        return /^(duoi|tren|tai|xiu)(\s+\d+(?:[.,]\d+)?)?$/i.test(dt);
      }
    );
    return gLinks;
  }

  // Điền từng bước trong modal "TRỔ TÀI DỰ ĐOÁN" trên EPL (đúng 100% theo form trong ảnh chụp):
  //   1. Chọn Kết quả: [Thắng X%] / [Hòa Y%] / [Thắng Z%]
  //   2. Chọn Cầu thủ xuất sắc: mở [Chọn cầu thủ v] -> chọn cầu thủ và XÁC MINH chữ "Chọn cầu thủ" đã đổi sang tên cầu thủ!
  //   3. Chọn Tổng số bàn thắng: [Trên 2.5] / [Dưới 2.5]
  //   4. Chỉ khi CẢ 3 MỤC đã được chọn đầy đủ mới bấm nút [DỰ ĐOÁN]!
  function eplFillMatchModal(modal, now) {
    const sp = PRED_SPEEDS[S.predSpeed] || PRED_SPEEDS.slow;
    if (now < EPLP.fillWait) return;

    // Nếu đang mở modal phụ chọn danh sách cầu thủ/đội bóng (.modal-players / .modal-choose-players):
    if (modal.matches && modal.matches('.modal-players, .modal-choose-players, [class*="choose-players"]')) {
      const pCards = Array.prototype.filter.call(
        modal.querySelectorAll('[data-testid="player-card"], [class*="player-card"], [class*="team-card"], [class*="club-card"], [class*="player-item"], [class*="candidate-item"]'),
        (c) => visible(c) && !isDisabled(c) && !/disabled/i.test(classOf(c))
      );
      const cf = modal.querySelector('[data-testid="players-confirm"], .modal-choose-players__btn--primary') ||
        Array.prototype.find.call(modal.querySelectorAll('button, a, [role="button"]'), (b) => visible(b) && /^xac nhan/i.test(skwDeacc(textOf(b).trim())));
      const mCf = cf ? /(\d+)\s*\/\s*(\d+)/.exec(textOf(cf)) : null;
      const selCount = mCf ? parseInt(mCf[1], 10) : pCards.filter((c) => eplIsOptionSelected(c, pCards)).length;
      const needCount = mCf ? parseInt(mCf[2], 10) : 1;

      if (selCount < needCount || (cf && isDisabled(cf) && pCards.some((c) => !eplIsOptionSelected(c, pCards)))) {
        const unsel = pCards.filter((c) => !eplIsOptionSelected(c, pCards));
        const pick = qbvPickBestCard(unsel, EPLP.curMotmList && EPLP.curMotmList.length ? EPLP.curMotmList : EPL_EXPERT.totw, EPLP.subPickedKeys);
        if (pick && pick.card) {
          if (pick.key) EPLP.subPickedKeys.add(pick.key);
          eplSmartClickOption(pick.card);
          EPLP.fillWait = now + 350;
          predStatus('EPL: Đang chọn ' + pick.name + ' (' + (selCount + 1) + '/' + needCount + ')...', 'good');
          return;
        }
      }
      if (cf && !isDisabled(cf)) {
        fireClick(cf);
        EPLP.fillWait = now + 500;
        return;
      }
    }

    const fail = (reason) => {
      EPLP.stageTries = 0;
      EPLP.formTries = (EPLP.formTries || 0) + 1;
      if (EPLP.formTries > 6) {
        S.predOn = false;
        PRED.busy = false;
        EPLP.mode = 'idle';
        saveS(); syncPredUI();
        predAddLog('EPL: Tạm dừng tại bảng dự đoán (' + reason + ') — giữ nguyên bảng để bạn kiểm tra.', 'warn');
        predStatus('EPL: Đã dừng tại bảng dự đoán (' + reason + '). Giữ nguyên bảng để bạn kiểm tra!', 'warn');
        return;
      }
      EPLP.fillStage = 'rate';
      EPLP.fillWait = now + sp.retry;
      predStatus('EPL: đang kiểm tra & điền bổ sung (' + EPLP.formTries + '/6): ' + reason + '...', 'warn');
    };

    // BƯỚC 1: CHỌN KẾT QUẢ TRẬN ĐẤU ([Thắng X%] | [Hòa Y%] | [Thắng Z%])
    if (EPLP.fillStage === 'rate') {
      eplEnsureLiveData();
      const ctx = eplExtractMatchContext(modal);
      const ex = eplFindMatch(ctx.teamA, ctx.teamB, ctx);
      let wantRes = 'a', wantGoal = 'under', why = '';
      EPLP.curMotmList = (ex && ex.motm && ex.motm.length) ? ex.motm : EPL_EXPERT.totw;

      if (S.predResult === 'a' || S.predResult === 'b' || S.predResult === 'draw') {
        wantRes = S.predResult;
        why = 'chế độ cố định (' + wantRes + ')';
      } else if (S.predResult === 'random') {
        wantRes = ['a', 'draw', 'b'][Math.floor(Math.random() * 3)];
        why = 'ngẫu nhiên';
      } else if (ex) {
        wantRes = ex.result;
        wantGoal = ex.goal || 'over';
        why = ex.src + ' — ' + ex.note;
      } else if (ctx.pctA >= 0 && ctx.pctB >= 0) {
        if (ctx.pctDraw > ctx.pctA && ctx.pctDraw > ctx.pctB) wantRes = 'draw';
        else wantRes = ctx.pctB > ctx.pctA ? 'b' : 'a';
        const maxPct = Math.max(ctx.pctA, ctx.pctB);
        wantGoal = maxPct >= 82 ? 'over' : 'under';
        why = 'theo tỷ lệ đồng tình (' + ctx.pctA + '% - ' + ctx.pctB + '%)';
      } else {
        wantRes = 'a';
        why = 'ưu tiên đội chủ nhà';
      }
      if (S.predGoal === 'over' || S.predGoal === 'under') wantGoal = S.predGoal;
      else if (S.predGoal === 'random') wantGoal = Math.random() < 0.5 ? 'over' : 'under';

      EPLP.wantRes = wantRes;
      EPLP.wantGoal = wantGoal;

      const opts = eplGetOutcomeOptions(modal);
      if (!opts.list.length) {
        EPLP.fillStage = 'motm'; EPLP.stageTries = 0; EPLP.fillWait = now + 200;
        return;
      }
      const list = opts.list;
      const drawIdx = list.findIndex((x) => /(?:^|[\s(|\-/:])(hoa|draw)(?:$|[\s)|\-/:,%]|\s+\d)/i.test(skwDeacc(textOf(x))));
      let targetIdx = 0;
      if (wantRes === 'draw' && drawIdx >= 0) targetIdx = drawIdx;
      else if (wantRes === 'b') targetIdx = list.length - 1;
      else targetIdx = 0;
      EPLP.pickCol = (wantRes === 'b') ? 1 : 0;

      const target = list[targetIdx] || list[0];
      if (eplIsOptionSelected(target, list)) {
        EPLP.fillStage = 'motm'; EPLP.stageTries = 0; EPLP.fillWait = now + sp.step;
        return;
      }

      eplSmartClickOption(target);
      const matchTitle = (ctx.teamA || 'Đội nhà') + ' vs ' + (ctx.teamB || 'Đội khách');
      const resLabel = wantRes === 'draw' ? 'Hòa' : wantRes === 'b' ? ((ctx.teamB || 'Đội khách') + ' thắng') : ((ctx.teamA || 'Đội nhà') + ' thắng');
      EPLP.curMatchNote = matchTitle + ' → ' + resLabel + ' (' + why + ')';
      EPLP.stageTries++;
      if (eplIsOptionSelected(target, list) || EPLP.stageTries >= 2) {
        EPLP.fillStage = 'motm'; EPLP.stageTries = 0; EPLP.fillWait = now + sp.step;
        return;
      }
      EPLP.fillWait = now + sp.retry;
      return;
    }

    // BƯỚC 2: CHỌN CẦU THỦ XUẤT SẮC ([Cầu thủ xuất sắc] -> [Chọn cầu thủ v])
    // BẮT BUỘC phải chọn tới khi ô "Chọn cầu thủ" đổi sang tên cầu thủ thật!
    if (EPLP.fillStage === 'motm') {
      const motmInfo = eplInspectMotmRow(modal);

      // (a) Nếu ô "Chọn cầu thủ" ĐÃ đổi từ placeholder "Chọn cầu thủ" sang tên cầu thủ thật -> đã chọn xong!
      if ((motmInfo.rightCol || motmInfo.selectEl) && !motmInfo.isPlaceholder && motmInfo.currentText) {
        if ((EPLP.curMatchNote || '').indexOf('Cầu thủ:') < 0) {
          EPLP.curMatchNote += ' | Cầu thủ: ' + motmInfo.currentText.slice(0, 24);
        }
        EPLP.fillStage = 'score_goal'; EPLP.stageTries = 0; EPLP.fillWait = now + sp.step;
        return;
      }

      // (b) Nếu là thẻ <select> chuẩn HTML (kể cả khi ẩn dưới giao diện custom):
      const selEl = motmInfo.selectEl;
      if (selEl && selEl.options && selEl.options.length > 1) {
        let bestIdx = 1;
        const wantMotm = EPLP.curMotmList && EPLP.curMotmList.length ? EPLP.curMotmList : EPL_EXPERT.totw;
        for (const w of wantMotm) {
          const nw = qbvNormPlayer(w);
          const parts = nw.split(' ').filter((p) => p.length >= 4);
          const last = parts[parts.length - 1] || nw;
          for (let i = 1; i < selEl.options.length; i++) {
            const ot = qbvNormPlayer(selEl.options[i].text);
            if (ot && !/^(chon|vui long|select|--)/i.test(ot) && (ot.indexOf(nw) >= 0 || (last.length >= 4 && ot.indexOf(last) >= 0))) {
              bestIdx = i; break;
            }
          }
          if (bestIdx !== 1) break;
        }
        // Đảm bảo không chọn phải option 0 (placeholder "Chọn cầu thủ")
        if (/^(chon|vui long|select|--)/i.test(qbvNormPlayer(selEl.options[bestIdx].text)) && selEl.options.length > 2) {
          bestIdx = 2;
        }
        eplSetReactSelect(selEl, bestIdx);
        const pickedName = selEl.options[bestIdx] ? selEl.options[bestIdx].text.trim() : '';
        if (pickedName && (EPLP.curMatchNote || '').indexOf('Cầu thủ:') < 0) {
          EPLP.curMatchNote += ' | Cầu thủ: ' + pickedName.slice(0, 24);
        }
        EPLP.stageTries++;
        EPLP.fillStage = 'score_goal'; EPLP.stageTries = 0; EPLP.fillWait = now + sp.step;
        return;
      }

      // (c) Kiểm tra danh sách cầu thủ (trong rightCol, modal, hoặc React Portal):
      const mvpOptions = eplFindMotmOptions(modal, motmInfo);

      // Nếu danh sách cầu thủ CHƯA xuất hiện trong DOM (hoặc đang đóng và lần đầu mở):
      // Bấm mở ô "Chọn cầu thủ" (mỗi nhịp thử 1 cách click đơn lẻ để KHÔNG bị double-click đóng lại ngay!)
      if (mvpOptions.length === 0) {
        const trig = motmInfo.triggerEl || motmInfo.rightCol;
        if (trig && EPLP.stageTries < 5) {
          if (EPLP.stageTries % 2 === 0) {
            // Nhịp chẵn: gọi .click() thuần lên phần tử sâu nhất có chữ "Chọn cầu thủ" (bubbles tự nhiên lên cha)
            try { trig.click(); } catch (eC) { fireClick(trig); }
          } else {
            // Nhịp lẻ: bắn pointerdown + mousedown + mouseup + click lên khung rightCol (cho thư viện kiểu react-select / rc-select)
            const boxTarget = motmInfo.rightCol || trig;
            fireClick(boxTarget);
          }
          EPLP.stageTries++;
          EPLP.fillWait = now + 450;
          predStatus('EPL: Đang bấm mở ô "Chọn cầu thủ" (' + EPLP.stageTries + '/5)...', 'good');
          return;
        }
      }

      if (mvpOptions.length > 0) {
        // Nếu các option đang ẩn (visibility:hidden/display:none) và chưa mở dropdown lần nào -> mở trigger ở nhịp 0 rồi chọn luôn
        if (EPLP.stageTries === 0 && !visible(mvpOptions[0]) && (motmInfo.triggerEl || motmInfo.rightCol)) {
          try { (motmInfo.triggerEl || motmInfo.rightCol).click(); } catch (eC0) {}
          EPLP.stageTries++;
          EPLP.fillWait = now + 350;
          return;
        }

        let bestMvp = null;
        const wantMotm = EPLP.curMotmList && EPLP.curMotmList.length ? EPLP.curMotmList : EPL_EXPERT.totw;
        for (const w of wantMotm) {
          const nw = qbvNormPlayer(w);
          const parts = nw.split(' ').filter((p) => p.length >= 4);
          const last = parts[parts.length - 1] || nw;
          bestMvp = mvpOptions.find((a) => {
            const at = qbvNormPlayer(rawTextOf(a));
            return at && (at.indexOf(nw) >= 0 || nw.indexOf(at) >= 0 || (last.length >= 4 && at.indexOf(last) >= 0));
          });
          if (bestMvp) break;
        }
        if (!bestMvp) {
          const cols = modal.querySelectorAll('[class*="mvp-col"], [class*="motm-col"]');
          const col = cols[EPLP.pickCol || 0] || cols[0];
          if (col) {
            bestMvp = Array.prototype.find.call(col.querySelectorAll('a, li, button, [class*="item"], div'), (x) => mvpOptions.indexOf(x) >= 0) || null;
          }
        }
        // Fallback chắc chắn 100%: nếu không khớp tên trong bảng, lấy cầu thủ đầu tiên (hoặc thứ EPLP.stageTries) trong danh sách!
        if (!bestMvp) {
          bestMvp = mvpOptions[Math.min(Math.max(0, EPLP.stageTries - 1), mvpOptions.length - 1)] || mvpOptions[0];
        }

        if (bestMvp) {
          const pName = rawTextOf(bestMvp).slice(0, 24);
          EPLP.mvpWant = qbvNormPlayer(pName).split(' ').slice(0, 2).join(' ');
          // Nếu bestMvp là thẻ <option> nằm trong <select>:
          if (bestMvp.tagName === 'OPTION' && bestMvp.parentElement && bestMvp.parentElement.tagName === 'SELECT') {
            const sParent = bestMvp.parentElement;
            const optIdx = Array.prototype.indexOf.call(sParent.options, bestMvp);
            if (optIdx >= 0) eplSetReactSelect(sParent, optIdx);
          } else {
            eplSmartClickOption(bestMvp);
          }
          if ((EPLP.curMatchNote || '').indexOf('Cầu thủ:') < 0) {
            EPLP.curMatchNote += ' | Cầu thủ: ' + pName;
          }
          predStatus('EPL: Đã chọn Cầu thủ xuất sắc: ' + pName + '...', 'good');
        }
        EPLP.stageTries++;
        if (EPLP.stageTries >= 4) {
          EPLP.fillStage = 'score_goal'; EPLP.stageTries = 0; EPLP.fillWait = now + sp.step;
          return;
        }
        EPLP.fillWait = now + 420;
        return;
      }

      // Nếu không tìm thấy mục chọn cầu thủ nào trong modal -> sang bước Tổng số bàn thắng
      EPLP.fillStage = 'score_goal'; EPLP.stageTries = 0; EPLP.fillWait = now + 200;
      return;
    }

    // BƯỚC 3: CHỌN TỔNG SỐ BÀN THẮNG ([Trên 2.5] | [Dưới 2.5]) HOẶC TỈ SỐ
    if (EPLP.fillStage === 'score_goal') {
      const gLinks = eplGetGoalOptions(modal);
      if (gLinks.length > 0) {
        if (gLinks.some((a) => eplIsOptionSelected(a, gLinks))) {
          EPLP.fillStage = 'point'; EPLP.stageTries = 0; EPLP.fillWait = now + sp.step;
          return;
        }
        const wantOver = (EPLP.wantGoal || 'over') === 'over';
        const gTarget = gLinks.find((a) => wantOver ? /^(tren|tai)/i.test(skwDeacc(textOf(a).trim())) : /^(duoi|xiu)/i.test(skwDeacc(textOf(a).trim()))) || gLinks[0];
        if (gTarget) {
          eplSmartClickOption(gTarget);
          if ((EPLP.curMatchNote || '').indexOf('Bàn thắng:') < 0) {
            EPLP.curMatchNote += ' | Bàn thắng: ' + textOf(gTarget).trim();
          }
        }
        EPLP.stageTries++;
        if (gLinks.some((a) => eplIsOptionSelected(a, gLinks)) || EPLP.stageTries >= 2) {
          EPLP.fillStage = 'point'; EPLP.stageTries = 0; EPLP.fillWait = now + sp.step;
          return;
        }
        EPLP.fillWait = now + sp.retry;
        return;
      }

      EPLP.fillStage = 'point'; EPLP.stageTries = 0; EPLP.fillWait = now + 180;
      return;
    }

    // BƯỚC 4: ĐIỀN ĐIỂM CƯỢC & NGÔI SAO HY VỌNG (trên EPL 26/27 cố định 1.000 điểm không có ô input -> tự qua ngay)
    if (EPLP.fillStage === 'point') {
      ensureStar(modal);
      const inp = Array.prototype.find.call(
        modal.querySelectorAll('input[inputmode="numeric"], input[type="number"], input[type="text"], input:not([type])'),
        (i) => {
          if (!visible(i) || i.disabled || i.readOnly) return false;
          const ph = skwDeacc((i.getAttribute('placeholder') || '') + ' ' + (i.getAttribute('aria-label') || '') + ' ' + classOf(i));
          if (/tim|search|loc|filter|ten cau thu|chon cau thu/i.test(ph)) return false;
          if (i.closest && i.closest('.selection, [class*="select"], [class*="dropdown"], [role="combobox"]')) return false;
          return true;
        }
      );
      if (inp) {
        const wantVal = String(Math.max(1, Math.floor(EPLP.effPoint || S.predPoint || 1000)));
        const curDigits = String(inp.value || '').replace(/[^\d]/g, '');
        if (curDigits !== wantVal) {
          try {
            const desc = Object.getOwnPropertyDescriptor(W.HTMLInputElement.prototype, 'value');
            if (desc && desc.set) desc.set.call(inp, wantVal);
            else inp.value = wantVal;
          } catch (eI) { inp.value = wantVal; }
          inp.dispatchEvent(new W.Event('input', { bubbles: true }));
          inp.dispatchEvent(new W.Event('change', { bubbles: true }));
        }
      }
      EPLP.fillStage = 'submit'; EPLP.stageTries = 0; EPLP.fillWait = now + sp.submit;
      return;
    }

    // BƯỚC 5: XÁC MINH ĐỦ 3 MỤC (Kết quả + Cầu thủ xuất sắc + Tổng số bàn thắng) RỒI MỚI BẤM NÚT [DỰ ĐOÁN]
    if (EPLP.fillStage === 'submit') {
      // KIỂM TRA CHẶT CHẼ TRƯỚC KHI BẤM [DỰ ĐOÁN]:
      // 1) Kiểm tra mục "Cầu thủ xuất sắc" còn đang hiện chữ "Chọn cầu thủ" hay không:
      const motmCheck = eplInspectMotmRow(modal);
      if ((motmCheck.rightCol || motmCheck.selectEl) && motmCheck.isPlaceholder) {
        return fail('chưa chọn được Cầu thủ xuất sắc (vẫn đang ở "Chọn cầu thủ")');
      }
      // 2) Kiểm tra mục "Tổng số bàn thắng" ([Trên 2.5] / [Dưới 2.5]) đã chọn chưa:
      const gCheck = eplGetGoalOptions(modal);
      if (gCheck.length >= 2 && !gCheck.some((a) => eplIsOptionSelected(a, gCheck))) {
        EPLP.fillStage = 'score_goal'; EPLP.stageTries = 0; EPLP.fillWait = now + 250;
        return;
      }
      // 3) Kiểm tra mục Kết quả ([Thắng] / [Hòa] / [Thắng]) đã chọn chưa:
      const oCheck = eplGetOutcomeOptions(modal);
      if (oCheck.list.length >= 2 && !oCheck.list.some((a) => eplIsOptionSelected(a, oCheck.list))) {
        EPLP.fillStage = 'rate'; EPLP.stageTries = 0; EPLP.fillWait = now + 250;
        return;
      }

      let sub = modal.querySelector(PRED_SEL.submit);
      if (!sub || !visible(sub)) {
        const cands = Array.prototype.filter.call(
          modal.querySelectorAll('button, a.btn, a[class*="submit"], a[class*="confirm"], [class*="btn-submit"], [class*="btn-confirm"], a, [role="button"], div'),
          (b) => {
            if (!visible(b)) return false;
            if (b.querySelector && b.querySelector('button, a, [role="button"]')) return false;
            const dt = skwDeacc(textOf(b).trim());
            return /^(du doan|xac nhan|gui|gui du doan|du doan ngay|binh chon|hoan tat)(\s*\(\d+\/\d+\))?$/i.test(dt);
          }
        );
        sub = cands[cands.length - 1] || null;
      }
      if (!sub) return fail('không tìm thấy nút DỰ ĐOÁN / Xác nhận trong form');
      if (isDisabled(sub) || /btn--disabled|disabled/i.test(classOf(sub))) {
        return fail('nút DỰ ĐOÁN vẫn đang khóa');
      }
      predAddLog('EPL: ' + (EPLP.curMatchNote || 'Dự đoán trận đấu') + ' ✓', 'info');
      fireClick(sub);
      eplSetStep('confirm');
      eplWait(600);
      predStatus('EPL: Đã chọn đủ Kết quả + Cầu thủ xuất sắc + Tổng số bàn thắng & bấm DỰ ĐOÁN!', 'good');
      return;
    }
  }

  // Hỗ trợ tự động điền ĐỦ SỐ LƯỢNG cho tất cả các hạng mục Dự đoán Vòng / Tháng / Giai đoạn trên EPL:
  // - Big 6: chọn ĐỦ 6 ĐỘI theo đúng thứ tự 1 -> 6 (Liverpool, Man City, Arsenal, Chelsea, Man United, Tottenham)
  // - Team of the Week (TOTW): chọn ĐỦ 11 CẦU THỦ tiêu biểu vòng (lặp từng vị trí cho tới khi đủ 11/11)
  // - Player of the Month (POTM) / Top Scorer / POTS / Đội Vô Địch: chọn đủ ứng viên + bấm Xác nhận
  function eplSubCategoryTick(now) {
    eplEnsureLiveData();
    const target = EPLP.subTarget || 'big6';
    const liveBig6Fallback = (EPL_LIVE.liveBig6 && EPL_LIVE.liveBig6.length >= 6) ? EPL_LIVE.liveBig6 : EPL_EXPERT.big6;
    const liveChampFallback = (EPL_LIVE.liveChamp && EPL_LIVE.liveChamp.length) ? EPL_LIVE.liveChamp : EPL_EXPERT.champ;
    const rawBig6 = String(S.eplBig6 || '').trim();
    const rawChamp = String(S.eplChamp || '').trim();
    const useCustomBig6 = rawBig6 && rawBig6 !== 'Liverpool, Man City, Arsenal, Chelsea, Man United, Tottenham';
    const useCustomChamp = rawChamp && rawChamp !== 'Liverpool';
    const wantMap = {
      big6: useCustomBig6 ? qbvParseList(rawBig6, liveBig6Fallback) : liveBig6Fallback,
      totw: EPL_EXPERT.totw,
      potm: qbvParseList(S.eplPotm, EPL_EXPERT.potm),
      scorer: qbvParseList(S.eplScorer, EPL_EXPERT.topScorer),
      pots: qbvParseList(S.eplPots, EPL_EXPERT.pots),
      champ: useCustomChamp ? qbvParseList(rawChamp, liveChampFallback) : liveChampFallback
    };
    const needCountMap = { big6: 6, totw: 11, potm: 1, scorer: 1, pots: 1, champ: 1 };
    const needCount = needCountMap[target] || 1;
    const wantList = wantMap[target] || liveBig6Fallback;

    // 1) Nếu đang có modal chọn cầu thủ/đội bóng mở (.modal-players, .modal-choose-players, hoặc ReactModal):
    //    Chú ý: Chọn TỪNG THẺ MỘT mỗi nhịp (350ms) cho tới khi ĐỦ số lượng modal yêu cầu (hoặc nút Xác nhận mở khóa),
    //    TUYỆT ĐỐI KHÔNG thoát về idle khi mới chọn 1 thẻ!
    const modal = document.querySelector('.modal-players, .modal-choose-players') || eplFindModal();
    if (modal && visible(modal)) {
      const allCards = Array.prototype.filter.call(
        modal.querySelectorAll('[data-testid="player-card"], [class*="player-card"], [class*="team-card"], [class*="club-card"], [class*="candidate-item"], [class*="player-item"], [class*="team-item"], .list-team__wrap a'),
        (c) => visible(c)
      );
      const availCards = allCards.filter((c) => !isDisabled(c) && !/disabled/i.test(classOf(c)) && !eplIsOptionSelected(c));
      const cf = modal.querySelector('[data-testid="players-confirm"], .modal-choose-players__btn--primary') ||
        Array.prototype.find.call(modal.querySelectorAll('button, a, [role="button"]'), (b) => visible(b) && /^(xac nhan|chon|luu|hoan tat|du doan)(\s*\(\d+\/\d+\))?$/i.test(skwDeacc(textOf(b).trim())));

      const mCf = cf ? /(\d+)\s*\/\s*(\d+)/.exec(textOf(cf)) : null;
      const selInModal = mCf ? parseInt(mCf[1], 10) : allCards.filter(eplIsOptionSelected).length;
      // Nếu modal có ghi (h/g) thì lấy g; nếu không có nút confirm (bấm 1 thẻ là tự đóng modal gán vào 1 slot) thì needInModal = 1
      const needInModal = mCf ? parseInt(mCf[2], 10) : (cf && isDisabled(cf) && selInModal > 0 ? Math.max(needCount, selInModal + 1) : 1);

      if ((selInModal < needInModal || (cf && isDisabled(cf))) && availCards.length > 0) {
        let pick = qbvPickBestCard(availCards, wantList, EPLP.subPickedKeys);
        if (!pick && availCards.length > 0) {
          pick = { card: availCards[0], key: '', name: textOf(availCards[0]).slice(0, 24), reason: 'ứng viên khả dụng' };
        }
        if (pick && pick.card) {
          const normPicked = qbvNormPlayer(pick.name);
          if (normPicked) EPLP.subPickedKeys.add(normPicked);
          if (pick.key) EPLP.subPickedKeys.add(pick.key);
          eplSmartClickOption(pick.card);
          predStatus('EPL (' + target.toUpperCase() + '): Đã chọn ' + pick.name + ' (' + (selInModal + 1) + '/' + (mCf ? needInModal : needCount) + ')...', 'good');
          eplWait(380);
          return;
        }
      }

      if (cf && !isDisabled(cf)) {
        fireClick(cf);
        predStatus('EPL (' + target.toUpperCase() + '): Đã bấm Xác nhận trong bảng chọn — kiểm tra tiếp các ô còn lại...', 'good');
        eplWait(550);
        return;
      }
    }

    // 2) Đảm bảo đang đứng đúng tab chính (DỰ ĐOÁN VÒNG / DỰ ĐOÁN THÁNG / DỰ ĐOÁN THEO GIAI ĐOẠN) và tab phụ (BIG 6 / TOTW / POTM / TOP SCORER / POTS / ĐỘI VÔ ĐỊCH)
    const mainTabReMap = {
      big6: /dự\s*đoán\s*vòng|week/i,
      totw: /dự\s*đoán\s*vòng|week/i,
      potm: /dự\s*đoán\s*tháng|month/i,
      scorer: /giai\s*đoạn|summary/i,
      pots: /giai\s*đoạn|summary/i,
      champ: /giai\s*đoạn|summary/i
    };
    const subTabReMap = {
      big6: /^(big\s*6|top\s*6)/i,
      totw: /^(team\s*of\s*the\s*week|totw|đội\s*hình\s*tiêu\s*biểu)/i,
      potm: /^(player\s*of\s*the\s*month|potm|cầu\s*thủ\s*tháng)/i,
      scorer: /^(top\s*scorer|vua\s*phá\s*lưới)/i,
      pots: /^(pots|player\s*of\s*the\s*season|cầu\s*thủ\s*mùa)/i,
      champ: /^(đội\s*vô\s*địch|vô\s*địch|champion)/i
    };

    if (EPLP.step !== 'tab_ready') {
      const allClickables = Array.prototype.filter.call(
        document.querySelectorAll('[class*="tab"] a, [class*="tab"] button, [class*="nav"] a, [class*="phase"] a, a, button, [role="button"]'),
        (el) => visible(el) && !deadOwnUI(el) && textOf(el).length <= 45
      );
      const subTab = allClickables.find((el) => subTabReMap[target] && subTabReMap[target].test(textOf(el).trim()));
      if (subTab && !eplIsOptionSelected(subTab)) {
        fireClick(subTab);
        EPLP.step = 'tab_ready';
        eplWait(750);
        predStatus('EPL: Đang mở mục ' + textOf(subTab).trim() + '...', 'good');
        return;
      }
      if (!subTab) {
        const mainTab = allClickables.find((el) => mainTabReMap[target] && mainTabReMap[target].test(textOf(el).trim()));
        if (mainTab && !eplIsOptionSelected(mainTab) && EPLP.step !== 'main_tab_clicked') {
          fireClick(mainTab);
          EPLP.step = 'main_tab_clicked';
          eplWait(750);
          predStatus('EPL: Đang chuyển sang nhóm ' + textOf(mainTab).trim() + '...', 'good');
          return;
        }
      }
      EPLP.step = 'tab_ready';
    }

    // 3) Nếu hạng mục đã dự đoán xong ("Đã dự đoán" / "Đã bình chọn" / "Dừng dự đoán"):
    const doneBtn = Array.prototype.find.call(
      document.querySelectorAll('button, a.btn, a, [role="button"]'),
      (b) => visible(b) && !deadOwnUI(b) && /^(đã\s*dự\s*đoán|đã\s*bình\s*chọn|đã\s*xác\s*nhận)$/i.test(textOf(b).trim())
    );
    const activeSubmitBtn = Array.prototype.find.call(
      document.querySelectorAll('button, a.btn, a[class*="submit"], a[class*="confirm"], [role="button"]'),
      (b) => visible(b) && !deadOwnUI(b) && /^(dự\s*đoán|xác\s*nhận|gửi\s*dự\s*đoán|bình\s*chọn)$/i.test(textOf(b).trim())
    );

    // 4) Tìm các ô trống (Empty Slots) trên trang (6 ô cho Big 6, 11 ô cho TOTW, 1 ô cho POTM/Scorer/POTS/Vô địch):
    //    Bấm mở TỪNG Ô TRỐNG MỘT, điền đủ hết 100% các ô trống trước khi bấm nút Xác nhận!
    const emptySlots = Array.prototype.filter.call(
      document.querySelectorAll('[data-testid="pick-slot"], [class*="slot--empty"], [class*="empty-slot"], [class*="big6-slot"], [class*="totw-slot"], [class*="pick-slot"], [class*="position-slot"]'),
      (s) => {
        if (!visible(s) || isDisabled(s) || deadOwnUI(s)) return false;
        const cls = classOf(s);
        const st = skwDeacc(textOf(s).trim());
        if (/--filled|--selected|--active|--done/i.test(cls) && !/--empty/i.test(cls)) return false;
        if (/--empty|empty-slot/i.test(cls)) return true;
        return st === '' || st === '+' || /^(chon|chon doi|chon cau thu|hang \d+|top \d+|gk|df|mf|fw|st|cm|cb|lb|rb|lw|rw)$/i.test(st);
      }
    );
    if (emptySlots.length > 0) {
      eplSmartClickOption(emptySlots[0]);
      predStatus('EPL (' + target.toUpperCase() + '): Đang mở ô trống (còn ' + emptySlots.length + ' ô cần chọn đủ)...', 'good');
      eplWait(600);
      return;
    }

    // 5) Nếu trên trang có nhiều thẻ <select> hoặc dropdown `.selection` (ví dụ 6 dropdown cho Big 6 hoặc 11 dropdown cho TOTW):
    const pageSelects = Array.prototype.filter.call(document.querySelectorAll('select'), (s) => visible(s) && !s.disabled && !deadOwnUI(s));
    if (pageSelects.length > 0) {
      for (let i = 0; i < pageSelects.length; i++) {
        const s = pageSelects[i];
        const curT = skwDeacc((s.options[s.selectedIndex] && s.options[s.selectedIndex].text) || '');
        if (s.selectedIndex <= 0 || /^(chon|vui long|select|--)/i.test(curT)) {
          const wantName = wantList[i] || wantList[0] || '';
          const nw = qbvNormPlayer(wantName);
          let pickIdx = 1;
          for (let j = 1; j < s.options.length; j++) {
            const ot = qbvNormPlayer(s.options[j].text);
            if (ot && (ot.indexOf(nw) >= 0 || nw.indexOf(ot) >= 0) && !EPLP.subPickedKeys.has(ot)) {
              pickIdx = j; break;
            }
          }
          const chosenText = qbvNormPlayer((s.options[pickIdx] && s.options[pickIdx].text) || '');
          if (chosenText) EPLP.subPickedKeys.add(chosenText);
          s.selectedIndex = pickIdx;
          s.dispatchEvent(new W.Event('input', { bubbles: true }));
          s.dispatchEvent(new W.Event('change', { bubbles: true }));
          predStatus('EPL (' + target.toUpperCase() + '): Đã chọn ô #' + (i + 1) + '/' + pageSelects.length + '...', 'good');
          eplWait(350);
          return;
        }
      }
    }

    // 6) Nếu các đội/cầu thủ hiển thị trực tiếp trên trang dưới dạng danh sách thẻ:
    //    QUAN TRỌNG: Bấm TỪNG ĐỘI / CẦU THỦ MỘT mỗi nhịp (350ms/lần) để React cập nhật state đủ 6 đội (Big 6) hoặc 11 cầu thủ (TOTW)!
    const items = Array.prototype.filter.call(
      document.querySelectorAll('[class*="team-pick"], [class*="club-item"], [class*="team-item"], [class*="player-item"], [class*="candidate-item"], [data-testid="player-card"], [class*="player-card"], .list-team__wrap a'),
      (it) => visible(it) && !deadOwnUI(it) && !offLimits(it) || (visible(it) && !deadOwnUI(it) && it.closest('[id*="predict"], [class*="predict"], [class*="section3"]'))
    ).filter((it) => textOf(it).trim().length >= 2);

    if (items.length > 0) {
      const selectedItems = items.filter((it) => {
        const inner = it.querySelector('[class*="radio"], .select, a, button, [role="button"], input');
        return eplIsOptionSelected(it) || (inner && eplIsOptionSelected(inner));
      });

      if (selectedItems.length < needCount) {
        let nextHit = null;
        let nextLabel = '';
        for (const w of wantList) {
          const nw = qbvNormPlayer(w);
          if (EPLP.subPickedKeys.has(nw)) continue;
          const hit = items.find((it) => {
            const inner = it.querySelector('[class*="radio"], .select, a, button, [role="button"], input');
            if (eplIsOptionSelected(it) || (inner && eplIsOptionSelected(inner))) return false;
            const t = qbvNormPlayer(textOf(it));
            return t && (t.indexOf(nw) >= 0 || nw.indexOf(t) >= 0 || qbvMatchCard(it, w));
          });
          if (hit) {
            nextHit = hit;
            nextLabel = w;
            EPLP.subPickedKeys.add(nw);
            break;
          }
        }
        if (!nextHit) {
          nextHit = items.find((it) => {
            const inner = it.querySelector('[class*="radio"], .select, a, button, [role="button"], input');
            return !eplIsOptionSelected(it) && !(inner && eplIsOptionSelected(inner)) && !EPLP.subPickedKeys.has(qbvNormPlayer(textOf(it)));
          });
          if (nextHit) {
            nextLabel = textOf(nextHit).trim().slice(0, 24);
            EPLP.subPickedKeys.add(qbvNormPlayer(nextLabel));
          }
        }
        if (nextHit) {
          eplSmartClickOption(nextHit);
          predStatus('EPL (' + target.toUpperCase() + '): Đang chọn ' + nextLabel + ' (' + (selectedItems.length + 1) + '/' + needCount + ')...', 'good');
          eplWait(380);
          return;
        }
      }
    }

    // 7) Sau khi đã chọn đủ số lượng (6/6 cho Big 6, 11/11 cho TOTW, 1/1 cho POTM/Scorer/POTS):
    //    Tự động bấm nút "Dự đoán" / "Xác nhận" của hạng mục (trừ Đội Vô Địch nếu chỉ cho chọn 1 lần không đổi được thì để user chốt Swal cuối)
    if (activeSubmitBtn && !isDisabled(activeSubmitBtn)) {
      if (target === 'champ') {
        fireClick(activeSubmitBtn);
        predStatus('EPL (ĐỘI VÔ ĐỊCH): Đã chọn ' + wantList[0] + ' — hãy kiểm tra và bấm Xác nhận trên hộp thoại nếu muốn chốt!', 'warn');
        EPLP.mode = 'idle';
        return;
      }
      fireClick(activeSubmitBtn);
      predAddLog('EPL (' + target.toUpperCase() + '): Đã chọn đủ ' + needCount + '/' + needCount + ' & bấm Xác nhận!', 'good');
      predStatus('EPL (' + target.toUpperCase() + '): Đã chọn đủ ' + needCount + '/' + needCount + ' — chờ hộp xác nhận...', 'good');
      eplSetStep('confirm');
      eplWait(320);
      return;
    }

    if (doneBtn) {
      predAddLog('EPL (' + target.toUpperCase() + '): Hạng mục này đã được dự đoán trước đó ✓', 'info');
    }

    // Nếu đang trong chuỗi AUTO tuần tự (autoSeq > 0), chuyển sang hạng mục kế tiếp
    if (S.predOn && EPLP.autoSeq > 0) {
      const seqTargets = ['big6', 'totw', 'potm', 'scorer', 'pots'];
      if (EPLP.autoSeq < seqTargets.length) {
        const nextKey = seqTargets[EPLP.autoSeq];
        EPLP.autoSeq++;
        eplStartSub(nextKey, true);
        return;
      }
      EPLP.autoSeq = 0;
      EPLP.mode = 'match';
      PRED.cooldown = now + 60000;
      predStatus('EPL: Đã hoàn tất Dự đoán Trận + Big 6 + TOTW + POTM + Giai đoạn — quét lại sau 60s...', 'good');
      return;
    }

    EPLP.mode = 'idle';
    predStatus('EPL (' + target.toUpperCase() + '): Đã điền đủ ' + needCount + ' lựa chọn theo Bảng Chuyên Gia!', 'good');
  }

  function eplStartSub(targetKey, keepAutoSeq) {
    if (!HAS_EPL) return;
    if (!keepAutoSeq) EPLP.autoSeq = 0;
    EPLP.mode = 'sub';
    EPLP.subTarget = targetKey;
    EPLP.step = '';
    EPLP.subPickedKeys = new Set();
    EPLP.subTries = 0;
    eplWait(250);
  }

  function eplPredTick() {
    if (!S.predOn && EPLP.mode === 'idle') return;
    const now = Date.now();
    if (typeof PG !== 'undefined' && PG.blocked && !eplFindModal() && !eplFindAlertPopup()) return;
    if (now < EPLP.wait) return;

    // 1) Xử lý popup THÔNG BÁO / SweetAlert2 (bắt cả popup custom "Hiện không thể thực hiện, vui lòng thử lại sau [time_is_up]" như ảnh 34546.jpg!)
    const alertPop = eplFindAlertPopup();
    if (alertPop) {
      const t = textOf(alertPop);
      if (PRED_OK_RE.test(t) || /thành công/i.test(t)) {
        clickSwalOk(alertPop);
        PRED.ok++; PRED.errRun = 0; EPLP.roundsTried = 0; renderPredStats();
        predAddLog('EPL: Dự đoán thành công ✓ (' + (EPLP.mode === 'sub' ? EPLP.subTarget.toUpperCase() : (EPLP.curMatchNote || '')) + ')', 'good');
        predStatus('EPL: Dự đoán thành công #' + PRED.ok + ' — đang chuyển sang mục tiếp theo...', 'good');
        EPLP.needCloseModal = true;
        raw.st(eplClosePredictModal, 250);
        if (EPLP.mode === 'sub' && !(S.predOn && EPLP.autoSeq > 0)) {
          EPLP.mode = 'idle';
        }
        eplSetStep('next'); eplWait(350);
        return;
      }
      if (PRED_CONFIRM_RE.test(t) || /chắc chắn với (dự đoán|lựa chọn)|xác nhận dự đoán/i.test(t)) {
        if (/vô địch/i.test(t) && /không thể thay đổi/i.test(t)) {
          predStatus('EPL: Đang chờ BẠN tự bấm "Xác nhận" chốt Đội Vô Địch trên popup.', 'warn');
          return;
        }
        const cf = findConfirmIn(alertPop);
        if (cf) { fireClick(cf); eplSetStep('sent'); eplWait(250); }
        return;
      }
      // Nếu site báo "Vui lòng chọn đủ..." / "Bạn chưa chọn..." -> đóng thông báo và quay lại điền tiếp cho đủ (không đóng modal dự đoán)
      if (/vui lòng (chọn|nhập)|chưa chọn|chọn đủ/i.test(t)) {
        clickSwalOk(alertPop);
        EPLP.fillStage = 'rate';
        EPLP.stageTries = 0;
        EPLP.fillWait = now + 400;
        eplSetStep('filling');
        predStatus('EPL: Site báo còn mục chưa chọn (' + t.slice(0, 48) + ') — đang tự động chọn bổ sung cho đủ...', 'warn');
        return;
      }
      const mMin = /tối thiểu( là)?\s*([\d.,]+)/i.exec(t);
      const mMax = /tối đa( là)?\s*([\d.,]+)/i.exec(t);
      const mStep = /chia hết cho\s*([\d.,]+)/i.exec(t);
      if (mMin || mMax || mStep || /vượt quá số điểm/i.test(t)) {
        clickSwalOk(alertPop);
        EPLP.adjust = (EPLP.adjust || 0) + 1;
        if (EPLP.adjust > 5) {
          EPLP.needCloseModal = true;
          raw.st(eplClosePredictModal, 250);
          stopPred('EPL: Không đủ điểm tích lũy để dự đoán trận đấu — AUTO DỰ ĐOÁN tự dừng.', 'bad');
          return;
        }
        if (mMin) EPLP.effPoint = Math.max(1, parseInt(mMin[2].replace(/[.,]/g, ''), 10) || 1000);
        if (mMax) EPLP.effPoint = Math.min(EPLP.effPoint || 1000, parseInt(mMax[2].replace(/[.,]/g, ''), 10) || 1000);
        if (mStep) {
          const stp = parseInt(mStep[1].replace(/[.,]/g, ''), 10) || 1000;
          EPLP.effPoint = Math.max(stp, Math.floor((EPLP.effPoint || 1000) / stp) * stp);
        }
        if (!mMin && !mMax && !mStep) {
          EPLP.needCloseModal = true;
          raw.st(eplClosePredictModal, 250);
          stopPred('EPL: Điểm hiện có không đủ 1.000 điểm để dự đoán trận — AUTO DỰ ĐOÁN tự dừng.', 'bad');
          return;
        }
        EPLP.fillStage = 'point'; EPLP.fillWait = now + 450;
        eplSetStep('filling');
        return;
      }
      // v1.9.46 FIX GỐC LỖI [time_is_up] (ảnh 34546.jpg: "Hiện không thể thực hiện, vui lòng thử lại sau [time_is_up]"):
      // Khi trận đấu đã quá giờ mở dự đoán (nhưng nút "Dự đoán ngay" ngoài trang vẫn sáng):
      //   1. Đánh dấu skip trận này (data-fco-skip-match="1" + EPLP.skippedMatches) để KHÔNG BAO GIỜ bấm lại trận này nữa!
      //   2. Bấm "XÁC NHẬN" đóng hộp THÔNG BÁO
      //   3. Tự bấm nút X đóng bảng "TRỔ TÀI DỰ ĐOÁN" bên dưới rồi chuyển sang trận kế tiếp / vòng đấu kế tiếp!
      if (PRED_SKIP_RE.test(t) || /time_is_up|không thể thực hiện|hết thời gian|hết hạn|quá hạn|dừng dự đoán|đã kết thúc|chưa bắt đầu/i.test(t)) {
        eplMarkCurrentMatchSkipped(t);
        clickSwalOk(alertPop);
        EPLP.needCloseModal = true;
        raw.st(eplClosePredictModal, 220);
        eplSetStep('next'); eplWait(400);
        predAddLog('EPL: Bỏ qua trận đã quá giờ dự đoán [time_is_up] — tự đóng bảng & chuyển sang trận tiếp theo.', 'warn');
        predStatus('EPL: Trận này đã hết giờ dự đoán [time_is_up] — tự đóng và sang trận tiếp theo...', 'warn');
        return;
      }
      if (PRED_STOP_RE.test(t) || /chưa đăng nhập|vui lòng liên kết/i.test(t)) {
        clickSwalOk(alertPop);
        EPLP.needCloseModal = true;
        raw.st(eplClosePredictModal, 200);
        stopPred('EPL: Dừng dự đoán (' + t.slice(0, 60) + ')', 'bad');
        return;
      }
      // Các hộp thông báo lỗi khác: đánh dấu bỏ qua trận hiện tại, đóng cả 2 bảng để không bị lặp vô tận
      eplMarkCurrentMatchSkipped(t);
      clickSwalOk(alertPop);
      EPLP.needCloseModal = true;
      raw.st(eplClosePredictModal, 200);
      eplSetStep('next'); eplWait(400);
      return;
    }

    // 2) Chế độ điền hạng mục phụ (Big 6: đủ 6 đội / TOTW: đủ 11 cầu thủ / POTM / Vô địch / Top Scorer / POTS)
    if (EPLP.mode === 'sub') {
      eplSubCategoryTick(now);
      return;
    }

    // 3) Chế độ AUTO DỰ ĐOÁN NGOẠI HẠNG ANH
    if (!S.predOn) {
      PRED.busy = false;
      return;
    }
    if (now < PRED.cooldown) return;
    if (S.autoOn && now - engine.lastPlay < 1200) return;

    const modal = eplFindModal();
    if (modal) {
      // Nếu vừa xong trận hoặc vừa gặp lỗi [time_is_up] (step === 'next' hoặc needCloseModal === true):
      // BẮT BUỘC đóng bảng "TRỔ TÀI DỰ ĐOÁN" trước, TUYỆT ĐỐI KHÔNG điền lại bảng của trận đã hết giờ!
      if (EPLP.needCloseModal || EPLP.step === 'next') {
        eplClosePredictModal();
        EPLP.needCloseModal = false;
        eplWait(650);
        return;
      }
      PRED.busy = true;
      if ((EPLP.step === 'confirm' || EPLP.step === 'sent') && now - EPLP.stepAt < 5000) {
        return;
      }
      if (EPLP.step !== 'filling') {
        EPLP.fillStage = 'rate';
        EPLP.stageTries = 0;
        EPLP.formTries = 0;
        EPLP.mvpWant = '';
        EPLP.subPickedKeys = new Set();
        EPLP.fillWait = now + ((PRED_SPEEDS[S.predSpeed] || PRED_SPEEDS.slow).open || 600);
        eplSetStep('filling');
      } else {
        eplFillMatchModal(modal, now);
      }
      return;
    }
    EPLP.needCloseModal = false;

    if (EPLP.step === 'opening' && now - EPLP.stepAt < 6000) return;
    if (EPLP.step === 'confirm' && now - EPLP.stepAt < 6000) return;
    if (EPLP.step === 'sent' && now - EPLP.stepAt < 6000) return;
    PRED.busy = false;

    // Tìm nút "Dự đoán ngay" ở vòng đấu hiện tại (đã tự động lọc bỏ các trận bị [time_is_up])
    const btn = eplFindMatchBtn();
    if (btn) {
      const bal = readBalance();
      PRED.bal = bal;
      const reqPoint = Math.max(1, Math.floor(Number(S.predPoint) || 1000));
      if (bal != null && bal < Math.min(1000, reqPoint)) {
        // Nếu hết điểm cược trận (1.000đ) nhưng còn các mục dự đoán miễn phí (Big 6 / TOTW / POTM / Top Scorer / POTS), chuyển sang điền các mục đó trước khi dừng!
        if (EPLP.autoSeq === 0) {
          EPLP.autoSeq = 1;
          eplStartSub('big6', true);
          return;
        }
        stopPred('EPL: Điểm hiện có (' + fmtN(bal) + ' điểm) không đủ 1.000 điểm để dự đoán trận — AUTO DỰ ĐOÁN tự dừng.', 'bad');
        return;
      }
      EPLP.effPoint = (bal != null && bal < reqPoint) ? bal : reqPoint;
      EPLP.adjust = 0;
      EPLP.lastClickedBtn = btn;
      const rowEl = btn.closest('[class*="match"], tr, li') || btn.parentElement;
      EPLP.lastMatchRowText = rowEl ? textOf(rowEl) : '';
      EPLP.lastMatchKey = eplMatchKeyOfBtn(btn, 0);
      PRED.busy = true;
      fireClick(btn);
      eplSetStep('opening');
      predStatus('EPL: Thấy trận mở — đang mở form dự đoán (chọn đủ Thắng/Hòa/Thua + Cầu thủ xuất sắc + Bàn thắng)...', 'good');
      renderPredStats();
      return;
    }

    // Nếu người dùng đang đứng sẵn ở tab BIG 6 / TOTW / POTM / TOP SCORER / POTS và trên trang đang có ô trống cần chọn đủ:
    const curEmptySlots = Array.prototype.filter.call(
      document.querySelectorAll('[data-testid="pick-slot"], [class*="slot--empty"], [class*="empty-slot"], [class*="big6-slot"], [class*="totw-slot"]'),
      (s) => visible(s) && !isDisabled(s) && !deadOwnUI(s)
    );
    if (curEmptySlots.length > 0) {
      const guessKey = curEmptySlots.length >= 9 ? 'totw' : curEmptySlots.length >= 4 ? 'big6' : 'potm';
      eplStartSub(guessKey, true);
      return;
    }

    // Nếu tab hiện tại không phải "DỰ ĐOÁN TRẬN", bấm về "DỰ ĐOÁN TRẬN" để quét trận trước
    const matchTab = Array.prototype.find.call(
      document.querySelectorAll('a, button, [role="button"]'),
      (el) => visible(el) && !deadOwnUI(el) && /^(match\s*)?dự\s*đoán\s*trận$/i.test(textOf(el).trim())
    );
    if (matchTab && !eplIsOptionSelected(matchTab) && EPLP.roundsTried === 0) {
      fireClick(matchTab);
      PRED.cooldown = now + 1500;
      return;
    }

    // Nếu bật "Quét hết các Vòng đấu (Vòng 7 / Vòng 8 / Vòng 9...)" -> chuyển sang vòng kế tiếp
    if (S.predAllLeagues) {
      const roundTabs = Array.prototype.filter.call(
        document.querySelectorAll('[class*="round"] a, [class*="round"] button, [class*="week"] a, [class*="tab"] a, a, button'),
        (el) => visible(el) && !deadOwnUI(el) && /^vòng\s*\d+$/i.test(textOf(el).trim())
      );
      if (roundTabs.length > 1) {
        if (EPLP.roundsTried < roundTabs.length) {
          const targetRound = roundTabs[EPLP.roundsTried % roundTabs.length];
          EPLP.roundsTried++;
          fireClick(targetRound);
          PRED.cooldown = now + 1800;
          predStatus('EPL: Đang chuyển sang ' + textOf(targetRound) + ' để quét trận mở (' + EPLP.roundsTried + '/' + roundTabs.length + ')...', '');
          return;
        }
      }
    }

    // Khi đã dự đoán hết các trận mở ở các Vòng -> tự động chạy tiếp chuỗi Dự đoán Vòng (Big 6 đủ 6 đội + TOTW đủ 11 cầu thủ) & Dự đoán Tháng/Giai đoạn!
    if (EPLP.autoSeq === 0) {
      EPLP.autoSeq = 1;
      eplStartSub('big6', true);
      predStatus('EPL: Đã xong các trận mở — tự động chuyển sang chọn đủ 6 đội BIG 6 & 11 cầu thủ TOTW...', 'good');
      return;
    }

    EPLP.roundsTried = 0;
    EPLP.autoSeq = 0;
    predStatus('EPL: Đã dự đoán hết các trận & hạng mục đang mở — tự quét lại sau 60s...', '');
    PRED.cooldown = now + 60000;
  }

  function predTick() {
    if (!HAS_PRED) return;
    // v1.0.8: không đụng popup/trận dự đoán khi người dùng không bật AUTO DỰ ĐOÁN và không chạy pha dự đoán
    if (!S.predOn && !PRED.busy && !(HAS_IC && typeof ICP !== 'undefined' && ICP.mode !== 'idle') && !(HAS_EPL && typeof EPLP !== 'undefined' && EPLP.mode !== 'idle')) return;
    if (isWaitPageLoadOn() && !checkPageReady().ready) return;
    // v2.1.0 CHỐNG XUNG ĐỘT: nhường tuyệt đối khi đang Check NV, đang Mở thẻ, hoặc AUTO SỰ KIỆN FCO đang ở pha khác
    if (MC.running) return;
    if (typeof ORCH !== 'undefined' && ORCH.active && ORCH.phase !== 'pred') return;
    if (S.autoOn && !HAS_QBV) return;
    if (HAS_QBV) {
      if (S.predOn && !S.qbvVote) { S.qbvVote = true; saveS(); syncUI(); }
      return;
    }
    if (HAS_EPL) { eplPredTick(); return; }
    if (HAS_IC) { icPredTick(); return; }
    if (typeof PG !== 'undefined' && PG.blocked && !document.querySelector(PRED_SEL.modal) && !swalPopup()) return;
    const now = Date.now();

    /* ---------- A) ĐANG CHẠY 1 LUỒNG DỰ ĐOÁN ---------- */
    if (PRED.busy) {
      const swal = swalPopup();
      if (swal) {
        const t = textOf(swal);
        if (PRED_STOP_RE.test(t)) { clickSwalOk(swal); stopPred('Dừng dự đoán: ' + t.slice(0, 60), 'bad'); return; }
        if (PRED_NOSTAR_RE.test(t)) {
          S.predStar = false; saveS(); syncPredUI();
          clickSwalOk(swal);
          predAddLog('Hết Ngôi sao hy vọng - tự tắt nhân đôi, dự đoán tiếp không sao.', 'warn');
          predRefill(400); // form vẫn mở -> điền lại rồi gửi, lần này không dùng sao
          return;
        }
        // Site chặn mức cược (tối đa/tối thiểu/bước nhảy/vượt số dư) -> TỰ CHỈNH rồi gửi lại
        const mMax = /tối đa( là)?\s*([\d.,]+)/i.exec(t);
        const mMin = /tối thiểu( là)?\s*([\d.,]+)/i.exec(t);
        const mStep = /chia hết cho\s*([\d.,]+)/i.exec(t);
        if (mMax || mMin || mStep || /vượt quá số điểm/i.test(t)) {
          clickSwalOk(swal);
          PRED.adjust++;
          if (PRED.adjust > 5) { predCloseModal(); predAbort('Không khớp được mức cược với giới hạn của site'); return; }
          if (mMin) { PRED.effPoint = Math.max(1, parseInt(mMin[2].replace(/[.,]/g, ''), 10) || 1); PRED.minBet = Math.max(PRED.minBet || 1, PRED.effPoint); }
          if (mMax) PRED.effPoint = Math.min(PRED.effPoint || S.predPoint, parseInt(mMax[2].replace(/[.,]/g, ''), 10) || 1000000);
          if (mStep) {
            const stp = parseInt(mStep[1].replace(/[.,]/g, ''), 10) || 1;
            PRED.stepBet = Math.max(PRED.stepBet || 1, stp);
            PRED.effPoint = Math.max(stp, Math.floor((PRED.effPoint || S.predPoint) / stp) * stp);
          }
          if (!mMax && !mMin && !mStep) {
            const half = Math.floor((PRED.effPoint || S.predPoint) / 2);
            if (half < 1) { predAbort('Điểm của bạn không đủ để cược trận này'); return; }
            PRED.effPoint = Math.max(1, half);
          }
          predAddLog('Site giới hạn cược -> tự chỉnh còn ' + PRED.effPoint + ' điểm rồi gửi lại...', 'warn');
          predRefill(400); // form vẫn mở -> điền lại với mức cược mới
          return;
        }
        // Popup xác nhận ĐỘI VÔ ĐỊCH (chọn 1 lần không thể thay đổi) -> KHÔNG TỰ BẤM, giao cho bạn
        if (/vô địch/i.test(t) && /(chắc chắn|không thể thay đổi)/i.test(t)) {
          predStatus('Đang chờ BẠN bấm "Xác nhận" chọn đội vô địch trên popup của site (tool không tự chốt!).', 'warn');
          return;
        }
        if (PRED_SKIP_RE.test(t)) { clickSwalOk(swal); predCloseModal(); predAbort('Bỏ qua trận: ' + t.slice(0, 46)); return; }
        if (PRED_CONFIRM_RE.test(t)) {
          const cf = findConfirmIn(swal);
          if (cf) { fireClick(cf); predSetStep('sent'); predStatus('Đã xác nhận cược - chờ kết quả...', ''); }
          return;
        }
        if (PRED_OK_RE.test(t)) {
          clickSwalOk(swal);
          PRED.ok++; PRED.errRun = 0; PRED.tabsTried = -1; PRED.lastEnd = Date.now();
          predAddLog((t || 'Dự đoán thành công!').slice(0, 80), 'good');
          predStatus('Dự đoán thành công #' + PRED.ok + ' - tìm trận tiếp theo...', 'good');
          PRED.busy = false; PRED.step = 'idle';
          PRED.cooldown = Date.now() + 450;
          raw.st(predCloseModal, 120); raw.st(predCloseModal, 450);
          renderPredStats();
          return;
        }
        // Popup khác (thiếu lựa chọn, sai định dạng điểm...) -> OK rồi điền lại
        clickSwalOk(swal);
        PRED.fillMiss++;
        if (PRED.fillMiss > 2) { predCloseModal(); predAbort('Không điền được form dự đoán'); }
        else predRefill(400);
        return;
      }
      const dt = now - PRED.stepAt;
      if (PRED.step === 'opening') {
        const modal = document.querySelector(PRED_SEL.modal);
        if (modal && visible(modal)) {
          if (!PRED.fillStage) {
            const sp2 = PRED_SPEEDS[S.predSpeed] || PRED_SPEEDS.slow;
            PRED.fillStage = 'rate'; PRED.stageTries = 0;
            PRED.fillWait = Date.now() + sp2.open; // chờ form render/hiện ổn định rồi mới chọn
          }
          predFillStage(modal);
          return;
        }
        if (dt > 15000) predAbort('Không mở được form dự đoán');
        return;
      }
      if (PRED.step === 'submitted' && dt > 9000) { predCloseModal(); predAbort('Không có phản hồi sau khi gửi'); return; }
      if (PRED.step === 'sent' && dt > 10000) { predAbort('Không có kết quả sau khi xác nhận'); return; }
      return;
    }

    /* ---------- B) CHỜ QUÉT TRẬN MỚI ---------- */
    if (!S.predOn) return;
    if (now < PRED.cooldown) return;
    if (S.autoOn && now - engine.lastPlay < 1200) return; // nhường engine mở thẻ đang bay
    if (swalPopup()) return; // đang có popup (thưởng/lỗi của mở thẻ) -> chờ xử lý xong
    const modalOpen = document.querySelector(PRED_SEL.modal);
    if (modalOpen && visible(modalOpen)) {
      if (now - PRED.lastEnd < 6000) { predCloseModal(); PRED.cooldown = now + 800; return; }
      predStatus('Bạn đang mở form dự đoán tay - AUTO chờ...', '');
      return;
    }

    // v1.5: TỰ CHECK ĐIỂM TỐI THIỂU TRƯỚC KHI DỰ ĐOÁN - không đủ điểm là TỰ DỪNG
    let startEff = Math.max(1, Math.floor(Number(S.predPoint) || 1));
    const bal = readBalance();
    PRED.bal = bal;
    if (bal != null) {
      const minNeed = Math.max(1, PRED.minBet || 1);
      if (bal <= 0 || bal < minNeed) {
        stopPred('Không đủ điểm tối thiểu để dự đoán (còn ' + fmtN(bal) + ' điểm, cần tối thiểu ' + fmtN(minNeed) + ') - AUTO DỰ ĐOÁN TỰ DỪNG.', 'bad');
        return;
      }
      if (bal < startEff) {
        const stepB = Math.max(1, PRED.stepBet || 1);
        const v = Math.max(minNeed, Math.floor(bal / stepB) * stepB);
        if (v > bal) { stopPred('Không đủ điểm để tiếp tục dự đoán (còn ' + fmtN(bal) + ') - AUTO DỰ ĐOÁN TỰ DỪNG.', 'bad'); return; }
        startEff = v;
        predAddLog('Điểm hiện có ' + fmtN(bal) + ' < mức cược ' + fmtN(S.predPoint) + ' -> tự hạ còn ' + fmtN(v) + ' điểm/trận.', 'warn');
      }
    }
    const btn = findPredictBtn();
    if (btn) {
      fireClick(btn);
      PRED.busy = true; PRED.fillMiss = 0;
      PRED.adjust = 0; PRED.formTries = 0; PRED.fillStage = ''; PRED.stageTries = 0;
      PRED.effPoint = startEff;
      PRED.pickNote = ''; PRED.goalNote = '';
      predSetStep('opening');
      predStatus('Thấy trận mở - đang mở form dự đoán (điền chậm rãi, xác minh đủ mới gửi)...', '');
      renderPredStats();
      return;
    }

    // Không còn nút "dự đoán ngay" trong tab hiện tại
    const phaseBtns = Array.prototype.filter.call(document.querySelectorAll(PRED_SEL.phase), visible);
    const matchPhase = phaseBtns.find((a) => /dự đoán trận/i.test(textOf(a)));
    const anyMatch = document.querySelector('[data-testid="section3-match"], [class*="section3__match"]');
    if (!anyMatch && matchPhase && !/--active_/.test(classOf(matchPhase))) {
      fireClick(matchPhase); // đang kẹt ở tab "đội vô địch" -> về lại "dự đoán trận"
      PRED.cooldown = now + 1500;
      return;
    }
    if (S.predAllLeagues) {
      const tabs = Array.prototype.filter.call(document.querySelectorAll(PRED_SEL.leagueTab), visible);
      const actIdx = tabs.findIndex((t2) => /--active_/.test(classOf(t2)));
      if (tabs.length > 1 && actIdx >= 0) {
        if (PRED.tabsTried < 0) PRED.tabsTried = 0;
        if (PRED.tabsTried >= tabs.length) {
          predStatus('Đã quét hết ' + tabs.length + ' giải, không còn trận mở - quét lại sau 60s...', '');
          PRED.cooldown = now + 60000;
          PRED.tabsTried = -1;
          return;
        }
        fireClick(tabs[(actIdx + 1) % tabs.length]);
        PRED.tabsTried++;
        PRED.cooldown = now + 2000; // đợi danh sách trận của giải mới tải xong
        predStatus('Đổi giải để quét trận mở (' + PRED.tabsTried + '/' + tabs.length + ')...', '');
        return;
      }
    }
    predStatus('Chưa thấy trận nào "dự đoán ngay" - quét lại sau 5s...', '');
    PRED.cooldown = now + 5000;
  }

  /* ---- CHỌN ĐỘI VÔ ĐỊCH (theo bảng chuyên gia hoặc tên bạn nhập) ----
     Chọn 1 lần KHÔNG THỂ thay đổi nên tool CHỈ click chọn giúp - bạn TỰ bấm
     "Xác nhận" trên popup của site để chốt. Tool không bao giờ tự chốt. */
  function pickChampion() {
    if (!HAS_PRED || HAS_IC) { predStatus('Trang này không có lựa chọn đội vô địch dạng CVVN.', 'bad'); return; }
    const want = (S.champTeam || '').trim() || EXPERT.champ;
    const nWant = normName(want);
    // Nếu đang ở phase "dự đoán trận" -> chuyển sang "đội vô địch" trước
    const phases = Array.prototype.filter.call(document.querySelectorAll(PRED_SEL.phase), visible);
    const champPhase = phases.find((a) => /vô địch/i.test(textOf(a)));
    if (champPhase && !/--active_/.test(classOf(champPhase))) {
      fireClick(champPhase);
      predStatus('Đã chuyển sang tab "ĐỘI VÔ ĐỊCH" - đợi danh sách đội hiện ra rồi bấm lại nút này.', 'warn');
      return;
    }
    const rows = Array.prototype.filter.call(document.querySelectorAll('[class*="team-pick"]'), visible)
      .filter((r) => textOf(r).length > 1);
    let hit = null;
    for (const r of rows) {
      if (nameMatch(normName(textOf(r)), nWant)) { hit = r; break; }
    }
    if (!hit) {
      predStatus('Không thấy đội "' + want + '" trong danh sách. Hãy chọn đúng giải (tab giải đấu) rồi thử lại.', 'bad');
      predAddLog('Không tìm thấy đội vô địch "' + want + '" trong danh sách.', 'bad');
      return;
    }
    const clickTarget = hit.querySelector('[class*="radio"]') || hit.querySelector('a, [role="button"]') || hit;
    fireClick(clickTarget);
    predAddLog('Đã click chọn "' + want + '" vô địch. BẠN TỰ bấm "Xác nhận" trên popup site (không thể thay đổi sau khi chốt).', 'warn');
    predStatus('Đã chọn "' + want + '" — bấm Xác nhận trên popup của site để chốt (KHÔNG THỂ thay đổi).', 'warn');
  }

  function togglePred() {
    if (!HAS_PRED) {
      predStatus('Trang này không có khu dự đoán.', 'bad');
      return;
    }
    if (HAS_QBV) {
      if (S.predOn || S.qbvVote) {
        S.qbvVote = false; QBV.manualRun = false;
        stopPred('Đã tắt AUTO BÌNH CHỌN QBV.', '');
        syncUI();
      } else {
        S.predOn = true; S.qbvVote = true; saveS();
        syncUI(); syncPredUI();
        predStatus('AUTO BÌNH CHỌN QBV 2026 đang chạy: Chọn đủ 10 cầu thủ TOP 10 trước -> TOP 3 -> Đề cử phụ...', 'good');
        predAddLog('Bật AUTO Bình Chọn QBV 2026 | Chọn đủ 10 cầu thủ TOP 10: ' + qbvWantTop10().slice(0, 10).join(', ') + ' | TOP 3: ' + qbvWantTop3().join(' > '), 'info');
      }
      return;
    }
    if (S.predOn) {
      stopPred('Đã tắt AUTO DỰ ĐOÁN.', '');
    } else {
      // v2.1.0 CHỐNG XUNG ĐỘT: bật Dự đoán thì tự tắt Mở thẻ để không tranh popup/nút bấm
      if (S.autoOn && !HAS_QBV) {
        try { stopAuto('Tự nhường luồng cho Dự đoán (chống xung đột).', 'info'); } catch (eX1) {}
      }
      S.predOn = true; saveS();
      PRED.busy = false; PRED.step = 'idle';
      PRED.tabsTried = -1; PRED.cooldown = 0; PRED.errRun = 0;
      PRED.adjust = 0; PRED.effPoint = Math.max(1, Math.floor(Number(S.predPoint) || 1));
      if (HAS_IC) { ICP.autoSeq = 0; ICP.mode = 'idle'; ICP.step = ''; ICP.sideIdx = 0; }
      if (HAS_EPL) { EPLP.mode = 'match'; EPLP.step = 'scan'; EPLP.roundsTried = 0; }
      syncPredUI();
      if (HAS_EPL) {
        predStatus('AUTO DỰ ĐOÁN EPL 26/27 đang chạy — quét trận + Man of the Match...', 'good');
        predAddLog('Bật Dự đoán EPL 26/27 | Cược ' + S.predPoint + ' điểm/trận', 'info');
      } else if (HAS_IC) {
        predStatus('AUTO DỰ ĐOÁN đang chạy - quét trận, dự đoán phụ & Bộ Tứ...', 'good');
        predAddLog('Bật Dự đoán ' + SITE_NAME + ' | Cược ' + S.predPoint + ' điểm/trận', 'info');
      } else {
        predStatus('AUTO DỰ ĐOÁN đang chạy - quét trận mở...', 'good');
        predAddLog('Bật Dự đoán | Cược ' + S.predPoint + ' điểm/trận', 'info');
      }
    }
  }

  function doTick() {
    engine.tickTimer = raw.st(doTick, 90); // v2.1.0 TURBO: 90ms (~11 tick/s)
    const now = Date.now();
    // v2.2.0: Chắc chắn web đã tải xong hoàn toàn mới chạy bất kỳ bước nào
    if (isWaitPageLoadOn()) {
      const pr = checkPageReady();
      if (!pr.ready) {
        if (now - (PAGE_READY.lastUiAt || 0) >= 350) {
          PAGE_READY.lastUiAt = now;
          const ql = document.getElementById('fco-ss-quest');
          if (ql && !MC.done) ql.textContent = 'Chờ tải web: ' + pr.reason;
          if (S.autoOn) setStatus('Chờ web tải xong: ' + pr.reason, '');
        }
        return;
      }
    }
    const allowAutoWork = isAutoWorkAllowed();
    const allowOrchStart = isOrchRunningNow();
    if (IS_NCSS_TPL && allowAutoWork) {
      try { ncssKillTour(); } catch (eKT0) {}
    }
    // v2.1.0 CHỐNG XUNG ĐỘT TUYỆT ĐỐI: khi đang Dự đoán hoặc AUTO SỰ KIỆN FCO đang ở pha Dự đoán/Chuyển web -> nhường hoàn toàn
    if (S.predOn && !HAS_QBV) return;
    if (typeof ORCH !== 'undefined' && ORCH.active && (ORCH.phase === 'pred' || ORCH.phase === 'switch' || ORCH.phase === 'nav')) return;
    // v1.0.7 FIX GỐC: chỉ chạy onboarding / vote / popupGate / cvfTick khi AUTO hoặc AUTO SỰ KIỆN FCO đang BẬT!
    if (allowAutoWork) {
      let legendsHandled = false;
      try { legendsHandled = legendsTick(now) === true; } catch (e2L) { console.error('[FCO legendsTick]', e2L); }
      if (legendsHandled) return;
      let eplTeamHandled = false;
      try { eplTeamHandled = eplTeamTick(now) === true; } catch (e2E) { console.error('[FCO eplTeamTick]', e2E); }
      if (eplTeamHandled) return;
      let totyVoteHandled = false;
      try { totyVoteHandled = totyVoteTick(now) === true; } catch (e2TV) { console.error('[FCO totyVoteTick]', e2TV); }
      if (totyVoteHandled) return;
      let qbvHandled = false;
      try { qbvHandled = qbvVoteTick(now) === true; } catch (e2V) { console.error('[FCO qbvVoteTick]', e2V); }
      if (qbvHandled) return;
      let pgState = null;
      try { pgState = popupGateTick(now); } catch (ePG) { console.error('[FCO popupGate]', ePG); }
      if (pgState === 'hit' || pgState === 'dead') { markProgress(); return; }
    }
    // v1.9.39/v1.1.0 TCSS & THĂNG CẤP: engine riêng - CHỈ bấm "Chơi miễn phí", chặn FC/MC + mọi modal nguy hiểm
    if (IS_TCSS_TPL) {
      try { tcssTick(now); } catch (e2T) { console.error('[FCO tcssTick]', e2T); }
      return;
    }
    if (IS_NCSS_TPL) {
      try { ncssTick(now); } catch (e2N) { console.error('[FCO ncssTick]', e2N); }
      return;
    }
    if (HOST === 'skht.fconline.garena.vn' && allowAutoWork) {
      try { skwTick(now); } catch (e2S) { console.error('[FCO skwTick]', e2S); }
    }
    if (allowAutoWork) {
      try { cvfTick(now); } catch (e2C) { console.error('[FCO cvfTick]', e2C); }
    }
    if (!S.autoOn && allowOrchStart) {
      const ppE = findPopup();
      if (ppE && visible(ppE)) {
        const ptxtE = textOf(ppE);
        const isRewardE = isSafeRewardPopup(ptxtE, ppE);
        if (STOP_RE.test(ptxtE) || isSafeAutoDismissPopup(ptxtE, ppE) || isRewardE) {
          SKW.endClean = SKW.endClean || { at: 0, n: 0, el: null, seenAt: 0 };
          if (SKW.endClean.el !== ppE) { SKW.endClean = { at: 0, n: 0, el: ppE, seenAt: now }; }
          if (isRewardE && ptxtE && !ppE.__fcoHistLogged) {
            try { extractPopupRewards(ppE, true); } catch (eER) {}
          }
          const minDelayE = isRewardE ? 260 : 0;
          if ((now - (SKW.endClean.seenAt || 0)) >= minDelayE && (now - SKW.endClean.at) >= 380 && SKW.endClean.n < 6) {
            SKW.endClean.at = now;
            const cfE = findConfirmIn(ppE);
            try { console.info('[FCO popup-cuoi] ' + ptxtE.replace(/\s+/g, ' ').slice(0, 80) + ' | nut xac nhan: ' + (cfE ? 'CO - da bam' : 'fallback close')); } catch (eP) {}
            if (SKW.endClean.n === 0) {
              engine.popups++;
              engine.spinLockUntil = 0;
              markProgress();
              if (isRewardE && ptxtE && ptxtE !== (engine.log[0] && engine.log[0].text)) {
                addLog(ptxtE.slice(0, 90), 'prize');
              }
              renderStats();
            }
            SKW.endClean.n++;
            if (cfE && SKW.endClean.n <= 4) fireClick(cfE);
            else pgClosePopup(ppE);
          }
        }
      } else {
        SKW.endClean = null; // popup biến mất -> reset quota cho popup kế
      }
    }
    // v1.9.6: AUTO THEO LƯỢT — CÓ lượt -> tự BẬT AUTO; HẾT lượt -> TẮT NGAY LẬP TỨC
    // (thay chức năng cũ "Tự bật AUTO khi vào trang" - không còn bật mù khi trang vừa mở)
    // v1.9.10: ÁP DỤNG CẢ IC26 (sửa lại quyết định v1.9.8 sau phản hồi "IC26 làm gì có
    // chức năng tự check lượt tự quay giống các web kia"): web CÓ ô "Lượt sút: N" - đã
    // mổ bundle mới index-BypPUgNc.js, _san__actions__update span vẫn đọc chuẩn -> chạy
    // GIỐNG HỆT mọi web: còn lượt tự bấm Chơi, về 0 tắt ngay.
    const orchInLoopWait = (typeof ORCH !== 'undefined' && ORCH.phase === 'loop_wait');
    const orchAllowsAutoTurns = !orchInLoopWait && !(typeof ORCH !== 'undefined' && ORCH.active && ORCH.phase !== 'cards');
    const authNow = siteAuthState();
    const authBlocksAutoTurns = (authNow === 'out') || (authNow === 'unknown' && (now - PAGE_BOOT_AT) < 1400);
    if (S.autoTurns && S.turnCheck && !engine.reloading && !MC.running && !S.predOn && orchAllowsAutoTurns && !authBlocksAutoTurns) {
      const trG = readTurns();
      let noTurnsG = trG.found && trG.n !== null && trG.n <= 0;
      if (HOST === 'vqtg.fconline.garena.vn') {
        noTurnsG = (trG.found && trG.n !== null) ? (trG.n <= 0 && !S.vqtgPaid) : false;
      }
      if (noTurnsG) {
        engine.noTurnHoldUntil = now + 600000;
        // v2.2.2: Nếu popup kết quả đang mở sẵn, để handler mở thẻ đóng/ghi lịch sử xong rồi mới tắt AUTO
        const openPopNow = findPopup();
        const holdingForPopup = !!(openPopNow && visible(openPopNow));
        if (S.autoOn && !MC.running && HOST !== 'skht.fconline.garena.vn' && !holdingForPopup && (now - (engine.manualStartAt || 0)) >= 2200) {
          stopAuto('Hết lượt (còn: ' + trG.n + ') — Mở thẻ tắt ngay.', 'bad');
        }
      } else {
        if (trG.found && trG.n !== null && trG.n > 0) engine.noTurnHoldUntil = 0;
        const pgHold = (typeof PG !== 'undefined' && PG.holdUntil) ? PG.holdUntil : 0;
        if (!S.autoOn && allowOrchStart && now >= (engine.gateAt || 0) && now >= (engine.noTurnHoldUntil || 0) && now >= pgHold) {
          engine.gateAt = now + 2500;
          if (findPlay()) {
            startAuto('Còn lượt' + (trG.found && trG.n !== null ? ' (' + trG.n + ')' : '') + ' — tự bật Mở thẻ.');
          }
        }
      }
    }
    if (!S.autoOn) return; // (đã xử lý noResume ở trên)
    if (authNow === 'out' && (NET.authState === 'out' || (now - PAGE_BOOT_AT) >= 3500)) {
      stopAuto('Trang chưa đăng nhập — dừng mở thẻ để tránh lặp auth.garena.com.', 'warn');
      return;
    }
    if (!engine.lastProgress) markProgress();
    // v1.9.41: hết lượt (AUTO theo lượt) -> DỪNG HẲN, không tự bật lại khi popup đóng.
    // (yêu cầu: "tắt hết nhưng vẫn luôn giữ auto đến khi hết lượt")
    if (typeof PG !== 'undefined' && S.autoTurns && S.turnCheck) {
      try {
        const trEnd = readTurns();
        if (trEnd.found && trEnd.n !== null && trEnd.n <= 0) PG.noResume = true;
        else if (trEnd.found && trEnd.n !== null && trEnd.n > 0) PG.noResume = false;
      } catch (ePG16) {}
    }

    // --- Giới hạn số lượt ---
    if (S.maxOpens > 0 && engine.opens >= S.maxOpens) {
      stopAuto('Đã đạt giới hạn ' + S.maxOpens + ' lượt — AUTO tắt.', 'bad');
      return;
    }

    // --- 1) BẢNG NHIỆM VỤ ("Tiến độ nhiệm vụ") đang mở -> BẤM X ĐỂ ĐÓNG, TUYỆT ĐỐI KHÔNG RELOAD (v1.6) ---
    const board = missionBoardScope();
    if (board) {
      markProgress();            // bảng NV đang mở KHÔNG phải trang đơ -> không tính idle
      engine.popupRepeat = 0;    // không cho bảng NV làm tăng bộ đếm "popup kẹt"
      const ms = readMissionSpins();
      if (ms) {
        DAY.mx = ms.x; DAY.my = ms.y; saveDay();
        if (ms.y > 0 && ms.x >= ms.y) setQuestDone(true, '(bảng NV ' + ms.x + '/' + ms.y + ' lượt)');
      }
      if (!MC.running) {         // khi MC đang chạy, MC tự quản lý bảng của nó
        if (!board.__fcoSeen) board.__fcoSeen = now;
        if (now - board.__fcoSeen >= 3500 && (board.__fcoTries || 0) < 5) {
          closeMissionBoard();
          board.__fcoTries = (board.__fcoTries || 0) + 1;
          setStatus('Bảng nhiệm vụ đang mở - tool bấm X để đóng (KHÔNG reload trang)...', '');
        } else if ((board.__fcoTries || 0) >= 5 && !board.__fcoGaveUp) {
          board.__fcoGaveUp = true;
          addLog('Không tự đóng được bảng nhiệm vụ - bạn bấm X giúp. Tool sẽ KHÔNG reload trang.', 'warn');
        }
      }
      return; // không bấm mở thẻ khi bảng NV che màn hình
    }
    // v1.9.37 SESSION-DEAD (moi web): kiem tra TRUOC return cua engine du doan - popup het phien
    // phai reload ngay, khong de ket khi dream/pred dang chay.
    const deadPre = findPopup();
    if (deadPre && isDeadSessionText(textOf(deadPre))) { deadFire(deadPre); return; } // v1.9.38: dùng deadFire (đếm riêng 4/10 phút + bấm XÁC NHẬN)
    if (S.predOn && PRED.busy) return; // luồng DỰ ĐOÁN (CVVN/EPL) đang chiếm quyền xử lý popup
    if (HAS_EPL && typeof EPLP !== 'undefined' && EPLP.mode !== 'idle') return; // v1.9.46: engine dự đoán EPL đang chạy
    if (HAS_IC && ICP.mode !== 'idle') return; // v1.9.4: engine dự đoán IC26 đang chạy - popup do nó quản lý (xác nhận/lỗi/Thành công)
    // v1.9.9 TYPHU: modal THÔNG TIN do USER mở (Hướng dẫn/Lịch sử/Siêu sao/Thẻ Khí Vận...) -
    // tool TẠM DỪNG (không bấm gì dưới modal, không tính đơ, KHÔNG reload) tới khi bạn đóng.
    if (HOST === 'typhu.fconline.garena.vn') {
      const tyInfo = document.querySelector('.modal-rule, .modal-guide, .modal-history, .modal-period-history, .modal-player, .modal-card-special');
      if (tyInfo && visible(tyInfo)) {
        markProgress();
        engine.popupRepeat = 0;
        setStatus('Modal thông tin đang mở (Hướng dẫn/Lịch sử/Siêu sao...) - tool tạm dừng, đóng modal để AUTO chạy tiếp.', '');
        return;
      }
    }
    const popup = findPopup();
    if (popup) {
      const ptext = textOf(popup);
      // v1.9.39 TCSS SAFETY: tcssTick đã xử lý mọi ReactModal + Swal của TCSS. Nếu còn
      // popup lạ tới đây -> KHÔNG tự bấm bất kỳ nút nào (có thể là xác nhận quay FC/MC).
      if (IS_TCSS_TPL) {
        markProgress();
        engine.popupRepeat = 0;
        setStatus(TCSS_TAG + ': popup lạ đang mở - tool KHÔNG tự bấm (tránh xác nhận FC/MC). Bạn tự xử lý.', 'warn');
        return;
      }
      // v1.9.44 QBV SAFETY: sự kiện không có FC/MC nhưng ĐIỂM và PHIẾU là tài nguyên thật.
      // Swal xác nhận BÌNH CHỌN (tiêu phiếu) và ĐỔI QUÀ (tiêu điểm) cũng có nút "Xác nhận"
      // y hệt popup thưởng -> auto-confirm mù = tiêu tài nguyên của user. Chỉ nhận popup
      // KẾT QUẢ (.result-reward / spin-reward) và toast; còn lại nhường user.
      if (HOST === 'qbv.fconline.garena.vn') {
        const isReward = !!(popup.querySelector('.result-reward, .spin-reward__item, .spin-reward__frame') ||
                            popup.querySelector('[class*="result-reward"], [class*="spin-reward"]'));
        const isToast = /popup-toast|overlay-toast/.test(classOf(popup));
        if (!isReward && !isToast) {
          markProgress();
          engine.popupRepeat = 0;
          // PHẢI return: nếu để rơi xuống dưới, findConfirmIn() sẽ bấm "Xác nhận" của swal
          // bình chọn/đổi quà = tiêu PHIẾU/ĐIỂM thật của user. Chờ user tự xử lý.
          if (now - (engine.qbvWarnAt || 0) >= 8000) {
            engine.qbvWarnAt = now;
            setStatus('QBV: popup xác nhận (bình chọn/đổi quà) - tool KHÔNG tự bấm. Bạn tự xác nhận.', 'warn');
          }
          return;
        }
      }

      // v1.6: đếm theo ELEMENT popup - cùng 1 popup dù text có thay đổi vẫn tính là 1 popup
      if (popup !== engine.lastPopupEl) {
        engine.lastPopupEl = popup;
        engine.popupSeenAt = now;
        engine.popupRepeat = 0;
      } else {
        engine.popupRepeat++;
      }
      engine.lastPopupText = ptext;
      // v1.9.37 SESSION-DEAD (moi web, ke ca khi AUTO dang chay): popup het phien -> reload
      // NGAY de dang nhap lai (reload -> auth.garena.com tu dang nhap -> quay lai trang),
      // khong cho popup ket 40 tick, khong stopAuto oan.
      if (isDeadSessionText(ptext)) {
        deadFire(popup); // v1.9.38: đếm riêng 4/10 phút + bấm XÁC NHẬN trước khi tải lại
        return;
      }
      // v1.6: nâng ngưỡng 10 tick (~1.5s - QUÁ GẮT, gây reload oan khi popup chưa kịp đóng)
      // lên 40 tick (~6s). Popup bình thường sẽ được bấm OK trong 300ms nên không bao giờ chạm ngưỡng.
      if (engine.popupRepeat >= 40) {
        engine.popupRepeat = 0;
        if (S.autoReload) {
          scheduleReload('Popup bị kẹt quá lâu - trang có thể đã đơ');
        } else {
          stopAuto('Popup bị kẹt quá lâu (có thể lỗi) - AUTO tắt. Nội dung: ' + ptext.slice(0, 60));
        }
        return;
      }

      // Dừng nếu báo hết lượt / khóa sự kiện
      if (STOP_RE.test(ptext)) {
        const cf = findConfirmIn(popup);
        if (cf) fireClick(cf);
        // v1.9.6 SKHT: "hết lượt" của TUẦN hiện tại -> KHÔNG tắt AUTO, để skwTick giữ nguyên
        // tuần (v1.9.39: tuần tự, không nhảy cóc) và chờ lượt mới.
        if (HOST === 'skht.fconline.garena.vn' && /hết lượt|không có lượt|giới hạn lượt|hết quà|nhận hết quà|quay lại vào ngày mai/i.test(ptext)) {
          if (/hết quà|nhận hết quà|quay lại vào ngày mai/i.test(ptext)) {
            try { skwOnNoMore(); } catch (eNM) {}
            setStatus('SKHT: server báo hết quà — xem trạng thái tuần bên dưới.', 'warn');
          } else {
            setStatus('SKHT: hết lượt toàn cục — giữ nguyên tuần đang chơi, chờ lượt...', 'warn');
          }
          return;
        }
        // v1.9.14: popup báo HẾT LƯỢT -> GIA HẠN hold chống cổng "có lượt tự bật" (10 phút).
        // Chặn đúng vòng: dừng vì popup hết lượt -> ô số lượt đọc không được -> cổng tự bật
        // lại sau 4s -> bấm lại -> popup lại... lặp vô tận (bệnh "EPL không dừng khi hết lượt").
        if (/hết lượt|không có lượt|không đủ lượt|hết số lượt|giới hạn lượt/i.test(ptext)) { // v1.9.28: + giới hạn lượt
          engine.noTurnHoldUntil = Date.now() + 600000;
        }
        stopAuto('Dừng: ' + ptext.slice(0, 70));
        return;
      }

      // Popup xác nhận ĐỘI VÔ ĐỊCH (chọn 1 lần không thể thay đổi) -> tool KHÔNG tự bấm
      if (/vô địch/i.test(ptext) && /(chắc chắn|không thể thay đổi)/i.test(ptext)) {
        engine.popupRepeat = 0; // popup chờ bạn quyết định -> KHÔNG tính là kẹt
        setStatus('Đang chờ BẠN bấm "Xác nhận" chọn đội vô địch trên popup của site (tool không tự chốt lựa chọn không thể thay đổi).', 'warn');
        return;
      }
      // v2.1.4 SAFETY: Tuyệt đối KHÔNG tự bấm "Xác nhận" trên popup tiêu FC/MC, quay trả phí, đổi quà/điểm hay bình chọn phiếu
      if (PG_DANGER_CONFIRM_RE.test(ptext) && !(HOST === 'typhu.fconline.garena.vn' && /chọn quà/i.test(ptext) && S.tyAutoGift)) {
        engine.popupRepeat = 0;
        markProgress();
        setStatus('Popup xác nhận tiêu FC/MC hoặc đổi quà — tool KHÔNG tự bấm để bảo vệ tài nguyên.', 'warn');
        return;
      }

      // Ghi nhận phần thưởng + lưu lịch sử (v2.0.3: nếu tick 0 popup mới mount chưa đổ tên thẻ thì tick sau vẫn tiếp tục đọc tới khi lưu xong!)
      if (ptext && engine.popupRepeat === 0) {
        engine.popups++;
        engine.deadClickStreak = 0;
        engine.eplBallSince = 0;
        engine.spinLockUntil = 0;
        markProgress();
        if (ptext !== (engine.log[0] && engine.log[0].text)) {
          addLog(ptext.slice(0, 90), 'prize');
        }
      }
      if (ptext && !popup.__fcoHistLogged && !/chắc chắn với dự đoán|dự đoán thành công|vô địch/i.test(ptext)) {
        extractPopupRewards(popup);
      }
      renderStats();

      // v1.8: VQTG - popup quà "Chúc mừng..." là ReactModal KHÔNG có nút xác nhận
      // -> click overlay (hoặc ESC) để đóng, tránh bị coi là "popup kẹt" -> reload oan
      const vqGift = (popup.classList && popup.classList.contains('modal-received-gift')) ? popup : popup.querySelector('.modal-received-gift');
      if (HOST === 'vqtg.fconline.garena.vn' && vqGift) {
        if (now - engine.popupSeenAt >= 400) {
          const ov = vqGift.closest('[class*="ReactModal__Overlay"]');
          if (ov) {
            fireClick(ov);
            if (engine.popupRepeat > 0 && engine.popupRepeat % 8 === 0) sendEsc(); // ESC dự phòng mỗi ~1.2s
          } else sendEsc();
        }
        return;
      }

      // v1.9.9 TYPHU - 3 loại popup quà của vòng quay Monopoly (đều là ReactModal portal):
      // (a) THẺ CƠ HỘI .modal-drap-gift: modal BẮT BUỘC chọn 1 trong 2 gói quà
      //     (shouldCloseOnOverlayClick:false + shouldCloseOnEsc:false - KHÔNG đóng được!,
      //     mổ bundle index-B7JhPYhU: onRequestClose trả false). 2 nút a.btn "Chọn quà"
      //     -> swal xác nhận "Bạn có chắc chắn chọn quà này không?" (nút .swal2-confirm
      //     "Xác nhận" - nhánh generic phía dưới xử lý) -> swal "chọn quà thành công" -> xong.
      //     Nếu bạn TẮT tyAutoGift: tool dừng, chờ bạn tự chọn (không tính kẹt).
      const tyDrap = (popup.classList && popup.classList.contains('modal-drap-gift')) ? popup : popup.querySelector('.modal-drap-gift');
      if (HOST === 'typhu.fconline.garena.vn' && tyDrap) {
        if (!S.tyAutoGift) {
          engine.popupRepeat = 0;
          setStatus('THẺ CƠ HỘI: chọn 1 trong 2 gói quà - tool đang chờ BẠN chọn (bật lại "Tự chọn quà" trong panel nếu muốn tự động).', 'warn');
          return;
        }
        if (now - engine.popupSeenAt >= 600 && now - (engine.tyGiftAt || 0) >= 2500) {
          let pick = null;
          tyDrap.querySelectorAll('a.btn').forEach((o) => {
            if (!pick && visible(o) && !isDisabled(o) && /chọn quà/i.test(textOf(o))) pick = o;
          });
          if (pick) {
            fireClick(pick);
            engine.tyGiftAt = now;
            setStatus('THẺ CƠ HỘI: tự chọn gói quà đầu tiên -> bấm Xác nhận... (đổi gói: tắt "Tự chọn quà" trong panel)', 'good');
          }
        }
        return;
      }
      // (b) JACKPOT .modal-jackpot (Giải phụ/Giải đặc biệt): TYPHU có button.confetti, BILAC chỉ có onRequestClose (overlay/ESC)
      const tyJp = (popup.classList && popup.classList.contains('modal-jackpot')) ? popup : popup.querySelector('.modal-jackpot');
      if ((HOST === 'typhu.fconline.garena.vn' || HOST === 'bilac.fconline.garena.vn') && tyJp) {
        if (now - engine.popupSeenAt >= 360) {
          const cb2 = tyJp.querySelector('button.confetti');
          if (HOST === 'typhu.fconline.garena.vn' && cb2 && !cb2.disabled) {
            fireClick(cb2);
          } else {
            const ovJp = tyJp.closest('[class*="ReactModal__Overlay"]');
            if (ovJp && engine.popupRepeat % 2 === 0) fireClick(ovJp);
            else sendEsc();
          }
        }
        return;
      }
      // (c) QUÀ THƯỜNG .modal-received-gift / .modal-received-gifts (TYPHU & BILAC): KHÔNG có nút đóng ->
      //     đóng qua click overlay (onRequestClose) + ESC dự phòng (BILAC chỉ cập nhật free_spin trong onAfterClose!)
      const tyGift = (popup.classList && /modal-received-gifts?$/.test(classOf(popup))) ? popup : popup.querySelector('.modal-received-gift, .modal-received-gifts');
      if ((HOST === 'typhu.fconline.garena.vn' || HOST === 'bilac.fconline.garena.vn') && tyGift) {
        if (HOST === 'bilac.fconline.garena.vn' && /lịch sử/i.test(textOf(tyGift)) && !/chúc mừng|bạn đã nhận được/i.test(textOf(tyGift))) {
          return;
        }
        if (now - engine.popupSeenAt >= 360) {
          const ov = tyGift.closest('[class*="ReactModal__Overlay"]');
          if (ov) {
            fireClick(ov);
            if (engine.popupRepeat > 0 && engine.popupRepeat % 4 === 0) sendEsc();
          } else sendEsc();
        }
        return;
      }

      // v1.6: chờ popup tồn tại tối thiểu 300ms mới bấm xác nhận -> site kịp điền đủ
      // nội dung/thẻ vào popup (tránh bấm vào popup trắng), vẫn cực nhanh so với animation thật.
      const cf = findConfirmIn(popup);
      // v1.9.34 FCPRO-STABLE: bam Xac nhan theo nhip (tranh spam click moi tick 150ms
      // gay double-handle khi animation cham) + Esc du phong khi popup ket.
      if (cf && now - engine.popupSeenAt >= 300 && (engine.popupRepeat < 3 || engine.popupRepeat % 4 === 0)) { fireClick(cf); markProgress(); }
      if (!cf && engine.popupRepeat > 0 && engine.popupRepeat % 20 === 0) sendEsc();
      return;
    }

    // --- 2) ĐỌC SỐ LƯỢT TRÊN TRANG: CÒN LƯỢT MỚI QUAY ---
    const tr = readTurns();
    let noTurns = false;
    if (S.turnCheck && tr.found && tr.n !== null) {
      if (tr.n !== engine.lastTurnCount) {
        engine.lastTurnCount = tr.n;
        engine.deadClickStreak = 0;
        engine.eplBallSince = 0;
        markProgress(); // số lượt thay đổi = trang đang sống
      }
      noTurns = tr.n <= 0;
    }
    // v1.8: VQTG - lượt quay = lượt MIỄN PHÍ đọc từ nút "Có X lượt M.Phí".
    // Nút vắng mặt hoặc =0 mà KHÔNG bật quay trả phí -> coi như hết lượt: CHỜ,
    // KHÔNG bấm gì, KHÔNG reload (tuyệt đối không tự tiêu FC/MC của bạn).
    if (HOST === 'vqtg.fconline.garena.vn') {
      if (tr.found && tr.n !== null) noTurns = tr.n <= 0 && !S.vqtgPaid;
      else if (!tr.found) noTurns = !S.vqtgPaid;
    }

    if (noTurns) {
      engine.deadClickStreak = 0;
      engine.eplBallSince = 0;
      // v1.6: KHÔNG quét NV lặp nữa (nguyên nhân spam "mở nhận nhiệm vụ"). NV đã được
      // check ĐÚNG 1 LẦN lúc vào trang (MC). Hết lượt chỉ chờ + nhắc reload để check lại.
      setStatus('Hết lượt (còn: 0) — ' + (MC.running ? 'đang check NV (1 lần khi vào trang)...'
        : MC.done ? 'tool đã check NV 1 lần lúc vào trang; F5 để check lại NV.'
        : 'bật ô "Tự check NV" rồi F5 để tool check NV.'), '');
      return; // đang chờ lượt -> KHÔNG tính là đơ, KHÔNG quét NV lặp
    }

    // --- 4) Bấm nút MỞ THẺ ---
    // v1.9.39 SKHT: SKW quyết định tuần/chờ lượt -> KHÔNG bấm mở thẻ khi chưa sẵn sàng.
    if (HOST === 'skht.fconline.garena.vn' && SKW.blockSpin) {
      markProgress(); // SKW đang điều phối/chờ lượt = trang sống, không autoReload
      return;
    }
    // v1.9.39/v1.1.0 TCSS & THĂNG CẤP: tcssTick là nơi DUY NHẤT được bấm nút quay (chỉ free) - generic không bấm
    if (IS_TCSS_TPL) {
      markProgress();
      return;
    }
    // v2.1.6 EPL: chờ bóng đang rung/bay xong thay vì spam click CHƠI 1 LẦN; nếu bóng treo > 7s thì tự tải lại trang
    if (HOST === 'epl.fconline.garena.vn') {
      if (isEplSpinningDom()) {
        if (!engine.eplBallSince) engine.eplBallSince = now;
        const ballStuckMs = now - engine.eplBallSince;
        if (ballStuckMs >= 7000) {
          engine.eplBallSince = 0;
          if (S.autoReload) {
            scheduleReload('EPL: hiệu ứng bắn bóng bị treo > 7s -> tự tải lại trang');
          } else {
            setStatus('EPL: bóng đang bị treo > 7s — hãy F5 trang để quay tiếp.', 'warn');
          }
        } else {
          markProgress();
        }
        return;
      } else {
        engine.eplBallSince = 0;
      }
    }
    if (now - engine.lastPlay >= Math.max(100, Number(S.delay) || 400)) {
      // Không bao giờ bấm xuyên qua overlay ReactModal / Swal đang che màn hình (kể cả khi đang đóng .swing-out-top-bck)
      if (hasBlockingOverlay()) { markProgress(); return; }
      // Chặn double-click khi API spin đang bay hoặc ALLSTAR/IC26/FCPRO/EPL đang thực hiện cú sút (tránh kích nhánh hủy hoặc g=true!)
      if ((NET.spinInFlight || 0) > 0) { markProgress(); return; }
      if ((HAS_IC || HOST === 'epl.fconline.garena.vn') && now < (engine.spinLockUntil || 0)) {
        if (HOST === 'epl.fconline.garena.vn' && (NET.lastSpinResAt || 0) > engine.lastPlay && !isEplSpinningDom()) {
          engine.spinLockUntil = 0;
        } else {
          markProgress();
          return;
        }
      }
      const play = findPlay();
      if (play) engine.everSawPlay = true;
      if (play && !isDisabled(play)) {
        // v1.9.34 FCPRO-STABLE: kiem tra lai ngay truoc click (chong race site disable
        // nut giua chung khi bong dang bay/animation skip cham 1 tick).
        if (!visible(play) || isDisabled(play) || offLimits(play)) { markProgress(); return; }

        // v2.1.6 PHÁT HIỆN NÚT QUAY BỊ ĐƠ (đặc biệt trên EPL khi React state g=true nhưng nút <a> không có class disabled)
        const curTurnsPlay = (tr.found && tr.n !== null) ? tr.n : null;
        if (engine.lastPlay > 0 && now - engine.lastPlay >= 1100) {
          const hadRealEffect = (
            engine.popups !== engine.lastPlayPopups ||
            (NET.lastSpinReqAt || 0) >= engine.lastPlay - 50 ||
            (curTurnsPlay !== null && engine.lastPlayTurns !== null && curTurnsPlay !== engine.lastPlayTurns)
          );
          if (hadRealEffect) {
            engine.deadClickStreak = 0;
          } else if (curTurnsPlay === null || curTurnsPlay > 0) {
            engine.deadClickStreak = (engine.deadClickStreak || 0) + 1;
            if (engine.deadClickStreak >= 4) {
              engine.deadClickStreak = 0;
              if (S.autoReload) {
                scheduleReload('Nút quay không phản hồi 4 lần liên tiếp (còn ' + (curTurnsPlay != null ? curTurnsPlay : '?') + ' lượt) -> tự tải lại trang');
                return;
              }
            }
          }
        }
        engine.lastPlayTurns = curTurnsPlay;
        engine.lastPlayPopups = engine.popups;
        engine.lastPlaySpinReq = NET.lastSpinReqAt || 0;

        fireClick(play);
        try { animBurst(1200); } catch (eABp) {}
        // v2.1.6: KHÔNG trừ lạc quan NET.turns xuống 0 trước khi server xác nhận lượt cuối (tránh thoát pha mở thẻ sớm!)
        if (NET.turns !== null && NET.turns > 1) NET.turns = NET.turns - 1;
        if ((engine.deadClickStreak || 0) < 2) {
          engine.opens++;
          DAY.opens++; saveDay();
          markProgress();
          clearReloadGuard(); // mở thành công = trang khỏe, reset bộ đếm reload
        }
        engine.lastPlay = now;
        if (HAS_IC) {
          engine.spinLockUntil = now + (S.animAll ? 1400 : 3200);
        } else if (HOST === 'epl.fconline.garena.vn') {
          engine.spinLockUntil = now + (S.animAll ? 950 : 2200);
        }
        setStatus(
          (engine.deadClickStreak || 0) >= 2
            ? ('Đang thử bấm lại lượt #' + engine.opens + ' (lần ' + engine.deadClickStreak + '/4)...')
            : ('Đang mở lượt #' + engine.opens + ' ...'),
          (engine.deadClickStreak || 0) >= 2 ? 'warn' : 'good'
        );
        renderStats();
        return;
      } else if (play) { markProgress(); } // v1.9.34: nut thay nhung dang disabled (bong bay/animation) = trang dang song, khong tinh do
      setStatus('Không tìm thấy nút mở thẻ (đợi trang...)', '');
    }

    // v1.8: VQTG - đang quay (nút có class is-spinning) = trang đang sống,
    // KHÔNG tính là đơ (animation xúc xắc + vòng quay chạy 4-12s là bình thường)
    if (HOST === 'vqtg.fconline.garena.vn' && document.querySelector('.spin__type__actions a.is-spinning')) markProgress();
    // v1.9.9 TYPHU: đang đổ xúc xắc/di chuyển (spin__board có class "spining" + con xúc xắc
    // class "animation") = trang đang sống - animation/board chạy tới ~6s là bình thường
    if (HOST === 'typhu.fconline.garena.vn' &&
        (document.querySelector('.spin__board.spining') || document.querySelector('.spin__dice.animation'))) markProgress();

    // --- 5) PHÁT HIỆN ĐƠ/LAG -> TỰ RELOAD ---
    // Còn lượt nhưng lâu không có tiến triển nào (không bấm được, số lượt
    // không đổi, không popup mới) => khả năng cao trang bị treo.
    const idle = now - engine.lastProgress;
    if (S.autoReload && idle > (engine.everSawPlay ? 20000 : 40000)) {
      scheduleReload('Không có tiến triển ' + Math.round(idle / 1000) + 's dù còn lượt');
    }
  }

  /* ============================================================
   * 8) PANEL ĐIỀU KHIỂN (kéo thả được + phím tắt)
   * ============================================================ */
  const P = {};
  function el(tag, attrs, children) {
    const n = document.createElement(tag);
    if (attrs) {
      for (const k in attrs) {
        if (k === 'style') n.style.cssText = attrs[k];
        else if (k === 'class') n.className = attrs[k];
        else if (k.startsWith('on')) n.addEventListener(k.slice(2), attrs[k]);
        else n.setAttribute(k, attrs[k]);
      }
    }
    (children || []).forEach((c) => n.appendChild(c));
    return n;
  }

  function renderLog() {
    const box = document.getElementById('fco-ss-log');
    if (!box) return;
    box.innerHTML = '';
    engine.log.slice(0, 4).forEach((l) => {
      const li = el('li', {
        style: 'list-style:none;padding:3px 6px;margin:0 0 3px;background:#0d1f17;border-radius:6px;' +
          'font-size:10.5px;line-height:1.35;color:' + (l.kind === 'bad' ? '#ff8f8f' : l.kind === 'prize' ? '#7dffb0' : '#cfe8da') +
          ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'
      });
      li.textContent = '[' + l.t.toLocaleTimeString('vi-VN') + '] ' + l.text;
      li.title = l.text;
      box.appendChild(li);
    });
  }
  function renderStats() {
    const s = document.getElementById('fco-ss-stats');
    if (s) {
      let tInfo = '';
      try {
        const trS = readTurns();
        if (trS && trS.found && trS.n !== null) tInfo = 'Lượt còn: ' + trS.n + '  |  ';
      } catch (eTS) {}
      s.textContent = tInfo + 'Đã mở: ' + engine.opens + '  |  NV nhận: ' + engine.claims + '  |  Popup: ' + engine.popups;
    }
    const q = document.getElementById('fco-ss-quest');
    if (q) {
      let qs;
      if (!S.autoUpdate) qs = 'Tự check NV đang TẮT';
      else if (MC.running) qs = 'Nhiệm vụ hôm nay: đang CHECK NV (1 lần khi vào trang)...';
      else if (DAY.done === true) qs = 'Nhiệm vụ hôm nay: ĐỦ LƯỢT NV ✓' + (DAY.my > 0 ? ' (' + DAY.mx + '/' + DAY.my + ' lượt NV ngày)' : '');
      else if (MC.done) qs = 'Nhiệm vụ hôm nay: đã check 1 lần (F5 để check lại)' + (DAY.my > 0 ? ' — ' + DAY.mx + '/' + DAY.my + ' lượt NV' : '');
      else qs = 'Nhiệm vụ hôm nay: chờ check NV khi vào trang...';
      q.textContent = qs + ' | Đã nhận ' + DAY.claims + ' lượt, mở ' + DAY.opens + ' thẻ';
    }
  }

  function syncUI() {
    const btn = document.getElementById('fco-ss-toggle');
    if (btn) {
      btn.textContent = S.autoOn ? 'TẮT AUTO' : 'BẬT AUTO';
      btn.style.background = S.autoOn
        ? 'linear-gradient(135deg,#ff5252,#c62828)'
        : 'linear-gradient(135deg,#00e676,#00875a)';
    }
    const cb = (id) => { const n = document.getElementById(id); if (n) n.checked = !!S[id.replace('fco-ss-', '')]; };
    cb('fco-ss-cssKill'); cb('fco-ss-animAll'); cb('fco-ss-compress'); cb('fco-ss-autoUpdate'); cb('fco-ss-waitPageLoad'); cb('fco-ss-autoTurns');
    cb('fco-ss-turnCheck'); cb('fco-ss-autoReload'); cb('fco-ss-tcssGift'); cb('fco-ss-tcssPaid'); // v1.9.46 TCSS
    cb('fco-ss-typhuPaid'); cb('fco-ss-bilacPaid'); cb('fco-ss-sieuxoayPaid'); cb('fco-ss-sxSpecial');
    cb('fco-ss-qbvVote'); cb('fco-ss-qbvClaimAcc'); cb('fco-ss-eplMotm'); // v1.9.46 QBV + EPL
    cb('fco-ss-ncssFast'); cb('fco-ss-ncssSpecial'); cb('fco-ss-ncssSpecial10');
    cb('fco-ss-ncssAutoMilestone'); cb('fco-ss-ncssSelect3'); cb('fco-ss-ncssChanceGift');
    cb('fco-ss-ncssAutoVoucher'); cb('fco-ss-ncssPaid');
    cb('fco-ss-legendsAutoCard');
    cb('fco-ss-totyVote');
    const totyFrmSel = document.getElementById('fco-ss-totyFormation'); if (totyFrmSel) totyFrmSel.value = S.totyFormation || '4-3-3';
    const lgSel = document.getElementById('fco-ss-legendsTeam'); if (lgSel) lgSel.value = S.legendsTeam || 'hazard';
    const ncCur = document.getElementById('fco-ss-ncssCurrency'); if (ncCur) ncCur.value = S.ncssCurrency || 'fc';
    const f = document.getElementById('fco-ss-factor'); if (f) f.value = String(S.factor);
    const d = document.getElementById('fco-ss-delay'); if (d) d.value = String(S.delay);
    const dl = document.getElementById('fco-ss-delay-label'); if (dl) dl.textContent = S.delay + 'ms';
    const m = document.getElementById('fco-ss-maxOpens'); if (m) m.value = String(S.maxOpens);
    renderStats(); renderLog();
  }

  function toggleAuto() {
    if (S.autoOn) {
      stopAuto('Đã tắt AUTO.', '');
    } else {
      startAuto('AUTO đang chạy — NV đã check 1 lần lúc vào trang, giờ chỉ mở thẻ liên tục!');
    }
  }

  /* ============================================================
   * 8a) HỆ THỐNG CHUỖI TỰ ĐỘNG LIÊN TRANG (ORCHESTRATOR v2.0.2)
   *   Dùng GM_getValue('fco_orch_v1') chia sẻ giữa tất cả 13 web
   *   *.fconline.garena.vn + auth.garena.com.
   *   AN TOÀN TUYỆT ĐỐI: luôn khóa mọi lượt trả phí FC/MC, không
   *   đụng Shop Đổi Điểm, mặc định không tự chốt bình chọn QBV.
   *   v2.0.2 FIX GỐC "không đổi web sau khi hoàn thành web trước":
   *   (1) orchReadLocalTurns() giải nén đúng object {found,n} của readTurns()
   *       (bản v2.0.0/2.0.1 kiểm typeof rt==='number' -> LUÔN trả null!);
   *   (2) Pha DỰ ĐOÁN nhận ngay PRED.cooldown > now + 8000 (60s/15s) là XONG
   *       trên ALLSTAR/IC26/FCPRO/EPL bất kể ICP.mode='match';
   *   (3) Pha MỞ THẺ thoát nhanh khi turns===0 và có mốc idle 14s chống treo;
   *   (4) Xoay vòng runQueue khi bắt đầu từ web bất kỳ (không bỏ sót web trước);
   *   (5) Đồng bộ lại mốc sau reload/auth + orchNavigate() có retry tự động.
   * ============================================================ */
  const ORCH_KEY = 'fco_orch_v1';
  const ORCH_ACC_KEY = 'fco_accounts_v1';
  const ORCH_SITES = [
    { host: 'xmas.fconline.garena.vn',    code: 'XMAS',    name: 'Xmas Fest 2026',       hasPred: false },
    { host: 'thangcap.fconline.garena.vn',code: 'THANGCAP',name: 'Thăng Cấp Đỉnh Cao',   hasPred: false },
    { host: 'toty.fconline.garena.vn',    code: 'TOTY',    name: '27 Team of the Year',  hasPred: false },
    { host: 'dcss.fconline.garena.vn',    code: 'DCSS',    name: 'Đường Chuyền Siêu Sao',hasPred: false },
    { host: 'legends.fconline.garena.vn', code: 'LEGENDS', name: 'Legends Match 2026',   hasPred: false },
    { host: 'ngayhoi.fconline.garena.vn', code: 'NGAYHOI', name: 'Ngày Hội Bóng Đá',     hasPred: false },
    { host: 'allstar.fconline.garena.vn', code: 'ALLSTAR', name: 'All-Star 2026',        hasPred: true },
    { host: 'skht.fconline.garena.vn',    code: 'SKHT',    name: 'Đá Thảnh Thơi',        hasPred: false },
    { host: 'cvvn.fconline.garena.vn',    code: 'CVVN',    name: 'Cổ Vũ Việt Nam',       hasPred: true },
    { host: 'epl.fconline.garena.vn',     code: 'EPL',     name: 'Love EPL 26/27',       hasPred: true },
    { host: 'ic26.fconline.garena.vn',    code: 'IC26',    name: 'Invitational Cup 26',  hasPred: true },
    { host: 'fcpro.fconline.garena.vn',   code: 'FCPRO',   name: 'FC Pro All-Star 2026', hasPred: true },
    { host: 'ncss.fconline.garena.vn',    code: 'NCSS',    name: 'Nâng Cấp Siêu Sao',    hasPred: false },
    { host: 'qbv.fconline.garena.vn',     code: 'QBV',     name: 'Quả Bóng Vàng 2026',   hasPred: true },
    { host: 'tcss.fconline.garena.vn',    code: 'TCSS',    name: 'Tuyển Chọn Siêu Sao',  hasPred: false },
    { host: 'typhu.fconline.garena.vn',   code: 'TYPHU',   name: 'Tỷ Phú 2.0',           hasPred: false },
    { host: 'bilac.fconline.garena.vn',   code: 'BILAC',   name: 'Quẫy Bi Lắc',          hasPred: false },
    { host: 'sieuxoay.fconline.garena.vn',code: 'S.XOAY',  name: 'Siêu Xoay',            hasPred: false },
    { host: 'vqtg.fconline.garena.vn',    code: 'VQTG',    name: 'Vòng Quanh Thế Giới',  hasPred: false },
    { host: 'fcohub.fconline.garena.vn',  code: 'FCOHUB',  name: 'FC Online Hub (HLV quay lại)', hasPred: false, optInOnly: true },
    { host: 'hocvien.fconline.garena.vn', code: 'HOCVIEN', name: 'Học Viện FCO (Tân thủ)',       hasPred: false, optInOnly: true },
    { host: 'cyber.fconline.garena.vn',   code: 'CYBER',   name: 'Cyber Arena (Phòng máy)',      hasPred: false, optInOnly: true }
  ];
  const ORCH_VALID_HOSTS = new Set(ORCH_SITES.map((x) => x.host));
  /* __FCO_ORCH_CONFIG_START__ */
  const ORCH_DEFAULTS = {
    configSig: 'v1.1.0-default',
    queue: [
      'xmas.fconline.garena.vn',
      'thangcap.fconline.garena.vn',
      'toty.fconline.garena.vn',
      'epl.fconline.garena.vn',
      'skht.fconline.garena.vn'
    ],
    waitPageLoad: true,
    doMissions: true,
    doCards: true,
    doPred: true,
    totyAutoVote: true,
    qbvAutoVote: false,
    autoSwitch: true,
    autoFilterExpired: true,
    maxMinPerSite: 5,
    loopMinutes: 0,
    autoStartOnBoot: false,
    multiAccEnabled: false,
    accounts: []
  };
  /* __FCO_ORCH_CONFIG_END__ */

  /* __FCO_MULTI_ACC_START__ */
  function parseAccountsBulk(rawText) {
    const lines = String(rawText || '').split(/\r?\n/);
    const map = {};
    const order = [];
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line || line.charAt(0) === '#' || line.indexOf('//') === 0) continue;
      let u = '', p = '';
      const seps = ['|', '\t', ':', ';'];
      let matched = false;
      for (let s = 0; s < seps.length; s++) {
        const idx = line.indexOf(seps[s]);
        if (idx > 0) {
          u = line.slice(0, idx).trim();
          p = line.slice(idx + 1).trim();
          matched = true;
          break;
        }
      }
      if (!matched) {
        const m = /^(\S+)\s+(.+)$/.exec(line);
        if (m) { u = m[1].trim(); p = m[2].trim(); }
      }
      if (!u || !p) continue;
      const key = u.toLowerCase();
      if (!map[key]) order.push(key);
      map[key] = { u: u, p: p, on: true };
    }
    return order.map((k) => map[k]);
  }
  function orchAccountSwitchDecision(ctx) {
    if (!ctx || !ctx.multiAccActive || !ctx.accRunId) return { action: 'proceed' };
    const pathname = String(ctx.pathname || '/');
    if (pathname.indexOf('/accounts/login') === 0) {
      return { action: 'redirect_login', reason: 'chuyển từ /accounts/login sang /user/login...' };
    }
    const hs = ctx.hostStage || null;
    const sameRun = !!(hs && hs.runId === ctx.accRunId);
    // v1.0.2 FIX DEADLOCK: stage 'skipped' cũng trả 'proceed' để không lặp skip_site -> return vô hạn chặn Pha D đổi web!
    if (sameRun && (hs.stage === 'ready' || hs.stage === 'skipped')) return { action: 'proceed' };
    const now = Number(ctx.now) || 0;
    const siteAuth = ctx.siteAuth || 'unknown';
    const netAuth = ctx.netAuthState || 'unknown';
    const readyAge = Number(ctx.readyAge) || 0;
    if (sameRun && hs.stage === 'login_sent') {
      if (siteAuth === 'in') return { action: 'mark_ready', reason: 'đã đăng nhập đúng tài khoản mục tiêu' };
      const elapsed = now - (Number(hs.at) || 0);
      if (ctx.pageError && elapsed >= 3500) {
        return { action: 'skip_site', reason: 'trang báo lỗi máy chủ (Something went wrong)' };
      }
      if (elapsed < 15000 || readyAge < 6000) return { action: 'wait', reason: 'đang đăng nhập tài khoản mới...' };
      return { action: 'skip_site', reason: 'quá thời gian chờ đăng nhập tài khoản mới' };
    }
    if (sameRun && hs.stage === 'logout_sent') {
      const elapsed = now - (Number(hs.at) || 0);
      if (siteAuth === 'out' || (elapsed >= 5000 && readyAge >= 2500)) {
        return { action: 'do_login', reason: 'đã đăng xuất acc cũ -> đăng nhập acc mới...' };
      }
      return { action: 'wait', reason: 'đang đăng xuất tài khoản cũ...' };
    }
    // Lần đầu vào trang này trong accRunId hiện tại: đảm bảo thoát sạch cookie acc trước đó
    if (siteAuth === 'out') {
      return { action: 'do_login', reason: 'chưa đăng nhập -> đăng nhập tài khoản mới...' };
    }
    if (siteAuth === 'unknown' && netAuth === 'unknown' && readyAge < 2500) {
      return { action: 'wait', reason: 'đang kiểm tra phiên tài khoản trên web...' };
    }
    return { action: 'do_logout', reason: 'đăng xuất phiên cũ để đổi đúng tài khoản...' };
  }
  // v1.0.2 FAST PRE-READY SWITCH GATE: đăng xuất ngầm bằng fetch('/user/logout') rồi nhảy thẳng /user/login
  // TRƯỚC khi chờ checkPageReady(), cắt bỏ 2 lần tải lại SPA + 2 lần chờ tải web trên mỗi subdomain!
  function orchPreReadySwitchAction(ctx) {
    if (!ctx || !ctx.multiAccActive || !ctx.accRunId) return { action: 'none' };
    if (ctx.phase === 'switch') return { action: 'none' };
    const pathname = String(ctx.pathname || '/');
    if (pathname.indexOf('/accounts/login') === 0) {
      return { action: 'redirect_login', reason: 'chuyển từ /accounts/login sang /user/login...' };
    }
    if (ctx.inFlight) {
      return { action: 'wait_switch', reason: 'đang đổi phiên tài khoản siêu nhanh...' };
    }
    const hs = ctx.hostStage || null;
    const sameRun = !!(hs && hs.runId === ctx.accRunId);
    if (sameRun && (hs.stage === 'ready' || hs.stage === 'skipped' || hs.stage === 'login_sent')) {
      return { action: 'none' };
    }
    if (sameRun && hs.stage === 'logout_sent') {
      return { action: 'goto_login', reason: 'đã đăng xuất -> mở đăng nhập tài khoản mới...' };
    }
    return { action: 'bg_logout_and_login', reason: 'đăng xuất ngầm phiên cũ -> đăng nhập tài khoản mới...' };
  }
  /* __FCO_MULTI_ACC_END__ */

  function sanitizeAccList(arr) {
    if (!Array.isArray(arr)) return [];
    const seen = {};
    const out = [];
    for (let i = 0; i < arr.length; i++) {
      const it = arr[i];
      if (!it || typeof it !== 'object') continue;
      const u = String(it.u || '').trim();
      const p = String(it.p || '');
      if (!u || !p) continue;
      const key = u.toLowerCase();
      if (seen[key]) continue;
      seen[key] = true;
      out.push({ u: u, p: p, on: it.on !== false });
    }
    return out;
  }

  function accLoad() {
    try {
      const rawA = GM_getValue(ORCH_ACC_KEY, null);
      if (rawA && typeof rawA === 'object' && Array.isArray(rawA.list)) {
        const loaded = { enabled: !!rawA.enabled, list: sanitizeAccList(rawA.list) };
        try {
          const curCred = GM_getValue('fco_al_cred', null);
          const enabled0 = loaded.list.filter((a) => a.on !== false);
          if ((!curCred || !curCred.a || !curCred.p) && enabled0.length) {
            GM_setValue('fco_al_cred', {
              a: enabled0[0].u,
              p: enabled0[0].p,
              at: Date.now(),
              multi: enabled0.length > 1 || !!loaded.enabled,
              accIdx: 0,
              accTotal: enabled0.length
            });
          }
        } catch (eAL1) {}
        return loaded;
      }
      const defList = sanitizeAccList(ORCH_DEFAULTS.accounts || []);
      if (defList.length) {
        const bootA = { enabled: ORCH_DEFAULTS.multiAccEnabled !== false, list: defList };
        GM_setValue(ORCH_ACC_KEY, bootA);
        const enabledBoot = defList.filter((a) => a.on !== false);
        if (enabledBoot.length) {
          GM_setValue('fco_al_cred', {
            a: enabledBoot[0].u,
            p: enabledBoot[0].p,
            at: Date.now(),
            multi: enabledBoot.length > 1 || !!bootA.enabled,
            accIdx: 0,
            accTotal: enabledBoot.length
          });
        }
        return bootA;
      }
    } catch (eAL0) {}
    return { enabled: false, list: [] };
  }

  let ACCS = accLoad();
  function accSave() {
    const clean = sanitizeAccList(ACCS.list);
    try { GM_setValue(ORCH_ACC_KEY, { enabled: !!ACCS.enabled, list: clean }); } catch (eAS0) {}
    try {
      const enabled = clean.filter((a) => a.on !== false);
      if (enabled.length) {
        let picked = enabled[0];
        let pIdx = 0;
        let pTotal = enabled.length;
        try {
          if (typeof ORCH !== 'undefined' && ORCH && ORCH.active && ORCH.multiAccActive && Array.isArray(ORCH.accRunList) && ORCH.accRunList.length) {
            const idx = Math.max(0, Math.min(ORCH.accRunList.length - 1, Number(ORCH.accIdx) || 0));
            const curU = String(ORCH.accRunList[idx] || '').trim().toLowerCase();
            const found = enabled.find((a) => a.u.toLowerCase() === curU);
            if (found) { picked = found; pIdx = idx; pTotal = ORCH.accRunList.length; }
          }
        } catch (eAS2) {}
        accSyncAuthCred(picked, pIdx, pTotal);
      } else {
        GM_setValue('fco_al_cred', null);
      }
    } catch (eAS1) {}
  }
  function accEnabledList() {
    return sanitizeAccList(ACCS.list).filter((a) => a.on !== false);
  }
  function accFindByUsername(username) {
    const key = String(username || '').trim().toLowerCase();
    if (!key) return null;
    const list = sanitizeAccList(ACCS.list);
    for (let i = 0; i < list.length; i++) {
      if (list[i].u.toLowerCase() === key) return list[i];
    }
    return null;
  }
  function accSyncAuthCred(accObj, accIdx, accTotal) {
    if (!accObj || !accObj.u || !accObj.p) return;
    try {
      GM_setValue('fco_al_cred', {
        a: accObj.u,
        p: accObj.p,
        at: Date.now(),
        multi: true,
        accIdx: Number(accIdx) || 0,
        accTotal: Math.max(1, Number(accTotal) || 1)
      });
    } catch (eSC0) {}
  }
  function accClearSiteAuthCaches() {
    try {
      const st = deadStore();
      if (st) {
        st.removeItem('fco_ss_orch_login');
        st.removeItem('fco_ss_mc_click');
        st.removeItem('fco_ss_mc_bounce');
      }
    } catch (eCC0) {}
  }
  function orchAccPrefix() {
    if (!ORCH.multiAccActive || !Array.isArray(ORCH.accRunList) || !ORCH.accRunList.length) return '';
    const u = ORCH.accRunList[ORCH.accIdx] || '';
    return '[Acc ' + ((ORCH.accIdx || 0) + 1) + '/' + ORCH.accRunList.length + (u ? (': ' + u) : '') + '] ';
  }

  function orchSiteMeta(host) {
    return ORCH_SITES.find((x) => x.host === host) || { host: host, code: host.split('.')[0].toUpperCase(), name: host, hasPred: false };
  }

  function orchMakeFresh(overrides) {
    const src = Object.assign({}, ORCH_DEFAULTS, overrides || {});
    const cleanQueue = Array.isArray(src.queue)
      ? src.queue.filter((h, i, arr) => ORCH_VALID_HOSTS.has(h) && arr.indexOf(h) === i)
      : ORCH_DEFAULTS.queue.slice();
    const cleanRunQueue = Array.isArray(src.runQueue) && src.runQueue.length
      ? src.runQueue.filter((h, i, arr) => ORCH_VALID_HOSTS.has(h) && arr.indexOf(h) === i)
      : cleanQueue.slice();
    return {
      active: false,
      configSig: String(src.configSig || ORCH_DEFAULTS.configSig),
      queue: cleanQueue,
      runQueue: cleanRunQueue,
      idx: 0,
      phase: 'idle', // idle | nav | missions | cards | pred | switch | loop_wait | done
      siteEnteredAt: 0,
      phaseEnteredAt: 0,
      switchAt: 0,
      loopNextAt: 0,
      waitPageLoad: src.waitPageLoad !== false,
      doMissions: src.doMissions !== false,
      doCards: src.doCards !== false,
      doPred: src.doPred !== false,
      totyAutoVote: src.totyAutoVote !== false,
      qbvAutoVote: src.qbvAutoVote === true,
      autoSwitch: src.autoSwitch !== false,
      autoFilterExpired: src.autoFilterExpired !== false,
      maxMinPerSite: Math.max(1, Math.min(30, Number(src.maxMinPerSite) || 5)),
      loopMinutes: Math.max(0, Math.min(1440, Number(src.loopMinutes) || 0)),
      autoStartOnBoot: src.autoStartOnBoot === true,
      multiAccActive: false,
      accRunList: [],
      accIdx: 0,
      accRunId: '',
      accHostStage: {},
      accResults: {},
      expired: {},
      results: {},
      note: 'Chọn sự kiện bên dưới rồi bấm BẮT ĐẦU CHUỖI.'
    };
  }

  function orchLoad() {
    try {
      const rawVal = GM_getValue(ORCH_KEY, null);
      if (!rawVal || typeof rawVal !== 'object') return orchMakeFresh();
      const sigChanged = rawVal.configSig !== ORCH_DEFAULTS.configSig;
      // v2.1.2 FIX: Khi người dùng cài bản script mới (khác configSig) -> LUÔN nạp cấu hình mới,
      // KỂ CẢ khi phiên cũ đang kẹt ở phase='loop_wait' (hoặc đang chạy) để không bị dính loopMinutes cũ!
      if (sigChanged && !rawVal.active) {
        const fresh = orchMakeFresh();
        GM_setValue(ORCH_KEY, fresh);
        return fresh;
      }
      const merged = sigChanged
        ? orchMakeFresh(Object.assign({}, rawVal, ORCH_DEFAULTS, {
            runQueue: Array.isArray(rawVal.runQueue) && rawVal.runQueue.length ? rawVal.runQueue : ORCH_DEFAULTS.queue
          }))
        : orchMakeFresh(rawVal);
      merged.active = !!rawVal.active;
      const rqLen = merged.runQueue.length || merged.queue.length;
      merged.idx = Math.max(0, Math.min(rqLen, Number(rawVal.idx) || 0));
      merged.phase = String(rawVal.phase || 'idle');
      merged.siteEnteredAt = Number(rawVal.siteEnteredAt) || 0;
      merged.phaseEnteredAt = Number(rawVal.phaseEnteredAt) || 0;
      merged.switchAt = Number(rawVal.switchAt) || 0;
      merged.loopNextAt = Number(rawVal.loopNextAt) || 0;
      merged.multiAccActive = !!rawVal.multiAccActive;
      merged.accRunList = Array.isArray(rawVal.accRunList) ? rawVal.accRunList.map((u) => String(u || '')).filter(Boolean) : [];
      merged.accIdx = Math.max(0, Math.min(merged.accRunList.length, Number(rawVal.accIdx) || 0));
      merged.accRunId = String(rawVal.accRunId || '');
      merged.accHostStage = (rawVal.accHostStage && typeof rawVal.accHostStage === 'object') ? rawVal.accHostStage : {};
      merged.accResults = (rawVal.accResults && typeof rawVal.accResults === 'object') ? rawVal.accResults : {};
      merged.expired = (rawVal.expired && typeof rawVal.expired === 'object') ? rawVal.expired : {};
      merged.results = (rawVal.results && typeof rawVal.results === 'object') ? rawVal.results : {};
      merged.note = String(rawVal.note || merged.note);
      merged.updatedAt = Number(rawVal.updatedAt) || 0;
      merged.lastAliveAt = Number(rawVal.lastAliveAt) || merged.updatedAt || Number(rawVal.phaseEnteredAt) || Number(rawVal.siteEnteredAt) || 0;
      // v1.0.8: nếu phiên cũ bị treo quá 15 phút (ví dụ đóng tab giữa chừng rồi hôm sau mở lại) -> tự về idle để không tự chạy khi chưa bấm!
      if (merged.active && merged.lastAliveAt > 0 && (Date.now() - merged.lastAliveAt) > 15 * 60 * 1000) {
        merged.active = false;
        merged.phase = 'idle';
        merged.switchAt = 0;
        merged.note = 'Chọn sự kiện bên dưới rồi bấm BẮT ĐẦU CHUỖI.';
        GM_setValue(ORCH_KEY, merged);
      }
      if (merged.loopMinutes <= 0 && merged.phase === 'loop_wait') {
        merged.phase = 'idle';
        merged.loopNextAt = 0;
        merged.note = 'Chọn sự kiện bên dưới rồi bấm BẮT ĐẦU CHUỖI.';
      }
      if (sigChanged) GM_setValue(ORCH_KEY, merged);
      return merged;
    } catch (eO0) {
      return orchMakeFresh();
    }
  }

  let ORCH = orchLoad();
  const ORCH_RT = {
    pageBootAt: Date.now(),
    startedAt: 0,
    bootSynced: false,
    zeroSince: 0,
    lastOpens: 0,
    lastClaims: 0,
    lastPopups: 0,
    lastPredOk: 0,
    lastTurns: null,
    lastSpinReqAt: 0,
    lastSpinResAt: 0,
    lastPredSig: '',
    lastActivityAt: Date.now(),
    startedAutoHere: false,
    startedPredHere: false,
    autoBootChecked: false,
    expiredChecked: false,
    navSentAt: 0,
    navTarget: '',
    loginClickSentAt: 0,
    accSwitchInFlight: false,
    eplFreePointsTried: false,
    eplFreePointsAt: 0,
    lastMilestoneClickAt: 0,
    cyberNavAt: 0
  };

  /* __FCO_ORCH_DECISION_START__ */
  const ORCH_CLAIM_ONLY_HOSTS = {
    'fcohub.fconline.garena.vn': true,
    'hocvien.fconline.garena.vn': true,
    'cyber.fconline.garena.vn': true
  };
  function isEventEndedApiMessage(msg) {
    const t = String(msg || '').trim();
    if (!t) return false;
    // Tuyệt đối không nhầm "Phiên đăng nhập đã hết hạn" / token expired thành sự kiện hết hạn!
    if (/(phiên|đăng nhập|token|session|auth|unauthorized|tài khoản|mã\s*code|voucher|otp)/i.test(t)) return false;
    return /(sự kiện|chương trình|event)[^.!?\n]{0,30}(kết thúc|hết hạn|đã đóng)|sự kiện đã kết thúc|chương trình đã kết thúc/i.test(t);
  }
  // v2.2.1 FIX GỐC "HAY BỎ WEB DÙ CHƯA LÀM GÌ":
  // (1) Sau khi vừa bấm nút Đăng nhập (loginClickSentAt > 0 trên CHÍNH trang này), PHẢI chờ tối thiểu 12s để trình duyệt chuyển sang auth.garena.com
  //     (bản cũ ghi sessionStorage rồi 240ms sau tự đọc lại -> tưởng đã thử rồi -> huỷ đăng nhập & bỏ web ngay lập tức!).
  // (2) Thời gian chờ phiên dùng readyAge (tính từ sau khi web tải xong hoàn toàn) thay vì pageAge thô (bị waitPageLoad ăn mất 4-8s).
  function shouldCrossTabStopOrch(latest, localActive, startedAt, now) {
    if (!localActive || !latest || typeof latest !== 'object' || latest.active) return false;
    const tNow = Number(now) || Date.now();
    const sAt = Number(startedAt) || 0;
    if (sAt > 0 && (tNow - sAt) < 1500) return false;
    const upd = Number(latest.updatedAt) || 0;
    if (sAt > 0 && upd > 0 && upd <= sAt) return false;
    return true;
  }
  function orchAuthDecision(ctx) {
    if (!ctx) return { action: 'proceed' };
    if (ctx.orchAuth === 'in') return { action: 'proceed' };
    if (ctx.orchAuth === 'unknown') {
      return (ctx.readyAge < 2200) ? { action: 'wait', reason: 'đang đồng bộ phiên...' } : { action: 'proceed' };
    }
    // orchAuth === 'out'
    if (ctx.loginClickSentAt > 0) {
      const waitSinceClick = (ctx.now || 0) - ctx.loginClickSentAt;
      if (waitSinceClick < 12000) {
        return { action: 'wait', reason: 'đang chuyển tới trang đăng nhập...' };
      }
      return { action: 'skip', reason: 'chưa đăng nhập (quá 12s chờ chuyển trang)' };
    }
    if (ctx.netAuthState !== 'out' && ctx.readyAge < 4500) {
      return { action: 'wait', reason: 'đang chờ tải phiên đăng nhập...' };
    }
    if (!ctx.priorLoginFailed && !ctx.mcBounceBlocked && ctx.hasLoginBtn) {
      return { action: 'click_login', reason: 'đang đăng nhập (1 lần)...' };
    }
    return { action: 'skip', reason: 'chưa đăng nhập (tránh lặp auth)' };
  }
  function shouldClickEplFreePoints(ctx) {
    if (!ctx) return false;
    if (ctx.host !== 'epl.fconline.garena.vn') return false;
    if (!ctx.doMissions || ctx.alreadyTried) return false;
    if (ctx.authState === 'out' || ctx.onboardingOpen || ctx.mcRunning || ctx.hasPopup) return false;
    return !!ctx.hasClaimBtn;
  }
  function orchCardsShouldExit(ctx) {
    if (!ctx) return false;
    if (ctx.skhtBusy || ctx.isSpinning || ctx.hasPopup || ctx.mcRunning || ctx.hasMilestoneClaim || ctx.legendsModalOpen || ctx.eplTeamModalOpen) return false;
    // Nếu vẫn đọc được lượt > 0 và KHÔNG có cờ server báo hết lượt -> TUYỆT ĐỐI KHÔNG bỏ sự kiện!
    if (typeof ctx.turns === 'number' && ctx.turns > 0 && !ctx.noTurnHold) return false;
    if (ctx.claimOnly) {
      return ctx.phaseElapsed >= 900 && ctx.idleAfterActivity >= 600;
    }
    // Chờ trang SPA mobile hydrate tối thiểu 3.5s (tính sau khi web tải xong) trước khi tin lượt = 0 hoặc chưa thấy nút chơi
    if (ctx.pageAge < 3500 && !ctx.noTurnHold) return false;
    if (ctx.noTurnHold && ctx.idleAfterActivity >= 900) return true;
    if (ctx.turns === 0) {
      return ctx.phaseElapsed >= 2800 && ctx.idleAfterActivity >= 2000;
    }
    if (ctx.turns === null && !ctx.hasPlayBtn && !ctx.autoOn) {
      return ctx.pageAge >= 5500 && ctx.phaseElapsed >= 4500 && ctx.idleAfterActivity >= 3500;
    }
    if (ctx.turns === null && !ctx.autoOn && ctx.phaseElapsed >= 5000 && ctx.idleAfterActivity >= 3500) {
      return true;
    }
    if (ctx.turns === null && ctx.phaseElapsed >= 10000 && ctx.idleAfterActivity >= 7000) {
      return true;
    }
    return false;
  }
  function orchPredShouldExit(ctx) {
    if (!ctx) return false;
    if (ctx.startedPredHere && !ctx.predOn && ctx.phaseElapsed >= 800) return true;
    if (ctx.phaseElapsed >= 1000 && ctx.longCooldown) return true;
    // Với EPL / ALLSTAR / IC26 / FCPRO: chỉ thoát theo idle khi engine thật sự ở mode 'idle'
    // hoặc hoàn toàn không đổi step/kết quả >= 10s (KHÔNG cắt ngang khi đang scan/next!)
    if (ctx.isStructuredPred) {
      if (ctx.structuredMode === 'idle' && ctx.phaseElapsed >= 3000 && ctx.idleMs >= 2500) return true;
      if (ctx.phaseElapsed >= 12000 && ctx.idleMs >= 10000) return true;
      return false;
    }
    if (ctx.phaseElapsed >= 4500 && !ctx.predBusy && ctx.idleMs >= 3500) return true;
    if (ctx.phaseElapsed >= 35000 && ctx.idleMs >= 6000) return true;
    return false;
  }
  /* __FCO_ORCH_DECISION_END__ */

  function orchActiveQueue() {
    if (Array.isArray(ORCH.runQueue) && ORCH.runQueue.length) return ORCH.runQueue;
    return ORCH.queue || [];
  }

  function orchSave() {
    try {
      const ts = Date.now();
      ORCH.updatedAt = ts;
      ORCH.lastAliveAt = ts;
      GM_setValue(ORCH_KEY, ORCH);
    } catch (eO1) {}
  }

  function orchLockFreeOnly() {
    let changed = false;
    ['vqtgPaid', 'tcssPaid', 'typhuPaid', 'bilacPaid', 'sieuxoayPaid', 'ncssPaid'].forEach((k) => {
      if (S[k]) { S[k] = false; changed = true; }
    });
    if (changed) { saveS(); syncUI(); }
  }

  function orchSetPhase(phase, note) {
    const now = Date.now();
    ORCH.phase = phase;
    ORCH.phaseEnteredAt = now;
    ORCH.switchAt = 0;
    if (note) ORCH.note = note;
    ORCH_RT.zeroSince = 0;
    ORCH_RT.lastActivityAt = now;
    orchSave();
    orchRenderUI();
  }

  function orchStopLocalEngines(msg) {
    try { if (S.autoOn) stopAuto(msg || 'Chuỗi tự động: tạm dừng mở thẻ.', 'good'); } catch (eSL1) {}
    try {
      if (S.predOn) stopPred(msg || 'Chuỗi tự động: tạm dừng dự đoán.', 'good');
      if (HAS_QBV && S.qbvVote) { S.qbvVote = false; saveS(); syncUI(); }
    } catch (eSL2) {}
  }

  const ORCH_ENTRY_PATH = {
    'cyber.fconline.garena.vn': '/missions-cyber'
  };
  function orchNavigate(targetHost, useReplace) {
    try { saveH(); } catch (eNS) {}
    const entryPath = ORCH_ENTRY_PATH[targetHost] || '/';
    const url = 'https://' + targetHost + entryPath;
    ORCH_RT.navSentAt = Date.now();
    ORCH_RT.navTarget = targetHost;
    addLog('CHUỖI AUTO: Đang mở ' + orchSiteMeta(targetHost).code + ' (' + url + ')...', 'info');
    if (typeof W.__FCO_ORCH_NAV__ === 'function') {
      try { W.__FCO_ORCH_NAV__(url, targetHost); } catch (eN0) {}
      return;
    }
    try { W.onbeforeunload = null; } catch (eN1) {}
    try { window.onbeforeunload = null; } catch (eN2) {}
    try {
      if (useReplace) W.location.replace(url);
      else W.location.assign(url);
    } catch (eN3) {
      try { window.location.href = url; } catch (eN4) { location.href = url; }
    }
  }

  // v1.0.8 FIX GỐC: khi chạy xong rồi bấm BẮT ĐẦU lại ngay trên trang (không reload),
  // phải dọn sạch toàn bộ cờ runtime cũ (MC.done, noTurnHoldUntil, PG.holdUntil, NET.turns, SKW, TOTY_VOTE, PRED...)
  // để tool KHÔNG bị bỏ pha / tự tắt ngay lập tức!
  function resetLocalRuntimeForNewRun(nowTs) {
    const t = Number(nowTs) || Date.now();
    try {
      MC.running = false;
      MC.done = false;
      MC.phase = '';
      MC.tries = 0;
      MC.updUsed = 0;
      MC.gotClaims = 0;
      MC.updAt = 0;
      MC.sawBoard = false;
      MC.updNoEffect = 0;
      MC.retries = 0;
      MC.claimedEls = new WeakSet();
      mcClearBounce();
    } catch (eR1) {}
    try {
      engine.noTurnHoldUntil = 0;
      engine.gateAt = 0;
      engine.deadClickStreak = 0;
      engine.spinLockUntil = 0;
      engine.lastPlay = 0;
      engine.eplBallSince = 0;
      engine.lastPopupEl = null;
      engine.popupRepeat = 0;
      engine.reloading = false;
      engine.lastProgress = t;
    } catch (eR2) {}
    try {
      if (typeof NET !== 'undefined') {
        NET.turns = null;
        NET.turnsAt = 0;
        NET.spinInFlight = 0;
      }
    } catch (eR3) {}
    try {
      if (typeof PG !== 'undefined') {
        PG.holdUntil = 0;
        PG.blocked = false;
        PG.lastEl = null;
        PG.noResume = false;
        PG.triesEl = null;
        PG.tries = 0;
        PG.closeAt = 0;
      }
    } catch (eR4) {}
    try {
      if (typeof SKW !== 'undefined') {
        SKW.noMoreUntil = 0;
        SKW.allDoneAt = 0;
        SKW.phase = 'idle';
        SKW.blockSpin = false;
        SKW.switchTries = 0;
        SKW.deadline = 0;
        SKW.endClean = null;
      }
    } catch (eR5) {}
    try {
      if (typeof TOTY_VOTE !== 'undefined') {
        TOTY_VOTE.done = false;
        TOTY_VOTE.attempts = 0;
        TOTY_VOTE.actAt = 0;
        TOTY_VOTE.lastKind = '';
      }
    } catch (eR6) {}
    try {
      if (typeof NCSS !== 'undefined') {
        NCSS.manualChecked = false;
        NCSS.manualProbed = false;
        NCSS.lastStatus = '';
        NCSS.lastKey = '';
      }
    } catch (eR7) {}
    try {
      if (typeof TCSS !== 'undefined') {
        TCSS.giftCount = 0;
        TCSS.recvTries = 0;
        TCSS.lastKey = '';
        TCSS.lastStatus = '';
      }
    } catch (eR8) {}
    try {
      if (typeof QBV !== 'undefined') {
        QBV.auxAt = 0;
        QBV.at = 0;
      }
    } catch (eR9) {}
    try {
      if (typeof PRED !== 'undefined') {
        PRED.cooldown = 0;
        PRED.busy = false;
        PRED.step = 'idle';
        PRED.tabsTried = -1;
        PRED.errRun = 0;
      }
      if (typeof EPLP !== 'undefined') {
        EPLP.mode = 'idle';
        EPLP.step = 'idle';
        EPLP.autoSeq = 0;
        EPLP.roundsTried = 0;
      }
      if (typeof ICP !== 'undefined') {
        ICP.mode = 'idle';
        ICP.step = '';
        ICP.autoSeq = 0;
        ICP.sideIdx = 0;
      }
    } catch (eR10) {}
    try {
      const stL = deadStore();
      if (stL) stL.removeItem('fco_ss_orch_login');
    } catch (eR11) {}
    ORCH_RT.loginClickSentAt = 0;
    ORCH_RT.accSwitchInFlight = false;
    ORCH_RT.eplFreePointsTried = false;
    ORCH_RT.eplFreePointsAt = 0;
    ORCH_RT.lastMilestoneClickAt = 0;
    ORCH_RT.cyberNavAt = 0;
    ORCH_RT.expiredChecked = false;
    ORCH_RT.zeroSince = 0;
    ORCH_RT.startedAutoHere = false;
    ORCH_RT.startedPredHere = false;
    ORCH_RT.lastTurns = null;
    ORCH_RT.navSentAt = 0;
    ORCH_RT.navTarget = '';
    ORCH_RT.lastActivityAt = t;
  }

  function orchStart(fromLoop) {
    if (!ORCH.queue.length) {
      ORCH.note = 'Chưa chọn sự kiện nào trong danh sách!';
      orchSave();
      orchRenderUI();
      return;
    }
    orchLockFreeOnly();
    // v2.1.0: Dừng mọi engine đơn lẻ đang chạy để tránh xung đột khi bắt đầu AUTO SỰ KIỆN FCO
    orchStopLocalEngines('AUTO SỰ KIỆN FCO: đồng bộ lại trạng thái...');
    const now = Date.now();
    // v1.0.8: Dọn sạch toàn bộ trạng thái runtime cũ sau khi orchStopLocalEngines() để bấm chạy lại không cần reload!
    resetLocalRuntimeForNewRun(now);
    if (!fromLoop && ORCH.expired && ORCH.expired[HOST]) {
      delete ORCH.expired[HOST];
    }
    // Lọc sẵn các web đã ghi nhận hết hạn (nếu bật tự lọc)
    const filtered = (ORCH.autoFilterExpired !== false)
      ? ORCH.queue.filter((h) => !(ORCH.expired && ORCH.expired[h]))
      : ORCH.queue.slice();
    const baseQueue = filtered.length ? filtered : ORCH.queue.slice();
    // Xoay vòng runQueue để chạy web hiện tại TRƯỚC rồi đi hết toàn bộ các web còn lại
    const hostPos = (!fromLoop && baseQueue.indexOf(HOST) >= 0) ? baseQueue.indexOf(HOST) : 0;
    const rotated = hostPos > 0
      ? baseQueue.slice(hostPos).concat(baseQueue.slice(0, hostPos))
      : baseQueue.slice();

    // v1.0 Multi-Acc: nếu bật chế độ nhiều tài khoản & có ít nhất 1 acc được bật -> khởi chạy vòng lặp từng acc
    ACCS = accLoad();
    const enabledAccs = ACCS.enabled ? accEnabledList() : [];
    const useMultiAcc = enabledAccs.length > 0;
    ORCH.multiAccActive = useMultiAcc;
    if (useMultiAcc) {
      ORCH.accRunList = enabledAccs.map((a) => a.u);
      ORCH.accIdx = 0;
      ORCH.accRunId = 'r' + now + '_0_' + enabledAccs[0].u;
      ORCH.accHostStage = {};
      ORCH.accResults = {};
      accSyncAuthCred(enabledAccs[0], 0, enabledAccs.length);
      accClearSiteAuthCaches();
    } else {
      ORCH.accRunList = [];
      ORCH.accIdx = 0;
      ORCH.accRunId = '';
      ORCH.accHostStage = {};
      ORCH.accResults = {};
    }

    const readyNow = !isWaitPageLoadOn() || checkPageReady().ready;
    ORCH.active = true;
    ORCH.runQueue = rotated;
    ORCH.idx = 0;
    ORCH.siteEnteredAt = (!useMultiAcc && HOST === rotated[0] && readyNow) ? now : 0;
    ORCH.phaseEnteredAt = now;
    ORCH.switchAt = 0;
    ORCH.loopNextAt = 0;
    ORCH.results = {};
    const skipMissionsNow = !ORCH.doMissions;
    ORCH.phase = HOST !== rotated[0]
      ? 'nav'
      : (useMultiAcc
          ? 'missions'
          : (!skipMissionsNow ? 'missions' : (ORCH.doCards ? 'cards' : (ORCH.doPred && HAS_PRED && (!HAS_QBV || ORCH.qbvAutoVote) ? 'pred' : 'switch'))));
    ORCH.note = orchAccPrefix() + (HOST === rotated[0]
      ? (readyNow
          ? ('Bắt đầu AUTO trên ' + orchSiteMeta(HOST).code + ' (1/' + rotated.length + ')')
          : ('[1/' + rotated.length + '] ' + orchSiteMeta(HOST).code + ': đang chờ web tải xong hoàn toàn...'))
      : ('Chuyển tới ' + orchSiteMeta(rotated[0]).code + ' (1/' + rotated.length + ')...'));
    ORCH_RT.startedAt = now;
    ORCH_RT.bootSynced = !useMultiAcc && readyNow;
    ORCH_RT.lastOpens = engine.opens;
    ORCH_RT.lastClaims = engine.claims;
    ORCH_RT.lastPopups = engine.popups;
    ORCH_RT.lastPredOk = PRED.ok;
    orchSave();
    if (!useMultiAcc && HOST === rotated[0] && readyNow) orchProbeCurrentExpired();
    addLog('AUTO SỰ KIỆN FCO v' + SCRIPT_VER + ': Bắt đầu ' + (useMultiAcc ? ('Multi-Acc (' + enabledAccs.length + ' acc × ' + rotated.length + ' web, xong hết 1 acc mới qua acc kế)') : ('(' + rotated.length + ' web: ' + rotated.map((h) => orchSiteMeta(h).code).join(' -> ') + ')')) + '.', 'info');
    orchRenderUI();
    raw.st(orchTick, 30); // v1.0.2: chạy ngay không chờ nhịp interval
  }

  function orchStop(reason) {
    ORCH.active = false;
    ORCH.phase = 'idle';
    ORCH.switchAt = 0;
    ORCH.loopNextAt = 0;
    ORCH.note = reason || 'Đã dừng AUTO SỰ KIỆN FCO.';
    ORCH_RT.navSentAt = 0;
    ORCH_RT.navTarget = '';
    ORCH_RT.accSwitchInFlight = false;
    orchSave();
    orchStopLocalEngines(ORCH.note);
    addLog('AUTO SỰ KIỆN FCO: ' + ORCH.note, 'info');
    orchRenderUI();
  }

  function orchAdvanceAccount(reason, statusTag) {
    if (!ORCH.multiAccActive || !Array.isArray(ORCH.accRunList) || !ORCH.accRunList.length) return false;
    const now = Date.now();
    const curU = ORCH.accRunList[ORCH.accIdx] || '';
    let totOpens = 0, totPreds = 0, sitesDone = 0;
    const resKeys = Object.keys(ORCH.results || {});
    for (let i = 0; i < resKeys.length; i++) {
      const r = ORCH.results[resKeys[i]];
      if (!r) continue;
      totOpens += Number(r.opens) || 0;
      totPreds += Number(r.preds) || 0;
      if (r.status === 'done') sitesDone++;
    }
    ORCH.accResults = ORCH.accResults || {};
    if (curU) {
      ORCH.accResults[curU] = {
        u: curU,
        status: statusTag || 'done',
        opens: totOpens,
        preds: totPreds,
        sitesDone: sitesDone,
        note: reason || 'Xong',
        at: now
      };
    }
    ACCS = accLoad();
    let nextIdx = (ORCH.accIdx || 0) + 1;
    let nextAcc = null;
    while (nextIdx < ORCH.accRunList.length) {
      const cand = accFindByUsername(ORCH.accRunList[nextIdx]);
      if (cand && cand.u && cand.p) { nextAcc = cand; break; }
      nextIdx++;
    }
    if (!nextAcc) return false;

    orchStopLocalEngines('Đổi sang tài khoản tiếp theo: ' + nextAcc.u);
    ORCH.accIdx = nextIdx;
    ORCH.accRunId = 'r' + now + '_' + nextIdx + '_' + nextAcc.u;
    ORCH.accHostStage = {};
    ORCH.idx = 0;
    ORCH.results = {};
    ORCH.siteEnteredAt = 0;
    ORCH.phaseEnteredAt = now;
    ORCH.phase = 'nav';
    ORCH.switchAt = now + 150;
    ORCH_RT.navSentAt = 0;
    ORCH_RT.navTarget = '';
    ORCH_RT.bootSynced = false;
    ORCH_RT.accSwitchInFlight = false;
    accSyncAuthCred(nextAcc, nextIdx, ORCH.accRunList.length);
    accClearSiteAuthCaches();
    ORCH.note = 'Xong hết sự kiện Acc ' + (curU || '#' + nextIdx) + ' -> chuyển sang Acc ' + (nextIdx + 1) + '/' + ORCH.accRunList.length + ' (' + nextAcc.u + ')...';
    orchSave();
    addLog('MULTI-ACC: ' + ORCH.note, 'info');
    orchRenderUI();
    raw.st(orchTick, 30);
    return true;
  }

  function orchSkipAccount(reason) {
    if (!ORCH.active || !ORCH.multiAccActive) return;
    if (!orchAdvanceAccount(reason || 'Bỏ qua thủ công', 'skip')) {
      orchFinishCycle();
    }
  }

  function orchFinishCycle() {
    if (ORCH.multiAccActive && orchAdvanceAccount('Xong', 'done')) {
      return;
    }
    const total = orchActiveQueue().length || ORCH.queue.length;
    const accTotal = (ORCH.multiAccActive && Array.isArray(ORCH.accRunList) && ORCH.accRunList.length) ? ORCH.accRunList.length : 0;
    orchStopLocalEngines('AUTO SỰ KIỆN FCO đã hoàn tất toàn bộ danh sách.');
    ORCH.active = false;
    ORCH.switchAt = 0;
    ORCH_RT.navSentAt = 0;
    ORCH_RT.navTarget = '';
    if (ORCH.loopMinutes > 0) {
      ORCH.phase = 'loop_wait';
      ORCH.loopNextAt = Date.now() + ORCH.loopMinutes * 60000;
      ORCH.note = (accTotal > 0 ? ('Xong ' + accTotal + ' acc × ' + total + ' web') : ('Xong ' + total + ' web')) + ' — tự chạy lại sau ' + ORCH.loopMinutes + ' phút.';
    } else {
      ORCH.phase = 'done';
      ORCH.loopNextAt = 0;
      ORCH.note = accTotal > 0
        ? ('Hoàn tất toàn bộ ' + accTotal + '/' + accTotal + ' tài khoản!')
        : ('Hoàn tất toàn bộ ' + total + ' sự kiện!');
    }
    orchSave();
    addLog('AUTO SỰ KIỆN FCO: ' + ORCH.note, 'info');
    orchRenderUI();
  }

  function orchSkipCurrent(reason) {
    if (!ORCH.active) return;
    const rq = orchActiveQueue();
    const curHost = rq[ORCH.idx] || HOST;
    orchStopLocalEngines('Bỏ qua ' + orchSiteMeta(curHost).code);
    ORCH.results[curHost] = {
      code: orchSiteMeta(curHost).code,
      status: 'skip',
      opens: curHost === HOST ? engine.opens : 0,
      preds: curHost === HOST ? PRED.ok : 0,
      at: Date.now(),
      note: reason || 'Bỏ qua'
    };
    if (ORCH.idx + 1 >= rq.length) {
      orchFinishCycle();
      return;
    }
    ORCH.idx++;
    ORCH.siteEnteredAt = 0;
    ORCH.phase = 'nav';
    ORCH.switchAt = Date.now() + 150;
    ORCH_RT.navSentAt = 0;
    ORCH_RT.navTarget = '';
    ORCH_RT.accSwitchInFlight = false;
    ORCH.note = orchAccPrefix() + 'Bỏ qua -> chuyển sang ' + orchSiteMeta(rq[ORCH.idx]).code + '...';
    orchSave();
    orchRenderUI();
    raw.st(orchTick, 30);
  }

  // v2.0.2 FIX GỐC: readTurns() và ncssReadTurns() trả về object { found, n }, KHÔNG phải number!
  function orchReadLocalTurns() {
    try {
      if (IS_NCSS_TPL && typeof ncssReadTurns === 'function') {
        const nt = ncssReadTurns();
        if (nt && typeof nt === 'object' && nt.found && typeof nt.n === 'number' && !isNaN(nt.n)) return nt.n;
        if (typeof nt === 'number' && !isNaN(nt)) return nt;
      }
      const rt = readTurns();
      if (rt && typeof rt === 'object' && rt.found && typeof rt.n === 'number' && !isNaN(rt.n)) return rt.n;
      if (typeof rt === 'number' && !isNaN(rt)) return rt;
    } catch (eRT) {}
    try {
      if (typeof NET !== 'undefined' && typeof NET.turns === 'number' && !isNaN(NET.turns) && Date.now() - (NET.turnsAt || 0) < 300000) {
        return NET.turns;
      }
    } catch (eRT2) {}
    return null;
  }

  function orchMarkExpiredAndSkip(reason) {
    const curMeta = orchSiteMeta(HOST);
    ORCH.expired = ORCH.expired || {};
    ORCH.expired[HOST] = { reason: reason || 'Sự kiện đã kết thúc', at: Date.now() };
    ORCH.results[HOST] = {
      code: curMeta.code,
      status: 'expired',
      opens: 0,
      preds: 0,
      at: Date.now(),
      note: 'Hết hạn'
    };
    orchStopLocalEngines(curMeta.code + ': đã hết hạn — tự lọc bỏ.');
    addLog('AUTO SỰ KIỆN FCO: Tự lọc bỏ ' + curMeta.code + ' (' + (reason || 'hết hạn') + ').', 'info');

    if (ORCH.autoFilterExpired !== false) {
      const qIdx = ORCH.queue.indexOf(HOST);
      if (qIdx >= 0) ORCH.queue.splice(qIdx, 1);
      if (Array.isArray(ORCH.runQueue)) {
        const rqIdx = ORCH.runQueue.indexOf(HOST);
        if (rqIdx >= 0) {
          ORCH.runQueue.splice(rqIdx, 1);
          if (rqIdx < ORCH.idx) ORCH.idx = Math.max(0, ORCH.idx - 1);
        }
      }
    } else if (ORCH.active) {
      ORCH.idx++;
    }

    if (!ORCH.active) {
      ORCH.note = curMeta.code + ' đã hết hạn (' + (reason || 'đã đóng') + ') — đã lọc khỏi danh sách.';
      orchSave();
      orchRenderUI();
      return;
    }

    const rq = orchActiveQueue();
    if (!rq.length || ORCH.idx >= rq.length) {
      orchFinishCycle();
      return;
    }
    ORCH.siteEnteredAt = 0;
    ORCH.phase = 'nav';
    ORCH.switchAt = Date.now() + 150;
    ORCH_RT.navSentAt = 0;
    ORCH_RT.navTarget = '';
    ORCH_RT.accSwitchInFlight = false;
    ORCH.note = orchAccPrefix() + curMeta.code + ' hết hạn -> tự lọc & sang ' + orchSiteMeta(rq[ORCH.idx]).code + '...';
    orchSave();
    orchRenderUI();
    raw.st(orchTick, 30);
  }

  function orchProbeCurrentExpired() {
    if (ORCH_RT.expiredChecked) return;
    ORCH_RT.expiredChecked = true;
    const rawFetch = RAW_FETCH || (W.fetch && W.fetch.bind(W)) || fetch;
    const checkDomQuick = () => {
      try {
        const cloneText = ((document.body && document.body.innerText) || '').trim();
        const rootEl = document.querySelector('#root, #app, #__next');
        const hasMountedRoot = !!(rootEl && rootEl.children && rootEl.children.length > 0);
        // v2.1.6: chỉ nhận trang 403 rỗng sau khi đã qua tối thiểu 3.5s tải trang và chưa mount SPA root
        if (document.title === 'FO4' && cloneText.length < 40 && !hasMountedRoot && (Date.now() - PAGE_BOOT_AT) >= 3500) {
          return 'Trang sự kiện đã đóng (403)';
        }
        const sw = swalPopup && swalPopup();
        if (sw && isEventEndedApiMessage(textOf(sw))) {
          return 'Sự kiện đã kết thúc';
        }
      } catch (eDQ) {}
      return null;
    };
    const domReason = checkDomQuick();
    if (domReason) {
      orchMarkExpiredAndSkip(domReason);
      return;
    }

    // Kiểm tra API công khai cùng tên miền (không dính CORS)
    const tryJson = (url) =>
      rawFetch(url, { credentials: 'same-origin' })
        .then((r) => {
          const ct = (r.headers && r.headers.get && r.headers.get('content-type')) || '';
          return ct.indexOf('json') >= 0 ? r.json() : null;
        })
        .catch(() => null);

    Promise.all([
      tryJson('/api/app/param?ids=startTime&ids=endTime&ids=missionStopAt&ids=phase2EndAt&ids=current'),
      tryJson('/api/user/get'),
      HOST === 'legends.fconline.garena.vn' ? tryJson('/api/app/config') : Promise.resolve(null)
    ]).then((res) => {
      const p = res[0];
      const u = res[1];
      const cfg = res[2];
      const now = Date.now();
      if (cfg && cfg.params && typeof cfg.params.rule === 'string') {
        const cleanRule = cfg.params.rule.replace(/&nbsp;/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
        const dmL = /từ\s*:?\s*(?:ngày\s+)?(\d{1,2})[./-](\d{1,2})(?:[./-](20\d{2}))?\s*(?:đến|tới|-|–|—)\s*(?:ngày\s+)?(\d{1,2})[./-](\d{1,2})[./-](20\d{2})/i.exec(cleanRule);
        if (dmL) {
          const isoEndL = dmL[6] + '-' + String(dmL[5]).padStart(2, '0') + '-' + String(dmL[4]).padStart(2, '0');
          const endTsL = Date.parse(isoEndL + 'T23:59:59+07:00');
          if (isFinite(endTsL) && now > endTsL) {
            orchMarkExpiredAndSkip('Hết hạn ' + dmL[4] + '/' + dmL[5] + '/' + dmL[6]);
            return;
          }
        }
      }
      if (p && typeof p === 'object') {
        if (p.payload && p.payload.error_code === 'event_ended') {
          orchMarkExpiredAndSkip(p.payload.message || 'Sự kiện đã kết thúc');
          return;
        }
        const endStr = (typeof p.endTime === 'string' && p.endTime)
          || (typeof p.phase2EndAt === 'string' && p.phase2EndAt)
          || (typeof p.missionStopAt === 'string' && p.missionStopAt)
          || '';
        if (endStr) {
          const endTs = Date.parse(endStr);
          const refNow = (typeof p.current === 'string' && isFinite(Date.parse(p.current))) ? Date.parse(p.current) : now;
          if (isFinite(endTs) && refNow > endTs) {
            orchMarkExpiredAndSkip('Hết hạn ' + endStr.slice(0, 10));
            return;
          }
        }
      }
      if (u && typeof u === 'object' && u.payload && typeof u.payload === 'object') {
        const pl = u.payload;
        if (pl.error_code === 'event_ended' || isEventEndedApiMessage(pl.message)) {
          orchMarkExpiredAndSkip(pl.message || 'Sự kiện đã kết thúc');
          return;
        }
        if (pl.period && typeof pl.period.end_date === 'string') {
          const endTs = Date.parse(pl.period.end_date + 'T23:59:59+07:00');
          if (isFinite(endTs) && now > endTs) {
            orchMarkExpiredAndSkip('Hết hạn ' + pl.period.end_date);
            return;
          }
        }
        // v2.1.7: TYPHU giữ event_started=1 ngay cả sau ngày kết thúc, nhưng event.result đã công bố sau public_time
        if (HOST === 'typhu.fconline.garena.vn' && pl.event && typeof pl.event.public_time === 'string' && pl.event.result) {
          const pubTs = Date.parse(pl.event.public_time.replace(' ', 'T') + '+07:00');
          if (isFinite(pubTs) && now > pubTs + 6 * 3600 * 1000) {
            orchMarkExpiredAndSkip('Hết hạn (đã chốt kết quả ' + pl.event.public_time.slice(0, 10) + ')');
            return;
          }
        }
      }
      const clearExpiredIfActive = () => {
        if (ORCH.expired && ORCH.expired[HOST]) {
          delete ORCH.expired[HOST];
          orchSave();
          orchRenderUI();
        }
      };
      // v2.1.7 / v1.0.7 / v1.1.0: fallback đọc khung ngày sự kiện trong text DOM (+ bundle same-origin) cho các trang không trả end_date (TCSS / THANGCAP / BILAC / TYPHU / VQTG)
      if (IS_TCSS_TPL || HOST === 'bilac.fconline.garena.vn' || HOST === 'typhu.fconline.garena.vn' || HOST === 'vqtg.fconline.garena.vn') {
        const checkDateRangeText = (txt) => {
          if (!txt) return false;
          const dm = /từ\s*:?\s*(?:ngày\s+)?(\d{1,2})[./-](\d{1,2})(?:[./-](20\d{2}))?\s*(?:đến|tới|-|–|—)\s*(?:ngày\s+)?(\d{1,2})[./-](\d{1,2})[./-](20\d{2})/i.exec(txt);
          if (!dm) return false;
          const isoEnd = dm[6] + '-' + String(dm[5]).padStart(2, '0') + '-' + String(dm[4]).padStart(2, '0');
          const endTs = Date.parse(isoEnd + 'T23:59:59+07:00');
          if (isFinite(endTs) && now > endTs) {
            orchMarkExpiredAndSkip('Hết hạn ' + dm[4] + '/' + dm[5] + '/' + dm[6]);
            return true;
          }
          return false;
        };
        try {
          const bodyTxt = (document.body && document.body.innerText) || '';
          if (checkDateRangeText(bodyTxt)) return;
        } catch (eDt) {}
        try {
          const sc = document.querySelector('script[type="module"][src*="index-"], script[src*="/assets/index-"]');
          const src = sc ? sc.getAttribute('src') : '';
          if (src) {
            const abs = new URL(src, location.origin).href;
            if (abs.indexOf(location.origin) === 0) {
              fetch(abs, { credentials: 'omit' })
                .then((r) => (r && r.ok ? r.text() : ''))
                .then((js) => {
                  if (!checkDateRangeText(js)) clearExpiredIfActive();
                })
                .catch(() => { clearExpiredIfActive(); });
              return;
            }
          }
        } catch (eDt2) {}
      }
      // Nếu trang đang hoạt động trở lại -> xóa cờ hết hạn cũ nếu có
      clearExpiredIfActive();
    }).catch(() => {});
  }

  function detectServerErrorPage() {
    try {
      if (findPlay() || findUpdate()) return false;
      const bodyTxt = ((document.body && document.body.innerText) || '').replace(/\s+/g, ' ').trim();
      if (!bodyTxt) return false;
      if (/something went wrong/i.test(bodyTxt) && /error\s*id/i.test(bodyTxt)) return true;
      if (bodyTxt.length < 320 && /\b(502 bad gateway|503 service unavailable|504 gateway timeout|internal server error)\b/i.test(bodyTxt)) return true;
    } catch (eSE) {}
    return false;
  }

  function orchTick() {
    const now = Date.now();
    // Luôn đồng bộ trạng thái nếu tab khác dừng chuỗi trong GM storage (v1.0.8: bỏ qua bản ghi cũ trước mốc startedAt để bấm chạy lại không bị tự tắt!)
    try {
      const latest = GM_getValue(ORCH_KEY, null);
      if (latest && typeof latest === 'object') {
        if (typeof latest.loopMinutes === 'number' && latest.loopMinutes !== ORCH.loopMinutes) {
          ORCH.loopMinutes = Math.max(0, Math.min(1440, latest.loopMinutes));
        }
        if (!latest.active && ORCH.active) {
          if (shouldCrossTabStopOrch(latest, ORCH.active, ORCH_RT.startedAt || 0, now)) {
            ORCH.active = false;
            ORCH.phase = latest.phase || 'idle';
            ORCH.note = latest.note || 'Đã dừng từ tab khác.';
            orchRenderUI();
            return;
          }
          // Bản ghi cũ trước lúc bấm chạy mới -> ghi lại trạng thái active tươi
          orchSave();
        }
      }
    } catch (eSync) {}
    // Chế độ tự khởi chạy ngay khi mở web (nếu user bật sẵn từ Web Studio) — chờ web tải xong hoàn toàn trước
    if (!ORCH_RT.autoBootChecked && !ORCH.active && ORCH.phase === 'idle' && ORCH.autoStartOnBoot && ORCH.queue.length) {
      if (ORCH.queue.indexOf(HOST) >= 0) {
        if (!isWaitPageLoadOn() || checkPageReady().ready) {
          ORCH_RT.autoBootChecked = true;
          orchStart(false);
        }
      } else {
        ORCH_RT.autoBootChecked = true;
      }
    }

    // Đếm ngược chu kỳ lặp lại
    if (!ORCH.active) {
      if (ORCH.phase === 'loop_wait' && ORCH.loopNextAt > 0) {
        if (ORCH.loopMinutes <= 0) {
          ORCH.phase = 'idle';
          ORCH.loopNextAt = 0;
          ORCH.note = 'Đã tắt lặp chu kỳ — chạy 1 lần rồi dừng.';
          orchSave();
          orchRenderUI();
          return;
        }
        if (now >= ORCH.loopNextAt) {
          orchStart(true);
        } else {
          const leftSec = Math.max(1, Math.ceil((ORCH.loopNextAt - now) / 1000));
          const mm = Math.floor(leftSec / 60);
          const ss = leftSec % 60;
          ORCH.note = 'Chờ chu kỳ mới sau ' + mm + 'p ' + (ss < 10 ? '0' : '') + ss + 's...';
          orchRenderUI();
        }
      }
      return;
    }

    const rq = orchActiveQueue();
    if (!rq.length || ORCH.idx >= rq.length) {
      orchFinishCycle();
      return;
    }

    const target = rq[ORCH.idx];
    const targetMeta = orchSiteMeta(target);

    // 1) Khác trang đích -> chuyển URL cực nhanh (150ms, có retry 2s)
    if (HOST !== target) {
      if (ORCH_RT.navSentAt > 0 && ORCH_RT.navTarget === target) {
        if (now - ORCH_RT.navSentAt >= 2000) {
          ORCH.note = orchAccPrefix() + 'Thử chuyển lại sang ' + targetMeta.code + '...';
          orchRenderUI();
          orchNavigate(target, true);
        }
        return;
      }
      if (ORCH.phase !== 'nav' || !ORCH.switchAt) {
        ORCH.phase = 'nav';
        ORCH.switchAt = now + 150;
        ORCH.note = orchAccPrefix() + 'Chuyển sang ' + targetMeta.code + ' (' + (ORCH.idx + 1) + '/' + rq.length + ')...';
        orchSave();
        orchRenderUI();
        return;
      }
      if (now >= ORCH.switchAt) {
        ORCH.switchAt = 0;
        ORCH.siteEnteredAt = 0;
        orchSave();
        orchNavigate(target, false);
      } else {
        ORCH.note = orchAccPrefix() + 'Đang mở ' + targetMeta.code + ' (' + (ORCH.idx + 1) + '/' + rq.length + ')...';
        orchRenderUI();
      }
      return;
    }

    // 1b) v1.0.2 FAST PRE-READY MULTI-ACC GATE: đổi phiên ngầm TRƯỚC checkPageReady() (cắt 2 lần reload + chờ web thừa)
    if (ORCH.multiAccActive && ORCH.accRunId && ORCH.phase !== 'switch') {
      const curHostStagePre = (ORCH.accHostStage && ORCH.accHostStage[HOST]) ? ORCH.accHostStage[HOST] : null;
      const preAct = orchPreReadySwitchAction({
        multiAccActive: true,
        accRunId: ORCH.accRunId,
        phase: ORCH.phase,
        hostStage: curHostStagePre,
        pathname: String(location.pathname || '/'),
        inFlight: !!ORCH_RT.accSwitchInFlight
      });
      if (preAct.action === 'redirect_login' || preAct.action === 'goto_login') {
        const curU0 = ORCH.accRunList[ORCH.accIdx] || '';
        const curAcc0 = accFindByUsername(curU0);
        if (curAcc0) accSyncAuthCred(curAcc0, ORCH.accIdx, ORCH.accRunList.length);
        ORCH.accHostStage = ORCH.accHostStage || {};
        ORCH.accHostStage[HOST] = { runId: ORCH.accRunId, stage: 'login_sent', at: now };
        ORCH_RT.accSwitchInFlight = true;
        ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + preAct.reason;
        orchSave();
        orchRenderUI();
        try { W.location.replace('https://' + HOST + '/user/login'); } catch (eALR) { try { W.location.assign('https://' + HOST + '/user/login'); } catch (eALR2) {} }
        return;
      }
      if (preAct.action === 'wait_switch') {
        ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + preAct.reason;
        orchRenderUI();
        return;
      }
      if (preAct.action === 'bg_logout_and_login') {
        const curU1 = ORCH.accRunList[ORCH.accIdx] || '';
        const curAcc1 = accFindByUsername(curU1);
        if (curAcc1) accSyncAuthCred(curAcc1, ORCH.accIdx, ORCH.accRunList.length);
        ORCH_RT.accSwitchInFlight = true;
        ORCH.accHostStage = ORCH.accHostStage || {};
        ORCH.accHostStage[HOST] = { runId: ORCH.accRunId, stage: 'login_sent', at: now };
        ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + preAct.reason;
        orchSave();
        orchStopLocalEngines('Multi-Acc: đổi phiên siêu nhanh...');
        accClearSiteAuthCaches();
        orchRenderUI();
        const rawFetchBG = RAW_FETCH || (W.fetch && W.fetch.bind(W)) || fetch;
        let logoutUrl = '/user/logout';
        try {
          const loEl0 = findSiteLogoutLink();
          const loHref0 = (loEl0 && loEl0.tagName === 'A') ? String(loEl0.getAttribute('href') || '').trim() : '';
          if (loHref0 && loHref0.charAt(0) === '/') logoutUrl = loHref0;
        } catch (eLH) {}
        const goLoginNow = () => {
          if (!ORCH.active) { ORCH_RT.accSwitchInFlight = false; return; }
          try { W.location.replace('https://' + HOST + '/user/login'); } catch (eGL1) {
            try { W.location.assign('https://' + HOST + '/user/login'); } catch (eGL2) { ORCH_RT.accSwitchInFlight = false; }
          }
        };
        let settled = false;
        const finishSwitch = (resObj) => {
          if (settled) return;
          settled = true;
          if (resObj && resObj.status === 403) {
            ORCH_RT.accSwitchInFlight = false;
            orchMarkExpiredAndSkip('Trang sự kiện đã đóng (403)');
            return;
          }
          goLoginNow();
        };
        raw.st(() => finishSwitch(null), 2500);
        try {
          Promise.resolve(rawFetchBG(logoutUrl, { method: 'GET', credentials: 'include', redirect: 'manual' }))
            .then((r) => finishSwitch(r))
            .catch(() => finishSwitch(null));
        } catch (eBGF) {
          finishSwitch(null);
        }
        return;
      }
    }

    // 2) v2.2.0 CỔNG CHỜ WEB TẢI XONG HOÀN TOÀN: chỉ bắt đầu bước 1 (NV/Mở thẻ/Dự đoán) khi trang tải xong hẳn (trừ khi đã ở pha 'switch' chuẩn bị rời trang)
    if (ORCH.phase !== 'switch' && isWaitPageLoadOn()) {
      const pr = checkPageReady();
      if (!pr.ready) {
        // Khi HTML đã complete (hoặc quá 3.5s) vẫn cho phép dò trang 403/hết hạn để tự lọc bỏ sớm
        if ((document.readyState === 'complete' || (now - PAGE_BOOT_AT) >= 3500) && !ORCH_RT.expiredChecked) {
          orchProbeCurrentExpired();
        }
        ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + pr.reason;
        orchRenderUI();
        return;
      }
    }

    // 2b) v1.0.2 MULTI-ACC SWITCH GATE: xác nhận đã đăng nhập ĐÚNG acc hiện tại trước khi chạy (KHÔNG chạy khi đang ở pha 'switch')
    if (ORCH.multiAccActive && ORCH.accRunId && ORCH.phase !== 'switch') {
      const readyAgeAcc = now - (PAGE_READY.readyAt || PAGE_BOOT_AT);
      const curSiteAuth = siteAuthState();
      const curHostStage = (ORCH.accHostStage && ORCH.accHostStage[HOST]) ? ORCH.accHostStage[HOST] : null;
      const accDec = orchAccountSwitchDecision({
        multiAccActive: true,
        accRunId: ORCH.accRunId,
        hostStage: curHostStage,
        siteAuth: curSiteAuth,
        netAuthState: NET.authState,
        pathname: String(location.pathname || '/'),
        readyAge: readyAgeAcc,
        pageError: detectServerErrorPage(),
        now: now
      });
      if (accDec.action === 'redirect_login') {
        ORCH.note = orchAccPrefix() + targetMeta.code + ': ' + accDec.reason;
        orchRenderUI();
        try { W.location.replace('https://' + HOST + '/user/login'); } catch (eAR1) { try { W.location.assign('https://' + HOST + '/user/login'); } catch (eAR2) {} }
        return;
      }
      if (accDec.action === 'wait') {
        ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + accDec.reason;
        orchRenderUI();
        return;
      }
      if (accDec.action === 'do_logout') {
        ORCH.accHostStage = ORCH.accHostStage || {};
        ORCH.accHostStage[HOST] = { runId: ORCH.accRunId, stage: 'logout_sent', at: now };
        ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + accDec.reason;
        orchSave();
        orchStopLocalEngines('Multi-Acc: đăng xuất phiên cũ...');
        accClearSiteAuthCaches();
        orchRenderUI();
        const loEl = findSiteLogoutLink();
        const loHref = (loEl && loEl.tagName === 'A') ? String(loEl.getAttribute('href') || '').trim() : '';
        if (loHref && /^(\/|https?:\/\/)/i.test(loHref)) {
          try { W.location.assign(loHref); } catch (eLO1) { try { fireClick(loEl); } catch (eLO2) {} }
        } else if (loEl) {
          try { fireClick(loEl); } catch (eLO3) {}
        } else {
          try { W.location.assign('https://' + HOST + '/user/logout'); } catch (eLO4) {}
        }
        return;
      }
      if (accDec.action === 'do_login') {
        const curU = ORCH.accRunList[ORCH.accIdx] || '';
        const curAccObj = accFindByUsername(curU);
        if (curAccObj) accSyncAuthCred(curAccObj, ORCH.accIdx, ORCH.accRunList.length);
        ORCH.accHostStage = ORCH.accHostStage || {};
        ORCH.accHostStage[HOST] = { runId: ORCH.accRunId, stage: 'login_sent', at: now };
        ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + accDec.reason;
        orchSave();
        orchStopLocalEngines('Multi-Acc: đăng nhập tài khoản ' + curU + '...');
        accClearSiteAuthCaches();
        orchRenderUI();
        const liEl = findSiteLoginLink();
        if (liEl) {
          try { fireClick(liEl); } catch (eLI1) { try { W.location.assign('https://' + HOST + '/user/login'); } catch (eLI2) {} }
        } else {
          try { W.location.assign('https://' + HOST + '/user/login'); } catch (eLI3) {}
        }
        return;
      }
      if (accDec.action === 'mark_ready') {
        ORCH.accHostStage = ORCH.accHostStage || {};
        ORCH.accHostStage[HOST] = { runId: ORCH.accRunId, stage: 'ready', at: now };
        ORCH_RT.accSwitchInFlight = false;
        // Reset bộ đếm nhiệm vụ trong ngày (DAY) riêng cho acc mới vừa đăng nhập
        DAY = { d: TODAY, claims: 0, opens: 0, done: null, mx: 0, my: 0 };
        saveDay();
        MC.done = false;
        MC.retries = 0;
        accClearSiteAuthCaches();
        ORCH.siteEnteredAt = 0;
        ORCH_RT.bootSynced = false;
        ORCH.note = orchAccPrefix() + targetMeta.code + ': đã vào đúng tài khoản -> bắt đầu nhận sự kiện...';
        orchSave();
        addLog('MULTI-ACC: ' + ORCH.note, 'good');
        orchRenderUI();
      } else if (accDec.action === 'skip_site') {
        // v1.0.2 FIX DEADLOCK: đánh dấu stage='skipped' + siteEnteredAt trước khi sang pha 'switch' để Pha D chuyển web ngay!
        ORCH.accHostStage = ORCH.accHostStage || {};
        ORCH.accHostStage[HOST] = { runId: ORCH.accRunId, stage: 'skipped', at: now };
        ORCH.siteEnteredAt = ORCH.siteEnteredAt || now;
        ORCH_RT.bootSynced = true;
        ORCH_RT.accSwitchInFlight = false;
        orchStopLocalEngines('Multi-Acc: bỏ qua ' + targetMeta.code);
        ORCH.results[HOST] = {
          code: targetMeta.code,
          status: 'skipped',
          opens: 0,
          preds: 0,
          at: now,
          note: 'Lỗi đổi Acc'
        };
        orchSetPhase('switch', orchAccPrefix() + targetMeta.code + ': ' + accDec.reason + ' -> chuyển web...');
        raw.st(orchTick, 30);
        return;
      }
    }

    // 3) Đang ở đúng trang đích & web đã tải xong hoàn toàn: khởi tạo mốc vào trang (trừ khi đã ở pha 'switch' chuẩn bị rời trang)
    if (!ORCH.siteEnteredAt && ORCH.phase !== 'switch') {
      orchLockFreeOnly();
      orchStopLocalEngines();
      ORCH.siteEnteredAt = now;
      ORCH.phaseEnteredAt = now;
      ORCH.switchAt = 0;
      ORCH_RT.bootSynced = true;
      ORCH_RT.zeroSince = 0;
      ORCH_RT.lastOpens = engine.opens;
      ORCH_RT.lastClaims = engine.claims;
      ORCH_RT.lastPopups = engine.popups;
      ORCH_RT.lastPredOk = PRED.ok;
      ORCH_RT.lastTurns = null;
      ORCH_RT.lastActivityAt = now;
      ORCH_RT.startedAutoHere = false;
      ORCH_RT.startedPredHere = false;
      ORCH_RT.expiredChecked = false;
      ORCH_RT.navSentAt = 0;
      ORCH_RT.navTarget = '';
      orchProbeCurrentExpired();
      const firstPhase = ORCH.doMissions
        ? 'missions'
        : (ORCH.doCards ? 'cards' : (ORCH.doPred && HAS_PRED && (!HAS_QBV || ORCH.qbvAutoVote) ? 'pred' : 'switch'));
      orchSetPhase(firstPhase, orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': web đã tải xong -> bắt đầu...');
      raw.st(orchTick, 30);
      return;
    } else if (!ORCH_RT.bootSynced && ORCH.phase !== 'switch') {
      // Sau khi trang vừa reload (deadWatch / auth.garena.com redirect) -> làm mới các mốc runtime kể từ lúc tải xong
      ORCH_RT.bootSynced = true;
      ORCH.siteEnteredAt = now;
      ORCH.phaseEnteredAt = now;
      ORCH_RT.lastOpens = engine.opens;
      ORCH_RT.lastClaims = engine.claims;
      ORCH_RT.lastPopups = engine.popups;
      ORCH_RT.lastPredOk = PRED.ok;
      ORCH_RT.lastTurns = null;
      ORCH_RT.lastActivityAt = now;
      ORCH_RT.zeroSince = 0;
      ORCH_RT.startedAutoHere = false;
      ORCH_RT.startedPredHere = false;
      ORCH_RT.expiredChecked = false;
      if (ORCH.phase === 'nav' || ORCH.phase === 'idle') {
        ORCH.phase = ORCH.doMissions ? 'missions' : (ORCH.doCards ? 'cards' : 'pred');
      }
      orchSave();
      orchProbeCurrentExpired();
    }

    // Theo dõi hoạt động thật (mở thẻ / nhận NV / đóng popup / dự đoán / bước EPLP-ICP / animation hoặc spin đang bay)
    const phaseElapsedPre = now - (ORCH.phaseEnteredAt || now);
    const hasOpenPopupNow = !!findPopup();
    const overlayBlocksSpin = !!hasBlockingOverlay() && (S.autoOn || (NET.spinInFlight || 0) > 0 || phaseElapsedPre < 3000);
    const recentValidClick = !!(engine.lastPlay > 0 && (now - engine.lastPlay) < 2600 && (engine.deadClickStreak || 0) === 0);
    const isSpinning = !!(
      (NET.spinInFlight || 0) > 0 ||
      hasOpenPopupNow ||
      recentValidClick ||
      ((HAS_IC || HOST === 'epl.fconline.garena.vn') && now < (engine.spinLockUntil || 0)) ||
      isEplSpinningDom() ||
      (typeof PG !== 'undefined' && PG.blocked && (S.autoOn || phaseElapsedPre < 3500)) ||
      overlayBlocksSpin ||
      (HOST === 'vqtg.fconline.garena.vn' && document.querySelector('.spin__type__actions a.is-spinning')) ||
      (HOST === 'typhu.fconline.garena.vn' && (document.querySelector('.spin__board.spining') || document.querySelector('.spin__dice.animation'))) ||
      (HOST === 'toty.fconline.garena.vn' && !!(document.querySelector('.isProcessing, [class*="_isProcessing_"]') || document.querySelector('[class*="lucky-wheel__spin-actions"] button:disabled'))) ||
      (HOST === 'xmas.fconline.garena.vn' && !!(document.querySelector('[class*="lucky-globe__globe-body--shaking"], [class*="lucky-globe__inner-light--glowing"]') || document.querySelector('button[class*="lucky-globe__play-one-btn"]:disabled')))
    );
    const curTurnsNow = orchReadLocalTurns();
    const curPredSig = HAS_EPL && typeof EPLP !== 'undefined'
      ? (EPLP.mode + ':' + EPLP.step + ':' + EPLP.autoSeq + ':' + EPLP.subTarget + ':' + EPLP.roundsTried)
      : (HAS_IC && typeof ICP !== 'undefined'
        ? (ICP.mode + ':' + ICP.step + ':' + ICP.autoSeq + ':' + ICP.sideIdx)
        : '');
    const realOpensAdvanced = (engine.opens !== ORCH_RT.lastOpens) && (engine.deadClickStreak || 0) === 0;
    if (
      realOpensAdvanced ||
      engine.claims !== ORCH_RT.lastClaims ||
      engine.popups !== ORCH_RT.lastPopups ||
      PRED.ok !== ORCH_RT.lastPredOk ||
      (NET.lastSpinReqAt || 0) !== ORCH_RT.lastSpinReqAt ||
      (NET.lastSpinResAt || 0) !== ORCH_RT.lastSpinResAt ||
      (curPredSig && curPredSig !== ORCH_RT.lastPredSig) ||
      (curTurnsNow !== null && ORCH_RT.lastTurns !== null && curTurnsNow !== ORCH_RT.lastTurns) ||
      isSpinning
    ) {
      ORCH_RT.lastOpens = engine.opens;
      ORCH_RT.lastClaims = engine.claims;
      ORCH_RT.lastPopups = engine.popups;
      ORCH_RT.lastPredOk = PRED.ok;
      ORCH_RT.lastSpinReqAt = NET.lastSpinReqAt || 0;
      ORCH_RT.lastSpinResAt = NET.lastSpinResAt || 0;
      if (curPredSig) ORCH_RT.lastPredSig = curPredSig;
      ORCH_RT.lastActivityAt = now;
      ORCH_RT.zeroSince = 0;
    }
    if (curTurnsNow !== null) ORCH_RT.lastTurns = curTurnsNow;

    // Giới hạn thời gian tối đa cho 1 trang (chống treo chuỗi)
    const maxMs = Math.max(1, Number(ORCH.maxMinPerSite) || 5) * 60000;
    if (ORCH.phase !== 'switch' && now - ORCH.siteEnteredAt >= maxMs) {
      orchStopLocalEngines('Hết giới hạn ' + ORCH.maxMinPerSite + 'p trên ' + targetMeta.code);
      ORCH.results[HOST] = {
        code: targetMeta.code,
        status: 'timeout',
        opens: engine.opens,
        preds: PRED.ok,
        at: now,
        note: 'Hết ' + ORCH.maxMinPerSite + 'p'
      };
      orchSetPhase('switch', targetMeta.code + ': hết giới hạn thời gian -> chuyển web...');
      return;
    }

    const phaseElapsed = now - (ORCH.phaseEnteredAt || now);
    const readyAge = now - (PAGE_READY.readyAt || PAGE_BOOT_AT);
    const legendsOpenNow = (HOST === 'legends.fconline.garena.vn' && typeof legendsModalOpen === 'function' && !!legendsModalOpen());
    const eplTeamOpenNow = (HOST === 'epl.fconline.garena.vn' && typeof eplTeamModalOpen === 'function' && !!eplTeamModalOpen());
    const onboardingOpenNow = legendsOpenNow || eplTeamOpenNow;
    if (onboardingOpenNow) {
      ORCH_RT.lastActivityAt = now;
      ORCH_RT.zeroSince = 0;
    }

    // v2.2.1 CHỐNG BỎ WEB OAN: dùng readyAge (sau khi web tải xong hẳn) + không tự huỷ đăng nhập sau 240ms
    if (ORCH.phase === 'missions' || ORCH.phase === 'cards') {
      const orchAuth = siteAuthState();
      if (orchAuth !== 'out' && ORCH_RT.loginClickSentAt > 0) {
        ORCH_RT.loginClickSentAt = 0;
      }
      let priorLoginFailed = false;
      try {
        const stL = deadStore();
        const rawL = stL ? stL.getItem('fco_ss_orch_login') : null;
        if (rawL) {
          const oL = JSON.parse(rawL);
          // Chỉ tính là lần thử trước thất bại nếu được ghi TRƯỚC khi tải trang hiện tại (< PAGE_BOOT_AT)
          if (oL && oL.host === HOST && (oL.at || 0) < PAGE_BOOT_AT && now - (oL.at || 0) < 60000) {
            priorLoginFailed = true;
          }
        }
      } catch (eOL1) {}
      const loginBtn = (orchAuth === 'out') ? findSiteLoginLink() : null;
      const authDec = orchAuthDecision({
        orchAuth: orchAuth,
        netAuthState: NET.authState,
        readyAge: readyAge,
        now: now,
        loginClickSentAt: ORCH_RT.loginClickSentAt || 0,
        priorLoginFailed: priorLoginFailed,
        mcBounceBlocked: mcBounceBlocked(),
        hasLoginBtn: !!loginBtn
      });
      if (authDec.action === 'wait') {
        ORCH.note = '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + authDec.reason;
        orchRenderUI();
        return;
      }
      if (authDec.action === 'click_login' && loginBtn) {
        ORCH_RT.loginClickSentAt = now;
        try {
          const stL = deadStore();
          if (stL) stL.setItem('fco_ss_orch_login', JSON.stringify({ host: HOST, at: now }));
        } catch (eOL2) {}
        orchStopLocalEngines();
        ORCH.note = '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + authDec.reason;
        orchRenderUI();
        // v1.0.5 TOTY: nút header chỉ mở modal .popup-login (chọn Garena/FB/Google) -> điều hướng thẳng /user/login để đăng nhập Garena ngay!
        if (HOST === 'toty.fconline.garena.vn') {
          try { W.location.assign('/user/login?next=' + encodeURIComponent(location.href)); } catch (eTL) { fireClick(loginBtn); }
        } else {
          fireClick(loginBtn);
        }
        return;
      }
      if (authDec.action === 'skip') {
        orchStopLocalEngines('Chưa đăng nhập trên ' + targetMeta.code);
        ORCH.results[HOST] = {
          code: targetMeta.code,
          status: 'skipped',
          opens: engine.opens,
          preds: PRED.ok,
          at: now,
          note: 'Chưa đăng nhập'
        };
        orchSetPhase('switch', targetMeta.code + ': ' + authDec.reason + ' -> chuyển web...');
        return;
      }
    }

    // PHA A: CHECK & NHẬN NHIỆM VỤ (v2.2.1: tôn trọng modal chọn Huyền Thoại LEGENDS; v2.2.4: CYBER tự vào /missions-cyber)
    if (ORCH.phase === 'missions') {
      if (S.autoOn) stopAuto('Đang check nhiệm vụ...', 'info');
      if (S.predOn) stopPred('Đang check nhiệm vụ...', 'info');
      if (HOST === 'cyber.fconline.garena.vn' && String(location.pathname || '/').indexOf('/missions-cyber') !== 0) {
        if (!ORCH_RT.cyberNavAt || (now - ORCH_RT.cyberNavAt) >= 2500) {
          ORCH_RT.cyberNavAt = now;
          ORCH.phaseEnteredAt = now;
          const mLink = document.querySelector('a[href="/missions-cyber"], a[href*="/missions-cyber"]');
          if (mLink && visible(mLink)) {
            fireClick(mLink);
          } else {
            try { W.location.assign('https://cyber.fconline.garena.vn/missions-cyber'); } catch (eCN) {}
          }
          ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': đang mở trang Nhiệm vụ (/missions-cyber)...';
          orchRenderUI();
        }
        return;
      }
      if (onboardingOpenNow) {
        ORCH.phaseEnteredAt = now;
        ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + (eplTeamOpenNow ? 'đang tự chọn CLB yêu thích...' : 'đang tự chọn Huyền Thoại / thẻ VN +1...');
        orchRenderUI();
        return;
      }
      if (ORCH.doMissions && !MC.done && !MC.running && phaseElapsed >= 0 && phaseElapsed < 7500) {
        try { missionCheckStart(true); } catch (eMC) {}
      }
      // v1.0.3 EPL: bấm nút nhận điểm miễn phí hằng ngày (a.icon-claim -> /user/claim-free-points) đúng 1 lần sau khi xong check NV
      if (HOST === 'epl.fconline.garena.vn' && (MC.done || !ORCH.doMissions || phaseElapsed >= 4500)) {
        const eplFreeBtn = document.querySelector('a.icon-claim');
        const eplBtnVis = !!(eplFreeBtn && visible(eplFreeBtn) && !isDisabled(eplFreeBtn));
        if (shouldClickEplFreePoints({
          host: HOST,
          doMissions: ORCH.doMissions,
          alreadyTried: !!ORCH_RT.eplFreePointsTried,
          authState: siteAuthState(),
          onboardingOpen: onboardingOpenNow,
          mcRunning: !!MC.running,
          hasPopup: hasOpenPopupNow,
          hasClaimBtn: eplBtnVis
        })) {
          ORCH_RT.eplFreePointsTried = true;
          ORCH_RT.eplFreePointsAt = now;
          ORCH_RT.lastActivityAt = now;
          fireClick(eplFreeBtn);
          engine.claims++;
          addLog('EPL: đã bấm nhận điểm miễn phí hằng ngày (a.icon-claim).', 'good');
          ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': đang nhận điểm miễn phí hằng ngày...';
          orchRenderUI();
          return;
        }
        if (ORCH_RT.eplFreePointsTried && ORCH_RT.eplFreePointsAt && (now - ORCH_RT.eplFreePointsAt) < 1100) {
          ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': đang xác nhận điểm miễn phí hằng ngày...';
          orchRenderUI();
          return;
        }
      }
      if (!ORCH.doMissions || MC.done || phaseElapsed >= 11000) {
        const nextP = ORCH.doCards
          ? 'cards'
          : (ORCH.doPred && HAS_PRED && (!HAS_QBV || ORCH.qbvAutoVote) ? 'pred' : 'switch');
        orchSetPhase(nextP, orchAccPrefix() + targetMeta.code + ': xong NV -> ' + (nextP === 'cards' ? 'mở thẻ miễn phí' : nextP === 'pred' ? 'dự đoán' : 'chuyển web'));
      } else {
        ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': đang check nhiệm vụ (' + (phaseElapsed / 1000).toFixed(1) + 's)...';
        orchRenderUI();
      }
      return;
    }

    // PHA B: MỞ THẺ / QUAY LƯỢT MIỄN PHÍ & NHẬN MỐC QUÀ (v2.2.1 CHỐNG BỎ SỚM + v2.2.4 SKHT daily-cap)
    if (ORCH.phase === 'cards') {
      orchLockFreeOnly();
      if (S.predOn && !HAS_QBV) stopPred('Đang mở thẻ miễn phí...', 'info');
      if (onboardingOpenNow) {
        ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': ' + (eplTeamOpenNow ? 'đang tự chọn CLB yêu thích...' : 'đang tự chọn Huyền Thoại / thẻ VN +1...');
        orchRenderUI();
        return;
      }
      const turns = curTurnsNow;
      const hasPlayBtn = !!findPlay();
      const skhtDailyCapped = (HOST === 'skht.fconline.garena.vn' && typeof SKW !== 'undefined' && (SKW.noMoreUntil || 0) > now);
      const noTurnHold = (engine.noTurnHoldUntil > now) || skhtDailyCapped;
      if (!ORCH_RT.startedAutoHere || (!S.autoOn && turns !== null && turns > 0 && !noTurnHold && !(typeof PG !== 'undefined' && PG.blocked))) {
        ORCH_RT.startedAutoHere = true;
        if (!S.autoOn && (turns === null ? hasPlayBtn : turns > 0) && !noTurnHold) {
          startAuto('AUTO SỰ KIỆN FCO: quay lượt miễn phí trên ' + targetMeta.code + '...');
        }
      }
      // Trước khi rời pha mở thẻ, nếu có mốc quà tích lũy đang mở khóa (VD: EPL Tích lũy lượt chơi) -> nhận nốt!
      const claimBtn = (!isSpinning && !hasOpenPopupNow && (turns === 0 || ORCH_CLAIM_ONLY_HOSTS[HOST])) ? findMissionClaim() : null;
      if (claimBtn && (now - (ORCH_RT.lastMilestoneClickAt || 0)) >= 1200) {
        ORCH_RT.lastMilestoneClickAt = now;
        ORCH_RT.lastActivityAt = now;
        ORCH_RT.zeroSince = 0;
        if (MC && MC.claimedEls) try { MC.claimedEls.add(claimBtn); } catch (eCM) {}
        fireClick(claimBtn);
        engine.claims++;
        ORCH.note = '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': đang nhận mốc quà miễn phí...';
        orchRenderUI();
        return;
      }

      const skhtBusy = (HOST === 'skht.fconline.garena.vn' && typeof SKW !== 'undefined' && (SKW.phase === 'switch' || SKW.phase === 'claim'));
      const idleAfterActivity = now - ORCH_RT.lastActivityAt;
      const looksDone = orchCardsShouldExit({
        skhtBusy: skhtBusy,
        isSpinning: isSpinning,
        hasPopup: hasOpenPopupNow,
        mcRunning: !!MC.running,
        hasMilestoneClaim: !!claimBtn,
        legendsModalOpen: legendsOpenNow,
        eplTeamModalOpen: eplTeamOpenNow,
        turns: turns,
        noTurnHold: noTurnHold,
        hasPlayBtn: hasPlayBtn,
        autoOn: !!S.autoOn,
        claimOnly: !!ORCH_CLAIM_ONLY_HOSTS[HOST],
        pageAge: readyAge,
        phaseElapsed: phaseElapsed,
        idleAfterActivity: idleAfterActivity
      });

      const totyVotingPending = (HOST === 'toty.fconline.garena.vn' && ORCH.totyAutoVote !== false && S.totyVote !== false && !TOTY_VOTE.done && siteAuthState() !== 'out' && phaseElapsed < 40000);
      if (looksDone && !totyVotingPending) {
        if (!ORCH_RT.zeroSince) ORCH_RT.zeroSince = now;
        const stableNeed = ORCH_CLAIM_ONLY_HOSTS[HOST] ? 250 : 400;
        if (now - ORCH_RT.zeroSince >= stableNeed) {
          if (S.autoOn) stopAuto('AUTO SỰ KIỆN FCO: hết lượt miễn phí trên ' + targetMeta.code + '.', 'good');
          const nextP = (ORCH.doPred && HAS_PRED && (!HAS_QBV || ORCH.qbvAutoVote)) ? 'pred' : 'switch';
          orchSetPhase(nextP, orchAccPrefix() + targetMeta.code + ': xong mở thẻ (' + engine.opens + ' lượt) -> ' + (nextP === 'pred' ? 'dự đoán' : 'chuyển web'));
          return;
        }
      } else {
        ORCH_RT.zeroSince = 0;
        if (totyVotingPending) {
          ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': đang tự bình chọn đội hình 27 TOTY...';
          orchRenderUI();
          return;
        }
      }

      ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': mở thẻ miễn phí' +
        (turns !== null ? (' (còn ' + turns + ' lượt)') : '') + ' | đã mở: ' + engine.opens;
      orchRenderUI();
      return;
    }

    // PHA C: DỰ ĐOÁN TRẬN / PHỤ / BỘ TỨ (v2.1.6: KHÔNG cắt ngang khi EPL/ALLSTAR đang quét vòng hoặc chuyển tab)
    if (ORCH.phase === 'pred') {
      if (S.autoOn && !HAS_QBV) stopAuto('Chuyển sang dự đoán...', 'info');
      if (!HAS_PRED || (HAS_QBV && !ORCH.qbvAutoVote)) {
        orchSetPhase('switch', orchAccPrefix() + targetMeta.code + ': bỏ qua dự đoán -> chuyển web...');
        return;
      }
      if (!ORCH_RT.startedPredHere) {
        ORCH_RT.startedPredHere = true;
        if (typeof PRED !== 'undefined' && PRED.cooldown > now) PRED.cooldown = 0;
        if (!S.predOn) {
          try { togglePred(); } catch (eTP) {}
        }
      }
      const idleMs = now - ORCH_RT.lastActivityAt;
      const longCooldown = typeof PRED !== 'undefined' && (PRED.cooldown - now) > 8000;
      const isStructuredPred = !!(HAS_EPL || HAS_IC);
      const structuredMode = HAS_EPL && typeof EPLP !== 'undefined'
        ? EPLP.mode
        : (HAS_IC && typeof ICP !== 'undefined' ? ICP.mode : 'idle');
      const predDone = orchPredShouldExit({
        startedPredHere: !!ORCH_RT.startedPredHere,
        predOn: !!S.predOn,
        phaseElapsed: phaseElapsed,
        longCooldown: longCooldown,
        isStructuredPred: isStructuredPred,
        structuredMode: structuredMode,
        predBusy: !!(typeof PRED !== 'undefined' && PRED.busy),
        idleMs: idleMs
      });
      if (predDone) {
        if (S.predOn) stopPred('AUTO SỰ KIỆN FCO: hoàn tất dự đoán trên ' + targetMeta.code + '.', 'good');
        if (HAS_QBV && S.qbvVote) { S.qbvVote = false; saveS(); syncUI(); }
        orchSetPhase('switch', orchAccPrefix() + targetMeta.code + ': xong dự đoán (' + PRED.ok + ' kèo) -> chuyển web...');
        return;
      }
      ORCH.note = orchAccPrefix() + '[' + (ORCH.idx + 1) + '/' + rq.length + '] ' + targetMeta.code + ': đang dự đoán (' + PRED.ok + ' thành công, ' + (phaseElapsed / 1000).toFixed(1) + 's)...';
      orchRenderUI();
      return;
    }

    // PHA D: LƯU KẾT QUẢ & CHUYỂN WEB TIẾP THEO (v1.0.2: 200ms siêu mượt, xong HẾT mọi sự kiện của 1 acc mới sang acc kế)
    if (ORCH.phase === 'switch') {
      if (!ORCH.results[HOST]) {
        ORCH.results[HOST] = {
          code: targetMeta.code,
          status: 'done',
          opens: engine.opens,
          preds: PRED.ok,
          at: now,
          note: 'Xong'
        };
        orchSave();
      }
      if (!ORCH.autoSwitch) {
        ORCH.active = false;
        ORCH.phase = 'done';
        ORCH.note = orchAccPrefix() + 'Xong ' + targetMeta.code + ' (đã tắt tự đổi web).';
        orchSave();
        orchRenderUI();
        return;
      }
      if (ORCH.idx + 1 >= rq.length) {
        orchFinishCycle();
        return;
      }
      const nextHost = rq[ORCH.idx + 1];
      const nextMeta = orchSiteMeta(nextHost);
      if (!ORCH.switchAt) {
        ORCH.switchAt = now + 200;
        orchSave();
      }
      ORCH.note = orchAccPrefix() + 'Xong ' + targetMeta.code + ' (' + (ORCH.idx + 1) + '/' + rq.length + ') -> mở ' + nextMeta.code + '...';
      orchRenderUI();
      if (now >= ORCH.switchAt) {
        ORCH.idx++;
        ORCH.siteEnteredAt = 0;
        ORCH.phase = 'nav';
        ORCH.switchAt = 0;
        orchSave();
        orchNavigate(nextHost, false);
      }
    }
  }

  function orchRenderAccountsUI() {
    const badge = document.getElementById('fco-ss-sec-accounts-badge');
    const enCb = document.getElementById('fco-ss-acc-enabled');
    const listEl = document.getElementById('fco-ss-acc-list');
    const enabledCount = accEnabledList().length;
    if (badge) {
      badge.textContent = ACCS.enabled && enabledCount > 0
        ? (enabledCount + ' acc · BẬT')
        : (ACCS.list.length + ' acc');
      badge.style.color = ACCS.enabled && enabledCount > 0 ? '#04150c' : '#7dffb0';
      badge.style.background = ACCS.enabled && enabledCount > 0 ? '#00e676' : '#123527';
    }
    if (enCb) enCb.checked = !!ACCS.enabled;
    if (!listEl) return;
    listEl.innerHTML = '';
    if (!ACCS.list.length) {
      const empty = el('div', { style: 'font-size:10px;color:#8bbca5;padding:6px 4px;text-align:center;' });
      empty.textContent = 'Chưa có tài khoản nào. Thêm TK/MK ở trên hoặc dán danh sách tk|mk.';
      listEl.appendChild(empty);
      return;
    }
    const curRunU = (ORCH.active && ORCH.multiAccActive && Array.isArray(ORCH.accRunList))
      ? (ORCH.accRunList[ORCH.accIdx] || '')
      : '';
    ACCS.list.forEach((acc, idx) => {
      const isCur = !!(curRunU && curRunU.toLowerCase() === acc.u.toLowerCase());
      const resObj = (ORCH.accResults && ORCH.accResults[acc.u]) ? ORCH.accResults[acc.u] : null;
      const rowEl = el('div', {
        style: 'display:flex;align-items:center;gap:5px;padding:3px 4px;border-radius:5px;font-size:10.5px;' +
          'background:' + (isCur ? 'rgba(0,230,118,.16)' : 'transparent') + ';margin-bottom:2px;'
      });
      const cb = el('input', { type: 'checkbox', style: 'accent-color:#00e676;cursor:pointer;margin:0;' });
      cb.checked = acc.on !== false;
      cb.addEventListener('change', () => {
        ACCS.list[idx].on = cb.checked;
        accSave();
        orchRenderUI();
      });
      const idxSpan = el('span', { style: 'font-size:9.5px;color:#7dffb0;font-weight:700;min-width:16px;' });
      idxSpan.textContent = (idx + 1) + '.';
      const uSpan = el('span', { style: 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#e8fff4;font-weight:' + (isCur ? '800' : '600') + ';' });
      uSpan.textContent = acc.u;
      const stSpan = el('span', {
        style: 'font-size:9.5px;font-weight:700;white-space:nowrap;color:' +
          (isCur ? '#7dffb0' : (resObj ? (resObj.status === 'done' ? '#39e75f' : '#ff8f8f') : '#8bbca5')) + ';'
      });
      stSpan.textContent = isCur ? 'ĐANG CHẠY' : (resObj ? (resObj.status === 'done' ? ('✓ ' + resObj.opens + ' thẻ') : resObj.note) : '••••');
      const delBtn = el('button', {
        type: 'button',
        title: 'Xóa tài khoản ' + acc.u,
        style: 'background:#3a1519;color:#ff8f8f;border:none;border-radius:4px;padding:1px 5px;font-size:10px;cursor:pointer;font-weight:800;'
      });
      delBtn.textContent = '×';
      delBtn.addEventListener('click', () => {
        ACCS.list.splice(idx, 1);
        accSave();
        orchRenderUI();
      });
      rowEl.appendChild(cb);
      rowEl.appendChild(idxSpan);
      rowEl.appendChild(uSpan);
      rowEl.appendChild(stSpan);
      rowEl.appendChild(delBtn);
      listEl.appendChild(rowEl);
    });
  }

  function orchRenderUI() {
    const rq = orchActiveQueue();
    const btn = document.getElementById('fco-ss-orch-toggle');
    const skipBtn = document.getElementById('fco-ss-orch-skip');
    const skipAccBtn = document.getElementById('fco-ss-orch-skip-acc');
    const st = document.getElementById('fco-ss-orch-status');
    const sum = document.getElementById('fco-ss-orch-summary');
    const siteBadge = document.getElementById('fco-ss-sec-sites-badge');
    const enabledAccCount = ACCS.enabled ? accEnabledList().length : 0;
    if (btn) {
      btn.textContent = ORCH.active
        ? ('DỪNG AUTO ' + (ORCH.multiAccActive ? ('(' + ((ORCH.accIdx || 0) + 1) + '/' + (ORCH.accRunList.length || 1) + ' ACC)') : 'SỰ KIỆN FCO'))
        : (ORCH.phase === 'loop_wait'
            ? 'HỦY CHỜ LẶP CHU KỲ'
            : (enabledAccCount > 0
                ? ('BẮT ĐẦU AUTO (' + enabledAccCount + ' ACC × ' + ORCH.queue.length + ' WEB)')
                : ('BẮT ĐẦU AUTO SỰ KIỆN FCO (' + ORCH.queue.length + ' WEB)')));
      btn.style.background = (ORCH.active || ORCH.phase === 'loop_wait')
        ? 'linear-gradient(135deg,#ff5252,#c62828)'
        : 'linear-gradient(135deg,#00e676,#00875a)';
      btn.style.color = (ORCH.active || ORCH.phase === 'loop_wait') ? '#fff' : '#04150c';
    }
    if (skipBtn) {
      skipBtn.style.display = ORCH.active ? '' : 'none';
    }
    if (skipAccBtn) {
      skipAccBtn.style.display = (ORCH.active && ORCH.multiAccActive) ? '' : 'none';
    }
    if (st) {
      st.textContent = ORCH.note || ('Sẵn sàng trên ' + SITE_NAME + ' (' + ORCH.queue.length + ' sự kiện).');
      st.style.color = ORCH.active ? '#7dffb0' : (ORCH.phase === 'done' ? '#39e75f' : '#ffd75e');
    }
    if (siteBadge) {
      siteBadge.textContent = ORCH.queue.length + '/' + ORCH_SITES.length + ' web';
    }
    const loopSel = document.getElementById('fco-ss-orch-loop');
    if (loopSel && loopSel.value !== String(ORCH.loopMinutes || 0)) {
      loopSel.value = String(ORCH.loopMinutes || 0);
    }
    // Thanh 4 pha trực quan: 1. NV -> 2. THẺ -> 3. DĐ -> 4. ĐỔI WEB
    const phaseOrder = ['missions', 'cards', 'pred', 'switch'];
    const curPhaseKey = ORCH.phase === 'nav' ? 'switch' : ORCH.phase;
    const curPhaseIdx = ORCH.active ? phaseOrder.indexOf(curPhaseKey) : (ORCH.phase === 'done' ? 4 : -1);
    phaseOrder.forEach((pk, idx) => {
      const cell = document.getElementById('fco-ss-phase-' + pk);
      if (!cell) return;
      const isCur = ORCH.active && idx === curPhaseIdx;
      const isDone = curPhaseIdx > idx;
      cell.style.background = isCur ? '#0f472e' : (isDone ? '#0b291c' : '#0a1912');
      cell.style.borderColor = isCur ? '#00e676' : (isDone ? '#267550' : '#173c2b');
      cell.style.color = isCur ? '#7dffb0' : (isDone ? '#4cd98d' : '#658f7c');
    });

    if (sum) {
      const keys = Object.keys(ORCH.results || {});
      if (!keys.length) {
        sum.textContent = 'Đang chọn ' + ORCH.queue.length + '/' + ORCH_SITES.length + ' sự kiện · Khóa FC/MC & cắt 100% animation.';
      } else {
        sum.textContent = keys.map((h) => {
          const r = ORCH.results[h];
          return r.code + ': ' + r.opens + ' thẻ' + (r.preds ? ('/' + r.preds + ' kèo') : '') + ' (' + r.note + ')';
        }).join(' | ');
      }
    }
    const listWrap = document.getElementById('fco-ss-orch-sites');
    if (listWrap) {
      const cbs = listWrap.querySelectorAll('input[data-orch-host]');
      cbs.forEach((cb) => {
        const h = cb.getAttribute('data-orch-host');
        cb.checked = ORCH.queue.indexOf(h) >= 0;
        const row = cb.closest('[data-orch-row]');
        if (row) {
          const isCurTarget = ORCH.active && rq[ORCH.idx] === h;
          const isExp = !!(ORCH.expired && ORCH.expired[h]);
          row.style.background = isCurTarget ? 'rgba(0,230,118,.14)' : 'transparent';
          row.style.opacity = isExp ? '0.52' : '1';
          const tag = row.querySelector('[data-orch-exp]');
          if (tag) tag.textContent = isExp ? ' [HẾT HẠN]' : '';
        }
      });
    }
    orchRenderAccountsUI();
  }

  // Giữ tương thích ngược (v2.1.0 gom tất cả vào 1 panel duy nhất "AUTO SỰ KIỆN FCO")
  function switchTab() {
    orchRenderUI();
  }

  function buildPanel() {
    const pos = GM_getValue(HK('fco_ss_pos'), null); // vị trí panel riêng theo từng trang

    P.wrap = el('div', {
      id: 'fco-ss-panel',
      style: 'position:fixed;z-index:2147483647;width:280px;box-sizing:border-box;' +
        'background:linear-gradient(165deg,#0e241a 0%,#071410 100%);' +
        'border:1px solid #1f5c40;border-radius:14px;box-shadow:0 10px 34px rgba(0,0,0,.55);' +
        'color:#e8fff4;font:12.5px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,Arial;' +
        'user-select:none;padding:0;overflow:hidden;'
    });
    if (pos && typeof pos.left === 'number') {
      P.wrap.style.left = Math.max(0, Math.min(pos.left, W.innerWidth - 60)) + 'px';
      P.wrap.style.top = Math.max(0, Math.min(pos.top, W.innerHeight - 40)) + 'px';
    } else {
      P.wrap.style.right = '16px'; P.wrap.style.top = '16px';
    }

    // ---- Header hợp nhất: AUTO SỰ KIỆN FCO (tự đọc GM_info.script.version) ----
    const grip = el('span', { style: 'color:#7dffb0;font-size:14px;line-height:1;letter-spacing:1px;cursor:grab;', title: '⠿ Kéo thanh này để di chuyển panel - nhấp ĐÚP chuột = về góc trên phải' });
    grip.textContent = '⠿';
    const title = el('span', { style: 'font-weight:800;letter-spacing:.35px;font-size:12.5px;color:#7dffb0;white-space:nowrap;' });
    title.textContent = 'AUTO SỰ KIỆN FCO v' + SCRIPT_VER;
    const mini = el('button', {
      style: 'background:#123527;border:none;color:#7dffb0;width:22px;height:22px;border-radius:6px;' +
        'cursor:pointer;font-weight:800;font-size:12px;line-height:1;',
      title: 'Thu gọn'
    }, [document.createTextNode('-')]);
    mini.addEventListener('click', () => collapse(true));
    const header = el('div', {
      id: 'fco-ss-dragbar',
      style: 'display:flex;align-items:center;gap:6px;padding:9px 10px;cursor:grab;touch-action:none;user-select:none;' +
        'background:rgba(0,230,118,.08);border-bottom:1px solid #1f5c40;'
    }, [grip, title, el('span', { style: 'flex:1' }), mini]);
    P.wrap.appendChild(header);

    // ---- Body hợp nhất (KHÔNG chia 3 tab rời) ----
    const body = el('div', {
      id: 'fco-ss-body',
      style: 'padding:9px 10px;max-height:calc(100vh - 80px);overflow-y:auto;overflow-x:hidden;'
    });

    // Helper tạo mục thu/mở gọn gàng (accordion drawer)
    const mkDrawer = (secId, titleTxt, badgeId, badgeTxt, openByDefault) => {
      const box = el('div', {
        id: 'fco-ss-sec-' + secId,
        style: 'margin-top:7px;background:#0a1c14;border:1px solid #194531;border-radius:9px;overflow:hidden;'
      });
      const arrow = el('span', { style: 'font-size:10px;color:#7dffb0;width:12px;text-align:center;' });
      arrow.textContent = openByDefault ? '▾' : '▸';
      const lbl = el('span', { style: 'flex:1;font-weight:800;font-size:11px;color:#d7ffe9;letter-spacing:.25px;' });
      lbl.textContent = titleTxt;
      const headKids = [arrow, lbl];
      if (badgeTxt) {
        const bg = el('span', {
          id: badgeId || undefined,
          style: 'font-size:10px;font-weight:700;color:#7dffb0;background:#123527;padding:1px 6px;border-radius:5px;'
        });
        bg.textContent = badgeTxt;
        headKids.push(bg);
      }
      const btn = el('button', {
        type: 'button',
        style: 'width:100%;display:flex;align-items:center;gap:5px;padding:7px 8px;background:rgba(0,230,118,.05);' +
          'border:none;cursor:pointer;text-align:left;color:inherit;'
      }, headKids);
      const content = el('div', {
        id: 'fco-ss-sec-body-' + secId,
        style: 'padding:7px 8px;border-top:1px solid #163d2b;' + (openByDefault ? '' : 'display:none;')
      });
      let isOpen = !!openByDefault;
      btn.addEventListener('click', () => {
        isOpen = !isOpen;
        content.style.display = isOpen ? '' : 'none';
        arrow.textContent = isOpen ? '▾' : '▸';
      });
      box.appendChild(btn);
      box.appendChild(content);
      return { box: box, content: content };
    };

    // Helper hàng checkbox cho cài đặt S
    const row = (id, label) => {
      const c = el('input', { type: 'checkbox', id: id, style: 'accent-color:#00e676;cursor:pointer;margin:0 6px 0 0;' });
      c.addEventListener('change', () => {
        S[id.replace('fco-ss-', '')] = c.checked; saveS();
        if (id === 'fco-ss-cssKill' || id === 'fco-ss-animAll') {
          applyCssKill();
          animScanNow();
          animSweep();
          if (id === 'fco-ss-animAll' && c.checked) animObserve();
        }
        if (id === 'fco-ss-autoUpdate') {
          ORCH.doMissions = c.checked; orchSave();
          const om = document.getElementById('fco-ss-orch-cb-doMissions');
          if (om) om.checked = c.checked;
          if (c.checked && isAutoWorkAllowed()) missionCheckStart();
        }
        if (id === 'fco-ss-waitPageLoad') {
          ORCH.waitPageLoad = c.checked; orchSave();
          const ow = document.getElementById('fco-ss-orch-cb-waitPageLoad');
          if (ow) ow.checked = c.checked;
        }
      });
      return el('label', {
        style: 'display:flex;align-items:center;font-size:11px;color:#d7ffe9;' +
          'background:#0d1f17;border-radius:7px;padding:4px 7px;margin-bottom:4px;cursor:pointer;'
      }, [c, document.createTextNode(' ' + label)]);
    };

    // ---- 1) KHỐI ĐIỀU KHIỂN TRUNG TÂM (1 NÚT CHẠY TẤT CẢ KHÔNG XUNG ĐỘT) ----
    const oToggle = el('button', {
      id: 'fco-ss-orch-toggle',
      style: 'width:100%;border:none;border-radius:9px;padding:10px 6px;color:#04150c;' +
        'font-weight:900;font-size:12.5px;letter-spacing:.35px;cursor:pointer;' +
        'background:linear-gradient(135deg,#00e676,#00875a);transition:filter .15s;'
    });
    oToggle.addEventListener('click', () => {
      if (ORCH.active || ORCH.phase === 'loop_wait') {
        orchStop('Người dùng đã dừng AUTO SỰ KIỆN FCO.');
      } else {
        orchStart(false);
      }
    });
    oToggle.addEventListener('mouseenter', () => oToggle.style.filter = 'brightness(1.1)');
    oToggle.addEventListener('mouseleave', () => oToggle.style.filter = '');
    body.appendChild(oToggle);

    const oSkip = el('button', {
      id: 'fco-ss-orch-skip',
      style: 'width:100%;border:1px solid #1f5c40;border-radius:7px;padding:5px 0;margin-top:5px;' +
        'background:#123527;color:#ffd75e;font-weight:800;font-size:10.5px;cursor:pointer;display:none;'
    });
    oSkip.textContent = 'BỎ QUA WEB NÀY -> SANG WEB KẾ';
    oSkip.addEventListener('click', () => orchSkipCurrent('Bỏ qua thủ công'));
    body.appendChild(oSkip);

    const oSkipAcc = el('button', {
      id: 'fco-ss-orch-skip-acc',
      style: 'width:100%;border:1px solid #5c401f;border-radius:7px;padding:5px 0;margin-top:4px;' +
        'background:#2a1d10;color:#ffd75e;font-weight:800;font-size:10.5px;cursor:pointer;display:none;'
    });
    oSkipAcc.textContent = 'BỎ QUA ACC NÀY -> SANG ACC KẾ';
    oSkipAcc.addEventListener('click', () => orchSkipAccount('Bỏ qua thủ công'));
    body.appendChild(oSkipAcc);

    // Thanh 4 bước tuần tự (không chạy chồng chéo)
    const phaseBar = el('div', {
      id: 'fco-ss-phase-bar',
      style: 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin-top:6px;'
    });
    [['missions', '1. NV'], ['cards', '2. THẺ'], ['pred', '3. DĐ'], ['switch', '4. WEB']].forEach((pair) => {
      const cell = el('div', {
        id: 'fco-ss-phase-' + pair[0],
        style: 'text-align:center;font-size:10px;font-weight:800;padding:3px 2px;border-radius:6px;' +
          'background:#0a1912;border:1px solid #173c2b;color:#658f7c;white-space:nowrap;'
      });
      cell.textContent = pair[1];
      phaseBar.appendChild(cell);
    });
    body.appendChild(phaseBar);

    const oStatus = el('div', {
      id: 'fco-ss-orch-status',
      style: 'margin:6px 0 3px;font-size:11px;font-weight:700;color:#ffd75e;min-height:15px;text-align:center;line-height:1.35;'
    });
    body.appendChild(oStatus);

    const status = el('div', {
      id: 'fco-ss-status',
      style: 'margin:0 0 4px;font-size:10.5px;color:#9fd8bd;min-height:14px;text-align:center;'
    });
    status.textContent = 'Trang hiện tại: ' + SITE_NAME;
    body.appendChild(status);

    const stats = el('div', {
      id: 'fco-ss-stats',
      style: 'font-size:10.5px;color:#9fd8bd;background:#0d1f17;border-radius:7px;padding:4px 7px;margin-bottom:4px;text-align:center;'
    });
    body.appendChild(stats);

    const questLine = el('div', {
      id: 'fco-ss-quest',
      style: 'font-size:10.5px;color:#d7ffe9;background:#0d1f17;border-radius:7px;padding:4px 7px;margin-bottom:5px;text-align:center;line-height:1.35;'
    });
    questLine.textContent = 'Nhiệm vụ: tự check siêu tốc khi vào trang...';
    body.appendChild(questLine);

    // Hàng nút nhanh: CHECK NV NGAY + LỊCH SỬ THẺ
    const quickActionRow = el('div', { style: 'display:flex;gap:5px;margin-bottom:6px;' });
    const nvBtn = el('button', {
      id: 'fco-ss-nv-btn',
      style: 'flex:1;border:1px solid #1f5c40;border-radius:7px;padding:6px 4px;' +
        'background:#123527;color:#7dffb0;font-weight:800;font-size:10.5px;cursor:pointer;white-space:nowrap;'
    });
    nvBtn.textContent = 'CHECK NV NGAY';
    nvBtn.addEventListener('click', () => {
      if (MC.running) { setStatus('Đang check NV rồi — chờ chút...', ''); return; }
      mcClearBounce();
      MC.done = false;
      missionCheckStart(true, false, true);
      setStatus('Đang CHECK NV siêu tốc...', 'good');
    });
    const histBtn = el('button', {
      id: 'fco-ss-hist-btn',
      style: 'flex:1;border:1px solid #1f5c40;border-radius:7px;padding:6px 4px;' +
        'background:#123527;color:#7dffb0;font-weight:800;font-size:10.5px;cursor:pointer;white-space:nowrap;'
    });
    histBtn.textContent = 'XEM LỊCH SỬ MỞ THẺ (' + HIST.length + ')';
    histBtn.addEventListener('click', toggleHistory);
    quickActionRow.appendChild(nvBtn);
    quickActionRow.appendChild(histBtn);
    body.appendChild(quickActionRow);

    // Tùy chọn luồng chạy lõi (hiển thị gọn ngay trong panel hợp nhất)
    const oOpts = el('div', {
      style: 'background:#0d1f17;border:1px solid #1a4632;border-radius:8px;padding:5px 7px;'
    });
    const mkOrchCheck = (key, label) => {
      const lb = el('label', { style: 'display:flex;align-items:center;gap:6px;font-size:11px;color:#d7ffe9;cursor:pointer;padding:2px 0;' });
      const cb = el('input', { id: 'fco-ss-orch-cb-' + key, type: 'checkbox', style: 'accent-color:#00e676;cursor:pointer;' });
      cb.checked = !!ORCH[key];
      cb.addEventListener('change', () => {
        ORCH[key] = cb.checked; orchSave();
        if (key === 'waitPageLoad') {
          S.waitPageLoad = cb.checked; saveS();
          const wp = document.getElementById('fco-ss-waitPageLoad');
          if (wp) wp.checked = cb.checked;
        }
        orchRenderUI();
      });
      lb.appendChild(cb);
      lb.appendChild(document.createTextNode(label));
      oOpts.appendChild(lb);
    };
    mkOrchCheck('waitPageLoad', '0. Chờ web tải xong hoàn toàn mới chạy');
    mkOrchCheck('doMissions', '1. Check & nhận nhiệm vụ hằng ngày');
    mkOrchCheck('doCards', '2. Mở thẻ / quay miễn phí & nhận mốc');
    mkOrchCheck('doPred', '3. Tự dự đoán trận / phụ / Bộ Tứ');
    mkOrchCheck('autoSwitch', '4. Tự đổi web sự kiện tiếp theo');
    mkOrchCheck('autoFilterExpired', 'Tự lọc bỏ sự kiện đã hết hạn');
    body.appendChild(oOpts);

    // ---- 1b) NGĂN 0: NHIỀU TÀI KHOẢN (MULTI-ACC v1.0) ----
    const secAccs = mkDrawer('accounts', 'Nhiều tài khoản (Multi-Acc)', 'fco-ss-sec-accounts-badge', ACCS.list.length + ' acc', false);
    const accEnLabel = el('label', { style: 'display:flex;align-items:center;gap:6px;font-size:11px;color:#d7ffe9;cursor:pointer;margin-bottom:6px;background:#0d1f17;padding:5px 7px;border-radius:7px;' });
    const accEnCb = el('input', { id: 'fco-ss-acc-enabled', type: 'checkbox', style: 'accent-color:#00e676;cursor:pointer;margin:0;' });
    accEnCb.checked = !!ACCS.enabled;
    accEnCb.addEventListener('change', () => {
      ACCS.enabled = accEnCb.checked;
      accSave();
      orchRenderUI();
    });
    accEnLabel.appendChild(accEnCb);
    accEnLabel.appendChild(document.createTextNode('Bật tự động chạy lần lượt nhiều Acc'));
    secAccs.content.appendChild(accEnLabel);

    const accAddWrap = el('div', { style: 'display:flex;flex-direction:column;gap:4px;margin-bottom:6px;' });
    const accUserIn = el('input', {
      id: 'fco-ss-acc-user', type: 'text', placeholder: 'Tài khoản Garena...',
      style: 'width:100%;box-sizing:border-box;background:#071410;color:#e8fff4;border:1px solid #1f5c40;border-radius:6px;padding:4px 7px;font-size:11px;outline:none;'
    });
    const accPassRow = el('div', { style: 'display:flex;gap:4px;' });
    const accPassIn = el('input', {
      id: 'fco-ss-acc-pass', type: 'password', placeholder: 'Mật khẩu...',
      style: 'flex:1;min-width:0;box-sizing:border-box;background:#071410;color:#e8fff4;border:1px solid #1f5c40;border-radius:6px;padding:4px 7px;font-size:11px;outline:none;'
    });
    const accAddBtn = el('button', {
      type: 'button',
      style: 'background:#00875a;color:#fff;border:none;border-radius:6px;padding:4px 9px;font-size:10.5px;font-weight:800;cursor:pointer;white-space:nowrap;'
    });
    accAddBtn.textContent = '+ Thêm';
    const doAddOneAcc = () => {
      const u = String(accUserIn.value || '').trim();
      const p = String(accPassIn.value || '');
      if (!u || !p) { setStatus('Nhập đủ Tài khoản và Mật khẩu rồi bấm + Thêm.', 'warn'); return; }
      const existIdx = ACCS.list.findIndex((x) => x.u.toLowerCase() === u.toLowerCase());
      if (existIdx >= 0) ACCS.list[existIdx] = { u: u, p: p, on: true };
      else ACCS.list.push({ u: u, p: p, on: true });
      ACCS.enabled = true;
      accSave();
      accUserIn.value = '';
      accPassIn.value = '';
      orchRenderUI();
      setStatus('Đã lưu tài khoản ' + u + ' (' + ACCS.list.length + ' acc).', 'good');
    };
    accAddBtn.addEventListener('click', doAddOneAcc);
    accPassIn.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); doAddOneAcc(); } });
    accPassRow.appendChild(accPassIn);
    accPassRow.appendChild(accAddBtn);
    accAddWrap.appendChild(accUserIn);
    accAddWrap.appendChild(accPassRow);
    secAccs.content.appendChild(accAddWrap);

    const bulkTa = el('textarea', {
      id: 'fco-ss-acc-bulk', rows: '2', placeholder: 'Nhập nhanh nhiều acc (mỗi dòng: tk|mk hoặc tk:mk)',
      style: 'width:100%;box-sizing:border-box;background:#071410;color:#e8fff4;border:1px solid #1f5c40;border-radius:6px;padding:4px 6px;font-size:10.5px;outline:none;resize:vertical;margin-bottom:4px;font-family:monospace;'
    });
    const bulkBtnRow = el('div', { style: 'display:flex;gap:4px;margin-bottom:6px;' });
    const bulkImpBtn = el('button', {
      type: 'button',
      style: 'flex:1;border:1px solid #1f5c40;border-radius:6px;padding:4px 6px;background:#123527;color:#7dffb0;font-weight:800;font-size:10px;cursor:pointer;'
    });
    bulkImpBtn.textContent = 'Nhập danh sách';
    bulkImpBtn.addEventListener('click', () => {
      const parsed = parseAccountsBulk(bulkTa.value);
      if (!parsed.length) { setStatus('Chưa thấy dòng hợp lệ dạng tk|mk hoặc tk:mk.', 'warn'); return; }
      parsed.forEach((item) => {
        const ex = ACCS.list.findIndex((x) => x.u.toLowerCase() === item.u.toLowerCase());
        if (ex >= 0) ACCS.list[ex] = item;
        else ACCS.list.push(item);
      });
      ACCS.enabled = true;
      accSave();
      bulkTa.value = '';
      orchRenderUI();
      setStatus('Đã nhập ' + parsed.length + ' tài khoản (tổng ' + ACCS.list.length + ' acc).', 'good');
    });
    const accClearBtn = el('button', {
      type: 'button',
      style: 'border:1px solid #5c1f24;border-radius:6px;padding:4px 8px;background:#2a1014;color:#ff8f8f;font-weight:700;font-size:10px;cursor:pointer;'
    });
    accClearBtn.textContent = 'Xóa hết';
    accClearBtn.addEventListener('click', () => {
      ACCS.list = [];
      ACCS.enabled = false;
      accSave();
      orchRenderUI();
      setStatus('Đã xóa toàn bộ danh sách tài khoản.', 'info');
    });
    bulkBtnRow.appendChild(bulkImpBtn);
    bulkBtnRow.appendChild(accClearBtn);
    secAccs.content.appendChild(bulkTa);
    secAccs.content.appendChild(bulkBtnRow);

    const accListBox = el('div', {
      id: 'fco-ss-acc-list',
      style: 'max-height:140px;overflow-y:auto;background:#0d1f17;border:1px solid #1a4632;border-radius:7px;padding:3px 4px;margin-bottom:4px;'
    });
    secAccs.content.appendChild(accListBox);
    const accHint = el('div', { style: 'font-size:9.5px;color:#8bbca5;line-height:1.35;' });
    accHint.textContent = 'Lưu cục bộ trên Violentmonkey của bạn (không gửi đi đâu). Nếu Garena hiện CAPTCHA trên auth.garena.com, tool sẽ tạm dừng chờ bạn giải rồi chạy tiếp.';
    secAccs.content.appendChild(accHint);
    body.appendChild(secAccs.box);

    // ---- 2) NGĂN 1: DANH SÁCH SỰ KIỆN & CHU KỲ ----
    const secSites = mkDrawer('sites', 'Danh sách sự kiện & Chu kỳ', 'fco-ss-sec-sites-badge', ORCH.queue.length + '/' + ORCH_SITES.length + ' web', false);
    const oSummary = el('div', {
      id: 'fco-ss-orch-summary',
      style: 'font-size:10.5px;color:#9fd8bd;background:#0d1f17;border-radius:6px;padding:4px 6px;margin-bottom:6px;line-height:1.35;'
    });
    secSites.content.appendChild(oSummary);

    const oTimeRow = el('div', { style: 'display:flex;align-items:center;justify-content:space-between;gap:5px;margin-bottom:6px;font-size:10.5px;color:#9fd8bd;' });
    const oMaxSel = el('select', { style: 'background:#071410;color:#e8fff4;border:1px solid #1f5c40;border-radius:5px;padding:2px 4px;font-size:10.5px;' });
    [2, 3, 5, 8, 10].forEach((m) => {
      const op = el('option', { value: String(m) }); op.textContent = m + 'p/web';
      if (Number(ORCH.maxMinPerSite) === m) op.selected = true;
      oMaxSel.appendChild(op);
    });
    oMaxSel.addEventListener('change', () => { ORCH.maxMinPerSite = Number(oMaxSel.value) || 5; orchSave(); });
    const oLoopSel = el('select', { id: 'fco-ss-orch-loop', style: 'background:#071410;color:#e8fff4;border:1px solid #1f5c40;border-radius:5px;padding:2px 4px;font-size:10.5px;' });
    [[0, 'Chạy 1 lần'], [60, 'Lặp 1h'], [180, 'Lặp 3h'], [360, 'Lặp 6h']].forEach((pair) => {
      const op = el('option', { value: String(pair[0]) }); op.textContent = pair[1];
      if (Number(ORCH.loopMinutes) === pair[0]) op.selected = true;
      oLoopSel.appendChild(op);
    });
    oLoopSel.addEventListener('change', () => {
      ORCH.loopMinutes = Number(oLoopSel.value) || 0;
      if (ORCH.loopMinutes <= 0 && ORCH.phase === 'loop_wait') {
        ORCH.phase = 'idle';
        ORCH.loopNextAt = 0;
        ORCH.note = 'Đã tắt lặp chu kỳ — chạy 1 lần rồi dừng.';
      }
      orchSave();
      orchRenderUI();
    });
    oTimeRow.appendChild(document.createTextNode('Giới hạn:'));
    oTimeRow.appendChild(oMaxSel);
    oTimeRow.appendChild(oLoopSel);
    secSites.content.appendChild(oTimeRow);

    const oQuick = el('div', { style: 'display:flex;gap:4px;margin-bottom:5px;' });
    const mkQuickBtn = (txt, fn) => {
      const b = el('button', {
        style: 'flex:1;border:1px solid #1f5c40;border-radius:6px;padding:4px 2px;background:#123527;color:#7dffb0;font-weight:700;font-size:10px;cursor:pointer;'
      });
      b.textContent = txt;
      b.addEventListener('click', fn);
      return b;
    };
    oQuick.appendChild(mkQuickBtn('Còn hạn', () => { ORCH.queue = ORCH_SITES.filter((s) => !s.optInOnly && !(ORCH.expired && ORCH.expired[s.host])).map((s) => s.host); orchSave(); orchRenderUI(); }));
    oQuick.appendChild(mkQuickBtn('Có dự đoán', () => { ORCH.queue = ORCH_SITES.filter((s) => s.hasPred && !s.optInOnly && !(ORCH.expired && ORCH.expired[s.host])).map((s) => s.host); orchSave(); orchRenderUI(); }));
    oQuick.appendChild(mkQuickBtn('Bỏ hết', () => { ORCH.queue = []; orchSave(); orchRenderUI(); }));
    secSites.content.appendChild(oQuick);

    const oSites = el('div', {
      id: 'fco-ss-orch-sites',
      style: 'max-height:170px;overflow-y:auto;background:#0d1f17;border:1px solid #1a4632;border-radius:7px;padding:3px 5px;'
    });
    ORCH_SITES.forEach((site) => {
      const rSite = el('label', {
        'data-orch-row': site.host,
        style: 'display:flex;align-items:center;gap:6px;font-size:10.5px;color:#e8fff4;padding:3px 4px;border-radius:5px;cursor:pointer;'
      });
      const cb = el('input', { type: 'checkbox', 'data-orch-host': site.host, style: 'accent-color:#00e676;cursor:pointer;' });
      cb.checked = ORCH.queue.indexOf(site.host) >= 0;
      cb.addEventListener('change', () => {
        const idx = ORCH.queue.indexOf(site.host);
        if (cb.checked && idx < 0) ORCH.queue.push(site.host);
        else if (!cb.checked && idx >= 0) ORCH.queue.splice(idx, 1);
        orchSave();
        orchRenderUI();
      });
      const code = el('span', { style: 'font-weight:800;color:#7dffb0;min-width:48px;font-size:10px;' });
      code.textContent = site.code;
      const nm = el('span', { style: 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#cfece0;' });
      nm.textContent = site.name + (site.hasPred ? ' · DĐ' : '');
      const expTag = el('span', { 'data-orch-exp': '1', style: 'color:#ff7b7b;font-weight:700;font-size:9.5px;white-space:nowrap;' });
      rSite.appendChild(cb);
      rSite.appendChild(code);
      rSite.appendChild(nm);
      rSite.appendChild(expTag);
      oSites.appendChild(rSite);
    });
    secSites.content.appendChild(oSites);
    body.appendChild(secSites.box);

    // ---- 3) NGĂN 2: MỞ THẺ, TỐC ĐỘ & CẮT ANIMATION ----
    const secCard = mkDrawer('card', 'Mở thẻ, Tốc độ & Cắt animation', '', 'Turbo', false);
    const cardPane = secCard.content;

    const toggle = el('button', {
      id: 'fco-ss-toggle',
      style: 'width:100%;border:none;border-radius:7px;padding:6px 0;margin-bottom:6px;color:#04150c;' +
        'font-weight:800;font-size:11.5px;letter-spacing:.4px;cursor:pointer;' +
        'background:linear-gradient(135deg,#00e676,#00875a);'
    });
    toggle.addEventListener('click', toggleAuto);
    cardPane.appendChild(toggle);

    cardPane.appendChild(row('fco-ss-cssKill', 'Cắt animation CSS (nhanh, không gãy luồng)'));
    cardPane.appendChild(row('fco-ss-animAll', 'CẮT 100% ANIMATION (CSS/WAAPI/rAF/Video) — ra quà tức thì'));
    cardPane.appendChild(row('fco-ss-compress', 'Nén timer JS của trang'));

    const factor = el('select', {
      id: 'fco-ss-factor',
      style: 'flex:1;background:#123527;color:#7dffb0;border:1px solid #1f5c40;border-radius:6px;padding:2px 4px;font-size:11px;outline:none;'
    });
    [2, 5, 10, 20].forEach((v) => {
      const o = el('option', { value: String(v) });
      o.textContent = 'nhanh x' + v;
      factor.appendChild(o);
    });
    factor.addEventListener('change', () => { S.factor = Number(factor.value); saveS(); });
    cardPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:5px;font-size:11px;color:#d7ffe9;' }, [
      document.createTextNode('Timer:'), factor
    ]));

    cardPane.appendChild(row('fco-ss-waitPageLoad', 'Chờ web tải xong hoàn toàn mới bắt đầu chạy'));
    cardPane.appendChild(row('fco-ss-autoUpdate', 'Tự check NV khi bật AUTO (1 lần/lượt tải)'));
    cardPane.appendChild(row('fco-ss-turnCheck', 'Đọc số lượt: còn lượt MỚI quay'));
    cardPane.appendChild(row('fco-ss-autoReload', 'Tự reload khi trang đơ/lag (3 lần/5 phút)'));
    cardPane.appendChild(row('fco-ss-autoTurns', 'Chỉ tự dừng khi hết lượt (chạy lẻ)'));

    if (HOST === 'vqtg.fconline.garena.vn') {
      const rowVQ = (id, label, checked, onChange) => {
        const c = el('input', { type: 'checkbox', id: id, style: 'accent-color:#00e676;cursor:pointer;margin:0 6px 0 0;' });
        c.checked = !!checked;
        c.addEventListener('change', () => onChange(c.checked));
        return el('label', {
          style: 'display:flex;align-items:center;font-size:11px;color:#d7ffe9;background:#0d1f17;border-radius:7px;padding:4px 7px;margin-bottom:4px;cursor:pointer;'
        }, [c, document.createTextNode(' ' + label)]);
      };
      cardPane.appendChild(rowVQ('fco-vq-rotate', 'Bỏ qua màn hình xoay (vào ngay)', VQ.skipRotate, (v) => { VQ.skipRotate = v; saveVQ(); vqApplyCss(); }));
      cardPane.appendChild(rowVQ('fco-vq-paid', 'VQTG: Tự quay lượt TRẢ PHÍ (tốn FC/MC)', S.vqtgPaid, (v) => { S.vqtgPaid = v; saveS(); }));
    }
    if (HOST === 'typhu.fconline.garena.vn') {
      const rowTP = (id, label, checked, onChange) => {
        const c = el('input', { type: 'checkbox', id: id, style: 'accent-color:#00e676;cursor:pointer;margin:0 6px 0 0;' });
        c.checked = !!checked;
        c.addEventListener('change', () => onChange(c.checked));
        return el('label', {
          style: 'display:flex;align-items:center;font-size:11px;color:#d7ffe9;background:#0d1f17;border-radius:7px;padding:4px 7px;margin-bottom:4px;cursor:pointer;'
        }, [c, document.createTextNode(' ' + label)]);
      };
      cardPane.appendChild(rowTP('fco-tp-fast', 'TẮT HIỆU ỨNG site - chế độ nhanh', S.tyFast, (v) => { S.tyFast = v; saveS(); }));
      cardPane.appendChild(rowTP('fco-tp-gift', 'THẺ CƠ HỘI: tự chọn gói quà ĐẦU TIÊN', S.tyAutoGift, (v) => { S.tyAutoGift = v; saveS(); }));
    }
    if (IS_TCSS_TPL) {
      cardPane.appendChild(row('fco-ss-tcssGift', TCSS_TAG + ': tự chọn 1 trong 2 gói quà khi site BẮT BUỘC'));
      cardPane.appendChild(row('fco-ss-tcssPaid', TCSS_TAG + ': tự quay cả lượt TRẢ PHÍ (tốn FC/MC)'));
    }
    if (HOST === 'typhu.fconline.garena.vn') {
      cardPane.appendChild(row('fco-ss-typhuPaid', 'TYPHU: tự đổ xúc xắc TRẢ PHÍ (tốn FC/MC)'));
    }
    if (HOST === 'bilac.fconline.garena.vn') {
      cardPane.appendChild(row('fco-ss-bilacPaid', 'BÍ LẮC: tự quay cả lượt TRẢ PHÍ (tốn FC/MC)'));
    }
    if (HOST === 'sieuxoay.fconline.garena.vn') {
      cardPane.appendChild(row('fco-ss-sxSpecial', 'SIÊU XOAY: tự sút lượt Sút Xoáy / Siêu Xoáy miễn phí'));
      cardPane.appendChild(row('fco-ss-sieuxoayPaid', 'SIÊU XOAY: tự quay cả lượt TRẢ PHÍ (tốn FC/MC)'));
    }
    if (IS_NCSS_TPL) {
      cardPane.appendChild(row('fco-ss-ncssFast', NCSS_TAG + ': tự bật "Tắt hiệu ứng" của web'));
      cardPane.appendChild(row('fco-ss-ncssSpecial', NCSS_TAG + ': tự quay Lượt Chơi Đặc Biệt miễn phí'));
      cardPane.appendChild(row('fco-ss-ncssSpecial10', NCSS_TAG + ': ưu tiên "chơi 10 LẦN" khi có >= 10 lượt ĐB'));
      cardPane.appendChild(row('fco-ss-ncssAutoMilestone', NCSS_TAG + ': tự nhận Quà tích lũy & Quay mốc'));
      cardPane.appendChild(row('fco-ss-ncssSelect3', NCSS_TAG + ': tự chọn gói ưu tiên mốc "Chọn 1 trong 3"'));
      cardPane.appendChild(row('fco-ss-ncssChanceGift', NCSS_TAG + ': Thẻ Cơ Hội tự chọn bên giá trị cao hơn'));
      cardPane.appendChild(row('fco-ss-ncssAutoVoucher', NCSS_TAG + ': tự bật dùng Voucher khi Số lượng > 0'));
      cardPane.appendChild(row('fco-ss-ncssPaid', NCSS_TAG + ': tự quay lượt TRẢ PHÍ 1 lần (10-20 FC/MC)'));
      const ncCurSel = el('select', {
        id: 'fco-ss-ncssCurrency',
        style: 'flex:1;background:#123527;color:#ffd75e;border:1px solid #1f5c40;border-radius:6px;padding:2px 4px;font-size:11px;outline:none;'
      });
      [['fc', 'Chơi bằng FC'], ['mc', 'Chơi bằng MC']].forEach((op) => {
        const o = el('option', { value: op[0] }); o.textContent = op[1]; ncCurSel.appendChild(o);
      });
      ncCurSel.value = S.ncssCurrency || 'fc';
      ncCurSel.addEventListener('change', () => { S.ncssCurrency = ncCurSel.value; saveS(); });
      cardPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:5px;font-size:11px;color:#d7ffe9;' }, [
        document.createTextNode('Tiền tệ trả phí ' + NCSS_TAG + ':'), ncCurSel
      ]));
    }
    if (HOST === 'legends.fconline.garena.vn') {
      const lgSel = el('select', {
        id: 'fco-ss-legendsTeam',
        style: 'flex:1;background:#123527;color:#ffd75e;border:1px solid #1f5c40;border-radius:6px;padding:2px 4px;font-size:11px;outline:none;'
      });
      [['hazard', 'Tự chọn Team Hazard'], ['gerrard', 'Tự chọn Team Gerrard'], ['manual', 'Thủ công (chờ tôi chọn)']].forEach((op) => {
        const o = el('option', { value: op[0] }); o.textContent = op[1]; lgSel.appendChild(o);
      });
      lgSel.value = S.legendsTeam || 'hazard';
      lgSel.addEventListener('change', () => { S.legendsTeam = lgSel.value; saveS(); });
      cardPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:5px;font-size:11px;color:#d7ffe9;' }, [
        document.createTextNode('Huyền Thoại:'), lgSel
      ]));
      cardPane.appendChild(row('fco-ss-legendsAutoCard', 'LEGENDS: tự chọn 1 thẻ VN LM (+1) trong line-up'));
    }
    if (HOST === 'toty.fconline.garena.vn') {
      cardPane.appendChild(row('fco-ss-totyVote', 'TOTY: tự bình chọn đội hình 27 TOTY (khi AUTO/chuỗi bật)'));
      const totyFrmSel = el('select', {
        id: 'fco-ss-totyFormation',
        style: 'flex:1;background:#123527;color:#ffd75e;border:1px solid #1f5c40;border-radius:6px;padding:2px 4px;font-size:11px;outline:none;'
      });
      ['4-3-3', '4-4-2', '3-4-3', '3-5-2'].forEach((fm) => {
        const o = el('option', { value: fm }); o.textContent = fm; totyFrmSel.appendChild(o);
      });
      totyFrmSel.value = S.totyFormation || '4-3-3';
      totyFrmSel.addEventListener('change', () => { S.totyFormation = totyFrmSel.value; saveS(); });
      cardPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:5px;font-size:11px;color:#d7ffe9;' }, [
        document.createTextNode('Sơ đồ TOTY:'), totyFrmSel
      ]));
    }
    if (HOST === 'qbv.fconline.garena.vn') {
      const poolSel = el('select', {
        id: 'fco-ss-qbvPool',
        style: 'flex:1;background:#123527;color:#ffd75e;border:1px solid #1f5c40;border-radius:6px;padding:2px 4px;font-size:11px;outline:none;'
      });
      [['gold', 'Gói Quà Vàng (ICON TM 121+, 26TOTS)'], ['silver', 'Gói Quà Bạc (BP + HG/RTN +11)'], ['bronze', 'Gói Quà Đồng (PTG, WG, 25UCL)'], ['', 'Giữ nguyên (không tự đổi)']].forEach((op) => {
        const o = el('option', { value: op[0] }); o.textContent = op[1]; poolSel.appendChild(o);
      });
      poolSel.value = S.qbvPool || 'gold';
      poolSel.addEventListener('change', () => { S.qbvPool = poolSel.value; saveS(); });
      cardPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:5px;font-size:11px;color:#d7ffe9;' }, [
        document.createTextNode('Gói quà QBV:'), poolSel
      ]));
      cardPane.appendChild(row('fco-ss-qbvClaimAcc', 'QBV: tự nhận Quà tích lũy & đổi phiếu dư'));
      cardPane.appendChild(row('fco-ss-qbvVote', 'QBV: tự bình chọn theo BẢNG CHUYÊN GIA 2026'));
    }

    const delay = el('input', {
      type: 'range', id: 'fco-ss-delay', min: '50', max: '1500', step: '50',
      style: 'flex:1;accent-color:#00e676;cursor:pointer;'
    });
    delay.addEventListener('input', () => {
      S.delay = Number(delay.value); saveS();
      document.getElementById('fco-ss-delay-label').textContent = S.delay + 'ms';
    });
    const delayLabel = el('span', { id: 'fco-ss-delay-label', style: 'min-width:44px;text-align:right;color:#7dffb0;font-size:11px;' });
    cardPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:4px;font-size:11px;color:#d7ffe9;' }, [
      document.createTextNode('Nghỉ mở thẻ:'), delay, delayLabel
    ]));

    const maxIn = el('input', {
      type: 'number', id: 'fco-ss-maxOpens', min: '0', step: '10',
      style: 'width:64px;background:#123527;color:#e8fff4;border:1px solid #1f5c40;border-radius:6px;padding:2px 5px;font-size:11px;outline:none;'
    });
    maxIn.addEventListener('change', () => { S.maxOpens = Math.max(0, Number(maxIn.value) || 0); saveS(); });
    cardPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;font-size:11px;color:#d7ffe9;' }, [
      document.createTextNode('Giới hạn lượt (0 = vô hạn):'), maxIn
    ]));
    body.appendChild(secCard.box);

    // ---- 4) NGĂN 3: DỰ ĐOÁN & BỘ TỨ (CHỈ HIỆN TRÊN TRANG CÓ DỰ ĐOÁN) ----
    if (HAS_PRED) {
      const secPred = mkDrawer('pred', 'Cài đặt Dự đoán & Bộ Tứ', '', HAS_EPL ? 'EPL' : HAS_QBV ? 'QBV' : HAS_ALLSTAR ? 'ALLSTAR' : 'DĐ', false);
      const predPane = secPred.content;

      const pToggle = el('button', {
        id: 'fco-ss-pred-toggle',
        style: 'width:100%;border:none;border-radius:7px;padding:6px 0;color:#241a02;' +
          'font-weight:800;font-size:11.5px;letter-spacing:.4px;cursor:pointer;' +
          'background:linear-gradient(135deg,#ffd75e,#c8971a);'
      });
      pToggle.addEventListener('click', togglePred);
      predPane.appendChild(pToggle);

      const pStatus = el('div', {
        id: 'fco-ss-pred-status',
        style: 'margin:5px 0 2px;font-size:10.5px;color:#ffd75e;min-height:14px;text-align:center;line-height:1.35;'
      });
      pStatus.textContent = HAS_EPL
        ? 'EPL 26/27: Trận + MOTM • Big 6 • TOTW • POTM'
        : HAS_IC
        ? (HAS_DREAM ? 'Tự dự đoán trận + phụ + Bộ Tứ.' : 'Tự dự đoán trận + phụ.')
        : 'Dự đoán sẵn sàng.';
      predPane.appendChild(pStatus);

      const pStats = el('div', {
        id: 'fco-ss-pred-stats',
        style: 'font-size:10.5px;color:#9fd8bd;background:#0d1f17;border-radius:6px;padding:4px 6px;margin-bottom:6px;text-align:center;'
      });
      predPane.appendChild(pStats);

      const mkSel = (id, opts, setFn) => {
        const s2 = el('select', {
          id: id,
          style: 'flex:1;background:#123527;color:#ffd75e;border:1px solid #1f5c40;border-radius:6px;padding:2px 4px;font-size:10.5px;outline:none;'
        });
        opts.forEach((o2) => { const o = el('option', { value: o2[0] }); o.textContent = o2[1]; s2.appendChild(o); });
        s2.addEventListener('change', () => { setFn(s2.value); saveS(); });
        return s2;
      };
      const selR = mkSel('fco-ss-predResult', [
        ['expert', 'Theo CHUYÊN GIA (khuyến nghị)'], ['random', 'Ngẫu nhiên'], ['a', 'Đội nhà thắng'], ['draw', 'Hòa'], ['b', 'Đội khách thắng']
      ], (v) => { S.predResult = v; });
      predPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:4px;font-size:11px;color:#d7ffe9;' }, [document.createTextNode('Kết quả:'), selR]));

      const selG = mkSel('fco-ss-predGoal', [
        ['expert', 'Theo bảng pick (khuyến nghị)'], ['random', 'Ngẫu nhiên'], ['over', 'Trên (Tài)'], ['under', 'Dưới (Xỉu)']
      ], (v) => { S.predGoal = v; });
      predPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:4px;font-size:11px;color:#d7ffe9;' }, [document.createTextNode('Bàn thắng:'), selG]));

      const selSp = mkSel('fco-ss-predSpeed', [
        ['fast', 'Siêu tốc (Turbo)'], ['normal', 'Nhanh gọn (khuyến nghị)'], ['slow', 'Chậm rãi — xác minh kỹ']
      ], (v) => { S.predSpeed = v; });
      predPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:4px;font-size:11px;color:#d7ffe9;' }, [document.createTextNode('Tốc độ điền:'), selSp]));

      const pIn = el('input', {
        type: 'number', id: 'fco-ss-predPoint', min: '1', max: '100000', step: '1',
        style: 'width:64px;background:#123527;color:#e8fff4;border:1px solid #1f5c40;border-radius:6px;padding:2px 5px;font-size:11px;outline:none;'
      });
      pIn.addEventListener('change', () => { S.predPoint = Math.max(1, Math.floor(Number(pIn.value) || 1)); saveS(); });
      predPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:5px;font-size:11px;color:#d7ffe9;' }, [
        document.createTextNode('Điểm cược/trận:'), pIn
      ]));

      if (HAS_EPL) predPane.appendChild(row('fco-ss-eplMotm', 'EPL: Tự chọn Man of the Match (+4.000đ)'));
      predPane.appendChild(row('fco-ss-predStar', HAS_IC ? 'Dùng Ngôi sao hy vọng (1 lần/vòng)' : 'Dùng Ngôi sao hy vọng (x2 điểm)'));
      predPane.appendChild(row('fco-ss-predAllLeagues', HAS_EPL ? 'Quét hết các Vòng đấu' : HAS_ALLSTAR ? 'Quét hết các Nhánh đấu' : HAS_IC ? 'Quét hết các Day' : 'Quét hết TẤT CẢ các giải'));

      const exTitle = el('div', { style: 'font-size:10px;color:#ffd75e;font-weight:700;margin:5px 0 3px;' });
      exTitle.textContent = HAS_ALLSTAR
        ? 'ALL-STAR 2026 (bám % cộng đồng + Bộ Tứ):'
        : (HAS_IC ? 'BẢNG PICK IC26' : 'BẢNG PICK CHUYÊN GIA') + ' (' + (HAS_IC ? IC_EXPERT.updated : EXPERT.updated) + '):';
      const exBox = el('ul', { style: 'margin:0;padding:0;max-height:125px;overflow-y:auto;font-size:10px;line-height:1.35;' });

      if (HAS_QBV) {
        exTitle.textContent = 'BẢNG ĐỀ XUẤT QUẢ BÓNG VÀNG 2026 (' + QBV_EXPERT.updated + '):';
        const qbvModeSel = mkSel('fco-ss-qbvVoteMode', [
          ['expert', 'Theo CHUYÊN GIA (khuyến nghị)'], ['custom', 'Tự nhập danh sách bên dưới']
        ], (v) => { S.qbvVoteMode = v; });
        qbvModeSel.value = S.qbvVoteMode || 'expert';
        predPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-bottom:5px;font-size:11px;color:#d7ffe9;' }, [
          document.createTextNode('Chế độ chọn:'), qbvModeSel
        ]));
        [
          { title: 'TOP 10:', body: QBV_EXPERT.top10.slice(0, 10).join(', ') },
          { title: 'TOP 3:', body: '1. Harry Kane > 2. Lamine Yamal > 3. Kylian Mbappe' },
          { title: 'PHỤ:', body: 'Kopa: Lamine Yamal | Yashin: Joan Garcia' }
        ].forEach((it) => {
          const li = el('li', { style: 'list-style:none;padding:3px 6px;margin:0 0 3px;background:#0d1f17;border-radius:6px;' });
          const b1 = el('div', { style: 'color:#ffd75e;font-weight:700;' }); b1.textContent = it.title;
          const b2 = el('div', { style: 'color:#7dffb0;font-weight:600;' }); b2.textContent = it.body;
          li.appendChild(b1); li.appendChild(b2);
          exBox.appendChild(li);
        });
        predPane.appendChild(exTitle);
        predPane.appendChild(exBox);
        const mkQbvIn = (id, labelTxt, key) => {
          const inp = el('input', {
            type: 'text', id: id, value: String(S[key] || ''),
            style: 'width:100%;background:#123527;color:#e8fff4;border:1px solid #1f5c40;border-radius:6px;padding:3px 6px;font-size:10.5px;outline:none;box-sizing:border-box;margin-bottom:3px;'
          });
          inp.addEventListener('change', () => { S[key] = inp.value.trim(); saveS(); });
          const lb = el('div', { style: 'font-size:10px;color:#d7ffe9;margin-top:2px;' }); lb.textContent = labelTxt;
          predPane.appendChild(lb); predPane.appendChild(inp);
        };
        mkQbvIn('fco-ss-qbvTop10', 'Top 10 cầu thủ:', 'qbvTop10');
        mkQbvIn('fco-ss-qbvTop3', 'Top 3 (1, 2, 3):', 'qbvTop3');
        mkQbvIn('fco-ss-qbvYoung', 'Kopa (Trẻ):', 'qbvYoung');
        mkQbvIn('fco-ss-qbvGk', 'Yashin (Thủ môn):', 'qbvGk');
        const fillOnlyBtn = el('button', {
          style: 'width:100%;border:1px solid #1f5c40;border-radius:7px;padding:5px 0;margin-top:4px;background:#123527;color:#7dffb0;font-weight:800;font-size:10.5px;cursor:pointer;'
        });
        fillOnlyBtn.textContent = 'ĐIỀN SẴN QBV (KHÔNG TỰ CHỐT PHIẾU)';
        fillOnlyBtn.addEventListener('click', () => { QBV.fillOnly = true; QBV.manualRun = true; predStatus('Đang điền sẵn ứng viên QBV 2026...', 'good'); });
        predPane.appendChild(fillOnlyBtn);
      } else if (HAS_EPL) {
        const renderEplLiveBox = () => {
          exBox.textContent = '';
          const curRound = EPL_LIVE.roundId || 0;
          exTitle.textContent = curRound
            ? ('DỰ ĐOÁN PHONG ĐỘ THẬT + ĐỒNG TÌNH (Vòng ' + curRound + '):')
            : 'DỰ ĐOÁN PHONG ĐỘ THẬT + ĐỒNG TÌNH (EPL 26/27):';
          const upcoming = (EPL_LIVE.matches || []).filter((m) => !m.result && (!curRound || Number(m.round_id) === curRound));
          if (!upcoming.length) {
            const li = el('li', { style: 'list-style:none;padding:4px 6px;background:#0d1f17;border-radius:5px;color:#b8efd4;' });
            li.textContent = 'Đang đồng bộ BXH & lịch thi đấu trực tiếp từ EPL...';
            exBox.appendChild(li);
            return;
          }
          upcoming.slice(0, 10).forEach((m) => {
            const pred = eplPredictMatch(m.team_1, m.team_2, {
              pctA: eplParsePct(m.win_rate),
              pctDraw: eplParsePct(m.draw_rate),
              pctB: eplParsePct(m.lose_rate)
            }, EPL_LIVE);
            if (!pred) return;
            const li = el('li', { style: 'list-style:none;padding:3px 6px;margin:0 0 3px;background:#0d1f17;border-radius:5px;' });
            const big = el('div', { style: 'color:#7dffb0;font-weight:600;' });
            const pickTeam = pred.result === 'a' ? m.team_1 : pred.result === 'b' ? m.team_2 : 'Hòa';
            big.textContent = m.team_1 + ' vs ' + m.team_2 + ' → ' + pickTeam + (pred.pct ? ' (' + pred.pct + ')' : '') + ' | ' + (pred.goal === 'over' ? 'Tài' : 'Xỉu');
            const sub = el('div', { style: 'color:#9fd8bc;font-size:9.5px;margin-top:1px;' });
            sub.textContent = pred.note;
            li.appendChild(big);
            li.appendChild(sub);
            exBox.appendChild(li);
          });
        };
        W.__fcoEplRefreshBox = renderEplLiveBox;
        renderEplLiveBox();
        eplEnsureLiveData(() => renderEplLiveBox());
        predPane.appendChild(exTitle);
        predPane.appendChild(exBox);
        const mkEplIn = (id, labelTxt, key, ph) => {
          const inp = el('input', {
            type: 'text', id: id, value: String(S[key] || ''), placeholder: ph || '',
            style: 'width:100%;background:#123527;color:#e8fff4;border:1px solid #1f5c40;border-radius:6px;padding:3px 6px;font-size:10.5px;outline:none;box-sizing:border-box;margin-bottom:3px;'
          });
          inp.addEventListener('change', () => { S[key] = inp.value.trim(); saveS(); });
          const lb = el('div', { style: 'font-size:10px;color:#d7ffe9;margin-top:2px;' }); lb.textContent = labelTxt;
          predPane.appendChild(lb); predPane.appendChild(inp);
        };
        mkEplIn('fco-ss-eplBig6', 'Big 6 thứ tự 1→6 (trống = tự lấy BXH thật):', 'eplBig6', 'Tự động theo Top 6 BXH thật');
        mkEplIn('fco-ss-eplChamp', 'Vô địch (trống = tự lấy #1 BXH thật):', 'eplChamp', 'Tự động theo đội #1 BXH thật');
        const mkSubBtn = (label, key) => {
          const b = el('button', {
            style: 'flex:1;border:1px solid #1f4a5c;border-radius:6px;padding:4px 2px;background:#0e2030;color:#7dd0ff;font-weight:800;font-size:10px;cursor:pointer;'
          });
          b.textContent = label;
          b.addEventListener('click', () => eplStartSub(key));
          return b;
        };
        predPane.appendChild(el('div', { style: 'display:flex;gap:4px;margin-top:4px;' }, [mkSubBtn('BIG 6', 'big6'), mkSubBtn('TOTW', 'totw'), mkSubBtn('POTM', 'potm')]));
        predPane.appendChild(el('div', { style: 'display:flex;gap:4px;margin-top:4px;' }, [mkSubBtn('VPL', 'scorer'), mkSubBtn('POTS', 'pots'), mkSubBtn('VÔ ĐỊCH', 'champ')]));
      } else if (HAS_IC) {
        const isCustomDream = HOST === 'fcpro.fconline.garena.vn' || HAS_ALLSTAR;
        const siteTag = HAS_ALLSTAR ? 'ALLSTAR' : 'FCPRO';
        if (HAS_ALLSTAR) {
          const liAs = el('li', { style: 'list-style:none;padding:3px 6px;margin:0 0 3px;background:#0d1f17;border-radius:5px;color:#7dffb0;' });
          liAs.textContent = 'All-Star 2026: tự bám % cộng đồng + Tài/Xỉu 10.5 bàn. Khóa an toàn Shop Đổi Điểm.';
          exBox.appendChild(liAs);
        } else {
          IC_EXPERT.matches.forEach((m) => {
            const li = el('li', { style: 'list-style:none;padding:3px 6px;margin:0 0 3px;background:#0d1f17;border-radius:5px;color:#7dffb0;' });
            li.textContent = (m.result === 'a' ? m.a : m.b) + ' | ' + (m.goal === 'over' ? 'TRÊN' : 'DƯỚI') + ' 14.5 | MVP ' + m.mvp;
            exBox.appendChild(li);
          });
        }
        predPane.appendChild(exTitle);
        predPane.appendChild(exBox);
        const sideBtnIc = el('button', {
          style: 'width:100%;border:1px solid #1f4a5c;border-radius:7px;padding:5px 0;margin-top:5px;background:#0e2030;color:#7dd0ff;font-weight:800;font-size:10.5px;cursor:pointer;'
        });
        sideBtnIc.textContent = HAS_ALLSTAR ? 'CHỌN DỰ ĐOÁN PHỤ (Vô địch + VPL)' : 'CHỌN DỰ ĐOÁN PHỤ';
        sideBtnIc.addEventListener('click', icStartSide);
        predPane.appendChild(sideBtnIc);
        if (HAS_DREAM) {
          const dreamBtnIc = el('button', {
            style: 'width:100%;border:1px solid #1f4a5c;border-radius:7px;padding:5px 0;margin-top:4px;background:#0e2030;color:#7dd0ff;font-weight:800;font-size:10.5px;cursor:pointer;'
          });
          dreamBtnIc.textContent = 'CHỌN BỘ TỨ SIÊU ĐẲNG (4 VĐV)';
          dreamBtnIc.addEventListener('click', icStartDream);
          predPane.appendChild(dreamBtnIc);
        }
        if (isCustomDream) {
          const fcIn = el('input', {
            type: 'text', id: 'fco-ss-fcDream',
            placeholder: HAS_ALLSTAR ? 'VD: LGCxBIN07, FFBxSAVIER, FLxTHANHHOA, STVxSANGJUNIOR' : 'VD: Ten1, Ten2, Ten3, Ten4',
            style: 'width:100%;background:#123527;color:#e8fff4;border:1px solid #1f5c40;border-radius:6px;padding:3px 6px;font-size:10.5px;outline:none;box-sizing:border-box;margin-top:4px;'
          });
          fcIn.value = String(S.fcDream || '');
          fcIn.addEventListener('change', () => { S.fcDream = String(fcIn.value || ''); try { saveS(); } catch (eFC) {} ICP.dreamDiscovered = false; });
          predPane.appendChild(el('div', { style: 'font-size:10px;color:#d7ffe9;margin-top:4px;' }, [document.createTextNode('Bộ Tứ ' + siteTag + ' (4 VĐV):')]));
          predPane.appendChild(fcIn);
        }
      } else {
        EXPERT.matches.forEach((m) => {
          const li = el('li', { style: 'list-style:none;padding:3px 6px;margin:0 0 3px;background:#0d1f17;border-radius:5px;color:#7dffb0;' });
          li.textContent = (m.result === 'a' ? m.a : m.result === 'b' ? m.b : 'Hòa') + ' | ' + (m.goal === 'over' ? 'TRÊN' : 'DƯỚI') + ' — ' + m.a + ' vs ' + m.b;
          exBox.appendChild(li);
        });
        predPane.appendChild(exTitle);
        predPane.appendChild(exBox);
        const champIn = el('input', {
          type: 'text', id: 'fco-ss-champTeam', placeholder: 'Bỏ trống = ' + EXPERT.champ,
          style: 'flex:1;background:#123527;color:#e8fff4;border:1px solid #1f5c40;border-radius:6px;padding:3px 6px;font-size:10.5px;outline:none;'
        });
        champIn.value = S.champTeam || '';
        champIn.addEventListener('change', () => { S.champTeam = champIn.value.trim(); saveS(); });
        const champBtn = el('button', {
          style: 'width:100%;border:1px solid #5c401f;border-radius:7px;padding:5px 0;margin-top:4px;background:#2a1d10;color:#ffd75e;font-weight:800;font-size:10.5px;cursor:pointer;'
        });
        champBtn.textContent = 'CHỌN ĐỘI VÔ ĐỊCH';
        champBtn.addEventListener('click', pickChampion);
        predPane.appendChild(el('div', { style: 'display:flex;align-items:center;gap:6px;margin-top:5px;font-size:10.5px;color:#d7ffe9;' }, [document.createTextNode('Vô địch:'), champIn]));
        predPane.appendChild(champBtn);
      }

      const jump = el('button', {
        style: 'width:100%;border:1px solid #1f5c40;border-radius:7px;padding:5px 0;margin-top:5px;background:#123527;color:#ffd75e;font-weight:800;font-size:10.5px;cursor:pointer;'
      });
      jump.textContent = 'CUỘN TỚI KHU DỰ ĐOÁN';
      jump.addEventListener('click', () => {
        const sec = (HAS_IC || HAS_EPL)
          ? (document.getElementById('prediction') || document.getElementById('section-predict') || document.querySelector('[class*="predict"], [class*="section3"]'))
          : (document.getElementById('section-predict') || document.querySelector('[class*="section3"]'));
        if (sec) sec.scrollIntoView({ behavior: 'auto', block: 'start' });
      });
      predPane.appendChild(jump);
      body.appendChild(secPred.box);
    }

    // ---- 5) NGĂN 4: NHẬT KÝ & PHẦN THƯỞNG (MỞ SẴN) ----
    const secLog = mkDrawer('log', 'Nhật ký & Phần thưởng mới nhất', '', '', true);
    const logBox = el('ul', { id: 'fco-ss-log', style: 'margin:0;padding:0;max-height:76px;overflow-y:auto;' });
    secLog.content.appendChild(logBox);
    if (HAS_PRED) {
      const pLogTitle = el('div', { style: 'font-size:10px;color:#ffd75e;font-weight:700;margin:5px 0 2px;' });
      pLogTitle.textContent = 'DỰ ĐOÁN PHIÊN NÀY:';
      const pLogBox = el('ul', { id: 'fco-ss-pred-log', style: 'margin:0;padding:0;max-height:66px;overflow-y:auto;' });
      secLog.content.appendChild(pLogTitle);
      secLog.content.appendChild(pLogBox);
    }
    body.appendChild(secLog.box);

    // Footer hint gọn
    const hint = el('div', {
      style: 'margin-top:7px;font-size:10px;color:#6faf93;text-align:center;border-top:1px dashed #1f5c40;padding-top:5px;line-height:1.4;'
    });
    hint.textContent = 'Phím: T = Bật/Dừng AUTO FCO | H = Ẩn | L = Lịch sử · An toàn: khóa FC/MC';
    body.appendChild(hint);

    P.wrap.appendChild(body);
    document.body.appendChild(P.wrap);
    objectTag(P.wrap, 'FCO-PANEL');

    // Bubble khi thu gọn
    P.bubble = el('div', {
      style: 'position:fixed;z-index:2147483647;right:14px;bottom:14px;width:44px;height:44px;border-radius:50%;' +
        'background:radial-gradient(circle at 30% 30%,#00e676,#006c46);border:2px solid #0c2a1d;cursor:pointer;' +
        'box-shadow:0 4px 16px rgba(0,0,0,.5);display:none;align-items:center;justify-content:center;' +
        'font-weight:900;color:#04150c;font-size:11px;letter-spacing:.3px;font-family:system-ui,Arial;',
      title: 'Mở lại AUTO SỰ KIỆN FCO'
    });
    P.bubble.textContent = 'FCO';
    P.bubble.addEventListener('click', () => collapse(false));
    document.body.appendChild(P.bubble);
    objectTag(P.bubble, 'FCO-PANEL');

    function collapse(hide) {
      P.wrap.style.display = hide ? 'none' : '';
      P.bubble.style.display = hide ? 'flex' : 'none';
      GM_setValue(HK('fco_ss_hidden'), hide);
    }
    P.collapse = collapse;
    if (GM_getValue(HK('fco_ss_hidden'), false)) collapse(true);

    // ---- KÉO THẢ MƯỢT: Pointer Capture - kéo được từ thanh tiêu đề (⠿) HOẶC vùng trống của panel ----
    const INTERACTIVE_SEL = 'button,input,select,textarea,label,a,ul,option';
    function makeDraggable(handle, needThreshold) {
      let st = null;
      handle.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        if (e.target && e.target.closest && e.target.closest(INTERACTIVE_SEL)) return;
        const r = P.wrap.getBoundingClientRect();
        st = { id: e.pointerId, dx: e.clientX - r.left, dy: e.clientY - r.top, sx: e.clientX, sy: e.clientY, moved: false };
        P.wrap.style.right = 'auto';
        try { handle.setPointerCapture(e.pointerId); } catch (err) {}
        e.preventDefault();
      });
      handle.addEventListener('pointermove', (e) => {
        if (!st || st.id !== e.pointerId) return;
        if (needThreshold && !st.moved) {
          if (Math.abs(e.clientX - st.sx) < 5 && Math.abs(e.clientY - st.sy) < 5) return;
          st.moved = true;
        }
        const x = Math.max(4, Math.min(e.clientX - st.dx, W.innerWidth - 70));
        const y = Math.max(4, Math.min(e.clientY - st.dy, W.innerHeight - 34));
        P.wrap.style.left = x + 'px'; P.wrap.style.top = y + 'px';
        e.preventDefault();
      });
      const endDrag = (e) => {
        if (!st || st.id !== e.pointerId) return;
        st = null;
        try {
          const r = P.wrap.getBoundingClientRect();
          GM_setValue(HK('fco_ss_pos'), { left: Math.round(r.left), top: Math.round(r.top) });
        } catch (err) {}
      };
      handle.addEventListener('pointerup', endDrag);
      handle.addEventListener('pointercancel', endDrag);
    }
    makeDraggable(header, false);  // thanh tiêu đề: kéo ăn ngay
    makeDraggable(body, true);     // thân panel: giữ + rê 5px mới tính là kéo (không lỗi bấm nút)
    header.addEventListener('dblclick', () => {
      P.wrap.style.left = '';
      P.wrap.style.right = '16px';
      P.wrap.style.top = '16px';
      try { GM_setValue(HK('fco_ss_pos'), null); } catch (err) {}
    });
  }

  /* v1.9.39 DEAD-WATCH v2: UI của tool (panel/nút/thông báo/modal lịch sử) mang
     thẻ FCO-PANEL để deadWatch/quét popup BỎ QUA tuyệt đối - không bao giờ coi
     chữ trong panel/log của chính tool là "popup hết phiên" rồi reload oan. */
  function objectTag(node, name) {
    try {
      const d = node.ownerDocument || document;
      const tag = d.createElement(name);
      if (tag) node.appendChild(tag);
    } catch (eOT) {}
  }

  /* ============================================================
   * 8b) LỊCH SỬ MỞ THẺ CHUNG MỌI SỰ KIỆN (v2.1.3: chỉ hiện đúng thẻ, lọc sạch lỗi)
   * ============================================================ */
  function toggleHistory() {
    const exist = document.getElementById('fco-ss-hist-overlay');
    if (exist) { exist.remove(); return; }
    syncHistFromGM(false);
    updateHistBtn();

    const overlay = el('div', {
      id: 'fco-ss-hist-overlay',
      style: 'position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.66);' +
        'display:flex;align-items:center;justify-content:center;'
    });
    const box = el('div', {
      style: 'width:450px;max-width:94vw;max-height:84vh;display:flex;flex-direction:column;' +
        'background:linear-gradient(165deg,#0e241a,#071410);border:1px solid #1f5c40;border-radius:14px;' +
        'box-shadow:0 14px 44px rgba(0,0,0,.6);color:#e8fff4;font:12.5px/1.5 system-ui,Arial;overflow:hidden;'
    });

    // Header
    const hTitle = el('div', { style: 'font-weight:900;font-size:13.5px;color:#7dffb0;letter-spacing:.4px;' });
    hTitle.textContent = 'LỊCH SỬ MỞ THẺ — TẤT CẢ SỰ KIỆN';
    const hClose = el('button', {
      type: 'button',
      'aria-label': 'Đóng lịch sử mở thẻ',
      style: 'background:#123527;border:none;color:#7dffb0;width:26px;height:26px;border-radius:6px;cursor:pointer;font-weight:800;'
    });
    hClose.textContent = 'X';
    hClose.addEventListener('click', () => overlay.remove());
    const hHead = el('div', {
      style: 'display:flex;align-items:center;gap:8px;padding:10px 12px;background:rgba(0,230,118,.08);border-bottom:1px solid #1f5c40;'
    }, [hTitle, el('span', { style: 'flex:1' }), hClose]);
    box.appendChild(hHead);

    // Tóm tắt + Bộ lọc sự kiện
    const sum = el('div', {
      style: 'padding:8px 12px 6px;font-size:11.5px;color:#9fd8bd;background:#0d1f17;'
    });
    const filterRow = el('div', {
      style: 'display:flex;align-items:center;gap:8px;padding:0 12px 8px;background:#0d1f17;border-bottom:1px solid #1a4632;'
    });
    const filterLabel = el('span', { style: 'font-size:11px;color:#7dffb0;font-weight:700;white-space:nowrap;' });
    filterLabel.textContent = 'Sự kiện:';
    const filterSel = el('select', {
      id: 'fco-ss-hist-filter',
      'aria-label': 'Lọc theo sự kiện',
      style: 'flex:1;background:#071410;color:#e8fff4;border:1px solid #1f5c40;border-radius:6px;padding:4px 8px;font-size:11.5px;outline:none;cursor:pointer;'
    });
    filterRow.appendChild(filterLabel);
    filterRow.appendChild(filterSel);
    box.appendChild(sum);
    box.appendChild(filterRow);

    const list = el('div', { id: 'fco-ss-hist-list', style: 'flex:1;overflow-y:auto;padding:8px 12px;' });
    box.appendChild(list);

    const clearB = el('button', {
      type: 'button',
      style: 'flex:1;border:none;border-radius:8px;padding:8px 0;background:#3a1519;color:#ff8f8f;font-weight:700;font-size:11.5px;cursor:pointer;'
    });
    const copyB = el('button', {
      type: 'button',
      style: 'flex:1;border:none;border-radius:8px;padding:8px 0;background:#123527;color:#7dffb0;font-weight:700;font-size:11.5px;cursor:pointer;'
    });
    copyB.textContent = 'CHÉP LÀM TEXT';
    const fRow = el('div', { style: 'display:flex;gap:8px;padding:10px 12px;border-top:1px solid #1f5c40;' }, [clearB, copyB]);
    box.appendChild(fRow);

    let selectedHost = 'ALL';
    function getVisibleItems() {
      return selectedHost === 'ALL' ? HIST : HIST.filter((h) => h.host === selectedHost);
    }
    function rebuildFilterOptions() {
      const counts = {};
      HIST.forEach((h) => {
        const k = h.host || 'unknown';
        counts[k] = (counts[k] || 0) + 1;
      });
      filterSel.innerHTML = '';
      const optAll = el('option', { value: 'ALL' });
      optAll.textContent = 'Tất cả sự kiện (' + HIST.length + ' thẻ)';
      filterSel.appendChild(optAll);
      Object.keys(counts).sort((a, b) => counts[b] - counts[a]).forEach((hostKey) => {
        const info = histSiteInfo(hostKey);
        const opt = el('option', { value: hostKey });
        opt.textContent = '[' + info.code + '] ' + info.name + ' (' + counts[hostKey] + ')';
        filterSel.appendChild(opt);
      });
      if (selectedHost !== 'ALL' && !counts[selectedHost]) selectedHost = 'ALL';
      filterSel.value = selectedHost;
    }
    function renderHistoryList() {
      const items = getVisibleItems();
      const distinct = new Set(items.map((h) => normHistText(h.text))).size;
      const siteCount = new Set(HIST.map((h) => h.host)).size;
      if (selectedHost === 'ALL') {
        sum.textContent = 'Dùng chung mọi sự kiện (' + siteCount + ' web)  |  Tổng thẻ: ' + items.length + '  |  Khác nhau: ' + distinct;
        clearB.textContent = 'XOÁ TẤT CẢ LỊCH SỬ';
      } else {
        const info = histSiteInfo(selectedHost);
        sum.textContent = '[' + info.code + '] ' + info.name + '  |  Tổng thẻ: ' + items.length + '  |  Khác nhau: ' + distinct;
        clearB.textContent = 'XOÁ LỊCH SỬ ' + info.code;
      }

      list.innerHTML = '';
      if (!items.length) {
        const empty = el('div', { style: 'text-align:center;color:#6faf93;padding:24px 0;font-size:12px;' });
        empty.textContent = 'Chưa có thẻ/phần thưởng nào được mở. Bật AUTO để mở thẻ nhé!';
        list.appendChild(empty);
        return;
      }
      items.forEach((h) => {
        const info = histSiteInfo(h.host, h.site);
        const r = el('div', {
          style: 'display:flex;align-items:center;gap:9px;background:#0d1f17;border-radius:8px;' +
            'padding:7px 9px;margin-bottom:6px;border:1px solid #163a29;'
        });
        if (h.imgs && h.imgs.length) {
          const im = el('img', {
            src: h.imgs[0],
            style: 'width:38px;height:38px;object-fit:contain;border-radius:6px;background:#04150c;flex:none;'
          });
          im.addEventListener('error', () => im.remove());
          r.appendChild(im);
        }
        const txt = el('div', { style: 'flex:1;min-width:0;' });
        const t1 = el('div', {
          style: 'font-size:12px;font-weight:600;color:#e8fff4;white-space:pre-wrap;word-break:break-word;max-height:52px;overflow:hidden;'
        });
        t1.textContent = h.text;
        txt.appendChild(t1);
        const metaRow = el('div', { style: 'display:flex;align-items:center;gap:6px;margin-top:3px;flex-wrap:wrap;' });
        const badge = el('span', {
          style: 'display:inline-block;padding:1px 6px;border-radius:4px;background:#123527;border:1px solid #1f5c40;color:#7dffb0;font-size:9.5px;font-weight:800;letter-spacing:.3px;'
        });
        badge.textContent = h.code || info.code;
        const t2 = el('span', { style: 'font-size:10px;color:#6faf93;' });
        t2.textContent = new Date(h.t).toLocaleString('vi-VN');
        metaRow.appendChild(badge);
        metaRow.appendChild(t2);
        txt.appendChild(metaRow);
        r.appendChild(txt);
        list.appendChild(r);
      });
    }

    filterSel.addEventListener('change', () => {
      selectedHost = filterSel.value || 'ALL';
      renderHistoryList();
    });
    clearB.addEventListener('click', () => {
      if (selectedHost === 'ALL') {
        HIST.length = 0;
      } else {
        for (let i = HIST.length - 1; i >= 0; i--) {
          if (HIST[i].host === selectedHost) HIST.splice(i, 1);
        }
        selectedHost = 'ALL';
      }
      saveH(true);
      updateHistBtn();
      rebuildFilterOptions();
      renderHistoryList();
    });
    copyB.addEventListener('click', () => {
      const items = getVisibleItems();
      const lines = items.map((h) => '[' + new Date(h.t).toLocaleString('vi-VN') + '] [' + (h.code || histSiteInfo(h.host, h.site).code) + '] ' + h.text).join('\n');
      const ta = document.createElement('textarea');
      ta.value = lines; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); copyB.textContent = 'ĐÃ CHÉP!'; } catch (e) { copyB.textContent = 'LỖI CHÉP'; }
      raw.st(() => { copyB.textContent = 'CHÉP LÀM TEXT'; ta.remove(); }, 1400);
    });

    rebuildFilterOptions();
    renderHistoryList();

    overlay.appendChild(box);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
    objectTag(overlay, 'FCO-PANEL');
  }

  /* ============================================================
   * 9) PHÍM TẮT (v2.1.0 hợp nhất)
   * ============================================================ */
  W.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (/INPUT|TEXTAREA|SELECT/.test(tag)) return;
    const k = (e.key || '').toLowerCase();
    if (k === 't') {
      if (ORCH.active || ORCH.phase === 'loop_wait') orchStop('Đã dừng bằng phím T.');
      else orchStart(false);
    }
    else if (k === 'h' && P.collapse) {
      P.collapse(P.wrap.style.display !== 'none');
    }
    else if (k === 'l') { toggleHistory(); }
  }, true);

  /* ============================================================
   * 10) KHỞI ĐỘNG (v2.1.0 TURBO)
   * ============================================================ */
  function boot() {
    PAGE_BOOT_AT = Date.now();
    if (document.readyState === 'complete' && !PAGE_READY.windowLoaded) {
      PAGE_READY.windowLoaded = true;
      PAGE_READY.windowLoadedAt = PAGE_BOOT_AT;
    }
    buildPanel();
    syncUI();
    syncPredUI();
    orchRenderUI();
    // v1.0.8: KHÔNG tự bật lại S.autoOn từ pgPaused cũ khi mở/reload trang
    if (S.pgPaused) { S.pgPaused = false; saveS(); }
    raw.st(doTick, 160);             // v2.1.0 TURBO: 800 -> 160ms (tôn trọng cổng chờ web tải xong v2.2.0)
    raw.si(predTick, 150);           // v2.1.0 TURBO: 300 -> 150ms
    raw.st(orchTick, 20);            // v1.0.2: chạy orchTick ngay khi boot (đổi phiên ngầm siêu nhanh)
    raw.si(orchTick, 240);           // v2.1.0 TURBO: 1000 -> 240ms
    // v2.2.0: Chờ web tải xong hoàn toàn mới tự chạy CHECK NV & nút "Tắt hiệu ứng"
    const runAfterPageReady = (fn, fallbackMs) => {
      const poll = () => {
        if (!isWaitPageLoadOn() || checkPageReady().ready) {
          try { fn(); } catch (ePR) {}
          return;
        }
        raw.st(poll, 200);
      };
      raw.st(poll, fallbackMs);
    };
    runAfterPageReady(() => {
      // v2.1.1: Không tự check NV khi đang chờ chu kỳ lặp (loop_wait) hoặc chuỗi sắp chuyển sang web khác
      if (typeof ORCH !== 'undefined') {
        if (ORCH.phase === 'loop_wait') return;
        if (ORCH.active) {
          const rq0 = orchActiveQueue();
          if (rq0.length && rq0[ORCH.idx] && rq0[ORCH.idx] !== HOST) return;
          // v1.0 Multi-Acc: không tự check NV trên acc cũ khi đang chờ đổi sang acc mới!
          if (ORCH.multiAccActive) {
            const hs0 = ORCH.accHostStage && ORCH.accHostStage[HOST];
            if (!hs0 || hs0.runId !== ORCH.accRunId || hs0.stage !== 'ready') return;
          }
        }
      }
      // v1.0.7: KHÔNG tự check NV khi chưa bật AUTO hoặc AUTO SỰ KIỆN FCO
      if (!((isOrchRunningNow() && ORCH.doMissions) || (S.autoOn && S.autoUpdate))) return;
      missionCheckStart();
    }, 250);
    raw.si(animSweep, 220);
    animObserve();
    raw.st(function () {
      if (!S.animAll) return;
      animScanNow();
      raw.si(animFramesTick, 1200);
      raw.si(animSpeedLibs, 1000);
    }, 200);
    raw.st(deadWatch, 400);
    raw.si(deadWatch, 400);
    // v2.0.3 + v1.0.7: Tự bấm nút "Tắt hiệu ứng" / "Bỏ qua hiệu ứng" CỦA SITE chỉ khi AUTO hoặc chuỗi đang chạy
    if (S.animAll || ((HOST === 'typhu.fconline.garena.vn' || IS_TCSS_TPL) && S.tyFast)) {
      let tpTries = 0;
      const tpTick = () => {
        if (!isAutoWorkAllowed()) {
          if (++tpTries < 20) raw.st(tpTick, 700);
          return;
        }
        if (isWaitPageLoadOn() && !checkPageReady().ready) {
          raw.st(tpTick, 250);
          return;
        }
        let btn = document.querySelector('.toggle-animation a, [class*="toggle-animation"] a, [class*="toggle-animation"] button');
        if (!btn) {
          const cands = document.querySelectorAll('a, button, label, [role="button"]');
          for (let i = 0; i < cands.length && i < 200; i++) {
            const c = cands[i];
            if (deadOwnUI(c) || !visible(c)) continue;
            if (/^(tắt hiệu ứng|bỏ qua hiệu ứng|tắt hoạt ảnh)$/i.test(textOf(c))) { btn = c; break; }
          }
        }
        if (btn && visible(btn)) {
          if (/tắt hiệu ứng|bỏ qua hiệu ứng|tắt hoạt ảnh/i.test(textOf(btn))) {
            fireClick(btn);
            addLog('Đã bật CHẾ ĐỘ NHANH của site (Tắt hiệu ứng) - kết quả hiện tức thì.', 'info');
            return;
          }
          return;
        }
        if (++tpTries < 20) raw.st(tpTick, 700);
      };
      raw.st(tpTick, 350);
    }
    if (S.autoOn) {
      addLog('Tiếp tục AUTO sau khi trang tải lại (do reload trước đó).', 'info');
    }
    if (S.predOn && HAS_PRED) {
      predStatus('AUTO DỰ ĐOÁN vẫn bật sau khi trang tải lại.', 'good');
      predAddLog('Tiếp tục AUTO dự đoán sau reload.', 'info');
    }
    // v1.9.6: ĐÃ BỎ "Tự bật AUTO khi vào trang" (S.autoStart cũ) — thay bằng AUTO THEO
    // LƯỢT: có lượt -> tự bật; hết lượt -> tắt NGAY (xem cổng autoTurns trong doTick).
    console.log('%c[FCO Super Speed] da san sang tren ' + SITE_NAME,
      'background:#00e676;color:#04150c;font-weight:bold;padding:2px 8px;border-radius:4px');
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  /* v1.9.39 QA-HOOK: chỉ dùng cho test tự động (không ảnh hưởng chạy thật).
     Harness tự set W.__FCO_SS_QA__ = fn TRƯỚC khi nạp script; khi chạy thật cờ này
     không tồn tại -> cả khối bị bỏ qua (chỉ tốn 1 lần kiểm tra truthy). */
  try {
    if (W.__FCO_SS_QA__) {
      W.__FCO_SS_QA__({
        S: S, DEFAULTS: DEFAULTS, TCSS: TCSS, SKW: SKW, engine: engine,
        HOST: HOST, MC: MC,
        readTurns: readTurns, findPlay: findPlay, findUpdate: findUpdate,
        findMissionClaim: findMissionClaim, tcssFreeBtn: tcssFreeBtn,
        tcssFindBtn: tcssFindBtn, tcssTick: tcssTick, tcssSay: tcssSay,
        skwTick: skwTick, skwFirstPending: skwFirstPending,
        skwDomMilestones: skwDomMilestones, skwTabDone: skwTabDone,
        skwDomSlots: skwDomSlots, skwDomWeekState: skwDomWeekState,
        skwScan: skwScan, skwSpent: skwSpent, doTick: doTick,
        offLimits: offLimits, fireClick: fireClick, textOf: textOf,
        isDisabled: isDisabled, visible: visible, swalPopup: swalPopup,
        findConfirmIn: findConfirmIn, findPopup: findPopup,
        isDeadSessionText: isDeadSessionText, deadWatch: deadWatch, deadFire: deadFire,
        missionBoardScope: missionBoardScope,
        applyCssKill: applyCssKill, animSweep: animSweep, animScanNow: animScanNow, animBurst: animBurst,
        animWarpInfo: function () { return { offset: animWarpOffset, burstUntil: animBurstUntil, vNow: animVirtualNow() }; },
        mcStep: mcStep, missionCheckStart: missionCheckStart,
        siteAuthState: siteAuthState, netScanAuth: netScanAuth,
        mcBounceBlocked: mcBounceBlocked, mcClearBounce: mcClearBounce, findSiteLoginLink: findSiteLoginLink,
        stopAuto: stopAuto, startAuto: startAuto,
        predCloseModal: predCloseModal,
        PG: PG, popupGateFind: popupGateFind, popupGateTick: popupGateTick, pgIsPredictModal: pgIsPredictModal,
        isSafeAutoDismissPopup: isSafeAutoDismissPopup, isSafeRewardPopup: isSafeRewardPopup, pgDismissSafeConfirm: pgDismissSafeConfirm,
        QBV: QBV, QBV_EXPERT: QBV_EXPERT, HIST: HIST, NET: NET,
        qbvVoteTick: qbvVoteTick, qbvAuxTick: qbvAuxTick,
        qbvDetectSlotInfo: qbvDetectSlotInfo, qbvPickBestCard: qbvPickBestCard,
        qbvWantTop10: qbvWantTop10, qbvWantTop3: qbvWantTop3,
        qbvWantYoung: qbvWantYoung, qbvWantGk: qbvWantGk,
        netScanReward: netScanReward, netExtractRewards: netExtractRewards,
        extractPopupRewards: extractPopupRewards, addHistory: addHistory,
        cleanHistText: cleanHistText, isValidCardEntry: isValidCardEntry,
        syncHistFromGM: syncHistFromGM, toggleHistory: toggleHistory, HIST_KEY: HIST_KEY,
        histScanPopupsNow: histScanPopupsNow, saveH: saveH, REWARD_URL_RE: REWARD_URL_RE,
        EPL_EXPERT: EPL_EXPERT, EPLP: EPLP, eplPredTick: eplPredTick, eplFindMatch: eplFindMatch,
        NCSS: NCSS, ncssKillTour: ncssKillTour, ncssReadTurns: ncssReadTurns, ncssReadInfo: ncssReadInfo,
        ncssFindPlay: ncssFindPlay, ncssAuxTick: ncssAuxTick, ncssTick: ncssTick,
        ncssScoreRewardText: ncssScoreRewardText,
        ORCH: ORCH, ORCH_RT: ORCH_RT, ORCH_SITES: ORCH_SITES, ORCH_DEFAULTS: ORCH_DEFAULTS,
        ACCS: ACCS, parseAccountsBulk: parseAccountsBulk, orchAccountSwitchDecision: orchAccountSwitchDecision,
        orchAdvanceAccount: orchAdvanceAccount, orchSkipAccount: orchSkipAccount, findSiteLogoutLink: findSiteLogoutLink,
        PAGE_READY: PAGE_READY, evaluatePageReady: evaluatePageReady, checkPageReady: checkPageReady, isWaitPageLoadOn: isWaitPageLoadOn,
        LEGENDS_RT: LEGENDS_RT, legendsModalOpen: legendsModalOpen, legendsTick: legendsTick,
        EPL_TEAM_RT: EPL_TEAM_RT, eplTeamModalOpen: eplTeamModalOpen, eplTeamTick: eplTeamTick,
        TOTY_VOTE: TOTY_VOTE, totyVoteTick: totyVoteTick,
        isOrchRunningNow: isOrchRunningNow, isAutoWorkAllowed: isAutoWorkAllowed,
        sanitizeSettingsForStorage: sanitizeSettingsForStorage,
        shouldCrossTabStopOrch: shouldCrossTabStopOrch,
        resetLocalRuntimeForNewRun: resetLocalRuntimeForNewRun,
        deadWatch: deadWatch, saveS: saveS, SKW: SKW, TCSS: TCSS, orchFinishCycle: orchFinishCycle,
        shouldClickEplFreePoints: shouldClickEplFreePoints, SCRIPT_VER: SCRIPT_VER,
        animIsGsapTicker: animIsGsapTicker, orchAuthDecision: orchAuthDecision,
        orchStart: orchStart, orchStop: orchStop, orchSkipCurrent: orchSkipCurrent, orchTick: orchTick,
        orchReadLocalTurns: orchReadLocalTurns, orchNavigate: orchNavigate, orchRenderUI: orchRenderUI,
        orchMarkExpiredAndSkip: orchMarkExpiredAndSkip, orchProbeCurrentExpired: orchProbeCurrentExpired,
        PRED: PRED, ICP: ICP, togglePred: togglePred, stopPred: stopPred,
      });
    }
  } catch (eQA) {}
})();