# 🎯 Aspire Map - AI-Powered Career Guidance Platform

A modern, intelligent career guidance platform that helps students discover their ideal career path and provides personalized learning roadmaps powered by AI.

## ✨ Features

### 🧑‍🎓 Smart Profile Creation
- Comprehensive student profile builder
- Captures education, skills, interests, and projects
- Dynamic form with real-time validation
- Beautiful, responsive UI with smooth animations

### 🚀 AI-Powered Career Recommendations
- Personalized career suggestions based on student profile
- Industry outlook and growth potential analysis
- Emerging field identification
- Interactive career selection with visual feedback
- Improved card spacing for better readability

### 🗺️ Interactive Learning Roadmap
- **Step-by-step learning path** tailored to chosen career
- **Progress tracking** with visual indicators
- **Mark steps as complete** to track your journey
- Real-time progress bar updates
- Skill-based milestones with duration estimates
- Beautiful timeline visualization with status badges

### 💬 AI Chatbot Assistant
- Intelligent career guidance chatbot
- Context-aware responses
- Helpful tips and recommendations

### ⚙️ Settings & Customization
- Profile management
- Notification preferences
- Privacy controls
- Theme customization (light/dark mode)

## 🛠️ Tech Stack

### Frontend Framework
- **Next.js 15.5.3** - React framework with App Router
- **React 19.1.0** - UI library
- **TypeScript 5** - Type-safe development

### UI Components & Styling
- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
  - Accordion, Dialog, Dropdown, Tabs, Progress, and more
- **shadcn/ui** - Beautiful, customizable components
- **Lucide React** - Icon library
- **Motion** - Animation library for smooth transitions
- **class-variance-authority** - Component variant management
- **tailwind-merge** - Intelligent class merging

### Form Management
- **React Hook Form 7.62** - Performant form handling
- **Zod 4.1.8** - Schema validation
- **@hookform/resolvers** - Form validation integration

### Data Visualization
- **Recharts 2.15** - Chart library for analytics

### UI Enhancements
- **Sonner** - Toast notifications
- **next-themes** - Theme management
- **Embla Carousel** - Touch-friendly carousel
- **React Resizable Panels** - Flexible layouts
- **Vaul** - Drawer component

### Development Tools
- **ESLint 9** - Code linting
- **PostCSS** - CSS processing
- **tw-animate-css** - Animation utilities

## 🚀 Getting Started

### Prerequisites
- Node.js 20+ installed
- npm, yarn, pnpm, or bun package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd aspire-map-frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
NEXT_PUBLIC_API_URL=your_backend_api_url
```

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
aspire-map-frontend/
├── app/                      # Next.js App Router pages
│   ├── dashboard/           # Dashboard page
│   ├── globals.css          # Global styles
│   └── layout.tsx           # Root layout
├── components/              # React components
│   ├── dashboard/          # Dashboard-specific components
│   │   ├── carrerCreation.tsx      # Career selection UI
│   │   ├── profileCreation.tsx     # Profile builder
│   │   ├── roadmap-timeline.tsx    # Interactive roadmap
│   │   └── chatbot-interface.tsx   # AI chatbot
│   └── ui/                 # Reusable UI components (shadcn)
├── hooks/                   # Custom React hooks
├── lib/                     # Utility functions
├── public/                  # Static assets
└── package.json            # Dependencies
```

## 🎨 Key Components

### Career Selection (`carrerCreation.tsx`)
- Grid layout with responsive design
- Hover effects and animations
- Selection state management
- Integration with backend API

### Roadmap Timeline (`roadmap-timeline.tsx`)
- Timeline visualization with status indicators
- Progress tracking with completion buttons
- Step-by-step navigation
- Dynamic progress calculation

### Profile Creation (`profileCreation.tsx`)
- Multi-section form (Education, Skills, Projects)
- Form validation with Zod
- Dynamic field management
- Smooth transitions

## 🌐 API Integration

The frontend connects to a backend API for:
- Profile management (`/profile`)
- Career recommendations (`/llm/careerRecommendations`)
- Roadmap generation (`/llm/careerRoadmap`)
- Career selection (`/career`)

## 🎯 Recent Updates

### Roadmap Improvements
- ✅ Added interactive "Mark as Complete" buttons
- ✅ Real-time progress tracking
- ✅ Toast notifications for user actions
- ✅ Automatic progress bar updates

### Career Grid Enhancements
- ✅ Improved card spacing (gap-8)
- ✅ Better visual hierarchy
- ✅ Enhanced hover effects

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is private and proprietary.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org)
- UI components from [shadcn/ui](https://ui.shadcn.com)
- Icons from [Lucide](https://lucide.dev)
