import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { Employee, User, Department } from "@/lib/models";
import { Op } from "sequelize";

export async function GET(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const departmentId = searchParams.get("departmentId");
    const search = searchParams.get("search");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "10");

    let whereClause: any = {};

    // Role-based filtering
    if (session.user.role === "manager" && session.user.employeeId) {
      whereClause.managerId = session.user.employeeId;
    } else if (session.user.role === "employee" && session.user.employeeId) {
      whereClause.id = session.user.employeeId;
    }

    if (departmentId) {
      whereClause.departmentId = parseInt(departmentId);
    }

    if (search) {
      whereClause.name = { [Op.iLike]: `%${search}%` };
    }

    const offset = (page - 1) * limit;

    const { rows: employees, count: total } = await Employee.findAndCountAll({
      where: whereClause,
      include: [
        {
          model: User,
          as: "user",
          attributes: ["email", "role"],
        },
        {
          model: Department,
          as: "department",
          attributes: ["id", "name"],
        },
        {
          model: Employee,
          as: "manager",
          attributes: ["id", "name", "position"],
        },
      ],
      limit,
      offset,
      order: [["name", "ASC"]],
    });

    return NextResponse.json({
      success: true,
      data: employees,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error("Employees API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch employees" },
      { status: 500 }
    );
  }
}
