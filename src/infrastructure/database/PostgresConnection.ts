import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "./schema";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool, { schema });

export const connectDB = async () => {
  try {
    await pool.connect();
    console.log("PostgreSQL connected via Drizzle");
  } catch (err) {
    console.error("Database connection error:", err);
    process.exit(1);
  }
};
