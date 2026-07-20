import { Sequelize } from "sequelize";

const env = process.env.NODE_ENV || "development";
const config = require("./config.js")[env];

/**
 * Database Connection Singleton
 * Creates a single Sequelize instance for the entire application
 */
class Database {
  private static instance: Sequelize;

  private constructor() {}

  public static getInstance(): Sequelize {
    if (!Database.instance) {
      Database.instance = new Sequelize({
        database: config.database,
        username: config.username,
        password: config.password,
        host: config.host,
        port: config.port,
        dialect: config.dialect,
        logging: config.logging,
        pool: config.pool,
        dialectOptions: config.dialectOptions,
      });

      // Test connection
      Database.instance
        .authenticate()
        .then(() => {
          console.log("✅ Database connection established successfully.");
        })
        .catch((error) => {
          console.error("❌ Unable to connect to the database:", error);
        });
    }

    return Database.instance;
  }

  public static async closeConnection(): Promise<void> {
    if (Database.instance) {
      await Database.instance.close();
      console.log("Database connection closed.");
    }
  }
}

export const sequelize = Database.getInstance();
export default sequelize;
