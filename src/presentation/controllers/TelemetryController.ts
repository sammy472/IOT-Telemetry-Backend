import { Request, Response, NextFunction } from "express";
import { GetTelemetry } from "../../application/use-cases/GetTelemetry";

export class TelemetryController {
  constructor(private getTelemetryUseCase: GetTelemetry) {}

  async getByDevice(req: Request, res: Response, next: NextFunction) {
    try {
      const { deviceId } = req.query;
      const { from, to } = req.query;

      if (!deviceId) {
        return res.status(400).json({ success: false, message: "Device ID is required" });
      }

      const telemetry = await this.getTelemetryUseCase.execute(
        deviceId as string,
        from as string,
        to as string
      );
      res.status(200).json({ success: true, data: telemetry });
    } catch (err) {
      next(err);
    }
  }
}
