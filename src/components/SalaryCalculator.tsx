/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { SalaryConfig } from "../types";
import { calculateSalary, formatVND, DEFAULT_SALARY_CONFIG } from "../utils";
import { 
  Sliders, FileSpreadsheet, Settings, Printer, Info, HelpCircle, 
  User, CheckCircle, Calculator, CalendarDays, RefreshCw, AlertCircle
} from "lucide-react";

interface SalaryCalculatorProps {
  config: SalaryConfig;
  onChangeConfig: (newConfig: SalaryConfig) => void;
  onSaveCurrent: () => void;
  savedConfigsCount: number;
}

export default function SalaryCalculator({
  config,
  onChangeConfig,
  onSaveCurrent,
  savedConfigsCount,
}: SalaryCalculatorProps) {
  const [showAdvanced, setShowAdvanced] = React.useState(false);
  const [justSaved, setJustSaved] = React.useState(false);

  // Auto-calculated outputs
  const calculated = React.useMemo(() => calculateSalary(config), [config]);

  // Gross, deductions and net for top bento indicators
  const grossValue = config.useActualWorkDays 
    ? (calculated.adjustedBaseSalary + calculated.adjustedPreferential + calculated.adjustedSeniority) 
    : calculated.grossSalaryBeforeInsurance;

  const deductionsValue = config.useActualWorkDays 
    ? calculated.adjustedInsurance 
    : calculated.insuranceDeduction;

  const netValue = config.useActualWorkDays 
    ? calculated.finalNetSalary 
    : calculated.netSalary;

  const netPercent = grossValue > 0 ? Math.round((netValue / grossValue) * 100) : 0;

  // Handle generic state updates safely
  const updateField = (field: keyof SalaryConfig, value: any) => {
    onChangeConfig({
      ...config,
      [field]: value,
    });
  };

  // Reset to original image's precise mock values
  const handleResetToDefault = () => {
    onChangeConfig({
      ...DEFAULT_SALARY_CONFIG,
      // Keep individual names if they exist
      name: config.name || DEFAULT_SALARY_CONFIG.name,
      employeeId: config.employeeId || DEFAULT_SALARY_CONFIG.employeeId,
      department: config.department || DEFAULT_SALARY_CONFIG.department,
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" id="salary-calculator-component">
      
      {/* Dynamic Bento Summary Widgets Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 no-print" id="bento-summary-row">
        {/* Widget 1: Gross Salary */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 flex flex-col justify-between" id="bento-gross-card">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
              Tổng Thu Nhập (Gross)
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-display transition duration-300">
              {formatVND(grossValue, false)} <span className="text-xs font-semibold text-slate-400">VND/tháng</span>
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Gồm lương chính & các khoản phụ cấp</span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 bg-indigo-50 text-indigo-700 rounded capitalize">Trước đóng bảo hiểm</span>
          </div>
        </div>

        {/* Widget 2: Deductions */}
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 flex flex-col justify-between" id="bento-deductions-card">
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
              Tổng Khoản Giảm Trừ
            </p>
            <p className="text-2xl sm:text-3xl font-extrabold text-rose-500 font-display transition duration-300">
              -{formatVND(deductionsValue, false)} <span className="text-xs font-semibold text-slate-400">VND/tháng</span>
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
            <span>Mức đóng trích nộp cá nhân ({config.insuranceRate}%)</span>
            <span className="text-[10px] font-mono font-bold text-rose-600">BH Bắt buộc</span>
          </div>
        </div>

        {/* Widget 3: Net Salary (Premium Indigo) */}
        <div className="bg-indigo-650 rounded-2xl p-6 shadow-md shadow-indigo-100/50 flex flex-col justify-between relative overflow-hidden" id="bento-net-card">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-white/10 rounded-full blur-sm pointer-events-none"></div>
          <div>
            <p className="text-[10px] font-bold text-indigo-100 uppercase tracking-wider mb-1 flex items-center gap-1.5 relative z-10">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
              Lương Thực Nhận (Net)
            </p>
            <p className="text-3xl sm:text-4xl font-black text-white relative z-10 transition duration-300">
              {formatVND(netValue, false)} <span className="text-xs font-semibold text-indigo-100">VND</span>
            </p>
          </div>
          
          <div className="mt-4 relative z-10">
            <div className="flex items-center justify-between text-[10px] text-indigo-50 font-bold uppercase mb-1">
              <span>Được nhận thực tế</span>
              <span>{netPercent}% Gross</span>
            </div>
            <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
              <div 
                style={{ width: `${netPercent}%` }} 
                className="h-full bg-white rounded-full transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="salary-calculator-grid">
        
        {/* LEFT COLUMN: Controls & Parameters Configuration (lg:col-span-5) */}
        <div className="lg:col-span-5 space-y-6 no-print" id="calculator-input-panel">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <span className="w-1.5 h-5 bg-indigo-500 rounded-full"></span>
              <span>Cấu hình hệ số & rào cản tỷ lệ</span>
            </h3>
            
            <button
              type="button"
              id="btn-reset-default"
              onClick={handleResetToDefault}
              className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 transition px-2.5 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100/80 cursor-pointer"
              title="Đặt lại thông số mặc định giống tranh minh họa"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Đặt lại như hình</span>
            </button>
          </div>

          <div className="space-y-5">
            
            {/* Employee profile attributes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-200/60">
              <div className="col-span-1 md:col-span-2">
                <label className="block text-xs font-semibold text-slate-500 mb-1" htmlFor="input-emp-name">
                  Họ tên nhân sự
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    id="input-emp-name"
                    value={config.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className="w-full text-xs pl-9 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white"
                    placeholder="Nguyễn Văn A"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1" htmlFor="input-emp-id">
                  Mã nhân viên / ID
                </label>
                <input
                  type="text"
                  id="input-emp-id"
                  value={config.employeeId || ""}
                  onChange={(e) => updateField("employeeId", e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white font-mono"
                  placeholder="NV-0012"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1" htmlFor="input-emp-dept">
                  Bộ phận / Phòng ban
                </label>
                <input
                  type="text"
                  id="input-emp-dept"
                  value={config.department || ""}
                  onChange={(e) => updateField("department", e.target.value)}
                  className="w-full text-xs px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white"
                  placeholder="Hành chính - Nhân sự"
                />
              </div>
            </div>

            {/* 1. Base Salary Rate (Lương cơ sở) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700 flex items-center gap-1" htmlFor="input-base-rate">
                  <span>Mức Lương Cơ Sở (VNĐ/tháng)</span>
                  <span className="inline-flex items-center text-[10px] bg-amber-100 text-amber-700 font-medium px-1.5 py-0.5 rounded-full">
                    Kể từ 01/07/2024
                  </span>
                </label>
              </div>
              <input
                type="number"
                id="input-base-rate"
                value={config.baseSalaryRate}
                step="10000"
                min="1000000"
                max="10000000"
                onChange={(e) => updateField("baseSalaryRate", Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full text-xs px-3.5 py-2.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 font-mono font-bold text-slate-800 bg-white"
              />
              <p className="text-[10px] text-slate-400">
                Lương cơ sở pháp định chuẩn ở Việt Nam hiện nay là <span className="font-semibold text-slate-500">2.340.000 ₫</span>
              </p>
            </div>

            {/* 2. Coefficient (Hệ số lương) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700" htmlFor="input-coefficient-num">
                  Hệ số lương
                </label>
                <input
                  type="number"
                  id="input-coefficient-num"
                  value={config.coefficient}
                  step="0.01"
                  min="0.1"
                  max="12.0"
                  onChange={(e) => updateField("coefficient", Math.max(0.01, parseFloat(e.target.value) || 0))}
                  className="w-16 text-center text-xs px-1 py-1 border border-slate-200 rounded-lg focus:outline-indigo-500 focus:outline-1 font-mono font-bold text-indigo-700 bg-indigo-50/20"
                />
              </div>
              
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  id="input-coefficient-slider"
                  min="1.0"
                  max="10.0"
                  step="0.01"
                  value={config.coefficient}
                  onChange={(e) => updateField("coefficient", parseFloat(e.target.value))}
                  className="grow h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 px-1 font-mono">
                <span>Min: 1.0</span>
                <span>Max: 10.0</span>
              </div>
            </div>

            {/* 3. Preferential Allowance Rate (Tỷ lệ phụ cấp ưu đãi nghề) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700" htmlFor="input-pref-rate-num">
                  Tỷ lệ Phụ cấp ưu đãi nghề (%)
                </label>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    id="input-pref-rate-num"
                    value={config.preferentialRate}
                    min="0"
                    max="150"
                    onChange={(e) => updateField("preferentialRate", Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-14 text-center text-xs px-1 py-1 border border-slate-200 rounded-lg focus:outline-indigo-500 focus:outline-1 font-mono font-bold text-slate-700"
                  />
                  <span className="text-xs text-slate-500">%</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  id="input-pref-rate-slider"
                  min="0"
                  max="100"
                  step="5"
                  value={config.preferentialRate}
                  onChange={(e) => updateField("preferentialRate", parseInt(e.target.value))}
                  className="grow h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 px-1 font-mono">
                <span>0% (Hành chính)</span>
                <span>45% (Như hình)</span>
                <span>100% (Y tế dự phòng)</span>
              </div>
            </div>

            {/* 4. Seniority Allowance Rate (Tỷ lệ thâm niên nghề) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-700" htmlFor="input-sen-rate-num">
                  Tỷ lệ Thâm niên công tác (%)
                </label>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    id="input-sen-rate-num"
                    value={config.seniorityRate}
                    min="0"
                    max="100"
                    onChange={(e) => updateField("seniorityRate", Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-14 text-center text-xs px-1 py-1 border border-slate-200 rounded-lg focus:outline-indigo-500 focus:outline-1 font-mono font-bold text-slate-700"
                  />
                  <span className="text-xs text-slate-500">%</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <input
                  type="range"
                  id="input-sen-rate-slider"
                  min="0"
                  max="50"
                  step="1"
                  value={config.seniorityRate}
                  onChange={(e) => updateField("seniorityRate", parseInt(e.target.value))}
                  className="grow h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                />
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 px-1 font-mono">
                <span>0% (Không đóng)</span>
                <span>5% (Năm thứ 6)</span>
                <span>50% (Tối đa)</span>
              </div>
            </div>

            {/* Expander Trigger for Advanced features: Ngày công, Bảo hiểm tỷ lệ */}
            <div className="pt-2 border-t border-slate-100">
              <button
                type="button"
                id="btn-toggle-advanced"
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="w-full flex items-center justify-between py-2 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition cursor-pointer"
              >
                <span className="flex items-center gap-1.5">
                  <Settings className="w-4 h-4" />
                  <span>Cài đặt nâng cao (Ngày công & Bảo hiểm)</span>
                </span>
                <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-sans">
                  {showAdvanced ? "Đóng" : "Mở rộng"}
                </span>
              </button>

              {showAdvanced && (
                <div className="mt-3.5 space-y-4 pt-3.5 border-t border-slate-100/60 animate-fade-in">
                  
                  {/* Dynamic Insurance rate custom option */}
                  <div className="space-y-2 p-3 rounded-xl bg-slate-50/50 border border-slate-100/80">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700">Tỷ lệ Trích nộp BH cá nhân</span>
                      <div className="flex items-center gap-1">
                        <input
                          type="number"
                          id="input-ins-rate-num"
                          value={config.insuranceRate}
                          step="0.5"
                          min="0"
                          max="30"
                          onChange={(e) => updateField("insuranceRate", Math.max(0, parseFloat(e.target.value) || 0))}
                          className="w-14 text-center text-xs px-1 py-1 border border-slate-200 rounded-lg focus:outline-indigo-500 focus:outline-1 font-mono font-bold text-slate-700"
                        />
                        <span className="text-xs text-slate-500">%</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400">
                      Mặc định là <span className="font-semibold text-slate-500">10.5%</span> (8% BHXH + 1.5% BHYT + 1% BHTN) theo quy chế luật Bảo hiểm Việt Nam.
                    </p>
                  </div>

                  {/* Worked Days Proportion Toggle */}
                  <div className="space-y-3 p-3.5 rounded-xl bg-slate-50/50 border border-slate-100/80">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                        <CalendarDays className="w-4 h-4 text-indigo-500" />
                        <span>Tính lương theo ngày công thực tế</span>
                      </span>
                      <button
                        type="button"
                        id="btn-toggle-actual-days"
                        onClick={() => updateField("useActualWorkDays", !config.useActualWorkDays)}
                        className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                          config.useActualWorkDays ? "bg-indigo-600" : "bg-slate-200"
                        }`}
                      >
                        <span
                          className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
                            config.useActualWorkDays ? "translate-x-4" : "translate-x-0"
                          }`}
                        />
                      </button>
                    </div>

                    {config.useActualWorkDays && (
                      <div className="space-y-3 pt-2.5 border-t border-slate-100/60 grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-1" htmlFor="input-actual-days">
                            Ngày làm thực tế
                          </label>
                          <input
                            type="number"
                            id="input-actual-days"
                            value={config.actualWorkDays}
                            min="0"
                            max="31"
                            onChange={(e) => updateField("actualWorkDays", Math.min(31, Math.max(0, parseInt(e.target.value) || 0)))}
                            className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-lg focus:outline-indigo-500 font-mono font-bold"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-semibold text-slate-500 mb-1" htmlFor="input-std-days">
                            Công chuậ̉n tháng
                          </label>
                          <input
                            type="number"
                            id="input-std-days"
                            value={config.standardWorkDays}
                            min="1"
                            max="31"
                            onChange={(e) => updateField("standardWorkDays", Math.min(31, Math.max(1, parseInt(e.target.value) || 1)))}
                            className="w-full text-xs px-2.5 py-1.5 border border-slate-200 rounded-lg focus:outline-indigo-500 font-mono font-bold"
                          />
                        </div>
                        <div className="col-span-2 text-[10px] text-amber-600 font-medium leading-normal flex items-start gap-1">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>Lương và phụ cấp sẽ nhân tỷ lệ hưởng thực tế tương ứng: ({config.actualWorkDays} / {config.standardWorkDays} ngày công).</span>
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              )}
            </div>

          </div>

          {/* Quick Primary Actions */}
          <div className="mt-6 pt-5 border-t border-slate-100 flex gap-3">
            <button
              type="button"
              id="btn-calculator-save"
              onClick={() => {
                onSaveCurrent();
                setJustSaved(true);
                setTimeout(() => setJustSaved(false), 2000);
              }}
              className="grow flex items-center justify-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-xl text-xs transition duration-200 shadow-xs hover:shadow-md cursor-pointer"
            >
              {justSaved ? (
                <>
                  <CheckCircle className="w-4 h-4 text-emerald-300 animate-bounce" />
                  <span>Đã lưu thành công!</span>
                </>
              ) : (
                <>
                  <Calculator className="w-4 h-4" />
                  <span>Lưu vào Danh sách bảng lương</span>
                </>
              )}
            </button>
            
            <button
              type="button"
              id="btn-calculator-print"
              onClick={handlePrint}
              className="p-2.5 text-slate-500 hover:text-slate-800 hover:bg-slate-50 border border-slate-200 rounded-xl transition cursor-pointer"
              title="In phiếu lương nhân sự này"
            >
              <Printer className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Small statistics/chart representation based on active parameters */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div className="mb-4">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-3.5 bg-indigo-500 rounded-full"></span>
              Phân bổ cơ cấu tiền lương (VND/tháng)
            </h4>
          </div>

          {/* Pure CSS/SVG Dynamic Stacked ProgressBar bar or pie breakdown */}
          <div className="space-y-3">
            {/* Visual Bar of Income vs Deductions */}
            <div className="h-6 w-full rounded-lg overflow-hidden bg-slate-100 flex">
              <div 
                style={{ width: `${(calculated.baseSalary / calculated.grossSalaryBeforeInsurance) * 100}%` }}
                className="bg-indigo-500 h-full transition-all duration-300 relative group"
                title={`Lương cơ bản: ${formatVND(calculated.baseSalary)}`}
              />
              <div 
                style={{ width: `${(calculated.preferentialAllowance / calculated.grossSalaryBeforeInsurance) * 100}%` }}
                className="bg-emerald-500 h-full transition-all duration-300"
                title={`Phụ cấp ưu đãi: ${formatVND(calculated.preferentialAllowance)}`}
              />
              {calculated.seniorityAllowance > 0 && (
                <div 
                  style={{ width: `${(calculated.seniorityAllowance / calculated.grossSalaryBeforeInsurance) * 100}%` }}
                  className="bg-amber-500 h-full transition-all duration-300"
                  title={`Phụ cấp thâm niên: ${formatVND(calculated.seniorityAllowance)}`}
                />
              )}
            </div>

            {/* Colors description */}
            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 pt-1 font-sans">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 block"></span>
                <span>Lương cơ bản: <strong className="text-slate-700 font-mono">{formatVND(config.useActualWorkDays ? calculated.adjustedBaseSalary : calculated.baseSalary)}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 block"></span>
                <span>Ưu đãi: <strong className="text-slate-700 font-mono">{formatVND(config.useActualWorkDays ? calculated.adjustedPreferential : calculated.preferentialAllowance)}</strong></span>
              </div>
              {calculated.seniorityAllowance > 0 && (
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 block"></span>
                  <span>Thâm niên: <strong className="text-slate-700 font-mono">{formatVND(config.useActualWorkDays ? calculated.adjustedSeniority : calculated.seniorityAllowance)}</strong></span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 block"></span>
                <span>Khấu trừ BHXH ({config.insuranceRate}%): <strong className="text-rose-600 font-mono">{formatVND(config.useActualWorkDays ? calculated.adjustedInsurance : calculated.insuranceDeduction)}</strong></span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: Interactive Vietnamese Salary Table exactly mirroring original image (lg:col-span-7) */}
      <div className="lg:col-span-7" id="salary-sheet-card">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8 relative overflow-hidden print:p-0 print:border-none print:shadow-none">
          
          {/* Subtle design seal watermark behind the salary list strictly for premium look (no-print) */}
          <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-gradient-to-br from-indigo-50/20 to-indigo-100/10 -z-10 no-print" />
          
          <div className="border-b border-dashed border-slate-250 pb-5 mb-6 text-center lg:text-left">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div>
                <span className="text-[10px] font-semibold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full uppercase tracking-wider font-sans">
                  Phiếu Lương Chi Tiết
                </span>
                <h2 className="text-lg font-bold text-slate-900 font-display mt-2 uppercase tracking-tight">
                  BẢNG TÍNH LƯƠNG CHI TIẾT
                </h2>
              </div>
              
              <div className="text-center sm:text-right font-mono text-[11px] text-slate-400 self-center sm:self-end">
                <div>Bộ phận: <strong className="text-slate-600 font-sans">{config.department || "Hành chính — Đào tạo"}</strong></div>
                <div>Nhân viên: <strong className="text-slate-700 font-sans">{config.name || "Nguyễn Văn A"}</strong></div>
                {config.employeeId && <div>Mã số: <strong className="text-slate-700">{config.employeeId}</strong></div>}
              </div>
            </div>
          </div>

          {/* Actual Table Component simulating the image perfectly */}
          <div className="overflow-x-auto min-w-full">
            <table className="w-full text-xs text-slate-700 border-collapse" id="vietnamese-salary-sheet-table">
              <thead>
                <tr className="border-b border-slate-200 text-slate-400 font-medium pb-2 text-left">
                  <th className="py-3 px-2 font-display uppercase tracking-wider font-semibold text-[10px] w-2/5">Thành phần lương</th>
                  <th className="py-3 px-2 font-display uppercase tracking-wider font-semibold text-[10px] w-1/5 hidden sm:table-cell">Công thức tính (chữ)</th>
                  <th className="py-3 px-2 font-display uppercase tracking-wider font-semibold text-[10px] w-1/5">Công thức tính (số)</th>
                  <th className="py-3 px-2 font-display uppercase tracking-wider font-semibold text-[10px] text-right w-1/5">Thành tiền (VND)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150">
                
                {/* 1. Lương cơ bản */}
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-4.5 px-2">
                    <div className="font-semibold text-slate-900">1. Lương cơ bản</div>
                    <div className="text-[10px] text-slate-400 sm:hidden mt-0.5">Lương cơ sở × Hệ số lương</div>
                  </td>
                  <td className="py-4.5 px-2 text-slate-500 hidden sm:table-cell">
                    Lương cơ sở × Hệ số lương
                  </td>
                  <td className="py-4.5 px-2 font-mono text-slate-650">
                    {formatVND(config.baseSalaryRate, false)} × {config.coefficient}
                  </td>
                  <td className="py-4.5 px-2 text-right font-mono font-semibold text-slate-900">
                    {formatVND(calculated.baseSalary, false)}
                  </td>
                </tr>

                {/* 2. Phụ cấp ưu đãi nghề */}
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-4.5 px-2">
                    <div className="font-semibold text-slate-900">2. Phụ cấp ưu đãi nghề</div>
                    <div className="text-[10px] text-slate-400 sm:hidden mt-0.5">Lương cơ bản × Tỷ lệ phụ cấp ưu đãi</div>
                  </td>
                  <td className="py-4.5 px-2 text-slate-500 hidden sm:table-cell">
                    Lương cơ bản × Tỷ lệ phụ cấp ưu đãi
                  </td>
                  <td className="py-4.5 px-2 font-mono text-slate-650">
                    {formatVND(calculated.baseSalary, false)} × {config.preferentialRate}%
                  </td>
                  <td className="py-4.5 px-2 text-right font-mono font-semibold text-slate-900">
                    {formatVND(calculated.preferentialAllowance, false)}
                  </td>
                </tr>

                {/* 3. Phụ cấp thâm niên */}
                <tr className="hover:bg-slate-50/50 transition">
                  <td className="py-4.5 px-2">
                    <div className="font-semibold text-slate-900">3. Phụ cấp thâm niên</div>
                    <div className="text-[10px] text-slate-400 sm:hidden mt-0.5 font-sans">Lương cơ bản × Tỷ lệ thâm niên</div>
                  </td>
                  <td className="py-4.5 px-2 text-slate-500 hidden sm:table-cell">
                    Lương cơ bản × Tỷ lệ thâm niên
                  </td>
                  <td className="py-4.5 px-2 font-mono text-slate-650">
                    {formatVND(calculated.baseSalary, false)} × {config.seniorityRate}%
                  </td>
                  <td className="py-4.5 px-2 text-right font-mono font-semibold text-slate-900">
                    {formatVND(calculated.seniorityAllowance, false)}
                  </td>
                </tr>

                {/* 4. Bảo hiểm xã hội */}
                <tr className="hover:bg-slate-50/50 transition bg-rose-50/10">
                  <td className="py-4.5 px-2">
                    <div className="font-semibold text-slate-900">4. Bảo hiểm xã hội</div>
                    <span className="text-[10px] text-slate-400 block font-normal">(Khấu trừ {config.insuranceRate}%)</span>
                    <div className="text-[10px] text-slate-400 sm:hidden mt-0.5 font-sans">(Lương cơ bản + Phụ cấp thâm niên) × {config.insuranceRate}%</div>
                  </td>
                  <td className="py-4.5 px-2 text-slate-500 hidden sm:table-cell leading-relaxed">
                    (Lương cơ bản + Phụ cấp thâm niên) × {config.insuranceRate}%
                  </td>
                  <td className="py-4.5 px-2 font-mono text-slate-650 leading-normal">
                    ({formatVND(calculated.baseSalary, false)} + {calculated.seniorityAllowance}) × {config.insuranceRate}%
                  </td>
                  <td className="py-4.5 px-2 text-right font-mono font-semibold text-rose-600">
                    {formatVND(calculated.insuranceDeduction, false)}
                  </td>
                </tr>

                {/* TỔNG LƯƠNG THỰC NHẬN (Based on standard contract) */}
                <tr className="bg-slate-100 font-semibold border-t-2 border-slate-400 text-slate-900">
                  <td className="py-5 px-3 uppercase text-slate-800 tracking-tight font-bold font-display">
                    TỔNG LƯƠNG THỰC NHẬN
                  </td>
                  <td className="py-5 px-2 hidden sm:table-cell font-display font-bold">
                    (1) + (2) + (3) - (4)
                  </td>
                  <td className="py-5 px-2 font-mono text-slate-700 leading-normal font-medium max-w-[200px] break-words">
                    {formatVND(calculated.baseSalary, false)} + {formatVND(calculated.preferentialAllowance, false)} + {calculated.seniorityAllowance} - {formatVND(calculated.insuranceDeduction, false)}
                  </td>
                  <td className="py-5 px-3 text-right font-mono text-sm font-bold text-indigo-950">
                    {formatVND(calculated.netSalary)}
                  </td>
                </tr>

                {/* ADJUSTED PROPORTION (Only displays if work days coefficient calculation is enabled) */}
                {config.useActualWorkDays && (
                  <>
                    <tr className="bg-amber-50/30 no-print">
                      <td colSpan={4} className="py-3 px-3 text-center text-amber-800 text-[11px] font-medium border-t border-amber-100">
                        Hệ số công thực tế bổ sung: <span className="font-bold">{config.actualWorkDays} / {config.standardWorkDays} ngày</span>
                      </td>
                    </tr>
                    
                    <tr className="bg-indigo-50/60 font-semibold text-slate-900 border-t border-indigo-200">
                      <td className="py-5.5 px-3 uppercase text-indigo-900 tracking-tight font-extrabold font-display">
                        LƯƠNG THỰC NHẬN CUỐI
                        <span className="block text-[10px] text-slate-500 font-sans font-normal lowercase mt-0.5">
                          (Đã quy đổi ngày công thực tế)
                        </span>
                      </td>
                      <td className="py-5.5 px-2 hidden sm:table-cell text-indigo-900 font-display font-medium">
                        (Mức gốc × {config.actualWorkDays}/{config.standardWorkDays})
                      </td>
                      <td className="py-5.5 px-2 font-mono text-indigo-900 max-w-[200px] break-words text-[11px] font-normal leading-normal">
                        ({formatVND(calculated.baseSalary, false)} + {formatVND(calculated.preferentialAllowance, false)} + {calculated.seniorityAllowance} - {formatVND(calculated.insuranceDeduction, false)}) × {config.actualWorkDays}/{config.standardWorkDays}
                      </td>
                      <td className="py-5.5 px-3 text-right font-mono text-base font-extrabold text-indigo-700">
                        {formatVND(calculated.finalNetSalary)}
                      </td>
                    </tr>
                  </>
                )}

              </tbody>
            </table>
          </div>

          {/* Quick Notice footer block inside pay slip */}
          <div className="mt-8 pt-5 border-t border-slate-100 text-[11px] text-slate-400 italic font-sans flex items-start gap-1.5 leading-normal">
            <Info className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            <span>
              Mức tính lương này được tự động cập nhật dựa trên công bố mức lương cơ sở nhà nước hiện đại bậc nhất ({formatVND(config.baseSalaryRate)}/tháng). Thước đo mang tính chất chính xác, áp dụng làm cơ sở đối chứng kế toán đơn nghiệp.
            </span>
          </div>

          {/* Dedicated print-only authorization sign stamp (will only display on paper print output) */}
          <div className="hidden print:grid grid-cols-2 gap-8 text-center mt-12 text-xs font-sans pb-12">
            <div>
              <p className="font-semibold uppercase text-slate-700">Người lập bảng</p>
              <p className="text-slate-400 mt-2 text-[10px]">(Ký, ghi rõ họ tên)</p>
              <div className="h-16"></div>
              <p className="font-bold text-slate-800">{config.name || "Nguyễn Văn A"}</p>
            </div>
            
            <div>
              <p className="font-semibold uppercase text-slate-700">Thủ trưởng đơn vị</p>
              <p className="text-slate-400 mt-2 text-[10px]">(Ký tên và đóng dấu)</p>
              <div className="h-16"></div>
              <p className="font-bold text-slate-500">..........................................</p>
            </div>
          </div>

        </div>
      </div>

    </div>
    </div>
  );
}
