# ✨ PRD Writer AI

<div align="center">

![PRD Writer AI](https://img.shields.io/badge/Next.js-16.0.3-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?style=for-the-badge&logo=tailwind-css)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4o-412991?style=for-the-badge&logo=openai)

**AI-powered PRD generation for product managers who ship fast.**

[Getting Started](#-getting-started) • [Features](#-features) • [Documentation](#-documentation) • [Deploy](#-deploy-to-vercel)

</div>

---

## 🎯 Overview

PRD Writer AI is a premium, modern web application that helps product managers generate comprehensive Product Requirements Documents (PRDs) in minutes, not hours. Built with cutting-edge technologies and designed with a focus on user experience, it rivals the aesthetics of Linear, Notion, and Vercel.

### ✨ Key Highlights

- 🤖 **AI-Powered**: Leverages OpenAI's GPT-4o for intelligent PRD generation
- 🎨 **Premium Design**: Modern, elegant UI with smooth animations
- 🌙 **Dark Mode**: Full dark mode support with system preference detection
- 📱 **Responsive**: Optimized for mobile, tablet, and desktop
- ⚡ **Fast**: Built on Next.js 16 with Turbopack
- ♿ **Accessible**: WCAG compliant with keyboard navigation

## 🚀 Features

### Four PRD Template Types

1. **⚡ Feature Launch** - For new product capabilities or enhancements
2. **🔌 Platform Capability** - For APIs, SDKs, infrastructure, developer tools
3. **🔗 Integration** - For third-party integrations, connectors, partnerships
4. **🧪 Experiment** - For A/B tests, feature flags, validation experiments

### Comprehensive PRD Sections

Each generated PRD includes 10 well-structured sections:

1. Overview
2. Problem Statement
3. Goals & Success Metrics
4. Target User Personas
5. Proposed Solution
6. Requirements (Functional & Non-functional)
7. Technical Considerations
8. Launch Plan
9. Risks & Mitigations
10. Timeline & Milestones

### Premium User Experience

- **Floating Labels**: Modern input fields with smooth animations
- **Real-time Validation**: Instant feedback on form inputs
- **Character Counters**: Visual indicators for required fields
- **Progress Indicators**: Track generation progress with animated steps
- **Toast Notifications**: Beautiful feedback for user actions
- **Copy & Download**: Easy export of generated PRDs
- **Section Navigation**: Split-layout results page with sidebar

## 🛠 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 3](https://tailwindcss.com/)
- **Animations**: [Framer Motion 12](https://www.framer.com/motion/)
- **AI**: [OpenAI API](https://platform.openai.com/) (GPT-4o)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)
- **Markdown**: [React Markdown](https://github.com/remarkjs/react-markdown)

## 📦 Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/YOUR_USERNAME/prd-writer-ai.git
cd prd-writer-ai
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

```bash
cp .env.example .env.local
```

Edit `.env.local` and add your OpenAI API key:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

4. **Run the development server**

```bash
npm run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 🎮 Usage

### Step 1: Choose a Template

Select one of four PRD template types based on your project needs.

### Step 2: Fill in the Form

Provide details about your feature:
- **Required**: Feature name, problem statement, target persona, solution, metrics, constraints
- **Optional**: Competitive context, user research, technical considerations, dependencies, open questions

### Step 3: Generate PRD

Click "Generate PRD with AI" and wait 20-30 seconds while AI crafts your comprehensive document.

### Step 4: Review & Export

- Navigate between sections using the sidebar
- Copy individual sections or the entire PRD
- Download as Markdown file
- Regenerate specific sections if needed

## 📁 Project Structure

```
prd-writer-ai/
├── app/
│   ├── api/
│   │   └── generate-prd/
│   │       └── route.ts          # OpenAI API integration
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main application
│   └── globals.css               # Global styles
├── components/
│   ├── Navigation.tsx            # Top navigation with dark mode
│   ├── TemplateSelectionNew.tsx  # Landing page
│   ├── PRDFormNew.tsx            # Input form
│   ├── PRDOutputNew.tsx          # Results page
│   ├── LoadingProgress.tsx       # Loading experience
│   └── ui/                       # Reusable components
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Input.tsx
│       └── Badge.tsx
├── types/
│   └── index.ts                  # TypeScript interfaces
├── .env.local                    # Environment variables (not in git)
├── .env.example                  # Example env file
├── tailwind.config.js            # Tailwind configuration
└── package.json                  # Dependencies
```

## 🎨 Features in Detail

### Dark Mode

- Automatic system preference detection
- Manual toggle in navigation
- Persisted in localStorage
- Smooth transitions
- All components fully compatible

### Form Validation

- Real-time validation with error messages
- Character counters for required fields
- Minimum length requirements
- Visual feedback for invalid fields
- Accessible error announcements

### Animations

- Page transitions with Framer Motion
- Button and card hover effects
- Loading progress with animated steps
- Smooth scroll behavior
- GPU-accelerated transforms

## 🚢 Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/prd-writer-ai)

### Manual Deployment

1. **Push to GitHub**

```bash
git push origin main
```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

3. **Configure Environment Variables**
   - Add `OPENAI_API_KEY` in Vercel dashboard

4. **Deploy**
   - Vercel will automatically build and deploy

## 📚 Documentation

- [Getting Started Guide](./GETTING_STARTED.md)
- [Redesign Documentation](./REDESIGN_COMPLETE.md)
- [Troubleshooting](./TROUBLESHOOTING.md)

## 🔧 Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

### Environment Variables

```env
OPENAI_API_KEY=your_api_key_here
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from [Linear](https://linear.app), [Notion](https://notion.so), and [Vercel](https://vercel.com)
- Icons: Emoji (no external dependencies)
- Font: [Inter](https://rsms.me/inter/) by Rasmus Andersson
- AI: [OpenAI](https://openai.com) GPT-4o

## 📧 Contact

For questions or feedback, please open an issue on GitHub.

---

<div align="center">

**Built with ❤️ using Next.js, React, and OpenAI**

⭐ Star this repo if you find it helpful!

</div>
