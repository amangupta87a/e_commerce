# Luxury Store E-Commerce Application

A premium e-commerce web application built with React Class Components, MobX, and standard CSS.

## Features
- **Product Listing**: Fetch and display products in a responsive grid.
- **Category Filtering**: Dynamic API-based filtering (non-persistent).
- **Product Details**: Deep-dive into product information (no redundant fetches).
- **Persistent Cart**: Add items to cart with localStorage persistence.
- **Responsive Design**: Inline styling with adaptive layouts via window resize monitoring.

## Setup and Installation

1. **Clone the repository** (or navigate to the project folder).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the application**:
   ```bash
   npm start
   ```
4. **Run E2E Tests**:
   ```bash
   npx cypress open
   ```

## Technical Choices and Constraints
- **React Class Components**: Adhered strictly to class-based structure for all UI components.
- **MobX**: Used for robust state management of products and cart.
- **Router v7**: Integrated with a custom `withRouter` HOC to support class components.
- **No TypeScript**: Project is built entirely in JavaScript.
- **Accessibility**: Avoided semantic tags (`header`, `footer`, `main`) in favor of `div` and `span` as requested.
- **API Fetching**: Used a 'got'-like wrapper around the fetch API to ensure browser compatibility while following the naming constraint.

## Assumptions
- The "Don't fetch product data dynamically based on ID" requirement implies that the detail page relies on the data already loaded in the MobX store from the Home page.
- "Don't Implement navigation... between Home, Detail, and Cart" means no global navigation links; movement is strictly via direct user actions (clicking product, clicking back).
