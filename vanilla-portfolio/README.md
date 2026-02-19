# 🚀 Sameer Momin - Professional Portfolio Website

A stunning, modern, and fully responsive portfolio website built with **HTML5, CSS3, and JavaScript**. Features advanced glassmorphism UI design, smooth animations, and interactive elements.

![Version](https://img.shields.io/badge/Version-1.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Status](https://img.shields.io/badge/Status-Production%20Ready-brightgreen)

## ✨ Features

### 🎨 Design & UI
- **Advanced Glassmorphism** - Frosted glass effect with blur and transparency
- **Dark + Neon Theme** - Blue/Purple gradient with glowing effects
- **Fully Responsive** - Mobile, tablet, and desktop optimized
- **Smooth Animations** - GSAP-powered scroll animations
- **Custom Cursor** - Interactive cursor with glow effects
- **Parallax Effects** - Dynamic background parallax on scroll

### 🎯 Interactive Features
- **Sticky Navigation** - Smooth navbar with scroll detection
- **Theme Toggle** - Dark/Light mode switcher with localStorage
- **Scroll Progress** - Visual scroll progress indicator
- **Smooth Scroll** - Elegant anchor link navigation
- **Scroll Reveal** - Elements animate into view
- **Contact Form** - With real-time validation
- **Back to Top** - Smooth scroll to top button

### 📱 Responsive Design
- **Mobile First** - Optimized for all screen sizes
- **Hamburger Menu** - Mobile navigation toggle
- **Flexible Grid** - Adaptive layout system
- **Optimized Typography** - Readable on all devices

### ⚡ Performance
- **Lightweight** - Minimal dependencies
- **SEO Optimized** - Proper meta tags and structure
- **Fast Loading** - Optimized assets and lazy loading
- **Page Loader** - Smooth loading animation

## 📁 Project Structure

```
vanilla-portfolio/
├── index.html          # Main HTML file with all sections
├── css/
│   └── style.css       # Comprehensive styling with animations
├── js/
│   └── script.js       # Interactive JavaScript functionality
├── assets/             # Images, icons, and documents
├── .gitignore          # Git ignore file
├── README.md          # This file
├── package.json        # Project dependencies (optional)
└── netlify.toml        # Netlify deployment config (optional)
```

## 🛠️ Technologies Used

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Advanced styling (Flexbox, Grid, Animations)
- **JavaScript (ES6+)** - Vanilla JavaScript (No frameworks)
- **GSAP 3** - Professional animations
- **ScrollTrigger** - Scroll-based animations

### Libraries & Tools
- **Font Awesome 6** - Icon library
- **Google Fonts** - Poppins & Playfair Display

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor (VS Code recommended)

### Installation

1. **Clone or Download the repository**
```bash
git clone https://github.com/sameer-momin/portfolio.git
cd vanilla-portfolio
```

2. **Open in your browser**
```bash
# Using Python 3
python -m http.server 8000

# Using Python 2
python -m SimpleHTTPServer 8000

# Using Node.js (with http-server)
npx http-server

# Or simply open index.html directly in your browser
```

3. **Open in a simple browser**
```
http://localhost:8000
```

## 📝 Sections

### 1. **Hero Section**
- Name and tagline with gradient text
- Call-to-action buttons
- Social media links
- Floating tech icons animation

### 2. **About Me**
- Career objective and introduction
- Education details with styling
- Stats cards (Projects, Experience, etc.)
- Career focus information

### 3. **Skills Section**
- Programming languages
- Full-stack technologies
- Tools and DevOps
- Soft skills with badges
- Animated progress bars

### 4. **Projects Section**
- Project cards with glassmorphism
- Tech stack tags
- Feature highlights
- Live demo and GitHub links
- Hover animations

### 5. **Experience**
- Internship timeline
- Work description
- Key responsibilities
- Company information

### 6. **Certificates**
- Certificate cards with icons
- Course/certificate details
- Grid layout with animations

### 7. **Achievements**
- Personal achievements
- Awards and recognitions
- Medal and trophy icons
- Animated presentation

### 8. **Contact Section**
- Contact information cards
- Contact form with validation
- Social media links
- Email and phone

### 9. **Footer**
- Copyright information
- Back to top button
- Quick links

## 🎨 Customization

### Update Personal Information

Edit `index.html`:
```html
<!-- Update name -->
<span class="name-gradient">Your Name</span>

<!-- Update tagline -->
<p class="hero-tagline">Your Title | Your Expertise</p>

<!-- Update social links -->
<a href="https://linkedin.com/in/yourprofile" target="_blank">LinkedIn</a>
```

### Update Skills
```html
<!-- Find skill sections and update -->
<div class="skill-item">
    <span class="skill-name">Your Skill</span>
    <div class="skill-bar">
        <div class="skill-progress" style="width: 85%"></div>
    </div>
</div>
```

### Update Projects
```html
<!-- Update project card information -->
<div class="project-card">
    <h3 class="project-title">Your Project</h3>
    <p class="project-description">Description...</p>
    <!-- Update other details -->
</div>
```

### Change Colors
Edit `css/style.css` - Update CSS variables:
```css
:root {
    --color-neon-blue: #00d4ff;
    --color-neon-purple: #b366ff;
    --color-neon-pink: #ff006e;
    /* Update other colors */
}
```

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🌙 Theme Toggle

The website includes a theme toggle with two modes:
- **Dark Mode** (Default) - Blue/Purple neon theme
- **Light Mode** - Clean white theme

Preference is saved in localStorage.

## 📧 Form Validation

The contact form includes validation for:
- Name (minimum 2 characters)
- Email (valid email format)
- Subject (minimum 5 characters)
- Message (minimum 10 characters)

## 🎯 SEO Optimization

- Semantic HTML5 markup
- Meta tags for description, keywords, author
- Open Graph meta tags
- Proper heading hierarchy
- Mobile meta viewport tag
- Fast loading performance

## 🚢 Deployment

### Deploy on Netlify

1. **Connect GitHub Repository**
   - Push code to GitHub
   - Sign in to Netlify
   - Connect GitHub account
   - Select repository
   - Deploy automatically on every push

2. **Manual Deploy**
   - Drag and drop folder to Netlify
   - Or use Netlify CLI

### Deploy on Vercel

1. **GitHub Integration**
   - Push to GitHub
   - Sign in to Vercel
   - Import project
   - Deploy with one click

2. **Using Vercel CLI**
```bash
npm i -g vercel
vercel
```

### Deploy on GitHub Pages

1. **Enable GitHub Pages**
   - Go to Settings → Pages
   - Select main branch
   - Click Save
   - Site URL will appear

2. **Custom Domain**
   - Add CNAME file with your domain
   - Configure DNS settings

## 🔍 Browser Support

- Chrome/Edge (Latest)
- Firefox (Latest)
- Safari (Latest)
- Opera (Latest)

## ⚙️ JavaScript Features

### Custom Cursor
- Follows mouse movement
- Changes color on interactive elements
- Smooth trailing effect

### Scroll Animations
- GSAP ScrollTrigger integration
- Element reveal animations
- Staggered animations for cards

### Form Validation
- Real-time error display
- Email validation
- Character count validation

### Theme Persistence
- localStorage integration
- Theme preference saved
- Auto-apply on page load

## 📊 Performance Tips

1. **Image Optimization**
   - Use WebP format where possible
   - Compress images
   - Use lazy loading

2. **CSS & JavaScript**
   - Minify before deployment
   - Remove unused styles
   - Optimize animations

3. **Caching**
   - Enable browser caching
   - Use CDN for external libraries
   - Set appropriate cache headers

## 🐛 Troubleshooting

**Cursor not showing?**
- Check browser compatibility (Mac trackpad may not trigger hover)
- Verify cursor CSS in style.css

**Animations not playing?**
- Ensure GSAP library is loaded
- Check browser console for errors
- Update GSAP to latest version

**Form not validating?**
- Check console for JavaScript errors
- Verify form element IDs match JavaScript

**Images not loading?**
- Verify correct file paths
- Check file permissions
- Use relative paths

## 📚 Resources

- [GSAP Documentation](https://gsap.com/docs/v3/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [Can I Use](https://caniuse.com/)

## 📄 License

This project is open source and available under the MIT License - feel free to use it for personal and commercial projects.

## 👤 Author

**Sameer Momin**
- Email: sameermomin8004@gmail.com
- Phone: +91 7019964008
- LinkedIn: [linkedin.com/in/sameer-momin](https://linkedin.com/in/sameer-momin)
- GitHub: [github.com/sameer-momin](https://github.com/sameer-momin)

## 🙏 Acknowledgments

- Font Awesome for icons
- Google Fonts for typography
- GSAP for animations
- All contributors and supporters

## 📞 Support

For issues, questions, or suggestions:
1. Open an issue on GitHub
2. Contact via email
3. Check existing documentation

---

**Made with ❤️ by Sameer Momin**

Last Updated: February 2026
