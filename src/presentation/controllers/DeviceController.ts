import { Request, Response, NextFunction } from "express";
import { RegisterDevice } from "../../application/use-cases/RegisterDevice";
import { GetDevices } from "../../application/use-cases/GetDevices";
import { GetDeviceById } from "../../application/use-cases/GetDeviceById";

export class DeviceController {
  constructor(
    private registerDeviceUseCase: RegisterDevice,
    private getDevicesUseCase: GetDevices,
    private getDeviceByIdUseCase: GetDeviceById
  ) {}

  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const { name, unit, status } = req.body;
      if (!name || !unit) {
        return res.status(400).json({ success: false, message: "Name and Unit are required" });
      }

      const device = await this.registerDeviceUseCase.execute({ name, unit, status });
      res.status(201).json({ success: true, data: device });
    } catch (err) {
      next(err);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const devices = await this.getDevicesUseCase.execute();
      res.status(200).json({ success: true, data: devices });
    } catch (err) {
      next(err);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const device = await this.getDeviceByIdUseCase.execute(id);
      if (!device) {
        return res.status(404).json({ success: false, message: "Device not found" });
      }
      res.status(200).json({ success: true, data: device });
    } catch (err) {
      next(err);
    }
  }
}
