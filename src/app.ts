import express from "express";
import helmet from "helmet";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import { connectDB, db } from "./infrastructure/database/PostgresConnection";
import { createRoutes } from "./presentation/routes";
import { errorHandler } from "./presentation/middleware/errorHandler";
import { MqttService } from "./infrastructure/mqtt/MqttService";
import { SaveTelemetry } from "./application/use-cases/SaveTelemetry";
import { PostgresTelemetryRepository } from "./infrastructure/repositories/PostgresTelemetryRepository";
import { PostgresDeviceRepository } from "./infrastructure/repositories/PostgresDeviceRepository";

dotenv.config();

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Basic Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: { success: false, message: "Too many requests from this IP, please try again after 15 minutes" },
});
app.use(limiter);

const startServer = async () => {
  try {
    // Database connection
    await connectDB();

    // MQTT Service initialization
    const telemetryRepository = new PostgresTelemetryRepository(db);
    const deviceRepository = new PostgresDeviceRepository(db);
    const saveTelemetryUseCase = new SaveTelemetry(telemetryRepository);
    const mqttService = new MqttService(
      saveTelemetryUseCase, 
      deviceRepository, 
      process.env.MQTT_BROKER_URL || "mqtt://localhost:1883"
    );
    await mqttService.connect();

    // Routes (Pass MQTT service for dynamic subscriptions)
    app.use("/api", createRoutes(mqttService));

    // Global Error Handler
    app.use(errorHandler);

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
};

startServer();

export default app;
