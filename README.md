# IoT Telemetry Backend

A complete, production-ready IoT Telemetry Backend built with Clean Architecture, Node.js, TypeScript, Express, PostgreSQL (Drizzle ORM), MQTT, and JWT Authentication.

## Tech Stack
- **Node.js** with **TypeScript**
- **Express.js** (Presentation Layer)
- **PostgreSQL** with **Drizzle ORM** (Infrastructure Layer)
- **MQTT** (Telemetry ingestion)
- **JWT Authentication** (Security)
- **Zod** (Validation)
- **Helmet** & **CORS** (Security)

## Project Structure
```text
src/
├── domain/            # Business entities and repository interfaces
│   ├── entities/
│   └── interfaces/
├── application/       # Pure business logic (use cases)
│   └── use-cases/
├── infrastructure/    # Database, MQTT, and Repo implementations
│   ├── database/
│   ├── mqtt/
│   └── repositories/
├── presentation/      # Express controllers, routes, and middleware
│   ├── controllers/
│   ├── routes/
│   └── middleware/
├── config/            # App configuration
├── utils/             # Helpers, validation schemas, seeders, and simulators
└── app.ts             # Main entry point
```

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file based on `.env.example`:
```bash
PORT=5000
DATABASE_URL=postgres://your_user:your_password@localhost:5432/iot_telemetry
JWT_SECRET=your_jwt_secret
MQTT_BROKER_URL=mqtt://localhost:1883
```

### 3. Database Setup (Migrations)
Drizzle ORM is used to manage the schema. Run the following to push the schema to your DB:
```bash
npm run db:push
```

### 4. Seed Initial Data
Creates a sample admin user and a device for testing:
```bash
npm run db:seed
```

### 5. Run the Server
```bash
npm run dev
```

### 6. Run the MQTT Simulator (Optional)
Publishes fake telemetry data periodically:
```bash
npm run simulator
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate and get a JWT token

### Devices (Protected)
- `POST /api/devices` - Register a new IoT device
- `GET /api/devices` - List all registered devices

### Telemetry (Protected)
- `GET /api/telemetry?deviceId=<UUID>&from=<ISO_DATE>&to=<ISO_DATE>` - Retrieve telemetry for a specific device

## Architecture Overview
This project follows **Clean Architecture** principles to ensure modularity, scalability, and testability:
1. **Domain Layer**: Contains the core business entities and the repository interfaces. It has no dependencies.
2. **Application Layer**: Contains use cases that implement specific business workflows. It depends only on the Domain Layer.
3. **Infrastructure Layer**: Implements the repository interfaces using Drizzle ORM and handles external services like MQTT.
4. **Presentation Layer**: The external-facing part of the app (Express.js) that handles HTTP requests and calls application use cases.
