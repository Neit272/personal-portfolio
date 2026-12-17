# Kiến Trúc Trang Web Cá Nhân (Personal Portfolio)

## 1. Cấu Trúc Thành Phần

Trang web được tổ chức dưới dạng SPA với các module thành phần chuyên biệt:

```mermaid
graph TD
    App[App.tsx / Main Shell] --> Nav[Navbar Component]
    App --> Hero[Hero Section]
    App --> About[About & Education]
    App --> Skills[Skills Grid]
    App --> Projects[Projects Showcase]
    App --> Contact[Contact Form & Social Links]
    App --> Footer[Footer Component]
    
    Skills --> Data[src/data/skills.ts]
    Projects --> DataProj[src/data/projects.ts]
```

## 2. Tổ Chức Thư Mục Mã Nguồn

- `src/components/`: Các thành phần giao diện tái sử dụng (Navbar, ProjectCard, SkillBadge, Button, SectionHeader).
- `src/pages/`: Các trang hoặc góc nhìn chuyên sâu (Home, ProjectDetail).
- `src/data/`: Tách biệt dữ liệu tĩnh (danh sách dự án, kỹ năng, timeline học vấn) khỏi code render logic.
- `src/utils/`: Hàm tiện ích hỗ trợ format và animation variants.
