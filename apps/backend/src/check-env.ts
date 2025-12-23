import { db } from "./db";
import { sql } from "drizzle-orm";
import { URL } from "url";

console.log("Checking Environment Variables...");
console.log("POSTGRES_URL:", process.env.POSTGRES_URL ? "Present" : "Missing");

if (process.env.POSTGRES_URL) {
  try {
    const dbUrl = new URL(process.env.POSTGRES_URL);
    console.log(`DB Host: ${dbUrl.hostname}`);
    console.log(`DB Port: ${dbUrl.port}`);
  } catch (e) {
    console.log("Invalid POSTGRES_URL format:", e);
  }
}

console.log("\nChecking Database Connection...");
try {
  const result = await db.execute(sql`SELECT 1`);
  console.log("Database Connection: Success", result);
} catch (error) {
  console.error("Database Connection: Failed");
  // @ts-ignore
  if (error.code) console.error("Error Code:", error.code);
}
process.exit(0);