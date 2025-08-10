# Billiq AI API

A modern, scalable NestJS backend API for Billiq AI, built with industry best practices and comprehensive documentation.

## 🚀 Features

- **Modern NestJS Architecture**: Built with NestJS 11 and TypeScript
- **Database Integration**: Seamless integration with Prisma ORM using the shared database package
- **Comprehensive Documentation**: Auto-generated Swagger/OpenAPI documentation
- **Input Validation**: Class-validator based request validation
- **Error Handling**: Global exception filters with consistent error responses
- **Response Transformation**: Standardized API response format
- **CORS Support**: Configurable CORS settings
- **Pagination**: Built-in pagination support for list endpoints
- **Type Safety**: Full TypeScript support with strict typing

## 📋 Prerequisites

- Node.js 18+ 
- pnpm
- PostgreSQL database
- Access to the shared `@billiq/database` package

## 🛠️ Installation

1. **Install dependencies**:
   ```bash
   pnpm install
   ```

2. **Set up environment variables**:
   Create a `.env` file in the `apps/api` directory:
   ```env
   # Database Configuration
   DATABASE_URL="postgresql://username:password@localhost:5432/billiq_ai"
   
   # Server Configuration
   PORT=3001
   NODE_ENV=development
   
   # CORS Configuration
   ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
   
   # Security
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRES_IN=7d
   
   # Rate Limiting
   THROTTLE_TTL=60
   THROTTLE_LIMIT=100
   
   # Logging
   LOG_LEVEL=debug
   ```

3. **Generate Prisma client**:
   ```bash
   cd ../../packages/database
   pnpm run db:generate
   ```

## 🏃‍♂️ Running the Application

### Development
```bash
pnpm run start:dev
```

### Production
```bash
pnpm run build
pnpm run start:prod
```

### Debug Mode
```bash
pnpm run start:debug
```

## 📚 API Documentation

Once the application is running, you can access the interactive API documentation at:

- **Swagger UI**: http://localhost:3001/docs
- **API Base URL**: http://localhost:3001/api/v1

## 🏗️ Project Structure

```
src/
├── common/                 # Shared utilities
│   ├── filters/           # Global exception filters
│   └── interceptors/      # Response transformation
├── database/              # Database integration
│   ├── database.module.ts
│   └── database.service.ts
├── users/                 # User management
│   ├── dto/              # Data Transfer Objects
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── app.controller.ts
├── app.module.ts
├── app.service.ts
└── main.ts
```

## 🔧 Available Scripts

- `pnpm run build` - Build the application
- `pnpm run start` - Start the application
- `pnpm run start:dev` - Start in development mode with hot reload
- `pnpm run start:debug` - Start in debug mode
- `pnpm run start:prod` - Start in production mode
- `pnpm run lint` - Run ESLint
- `pnpm run test` - Run unit tests
- `pnpm run test:e2e` - Run end-to-end tests

## 📊 API Endpoints

### Users
- `GET /api/v1/users` - Get all users (with pagination)
- `GET /api/v1/users/:id` - Get user by ID
- `GET /api/v1/users/email/:email` - Get user by email
- `POST /api/v1/users` - Create a new user
- `PUT /api/v1/users/:id` - Update user
- `DELETE /api/v1/users/:id` - Delete user

## 🔒 Security Features

- Input validation and sanitization
- CORS protection
- Rate limiting (configurable)
- Global exception handling
- Request/response logging

## 🧪 Testing

```bash
# Unit tests
pnpm run test

# E2E tests
pnpm run test:e2e

# Test coverage
pnpm run test:cov
```

## 📦 Database Integration

The API uses the shared `@billiq/database` package which provides:

- Prisma client instance
- Database connection management
- Pre-built database operations
- Type-safe database queries

## 🔄 Response Format

All API responses follow a standardized format:

```json
{
  "data": {
    // Response data
  },
  "timestamp": "2024-01-01T00:00:00.000Z",
  "path": "/api/v1/users",
  "statusCode": 200
}
```

## 🚀 Deployment

The application is designed to be easily deployable to various platforms:

- **Docker**: Use the provided Dockerfile
- **Vercel**: Configure for serverless deployment
- **Railway**: Direct deployment from GitHub
- **AWS/GCP**: Traditional server deployment

## 🤝 Contributing

1. Follow the existing code style and patterns
2. Add comprehensive tests for new features
3. Update API documentation for new endpoints
4. Ensure all linting checks pass

## 📄 License

This project is part of the Billiq AI monorepo and follows the same licensing terms.
