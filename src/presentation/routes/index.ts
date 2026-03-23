import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { DeviceController } from "../controllers/DeviceController";
import { TelemetryController } from "../controllers/TelemetryController";
import { authMiddleware, authorizeRole } from "../middleware/auth";
import { RegisterUser } from "../../application/use-cases/RegisterUser";
import { LoginUser } from "../../application/use-cases/LoginUser";
import { RegisterDevice } from "../../application/use-cases/RegisterDevice";
import { GetDevices } from "../../application/use-cases/GetDevices";
import { GetDeviceById } from "../../application/use-cases/GetDeviceById";
import { GetTelemetry } from "../../application/use-cases/GetTelemetry";
import { PostgresUserRepository } from "../../infrastructure/repositories/PostgresUserRepository";
import { PostgresDeviceRepository } from "../../infrastructure/repositories/PostgresDeviceRepository";
import { PostgresTelemetryRepository } from "../../infrastructure/repositories/PostgresTelemetryRepository";
import { db } from "../../infrastructure/database/PostgresConnection";
import { MqttService } from "../../infrastructure/mqtt/MqttService";

export const createRoutes = (mqttService?: MqttService) => {
  const router = Router();

  // Repositories
  const userRepository = new PostgresUserRepository(db);
  const deviceRepository = new PostgresDeviceRepository(db);
  const telemetryRepository = new PostgresTelemetryRepository(db);

  // Use Cases
  const registerUserUseCase = new RegisterUser(userRepository);
  const loginUserUseCase = new LoginUser(userRepository);
  const registerDeviceUseCase = new RegisterDevice(deviceRepository, mqttService);
  const getDevicesUseCase = new GetDevices(deviceRepository);
  const getDeviceByIdUseCase = new GetDeviceById(deviceRepository);
  const getTelemetryUseCase = new GetTelemetry(telemetryRepository);

  // Controllers
  const authController = new AuthController(registerUserUseCase, loginUserUseCase);
  const deviceController = new DeviceController(registerDeviceUseCase, getDevicesUseCase, getDeviceByIdUseCase);
  const telemetryController = new TelemetryController(getTelemetryUseCase);

  // Auth Routes
  router.post("/auth/register", (req, res, next) => authController.register(req, res, next));
  router.post("/auth/login", (req, res, next) => authController.login(req, res, next));

  // Protected Routes
  // Only admins can register devices
  router.post("/devices", authMiddleware, authorizeRole(["admin"]), (req, res, next) => deviceController.register(req, res, next));
  
  // Both admins and users can view devices and telemetry
  router.get("/devices", authMiddleware, authorizeRole(["admin", "user"]), (req, res, next) => deviceController.getAll(req, res, next));
  router.get("/devices/:id", authMiddleware, authorizeRole(["admin", "user"]), (req, res, next) => deviceController.getById(req, res, next));
  router.get("/telemetry", authMiddleware, authorizeRole(["admin", "user"]), (req, res, next) => telemetryController.getByDevice(req, res, next));

  return router;
};
