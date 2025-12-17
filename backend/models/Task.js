const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const Task = sequelize.define("Task", {
  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  description: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  status: {
    type: DataTypes.ENUM("pending", "in-progress", "done"),
    allowNull: true,
    defaultValue: "pending",
  },
  dueDate: {
    type: DataTypes.DATE,
    allowNull: true,
  },
});


module.exports = Task;
