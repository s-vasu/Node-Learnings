import { Sequelize, Dialect } from 'sequelize';
import * as dotenv from 'dotenv';

dotenv.config();

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'crud_poc',
  dialect: 'mysql' as Dialect,
  logging: false,
};

const sequelize = new Sequelize(config.database, config.username, config.password, {
  host: config.host,
  port: config.port,
  dialect: config.dialect,
  logging: config.logging,
});

export default sequelize;

export const testConnection = async (): Promise<boolean> => {
  try {
    await sequelize.authenticate();
    console.log('MySQL connected successfully');
    await sequelize.sync({ force: false }); // Don't drop data
    return true;
  } catch (error) {
    console.error('DB connection failed:', error);
    return false;
  }
};

