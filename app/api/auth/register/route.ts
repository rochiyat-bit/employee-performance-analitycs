import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { User, Employee, Department } from "@/lib/models";
import { z } from "zod";

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2),
  departmentId: z.number(),
  position: z.string(),
  role: z.enum(["admin", "manager", "employee"]),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = registerSchema.parse(body);

    // Check if user already exists
    const existingUser = await User.findOne({
      where: { email: validatedData.email },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, error: "Email already registered" },
        { status: 400 }
      );
    }

    // Check if department exists
    const department = await Department.findByPk(validatedData.departmentId);
    if (!department) {
      return NextResponse.json(
        { success: false, error: "Department not found" },
        { status: 400 }
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(validatedData.password, 12);

    // Create user
    const user = await User.create({
      email: validatedData.email,
      password: hashedPassword,
      role: validatedData.role,
    });

    // Create employee profile
    const employee = await Employee.create({
      userId: user.id,
      name: validatedData.name,
      departmentId: validatedData.departmentId,
      position: validatedData.position,
      hireDate: new Date(),
    });

    return NextResponse.json({
      success: true,
      message: "User registered successfully",
      data: {
        id: user.id,
        email: user.email,
        role: user.role,
        employeeId: employee.id,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { success: false, error: "Invalid input data", details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { success: false, error: "Failed to register user" },
      { status: 500 }
    );
  }
}
