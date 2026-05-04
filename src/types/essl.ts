// types/essl.ts
// =============================================
// eSSL eTimeTrackLite - TypeScript Types
// =============================================

// Attendance / Punch log record
export interface AttendanceRecord {
  UserId: string;
  EmployeeCode?: string;
  EmployeeName: string;
  LogDate: string;
  AttendanceTime: string;
  PunchIn?: string;
  PunchOut?: string;
  Location?: string;
  Status: "Present" | "Absent" | "Late" | "Half Day" | "Success" | string;
  AttendanceStatus?: "P" | "A" | "L" | "H" | string;
  WorkingHours?: string;
  OTHours?: string;
}

// Employee record
export interface Employee {
  EmployeeCode: string;
  EmployeeName: string;
  Department?: string;
  Designation?: string;
  Category?: string;
  EmailId?: string;
  MobileNo?: string;
  JoiningDate?: string;
  CardNo?: string;
}

// Leave record
export interface LeaveRecord {
  EmployeeCode: string;
  EmployeeName?: string;
  FromDate: string;
  ToDate: string;
  LeaveType: string;
  Reason?: string;
  Status: "Pending" | "Approved" | "Rejected" | string;
  Days?: number;
}

// API response wrapper
export interface ESSLApiResponse<T> {
  success: boolean;
  count?: number;
  data?: T;
  error?: string;
}

// SOAP request config
export interface SOAPConfig {
  baseUrl: string;
  userName: string;
  userPassword: string;
  apiKey: string;
}

// Date range params
export interface DateRange {
  fromDate: string; // DD/MM/YYYY
  toDate: string; // DD/MM/YYYY
}

// Add employee params
export interface AddEmployeeParams {
  employeeCode: string;
  employeeName: string;
  department?: string;
  designation?: string;
  emailId?: string;
  mobileNo?: string;
  joiningDate?: string;
}
