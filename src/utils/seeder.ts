import { db, connectDB } from "../infrastructure/database/PostgresConnection";
import { users, devices } from "../infrastructure/database/schema";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";
import dotenv from "dotenv";

dotenv.config();

const seed = async () => {
  try {
    await connectDB();
    console.log("Seeding started...");

    // Create Sample Admin User
    const adminPassword = await bcrypt.hash("admin123", 10);
    await db.insert(users).values({
      id: randomUUID(),
      name: "Admin User",
      email: "admin@example.com",
      password: adminPassword,
      role: "admin", // Explicitly set as admin
    }).onConflictDoNothing();
    console.log("Sample admin user created (if not exists)");

    // Create Sample Regular User
    const userPassword = await bcrypt.hash("user123", 10);
    await db.insert(users).values({
      id: randomUUID(),
      name: "Regular User",
      email: "user@example.com",
      password: userPassword,
      role: "user", // Explicitly set as user
    }).onConflictDoNothing();
    console.log("Sample regular user created (if not exists)");

    // Create Sample Devices
    const deviceId = "550e8400-e29b-41d4-a716-446655440000";
    await db.insert(devices).values({
      id: deviceId,
      name: "temperature",
      unit: "°C",
      status: "online",
    }).onConflictDoNothing();
    console.log("Sample device 'temperature' created (if not exists)");

    await db.insert(devices).values({
      id: randomUUID(),
      name: "humidity",
      unit: "%",
      status: "online",
    }).onConflictDoNothing();
    console.log("Sample device 'humidity' created (if not exists)");

    console.log("Seeding completed successfully");
    process.exit(0);
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exit(1);
  }
};

seed();
