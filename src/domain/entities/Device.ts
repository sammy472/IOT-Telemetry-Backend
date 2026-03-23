export class Device {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly unit: string, // Added unit field
    public readonly status: string,
    public readonly created_at?: Date
  ) {}
}
