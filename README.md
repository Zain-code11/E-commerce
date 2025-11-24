# Professional E-commerce React Application

A modern, responsive e-commerce website built with React, featuring multiple product categories and smooth navigation.

## 🚀 Features

- **Multi-page Navigation**: React Router for seamless page transitions
- **Product Categories**: 
  - Home (Main landing page)
  - Top Rated Products
  - Kids Wear Collection
  - Men's Wear Collection
  - Electronics & Gadgets
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Dark Mode Support**: Toggle between light and dark themes
- **Smooth Animations**: AOS (Animate On Scroll) library integration
- **Professional UI**: Modern design with gradient buttons and cards
- **Interactive Elements**: Hover effects, loading states, and smooth transitions

## 🛠️ Technologies Used

- **React 19.1.1** - Frontend framework
- **React Router DOM** - Client-side routing
- **Tailwind CSS 4.1.13** - Utility-first CSS framework
- **AOS** - Animate On Scroll library
- **React Icons** - Icon library
- **Vite** - Build tool and development server

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout/
│   │   └── Layout.jsx          # Shared layout component
│   ├── Loading/
│   │   └── Loading.jsx         # Loading component
│   ├── Navbar/
│   │   ├── Navbar.jsx          # Navigation component
│   │   └── DarkMode.jsx        # Dark mode toggle
│   ├── Hero/
│   │   └── Hero.jsx            # Hero section
│   ├── Products/
│   │   └── Products.jsx        # Products display
│   ├── TopProducts/
│   │   └── TopProducts.jsx     # Top products section
│   ├── Banner/
│   │   └── Banner.jsx          # Promotional banner
│   ├── Subscribe/
│   │   └── Subscribe.jsx       # Newsletter subscription
│   ├── Testimonials/
│   │   └── Testimonial.jsx     # Customer testimonials
│   └── Footer/
│       └── Footer.jsx          # Footer component
├── pages/
│   ├── Home.jsx                # Home page
│   ├── TopRated.jsx            # Top rated products page
│   ├── KidsWear.jsx            # Kids wear collection page
│   ├── MensWear.jsx            # Men's wear collection page
│   ├── Electronics.jsx         # Electronics page
│   └── NotFound.jsx            # 404 error page
├── assets/                     # Images and static assets
├── App.jsx                     # Main app component with routing
└── main.jsx                    # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd Ecommerce\ project
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

## 🎨 Design Features

- **Professional Color Scheme**: Blue gradient primary colors (#4263eb to #63e6be)
- **Card-based Layout**: Clean product cards with hover effects
- **Category Filtering**: Interactive filter buttons for product categories
- **Responsive Grid**: Adaptive grid layout for different screen sizes
- **Smooth Transitions**: CSS transitions for enhanced user experience

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Mobile devices (320px and up)
- Tablets (768px and up)
- Desktop computers (1024px and up)
- Large screens (1280px and up)

## 🌙 Dark Mode

The application includes a built-in dark mode toggle that:
- Persists user preference
- Applies to all components and pages
- Uses smooth transitions between themes

## 🔧 Customization

### Adding New Pages

1. Create a new component in the `src/pages/` directory
2. Add the route to `App.jsx`
3. Update the navigation menu in `Navbar.jsx`

### Styling

The application uses Tailwind CSS for styling. You can:
- Modify colors in the Tailwind configuration
- Add custom CSS classes
- Update component styles directly

## 📄 License

This project is created for educational and portfolio purposes.

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

---

**Note**: This is a frontend-only application. For a complete e-commerce solution, you would need to integrate with a backend API for product data, user authentication, and payment processing.