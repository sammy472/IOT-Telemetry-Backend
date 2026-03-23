import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { Device } from "../../domain/entities/Device";
import { DeviceRepository } from "../../domain/interfaces/DeviceRepository";
import { devices } from "../database/schema";
import { eq } from "drizzle-orm";
import * as schema from "../database/schema";

export class PostgresDeviceRepository implements DeviceRepository {
  constructor(private db: NodePgDatabase<typeof schema>) {}

  async save(device: Device): Promise<void> {
    await this.db.insert(devices).values({
      id: device.id,
      name: device.name,
      unit: device.unit, // New field
      status: device.status,
    });
  }

  async findById(id: string): Promise<Device | null> {
    const result = await this.db.select().from(devices).where(eq(devices.id, id)).limit(1);
    if (result.length === 0) return null;
    const row = result[0];
    return new Device(row.id, row.name, row.unit, row.status, row.createdAt);
  }

  async findByName(name: string): Promise<Device | null> {
    const result = await this.db.select().from(devices).where(eq(devices.name, name)).limit(1);
    if (result.length === 0) return null;
    const row = result[0];
    return new Device(row.id, row.name, row.unit, row.status, row.createdAt);
  }

  async findAll(): Promise<Device[]> {
    const result = await this.db.select().from(devices);
    return result.map((row) => new Device(row.id, row.name, row.unit, row.status, row.createdAt));
  }
}
