# Portfolio Website

A modern, responsive portfolio website built with HTML, CSS, and JavaScript. Features smooth animations, mobile-friendly design, and an elegant user interface.

## 🌟 Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Scroll-based animations and smooth transitions
- **Modern UI/UX**: Clean, professional design with gradient accents
- **Interactive Navigation**: Mobile hamburger menu and active link highlighting
- **Contact Form**: Functional contact form with validation
- **Project Showcase**: Gallery to display your work
- **Skills Section**: Highlight your technical expertise
- **About Section**: Share your story and achievements

## 📋 Sections

1. **Hero**: Eye-catching introduction with call-to-action buttons
2. **About**: Personal introduction with statistics
3. **Skills**: Technical skills organized in cards
4. **Projects**: Portfolio of your work with project cards
5. **Contact**: Contact information and form
6. **Footer**: Copyright and social links

## 🚀 Getting Started

### Prerequisites

No special tools required! This is a static website that runs in any modern web browser.

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! The website should now be running

### Running Locally

Simply double-click on `index.html` or open it with your preferred web browser:

```bash
# If you have Python installed, you can run a local server:
python -m http.server 8000

# Or with Python 3:
python3 -m http.server 8000

# Then visit: http://localhost:8000
```

Alternatively, if you have Node.js installed:

```bash
# Install a simple HTTP server globally
npm install -g http-server

# Run the server
http-server

# Visit the localhost address shown in the terminal
```

## 🎨 Customization

### Personal Information

Edit `index.html` to update:
- Your name in the hero section
- About section content
- Skills and expertise
- Project details and links
- Contact information
- Social media links

### Colors and Styling

Customize the color scheme in `styles.css`:

```css
:root {
    --primary-color: #6366f1;      /* Main brand color */
    --secondary-color: #8b5cf6;    /* Secondary accent */
    --accent-color: #ec4899;       /* Accent color */
    --dark-bg: #0f172a;            /* Dark backgrounds */
    --light-bg: #f8fafc;           /* Light backgrounds */
}
```

### Adding Your Projects

In `index.html`, find the projects section and add your own:

```html
<div class="project-card">
    <div class="project-image">
        <!-- Add your project image or keep placeholder -->
    </div>
    <div class="project-info">
        <h3>Your Project Name</h3>
        <p>Project description goes here</p>
        <div class="project-tags">
            <span class="tag">Technology 1</span>
            <span class="tag">Technology 2</span>
        </div>
    </div>
</div>
```

### Adding Your Photo

Replace the placeholder in the About section:

```html
<!-- Replace this: -->
<div class="image-placeholder">
    <i class="fas fa-user"></i>
</div>

<!-- With this: -->
<img src="path/to/your/photo.jpg" alt="Your Name" style="width: 250px; height: 250px; border-radius: 50%; object-fit: cover;">
```

## 📱 Browser Support

This website works on all modern browsers:
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Opera

## 📦 File Structure

```
portfolio-website/
├── index.html          # Main HTML file
├── styles.css          # All styling and animations
├── script.js           # Interactive functionality
└── README.md           # Documentation (this file)
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript**: Vanilla JS for interactions
- **Font Awesome**: Icons (loaded via CDN)

## 🎯 Future Enhancements

Consider adding:
- [ ] Blog section
- [ ] Dark mode toggle
- [ ] More project filters
- [ ] Testimonials section
- [ ] Backend integration for contact form
- [ ] Analytics tracking
- [ ] SEO optimization
- [ ] Progressive Web App (PWA) features

## 📧 Contact Form Integration

The contact form currently displays a success message without sending emails. To make it functional:

### Option 1: Using EmailJS (Free)

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Add this to your HTML before `</body>`:
```html
<script src="https://cdn.jsdelivr.net/npm/@emailjs/browser@3/dist/email.min.js"></script>
```
3. Update `script.js` with your EmailJS credentials

### Option 2: Using Formspree (Free)

1. Sign up at [Formspree](https://formspree.io/)
2. Update the form action in `index.html`:
```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

### Option 3: Backend Server

Create your own backend API to handle form submissions with Node.js, Python, PHP, etc.

## 🚀 Deployment

### GitHub Pages (Free)

1. Create a GitHub repository
2. Push your code
3. Go to Settings → Pages
4. Select your branch and save
5. Your site will be live at `https://yourusername.github.io/repository-name`

### Netlify (Free)

1. Sign up at [Netlify](https://www.netlify.com/)
2. Drag and drop your folder
3. Your site is live instantly!

### Vercel (Free)

1. Sign up at [Vercel](https://vercel.com/)
2. Import your repository
3. Deploy with one click

## 📄 License

This project is free to use for personal and commercial purposes. Feel free to customize it for your needs!

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio. If you create something cool, share it!

## 💡 Tips

- Keep your content concise and impactful
- Use high-quality images for projects
- Update your skills regularly
- Ensure all links work properly
- Test on multiple devices
- Optimize images for faster loading
- Keep the design consistent

## 📞 Support

If you have questions or need help customizing the template, feel free to reach out!

---

**Built with ❤️ and passion**

Happy coding! 🚀
