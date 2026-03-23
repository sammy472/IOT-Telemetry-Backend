import { Device } from "../../domain/entities/Device";
import { DeviceRepository } from "../../domain/interfaces/DeviceRepository";
import { randomUUID } from "crypto";

export interface MqttSubscriber {
  subscribeToTopic(topic: string): void;
}

export class RegisterDevice {
  constructor(
    private deviceRepository: DeviceRepository,
    private mqttSubscriber?: MqttSubscriber // Optional subscriber interface
  ) {}

  async execute(data: any): Promise<Device> {
    const { name, unit, status } = data;
    
    // Check if device name already exists (since it's our topic)
    const existing = await this.deviceRepository.findByName(name);
    if (existing) {
      throw new Error(`Device with name "${name}" already exists`);
    }

    const device = new Device(randomUUID(), name, unit, status || "offline");
    await this.deviceRepository.save(device);
    
    // Trigger MQTT subscription if subscriber is provided
    if (this.mqttSubscriber) {
      this.mqttSubscriber.subscribeToTopic(name);
    }

    return device;
  }
}
