# Sameer Momin - Professional Portfolio Website (React Version)

A modern, responsive, and interactive portfolio website built with **React.js**, featuring advanced glassmorphism UI design, smooth animations, and professional components.

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Create React App with Vite (Recommended - Faster)
npm create vite@latest portfolio-react -- --template react
cd portfolio-react

# Or using Create React App (Traditional)
npx create-react-app portfolio-react
cd portfolio-react
```

### Install Dependencies

```bash
npm install
# or
yarn install
```

### Additional Dependencies

```bash
# GSAP for animations
npm install gsap

# React Router for navigation
npm install react-router-dom

# Framer Motion for animations (Optional)
npm install framer-motion

# Axios for API calls (Optional)
npm install axios

# React Icons
npm install react-icons
```

### Development Server

```bash
npm run dev
# or for Create React App
npm start
```

---

## 📁 React Project Structure

```
react-portfolio/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Experience.jsx
│   │   ├── Certificates.jsx
│   │   ├── Achievements.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── BackToTop.jsx
│   ├── styles/
│   │   ├── index.css
│   │   ├── globals.css
│   │   └── components.css
│   ├── hooks/
│   │   ├── useScrollProgress.js
│   │   ├── useTheme.js
│   │   └── useAnimation.js
│   ├── utils/
│   │   ├── scrollAnimations.js
│   │   ├── validation.js
│   │   └── constants.js
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── public/
│   ├── favicon.ico
│   └── index.html
├── package.json
├── vite.config.js (if using Vite)
├── netlify.toml
├── vercel.json
└── README.md
```

---

## 🚀 Building & Deployment

### Build for Production

```bash
npm run build
# or
yarn build
```

### Deploy

**Netlify:**
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

**Vercel:**
```bash
npm install -g vercel
vercel --prod
```

---

## 📚 React Components Overview

Each component is independently styled and can be customized. All use Tailwind CSS or CSS modules for styling.

### Component Features

- **Navbar**: Sticky navigation with theme toggle
- **Hero**: Animated hero section with CTA buttons
- **About**: Education and career information
- **Skills**: Animated skill bars and categories
- **Projects**: Interactive project cards
- **Experience**: Timeline component
- **Certificates**: Grid layout with animations
- **Achievements**: Card-based achievements
- **Contact**: Form with validation
- **Footer**: Social links and back to top

---

## 🎨 Customization

### Update Personal Data

Create `src/data/portfolio.js`:

```javascript
export const portfolioData = {
  name: "Sameer Momin",
  title: "Full Stack Web Developer",
  email: "sameermomin8004@gmail.com",
  phone: "+91 7019964008",
  social: {
    github: "https://github.com/sameer-momin",
    linkedin: "https://linkedin.com/in/sameer-momin",
  },
  // ... more data
};
```

### Customize Styling

Edit `src/styles/index.css` or use Tailwind CSS classes directly in components.

---

## 🔑 Key React Patterns

### Custom Hooks

```javascript
// useScrollProgress.js
export const useScrollProgress = () => {
  // Implementation
};
```

### Context API for Theme

```javascript
import { createContext, useState } from 'react';
export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true);
  // ...
}
```

---

## 🚀 Performance Optimization

- **Code Splitting**: Use React.lazy()
- **Image Optimization**: Use Next.js Image component
- **Bundle Analysis**: `npm run build -- --analyze`
- **Memoization**: React.memo() for components

---

## 📱 Responsive Design

All components are fully responsive using CSS Grid and Flexbox. Test with:

```bash
npm run dev -- --host
# Then open on mobile devices
```

---

## 🧪 Testing (Optional)

```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest

npm test
```

---

## 📦 Deployment Platforms

### Netlify
```bash
# Connect GitHub → Auto-deploys on push
```

### Vercel
```bash
# Connect GitHub → Auto-deploys on push
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
npm run build
npm run deploy
```

---

## 🔗 Useful Resources

- [React Documentation](https://react.dev)
- [GSAP Docs](https://gsap.com/)
- [React Router](https://reactrouter.com/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Vite Guide](https://vitejs.dev/)

---

## 📄 No Backend Required

This is a fully static portfolio. For form submissions, integrate:
- **Formspree**: https://formspree.io
- **Netlify Forms**: Built-in
- **Web3Forms**: https://web3forms.com

---

## 🤝 Contributing

Feel free to fork and customize this portfolio for your own use!

---

**Made with ❤️ by Sameer Momin**
