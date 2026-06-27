# ✦ Portfolio Huyền Bí — Nguyễn Văn Tuấn

> Web portfolio cá nhân với giao diện huyền bí, chỉnh sửa trực tiếp trên web, tích hợp GitHub API.

---

## 📁 Cấu trúc thư mục

```
portfolio/
│
├── index.html          ← Cấu trúc HTML chính
│
├── css/
│   └── style.css       ← Toàn bộ giao diện (theme huyền bí)
│
├── js/
│   ├── config.js       ← ⚙️  THÔNG TIN CÁ NHÂN – chỉnh tại đây
│   └── main.js         ← Logic: render, GitHub API, edit mode, particles
│
├── assets/             ← Ảnh đại diện, favicon, og-image
│   └── (đặt avatar.jpg vào đây)
│
└── README.md           ← Hướng dẫn này
```

---

## 🚀 Cách dùng nhanh

### 1. Chỉnh thông tin cá nhân
Mở `js/config.js` và sửa:

```js
name:  'Tên của bạn',
role:  'Vai trò · Chức danh',
about: 'Giới thiệu về bản thân...',
ghUsername: 'your-github-username',
```

### 2. Đổi mật khẩu chỉnh sửa
Trong `js/config.js`:
```js
editPassword: 'mat_khau_moi',
```

### 3. Thêm ảnh đại diện
- Đặt file ảnh vào thư mục `assets/`
- Trong `config.js` set: `avatar: 'assets/avatar.jpg'`
- Hoặc dùng chế độ chỉnh sửa trực tiếp trên web để upload

### 4. Tải repos GitHub
- Mở web, nhập GitHub username, nhấn **"Tải repos"**
- Repos sẽ tự động hiển thị, lọc được theo ngôn ngữ

---

## ✏️ Chỉnh sửa trực tiếp trên web

| Thao tác              | Hành động                           |
|-----------------------|--------------------------------------|
| Mở edit mode          | Nhấn **"Chỉnh sửa"** hoặc `Ctrl+E`  |
| Lưu thay đổi          | Nhấn **"Lưu thay đổi"** hoặc `Ctrl+S` |
| Hủy bỏ                | Nhấn **"Hủy"** hoặc `Esc`           |
| Đổi ảnh đại diện      | Click vào avatar (trong edit mode)   |
| Sửa tên / tagline     | Click trực tiếp vào text             |
| Sửa link mạng xã hội  | Click vào nút social trong hero      |
| Sửa kỹ năng           | Click nút ✎ bên cạnh nhóm           |
| Thêm trường học       | Click **"+ Thêm trường học"**        |

> Tất cả thay đổi được lưu vào `localStorage` của trình duyệt.

---

## 🌐 Deploy lên GitHub Pages (miễn phí)

```bash
# 1. Tạo repo mới trên GitHub (tên: your-username.github.io)
# 2. Push code lên
git init
git add .
git commit -m "✦ init portfolio"
git remote add origin https://github.com/your-username/your-username.github.io.git
git push -u origin main

# 3. Vào Settings → Pages → Source: main branch
# 4. Truy cập: https://your-username.github.io
```

---

## ✨ Tính năng

- 🌙 Giao diện huyền bí — tím sâu, vàng gold
- 🪐 Orbit rings xoay mượt không rung (GPU-accelerated)
- ✨ 180 particle chuyển động, tương tác chuột
- 🖱️ Custom cursor vàng + vòng tím
- 📊 GitHub API — tự động tải repos, lọc theo ngôn ngữ
- 🔐 Edit mode bảo mật bằng mật khẩu
- 💾 Lưu dữ liệu vào localStorage
- 📜 Scroll reveal animation mượt
- 📱 Responsive mobile
- ⌨️ Phím tắt: `Ctrl+E` edit · `Ctrl+S` lưu · `Esc` hủy

---

## 🎨 Tuỳ chỉnh màu sắc

Mở `css/style.css`, sửa phần `:root`:

```css
:root {
  --bg:  #07030F;   /* nền chính */
  --v:   #8B5CF6;   /* violet */
  --g:   #F59E0B;   /* gold */
  --t:   #EDE9FE;   /* text chính */
}
```

---

*Crafted with ♥ — Portfolio huyền bí*
