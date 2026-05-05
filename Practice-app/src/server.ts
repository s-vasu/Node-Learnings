import app, { port } from './app';
import { sequelize, testConnection } from './models';
import './models'; // Import to register models

const startServer = async () => {
  try {
    const dbOk = await testConnection();
    if (!dbOk) {
      console.error('DB connection failed. Check .env');
      process.exit(1);
    }
    app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
      console.log(`Users: http://localhost:${port}/users`);
      console.log(`Products: http://localhost:${port}/products`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();

export default app;

