import { Telemetry } from "../../domain/entities/Telemetry";
import { TelemetryRepository } from "../../domain/interfaces/TelemetryRepository";

export class SaveTelemetry {
  constructor(private telemetryRepository: TelemetryRepository) {}

  async execute(data: any): Promise<void> {
    const { deviceId, value, timestamp } = data;
    const telemetry = new Telemetry(
      undefined,
      deviceId,
      value, // New generic value field
      new Date(timestamp)
    );
    await this.telemetryRepository.save(telemetry);
  }
}
