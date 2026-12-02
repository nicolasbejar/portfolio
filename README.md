# Nicolas Bejar Arambula - Portfolio Website

A modern, responsive portfolio website showcasing professional experience, education, and technical skills for Stanford Masters Application.

## 🌟 Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Interactive Elements**: Smooth scrolling, hover effects, and dynamic animations
- **Performance Optimized**: Fast loading with optimized assets
- **SEO Friendly**: Structured markup and meta tags
- **GitHub Pages Ready**: Configured for easy hosting

## 🚀 Live Demo

Visit the live website: [nicolasbejar.github.io/portafolio](https://nicolasbejar.github.io/portafolio/)

## 📋 Sections

1. **Hero Section**: Introduction with animated background elements
2. **About**: Professional summary with key achievements
3. **Experience**: Detailed work history at Microsoft, McKinsey & Company, and MicroStrategy
4. **Education**: Academic background and certifications
5. **Skills**: Technical skills organized by category
6. **Projects**: Key projects and achievements
7. **Contact**: Contact information and social links

## 🛠️ Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Modern CSS with Custom Properties, Flexbox, Grid
- **Icons**: Inline SVG
- **Fonts**: Google Fonts (Inter, JetBrains Mono)
- **Extras**: Dark/light theme, project filters, live GitHub repo feed
- **Animations**: CSS Animations, Intersection Observer API
- **Responsive**: Mobile-first design approach

## 📦 Getting Started

### Prerequisites

- A modern web browser
- Git (for version control)
- GitHub account (for hosting)

### Local Development

1. **Clone the repository**:
   ```bash
   git clone https://github.com/nicolasbejar/stanford-portfolio.git
   cd stanford-portfolio
   ```

2. **Open locally**:
   - Simply open `index.html` in your browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (if you have live-server installed)
     npx live-server
     ```

3. **View the website**:
   - Open `http://localhost:8000` in your browser

## 🌐 Deployment Options

### GitHub Pages (Recommended)

1. **Create a new repository** on GitHub
2. **Push your code**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Stanford portfolio website"
   git branch -M main
   git remote add origin https://github.com/yourusername/stanford-portfolio.git
   git push -u origin main
   ```

3. **Enable GitHub Pages**:
   - Go to repository Settings
   - Scroll to "Pages" section
   - Source: Deploy from a branch
   - Branch: `main` / `root`
   - Click "Save"

4. **Access your site**:
   - Your site will be available at: `https://yourusername.github.io/stanford-portfolio`

### Alternative Hosting Options

#### Netlify
1. Drag and drop the folder to [Netlify Drop](https://app.netlify.com/drop)
2. Get instant hosting with automatic HTTPS

#### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

#### Other Options
- AWS S3 + CloudFront
- Firebase Hosting
- Surge.sh

## 🎨 Customization

### Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #2563eb;     /* Main brand color */
    --primary-dark: #1e40af;      /* Darker shade */
    --accent-color: #f59e0b;      /* Accent color */
    /* ... other colors */
}
```

### Content
Update the content in `index.html`:
- Personal information
- Work experience
- Education details
- Skills and technologies
- Contact information

### Animations
Modify animations in `script.js` or add new ones in `styles.css`

## 📱 Browser Support

- ✅ Chrome 60+
- ✅ Firefox 60+
- ✅ Safari 12+
- ✅ Edge 79+

## 🔧 File Structure

```
stanford-portfolio/
│
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
├── README.md           # This file
└── assets/            # Images and other assets (add as needed)
    └── images/
```

## ⚡ Performance Tips

- Images are optimized for web
- CSS and JS are minified for production
- Lazy loading implemented for images
- Critical CSS inlined
- Modern browser features used with fallbacks

## 🐛 Known Issues

- None currently reported

## 📈 SEO Features

- Semantic HTML structure
- Meta tags for social sharing
- Structured data markup
- Optimized page titles and descriptions
- Fast loading times

## 🤝 Contributing

This is a personal portfolio, but suggestions and improvements are welcome:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Contact

**Nicolas Bejar Arambula**
- Email: nicolasbejar@gmail.com
- LinkedIn: [nicolas-bejar-2a7140190](https://linkedin.com/in/nicolas-bejar-2a7140190)
- GitHub: [nicolasbejar](https://github.com/nicolasbejar)
- Phone: +1 (425) 652-3056

---

Built with ❤️ for sustainable computing and innovation | © 2024 Nicolas Bejar Arambula