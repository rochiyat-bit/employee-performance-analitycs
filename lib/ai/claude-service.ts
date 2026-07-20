import Anthropic from "@anthropic-ai/sdk";
import { PerformanceMetric, Task, Goal, Attendance } from "@/types";

/**
 * Claude AI Service
 * Handles all AI-powered analytics using Anthropic's Claude API
 */

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || "",
});

interface EmployeeData {
  name: string;
  position: string;
  department: string;
  metrics: PerformanceMetric[];
  tasks: Task[];
  goals: Goal[];
  attendance: Attendance[];
}

interface AIInsightResponse {
  summary: string;
  strengths: string[];
  areasForImprovement: string[];
  recommendations: string[];
  overallScore: number;
  riskLevel: "low" | "medium" | "high";
}

/**
 * Analyze employee performance using Claude AI
 */
export async function analyzeEmployeePerformance(
  employeeData: EmployeeData
): Promise<AIInsightResponse> {
  try {
    const prompt = buildPerformancePrompt(employeeData);

    const message = await client.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 2000,
      temperature: 0.7,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    // Parse the AI response
    const insights = parseAIResponse(responseText);
    return insights;
  } catch (error) {
    console.error("Error analyzing performance with Claude:", error);
    throw new Error("Failed to generate AI insights");
  }
}

/**
 * Build prompt for Claude AI
 */
function buildPerformancePrompt(data: EmployeeData): string {
  const { name, position, department, metrics, tasks, goals, attendance } =
    data;

  // Calculate statistics
  const avgTaskCompletion = calculateAverage(
    metrics.filter((m) => m.metricType === "task_completion"),
    "value"
  );
  const avgQualityScore = calculateAverage(
    metrics.filter((m) => m.metricType === "quality_score"),
    "value"
  );
  const avgAttendance = calculateAverage(
    metrics.filter((m) => m.metricType === "attendance"),
    "value"
  );

  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const totalTasks = tasks.length;
  const taskCompletionRate =
    totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const goalsAchievement = goals.map((g) => ({
    title: g.title,
    progress: (g.current / g.target) * 100,
  }));

  return `You are an expert HR performance analyst. Analyze the following employee performance data and provide detailed insights.

EMPLOYEE INFORMATION:
- Name: ${name}
- Position: ${position}
- Department: ${department}

PERFORMANCE METRICS (Last 3 months):
- Average Task Completion Rate: ${avgTaskCompletion.toFixed(1)}%
- Average Quality Score: ${avgQualityScore.toFixed(1)}%
- Average Attendance Rate: ${avgAttendance.toFixed(1)}%

TASK PERFORMANCE:
- Total Tasks: ${totalTasks}
- Completed Tasks: ${completedTasks}
- Task Completion Rate: ${taskCompletionRate.toFixed(1)}%
- In Progress: ${tasks.filter((t) => t.status === "in_progress").length}
- Pending: ${tasks.filter((t) => t.status === "todo").length}

GOALS PROGRESS:
${goalsAchievement
  .map((g) => `- ${g.title}: ${g.progress.toFixed(1)}% achieved`)
  .join("\n")}

ATTENDANCE RECORDS:
- Total Records: ${attendance.length}
- Present Days: ${
    attendance.filter((a) => a.status === "present").length
  }
- Late Days: ${attendance.filter((a) => a.status === "late").length}
- Absent Days: ${attendance.filter((a) => a.status === "absent").length}

Please provide your analysis in the following JSON format:
{
  "summary": "A brief 2-3 sentence overall performance summary",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "areasForImprovement": ["area 1", "area 2", "area 3"],
  "recommendations": ["specific actionable recommendation 1", "recommendation 2", "recommendation 3", "recommendation 4"],
  "overallScore": <number between 0-100>,
  "riskLevel": "<low|medium|high>"
}

Provide ONLY the JSON response, no additional text.`;
}

/**
 * Parse Claude AI response
 */
function parseAIResponse(responseText: string): AIInsightResponse {
  try {
    // Extract JSON from response
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No JSON found in response");
    }

    const parsed = JSON.parse(jsonMatch[0]);

    // Validate response structure
    if (
      !parsed.summary ||
      !Array.isArray(parsed.strengths) ||
      !Array.isArray(parsed.areasForImprovement) ||
      !Array.isArray(parsed.recommendations) ||
      typeof parsed.overallScore !== "number" ||
      !parsed.riskLevel
    ) {
      throw new Error("Invalid response structure");
    }

    return parsed as AIInsightResponse;
  } catch (error) {
    console.error("Error parsing AI response:", error);
    // Return default response if parsing fails
    return {
      summary:
        "Unable to generate detailed insights. Please try again later.",
      strengths: ["Consistent attendance"],
      areasForImprovement: ["Data insufficient for detailed analysis"],
      recommendations: [
        "Continue current performance",
        "Set clear goals",
        "Track progress regularly",
      ],
      overallScore: 70,
      riskLevel: "low",
    };
  }
}

/**
 * Calculate average of metric values
 */
function calculateAverage(
  items: PerformanceMetric[],
  field: keyof PerformanceMetric
): number {
  if (items.length === 0) return 0;
  const sum = items.reduce((acc, item) => acc + Number(item[field]), 0);
  return sum / items.length;
}

/**
 * Generate team performance insights
 */
export async function analyzeTeamPerformance(
  teamData: {
    departmentName: string;
    employees: EmployeeData[];
  }
): Promise<{
  teamSummary: string;
  topPerformers: string[];
  concerningPerformers: string[];
  recommendations: string[];
}> {
  try {
    const prompt = `You are an expert HR team performance analyst. Analyze the following team performance data:

DEPARTMENT: ${teamData.departmentName}
TEAM SIZE: ${teamData.employees.length}

INDIVIDUAL EMPLOYEE SUMMARIES:
${teamData.employees
  .map(
    (emp, idx) => `
${idx + 1}. ${emp.name} (${emp.position})
   - Task Completion: ${calculateAverage(
     emp.metrics.filter((m) => m.metricType === "task_completion"),
     "value"
   ).toFixed(1)}%
   - Quality Score: ${calculateAverage(
     emp.metrics.filter((m) => m.metricType === "quality_score"),
     "value"
   ).toFixed(1)}%
   - Attendance: ${calculateAverage(
     emp.metrics.filter((m) => m.metricType === "attendance"),
     "value"
   ).toFixed(1)}%
`
  )
  .join("\n")}

Provide your analysis in the following JSON format:
{
  "teamSummary": "2-3 sentence summary of overall team performance",
  "topPerformers": ["employee name 1", "employee name 2"],
  "concerningPerformers": ["employee name 1", "employee name 2"],
  "recommendations": ["actionable team recommendation 1", "recommendation 2", "recommendation 3"]
}

Provide ONLY the JSON response, no additional text.`;

    const message = await client.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 1500,
      temperature: 0.7,
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const responseText =
      message.content[0].type === "text" ? message.content[0].text : "";

    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error("No JSON found in response");
    }

    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error("Error analyzing team performance:", error);
    return {
      teamSummary:
        "Team performance analysis unavailable. Please try again later.",
      topPerformers: [],
      concerningPerformers: [],
      recommendations: [
        "Monitor individual performance regularly",
        "Conduct team meetings to align goals",
      ],
    };
  }
}

export default {
  analyzeEmployeePerformance,
  analyzeTeamPerformance,
};
