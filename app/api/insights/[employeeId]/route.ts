import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import {
  Employee,
  PerformanceMetric,
  Task,
  Goal,
  Attendance,
  Department,
  AIInsight,
} from "@/lib/models";
import { analyzeEmployeePerformance } from "@/lib/ai/claude-service";
import { Op } from "sequelize";

export async function GET(
  request: NextRequest,
  { params }: { params: { employeeId: string } }
) {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const employeeId = parseInt(params.employeeId);

    // Check authorization
    if (
      session.user.role === "employee" &&
      session.user.employeeId !== params.employeeId
    ) {
      return NextResponse.json(
        { success: false, error: "Forbidden" },
        { status: 403 }
      );
    }

    // Get employee with all related data
    const employee = await Employee.findByPk(employeeId, {
      include: [
        {
          model: Department,
          as: "department",
          attributes: ["name"],
        },
      ],
    });

    if (!employee) {
      return NextResponse.json(
        { success: false, error: "Employee not found" },
        { status: 404 }
      );
    }

    // Get performance data from last 90 days
    const ninetyDaysAgo = new Date();
    ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90);

    const [metrics, tasks, goals, attendance] = await Promise.all([
      PerformanceMetric.findAll({
        where: {
          employeeId,
          date: { [Op.gte]: ninetyDaysAgo },
        },
        order: [["date", "DESC"]],
      }),
      Task.findAll({
        where: { employeeId },
        order: [["createdAt", "DESC"]],
        limit: 50,
      }),
      Goal.findAll({
        where: { employeeId },
        order: [["deadline", "DESC"]],
      }),
      Attendance.findAll({
        where: {
          employeeId,
          date: { [Op.gte]: ninetyDaysAgo },
        },
        order: [["date", "DESC"]],
      }),
    ]);

    // Prepare data for AI analysis
    const employeeData = {
      name: employee.name,
      position: employee.position,
      department: (employee as any).department?.name || "Unknown",
      metrics: metrics.map((m) => m.toJSON()),
      tasks: tasks.map((t) => t.toJSON()),
      goals: goals.map((g) => g.toJSON()),
      attendance: attendance.map((a) => a.toJSON()),
    };

    // Generate AI insights
    const aiInsights = await analyzeEmployeePerformance(employeeData);

    // Save insights to database
    await AIInsight.create({
      employeeId,
      insightText: JSON.stringify({
        summary: aiInsights.summary,
        strengths: aiInsights.strengths,
        areasForImprovement: aiInsights.areasForImprovement,
      }),
      recommendations: JSON.stringify(aiInsights.recommendations),
      generatedAt: new Date(),
    });

    return NextResponse.json({
      success: true,
      data: {
        employee: {
          id: employee.id,
          name: employee.name,
          position: employee.position,
          department: (employee as any).department?.name,
        },
        insights: aiInsights,
        dataPoints: {
          metricsCount: metrics.length,
          tasksCount: tasks.length,
          goalsCount: goals.length,
          attendanceCount: attendance.length,
        },
      },
    });
  } catch (error) {
    console.error("Insights API error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to generate insights",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
