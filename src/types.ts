/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SalaryConfig {
  id?: string;
  name: string;
  employeeId?: string;
  department?: string;
  baseSalaryRate: number;     // Lương cơ sở (đơn vị: VNĐ, mặc định: 2.340.000đ)
  coefficient: number;        // Hệ số lương (mặc định: 2.41)
  preferentialRate: number;    // Tỷ lệ phụ cấp ưu đãi nghề (%, mặc định: 45)
  seniorityRate: number;       // Tỷ lệ thâm niên (%, mặc định: 0)
  insuranceRate: number;       // Tỷ lệ bảo hiểm xã hội (%, mặc định: 10.5)
  
  // Thực tế công tác (Tính thêm ngày công)
  useActualWorkDays: boolean;  // Có tính lương theo ngày công hay không?
  actualWorkDays: number;     // Số ngày làm việc thực tế (mặc định 22)
  standardWorkDays: number;   // Số ngày công quy chuẩn của tháng (mặc định 22)
}

export interface PresetRank {
  name: string;
  category: string;
  coefficient: number;
  preferentialRate: number;
  seniorityRate: number;
  description: string;
}

export interface SalaryCalculationResult {
  baseSalary: number;         // 1. Lương cơ bản = Lương cơ sở * Hệ số lương
  preferentialAllowance: number; // 2. Phụ cấp ưu đãi nghề = Lương cơ bản * Tỷ lệ ưu đãi
  seniorityAllowance: number;  // 3. Phụ cấp thâm niên = Lương cơ bản * Tỷ lệ thâm niên
  insuranceDeduction: number;  // 4. Bảo hiểm xã hội khấu trừ = (Lương cơ bản + Phụ cấp thâm niên) * Tỷ lệ BHXH
  grossSalaryBeforeInsurance: number; // Tổng thu nhập trước khi trừ bảo hiểm = (1) + (2) + (3)
  netSalary: number;          // TỔNG LƯƠNG THỰC NHẬN = (1) + (2) + (3) - (4)
  
  // Tùy chọn theo ngày công thực tế
  adjustedBaseSalary: number;  // Đã điều chỉnh theo ngày công thực tế
  adjustedPreferential: number;
  adjustedSeniority: number;
  adjustedInsurance: number;
  finalNetSalary: number;      // Thực nhận cuối cùng sau khi nhân tỉ lệ ngày công (nếu bật)
}
