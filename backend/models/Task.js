const mongoose = require('mongoose');

/**
 * Task Schema
 * 
 * MySQL Adaptation (Sequelize):
 *   const Task = sequelize.define('Task', {
 *     id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
 *     title: { type: DataTypes.STRING(100), allowNull: false },
 *     description: { type: DataTypes.TEXT, allowNull: false },
 *     status: { type: DataTypes.ENUM('Pending', 'In Progress', 'Completed'), defaultValue: 'Pending' },
 *     userId: { type: DataTypes.INTEGER, allowNull: false, references: { model: 'Users', key: 'id' } },
 *   }, { timestamps: true });
 *   Task.belongsTo(User, { foreignKey: 'userId' });
 *   User.hasMany(Task, { foreignKey: 'userId' });
 */
const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    trim: true,
    minlength: [20, 'Description must be at least 20 characters']
  },
  status: {
    type: String,
    enum: {
      values: ['Pending', 'In Progress', 'Completed'],
      message: 'Status must be Pending, In Progress, or Completed'
    },
    default: 'Pending'
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true
  }
}, {
  timestamps: true
});

// Compound index for efficient querying
taskSchema.index({ userId: 1, status: 1 });
taskSchema.index({ userId: 1, createdAt: -1 });
taskSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Task', taskSchema);
