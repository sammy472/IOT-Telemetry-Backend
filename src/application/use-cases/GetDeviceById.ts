import { Device } from "../../domain/entities/Device";
import { DeviceRepository } from "../../domain/interfaces/DeviceRepository";

export class GetDeviceById {
  constructor(private deviceRepository: DeviceRepository) {}

  async execute(id: string): Promise<Device | null> {
    return await this.deviceRepository.findById(id);
  }
}
