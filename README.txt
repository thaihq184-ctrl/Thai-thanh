Hướng dẫn nhanh để đưa site hoạt động:

1) Giải nén thư mục này.
2) Mở file `firebase-config.js` và dán đối tượng `firebaseConfig` bạn lấy từ Firebase Console (Add web app) vào.
   Ví dụ:
   const firebaseConfig = {
     apiKey: "AIzaSy....",
     authDomain: "your-project.firebaseapp.com",
     databaseURL: "https://your-project-default-rtdb.firebaseio.com",
     projectId: "your-project",
     storageBucket: "your-project.appspot.com",
     messagingSenderId: "...",
     appId: "1:..."
   };

   Lưu file.

3) (Tùy chọn) Thêm file nhạc nền: đổi tên file mp3 của bạn thành `music.mp3` và để vào thư mục gốc cùng `index.html`.
   Nếu không có file nhạc, nút phát sẽ không hoạt động nhưng site vẫn chạy bình thường.

4) Thêm ảnh cưới: bỏ ảnh vào thư mục `images/` đặt tên `photo1.jpg`, `photo2.jpg`,... hoặc kéo vào qua nút 'Tải ảnh lên' (phần này chỉ preview trong trình duyệt).

5) Để chia sẻ trực tuyến: upload toàn bộ thư mục lên GitHub Pages hoặc Netlify. Nếu dùng GitHub Pages, chú ý không commit `firebaseConfig` công khai nếu bạn không muốn lộ apiKey.

6) Nếu muốn database chỉ cho phép người có mật khẩu viết, bạn cần cấu hình quy tắc (rules) trong Firebase Realtime Database (mình có thể hướng dẫn thêm nếu cần).

Chúc mừng và chúc buổi lễ tràn đầy niềm vui!
