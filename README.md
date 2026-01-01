# Purvaj QC Tool - Enterprise Document Digitization Platform

<div align="center">

![Purvaj QC Tool](public/logo.png)

**Government-Grade Document Management System**

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-18.x-61dafb.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6.svg)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646cff.svg)](https://vitejs.dev/)

</div>

## 🌟 Overview

Purvaj QC Tool is a **government-grade document digitization and quality control platform** designed for enterprise-scale document archival projects. Built with modern web technologies, it provides secure, resumable uploads with comprehensive quality control workflows.

### ✨ Key Features

- 🔐 **Enterprise Security** - Role-based access control with audit logging
- 📤 **Resumable Uploads** - Chunk-based uploads that survive network interruptions
- 🔄 **Automatic Recovery** - Upload state persisted locally across sessions
- ✅ **Quality Control** - Structured QC workflow with approve/reject functionality
- 👥 **Multi-Role Support** - Distinct portals for Vendors, QC Users, Admins, and Managers
- 📊 **Real-Time Monitoring** - Track progress and system health in real-time
- 📈 **Comprehensive Reports** - Detailed analytics on uploads and QC performance
- 🎨 **Modern UI/UX** - Professional design with smooth animations and micro-interactions

## 🚀 Quick Start

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project directory
cd purvaj-archive-portal-main

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

## 🏗️ Architecture

### Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS with custom design system
- **Routing**: React Router v6
- **State Management**: React Query (TanStack Query)
- **Form Handling**: React Hook Form
- **Icons**: Lucide React

### Project Structure

```
purvaj-archive-portal-main/
├── public/                 # Static assets
│   ├── hero-bg.png        # AI-generated hero background
│   ├── features.png       # AI-generated feature icons
│   ├── workflow.png       # AI-generated workflow illustration
│   └── logo.png           # Application logo
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── ui/           # shadcn/ui components
│   │   ├── layout/       # Layout components
│   │   └── icons/        # Custom icons
│   ├── contexts/         # React contexts (Auth, etc.)
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Page components
│   │   ├── admin/       # Admin portal pages
│   │   ├── manager/     # Manager portal pages
│   │   ├── qc/          # QC portal pages
│   │   ├── vendor/      # Vendor portal pages
│   │   └── LandingPage.tsx
│   ├── lib/              # Utility functions
│   ├── App.tsx           # Main application component
│   ├── main.tsx          # Application entry point
│   └── index.css         # Global styles & design system
└── package.json
```

## 🎨 Design System

### Color Palette

The application uses a government-grade color scheme:

- **Primary**: Navy Blue (`hsl(213 55% 20%)`) - Official, trustworthy
- **Accent**: Gold (`hsl(43 74% 49%)`) - Premium, important
- **Success**: Green (`hsl(142 72% 29%)`) - Approved status
- **Destructive**: Red (`hsl(0 72% 51%)`) - Rejected status
- **Warning**: Orange (`hsl(38 92% 50%)`) - Pending status

### Typography

- **Headings**: Outfit (Google Fonts)
- **Body**: Inter (Google Fonts)
- **Monospace**: System monospace fonts

### Animations

Custom animations for enhanced UX:
- Fade-in effects
- Slide-up transitions
- Scale animations
- Hover lift effects
- Gradient animations

## 👥 User Roles

### 1. Vendor
- Create and manage batches
- Upload TIFF files (resumable)
- View upload history
- Track batch status

### 2. QC (Quality Control)
- Review assigned batches
- Approve/reject images
- Add rejection remarks
- View QC history

### 3. Admin
- Allocate batches to QC users
- Manage user accounts
- View allocation history
- Generate QC reports

### 4. Manager
- Allocate batches to vendors
- Monitor overall progress
- View comprehensive reports
- Track system metrics

## 📊 Technical Specifications

| Specification | Value |
|--------------|-------|
| Max images per batch | 2,500 |
| Max file size | 35 MB |
| Daily upload capacity | 100+ GB |
| Data loss tolerance | 0% |
| Supported formats | TIFF (input), JPG (output) |

## 🔒 Security Features

- **Role-Based Access Control (RBAC)** - Granular permissions per role
- **Audit Logging** - Complete trail of all actions
- **Secure Storage** - Encrypted data at rest
- **Encrypted Transfer** - HTTPS/TLS for all communications
- **Session Management** - Secure authentication and authorization

## 🎯 Workflow

1. **Vendor Upload** - Original TIFF files uploaded in chunks
2. **Conversion** - System converts TIFF to JPG automatically
3. **QC Allocation** - Admin assigns batches to QC users
4. **Quality Check** - Image-by-image verification
5. **Archive** - Approved records archived securely

## 🛠️ Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=your_api_url
VITE_APP_NAME=Purvaj QC Tool
```

## 📱 Progressive Web App (PWA)

The application is configured as a PWA with:
- Offline functionality
- Service worker for caching
- Installable on desktop and mobile
- Fast loading with optimized assets

## 🌐 Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Support

For support and queries, please contact the development team.

---

<div align="center">

**Built with ❤️ for Enterprise Document Management**

© 2026 Purvaj Archive Portal. All rights reserved.

</div>
