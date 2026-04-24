import express from 'express';
import dotenv from 'dotenv';
import connectDB from './db/dbConnection.js';
import rootRoutes from './routes/rootRoutes.js';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', rootRoutes);

// app.get('/', (req, res) => {
//   res.send('Hello World!');
// });

// Start server with database connection
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();


