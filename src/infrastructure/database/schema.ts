import { pgTable, uuid, text, timestamp, serial, doublePrecision, index } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: uuid("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  role: text("role").notNull().default("user"), // New role field: 'admin' or 'user'
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const devices = pgTable("devices", {
  id: uuid("id").primaryKey(),
  name: text("name").notNull().unique(),
  unit: text("unit").notNull(),
  status: text("status").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const telemetry = pgTable("telemetry", {
  id: serial("id").primaryKey(),
  deviceId: uuid("device_id").references(() => devices.id).notNull(),
  value: doublePrecision("value").notNull(),
  timestamp: timestamp("timestamp").notNull(),
}, (table) => {
  return {
    deviceTimestampIdx: index("idx_telemetry_device_timestamp").on(table.deviceId, table.timestamp),
  };
});
