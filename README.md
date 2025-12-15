# Wallet Service API

A simple wallet service built with NestJS that allows you to create wallets, fund them, transfer funds between wallets, and retrieve wallet details with transaction history.

## Features

- ✅ Create wallets with USD currency
- ✅ Fund wallets with positive amounts
- ✅ Transfer funds between wallets
- ✅ Fetch wallet details with transaction history
- ✅ Input validation and error handling
- ✅ Swagger/OpenAPI documentation
- ✅ In-memory storage (perfect for testing)

## Tech Stack

- **NestJS** - Progressive Node.js framework
- **TypeScript** - Type-safe JavaScript
- **class-validator** - Decorator-based validation
- **class-transformer** - Object transformation
- **@nestjs/swagger** - API documentation
- **uuid** - UUID generation

## Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run start:dev
   ```

   The application will start on `http://localhost:3020`

3. **Access Swagger Documentation:**
   Once the server is running, visit:
   ```
   http://localhost:3020/api
   ```

   The Swagger UI provides:
   - Interactive API documentation
   - Request/response examples
   - Try-it-out functionality to test endpoints directly

## API Endpoints: check postman_collection.json

### 1. Create Wallet
- **POST** `/wallets`
- **Description:** Creates a new wallet with USD currency and zero balance
- **Request Body:**
  ```json
  {
    "currency": "USD"  // Optional, defaults to USD
  }
  ```
- **Response:** Returns the created wallet with ID, currency, and balance

### 2. Fund Wallet
- **POST** `/wallets/:id/fund`
- **Description:** Adds a positive amount to the wallet balance
- **Path Parameters:**
  - `id` - Wallet ID (UUID)
- **Request Body:**
  ```json
  {
    "amount": 100.50  // Must be positive and >= 0.01
  }
  ```
- **Response:** Returns the updated wallet with new balance

### 3. Transfer Between Wallets
- **POST** `/wallets/:id/transfer`
- **Description:** Transfers funds from the specified wallet to another wallet
- **Path Parameters:**
  - `id` - Sender wallet ID (UUID)
- **Request Body:**
  ```json
  {
    "receiverWalletId": "123e4567-e89b-12d3-a456-426614174001",
    "amount": 50.25  // Must be positive and >= 0.01
  }
  ```
- **Response:** Returns both sender and receiver wallets with updated balances
- **Validations:**
  - Prevents negative balances
  - Validates sender and receiver wallets exist
  - Handles insufficient balance errors
  - Prevents transferring to the same wallet

### 4. Fetch Wallet Details
- **GET** `/wallets/:id`
- **Description:** Retrieves wallet information and transaction history
- **Path Parameters:**
  - `id` - Wallet ID (UUID)
- **Response:** Returns wallet details with full transaction history

## Example Usage

### Step 1: Create a Wallet
```bash
curl -X POST http://localhost:3020/wallets \
  -H "Content-Type: application/json" \
  -d '{"currency": "USD"}'
```

Response:
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "currency": "USD",
  "balance": 0,
  "createdAt": "2024-01-15T10:30:00.000Z",
  "updatedAt": "2024-01-15T10:30:00.000Z"
}
```

### Step 2: Fund the Wallet
```bash
curl -X POST http://localhost:3020/wallets/123e4567-e89b-12d3-a456-426614174000/fund \
  -H "Content-Type: application/json" \
  -d '{"amount": 100.50}'
```

### Step 3: Create Another Wallet and Transfer
```bash
# Create second wallet
curl -X POST http://localhost:3020/wallets \
  -H "Content-Type: application/json" \
  -d '{}'

# Transfer funds (replace IDs with actual wallet IDs)
curl -X POST http://localhost:3020/wallets/{sender-id}/transfer \
  -H "Content-Type: application/json" \
  -d '{
    "receiverWalletId": "{receiver-id}",
    "amount": 50.25
  }'
```

### Step 4: Get Wallet Details
```bash
curl http://localhost:3020/wallets/123e4567-e89b-12d3-a456-426614174000
```

## Error Handling

The API returns meaningful error responses:

- **400 Bad Request:** Invalid input, insufficient balance, or validation errors
- **404 Not Found:** Wallet not found
- **422 Unprocessable Entity:** Validation errors (from class-validator)

Example error response:
```json
{
  "statusCode": 400,
  "message": "Insufficient balance. Current balance: 10, Requested amount: 50",
  "error": "Bad Request"
}
```

## Validation Rules

- **Amount:** Must be a positive number >= 0.01
- **Wallet ID:** Must be a valid UUID v4
- **Currency:** Currently only "USD" is supported
- **Transfer:** Cannot transfer to the same wallet

## Assumptions Made

1. **Currency:** Only USD is supported. The currency field is included for future extensibility but currently defaults to USD.

2. **In-Memory Storage:** Data is stored in memory and will be lost when the server restarts. This is acceptable for the take-home test but would need to be replaced with a database (PostgreSQL, MongoDB, etc.) in production.

3. **Transaction Atomicity:** Transfers are performed atomically in memory. In production, this would require database transactions to ensure data consistency.

4. **Idempotency:** Not implemented in this version, but would be important for production to prevent duplicate operations.

5. **Decimal Precision:** JavaScript numbers are used for amounts. In production, consider using a decimal library (like `decimal.js`) or storing amounts as integers (cents) to avoid floating-point precision issues.

6. **Authentication/Authorization:** Not implemented. In production, you would need:
   - User authentication (JWT, OAuth, etc.)
   - Authorization to ensure users can only access their own wallets
   - API rate limiting

7. **Concurrency:** The current implementation doesn't handle concurrent requests to the same wallet. In production, you'd need:
   - Database-level locking
   - Optimistic or pessimistic locking strategies
   - Queue system for high-volume transfers

## Project Structure

```
src/
├── wallet/
│   ├── dto/                    # Data Transfer Objects for validation
│   │   ├── create-wallet.dto.ts
│   │   ├── fund-wallet.dto.ts
│   │   ├── transfer-wallet.dto.ts
│   │   └── wallet-response.dto.ts
│   ├── entities/               # Domain entities
│   │   ├── wallet.entity.ts
│   │   └── transaction.entity.ts
│   ├── exceptions/             # Custom exceptions
│   │   └── wallet.exceptions.ts
│   ├── wallet.controller.ts    # HTTP endpoints
│   ├── wallet.service.ts       # Business logic
│   ├── wallet-storage.service.ts  # In-memory storage
│   └── wallet.module.ts        # Module definition
├── app.module.ts               # Root module
└── main.ts                     # Application entry point
```

## Testing

Run unit tests:
```bash
npm test
```

Run e2e tests:
```bash
npm run test:e2e
```

## Building for Production

```bash
npm run build
npm run start:prod
```

## How This System Would Scale in Production

### 1. **Database Layer**
   - Replace in-memory storage with PostgreSQL or MongoDB
   - Use database transactions for atomic operations
   - Implement proper indexing on wallet IDs and transaction timestamps
   - Consider read replicas for scaling reads

### 2. **Caching**
   - Use Redis for frequently accessed wallet balances
   - Cache transaction history with TTL
   - Implement cache invalidation strategies

### 3. **Concurrency & Locking**
   - Use database row-level locking for transfers
   - Implement optimistic locking with version numbers
   - Consider using distributed locks (Redis) for high-concurrency scenarios

### 4. **Idempotency**
   - Add idempotency keys to fund/transfer operations
   - Store idempotency keys in Redis or database
   - Return same response for duplicate requests

### 5. **Message Queue**
   - Use RabbitMQ or AWS SQS for asynchronous processing
   - Queue transfer operations to handle high volume
   - Implement retry mechanisms for failed operations

### 6. **API Gateway & Rate Limiting**
   - Implement rate limiting per user/IP
   - Use API gateway (Kong, AWS API Gateway) for routing
   - Add request throttling

### 7. **Security**
   - Add authentication (JWT tokens)
   - Implement authorization (users can only access their wallets)
   - Add request signing for external API calls
   - Implement audit logging for all transactions

### 8. **Microservices Architecture**
   - Split into separate services: Wallet Service, Transaction Service, Notification Service
   - Use event-driven architecture with message brokers
   - Implement service-to-service communication (gRPC, REST)

### 9. **Data Consistency**
   - Use Saga pattern for distributed transactions
   - Implement eventual consistency where appropriate
   - Add reconciliation jobs to detect and fix inconsistencies

## License

This project is part of a take-home assessment for Novacrust.
