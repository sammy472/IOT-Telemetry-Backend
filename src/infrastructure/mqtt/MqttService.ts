import mqtt from "mqtt";
import { SaveTelemetry } from "../../application/use-cases/SaveTelemetry";
import { telemetryPayloadSchema } from "../../utils/validation";
import { DeviceRepository } from "../../domain/interfaces/DeviceRepository";

export class MqttService {
  private client: mqtt.MqttClient | null = null;

  constructor(
    private saveTelemetryUseCase: SaveTelemetry,
    private deviceRepository: DeviceRepository,
    private brokerUrl: string
  ) {}

  public async connect(): Promise<void> {
    this.client = mqtt.connect(this.brokerUrl);

    this.client.on("connect", async () => {
      console.log("Connected to MQTT broker");
      
      // On startup, subscribe to all existing device topics
      const allDevices = await this.deviceRepository.findAll();
      for (const device of allDevices) {
        this.subscribeToTopic(device.name);
      }
    });

    this.client.on("message", async (topic, message) => {
      try {
        const payload = JSON.parse(message.toString());
        
        // Find device by topic name (which is the device name)
        const device = await this.deviceRepository.findByName(topic);
        if (!device) {
          console.error(`Received message for unknown device/topic: ${topic}`);
          return;
        }

        // Validate payload (expecting value and timestamp)
        // We'll inject deviceId into the data before validation or handling
        const dataToValidate = {
          ...payload,
          deviceId: device.id
        };

        const validatedData = telemetryPayloadSchema.safeParse(dataToValidate);

        if (!validatedData.success) {
          console.error(`Invalid MQTT payload for ${topic}:`, validatedData.error.errors);
          return;
        }

        await this.saveTelemetryUseCase.execute(validatedData.data);
        console.log(`Telemetry saved for device: ${topic} (${device.id})`);
      } catch (err) {
        console.error("Error processing MQTT message:", err);
      }
    });

    this.client.on("error", (err) => {
      console.error("MQTT client error:", err);
    });
  }

  public subscribeToTopic(topic: string): void {
    if (this.client && this.client.connected) {
      this.client.subscribe(topic, (err) => {
        if (err) {
          console.error(`MQTT subscription error for ${topic}:`, err);
        } else {
          console.log(`Subscribed to topic: ${topic}`);
        }
      });
    }
  }
}
