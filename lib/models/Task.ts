import { Model, DataTypes, Optional } from "sequelize";
import sequelize from "../db/connection";
import { TaskStatus } from "@/types";

interface TaskAttributes {
  id: number;
  employeeId: number;
  title: string;
  description?: string | null;
  status: TaskStatus;
  completedAt?: Date | null;
  deadline?: Date | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface TaskCreationAttributes extends Optional<TaskAttributes, "id" | "description" | "status" | "completedAt" | "deadline"> {}

class Task extends Model<TaskAttributes, TaskCreationAttributes> implements TaskAttributes {
  public id!: number;
  public employeeId!: number;
  public title!: string;
  public description!: string | null;
  public status!: TaskStatus;
  public completedAt!: Date | null;
  public deadline!: Date | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Task.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    employeeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "employees",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    title: {
      type: DataTypes.STRING(500),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM(...Object.values(TaskStatus)),
      allowNull: false,
      defaultValue: TaskStatus.TODO,
    },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    deadline: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "tasks",
    timestamps: true,
    indexes: [
      {
        fields: ["employeeId"],
      },
      {
        fields: ["status"],
      },
      {
        fields: ["deadline"],
      },
      {
        fields: ["employeeId", "status"],
      },
    ],
  }
);

export default Task;
