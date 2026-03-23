import { DeviceRepository } from "../../domain/interfaces/DeviceRepository";

export class GetDevices {
  constructor(private deviceRepository: DeviceRepository) {}

  async execute(): Promise<any[]> {
    return await this.deviceRepository.findAll();
  }
}
