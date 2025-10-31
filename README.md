# 🍽️ DishDiscovery - Full Stack Food Delivery Platform

A modern, full-stack food delivery application built with React, Node.js, and AWS services. This platform connects food lovers with local chefs, offering a seamless ordering experience with real-time cart management and secure authentication.

## 🚀 Features

### Customer Features

- **Browse Food Items**: Discover delicious dishes from local chefs
- **Interactive Cart**: Add, edit, and remove items with real-time updates
- **Secure Authentication**: AWS Cognito integration for user management
- **Responsive Design**: Optimized for mobile and desktop experiences
- **Protected Routes**: Secure access to user-specific features

### Chef Portal

- **Chef Dashboard**: Comprehensive management interface for food vendors
- **Item Management**: Add, edit, and delete food offerings
- **Image Upload**: AWS S3 integration for food photography
- **Real-time Updates**: Instant synchronization across the platform

### Technical Highlights

- **Serverless Architecture**: AWS Lambda functions for scalable backend operations
- **Cloud Database**: AWS RDS MySQL for reliable data persistence
- **JWT Authentication**: Secure token-based user sessions
- **RESTful API**: Well-structured backend with Express.js
- **Modern UI**: TailwindCSS with Framer Motion animations

## 🛠️ Tech Stack

### Frontend

- **React 18** - Modern React with hooks and context
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **AWS Cognito** - Authentication and user management
- **JWT Decode** - Token validation and user session management

### Backend

- **Node.js & Express** - Server-side runtime and framework
- **MySQL2** - Database connectivity
- **AWS SDK** - Cloud services integration
- **JWT** - Secure authentication tokens
- **Multer** - File upload handling during development
- **CORS** - Cross-origin resource sharing
- **Bcrypt** - Password hashing and security

### AWS Services

- **Lambda** - Serverless functions for cart and chef operations
- **RDS (MySQL)** - Managed relational database
- **S3** - Object storage for images
- **Cognito** - User authentication and management
- **API Gateway** - RESTful API management

## 📁 Project Structure

```
dishdiscovery/
├── dishdiscovery-frontend/          # React frontend application
│   ├── src/
│   │   ├── api/                     # API service functions
│   │   ├── CartPage/                # Shopping cart components
│   │   ├── ChefPortalPage/          # Chef dashboard and workspace
│   │   ├── ContextAPI/              # React context for state management
│   │   ├── HomePage/                # Main landing page components
│   │   ├── LoginPage/               # Authentication components
│   │   └── NavBar/                  # Navigation components
│   └── public/Images/               # Static assets and food images
│
├── dishdiscovery-backend/           # Express.js backend server
│   ├── src/
│   │   ├── config/                  # Database configuration
│   │   ├── controllers/             # Route controllers
│   │   ├── lambdas/                 # AWS Lambda functions
│   │   ├── middlewares/             # Custom middleware
│   │   ├── routes/                  # API route definitions
│   │   └── utils/                   # Utility functions
│   └── server.js                    # Main server entry point
```

## 🔧 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- AWS Account with configured services
- MySQL database

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/dishdiscovery.git
cd dishdiscovery
```

### 2. Backend Setup

```bash
cd dishdiscovery-backend
npm install

# Create and configure environment variables
cp .env.example .env
# Edit .env with your database and AWS credentials
```

### 3. Frontend Setup

```bash
cd ../dishdiscovery-frontend
npm install
```

### 4. Environment Configuration

Create a `.env` file in the backend directory:

```env
DB_HOST=your-rds-endpoint.amazonaws.com
DB_PORT=3306
DB_USER=your-db-username
DB_PASSWORD=your-db-password
DB_NAME=your-database-name

S3_BUCKET=your-s3-bucket-name
REGION=us-east-1

PORT=8000
```

### 5. Start Development Servers

Backend:

```bash
cd dishdiscovery-backend
npm run dev
```

Frontend:

```bash
cd dishdiscovery-frontend
npm start
```

The application will be available at:

- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8000`

## 🚀 Deployment

### Backend Deployment

- Deploy Express server to AWS EC2 or Elastic Beanstalk
- Configure Lambda functions for serverless operations
- Set up API Gateway for production endpoints

### Frontend Deployment

- Build production bundle: `npm run build`
- Deploy to AWS S3 + CloudFront for global CDN
- Configure custom domain with Route 53

## 🔐 Security Features

- **JWT Authentication**: Secure token-based user sessions
- **Protected Routes**: Client-side route protection
- **AWS Cognito**: Enterprise-grade user management
- **Environment Variables**: Sensitive data protection
- **CORS Configuration**: Controlled cross-origin access

## 🎯 Key Learning Outcomes

This project demonstrates:

- **Full-Stack Development**: End-to-end application architecture
- **Cloud Integration**: Practical AWS services implementation
- **Modern React Patterns**: Hooks, Context API, and component composition
- **RESTful API Design**: Well-structured backend architecture
- **Authentication Flows**: Secure user management systems
- **Responsive Design**: Mobile-first development approach

## 📝 API Endpoints

### Food Items

- `GET /api/foods` - Retrieve all food items
- `POST /api/foods` - Create new food item (Chef only)

### Cart Management

- `GET /api/cart` - Get user's cart items
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove cart item

### Chef Portal

- `GET /api/chef/items` - Get chef's food items
- `POST /api/chef/items` - Add new food item
- `PUT /api/chef/items/:id` - Update food item
- `DELETE /api/chef/items/:id` - Delete food item

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Jyothsna Chinchukala**

- Portfolio: https://d2zddpwuwxpr3d.cloudfront.net
- LinkedIn: www.linkedin.com/in/jyothsna29
- Email: jyothsnacjr436@gmail.com

---

⭐ If you found this project helpful, please give it a star on GitHub!
