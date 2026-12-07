import "dotenv/config";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to create the application database.");
}

const databaseUrlObject = new URL(databaseUrl);
const databaseName = decodeURIComponent(databaseUrlObject.pathname.slice(1));

if (!databaseName) {
  throw new Error("DATABASE_URL must include a PostgreSQL database name.");
}

databaseUrlObject.pathname = "/postgres";
const pool = new Pool({ connectionString: databaseUrlObject.toString() });

try {
  const result = await pool.query(
    "SELECT 1 FROM pg_database WHERE datname = $1",
    [databaseName],
  );

  if (result.rowCount === 0) {
    const quotedDatabaseName = databaseName.replaceAll('"', '""');
    await pool.query(`CREATE DATABASE "${quotedDatabaseName}"`);
    console.log(`Created PostgreSQL database: ${databaseName}`);
  } else {
    console.log(`PostgreSQL database already exists: ${databaseName}`);
  }
} catch (error) {
  if (error.code === "42501") {
    console.error(
      `The PostgreSQL role cannot create databases. Create "${databaseName}" with an admin role, or grant CREATEDB, then rerun this command.`,
    );
  } else {
    console.error(`Could not ensure PostgreSQL database "${databaseName}": ${error.message}`);
  }
  process.exitCode = 1;
} finally {
  await pool.end();
}