// app/api/essl/employees/route.ts
import { type NextRequest, NextResponse } from "next/server";
import { addEmployee, getAllEmployees } from "@/lib/essl";
import type {
  AddEmployeeParams,
  Employee,
  ESSLApiResponse,
} from "@/types/essl";

// GET /api/essl/employees
export async function GET(): Promise<
  NextResponse<ESSLApiResponse<Employee[]>>
> {
  try {
    const data = await getAllEmployees();
    return NextResponse.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    const err = error as Error;
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 },
    );
  }
}

// POST /api/essl/employees
// Body: { employeeCode, employeeName, department?, designation?, emailId?, mobileNo? }
export async function POST(
  request: NextRequest,
): Promise<NextResponse<ESSLApiResponse<null>>> {
  try {
    const body = (await request.json()) as AddEmployeeParams;

    if (!body.employeeCode || !body.employeeName) {
      return NextResponse.json(
        { success: false, error: "employeeCode aur employeeName zaroori hai" },
        { status: 400 },
      );
    }

    const success = await addEmployee(body);

    if (success) {
      return NextResponse.json({
        success: true,
        data: null,
      });
    } else {
      return NextResponse.json(
        { success: false, error: "Employee add nahi ho paya" },
        { status: 400 },
      );
    }
  } catch (error) {
    const err = error as Error;
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 },
    );
  }
}


