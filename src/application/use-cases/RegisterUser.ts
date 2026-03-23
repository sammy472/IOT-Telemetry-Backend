import { User } from "../../domain/entities/User";
import { UserRepository } from "../../domain/interfaces/UserRepository";
import { randomUUID } from "crypto";
import bcrypt from "bcrypt";

export class RegisterUser {
  constructor(private userRepository: UserRepository) {}

  async execute(data: any): Promise<void> {
    const { name, email, password, role } = data;
    const existingUser = await this.userRepository.findByEmail(email);
    if (existingUser) {
      throw new Error("User already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    // Default to 'user' if role is not provided or invalid
    const userRole = role === "admin" ? "admin" : "user";
    
    const user = new User(randomUUID(), name, email, hashedPassword, userRole);
    await this.userRepository.save(user);
  }
}
