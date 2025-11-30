# NZ Tech Flow - Landing Page

A modern, fully responsive landing page for NZ Tech Flow built with React and Tailwind CSS. Clean design, smooth animations, and a focus on user experience.

## 🎨 Features

- **Fully Responsive Design** - Works perfectly on all devices (mobile, tablet, desktop)
- **Modern UI/UX** - Beautiful dark purple theme with smooth animations
- **Sticky Header** - Navigation bar that stays at the top while scrolling
- **Hero Section** - Eye-catching hero section with call-to-action buttons
- **Services Section** - Showcase of company services with hover animations
- **About Us Section** - Company information and mission
- **Contact Form** - Functional contact form with validation (frontend only)
- **Smooth Scrolling** - Smooth navigation between sections
- **Performance Optimized** - Fast loading and optimized code

## 🚀 Technology Stack

- **React.js** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **HTML5** - Semantic markup
- **CSS3** - Custom animations and styles
- **JavaScript (ES6+)** - Modern JavaScript features

## 📁 Project Structure

```
nz-tech-flow-landing/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.js   # Header component with navigation
│   │   │   └── Header.css  # Header styles
│   │   ├── Hero/
│   │   │   ├── Hero.js     # Hero section component
│   │   │   └── Hero.css    # Hero section styles
│   │   ├── Services/
│   │   │   ├── Services.js # Services section component
│   │   │   └── Services.css# Services section styles
│   │   ├── About/
│   │   │   ├── About.js    # About Us section component
│   │   │   └── About.css   # About section styles
│   │   ├── Contact/
│   │   │   ├── Contact.js  # Contact form component
│   │   │   └── Contact.css # Contact form styles
│   │   └── Footer/
│   │       ├── Footer.js   # Footer component
│   │       └── Footer.css  # Footer styles
│   ├── App.js              # Main App component
│   ├── index.js            # React entry point
│   └── index.css           # Global styles and Tailwind imports
├── package.json             # Project dependencies
├── tailwind.config.js       # Tailwind CSS configuration
├── postcss.config.js        # PostCSS configuration
└── README.md                # Project documentation
```

## 🛠️ Installation

### Prerequisites

Make sure you have Node.js (v14 or higher) and npm installed on your system.

### Steps

1. **Clone or download the project**

   ```bash
   cd "D:\Fictional Service"
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   - The app will automatically open at `http://localhost:3000`
   - If it doesn't open automatically, navigate to the URL manually

## 📦 Build for Production

To create an optimized production build:

```bash
npm run build
```

The build folder will contain the optimized files ready for deployment.

## 🎨 Color Scheme

The project uses a dark purple theme:

- **Primary Dark Purple**: `#2e1065` (dark-purple-950)
- **Medium Purple**: `#581c87` (dark-purple-800)
- **Light Purple**: `#9333ea` (dark-purple-600)
- **Accent Purple**: `#d8b4fe` (dark-purple-200)
- **White**: `#ffffff` (for text and backgrounds)

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## ✨ Key Features Implementation

### Header

- Sticky navigation bar
- Responsive hamburger menu for mobile
- Smooth scroll to sections
- Logo and navigation links

### Hero Section

- Animated gradient background
- Call-to-action buttons
- Responsive typography
- Scroll indicator

### Services Section

- Grid layout (1 column mobile, 2 tablet, 4 desktop)
- Hover animations
- Icon-based service cards
- Smooth transitions

### About Section

- Two-column layout
- Company information
- Key features grid
- Statistics display

### Contact Form

- Form validation
- Name, Email, Message fields
- Success message display
- Contact information cards

### Footer

- Dark purple theme
- Social media links
- Quick navigation
- Company information

## 📝 Code Quality

- Clean and organized folder structure
- Well-commented code
- Semantic HTML
- Accessible components
- Performance optimized
- Mobile-first responsive design

## 🔧 Customization

### Changing Colors

Edit `tailwind.config.js` to modify the color scheme:

```javascript
colors: {
  'dark-purple': {
    // Modify these values
  }
}
```

### Adding New Sections

1. Create a new component in `src/components/`
2. Import and add it to `src/App.js`
3. Add navigation link in `Header.js`

## 📄 License

This project is created for a frontend development task submission.

## 👨‍💻 Developer Notes

- All components are functional and use React hooks
- No backend integration required (contact form shows success message)
- All animations are CSS-based for performance
- Code follows React best practices
- Responsive design tested on multiple screen sizes

---

**Built with ❤️ using React and Tailwind CSS**
