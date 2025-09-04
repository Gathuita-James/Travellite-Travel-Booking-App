# Travellite - Smart Travel Booking

A modern, responsive travel booking application built with React, Vite, and Tailwind CSS. Travellite provides a seamless user experience for searching, comparing, and booking bus travel with a focus on beautiful UI design and smooth interactions.

## 🚀 Features

- **Smart Search**: Advanced search form with validation and location swapping
- **Dynamic Results**: Real-time filtering and sorting of travel options
- **Detailed Views**: Comprehensive trip information with amenities and policies
- **Shopping Cart**: Persistent cart management with item modifications
- **Secure Checkout**: Validated contact forms and booking confirmation
- **Responsive Design**: Mobile-first approach with optimized layouts for all devices
- **Modern UI**: Clean design with subtle animations and micro-interactions

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Data**: JSON files with simulated API calls

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx      # Navigation header with cart indicator
│   ├── Footer.tsx      # Site footer with links and contact info
│   ├── Layout.tsx      # Main layout wrapper
│   ├── SearchForm.tsx  # Travel search form with validation
│   ├── LoadingSkeleton.tsx # Loading state components
│   └── ErrorBoundary.tsx   # Error handling component
├── hooks/               # Custom React hooks
│   ├── useSchedules.ts # Fetch and filter schedules
│   └── useFares.ts     # Fetch fare information
├── pages/               # Route components
│   ├── HomePage.tsx    # Landing page with hero and features
│   ├── ResultsPage.tsx # Search results with filters
│   ├── DetailsPage.tsx # Trip details and seat selection
│   ├── CartPage.tsx    # Shopping cart management
│   ├── CheckoutPage.tsx # Booking form and confirmation
│   ├── SuccessPage.tsx # Booking success confirmation
│   ├── AboutPage.tsx   # Company information
│   ├── HelpPage.tsx    # FAQ and support
│   ├── TermsPage.tsx   # Terms of service
│   ├── PrivacyPage.tsx # Privacy policy
│   └── NotFoundPage.tsx # 404 error page
├── services/            # API and data services
│   └── api.ts          # Data fetching functions
├── store/               # State management
│   └── CartContext.tsx # Cart state with Context API
├── types/               # TypeScript type definitions
│   └── index.ts        # All interface definitions
├── utils/               # Utility functions
│   ├── validators.ts   # Form validation functions
│   └── formatters.ts   # Data formatting utilities
└── styles/              # Global styles
    └── index.css       # Tailwind imports and custom styles

data/                    # Mock data for development
├── routes.json         # Available travel routes
├── schedules.json      # Bus schedules and timing
├── operators.json      # Bus company information
└── fares.json         # Pricing and policies
```

## 🎨 Design System

### Colors
- **Primary**: Sky blue (#0EA5E9) - Navigation, CTAs, brand elements
- **Secondary**: Emerald (#10B981) - Success states, confirmations
- **Accent**: Amber (#F59E0B) - Highlights, warnings, special offers
- **Neutral**: Slate grays for text and backgrounds

### Typography
- **Font Family**: Inter (Google Fonts)
- **Weights**: 300 (light), 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- **Scale**: Tailwind's default type scale

### Spacing
- **System**: 8px base unit (Tailwind's spacing scale)
- **Components**: Consistent padding and margins throughout

## 🚦 Getting Started

### Prerequisites
- Node.js (v18 or higher)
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

3. Build for production:
```bash
npm run build
```

## 🧪 Testing Strategy

Current testing setup includes ESLint for code quality. The application is designed for easy testing integration:

- **Unit Tests**: Components can be tested with React Testing Library
- **Integration Tests**: User flows can be tested with Cypress
- **E2E Tests**: Full booking flow testing capabilities

See `TESTING-PLAN.md` for detailed testing roadmap.

## 🌐 Deployment

The application is ready for deployment to any static hosting service:

- **Netlify**: Connect repository for automatic deployments
- **Vercel**: Zero-configuration deployment
- **AWS S3 + CloudFront**: For enterprise deployment

## 🤝 Contributing

Please read `CONTRIBUTING.md` for guidelines on contributing to this project.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email support@travellite.com or visit our help page at `/help`.
