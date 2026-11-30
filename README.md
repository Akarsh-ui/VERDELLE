# VERDÉLLE – Where Nature Meets Living

<p align="center">
  <strong>A modern plant nursery and e-commerce experience</strong>
</p>

<p align="center">
  <a href="https://verdelle-orcin.vercel.app/">
    <img src="https://img.shields.io/badge/🌿%20LIVE%20DEMO-Visit%20VERDÉLLE-2E7D32?style=for-the-badge" alt="Visit VERDÉLLE Live Website" />
  </a>
</p>


## About the Project

VERDÉLLE is a full-stack plant nursery e-commerce web application designed to make discovering, purchasing, and caring for plants easier.

The platform combines a botanical shopping experience with interactive 3D visuals, personalised plant recommendations, secure user authentication, online checkout, and a personal plant-care dashboard.

Its goal is to provide a convenient place where users can explore plants, find options suited to their environment, purchase their favourite plants, and manage their care after purchase.

**VERDÉLLE – Where Nature Meets Living.**

## Live Website

Explore the deployed application:

**[Visit VERDÉLLE](https://verdelle-orcin.vercel.app/)**

## Features

### 🌿 Storefront and Plant Catalogue

- Premium botanical homepage with an interactive 3D hero scene
- Featured plants and best-selling products
- Plant categories and category-based browsing
- Plant catalogue with product cards
- Plant details with images, pricing, stock, and botanical information
- Interactive 3D plant viewer
- Related plant recommendations

### 🔎 Search and Discovery

- Search plants by name, botanical name, and description
- Filter by category and price range
- Filter by sunlight requirements and maintenance difficulty
- Pet-friendly and air-purifying plant filters
- Sort by popularity, price, rating, and newest products
- Paginated catalogue for easier browsing

### 🪴 Smart Plant Finder

The Smart Plant Finder helps users discover plants that match their preferences and living environment.

Users answer questions about:

- Placement
- Sunlight
- Maintenance level
- Budget
- Whether they have pets

The application uses a weighted, rule-based scoring system to rank suitable plants and display recommendations with match scores and reasons.

The recommendation engine is based on predefined rules and plant attributes rather than a trained machine-learning model.

### 🔐 Authentication and User Accounts

- User registration and login
- Credentials-based authentication
- Password hashing using bcrypt
- JWT-based sessions
- Protected routes
- Role-based access control

The application supports three user roles:

| Role | Access |
|---|---|
| Customer | Browse, shop, checkout, manage orders, reviews, and plant care |
| Staff | Access administrative features, products, inventory, and orders |
| Admin | Staff privileges with additional product-management permissions |

### 🛒 Shopping Cart and Wishlist

- Add plants to the shopping cart
- Update product quantities
- Select pot colour
- Remove items from the cart
- View cart subtotal and item count
- Add and remove plants from the wishlist
- Browser-based persistence for cart and wishlist

### 💳 Checkout and Order Management

- Checkout with shipping address
- Standard and express delivery options
- Server-side price and order-total calculation
- Stock validation before order creation
- Razorpay payment integration
- Payment signature verification
- Order confirmation and order history
- Order cancellation for eligible orders

### 🌱 My Verdélle Garden

A personal plant-care area that helps users manage plants they own.

- Add plants to a personal collection
- Give plants nicknames and locations
- View plant health status
- Track upcoming and due care tasks
- Complete watering, fertilising, repotting, pruning, and misting tasks
- Maintain care logs
- Automatically schedule recurring care tasks

### 📊 Admin Dashboard

The administrative area provides tools for managing the nursery.

- Dashboard analytics
- Revenue and order information
- Customer listing
- Product management
- Inventory and stock management
- Product image uploads
- Order status updates
- Role-based access to administrative routes

### 📦 Order Tracking

- Order status history
- Shipment records
- Tracking number
- Estimated delivery information
- Shipment status events

Shipment tracking is maintained internally and is not connected to a live courier tracking API in the current version.

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| Next.js 14 | Full-stack framework and App Router |
| React 18 | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling and responsive layouts |
| Framer Motion | Animations and transitions |
| Zustand | Cart and wishlist state management |
| Lucide React | Icons |
| Three.js | 3D graphics |
| React Three Fiber | 3D rendering in React |
| React Three Drei | 3D controls and helpers |

### Backend

| Technology | Purpose |
|---|---|
| Next.js Route Handlers | API endpoints |
| Auth.js / NextAuth.js | Authentication and sessions |
| Prisma ORM | Database access |
| PostgreSQL | Relational database |
| Zod | Request validation |
| bcryptjs | Password hashing |

### External Services

| Service | Purpose |
|---|---|
| Razorpay | Online payment processing |
| Resend | Transactional emails |
| Cloudinary | Product image storage |
| Neon | Intended hosted PostgreSQL provider |
| Vercel | Deployment platform |

---

## Application Routes

| Route | Description |
|---|---|
| `/` | Homepage |
| `/shop` | Plant catalogue |
| `/shop/[slug]` | Plant details |
| `/categories` | Plant categories |
| `/categories/[slug]` | Plants in a category |
| `/plant-finder` | Smart Plant Finder |
| `/care` | Plant-care information |
| `/login` | User login |
| `/register` | User registration |
| `/wishlist` | Wishlist |
| `/checkout` | Checkout |
| `/orders` | Customer order history |
| `/orders/[orderNumber]` | Order details and tracking |
| `/garden` | My Verdélle Garden |
| `/admin` | Admin dashboard |
| `/admin/analytics` | Admin analytics |
| `/admin/products` | Product management |
| `/admin/inventory` | Inventory management |
| `/admin/orders` | Order management |
| `/admin/customers` | Customer listing |

Additional public pages include About, Contact, Guarantee, Privacy, and Shipping Policy.

---

## Architecture

VERDÉLLE follows a layered application architecture.

```text
Browser / Client
       |
       v
Next.js App Router
       |
       +-- React Pages and Components
       |
       +-- Middleware and Authentication
       |
       +-- API Route Handlers
       |       |
       |       v
       |   Zod Validation
       |
       v
Service Layer
       |
       +-- PlantService
       +-- OrderService
       +-- PaymentService
       +-- InventoryService
       +-- RecommendationService
       +-- PlantCareService
       +-- UserService
       +-- ReviewService
       +-- AdminService
       +-- EmailService
       |
       v
Prisma ORM
       |
       v
PostgreSQL Database

External Integrations:
Razorpay | Resend | Cloudinary
```

The service layer keeps business logic separate from the application routes. Prisma manages database access, while the bundled plant catalogue provides fallback data for catalogue-related operations when the database is unavailable or empty.

## Database

The application uses PostgreSQL with Prisma ORM.

The database schema includes models for:

- Users and authentication
- Addresses
- Categories and plants
- Plant images and care guides
- Cart and wishlist
- Orders and order items
- Payments and shipments
- Order status history
- Reviews
- Plant collections
- Care tasks and care logs

The schema also defines enums for user roles, plant attributes, order status, payment status, and plant-care task types.

---

## Getting Started

Follow these steps to run VERDÉLLE locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL
- Git

A modern browser with WebGL support is recommended for the 3D features.

### 1. Clone the Repository

```bash
git clone https://github.com/itssawan267/VERDELLE.git
```

Move into the project directory:

```bash
cd VERDELLE
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create your local environment file from the provided example:

```bash
Copy-Item .env.example .env
```

If you are using Command Prompt instead of PowerShell:

```cmd
copy .env.example .env
```

Open the `.env` file and configure the required values.

Important environment variables include:

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Authentication secret |
| `NEXTAUTH_URL` | Application URL |
| `RAZORPAY_*` | Razorpay payment credentials |
| `RESEND_API_KEY` | Resend email API key |
| `CLOUDINARY_*` | Cloudinary image-upload credentials |

Refer to `.env.example` for the complete list of variables used by the project.

Never commit your `.env` file or expose API keys, database credentials, or authentication secrets in your repository.

### 4. Generate the Prisma Client

```bash
npx prisma generate
```

### 5. Set Up the Database

Make sure your PostgreSQL database is running and `DATABASE_URL` is correctly configured.

To synchronise the Prisma schema with your database:

```bash
npx prisma db push
```

Use this command only with a database you are authorised to modify.

### 6. Start the Development Server

```bash
npm run dev
```

Open the local application in your browser:

[http://localhost:3000](http://localhost:3000)

---

## Testing

The project uses Vitest for unit testing and Playwright for browser-based end-to-end testing.

### Run Unit Tests

```bash
npx vitest run
```

### Run TypeScript Checks

```bash
npm run lint
```

### Testing Status

According to the project testing report:

- 10 unit tests passed.
- 15 unit tests were not executed because Prisma Client generation was unavailable in the test environment.
- 3 Playwright end-to-end tests were written but were not yet runnable with the available configuration.
- Manual functional test cases were defined and require further execution.

The unexecuted tests should be run again in an environment where Prisma Client can be generated successfully.

---

## Current Limitations

The current version has a few limitations:

- Cart and wishlist data are stored in the browser and are not synchronised across devices.
- Authentication uses the Credentials provider only.
- Social login, email verification, password reset, and multi-factor authentication are not implemented.
- Staff accounts cannot be created or managed through a dedicated staff-management interface.
- Shipment tracking is internal and does not use a courier API.
- Refunds, returns, coupons, loyalty programmes, and multi-vendor support are not included.
- Reviews are not restricted to verified purchasers.
- Live payments, email delivery, and image uploads require valid external-service credentials.
- Some fallback and simulated behaviours are available for demonstration purposes.

The application should be reviewed and hardened before being used for real commercial transactions. In particular, authentication secrets and simulated payment behaviour must be configured securely for production.

---

## Future Improvements

Possible future enhancements include:

- Database-backed cart and wishlist synchronisation
- OAuth login and email verification
- Password reset and multi-factor authentication
- Staff invitation and role-management features
- Live courier tracking integration
- Automated shipping updates and plant-care reminders
- Refunds, returns, invoices, and coupons
- Verified-purchase reviews and image reviews
- Improved plant recommendations using user feedback
- Additional integration and end-to-end tests
- GitHub Actions continuous integration
- Production monitoring and security improvements

---

## Contributing

Contributions, suggestions, and improvements are welcome.

If you would like to contribute:

1. Fork the repository.
2. Create a new branch for your changes.
3. Make your changes and test them.
4. Commit your changes with a clear message.
5. Push your branch to your fork.
6. Open a Pull Request against the original repository.

Example:

```bash
git checkout -b feature/your-feature
```

After making changes:

```bash
git add .
git commit -m "Add your contribution"
git push origin feature/your-feature
```

Please keep contributions focused, avoid committing secrets, and describe the changes clearly in your Pull Request.

---
Project Explanation – Key Points
- Full-Stack E-Commerce Platform: VERDÉLLE brings together a plant catalogue, shopping cart, wishlist, checkout, order management, and plant-care features in one web application.
- Plant Discovery: Users can browse plants by category, search by plant name or botanical name, apply filters, sort products, and view detailed plant information.
- Smart Plant Finder: Users provide details such as placement, sunlight, maintenance preference, budget, and pet ownership. A weighted, rule-based scoring system then recommends suitable plants and explains the match.
- Interactive 3D Experience: Three.js, React Three Fiber, and Drei are used to provide interactive 3D plant visuals that enhance the shopping experience.
- Secure User Access: Registration and login are supported through credentials-based authentication. Passwords are hashed with bcrypt, sessions use JWT, and protected routes apply role-based access for customers, staff, and admins.
- Shopping and Payments: Customers can manage cart items and wishlists, enter shipping details, choose delivery options, and place orders. Razorpay integration supports online payments, including payment-signature verification.
- Plant-Care Management: The My Verdélle Garden area lets users maintain a personal plant collection, track care tasks, record completed activities, and view upcoming care schedules.
- Administration and Inventory: Staff and admins can access administrative tools for product, inventory, and order management, while admins have additional product-management permissions.
- Backend and Database: Next.js Route Handlers expose API endpoints, Zod validates requests, service-layer modules organise business logic, and Prisma ORM connects the application to PostgreSQL.
- External Integrations and Deployment: Razorpay handles payments, Resend supports transactional emails, Cloudinary stores product images, and Vercel is used for deployment.
- 
## Project Information

**Project Name:** VERDÉLLE  
**Tagline:** Where Nature Meets Living  
**Project Type:** Full-Stack Plant Nursery E-Commerce Web Application  
**Framework:** Next.js  
**Database:** PostgreSQL  
**Deployment:** Vercel  

### Links

- **Live Website:** [https://verdelle-orcin.vercel.app/](https://verdelle-orcin.vercel.app/)
- **Source Repository:** [https://github.com/itssawan267/VERDELLE](https://github.com/itssawan267/VERDELLE)

---

<p align="center">
  Made with care for plant lovers 🌱
</p>
