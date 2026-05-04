// lib/essl-client.ts
// =============================================
// eSSL eTimeTrackLite - Client-Side Helper
// =============================================

import xml2js from "xml2js";
import type {
  AttendanceRecord,
  DateRange,
  Employee,
} from "@/types/essl";

// Client-side config
const CONFIG = {
  baseUrl: "https://esslcloud.com/lohchabgroup/WebAPIService.asmx", // Direct browser call
  userName: "essl",
  userPassword: "Rohtak@9776",
  apiKey: "",
};

// XML parser (works in browser with modern bundlers)
async function parseXML(xmlString: string): Promise<Record<string, unknown>> {
  const parser = new xml2js.Parser({ explicitArray: false });
  return await parser.parseStringPromise(xmlString);
}

// Safely parse JSON string wrapped in XML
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

// Client-side SOAP request using fetch
export async function soapRequestClient(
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

  const response = await fetch(CONFIG.baseUrl, {
    method: "POST",
    headers: {
      "Content-Type": "text/xml; charset=utf-8",
      SOAPAction: `http://tempuri.org/${operation}`,
    },
    body: soapEnvelope,
  });

  if (!response.ok) {
    throw new Error(`eSSL API Error [${operation}]: HTTP ${response.status}`);
  }

  const responseText = await response.text();
  return await parseXML(responseText);
}

function extractResult(
  result: Record<string, unknown>,
  operation: string,
): unknown {
  const envelope = result["soap:Envelope"] as Record<string, unknown>;
  const body = envelope?.["soap:Body"] as Record<string, unknown>;
  const response = body?.[`${operation}Response`] as Record<string, unknown>;
  return response?.[`${operation}Result`];
}

// Date Helpers
export function formatDateESSL(date: Date = new Date()): string {
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

export function todayESSL(): string {
  return formatDateESSL(new Date());
}

export function monthStartESSL(): string {
  const d = new Date();
  d.setDate(1);
  return formatDateESSL(d);
}

export function htmlDateToESSL(htmlDate: string): string {
  if (!htmlDate) return "";
  const [yyyy, mm, dd] = htmlDate.split("-");
  return `${dd}/${mm}/${yyyy}`;
}

// API Methods
export async function getAttendanceLogsClient(
  fromDate: string,
  toDate: string,
): Promise<AttendanceRecord[]> {
  const result = await soapRequestClient("GetTransactionsLog", {
    APIKey: CONFIG.apiKey,
    UserName: CONFIG.userName,
    UserPassword: CONFIG.userPassword,
    FromDate: fromDate,
    ToDate: toDate,
  });

  const raw = extractResult(result, "GetTransactionsLog");
  return safeParseResult<AttendanceRecord>(raw);
}

export async function getTodayAttendanceClient(): Promise<AttendanceRecord[]> {
  const today = todayESSL();
  return getAttendanceLogsClient(today, today);
}

export async function getMonthAttendanceClient(): Promise<AttendanceRecord[]> {
  return getAttendanceLogsClient(monthStartESSL(), todayESSL());
}

export async function getEmployeeAttendanceClient(
  empCode: string,
  range: DateRange,
): Promise<AttendanceRecord[]> {
  const allLogs = await getAttendanceLogsClient(range.fromDate, range.toDate);
  return allLogs.filter(
    (log) => log.UserId === empCode || log.EmployeeCode === empCode,
  );
}
