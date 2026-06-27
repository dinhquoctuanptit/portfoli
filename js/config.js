/**
 * ╔══════════════════════════════════════════════════════╗
 * ║           PORTFOLIO CONFIG – chỉnh tại đây           ║
 * ╚══════════════════════════════════════════════════════╝
 *
 * Toàn bộ thông tin cá nhân, kỹ năng, học vấn, liên hệ
 * đều nằm trong file này. Không cần đụng vào main.js.
 *
 * Sau khi sửa → lưu file → F5 trình duyệt là xong.
 */

window.PORTFOLIO_CONFIG = {

  /* ── Mật khẩu chỉnh sửa trực tiếp trên web ─────────── */
  editPassword: 'tuan2024',        // ← ĐỔI MẬT KHẨU TẠI ĐÂY

  /* ── localStorage key ───────────────────────────────── */
  storageKey: 'portfolio_v4',

  /* ── Thông tin cơ bản ───────────────────────────────── */
  name:  'Nguyễn Văn Tuấn',
  role:  'Web Developer · Sinh viên CNTT',
  about: 'Xin chào! Tôi là sinh viên ngành Công nghệ thông tin, đam mê xây dựng các ứng dụng web hiện đại. Tôi yêu thích việc biến những ý tưởng phức tạp thành sản phẩm đẹp và có ý nghĩa. Luôn học hỏi và khám phá những công nghệ mới mỗi ngày.',
  avatar: '',                       // base64 hoặc đường dẫn ảnh, vd: 'assets/avatar.jpg'

  /* ── GitHub username ────────────────────────────────── */
  ghUsername: '',                   // vd: 'your-github-username'

  /* ── Thẻ thông tin nhanh (About section) ───────────── */
  stats: [
    { label: 'Trường học',       value: 'Trường Đại học của bạn' },
    { label: 'Chuyên ngành',     value: 'Công nghệ thông tin'    },
    { label: 'Kỹ năng nổi bật',  value: 'HTML · CSS · JS · React'},
  ],

  /* ── Kỹ năng theo nhóm ──────────────────────────────── */
  skills: [
    {
      group: 'Frontend',
      color: '#61DAFB',
      items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Tailwind CSS'],
    },
    {
      group: 'Backend',
      color: '#10B981',
      items: ['Node.js', 'NestJS', 'Express', 'Python'],
    },
    {
      group: 'Database',
      color: '#F59E0B',
      items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Prisma'],
    },
    {
      group: 'Tools & DevOps',
      color: '#8B5CF6',
      items: ['Git', 'GitHub', 'Docker', 'Vite', 'VS Code', 'Postman'],
    },
  ],

  /* ── Học vấn (timeline) ─────────────────────────────── */
  edu: [
    {
      school: 'Trường Đại học của bạn',
      major:  'Ngành Công nghệ thông tin',
      year:   '2022 – 2026',
      note:   '',               // vd: 'GPA 3.8/4.0 · Học bổng xuất sắc'
    },
  ],

  /* ── Mạng xã hội & liên hệ ──────────────────────────── */
  //   id       : định danh nội bộ (không đổi)
  //   icon     : 'facebook' | 'github' | 'mail' | 'phone' | 'web'
  //   label    : tên hiển thị
  //   url      : đường dẫn đầy đủ (để '' nếu chưa có)
  //   cc       : class màu icon (ci-fb | ci-gh | ci-mail | ci-phone | ci-web)
  socials: [
    { id: 'fb',    icon: 'facebook', label: 'Facebook',   url: '',          cc: 'ci-fb'    },
    { id: 'gh',    icon: 'github',   label: 'GitHub',     url: '',          cc: 'ci-gh'    },
    { id: 'mail',  icon: 'mail',     label: 'Email',      url: '',          cc: 'ci-mail'  },
    { id: 'phone', icon: 'phone',    label: 'Điện thoại', url: '',          cc: 'ci-phone' },
    { id: 'web',   icon: 'web',      label: 'Website',    url: '',          cc: 'ci-web'   },
  ],

};
