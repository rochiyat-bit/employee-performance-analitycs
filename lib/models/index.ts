import sequelize from "../db/connection";
import User from "./User";
import Employee from "./Employee";
import Department from "./Department";
import PerformanceMetric from "./PerformanceMetric";
import Task from "./Task";
import Goal from "./Goal";
import AIInsight from "./AIInsight";
import Attendance from "./Attendance";

/**
 * Model Associations
 * Defines relationships between different models
 */

// User <-> Employee (One-to-One)
User.hasOne(Employee, {
  foreignKey: "userId",
  as: "employee",
  onDelete: "CASCADE",
});
Employee.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

// Department <-> Employee (One-to-Many)
Department.hasMany(Employee, {
  foreignKey: "departmentId",
  as: "employees",
});
Employee.belongsTo(Department, {
  foreignKey: "departmentId",
  as: "department",
});

// Employee <-> Employee (Self-referencing for Manager-Subordinate)
Employee.hasMany(Employee, {
  foreignKey: "managerId",
  as: "subordinates",
});
Employee.belongsTo(Employee, {
  foreignKey: "managerId",
  as: "manager",
});

// Employee <-> PerformanceMetric (One-to-Many)
Employee.hasMany(PerformanceMetric, {
  foreignKey: "employeeId",
  as: "metrics",
  onDelete: "CASCADE",
});
PerformanceMetric.belongsTo(Employee, {
  foreignKey: "employeeId",
  as: "employee",
});

// Employee <-> Task (One-to-Many)
Employee.hasMany(Task, {
  foreignKey: "employeeId",
  as: "tasks",
  onDelete: "CASCADE",
});
Task.belongsTo(Employee, {
  foreignKey: "employeeId",
  as: "employee",
});

// Employee <-> Goal (One-to-Many)
Employee.hasMany(Goal, {
  foreignKey: "employeeId",
  as: "goals",
  onDelete: "CASCADE",
});
Goal.belongsTo(Employee, {
  foreignKey: "employeeId",
  as: "employee",
});

// Employee <-> AIInsight (One-to-Many)
Employee.hasMany(AIInsight, {
  foreignKey: "employeeId",
  as: "insights",
  onDelete: "CASCADE",
});
AIInsight.belongsTo(Employee, {
  foreignKey: "employeeId",
  as: "employee",
});

// Employee <-> Attendance (One-to-Many)
Employee.hasMany(Attendance, {
  foreignKey: "employeeId",
  as: "attendance",
  onDelete: "CASCADE",
});
Attendance.belongsTo(Employee, {
  foreignKey: "employeeId",
  as: "employee",
});

/**
 * Database Sync Function
 * Use this in development to sync models with database
 * WARNING: alter: true will modify existing tables
 */
export async function syncDatabase(options = { force: false, alter: false }) {
  try {
    await sequelize.sync(options);
    console.log("✅ Database synchronized successfully");
  } catch (error) {
    console.error("❌ Error synchronizing database:", error);
    throw error;
  }
}

/**
 * Export all models
 */
export {
  sequelize,
  User,
  Employee,
  Department,
  PerformanceMetric,
  Task,
  Goal,
  AIInsight,
  Attendance,
};

export default {
  sequelize,
  User,
  Employee,
  Department,
  PerformanceMetric,
  Task,
  Goal,
  AIInsight,
  Attendance,
  syncDatabase,
};
