import { TelemetryRepository } from "../../domain/interfaces/TelemetryRepository";

export class GetTelemetry {
  constructor(private telemetryRepository: TelemetryRepository) {}

  async execute(deviceId: string, from?: string, to?: string): Promise<any[]> {
    const fromDate = from ? new Date(from) : undefined;
    const toDate = to ? new Date(to) : undefined;
    return await this.telemetryRepository.findByDeviceId(deviceId, fromDate, toDate);
  }
}
