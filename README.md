# Keva - Software Agency Website

A modern, responsive software agency website built with React, TypeScript, and styled-components. This website showcases digital services including app development, web development, graphic design, logo design, and social media management.

## 🚀 Features

- **Modern Design**: Clean, professional design inspired by leading agency websites
- **Responsive Layout**: Mobile-first design that works perfectly on all devices
- **Dark/Light Theme**: Toggle between dark and light themes with smooth transitions
- **Smooth Animations**: Framer Motion animations for engaging user experience
- **Parallax Effects**: Subtle parallax scrolling effects for visual depth
- **TypeScript**: Full TypeScript support for better development experience
- **Styled Components**: CSS-in-JS styling with theme support

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Styled Components
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Build Tool**: Create React App
- **Package Manager**: npm

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: 1024px+

## 🎨 Design Features

### Color Scheme
- **Primary**: Indigo (#6366f1)
- **Secondary**: Purple (#8b5cf6)
- **Accent**: Cyan (#06b6d4)
- **Success**: Green (#10b981)
- **Warning**: Amber (#f59e0b)
- **Error**: Red (#ef4444)

### Typography
- **Font Family**: Inter (with system font fallbacks)
- **Responsive Sizing**: Using clamp() for fluid typography
- **Hierarchy**: Clear heading levels with consistent spacing

### Components
1. **Header**: Fixed navigation with theme toggle
2. **Hero**: Video background with call-to-action buttons
3. **Services**: Grid layout showcasing all services
4. **About**: Company information with animated stats
5. **Portfolio**: Filterable project showcase
6. **Contact**: Contact form with validation
7. **Footer**: Comprehensive site information

## 🚀 Getting Started

### Prerequisites
- Node.js (version 16 or higher)
- npm (comes with Node.js)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd keva-website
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
   Navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── Header/         # Navigation header
│   ├── Hero/           # Hero section
│   ├── Services/       # Services showcase
│   ├── About/          # About section
│   ├── Portfolio/      # Portfolio showcase
│   ├── Contact/        # Contact form
│   └── Footer/         # Site footer
├── hooks/              # Custom React hooks
│   └── useTheme.ts     # Theme management
├── styles/             # Global styles and themes
│   ├── GlobalStyles.ts # Global CSS reset
│   └── theme.ts        # Theme definitions
├── App.tsx             # Main app component
└── index.tsx           # Entry point
```

## 🎯 Learning Guide

### 1. Understanding the Architecture
This project follows a component-based architecture where each section is a separate React component. This makes the code:
- **Maintainable**: Easy to update individual sections
- **Reusable**: Components can be used in other parts of the app
- **Testable**: Each component can be tested independently

### 2. Styling with Styled Components
Styled Components allows you to write CSS directly in your JavaScript files:
```typescript
const Button = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  padding: 1rem 2rem;
  border-radius: 25px;
`;
```

### 3. Theme System
The theme system provides consistent colors and styling across the entire application:
```typescript
const lightTheme = {
  colors: {
    primary: '#6366f1',
    background: '#ffffff',
    text: '#1e293b'
  }
};
```

### 4. Responsive Design
The website uses CSS Grid and Flexbox for responsive layouts:
```typescript
const ServicesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2.5rem;
`;
```

### 5. Animations with Framer Motion
Framer Motion provides smooth animations and transitions:
```typescript
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
  Content here
</motion.div>
```

## 🔧 Customization

### Changing Colors
Update the theme files in `src/styles/theme.ts`:
```typescript
export const lightTheme = {
  colors: {
    primary: '#your-color-here',
    // ... other colors
  }
};
```

### Adding New Services
Edit the services array in `src/components/Services/Services.tsx`:
```typescript
const services = [
  {
    id: 7,
    icon: <YourIcon />,
    title: 'New Service',
    description: 'Description here',
    features: ['Feature 1', 'Feature 2']
  }
];
```

### Modifying Animations
Adjust animation parameters in any component:
```typescript
transition={{ duration: 1.2, delay: 0.5 }}
```

## 📱 Mobile Optimization

The website includes several mobile-first features:
- Touch-friendly buttons and interactions
- Optimized typography for small screens
- Responsive grid layouts
- Mobile navigation menu

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📈 Performance Features

- Lazy loading of components
- Optimized images and assets
- Efficient CSS-in-JS implementation
- Smooth scrolling and animations

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure all dependencies are installed
3. Verify Node.js version compatibility
4. Check the browser console for any JavaScript errors

## 🎓 Learning Resources

- [React Documentation](https://reactjs.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/)
- [Styled Components Documentation](https://styled-components.com/)
- [Framer Motion Documentation](https://www.framer.com/motion/)

---

**Built with ❤️ by the Keva team**
