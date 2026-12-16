// NGÂN HÀNG GỢI Ý VÀ CÂU TRẢ LỜI ĐÃ DUYỆT CHO PHẦN THỰC HÀNH – chỉ nằm trên máy chủ.
// BẢN NHÁP: cô Tiên duyệt lại từng câu trước khi cho học sinh dùng.
// AI chỉ được CHỌN số thứ tự bước hoặc số thứ tự câu hỏi; mọi câu chữ học sinh đọc đều lấy từ đây.
export const TH = {
  '6-18': {
    ten: 'Vẽ tam giác đều ABC có cạnh 3',
    buoc: [
      { y: 'Có điểm A và đoạn AB dài 3.',
        g: ['Tam giác đều cạnh 3 bắt đầu từ cạnh nào? Em hãy vẽ cạnh đó trước.',
            'Dùng công cụ Điểm mới để tạo A, rồi Đoạn dài cho trước với độ dài 3.',
            'Chọn Điểm mới, nhấn vào vùng trống để tạo A. Nhập 3, chọn Đoạn dài cho trước, nhấn A: được đoạn AB = 3.'] },
      { y: 'Có tia Ax tại A tạo với AB một góc 60 độ.',
        g: ['Tam giác đều có mỗi góc bằng bao nhiêu độ? Ở đỉnh A em cần dựng góc nào?',
            'Dùng Góc cho trước với số đo 60 (đỉnh là A), rồi dùng Tia.',
            'Nhập 60, chọn Góc cho trước, nhấn B rồi nhấn A (đỉnh): được điểm x. Chọn Tia, nhấn A rồi x.'] },
      { y: 'Có tia By tại B tạo với BA một góc 60 độ, nằm cùng phía với tia Ax so với AB.',
        g: ['Ở đỉnh B cũng cần một góc giống ở đỉnh A. Tia By phải nằm cùng phía với tia Ax.',
            'Dùng Góc cho trước với số đo 60, đỉnh là B, nhớ tích ô Cùng chiều kim đồng hồ ↻, rồi dùng Tia.',
            'Nhập 60, tích ô Cùng chiều kim đồng hồ ↻, chọn Góc cho trước, nhấn A rồi nhấn B (đỉnh): được điểm y. Chọn Tia, nhấn B rồi y.'] },
      { y: 'Có điểm C là giao điểm của hai tia và đã nối các đoạn CA, CB.',
        g: ['Hai tia vừa vẽ gặp nhau ở đâu? Điểm đó là đỉnh thứ ba của tam giác.',
            'Dùng Giao điểm để lấy C, rồi Đoạn thẳng để nối CA và CB.',
            'Chọn Giao điểm, nhấn hai tia Ax và By: được điểm C. Nối CA, CB bằng Đoạn thẳng.'] },
      { y: 'Đã đo ba cạnh và ba góc của tam giác.',
        g: ['Làm sao kiểm tra tam giác em vừa vẽ có đúng là tam giác đều không?',
            'Dùng Khoảng cách để đo ba cạnh và Góc để đo ba góc.',
            'Dùng Khoảng cách đo AB, BC, CA và dùng Góc đo ba góc A, B, C.'] }
    ],
    hoi: [
      { q: 'Vì sao ở đỉnh B phải tích ô Cùng chiều kim đồng hồ?', a: 'Nếu không tích, tia By sẽ nằm phía dưới đoạn AB, không gặp tia Ax. Tích ô ↻ để tia By nằm phía trên, cùng phía với tia Ax, hai tia mới cắt nhau tại C.' },
      { q: 'Vẽ sai thì xoá thế nào?', a: 'Bấm Hoàn tác để bỏ thao tác vừa làm, hoặc bấm Làm lại để vẽ lại từ đầu.' },
      { q: 'Tam giác đều có tính chất gì?', a: 'Tam giác đều có ba cạnh bằng nhau và ba góc bằng nhau, mỗi góc bằng 60°.' },
      { q: 'Làm sao biết tam giác vừa vẽ là tam giác đều?', a: 'Em dùng Khoảng cách đo ba cạnh AB, BC, CA. Nếu ba cạnh đều bằng 3 thì đó là tam giác đều.' },
      { q: 'Trên web không có êke thì vẽ góc 60 độ thế nào?', a: 'Trên web, công cụ Góc cho trước thay cho êke: nhập 60 rồi chọn hai điểm, điểm sau là đỉnh góc.' }
    ]
  }
};
export const NGOAI = 'Câu hỏi này nằm ngoài phần gợi ý của bài. Em hỏi thầy cô nhé.';
