const mongoose = require('mongoose');

/**
 * Connect to MongoDB database.
 * 
 * For MySQL adaptation, replace Mongoose with Sequelize:
 *   const { Sequelize } = require('sequelize');
 *   const sequelize = new Sequelize(process.env.MYSQL_URI);
 *   module.exports = sequelize;
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      // Mongoose 8+ uses these defaults, but explicitly setting for clarity
      autoIndex: true,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
