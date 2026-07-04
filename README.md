# Personal Portfolio Website

A modern, highly animated, and responsive personal portfolio built with React and Vite. It showcases skills, experience, projects, and provides a contact form. The project utilizes cutting-edge web technologies, featuring smooth animations powered by GSAP and Framer Motion, and particle effects for a highly interactive user experience.

## 🚀 Features

- **Interactive Animations**: Advanced, smooth animations using GSAP and Framer Motion.
- **Particle Backgrounds**: Interactive particle effects utilizing `tsparticles`.
- **Custom Cursor**: Unique hovering effect that tracks the mouse cursor across the screen.
- **Floating Keywords**: Custom CSS keyframes and React components for dynamic keyword floating.
- **Responsive Design**: Completely responsive across desktop, tablet, and mobile devices using Tailwind CSS (v4).
- **Serverless Contact Form**: Built-in backend API (`api/contact.js`) using Node.js and Nodemailer to handle email submissions directly from the portfolio.
- **Modern Routing**: Clean navigation implemented with React Router DOM.

## 🛠 Tech Stack

**Frontend:**
- [React (v19)](https://react.dev/) - UI Library
- [Vite](https://vitejs.dev/) - Build Tool & Development Server
- [Tailwind CSS (v4)](https://tailwindcss.com/) - Utility-first CSS framework
- [GSAP](https://gsap.com/) - Professional-grade JavaScript animation
- [Framer Motion](https://www.framer.com/motion/) - React animation library
- [React TSParticles](https://particles.js.org/) - Lightweight particle animations
- [Lucide React](https://lucide.dev/) & [React Icons](https://react-icons.github.io/react-icons/) - SVG Icon libraries

**Backend (API):**
- [Node.js](https://nodejs.org/) - Server environment for API routes
- [Nodemailer](https://nodemailer.com/) - Module for sending emails

## 📂 Project Structure

```text
├── api/
│   └── contact.js          # Serverless function to handle contact form submissions via Nodemailer
├── public/                 # Static assets (favicons, public images)
├── src/
│   ├── assets/             # Project-specific static assets (images, fonts)
│   ├── Cards/
│   │   ├── Cursor.jsx        # Custom cursor component
│   │   └── SocialSidebar.jsx # Sidebar with social media links
│   ├── Components/
│   │   ├── About.jsx         # About Me section
│   │   ├── Contact.jsx       # Contact form section
│   │   ├── Experience.jsx    # Work experience timeline
│   │   ├── Home.jsx          # Hero section
│   │   ├── Navbar.jsx        # Navigation bar
│   │   ├── Particle.jsx      # Background particle effect
│   │   ├── Projects.jsx      # Projects showcase section
│   │   ├── Skills.jsx        # Skills and technologies display
│   │   └── hover-card.tsx    # Interactive hover card UI component
│   ├── App.css             # Main application animations and styles
│   ├── App.jsx             # Root component and router configuration
│   ├── index.css           # Global CSS, Tailwind imports, and base styles
│   └── main.jsx            # React DOM rendering entry point
├── .gitignore              # Git ignored files
├── eslint.config.js        # ESLint configuration
├── index.html              # Main HTML template
├── package-lock.json       # Exact versions of npm dependencies
├── package.json            # Project metadata and dependencies
└── vite.config.js          # Vite configuration
```

## 💻 Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) and `npm` installed on your machine.

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/akash-zeroDev/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

### Build for Production

To build the project for production, run:
```bash
npm run build
```
The optimized production build will be generated in the `dist` folder.

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).
