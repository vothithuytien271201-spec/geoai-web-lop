// LỜI GIẢI VÀ GỢI Ý ĐÃ DUYỆT – chỉ nằm trên máy chủ, học sinh không tải được.
// BẢN NHÁP: cô Tiên cần duyệt lại từng câu trước khi cho học sinh dùng.
export const BAI = {
  '7-16-1': {
    bai: '7-16',
    de: 'Cho tam giác ABC cân tại A, M là trung điểm của BC. Chứng minh AM ⊥ BC.',
    buoc: [
      { y: 'Xét △ABM và △ACM, nêu AB = AC (vì △ABC cân tại A).',
        g: ['Em thử so sánh hai tam giác có chung cạnh AM. Chúng có những yếu tố nào bằng nhau?',
            'Đề cho △ABC cân tại A. Từ đó suy ra hai cạnh nào bằng nhau?',
            'Bước tiếp theo: Xét △ABM và △ACM có AB = AC (vì △ABC cân tại A).'] },
      { y: 'Nêu MB = MC (M là trung điểm BC) và AM là cạnh chung, kết luận △ABM = △ACM (c.c.c).',
        g: ['Em đã có một cặp cạnh bằng nhau. Hai tam giác còn những cặp cạnh nào bằng nhau nữa?',
            'Dùng giả thiết M là trung điểm của BC và chú ý cạnh chung AM. Đó là trường hợp bằng nhau nào?',
            'Bước tiếp theo: MB = MC (M là trung điểm BC), AM là cạnh chung, nên △ABM = △ACM (c.c.c).'] },
      { y: 'Từ hai tam giác bằng nhau suy ra ∠AMB = ∠AMC.',
        g: ['Hai tam giác bằng nhau thì các góc tương ứng có tính chất gì?',
            'Tìm hai góc tương ứng có đỉnh M.',
            'Bước tiếp theo: Vì △ABM = △ACM nên ∠AMB = ∠AMC (hai góc tương ứng).'] },
      { y: 'Hai góc kề bù bằng nhau nên mỗi góc bằng 90°, kết luận AM ⊥ BC.',
        g: ['∠AMB và ∠AMC có quan hệ gì với nhau trên đường thẳng BC?',
            'Hai góc kề bù có tổng bằng bao nhiêu độ? Nếu chúng bằng nhau thì mỗi góc bằng bao nhiêu?',
            'Bước tiếp theo: ∠AMB + ∠AMC = 180° (kề bù) và ∠AMB = ∠AMC nên ∠AMB = 90°, do đó AM ⊥ BC.'] }
    ]
  }
};
