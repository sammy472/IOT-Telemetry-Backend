import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { Telemetry } from "../../domain/entities/Telemetry";
import { TelemetryRepository, TelemetryWithDevice } from "../../domain/interfaces/TelemetryRepository";
import { telemetry, devices } from "../database/schema";
import { eq, and, gte, lte, desc } from "drizzle-orm";
import * as schema from "../database/schema";

export class PostgresTelemetryRepository implements TelemetryRepository {
  constructor(private db: NodePgDatabase<typeof schema>) {}

  async save(t: Telemetry): Promise<void> {
    await this.db.insert(telemetry).values({
      deviceId: t.device_id,
      value: t.value,
      timestamp: t.timestamp,
    });
  }

  async findByDeviceId(deviceId: string, from?: Date, to?: Date): Promise<TelemetryWithDevice[]> {
    let conditions = [eq(telemetry.deviceId, deviceId)];

    if (from) {
      conditions.push(gte(telemetry.timestamp, from));
    }
    if (to) {
      conditions.push(lte(telemetry.timestamp, to));
    }

    const result = await this.db
      .select({
        id: telemetry.id,
        deviceId: telemetry.deviceId,
        value: telemetry.value,
        timestamp: telemetry.timestamp,
        deviceName: devices.name,
        unit: devices.unit,
      })
      .from(telemetry)
      .innerJoin(devices, eq(telemetry.deviceId, devices.id))
      .where(and(...conditions))
      .orderBy(desc(telemetry.timestamp));

    return result.map(
      (row) => ({
        id: row.id,
        device_id: row.deviceId,
        value: row.value,
        timestamp: row.timestamp,
        deviceName: row.deviceName,
        unit: row.unit,
      })
    );
  }
}
