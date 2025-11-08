import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { Employee, Department, Task, PerformanceMetric, User } from "@/lib/models";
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

    // Build where clause based on role
    let whereClause: any = {};
    if (session.user.role === "manager" && session.user.employeeId) {
      whereClause.managerId = session.user.employeeId;
    } else if (session.user.role === "employee" && session.user.employeeId) {
      whereClause.id = session.user.employeeId;
    }

    if (departmentId) {
      whereClause.departmentId = parseInt(departmentId);
    }

    // Get total employees
    const totalEmployees = await Employee.count({ where: whereClause });

    // Get total departments
    const totalDepartments = await Department.count();

    // Get tasks statistics
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    const employees = await Employee.findAll({
      where: whereClause,
      attributes: ["id"],
    });
    const employeeIds = employees.map((e) => e.id);

    const tasksCompleted = await Task.count({
      where: {
        employeeId: { [Op.in]: employeeIds },
        status: "completed",
        updatedAt: { [Op.gte]: thirtyDaysAgo },
      },
    });

    const tasksInProgress = await Task.count({
      where: {
        employeeId: { [Op.in]: employeeIds },
        status: "in_progress",
      },
    });

    const tasksPending = await Task.count({
      where: {
        employeeId: { [Op.in]: employeeIds },
        status: "todo",
      },
    });

    // Calculate average performance
    const metrics = await PerformanceMetric.findAll({
      where: {
        employeeId: { [Op.in]: employeeIds },
        date: { [Op.gte]: thirtyDaysAgo },
      },
      attributes: ["value"],
    });

    const averagePerformance =
      metrics.length > 0
        ? metrics.reduce((sum, m) => sum + Number(m.value), 0) / metrics.length
        : 0;

    // Get top performers
    const topPerformers = await Employee.findAll({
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
          attributes: ["name"],
        },
        {
          model: PerformanceMetric,
          as: "metrics",
          where: {
            date: { [Op.gte]: thirtyDaysAgo },
          },
          required: false,
        },
      ],
      limit: 5,
    });

    // Calculate attendance rate
    const attendanceMetrics = await PerformanceMetric.findAll({
      where: {
        employeeId: { [Op.in]: employeeIds },
        metricType: "attendance",
        date: { [Op.gte]: thirtyDaysAgo },
      },
    });

    const attendanceRate =
      attendanceMetrics.length > 0
        ? attendanceMetrics.reduce((sum, m) => sum + Number(m.value), 0) /
          attendanceMetrics.length
        : 0;

    const dashboardStats = {
      totalEmployees,
      totalDepartments,
      averagePerformance: Math.round(averagePerformance * 10) / 10,
      tasksCompleted,
      tasksInProgress,
      tasksPending,
      attendanceRate: Math.round(attendanceRate * 10) / 10,
      topPerformers: topPerformers.map((emp: any) => {
        const empMetrics = emp.metrics || [];
        const avgScore =
          empMetrics.length > 0
            ? empMetrics.reduce(
                (sum: number, m: any) => sum + Number(m.value),
                0
              ) / empMetrics.length
            : 0;

        return {
          employee: {
            id: emp.id,
            name: emp.name,
            position: emp.position,
            department: emp.department,
            user: emp.user,
          },
          overallScore: Math.round(avgScore * 10) / 10,
          taskCompletionRate: 0, // Would need separate calculation
          attendanceRate: 0, // Would need separate calculation
          goalAchievementRate: 0, // Would need separate calculation
          recentMetrics: empMetrics.slice(0, 5),
        };
      }),
    };

    return NextResponse.json({
      success: true,
      data: dashboardStats,
    });
  } catch (error) {
    console.error("Dashboard API error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch dashboard data" },
      { status: 500 }
    );
  }
}
