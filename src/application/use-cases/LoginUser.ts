import { UserRepository } from "../../domain/interfaces/UserRepository";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export class LoginUser {
  constructor(private userRepository: UserRepository) {}

  async execute(data: any): Promise<{ token: string; user: { id: string; name: string; email: string; role: string } }> {
    const { email, password } = data;
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    }

    // Include role in JWT payload
    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role }, 
      process.env.JWT_SECRET!, 
      { expiresIn: "1h" }
    );

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}
