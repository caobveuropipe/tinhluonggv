/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SalaryConfig, SalaryCalculationResult, PresetRank } from "./types";

/**
 * Format currency to Vietnamese Dong (VND) with dot separators
 * e.g., 5639400 -> "5.639.400" or with symbol "5.639.400 đ"
 */
export function formatVND(value: number, includeSymbol = true): string {
  const rounded = Math.round(value);
  const formatted = rounded.toLocaleString("vi-VN");
  return includeSymbol ? `${formatted} ₫` : formatted;
}

/**
 * Standard utility to parse inputs with falls back
 */
export function parseFloatSafe(val: any, fallback = 0): number {
  const parsed = parseFloat(String(val).replace(/,/g, "."));
  return isNaN(parsed) ? fallback : parsed;
}

/**
 * Perform exact calculations according to standard civil servant formula
 */
export function calculateSalary(config: SalaryConfig): SalaryCalculationResult {
  const baseSalaryRate = config.baseSalaryRate;
  const coefficient = config.coefficient;
  const preferentialRate = config.preferentialRate / 100;
  const seniorityRate = config.seniorityRate / 100;
  const insuranceRate = config.insuranceRate / 100;

  // 1. Lương cơ bản = Lương cơ sở x Hệ số lương
  const baseSalary = Math.round(baseSalaryRate * coefficient);

  // 2. Phụ cấp ưu đãi nghề = Lương cơ bản x Tỷ lệ phụ cấp ưu đãi
  const preferentialAllowance = Math.round(baseSalary * preferentialRate);

  // 3. Phụ cấp thâm niên = Lương cơ bản x Tỷ lệ thâm niên
  const seniorityAllowance = Math.round(baseSalary * seniorityRate);

  // 4. Bảo hiểm xã hội khấu trừ = (Lương cơ bản + Phụ cấp thâm niên) x Tỷ lệ đóng BH (mặc định 10.5%)
  const insuranceDeduction = Math.round((baseSalary + seniorityAllowance) * insuranceRate);

  // Gross Salary (Total earnings before insurance deduction)
  const grossSalaryBeforeInsurance = baseSalary + preferentialAllowance + seniorityAllowance;

  // Mặc định không theo ngày công (hưởng 100% lương tháng)
  const netSalary = baseSalary + preferentialAllowance + seniorityAllowance - insuranceDeduction;

  // Tính theo ngày công thực tế (nếu được kích hoạt)
  let adjustedBaseSalary = baseSalary;
  let adjustedPreferential = preferentialAllowance;
  let adjustedSeniority = seniorityAllowance;
  let adjustedInsurance = insuranceDeduction;

  if (config.useActualWorkDays && config.standardWorkDays > 0) {
    const ratio = config.actualWorkDays / config.standardWorkDays;
    adjustedBaseSalary = Math.round(baseSalary * ratio);
    adjustedPreferential = Math.round(preferentialAllowance * ratio);
    adjustedSeniority = Math.round(seniorityAllowance * ratio);
    
    // Bảo hiểm xã hội được tính dựa trên lương chính và phụ cấp thâm niên thực tế nhận
    adjustedInsurance = Math.round((adjustedBaseSalary + adjustedSeniority) * insuranceRate);
  }

  const finalNetSalary = adjustedBaseSalary + adjustedPreferential + adjustedSeniority - adjustedInsurance;

  return {
    baseSalary,
    preferentialAllowance,
    seniorityAllowance,
    insuranceDeduction,
    grossSalaryBeforeInsurance,
    netSalary,
    adjustedBaseSalary,
    adjustedPreferential,
    adjustedSeniority,
    adjustedInsurance,
    finalNetSalary,
  };
}

/**
 * Realistic default configuration matching the exact reference image
 */
export const DEFAULT_SALARY_CONFIG: SalaryConfig = {
  name: "Nguyễn Văn A",
  employeeId: "NV-0012",
  department: "Phòng Hành chính - Đào tạo",
  baseSalaryRate: 2340000,  // Lương cơ sở từ 01/07/2024
  coefficient: 2.41,
  preferentialRate: 45,    // 45%
  seniorityRate: 0,        // 0%
  insuranceRate: 10.5,     // 10.5% (BHXH 8%, BHYT 1.5%, BHTN 1%)
  useActualWorkDays: false,
  actualWorkDays: 22,
  standardWorkDays: 22,
};

/**
 * Vietnamese Civic Servant Ranks & Presets
 */
export const CIVIL_SERVANT_PRESETS: PresetRank[] = [
  {
    name: "Mẫu trong hình (Hệ 2.41 + Ưu đãi 45%)",
    category: "Mặc định",
    coefficient: 2.41,
    preferentialRate: 45,
    seniorityRate: 0,
    description: "Cấu hình chuẩn xác theo đúng tranh minh họa đã cung cấp.",
  },
  {
    name: "Chuyên viên (Loại A1 - Bậc 1)",
    category: "Công chức hành chính",
    coefficient: 2.34,
    preferentialRate: 0,
    seniorityRate: 0,
    description: "Công chức tốt nghiệp Đại học bắt đầu tập sự hoặc nhận việc chính thức.",
  },
  {
    name: "Chuyên viên chính (Loại A2.1 - Bậc 3)",
    category: "Công chức hành chính",
    coefficient: 5.08,
    preferentialRate: 0,
    seniorityRate: 12,
    description: "Công chức lâu năm có trình độ cao và có thêm thâm niên công tác 12%.",
  },
  {
    name: "Giáo viên Tiểu học mới ra trường",
    category: "Giáo dục phổ thông",
    coefficient: 2.34,
    preferentialRate: 35,
    seniorityRate: 0,
    description: "Giáo viên Tiểu học Hạng III hưởng phụ cấp đứng lớp 35%.",
  },
  {
    name: "Giáo viên THPT Hạng II (Cựu trào)",
    category: "Giáo dục phổ thông",
    coefficient: 4.00,
    preferentialRate: 30,
    seniorityRate: 15,
    description: "Giáo viên trung học đứng lớp lâu năm, hưởng 30% ưu đãi đứng lớp và 15% thâm niên nghề giáo.",
  },
  {
    name: "Y sĩ / Y tá trung cấp",
    category: "Y tế công cộng",
    coefficient: 2.06,
    preferentialRate: 40,
    seniorityRate: 0,
    description: "Nhân viên y tế cơ sở hệ trung cấp, hưởng phụ cấp ưu đãi nghề y tế 40%.",
  },
  {
    name: "Bác sĩ chính (Hạng II - Bậc 4)",
    category: "Y tế công cộng",
    coefficient: 5.42,
    preferentialRate: 50,
    seniorityRate: 8,
    description: "Bác sĩ trực tiếp điều trị tại bệnh viện lớn, ưu đãi nghề 50% và thâm niên 8%.",
  },
  {
    name: "Chuyên viên cao cấp (Loại A3.1 - Bậc 5)",
    category: "Quản lý / Nghiên cứu",
    coefficient: 7.56,
    preferentialRate: 0,
    seniorityRate: 20,
    description: "Vị trí chuyên gia hoặc cán bộ quản lý cấp cao có phụ cấp thâm niên vượt khung.",
  },
];
