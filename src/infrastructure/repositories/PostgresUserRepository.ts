import { NodePgDatabase } from "drizzle-orm/node-postgres";
import { User } from "../../domain/entities/User";
import { UserRepository } from "../../domain/interfaces/UserRepository";
import { users } from "../database/schema";
import { eq } from "drizzle-orm";
import * as schema from "../database/schema";

export class PostgresUserRepository implements UserRepository {
  constructor(private db: NodePgDatabase<typeof schema>) {}

  async save(user: User): Promise<void> {
    await this.db.insert(users).values({
      id: user.id,
      name: user.name,
      email: user.email,
      password: user.password,
      role: user.role, // Added role field
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const result = await this.db.select().from(users).where(eq(users.email, email)).limit(1);
    if (result.length === 0) return null;
    const row = result[0];
    return new User(row.id, row.name, row.email, row.password, row.role, row.createdAt);
  }

  async findById(id: string): Promise<User | null> {
    const result = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
    if (result.length === 0) return null;
    const row = result[0];
    return new User(row.id, row.name, row.email, row.password, row.role, row.createdAt);
  }
}
