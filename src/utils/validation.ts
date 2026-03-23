import { z } from "zod";

export const telemetryPayloadSchema = z.object({
  deviceId: z.string().uuid(), // Injected from MqttService topic matching
  value: z.number(), // Generic value replaces temperature and humidity
  timestamp: z.number(), // Unix timestamp in ms
});

export type TelemetryPayload = z.infer<typeof telemetryPayloadSchema>;
