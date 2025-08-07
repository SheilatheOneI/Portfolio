# 🚀 Modern Interactive Portfolio Website

A sleek, modern personal portfolio website built with React, TypeScript, Framer Motion, React Three Fiber, and TailwindCSS. Features real 3D interactive elements, smooth animations, and a responsive design optimized for both desktop and mobile devices.

## ✨ Features

### 🎨 Design & Styling

- **Dark mode first** design with purple/blue accent colors
- **Minimalist** and modern aesthetic
- **Responsive design** for mobile and desktop
- **Custom scrollbar** and selection styles
- **Gradient backgrounds** and subtle glowing effects

### 📱 Sections

- **Hero Section**: Full-screen intro with interactive 3D sphere and particle effects
- **About Me**: Profile section with floating skill tags and smooth animations
- **Projects**: Filterable grid with detailed modals and hover effects
- **Skills**: Categorized technology showcase with 3D floating cube background
- **Contact**: Modern form with animations, social links, and availability status

### 🎭 Animations & Interactions

- **Real 3D Elements** using React Three Fiber and @react-three/drei
- **Interactive 3D Sphere** that responds to mouse movement
- **Floating 3D Cube** with smooth rotations and lighting
- **Particle Background** with stars and animated points
- **Framer Motion** for smooth page transitions and micro-interactions
- **Scroll-triggered animations** using intersection observer
- **Mobile-optimized** touch interactions and responsive design

## 🛠 Technologies Used

- **React 18** with TypeScript
- **React Three Fiber** for 3D graphics
- **@react-three/drei** for 3D helpers and components
- **Three.js** for 3D rendering engine
- **Framer Motion** for animations and transitions
- **TailwindCSS** for styling and responsive design
- **React Icons** for iconography
- **Vite** for fast development and building

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## 🎯 Customization

### Quick Start Customization

1. **Personal Info**: Update `src/data/personal.ts` with your details
2. **Projects**: Replace sample projects in `src/data/projects.ts` with your work
3. **Skills**: Update `src/data/skills.ts` with your technologies and proficiency levels
4. **CV File**: Place your CV at `/public/assets/Curricalum Vitae.pdf`

### Detailed Customization

See `CUSTOMIZATION_GUIDE.md` for comprehensive instructions on:

- Personalizing all content with your CV information
- Adding project images and screenshots
- Customizing colors and themes
- Optimizing for mobile devices
- Advanced 3D element customization

## 🎨 Color Scheme

The portfolio uses a carefully crafted color palette:

- **Primary**: Purple (#8B5CF6)
- **Secondary**: Blue (#3B82F6)
- **Background**: Dark Gray (#111827)
- **Text**: White (#FFFFFF)

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

---

Built with ❤️ using React, TypeScript, and modern web technologies.
