# React Portfolio - Setup Guide

## 🚀 Getting Started with React Version

This guide covers setting up and running the React version of the portfolio.

---

## 📋 Prerequisites

- **Node.js**: v14 or higher
- **npm**: v6 or higher (or yarn)
- **Git**: For version control

### Verify Installation

```bash
node --version
npm --version
git --version
```

---

## 🎯 Two Methods to Set Up

### Method 1: Using Vite (Recommended - Faster)

```bash
# Create Vite React project
npm create vite@latest portfolio-react -- --template react

# Navigate to project
cd portfolio-react

# Install dependencies
npm install

# Install additional packages
npm install gsap react-router-dom react-icons

# Start development server
npm run dev
```

**Advantages:**
- ⚡ Extremely fast
- 📦 Smaller bundle size
- 🔥 Hot Module Replacement (HMR)
- 📝 Modern configuration

### Method 2: Using Create React App

```bash
# Create React App project
npx create-react-app portfolio-react

# Navigate to project
cd portfolio-react

# Install additional packages
npm install gsap react-router-dom react-icons

# Start development server
npm start
```

**Advantages:**
- 📚 Well-documented
- 🛠️ No configuration needed
- 📦 Larger but comprehensive setup

---

## 📦 Required Dependencies

### Production Dependencies

```bash
npm install \
  gsap \
  react-router-dom \
  react-icons \
  axios
```

| Package | Purpose | Size |
|---------|---------|------|
| gsap | Animations library | 100KB |
| react-router-dom | Routing | 280KB |
| react-icons | Icon library | 1.5MB |
| axios | HTTP client | 16KB |

### Optional Dependencies

```bash
# For advanced animations
npm install framer-motion

# For form validation
npm install react-hook-form yup

# For toast notifications
npm install react-toastify

# For testing
npm install --save-dev vitest @testing-library/react
```

---

## 🏗️ Component Structure

### Create Components Directory

```bash
mkdir -p src/components
mkdir -p src/styles
mkdir -p src/hooks
mkdir -p src/utils
mkdir -p src/data
```

### Component Files to Create

```bash
# Main Components
touch src/components/{Navbar,Hero,About,Skills,Projects,Experience,Certificates,Achievements,Contact,Footer,BackToTop}.jsx

# Styles
touch src/styles/{index.css,globals.css,components.css}

# Hooks
touch src/hooks/{useScrollProgress,useTheme,useAnimation}.js

# Utils
touch src/utils/{constants,validation,scrollAnimations}.js

# Data
touch src/data/portfolio.js
```

---

## 💻 Component Examples

### Basic Component Template

```jsx
// src/components/Hero.jsx
import React, { useEffect } from 'react';
import gsap from 'gsap';

export default function Hero() {
  useEffect(() => {
    // Animations on mount
    gsap.from('.hero-title', {
      duration: 0.8,
      y: 30,
      opacity: 0,
      ease: 'power3.out'
    });
  }, []);

  return (
    <section className="hero">
      <h1 className="hero-title">Sameer Momin</h1>
      <p className="hero-tagline">Full Stack Web Developer</p>
    </section>
  );
}
```

### Custom Hook Example

```jsx
// src/hooks/useTheme.js
import { useState, useEffect } from 'react';

export function useTheme() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('theme');
    if (saved) {
      setIsDark(JSON.parse(saved));
      applytheme(JSON.parse(saved));
    }
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    localStorage.setItem('theme', JSON.stringify(!isDark));
    applyTheme(!isDark);
  };

  const applyTheme = (dark) => {
    if (dark) {
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
    }
  };

  return { isDark, toggleTheme };
}
```

---

## 🎨 Styling Approaches

### Option 1: Tailwind CSS (Recommended)

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

```jsx
// src/components/Hero.jsx
export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 to-black">
      <h1 className="text-5xl font-bold text-white">Sameer Momin</h1>
    </section>
  );
}
```

### Option 2: CSS Modules

```jsx
// src/components/Hero.jsx
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <h1 className={styles.title}>Sameer Momin</h1>
    </section>
  );
}
```

### Option 3: CSS-in-JS (Styled Components)

```bash
npm install styled-components
```

```jsx
import styled from 'styled-components';

const HeroSection = styled.section`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f1e 0%, #1a1a2e 100%);
`;

export default function Hero() {
  return (
    <HeroSection>
      <h1>Sameer Momin</h1>
    </HeroSection>
  );
}
```

---

## 🗂️ Directory Setup

```bash
# Create all necessary directories at once
mkdir -p src/{components,styles,hooks,utils,data,pages,context}
```

---

## 📝 Portfolio Data Structure

### Create portfolio.js

```javascript
// src/data/portfolio.js
export const portfolioData = {
  name: "Sameer Momin",
  title: "Full Stack Web Developer",
  tagline: "Full Stack Web Developer | MERN Stack Developer | Problem Solver",
  intro: "Passionate Computer Science student building scalable web applications...",
  
  contact: {
    email: "sameermomin8004@gmail.com",
    phone: "+91 7019964008",
    location: "Bengaluru, India",
  },
  
  social: {
    github: "https://github.com/sameer-momin",
    linkedin: "https://linkedin.com/in/sameer-momin",
    twitter: "",
    instagram: "",
  },
  
  education: [
    {
      degree: "B.E. Computer Science & Engineering",
      institution: "New Horizon College of Engineering",
      year: "2023 - Current",
    },
    // ... more education
  ],
  
  skills: {
    programming: ["C", "C++", "Go"],
    frontend: ["HTML", "CSS", "JavaScript", "React.js"],
    backend: ["Node.js", "Express.js"],
    databases: ["MongoDB", "MySQL", "PostgreSQL"],
    tools: ["GitHub", "VS Code", "DBMS"],
  },
  
  projects: [
    {
      title: "E-Learning Platform",
      description: "...",
      tech: ["Django", "HTML/CSS", "PostgreSQL"],
      github: "#",
      demo: "#",
    },
    // ... more projects
  ],
  
  experience: [
    {
      title: "Full Stack Web Development Intern",
      company: "Prodigy InfoTech",
      duration: "Nov 2025 - Dec 2025",
      description: "...",
      highlights: [
        "Developed authentication systems with JWT tokens",
        // ... more highlights
      ],
    },
  ],
  
  certificates: [
    {
      title: "IBM Skill Build",
      course: "Journey to Cloud",
      icon: "cloud",
    },
    // ... more certificates
  ],
};
```

---

## 🧪 Development Workflow

### Start Development Server

**With Vite:**
```bash
npm run dev
# Runs on http://localhost:5173
```

**With Create React App:**
```bash
npm start
# Runs on http://localhost:3000
```

### Build for Production

**With Vite:**
```bash
npm run build
# Creates dist/ folder
```

**With Create React App:**
```bash
npm run build
# Creates build/ folder
```

### Preview Production Build

**With Vite:**
```bash
npm run preview
```

**With Create React App:**
```bash
npx serve -s build
```

---

## 🔗 Routing Setup

```jsx
// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </Router>
  );
}

export default App;
```

---

## 🎯 Animations with GSAP

```jsx
import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function AnimatedComponent() {
  useEffect(() => {
    gsap.from('.card', {
      scrollTrigger: {
        trigger: '.card',
        start: 'top 80%',
      },
      duration: 0.8,
      y: 30,
      opacity: 0,
    });
  }, []);

  return <div className="card">Content</div>;
}
```

---

## 📱 Responsive Design with Tailwind

```jsx
export default function Component() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {/* Cards */}
    </div>
  );
}
```

---

## 🚀 Deployment

### Deploy to Netlify

```bash
npm install -g netlify-cli

# Build first
npm run build

# Deploy
netlify deploy --prod --dir=dist
```

### Deploy to Vercel

```bash
npm install -g vercel

vercel --prod
```

### Deploy to GitHub Pages

```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

```bash
npm install --save-dev gh-pages
npm run deploy
```

---

## 🐛 Troubleshooting

### Port Already in Use

```bash
# Find process using port 5173
lsof -i :5173

# Kill process
kill -9 <PID>

# Or use a different port
npm run dev -- --port 3333
```

### Module Not Found

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Fails

```bash
# Check for errors
npm run build

# Clear cache and rebuild
npm run build -- --force
```

---

## ✅ Deployment Checklist

- [ ] All components created
- [ ] Data files updated
- [ ] Styling complete
- [ ] Animations working
- [ ] Responsive design verified
- [ ] Form validation implemented
- [ ] Links tested
- [ ] Performance optimized
- [ ] SEO tags added
- [ ] Build successful
- [ ] Deployed to platform
- [ ] Custom domain configured

---

## 📚 Additional Resources

- [React Docs](https://react.dev)
- [Vite Docs](https://vitejs.dev)
- [GSAP Docs](https://gsap.com)
- [React Router Docs](https://reactrouter.com)
- [Tailwind CSS](https://tailwindcss.com)

---

## 🎉 You're Ready!

Your React portfolio is now set up and ready for development!

**Next Steps:**
1. Create all components
2. Add portfolio data
3. Implement styling
4. Test responsiveness
5. Deploy online

---

**Happy Coding! ✨**
