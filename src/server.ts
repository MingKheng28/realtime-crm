import 'dotenv/config';

import app from './app';
import { prisma } from './libs/prisma';

const PORT = process.env.PORT || 3000;

const start_server = async (): Promise<void> => {
  try {
    await prisma.$connect();

    console.log('Database connected successfully');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error('Database connection failed:', error);

    process.exit(1);
  }
};

void start_server();