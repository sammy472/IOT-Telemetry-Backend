import { Telemetry } from "../entities/Telemetry";

export interface TelemetryWithDevice extends Telemetry {
  deviceName: string;
  unit: string;
}

export interface TelemetryRepository {
  save(telemetry: Telemetry): Promise<void>;
  findByDeviceId(
    deviceId: string,
    from?: Date,
    to?: Date
  ): Promise<TelemetryWithDevice[]>; // Includes device info
}
