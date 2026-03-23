export class Telemetry {
  constructor(
    public readonly id: number | undefined,
    public readonly device_id: string,
    public readonly value: number, // Generic value replaces temperature and humidity
    public readonly timestamp: Date
  ) {}
}
