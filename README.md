# Pizza Perfect Order 🍕

A modern and complete React application for ordering pizzas, built with TypeScript, React Router, and Tailwind CSS. The application allows users to explore a pizza menu, add items to their order, apply automatic discounts, and confirm orders.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Installation and Setup](#installation-and-setup)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Data Structure](#data-structure)
- [Discount Rules](#discount-rules)
- [Design Decisions](#design-decisions)
- [Technologies Used](#technologies-used)
- [Testing](#testing)
- [Build and Deploy](#build-and-deploy)

## 🎯 Overview

Pizza Perfect Order is a Single Page Application (SPA) that simulates a pizza ordering system. Users can:

- Explore a pizza catalog with detailed information
- Filter and sort pizzas by different criteria
- Add pizzas to their order with custom quantities
- Apply automatic discounts (10% when ordering 3+ of the same pizza)
- View a detailed order summary with discount calculations
- Confirm orders that are saved to localStorage
- Add new pizzas to the menu through a validated form
- Visualize data through interactive charts

## ✨ Features

- **SPA Navigation**: Routing with React Router DOM
- **Advanced Filtering**: By name, max price, ingredients, and vegetarian option
- **Sorting**: By name (A-Z, Z-A) and price (ascending, descending)
- **Discount System**: Automatic 10% discount when ordering 3 or more of the same pizza
- **State Management**: Context API for centralized state management
- **Form Validation**: Zod + React Hook Form for type-safe validation
- **Visualizations**: Bar charts and pie charts using Recharts
- **Responsive Design**: Mobile-first with Tailwind CSS
- **Complete Testing**: >95% coverage with Vitest and React Testing Library

## 🚀 Installation and Setup

### Prerequisites

- Node.js 18+ and npm (or yarn/pnpm)
- Git (optional, for cloning the repository)

### Installation Steps

1. **Clone the repository** (if applicable):
   ```bash
   git clone <repository-url>
   cd pizza-perfect-order
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   The application will be available at `http://localhost:8080`

### Environment Variables

No environment variables are required for this application. All data is loaded from local JSON files and orders are saved in the browser's localStorage.

### Pizza Images

The application expects pizza images to be placed in the `public/pizzas/` directory. Each pizza in `pizzas.json` has an `imageUrl` field pointing to these images (e.g., `/pizzas/margherita.jpg`).

**Download images automatically**:
```bash
npm run download-images
```

This script will download generic pizza images from Pexels (free stock photos) and place them in the `public/pizzas/` directory.

**Required images** (based on `pizzas.json`):
- `margherita.jpg`
- `pepperoni.jpg`
- `quattro-formaggi.jpg`
- `diavola.jpg`
- `vegetariana.jpg`
- `prosciutto-funghi.jpg`
- `capricciosa.jpg`
- `marinara.jpg`
- `custom.jpg` (for user-added pizzas)

**Note**: If an image is missing, the application will display a pizza emoji (🍕) as a fallback. You can replace the downloaded images with your own pizza images in the `public/pizzas/` folder with the corresponding filenames.

## 📜 Available Scripts

- `npm run dev` - Starts the development server with hot-reload
- `npm run build` - Creates an optimized production build
- `npm run build:dev` - Creates a development mode build
- `npm run preview` - Previews the production build
- `npm run lint` - Runs ESLint to check the code
- `npm run test` - Runs tests in watch mode
- `npm run test:ui` - Runs tests with graphical interface
- `npm run test:coverage` - Runs tests and generates coverage report
- `npm run format` - Formats code with Prettier
- `npm run format:check` - Checks format without modifying files
- `npm run download-images` - Downloads pizza images from Pexels

## 📁 Project Structure

```
pizza-perfect-order/
├── public/                 # Static files
│   └── pizzas/            # Pizza images (place .jpg files here)
├── src/
│   ├── components/        # Reusable components
│   │   ├── charts/        # Chart components
│   │   ├── layout/        # Layout components
│   │   ├── order/         # Order-related components
│   │   ├── pizza/         # Pizza-related components
│   │   └── ui/            # shadcn UI components
│   ├── context/           # Context API for global state
│   ├── data/              # JSON data (pizzas.json)
│   ├── hooks/             # Custom hooks
│   ├── lib/               # Utilities and helpers
│   ├── pages/             # Main pages/routes
│   ├── test/              # Test configuration
│   └── types/             # TypeScript type definitions
├── .prettierrc            # Prettier configuration
├── .prettierignore        # Files ignored by Prettier
├── eslint.config.js       # ESLint configuration
├── vitest.config.ts       # Vitest configuration
├── vite.config.ts         # Vite configuration
└── package.json           # Dependencies and scripts
```

### Component Architecture

- **Pages**: Top-level components representing routes (`Dashboard`, `PizzaDetails`, `AddPizza`)
- **Components**: Reusable components organized by functionality
- **Context**: `PizzaContext` manages all global application state
- **Types**: TypeScript interfaces for type safety

## 📊 Data Structure

### pizzas.json

The file `src/data/pizzas.json` contains the initial pizza catalog. Each pizza has the following structure:

```typescript
interface Pizza {
  id: string;                    // Unique identifier
  name: string;                   // Pizza name
  price: number;                  // Price in dollars
  ingredients: string[];          // List of ingredients
  description: string;            // Detailed description
  imageUrl: string;               // Image URL
  category: 'classic' | 'specialty' | 'vegetarian';  // Category
  isVegetarian: boolean;          // Whether it's vegetarian
}
```

**Example**:
```json
{
  "id": "1",
  "name": "Margherita",
  "price": 12,
  "ingredients": ["tomato sauce", "mozzarella", "fresh basil"],
  "description": "The classic Neapolitan pizza...",
  "imageUrl": "/pizzas/margherita.jpg",
  "category": "classic",
  "isVegetarian": true
}
```

### Orders (localStorage)

Confirmed orders are saved in `localStorage` under the key `pizza-orders`. The structure is an array of `Order` objects:

```typescript
interface Order {
  id: string;                     // Unique order ID (format: "order-{timestamp}")
  items: OrderItem[];            // Array of order items
  subtotal: number;              // Subtotal before discounts
  totalDiscount: number;         // Total discount applied
  finalTotal: number;            // Final total after discounts
  timestamp: Date;               // Order date and time
}

interface OrderItem {
  pizza: Pizza;                  // Ordered pizza
  quantity: number;              // Quantity ordered
  lineTotal: number;             // Line total (price × quantity)
  discount: number;              // Discount applied to this line
  discountedTotal: number;       // Total after discount
}
```

**Example of saved order**:
```json
[
  {
    "id": "order-1234567890",
    "items": [
      {
        "pizza": { /* complete Pizza object */ },
        "quantity": 3,
        "lineTotal": 36,
        "discount": 3.6,
        "discountedTotal": 32.4
      }
    ],
    "subtotal": 36,
    "totalDiscount": 3.6,
    "finalTotal": 32.4,
    "timestamp": "2024-01-15T10:30:00.000Z"
  }
]
```

**Note**: Dates are serialized as ISO strings when saved to localStorage.

## 💰 Discount Rules

### Quantity-Based Discount

The application automatically applies a **10% discount** when a user orders **3 or more units of the same pizza**.

### Discount Calculation

1. **Per line item calculation**:
   - If `quantity >= 3`: `discount = lineTotal × 0.10`
   - If `quantity < 3`: `discount = 0`

2. **Calculation example**:
   - Pizza: Margherita ($12)
   - Quantity: 3
   - `lineTotal = 12 × 3 = $36`
   - `discount = 36 × 0.10 = $3.60`
   - `discountedTotal = 36 - 3.60 = $32.40`

3. **Order total discount**:
   - Sum of all discounts from each line item
   - `totalDiscount = sum(item.discount for item in items)`

4. **Final total**:
   - `finalTotal = subtotal - totalDiscount`

### Visualization

- Items with discount show:
  - Strikethrough original price
  - Highlighted discounted price
  - "10% OFF" or "-10%" badge
- Order summary shows:
  - Subtotal
  - Total discount (if applicable)
  - Final total

## 🎨 Design Decisions

### State Management: React Context API vs Redux

**Decision**: React Context API with useReducer

**Reasons**:
- **Appropriate complexity**: For a medium-sized application, Context API is sufficient and avoids Redux boilerplate
- **Fewer dependencies**: No additional libraries required
- **Simplicity**: Centralized reducer handles all state logic predictably
- **Performance**: useMemo and useCallback optimize derived calculations (filters, totals)

**When to consider Redux**:
- If the application grows significantly
- If time-travel debugging is needed
- If there are multiple complex state sources

### UI Library: Shadcn UI + Radix UI + Tailwind CSS

**Decision**: Shadcn UI (based on Radix UI) + Tailwind CSS

**Reasons**:
- **Accessibility**: Radix UI provides accessible components by default (ARIA, keyboard navigation)
- **Customization**: Shadcn UI allows copying components and modifying them as needed
- **Modern**: Tailwind CSS for utility-first styles, fast and maintainable
- **Type-safe**: Fully typed components with TypeScript
- **No vendor lock-in**: Components are your own code, not heavy external dependencies

### Charting Library: Recharts

**Decision**: Recharts

**Reasons**:
- **React integration**: Native React components, not wrappers
- **Responsive**: Automatically adapts to different screen sizes
- **Documentation**: Good documentation and examples
- **Customizable**: Easy customization of colors, tooltips, etc.
- **Lightweight**: Compared to alternatives like Chart.js

### Form Validation: Zod + React Hook Form

**Decision**: Zod + React Hook Form

**Reasons**:
- **Type-safe**: Zod schemas automatically generate TypeScript types
- **Declarative validation**: Clear and easy-to-maintain schemas
- **Performance**: React Hook Form minimizes re-renders
- **Error messages**: Easy integration of custom messages
- **Client-side validation**: No backend required for validation

### Routing: React Router DOM

**Decision**: React Router DOM v6

**Reasons**:
- **Industry standard**: Most popular library for routing in React
- **SPA navigation**: Navigation without page reload
- **Nested routes**: Support for nested routes (though not used in this project)
- **Type-safe**: TypeScript support with route types

## 🛠 Technologies Used

### Core
- **React 18.3.1** - UI library
- **TypeScript 5.8.3** - Type safety
- **Vite 7.3.0** - Build tool and dev server

### Routing
- **React Router DOM 6.30.1** - SPA routing

### UI & Styling
- **Tailwind CSS 3.4.17** - Utility-first CSS
- **Shadcn UI** - UI components (based on Radix UI)
- **Radix UI** - Accessible primitive components
- **Lucide React** - Icons

### State Management
- **React Context API** - Global state
- **TanStack React Query 5.83.0** - Data fetching (configured, not actively used)

### Forms & Validation
- **React Hook Form 7.61.1** - Form handling
- **Zod 3.25.76** - Schema validation
- **@hookform/resolvers 3.10.0** - Zod + RHF integration

### Charts
- **Recharts 2.15.4** - Interactive charts

### Testing
- **Vitest 3.1.8** - Test runner
- **@testing-library/react 16.1.0** - Component testing
- **@testing-library/jest-dom 6.6.3** - Additional matchers
- **@testing-library/user-event 14.5.2** - Event simulation
- **jsdom 25.0.1** - DOM environment for tests
- **@vitest/coverage-v8 3.1.8** - Coverage reporting

### Code Quality
- **ESLint 9.32.0** - Linter
- **Prettier 3.4.2** - Formatter
- **TypeScript ESLint 8.38.0** - TypeScript linting

### Notifications
- **Sonner 1.7.4** - Toast notifications

## 🧪 Testing

### Framework and Libraries

- **Vitest**: Testing framework (compatible with Vite)
- **React Testing Library**: React component testing
- **Coverage**: @vitest/coverage-v8 for coverage reports

### Coverage Target

The project maintains a **minimum coverage of 95%** in:
- **Lines**: 95%
- **Branches**: 95%
- **Functions**: 95%
- **Statements**: 95%

### Running Tests

```bash
# Watch mode (recommended during development)
npm run test

# Graphical interface
npm run test:ui

# With coverage report
npm run test:coverage
```

### Test Structure

Tests are organized in `__tests__` folders next to the components they test:

```
src/
├── context/
│   └── __tests__/
│       └── PizzaContext.test.tsx
├── components/
│   ├── order/
│   │   └── __tests__/
│   │       └── OrderSummary.test.tsx
│   └── pizza/
│       └── __tests__/
│           ├── FilterBar.test.tsx
│           └── PizzaCard.test.tsx
└── pages/
    └── __tests__/
        ├── AddPizza.test.tsx
        ├── Dashboard.test.tsx
        └── PizzaDetails.test.tsx
```

### Test Types

- **Unit Tests**: Reducer logic, discount calculations
- **Component Tests**: Rendering, interactions, validations
- **Integration Tests**: Complete flows (add to cart, confirm order)

## 🏗 Build and Deploy

### Production Build

```bash
npm run build
```

This generates a `dist/` folder with optimized files ready for deployment.

### Generated File Structure

```
dist/
├── index.html          # Main HTML
├── assets/
│   ├── index-[hash].js    # JavaScript bundle
│   └── index-[hash].css   # CSS styles
└── ...
```

### Deploy

The application can be deployed to any static hosting:

- **Vercel**: Connect the repository and deploy automatically
- **Netlify**: Drag & drop the `dist/` folder or Git integration
- **GitHub Pages**: Configure to serve from `dist/`
- **AWS S3 + CloudFront**: Upload `dist/` to S3 and serve with CloudFront

### Build Variables

No environment variables are required for the build. All data is static or loaded from localStorage.

## 📝 Additional Notes

### Data Persistence

- **Pizzas**: Loaded from `pizzas.json` when the application starts
- **Orders**: Saved in browser's localStorage
- **New pizzas**: Added to in-memory state (do not persist after reload)

### Limitations

- Pizzas added through the form do not persist after reloading the page
- Orders are only saved in localStorage (no backend)
- No user authentication
- No real payment processing

### Future Improvements

- Backend API for real persistence
- User authentication
- Order history per user
- Favorites system
- Advanced search with multiple criteria
- Dark/light mode
- Internationalization (i18n)

## 📄 License

This project is open source and available under the MIT license.

## 👤 Author

Developed as a demonstration project showcasing skills in React, TypeScript, and modern front-end development.

---

**Enjoy ordering pizzas! 🍕**
