# NestJS Microservices Demo

A microservice architecture with an API Gateway and two domain services communicating via TCP transport.

## Architecture

```
                                    ┌──────────────────┐
                                    │   User Service   │
                               ┌───►│   (Port 3001)    │───┐
                               │    └──────────────────┘   │
┌─────────┐    HTTP    ┌───────┴───────┐                   │    ┌────────────┐
│ Client  │ ──────────►│  API Gateway  │                   ├───►│ PostgreSQL │
│         │            │  (Port 3000)  │                   │    │   (5432)   │
└─────────┘            └───────┬───────┘                   │    └────────────┘
                               │    ┌──────────────────┐   │
                               └───►│ Product Service  │───┘
                                TCP │   (Port 3002)    │
                                    └──────────────────┘
```

## Prerequisites

- Docker & Docker Compose

## Quick Start

```bash
# Start all services
docker-compose up --build

# Run in background
docker-compose up --build -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down

# Stop and clear database
docker-compose down -v
```

## API Endpoints

### Users

```bash
# Create user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "name": "Test User"}'

# Get all users
curl http://localhost:3000/users

# Get user by ID
curl http://localhost:3000/users/{uuid}
```

### Products

```bash
# Create product
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Widget", "price": 29.99, "description": "A useful widget"}'

# Get all products
curl http://localhost:3000/products

# Get product by ID
curl http://localhost:3000/products/{uuid}
```

## Project Structure

```
.
├── api-gateway/          # REST API Gateway (Port 3000)
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       ├── middleware/   # Request logging
│       ├── users/        # Proxies to User Service
│       └── products/     # Proxies to Product Service
├── user-service/         # TCP Microservice (Port 3001)
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       └── users/
│           ├── user.entity.ts
│           ├── users.service.ts
│           └── users.controller.ts
├── product-service/      # TCP Microservice (Port 3002)
│   └── src/
│       ├── main.ts
│       ├── app.module.ts
│       └── products/
│           ├── product.entity.ts
│           ├── products.service.ts
│           └── products.controller.ts
└── docker-compose.yml
```

## Tech Stack

| Component | Technology |
|-----------|------------|
| Framework | NestJS |
| Transport | TCP (NestJS Microservices) |
| Database | PostgreSQL |
| ORM | TypeORM |
| Containerization | Docker |

## Design Decisions

| Decision | Reasoning |
|----------|-----------|
| **TCP Transport** | Simple, built-in NestJS support, low latency for sync requests |
| **API Gateway Pattern** | Single entry point, decouples clients from internal services |
| **Shared Database** | Simplifies demo; production would use database-per-service |
| **UUIDs** | No sequential ID exposure, works in distributed systems |

## Production Considerations

- Replace TCP with message broker (RabbitMQ/Kafka) for reliability
- Use database-per-service pattern
- Add authentication/authorization middleware
- Implement circuit breakers and retries
- Use service discovery (Consul/Kubernetes)
- Add request validation with class-validator
