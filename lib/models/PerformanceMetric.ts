import { Model, DataTypes, Optional } from "sequelize";
import sequelize from "../db/connection";
import { MetricType } from "@/types";

interface PerformanceMetricAttributes {
  id: number;
  employeeId: number;
  metricType: MetricType;
  value: number;
  date: Date;
  notes?: string | null;
  createdAt?: Date;
  updatedAt?: Date;
}

interface PerformanceMetricCreationAttributes extends Optional<PerformanceMetricAttributes, "id" | "notes"> {}

class PerformanceMetric extends Model<PerformanceMetricAttributes, PerformanceMetricCreationAttributes> implements PerformanceMetricAttributes {
  public id!: number;
  public employeeId!: number;
  public metricType!: MetricType;
  public value!: number;
  public date!: Date;
  public notes!: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

PerformanceMetric.init(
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
    metricType: {
      type: DataTypes.ENUM(...Object.values(MetricType)),
      allowNull: false,
    },
    value: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
      validate: {
        min: 0,
        max: 100,
      },
    },
    date: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "performance_metrics",
    timestamps: true,
    indexes: [
      {
        fields: ["employeeId"],
      },
      {
        fields: ["metricType"],
      },
      {
        fields: ["date"],
      },
      {
        fields: ["employeeId", "date"],
      },
    ],
  }
);

export default PerformanceMetric;
