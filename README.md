# TH01 — Ứng dụng ghi chú đa màn hình (React Native)

Ứng dụng quản lý ghi chú di động đơn giản được xây dựng bằng React Native thuần, sử dụng Hook `useState` để quản lý trạng thái và điều hướng thủ công qua lại giữa các màn hình.

## Các tính năng chính:
1. **Màn hình Danh sách (NotesListScreen):** 
   - Hiển thị danh sách các ghi chú bằng `FlatList`.
   - Sử dụng component tái sử dụng `NoteCard`.
   - Có trạng thái hiển thị khi danh sách trống.
   - Nút xóa nhanh từng ghi chú.
2. **Màn hình Chi tiết (NoteDetailScreen):**
   - Xem toàn bộ tiêu đề và nội dung ghi chú được chọn.
   - Nút chuyển sang chế độ Sửa hoặc quay lại danh sách.
3. **Màn hình Thêm/Sửa (NoteFormScreen):**
   - Form nhập tiêu đề và nội dung (`TextInput`).
   - Có kiểm tra lỗi (Validation) không cho phép bỏ trống dữ liệu trước khi lưu.

## Cách chạy thử trên Snack Expo:
1. Tạo dự án mới trên [Expo Snack](https://snack.expo.dev/).
2. Tạo cấu trúc thư mục và copy mã nguồn tương ứng vào các tệp đã cung cấp ở trên.
3. Chạy thử trên trình duyệt hoặc quét mã QR bằng ứng dụng **Expo Go** trên điện thoại.