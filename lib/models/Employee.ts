import { Model, DataTypes, Optional } from "sequelize";
import sequelize from "../db/connection";

interface EmployeeAttributes {
  id: number;
  userId: number;
  name: string;
  departmentId: number;
  position: string;
  hireDate: Date;
  managerId?: number | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface EmployeeCreationAttributes extends Optional<EmployeeAttributes, "id" | "managerId"> {}

class Employee extends Model<EmployeeAttributes, EmployeeCreationAttributes> implements EmployeeAttributes {
  public id!: number;
  public userId!: number;
  public name!: string;
  public departmentId!: number;
  public position!: string;
  public hireDate!: Date;
  public managerId!: number | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Employee.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      unique: true,
      references: {
        model: "users",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    departmentId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "departments",
        key: "id",
      },
      onDelete: "RESTRICT",
      onUpdate: "CASCADE",
    },
    position: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    hireDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    managerId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "employees",
        key: "id",
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE",
    },
  },
  {
    sequelize,
    tableName: "employees",
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ["userId"],
      },
      {
        fields: ["departmentId"],
      },
      {
        fields: ["managerId"],
      },
      {
        fields: ["name"],
      },
    ],
  }
);

export default Employee;
