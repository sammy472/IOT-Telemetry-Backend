import mqtt from "mqtt";
import dotenv from "dotenv";

dotenv.config();

const brokerUrl = process.env.MQTT_BROKER_URL || "mqtt://localhost:1883";

const client = mqtt.connect(brokerUrl);

client.on("connect", () => {
  console.log(`Connected to MQTT broker at ${brokerUrl}`);
  console.log(`Starting multi-device telemetry simulation...`);

  // Simulate Temperature Device
  setInterval(() => {
    const payload = {
      value: 20 + Math.random() * 10,
      timestamp: Date.now(),
    };
    client.publish("temperature", JSON.stringify(payload));
    console.log(`Published to 'temperature': ${JSON.stringify(payload)}`);
  }, 5000);

  // Simulate Humidity Device
  setInterval(() => {
    const payload = {
      value: 40 + Math.random() * 20,
      timestamp: Date.now(),
    };
    client.publish("humidity", JSON.stringify(payload));
    console.log(`Published to 'humidity': ${JSON.stringify(payload)}`);
  }, 7000);
});

client.on("error", (err) => {
  console.error("MQTT client error:", err);
});
