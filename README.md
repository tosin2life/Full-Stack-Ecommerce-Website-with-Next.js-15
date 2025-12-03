# ShopCart - Modern E-commerce Platform

A full-stack e-commerce application built with Next.js 15, featuring a headless CMS, modern UI components, and comprehensive shopping functionality.

## 🚀 Live Demo

[View Live Application](https://your-app.vercel.app)

## 🛠️ Technology Stack

### Frontend

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Framer Motion** - Animation library
- **Lucide React** - Icon library

### Backend & CMS

- **Sanity CMS** - Headless content management system
- **GROQ** - Query language for content
- **Sanity Studio** - Content management interface

### Authentication & Payments

- **Clerk** - User authentication and management
- **Stripe** - Payment processing (integrated)

### Deployment

- **Vercel** - Hosting and deployment platform
- **Sanity CDN** - Content delivery network

## ✨ Key Features

### 🛍️ E-commerce Functionality

- **Product Catalog** - Browse products with advanced filtering
- **Product Search** - Real-time search with category and brand filters
- **Product Details** - Detailed product pages with image galleries
- **Shopping Cart** - Add/remove items with quantity management
- **Order Management** - Complete order processing workflow
- **Hot Deals** - Special promotional product sections

### 🎨 User Experience

- **Responsive Design** - Mobile-first, fully responsive layout
- **Modern UI/UX** - Clean, intuitive interface design
- **Smooth Animations** - Framer Motion powered transitions
- **Loading States** - Optimistic UI with loading indicators
- **Error Handling** - Graceful error states and fallbacks

### 📱 Content Management

- **Sanity Studio** - Admin panel for content management
- **Product Management** - Add/edit products, categories, brands
- **Blog System** - Content management for blog posts
- **Media Management** - Image and asset optimization
- **Real-time Updates** - Live content synchronization

### 🔧 Technical Features

- **Server-Side Rendering** - SEO optimized pages
- **Static Site Generation** - Fast loading static pages
- **API Routes** - RESTful API endpoints
- **Type Safety** - Full TypeScript implementation
- **Component Architecture** - Reusable, modular components

## 🏗️ Project Structure

```
shopcart/
├── app/                    # Next.js App Router
│   ├── (client)/          # Client-side pages
│   │   ├── blog/          # Blog pages
│   │   ├── category/      # Category pages
│   │   ├── product/       # Product pages
│   │   ├── shop/          # Shop page
│   │   └── deal/          # Deals page
│   └── studio/            # Sanity Studio
├── components/            # Reusable UI components
├── sanity/               # Sanity CMS configuration
│   ├── lib/              # Sanity client and utilities
│   ├── queries/          # GROQ queries
│   └── schemaTypes/      # Content schemas
└── lib/                  # Utility functions
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Sanity account

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/yourusername/shopcart.git
   cd shopcart
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file:

   ```env
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2025-10-06
   ```

4. **Run development server**

   ```bash
   npm run dev
   ```

5. **Access Sanity Studio**
   Visit `http://localhost:3000/studio` to manage content

## 📊 Performance Features

- **Image Optimization** - Next.js Image component with Sanity CDN
- **Code Splitting** - Automatic code splitting for optimal loading
- **Caching** - Intelligent caching strategies
- **SEO Optimization** - Meta tags, structured data, sitemaps

## 🔒 Security Features

- **Authentication** - Secure user authentication with Clerk
- **Data Validation** - Input validation and sanitization
- **CORS Configuration** - Proper cross-origin resource sharing
- **Environment Variables** - Secure configuration management

## 📈 Scalability

- **Headless Architecture** - Decoupled frontend and backend
- **CDN Integration** - Global content delivery
- **Database Optimization** - Efficient GROQ queries
- **Component Reusability** - Modular, maintainable code

## 🎯 Business Features

- **Multi-category Support** - Organize products by categories
- **Brand Management** - Brand-specific product filtering
- **Inventory Management** - Stock tracking and management
- **Promotional System** - Deal and discount management
- **Content Marketing** - Integrated blog system

## 🛠️ Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typegen` - Generate Sanity types

### Code Quality

- **ESLint** - Code linting and formatting
- **TypeScript** - Static type checking
- **Component Testing** - Unit and integration tests
- **Performance Monitoring** - Core Web Vitals tracking

## 📱 Mobile Experience

- **Progressive Web App** - PWA capabilities
- **Touch Optimized** - Mobile-first interactions
- **Offline Support** - Service worker implementation
- **Fast Loading** - Optimized for mobile networks

## 🌟 Future Enhancements

- **Multi-language Support** - Internationalization
- **Advanced Analytics** - User behavior tracking
- **Recommendation Engine** - AI-powered product suggestions
- **Social Integration** - Social media features
- **Advanced Search** - Elasticsearch integration

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

For questions or support, please contact [your-email@example.com]

---

**Built with ❤️ using Next.js, Sanity CMS, and modern web technologies**
