# Instagram-clone

A modern social media platform inspired by Instagram, built with microservices architecture. Share photos, connect with friends, and discover new content in a beautiful, responsive interface.

## 🎯 Overview

instagram-clone is a full-stack social media application that allows users to:

- Create and share posts with images
- Follow and interact with other users
- Like and comment on posts
- View personalized feed and suggestions
- Manage user profiles
- Authenticate via email/password or Facebook OAuth

The application follows a microservices architecture with separate services for authentication and main application logic, ensuring scalability and maintainability.

## Features

### User Features

- **Authentication & Authorization**
  - User registration and login
  - Facebook OAuth integration
  - JWT-based token authentication (access & refresh tokens)
  - Protected routes and API endpoints

- **Content Management**
  - Create posts with multiple images
  - Upload and store images using MinIO
  - Edit and delete posts
  - Image carousel for multi-image posts

- **Social Interactions**
  - Like/unlike posts and comments
  - Comment on posts
  - Follow/unfollow users
  - View user profiles
  - Personalized feed with posts from followed users

- **User Experience**
  - Real-time like counts and comment numbers
  - User suggestions for discovering new accounts
  - Responsive design for mobile and desktop
  - Instagram-like UI/UX

### Technical Features

- Microservices architecture
- RESTful API with Swagger documentation
- Database migrations with TypeORM
- File storage with MinIO
- Cookie-based authentication
- Input validation and error handling
- TypeScript for type safety

### Services

1. **Main Server (NestJS)**
   - Handles posts, comments, reactions, users, follows
   - PostgreSQL database for main data
   - RESTful API with versioning
   - Swagger API documentation

2. **Auth Service (Express)**
   - JWT token generation and validation
   - Refresh token management
   - MongoDB for token storage

3. **Client Application (Next.js)**
   - React-based frontend
   - Server-side rendering
   - Protected and unprotected routes
   - Redux for state management

## 🛠️ Technologies

### Backend

- **NestJS** - Progressive Node.js framework
- **Express.js** - Web framework for auth service
- **TypeORM** - Object-Relational Mapping
- **PostgreSQL** - Primary relational database
- **MongoDB** - Document database for authentication
- **MinIO** - Object storage service
- **JWT** - JSON Web Tokens for authentication
- **Passport.js** - Authentication middleware
- **Swagger/OpenAPI** - API documentation

### Frontend

- **Next.js 15** - React framework
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Redux Toolkit** - State management
- **React Hook Form** - Form handling
- **Axios** - HTTP client

### Infrastructure

- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v20.x or higher)
- **npm** (v9.x or higher) or **yarn**
- **Docker** and **Docker Compose**
- **Git**

## Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd instagram-clone
   ```

2. **Install dependencies for all services**

   ```bash
   # Install server dependencies
   cd server
   npm install

   # Install client dependencies
   cd ../client
   npm install

   # Install auth service dependencies
   cd ../authService
   npm install
   ```

## Configuration

### Environment Variables

1. **Server Configuration** (`server/.development.env`)

   ```env
   PORT=7000
   POSTGRES_HOST=localhost
   POSTGRES_PORT=5432
   POSTGRES_USER=postgres
   POSTGRES_PASSWORD=your_password
   POSTGRES_DATABASE=instagram-clone
   POSTGRES_DATABASE_URL=postgres://postgres:your_password@localhost:5432/instagram-clone
   AUTH_SERVICE_HOST=localhost
   AUTH_SERVICE_PORT=8000
   AUTH_SERVICE_PROTOCOL=http
   MONGO_ROOT_USERNAME=root
   MONGO_ROOT_PASSWORD=your_mongo_password
   MONGO_DATABASE=mongodb
   FRONTEND_URL=http://localhost:3000
   FACEBOOK_APP_ID=your_facebook_app_id
   FACEBOOK_APP_SECRET=your_facebook_app_secret
   MAIN_APPLICATION_HOST=localhost
   MAIN_APPLICATION_PORT=7000
   MAIN_APPLICATION_PROTOCOL=http
   MINIO_ENDPOINT=localhost
   MINIO_PORT=9000
   MINIO_USE_SSL=false
   MINIO_ACCESS_KEY=your_minio_access_key
   MINIO_SECRET_KEY=your_minio_secret_key
   MINIO_BUCKET_NAME=posts
   MINIO_HOST=localhost
   MINIO_PROTOCOL=http
   ```

2. **Auth Service Configuration** (`authService/.env`)

   ```env
   PORT=8000
   MONGO_URI=mongodb://root:your_mongo_password@localhost:27017/?authSource=admin
   JWT_ACCESS_SECRET=your_access_secret
   JWT_REFRESH_SECRET=your_refresh_secret
   ```

3. **Client Configuration** (optional - create `client/.env.local` if needed)

   ```env
   NEXT_PUBLIC_API_URL=http://localhost:7000/api
   ```

### Docker Compose Setup

Update the environment variables in `server/.development.env` file. The Docker Compose file will use these variables to configure the services.

## 🏃 Running the Application

### Step 1: Start Infrastructure Services

Start PostgreSQL, MongoDB, and MinIO using Docker Compose:

```bash
cd server
docker-compose up -d
```

This will start:

- PostgreSQL on port `5432`
- MongoDB on port `27017`
- MinIO on ports `9000` (API) and `9001` (Console)

### Step 2: Run Database Migrations

```bash
cd server
npm run typeorm:run
```

### Step 3: Start the Auth Service

```bash
cd authService
npm run dev
```

The auth service will run on `http://localhost:8000`

### Step 4: Start the Main Server

```bash
cd server
npm run start:dev
```

The main server will run on `http://localhost:7000`

- API Documentation (Swagger): `http://localhost:7000/api`

### Step 5: Start the Client Application

```bash
cd client
npm run dev
```

The client application will run on `http://localhost:3000`

## 📚 API Documentation

Once the main server is running, you can access the interactive API documentation at:

**Swagger UI**: `http://localhost:7000/api`

## Screenshots

### Home Feed
![Home Feed](./screenshots/Maslakov%20Explanation%20Note.png)

### User Profile
![User Profile](./screenshots/Maslakov%20Explanation%20Note%20(1).png)

