# Portfolio Website

A modern, responsive portfolio website built with HTML5, CSS3, and vanilla JavaScript. Features a clean design, dark/light theme toggle, smooth animations, and interactive elements.

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Dark/Light Theme**: Toggle between dark and light themes with smooth transitions
- **Smooth Animations**: CSS animations and scroll-triggered effects
- **Interactive Elements**: Hover effects, modal dialogs, and smooth scrolling
- **Modern UI**: Clean, professional design with gradient accents
- **Performance Optimized**: Fast loading with optimized assets
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Cross-browser Compatible**: Works on all modern browsers

## 🚀 Sections

1. **Hero Section**: Eye-catching introduction with animated elements
2. **About**: Personal information with statistics and profile
3. **Skills**: Technology stack organized by categories
4. **Projects**: Showcase of featured projects with detailed modals
5. **Contact**: Functional contact form with validation

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with custom properties, Grid, and Flexbox
- **JavaScript (ES6+)**: Interactive functionality and animations
- **Font Awesome**: Icons for enhanced visual appeal
- **Google Fonts**: Inter font family for typography

## 📁 Project Structure

```
portfolio-website/
├── index.html          # Main HTML file
├── styles.css          # CSS styles and animations
├── script.js           # JavaScript functionality
└── README.md           # Project documentation
```

## 🎨 Customization

### Personal Information
Update the following sections in `index.html`:
- Hero section: Name, title, and description
- About section: Personal story and statistics
- Skills section: Your technology stack
- Projects section: Your featured projects
- Contact section: Your contact information

### Styling
Customize colors and themes in `styles.css`:
```css
:root {
    --primary-color: #2563eb;    /* Main brand color */
    --accent-color: #f59e0b;     /* Accent color */
    /* ... other CSS variables */
}
```

### Projects
Add your projects in the `script.js` file within the `ProjectModalManager` class:
```javascript
getProjectData() {
    return {
        1: {
            title: 'Your Project Title',
            description: 'Project description...',
            technologies: ['Tech1', 'Tech2'],
            // ... other project details
        }
    };
}
```

## 🚀 Getting Started

1. **Clone or Download**: Get the project files
2. **Customize Content**: Update personal information, projects, and styling
3. **Test Locally**: Open `index.html` in a web browser
4. **Deploy**: Upload to your hosting provider

### Local Development
Simply open `index.html` in your browser. No build process required!

### Deployment Options
- **GitHub Pages**: Push to a GitHub repository and enable Pages
- **Netlify**: Drag and drop the folder to Netlify
- **Vercel**: Connect your GitHub repository to Vercel
- **Traditional Hosting**: Upload files via FTP to your web host

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎯 Performance Features

- **Optimized Loading**: Efficient CSS and JavaScript loading
- **Smooth Animations**: Hardware-accelerated animations
- **Responsive Images**: Optimized for different screen sizes
- **Minimal Dependencies**: Only essential external resources
- **Lazy Loading**: Intersection Observer for scroll animations

## ♿ Accessibility Features

- **Semantic HTML**: Proper heading hierarchy and landmarks
- **ARIA Labels**: Screen reader friendly
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: WCAG AA compliant color ratios
- **Reduced Motion**: Respects user's motion preferences

## 🔧 Advanced Features

### Theme System
- Automatic theme persistence using localStorage
- Smooth transitions between themes
- System preference detection

### Contact Form
- Client-side validation
- Animated form interactions
- Success/error notifications
- Accessible form labels

### Project Modals
- Detailed project information
- Technology tags
- External links to GitHub and live demos
- Keyboard and click-outside closing

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio. If you make improvements that could benefit others, pull requests are welcome!

## 📞 Support

If you have questions or need help customizing the portfolio, feel free to reach out or create an issue in the repository.

---

**Happy coding!** 🚀