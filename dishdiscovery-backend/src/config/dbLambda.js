import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

let pool;

export const initializeDb = async () => {
  if (pool) return pool;
  try {
    pool = mysql.createPool({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      waitForConnections: true,
      connectionLimit: 5,
      queueLimit: 0,
    });
    const conn = await pool.getConnection();
    conn.release();
    console.log("✅ MySQL pool initialized");
    return pool;
  } catch (err) {
    console.error("❌ Failed to initialize DB:", err);
    throw err;
  }
};

export const getPool = () => {
  if (!pool)
    throw new Error("Pool not initialized. Call initializeDb() first.");
  return pool;
};
