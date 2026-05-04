// lib/essl.ts
// =============================================
// eSSL eTimeTrackLite - Core Helper (TypeScript)
// =============================================

import axios, { type AxiosError } from "axios";
import xml2js from "xml2js";
import fs from "fs";
import path from "path";
import type {
  AddEmployeeParams,
  AttendanceRecord,
  DateRange,
  Employee,
  SOAPConfig,
} from "@/types/essl";

// =============================================
// Config — .env.local se aata hai
// =============================================
const CONFIG: SOAPConfig = {
  baseUrl: process.env.ESSL_BASE_URL!,
  userName: process.env.ESSL_USERNAME!,
  userPassword: process.env.ESSL_PASSWORD!,
  apiKey: process.env.ESSL_API_KEY || "",
};

// =============================================
// Device Serial Numbers & Locations (Mapped from Dashboard)
const DEVICE_MAP: Record<string, string> = {
  "A6IR184260066": "B.GarhSR",
  "NYU7260402186": "Bahu.WS",
  "NYU7260401808": "Bahu SR",
  "A6IR194160350": "LMM Rohtak",
  "NFZ8251502231": "Bhiwani Renault",
  "NFZ8252503494": "Renault Jhajjar",
  "CGKK212560275": "MG SHOWROOM",
  "A6IR182962415": "LMM B.garh",
  "A6IR194160367": "Meham SR",
  "NFZ8243400800": "Jhajjar Chungi",
  "CGKK212260242": "B.GarhWS",
  "CGKK212560318": "MGWORKSHOP",
  "NFZ8235301575": "Honda WS",
  "NFZ8235301583": "MGHL CITY",
  "NYU7260402062": "Rohtak Tower",
};

// =============================================
// Employee Name Mapping (Load from CSV)
// =============================================
let EMPLOYEE_MAP: Record<string, string> = {};

try {
  const mappingPath = path.join(process.cwd(), "src/lib/employee-mapping.json");
  if (fs.existsSync(mappingPath)) {
    EMPLOYEE_MAP = JSON.parse(fs.readFileSync(mappingPath, "utf8"));
  }
} catch (err) {
  console.error("Failed to load employee mapping:", err);
}

const DEVICE_SERIALS = Object.keys(DEVICE_MAP);

// =============================================
// Helpers
// =============================================

// XML string ko JS object mein convert karo
async function parseXML(xmlString: string): Promise<Record<string, unknown>> {
  const parser = new xml2js.Parser({ explicitArray: false });
  return await parser.parseStringPromise(xmlString);
}

// String ya JSON result ko safely parse karo
function safeParseResult<T>(raw: unknown): T[] {
  if (!raw) return [];
  if (Array.isArray(raw)) return raw as T[];
  if (typeof raw === "string") {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      return [];
    }
  }
  return [raw as T];
}

// SOAP envelope banao aur request bhejo
export async function soapRequest(
  operation: string,
  bodyParams: Record<string, string>,
): Promise<Record<string, unknown>> {
  const paramsXml = Object.entries(bodyParams)
    .map(([key, val]) => `<${key}>${val}</${key}>`)
    .join("\n        ");

  const soapEnvelope = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope 
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xmlns:xsd="http://www.w3.org/2001/XMLSchema"
  xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <${operation} xmlns="http://tempuri.org/">
        ${paramsXml}
    </${operation}>
  </soap:Body>
</soap:Envelope>`;

  try {
    const response = await axios.post(CONFIG.baseUrl, soapEnvelope, {
      headers: {
        "Content-Type": "text/xml; charset=utf-8",
        SOAPAction: `http://tempuri.org/${operation}`,
      },
      timeout: 30000,
    });
    return await parseXML(response.data);
  } catch (err) {
    const axiosErr = err as AxiosError;
    const msg = axiosErr.response?.data
      ? String(axiosErr.response.data)
      : axiosErr.message;
    console.error(`!!! eSSL API Error [${operation}] for Serial ${bodyParams.SerialNumber || 'N/A'}: ${msg}`);
    throw new Error(`eSSL API Error [${operation}]: ${msg}`);
  }
}

// SOAP response se result nikalo
function extractResult(
  result: Record<string, unknown>,
  operation: string,
): { result: unknown; strDataList?: string } {
  const envelope = result["soap:Envelope"] as Record<string, unknown>;
  const body = envelope?.["soap:Body"] as Record<string, unknown>;
  const response = body?.[`${operation}Response`] as Record<string, unknown>;

  return {
    result: response?.[`${operation}Result`],
    strDataList: response?.["strDataList"] as string | undefined
  };
}

// =============================================
// Date Helpers
// =============================================

// Date → YYYY-MM-DD (eSSL format requested by API)
export function formatDateESSL(date: Date = new Date()): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${yyyy}-${mm}-${dd}`;
}

// Aaj ki date
export function todayESSL(): string {
  return formatDateESSL(new Date());
}

// Is mahine ki pehli tarikh
export function monthStartESSL(): string {
  const d = new Date();
  d.setDate(1);
  return formatDateESSL(d);
}

// HTML date input (YYYY-MM-DD) → YYYY-MM-DD
export function htmlDateToESSL(htmlDate: string): string {
  // It's already in YYYY-MM-DD format from the HTML input
  return htmlDate;
}

// =============================================
// Attendance Functions
// =============================================

export async function getAttendanceLogs(
  fromDate: string,
  toDate: string,
): Promise<AttendanceRecord[]> {
  const allRecords: AttendanceRecord[] = [];

  // Parallel fetch for all devices
  const fetchPromises = DEVICE_SERIALS.map(async (serial) => {
    try {
      const result = await soapRequest("GetTransactionsLog", {
        APIKey: CONFIG.apiKey || "",
        FromDateTime: `${fromDate} 00:00`,
        ToDateTime: `${toDate} 23:59`,
        SerialNumber: serial,
        UserName: CONFIG.userName,
        UserPassword: CONFIG.userPassword,
        strDataList: "",
      });

      const extracted = extractResult(result, "GetTransactionsLog");
      const rawDataList = extracted.strDataList || "";

      if (!rawDataList || typeof rawDataList !== "string") return [];

      const lines = rawDataList.split("\n").filter(line => line.trim() !== "");
      const records: AttendanceRecord[] = [];

      for (const line of lines) {
        const parts = line.split("\t");
        if (parts.length >= 2) {
          const empCode = parts[0].trim();
          const dateTime = parts[1].trim();
          const direction = parts.length > 2 ? parts[2].trim().toLowerCase() : "";
          const [logDate, attendanceTime] = dateTime.split(" ");

          const name = EMPLOYEE_MAP[empCode] || `User ${empCode}`;

          records.push({
            UserId: empCode,
            EmployeeCode: empCode,
            EmployeeName: name,
            LogDate: logDate || dateTime,
            AttendanceTime: attendanceTime || "",
            PunchIn: direction === "in" || !direction ? attendanceTime : undefined,
            PunchOut: direction === "out" ? attendanceTime : undefined,
            Status: "Present",
            Location: DEVICE_MAP[serial] || serial
          });
        }
      }
      return records;
    } catch (err) {
      console.error(`Error fetching logs for serial ${serial}:`, err);
      return [];
    }
  });

  const resultsArr = await Promise.all(fetchPromises);
  resultsArr.forEach(batch => allRecords.push(...batch));

  // --- Grouping Logic: 1 row per employee per day ---
  const grouped: Record<string, AttendanceRecord> = {};

  for (const rec of allRecords) {
    const key = `${rec.UserId}_${rec.LogDate}`;

    if (!grouped[key]) {
      grouped[key] = { ...rec };
      grouped[key].PunchIn = rec.AttendanceTime;
      grouped[key].PunchOut = undefined;
    } else {
      const currentTime = rec.AttendanceTime;
      const firstPunch = grouped[key].PunchIn || "99:99:99";

      if (currentTime < firstPunch) {
        grouped[key].PunchIn = currentTime;
      }
      if (currentTime > (grouped[key].PunchOut || grouped[key].PunchIn || "00:00:00")) {
        grouped[key].PunchOut = currentTime;
      }
    }
  }

  const finalRecords = Object.values(grouped).map(rec => {
    // Calculate Duration and Status
    if (rec.PunchIn && rec.PunchOut && rec.PunchIn !== rec.PunchOut) {
      const [h1, m1] = rec.PunchIn.split(":").map(Number);
      const [h2, m2] = rec.PunchOut.split(":").map(Number);
      const durationMins = (h2 * 60 + m2) - (h1 * 60 + m1);

      const hours = Math.floor(durationMins / 60);
      const mins = durationMins % 60;
      rec.WorkingHours = `${hours}h ${mins}m`;

      // Logic based on screenshot: > 540m is P, > 300m is ½P, else A
      if (durationMins >= 540) rec.Status = "P";
      else if (durationMins >= 300) rec.Status = "½P";
      else rec.Status = "A";

      rec.AttendanceStatus = rec.Status;
    } else {
      // Missing Checkout or Same Punch Time
      rec.PunchOut = undefined; // Clear it if it's the same as PunchIn
      rec.Status = "MISSING OUT";
      rec.AttendanceStatus = "MISSING OUT";
      rec.WorkingHours = "—";
    }

    // Format times to HH:mm (remove seconds)
    if (rec.PunchIn) rec.PunchIn = rec.PunchIn.substring(0, 5);
    if (rec.PunchOut) rec.PunchOut = rec.PunchOut.substring(0, 5);

    return rec;
  });

  // --- Fill in Missing Employees as ABSENT ---
  // Only doing this if it's a single day to avoid massive row counts for month views
  if (fromDate === toDate) {
    const presentEmpCodes = new Set(finalRecords.map(r => r.EmployeeCode));

    Object.entries(EMPLOYEE_MAP).forEach(([empCode, name]) => {
      if (!presentEmpCodes.has(empCode)) {
        finalRecords.push({
          UserId: empCode,
          EmployeeCode: empCode,
          EmployeeName: name,
          LogDate: fromDate,
          AttendanceTime: "00:00:00", // Missing property fix
          PunchIn: "—",
          PunchOut: "—",
          Status: "A",
          AttendanceStatus: "A",
          WorkingHours: "—",
          Location: "—"
        });
      }
    });
  }

  // Sort by Emp Code (ascending order)
  return finalRecords.sort((a, b) => {
    const codeA = parseInt(a.EmployeeCode || "", 10);
    const codeB = parseInt(b.EmployeeCode || "", 10);
    if (!isNaN(codeA) && !isNaN(codeB)) {
      return codeA - codeB;
    }
    return (a.EmployeeCode || "").localeCompare(b.EmployeeCode || "");
  });
}

export async function getTodayAttendance(): Promise<AttendanceRecord[]> {
  const today = todayESSL();
  return getAttendanceLogs(today, today);
}

export async function getMonthAttendance(): Promise<AttendanceRecord[]> {
  return getAttendanceLogs(monthStartESSL(), todayESSL());
}

export async function getEmployeeAttendance(
  empCode: string,
  range: DateRange,
): Promise<AttendanceRecord[]> {
  const allLogs = await getAttendanceLogs(range.fromDate, range.toDate);
  return allLogs.filter(
    (log) => log.UserId === empCode || log.EmployeeCode === empCode,
  );
}

// =============================================
// Employee Functions
// =============================================

export async function getAllEmployees(): Promise<Employee[]> {
  // placeholder 
  return [];
}

export async function addEmployee(params: AddEmployeeParams): Promise<boolean> {
  const result = await soapRequest("AddEmployee", {
    APIKey: CONFIG.apiKey,
    UserName: CONFIG.userName,
    UserPassword: CONFIG.userPassword,
    EmployeeCode: params.employeeCode,
    EmployeeName: params.employeeName,
    Department: params.department || "",
    Designation: params.designation || "",
    EmailId: params.emailId || "",
    MobileNo: params.mobileNo || "",
    JoiningDate: params.joiningDate || "",
  });

  const extracted = extractResult(result, "AddEmployee");
  const raw = extracted.result as string;
  return raw?.toLowerCase().includes("success");
}

console.log("ESSL CONFIG:", CONFIG);