import { Model, DataTypes, Optional } from "sequelize";
import sequelize from "../db/connection";

interface AIInsightAttributes {
  id: number;
  employeeId: number;
  insightText: string;
  recommendations: string;
  generatedAt: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

interface AIInsightCreationAttributes extends Optional<AIInsightAttributes, "id"> {}

class AIInsight extends Model<AIInsightAttributes, AIInsightCreationAttributes> implements AIInsightAttributes {
  public id!: number;
  public employeeId!: number;
  public insightText!: string;
  public recommendations!: string;
  public generatedAt!: Date;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

AIInsight.init(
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
    insightText: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    recommendations: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    generatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
    },
  },
  {
    sequelize,
    tableName: "ai_insights",
    timestamps: true,
    indexes: [
      {
        fields: ["employeeId"],
      },
      {
        fields: ["generatedAt"],
      },
      {
        fields: ["employeeId", "generatedAt"],
      },
    ],
  }
);

export default AIInsight;
