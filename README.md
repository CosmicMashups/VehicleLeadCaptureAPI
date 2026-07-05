# Vehicle Lead Capture System

## Project Overview

**Vehicle Lead Capture** is a comprehensive, production-grade REST API designed to manage and track vehicle sales leads throughout their lifecycle. The system provides robust lead management capabilities with real-time status tracking, source attribution, and detailed audit trails. Built with modern TypeScript and industry-standard technologies, this application demonstrates full-stack development best practices including clean architecture, comprehensive testing, and professional API design.

### Purpose

This system serves as a centralized platform for automotive dealerships and sales organizations to:
- Capture and manage sales leads from multiple sources
- Track lead status transitions through defined lifecycle stages
- Maintain comprehensive lead history and audit logs
- Provide data-driven insights into lead management processes
- Enable seamless integration with CRM systems

---

## Technology Stack

### Backend
- **Runtime**: Node.js with TypeScript 5+ 
- **Web Framework**: Express.js 5.x
- **Language**: TypeScript 6.0.3
- **ORM**: Prisma Client 6.19.3
- **Database**: PostgreSQL
- **Package Manager**: npm

### Security & Middleware
- **Helmet**: HTTP header security
- **CORS**: Cross-origin resource sharing
- **Pino**: Structured logging with HTTP middleware
- **Zod**: Runtime schema validation

### Documentation & APIs
- **Swagger/OpenAPI**: Interactive API documentation
- **Swagger JSDoc**: Inline documentation generation

### Testing & Quality
- **Testing Framework**: Vitest 4.x
- **HTTP Testing**: Supertest 7.x
- **Code Coverage**: Vitest Coverage V8
- **Linting**: ESLint 10.x
- **Code Formatting**: Prettier 3.x

---

## Key Features

### 1. **Lead Management**
- Full CRUD operations for lead records
- Comprehensive lead data capture (name, contact, vehicle interest, source)
- Lead search and filtering capabilities
- Pagination support for scalability

### 2. **Status Tracking**
- Defined lead lifecycle states: NEW, CONTACTED, QUALIFIED, FOLLOW_UP, LOST
- Status transition history with timestamps
- Automatic status change audit trail
- Status-based analytics capabilities

### 3. **Source Management**
- Multi-source lead attribution (web form, phone, referral, etc.)
- Automatic source creation and management
- Source-based lead segmentation

### 4. **Data Integrity**
- UUID-based lead identification
- Database-level referential integrity
- Cascading deletes for related records
- Indexed queries for performance optimization

### 5. **API Excellence**
- RESTful API design following HTTP standards
- Standardized JSON response format
- Comprehensive error handling with meaningful error codes
- OpenAPI 3.0 documentation with interactive Swagger UI
- Request validation using schema validation

### 6. **Production-Ready Features**
- Structured logging with request tracking
- Security headers via Helmet
- CORS configuration for multi-domain deployment
- Environment-based configuration
- Health check endpoint
- Graceful error handling

---

## Project Structure

```
vehicle-lead-capture/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma          # Database schema definition
│   │   ├── seed.ts                # Database seed script
│   │   └── migrations/            # Database migrations
│   ├── src/
│   │   ├── app.ts                 # Express app configuration
│   │   ├── server.ts              # Server entry point
│   │   ├── config/
│   │   │   ├── env.ts             # Environment variables
│   │   │   └── logger.ts          # Logger configuration
│   │   ├── docs/
│   │   │   └── swagger.ts         # Swagger/OpenAPI spec
│   │   ├── errors/                # Custom error classes
│   │   │   ├── AppError.ts        # Base error class
│   │   │   ├── BadRequestError.ts
│   │   │   ├── ConflictError.ts
│   │   │   ├── NotFoundError.ts
│   │   │   └── ValidationError.ts
│   │   ├── lib/
│   │   │   ├── apiResponse.ts     # Standardized response format
│   │   │   ├── asyncHandler.ts    # Async middleware wrapper
│   │   │   ├── logger.ts          # Logger utility
│   │   │   └── prisma.ts          # Prisma client instance
│   │   ├── middleware/
│   │   │   ├── asyncHandler.ts    # Async error wrapper
│   │   │   ├── error.middleware.ts # Global error handler
│   │   │   ├── logger.middleware.ts # HTTP logging
│   │   │   └── notFound.middleware.ts # 404 handler
│   │   ├── modules/
│   │   │   ├── health/
│   │   │   │   ├── health.controller.ts
│   │   │   │   ├── health.routes.ts
│   │   │   │   └── health.service.ts
│   │   │   └── lead/
│   │   │       ├── lead.controller.ts    # Request handlers
│   │   │       ├── lead.service.ts       # Business logic
│   │   │       ├── lead.routes.ts        # Route definitions
│   │   │       ├── lead.schema.ts        # Request validation
│   │   │       ├── lead.query.ts         # Query parameters
│   │   │       ├── lead.types.ts         # TypeScript types
│   │   │       └── lead-query.schema.ts
│   │   ├── routes/
│   │   │   └── index.ts           # Main router
│   │   ├── tests/
│   │   │   ├── setup.ts           # Test configuration
│   │   │   ├── helpers/
│   │   │   ├── integration/       # Integration tests
│   │   │   └── unit/              # Unit tests
│   │   └── types/
│   │       ├── api.ts             # API type definitions
│   │       └── pagination.ts      # Pagination types
│   ├── package.json
│   ├── tsconfig.json
│   ├── vitest.config.ts
│   └── Dockerfile
├── frontend/                      # Frontend placeholder
└── docker-compose.yml
```

---

## Installation & Setup

### Prerequisites
- Node.js 18+ 
- PostgreSQL 13+
- npm 9+

### Backend Setup

1. **Clone and Navigate**
   ```bash
   cd backend
   npm install
   ```

2. **Environment Configuration**
   Create `.env` file:
   ```env
   NODE_ENV=development
   PORT=3000
   DATABASE_URL=postgresql://user:password@localhost:5432/vehicle_leads
   ```

3. **Database Setup**
   ```bash
   # Generate Prisma client
   npm run postinstall
   
   # Run migrations
   npx prisma migrate dev --name init
   
   # Seed database (optional)
   npx prisma db seed
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```
   Server runs on `http://localhost:3000`

---

## Development Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Compile TypeScript to JavaScript |
| `npm start` | Run production build |
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |
| `npm run format:check` | Check code formatting |
| `npm run typecheck` | Verify TypeScript compilation |

---

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Interactive Documentation
Access Swagger UI at: `http://localhost:3000/docs`

### Health Check
```http
GET /api/health
```
**Response**: `{ "status": "ok", "uptime": 1234.56 }`

### Lead Endpoints

#### List Leads
```http
GET /api/leads?page=1&limit=10&status=NEW&search=John
```
**Query Parameters**:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `status` (optional): Filter by status (NEW, CONTACTED, QUALIFIED, FOLLOW_UP, LOST)
- `search` (optional): Search by name or email

#### Get Lead Details
```http
GET /api/leads/:id
```

#### Create Lead
```http
POST /api/leads
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@example.com",
  "phone": "+1-555-0123",
  "vehicleOfInterest": "2024 Tesla Model 3",
  "source": "Website",
  "status": "NEW"
}
```

#### Update Lead
```http
PATCH /api/leads/:id
Content-Type: application/json

{
  "firstName": "Jane",
  "email": "jane.doe@example.com"
}
```

#### Update Lead Status
```http
PATCH /api/leads/:id/status
Content-Type: application/json

{
  "status": "QUALIFIED"
}
```
**Status History** is automatically tracked with timestamp and previous status.

#### Delete Lead
```http
DELETE /api/leads/:id
```

---

## Response Format

### Success Response (200 OK)
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ },
  "meta": {
    "page": 1,
    "limit": 10,
    "total": 42,
    "pages": 5
  }
}
```

### Error Response (4xx/5xx)
```json
{
  "success": false,
  "message": "Error description",
  "error": {
    "code": "RESOURCE_NOT_FOUND",
    "details": "Lead not found"
  }
}
```

---

## Error Handling

The API implements comprehensive error handling with custom error classes:

| Error | HTTP Code | Scenario |
|-------|-----------|----------|
| BadRequestError | 400 | Invalid request data or validation failure |
| ConflictError | 409 | Resource conflict (e.g., duplicate email) |
| NotFoundError | 404 | Resource does not exist |
| ValidationError | 422 | Schema validation failure |
| AppError | 500 | Unexpected server error |

---

## Testing

The project includes comprehensive test coverage with integration and unit tests:

### Run Tests
```bash
# Run all tests
npm test

# Watch mode (development)
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Coverage Areas
- ✅ Lead CRUD operations
- ✅ Status transition validation
- ✅ Request validation schemas
- ✅ Error handling scenarios
- ✅ Database integration
- ✅ API response formatting

### Example Test
```typescript
describe("Lead Controller", () => {
  it("should create a lead with valid data", async () => {
    const response = await request(app)
      .post("/api/leads")
      .send({
        firstName: "John",
        lastName: "Doe",
        email: "john@example.com",
        phone: "+1-555-0123",
        vehicleOfInterest: "Tesla Model 3",
        source: "Website"
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
  });
});
```

---

## Database Schema

### Leads Table
Stores customer lead information with automatic timestamps and UUID primary key.

**Key Indexes**:
- `status` - For filtering by lead status
- `email` - For duplicate detection
- `firstName, lastName` - For search operations
- `sourceId` - For source-based reporting
- `dateReceived` - For time-based queries

### Status History Table
Maintains audit trail of all lead status changes with `onDelete: Cascade` for data integrity.

### Sources Table
Manages lead origin sources with automatic creation on first use.

---

## Architecture Highlights

### 1. **Layered Architecture**
- **Routes**: HTTP endpoint definitions
- **Controllers**: Request handling and response formatting
- **Services**: Business logic and data operations
- **Models**: Data access via Prisma ORM

### 2. **Error Handling**
- Custom error classes for different scenarios
- Global error middleware for consistent responses
- Async error wrapper for try-catch elimination

### 3. **Middleware Stack**
- CORS for multi-origin support
- Helmet for security headers
- Structured logging with Pino
- Request validation with Zod

### 4. **Type Safety**
- Full TypeScript coverage
- Zod schemas for runtime validation
- Strict compiler settings
- Type-safe database queries via Prisma

### 5. **Code Quality**
- ESLint for code standards
- Prettier for consistent formatting
- Comprehensive test coverage
- Type checking in CI/CD

---

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port | No (default: 3000) |
| `NODE_ENV` | Environment mode | No (default: development) |
| `DATABASE_URL` | PostgreSQL connection string | Yes |

---

## Docker Support

Build and run with Docker:

```bash
# Build image
docker build -t vehicle-lead-capture:latest .

# Run container
docker run -e DATABASE_URL=postgresql://... -p 3000:3000 vehicle-lead-capture:latest
```

---

## Best Practices Demonstrated

✅ **Clean Code**
- Single Responsibility Principle
- DRY (Don't Repeat Yourself)
- Meaningful variable and function names

✅ **API Design**
- RESTful conventions
- Proper HTTP status codes
- Consistent response format
- Comprehensive documentation

✅ **Security**
- Security headers via Helmet
- Input validation via Zod
- SQL injection prevention via ORM
- CORS configuration

✅ **Testing**
- Integration test coverage
- Test database setup
- Async/await patterns
- Descriptive test cases

✅ **Performance**
- Database indexing strategy
- Pagination support
- Efficient queries via Prisma

✅ **Maintainability**
- TypeScript for type safety
- Modular folder structure
- Configuration management
- Structured logging

---

## Logging

The application uses Pino for structured, high-performance logging:

```bash
# Development (pretty-printed)
npm run dev

# Production (JSON format for log aggregation)
NODE_ENV=production npm start
```

Log levels: `DEBUG`, `INFO`, `WARN`, `ERROR`, `FATAL`

---

## Future Enhancements

- [ ] Frontend implementation (React/Vue.js)
- [ ] Advanced filtering and full-text search
- [ ] Lead export to CSV/PDF
- [ ] Email notifications on status changes
- [ ] Lead scoring system
- [ ] Integration with external CRM systems
- [ ] Real-time updates via WebSockets
- [ ] Multi-tenancy support
- [ ] Audit logging with compliance features
- [ ] Performance metrics and analytics dashboard

---

## Contributing

Contributions are welcome! Please ensure:
- ✅ Code passes linting: `npm run lint`
- ✅ Code is formatted: `npm run format`
- ✅ TypeScript compiles: `npm run typecheck`
- ✅ All tests pass: `npm test`

---

## License

ISC License - See LICENSE file for details

---

## Support

For issues, questions, or suggestions, please open an issue in the repository.

---

## Author

**Full Stack Developer** - Vehicle Lead Capture System

*Built with TypeScript, Node.js, and PostgreSQL - Demonstrating modern web development best practices.*
