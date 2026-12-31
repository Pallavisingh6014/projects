import 'dotenv/config';
import app from './app.js';
import connectDatabase from './config/database.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDatabase();

    app.listen(PORT, (error) => {
      if (error) {
        console.error('Could not start server:', error.message);
        process.exit(1);
      }
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Startup failed:', error.message);
    process.exit(1);
  }
}

startServer();