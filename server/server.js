import dotenv from 'dotenv';
dotenv.config();

import app from './app.js';
import { connectDB } from './config/db.js';

let PORT = process.env.PORT || 5000;

async function startServer(portToTry) {
  await connectDB();

  const server = app.listen(portToTry, () => {
    console.log(`[Server] Express server listening at http://localhost:${portToTry}`);
    console.log(`[Swagger Docs] API documentation available at http://localhost:${portToTry}/api-docs`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.warn(`[Server] Port ${portToTry} is in use. Trying port ${portToTry + 1}...`);
      startServer(portToTry + 1);
    } else {
      console.error('[Server] Failed to start server:', err);
    }
  });
}

startServer(Number(PORT));

