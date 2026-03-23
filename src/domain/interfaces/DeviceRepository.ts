import { Device } from "../entities/Device";

export interface DeviceRepository {
  save(device: Device): Promise<void>;
  findById(id: string): Promise<Device | null>;
  findByName(name: string): Promise<Device | null>; // Needed for MQTT topic matching
  findAll(): Promise<Device[]>;
}
