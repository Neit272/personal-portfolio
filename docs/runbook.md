# Hướng Dẫn Vận Hành & Triển Khai (Runbook)

## 1. Yêu Cầu Cấu Hình
- Node.js >= 18
- Trình quản lý gói: npm / yarn / pnpm

## 2. Thao Tác Cục Bộ

### Bước 1: Cài đặt gói thư viện
```bash
npm install
```

### Bước 2: Chạy môi trường phát triển
```bash
npm run dev
```
Truy cập tại địa chỉ: `http://localhost:3000`

### Bước 3: Đóng gói và kiểm tra build
```bash
npm run build
npm run preview
```

## 3. Triển Khai Lên Nền Tảng Vercel
- Cấu hình tệp `vercel.json` định tuyến SPA chuẩn.
- Kết nối kho mã nguồn GitHub với tài khoản Vercel để kích hoạt tính năng tự động build khi push code lên nhánh chính.
