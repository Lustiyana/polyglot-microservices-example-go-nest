<!-- @format -->

# Polyglot Architecture Microservices dengan NestJS dan Go (Tanpa Database)

## Pengantar

**Yang akan dibuat:**

- **User Service** dengan NestJS - mengelola data user
- **Product Service** dengan Go - mengelola data produk
- **API Gateway** dengan NestJS - sebagai entry point
- Komunikasi menggunakan **gRPC**

## Arsitektur Sistem

```
┌─────────────┐
│   Client    │
└──────┬──────┘
       │
       ▼
┌─────────────────┐
│  API Gateway    │ (NestJS)
│   Port: 3000    │
└────────┬────────┘
         │
    ┌────┴─────┐
    ▼          ▼
┌─────────┐  ┌──────────┐
│  User   │  │ Product  │
│ Service │  │ Service  │
│(NestJS) │  │  (Go)    │
│Port:5001│  │Port:5002 │
└─────────┘  └──────────┘
```

## Prasyarat

- Node.js 18+
- Go 1.21+
- npm atau yarn

## 1. Setup User Service (NestJS)

### Instalasi

```bash
# Buat project NestJS
git clone https://github.com/Lustiyana/polyglot-microservices-example-go-nest

# Install user service (nest.js)
cd user-service
npm install

# Install product service (go)
cd product-service
make setup
make run

# Install API gateway
cd api-gateway
npm install
```

### Struktur Folder

```
user-service/
├── proto/
│   └── user.proto
├── src/
│   ├── users/
│   │   ├── users.controller.ts
│   │   ├── users.service.ts
│   │   └── users.module.ts
│   ├── app.module.ts
│   └── main.ts
└── package.json
```

### Struktur Folder

```
product-service/
├── proto/
│   └── product.proto
├── internal/
│   └── service/
│       └── product.go
├── cmd/
│   └── server/
│       └── main.go
├── go.mod
└── go.sum
```

### Struktur Folder

```
api-gateway/
├── proto/
│   ├── user.proto (copy dari user-service)
│   └── product.proto (copy dari product-service)
├── src/
│   ├── gateway/
│   │   ├── gateway.controller.ts
│   │   └── gateway.module.ts
│   ├── app.module.ts
│   └── main.ts
└── package.json
```

## 4. Menjalankan Aplikasi

### Terminal 1 - User Service

```bash
cd user-service
npm run start
```

### Terminal 2 - Product Service

```bash
cd product-service
go run cmd/server/main.go
```

### Terminal 3 - API Gateway

```bash
cd api-gateway
npm run start
```

## 5. Testing dengan cURL

### User Endpoints

```bash
# Get all users
curl http://localhost:3000/api/users

# Create user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Williams",
    "email": "alice@example.com",
    "age": 28
  }'

# Get specific user (gunakan ID dari response sebelumnya)
curl http://localhost:3000/api/users/{user-id}

# Update user
curl -X PUT http://localhost:3000/api/users/{user-id} \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice.j@example.com",
    "age": 29
  }'

# Delete user
curl -X DELETE http://localhost:3000/api/users/{user-id}
```

### Product Endpoints

```bash
# Get all products
curl http://localhost:3000/api/products

# Create product
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Monitor",
    "description": "27-inch 4K monitor",
    "price": 299.99,
    "stock": 30
  }'

# Get specific product
curl http://localhost:3000/api/products/{product-id}

# Update product
curl -X PUT http://localhost:3000/api/products/{product-id} \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Monitor",
    "description": "27-inch 4K Gaming Monitor",
    "price": 349.99,
    "stock": 25
  }'

# Delete product
curl -X DELETE http://localhost:3000/api/products/{product-id}
```

## 6. Keuntungan Arsitektur Ini

### Polyglot Benefits

- **NestJS**: Cocok untuk business logic kompleks, type-safe dengan TypeScript
- **Go**: High performance, concurrency yang bagus, memory efficient

### Microservices Benefits

- **Scalability**: Setiap service dapat di-scale secara independen
- **Isolation**: Jika satu service down, yang lain tetap berjalan
- **Technology Freedom**: Pilih teknologi terbaik untuk setiap use case
- **Team Autonomy**: Tim berbeda dapat bekerja pada service berbeda

## 7. Best Practices

1. **Error Handling**: Implementasi proper error handling di setiap service
2. **Logging**: Gunakan structured logging untuk debugging
3. **Versioning**: Version proto files Anda (v1, v2, dll)
4. **Documentation**: Dokumentasi API dengan OpenAPI/Swagger
5. **Health Checks**: Implementasi health check endpoints
6. **Monitoring**: Setup monitoring untuk setiap service

## 8. Next Steps

Setelah mahir dengan konsep dasar ini, Anda bisa:

- Tambahkan database (PostgreSQL, MongoDB)
- Implementasi authentication & authorization
- Setup message broker (RabbitMQ, Kafka)
- Containerize dengan Docker
- Setup orchestration dengan Kubernetes
- Implementasi circuit breaker pattern
- Tambahkan distributed tracing
- Setup API documentation dengan Swagger
