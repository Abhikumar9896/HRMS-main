// app/api/essl/attendance/route.ts
import { type NextRequest, NextResponse } from "next/server";
import {
  getAttendanceLogs,
  getEmployeeAttendance,
  getMonthAttendance,
  getTodayAttendance,
  htmlDateToESSL,
} from "@/lib/essl";
import type { AttendanceRecord, ESSLApiResponse } from "@/types/essl";

// GET /api/essl/attendance
// GET /api/essl/attendance?today=true
// GET /api/essl/attendance?month=true
// GET /api/essl/attendance?from=2025-05-01&to=2025-05-31
// GET /api/essl/attendance?empCode=EMP001&from=2025-05-01&to=2025-05-31

export async function GET(
  request: NextRequest,
): Promise<NextResponse<ESSLApiResponse<AttendanceRecord[]>>> {
  try {
    const { searchParams } = new URL(request.url);

    const today = searchParams.get("today");
    const month = searchParams.get("month");
    const from = searchParams.get("from");
    const to = searchParams.get("to");
    const empCode = searchParams.get("empCode");

    let data: AttendanceRecord[];

    if (empCode && from && to) {
      // Specific employee ka data
      data = await getEmployeeAttendance(empCode, {
        fromDate: htmlDateToESSL(from),
        toDate: htmlDateToESSL(to),
      });
    } else if (today === "true") {
      // Aaj ka attendance
      data = await getTodayAttendance();
    } else if (month === "true") {
      // Is mahine ka attendance
      data = await getMonthAttendance();
    } else if (from && to) {
      // Custom date range
      data = await getAttendanceLogs(htmlDateToESSL(from), htmlDateToESSL(to));
    } else {
      // Default: aaj ka
      data = await getTodayAttendance();
    }

    console.log(`[API Debug] Fetched ${data.length} records for filter. Sample:`, data.slice(0, 2));

    return NextResponse.json({
      success: true,
      count: data.length,
      data,
    });
  } catch (error) {
    const err = error as Error;
    console.error("Attendance API Error:", err.message);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 },
    );
  }
}
