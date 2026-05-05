import sequelize, { testConnection } from '../config/database';
import User from './User';
import Product from './Product';

// Associations (none for POC)

export { sequelize, testConnection, User, Product };

export default sequelize;
