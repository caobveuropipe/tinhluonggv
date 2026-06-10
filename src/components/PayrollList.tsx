/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { SalaryConfig } from "../types";
import { calculateSalary, formatVND } from "../utils";
import { 
  Users, Trash2, Download, RefreshCw, FileText, 
  TrendingUp, Wallet, ShieldCheck, Briefcase, PlusCircle, CheckCircle2 
} from "lucide-react";

interface PayrollListProps {
  savedConfigs: SalaryConfig[];
  onSelectConfig: (config: SalaryConfig) => void;
  onDeleteConfig: (id: string) => void;
  onClearAll: () => void;
  onRestoreMockData: () => void;
  onSaveCurrent: () => void;
  currentConfig: SalaryConfig;
}

export default function PayrollList({
  savedConfigs,
  onSelectConfig,
  onDeleteConfig,
  onClearAll,
  onRestoreMockData,
  onSaveCurrent,
  currentConfig,
}: PayrollListProps) {
  // Compute aggregated stats
  const stats = React.useMemo(() => {
    let totalGross = 0;
    let totalNet = 0;
    let totalInsurance = 0;
    let totalCount = savedConfigs.length;
    let avgCoefficient = 0;

    savedConfigs.forEach((cfg) => {
      const res = calculateSalary(cfg);
      if (cfg.useActualWorkDays) {
        totalGross += res.adjustedBaseSalary + res.adjustedPreferential + res.adjustedSeniority;
        totalNet += res.finalNetSalary;
        totalInsurance += res.adjustedInsurance;
      } else {
        totalGross += res.grossSalaryBeforeInsurance;
        totalNet += res.netSalary;
        totalInsurance += res.insuranceDeduction;
      }
      avgCoefficient += cfg.coefficient;
    });

    return {
      totalGross,
      totalNet,
      totalInsurance,
      totalCount,
      avgCoefficient: totalCount > 0 ? (avgCoefficient / totalCount).toFixed(2) : "0.00",
    };
  }, [savedConfigs]);

  // Export payroll list to CSV
  const handleExportCSV = () => {
    if (savedConfigs.length === 0) return;
    
    // Add UTF-8 BOM so Excel displays Vietnamese correctly
    let csvContent = "\uFEFF";
    
    // Header
    csvContent += "STT,Họ và Tên,Mã NV/Chức vụ,Bộ phận,Lương cơ sở,Hệ số lương,Lương cơ bản,Phụ cấp ưu đãi (%),Phụ cấp ưu đãi (VNĐ),Phụ cấp thâm niên (%),Phụ cấp thâm niên (VNĐ),BHXH khấu trừ (10.5%),Tổng thực nhận (VNĐ),Ngày công thực tế,Tính lương theo ngày công\n";
    
    savedConfigs.forEach((cfg, idx) => {
      const res = calculateSalary(cfg);
      const row = [
        idx + 1,
        `"${cfg.name.replace(/"/g, '""')}"`,
        `"${(cfg.employeeId || "").replace(/"/g, '""')}"`,
        `"${(cfg.department || "").replace(/"/g, '""')}"`,
        cfg.baseSalaryRate,
        cfg.coefficient,
        res.baseSalary,
        cfg.preferentialRate,
        cfg.useActualWorkDays ? res.adjustedPreferential : res.preferentialAllowance,
        cfg.seniorityRate,
        cfg.useActualWorkDays ? res.adjustedSeniority : res.seniorityAllowance,
        cfg.useActualWorkDays ? res.adjustedInsurance : res.insuranceDeduction,
        cfg.useActualWorkDays ? res.finalNetSalary : res.netSalary,
        cfg.actualWorkDays,
        cfg.useActualWorkDays ? "Có" : "Không"
      ];
      csvContent += row.join(",") + "\n";
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `payroll_bang_luong_chi_tiet_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-6" id="payroll-list-component">
      {/* Action Header Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <span className="w-1.5 h-5 bg-indigo-500 rounded-full"></span>
            <span>Quản lý quỹ lương nhân sự ({savedConfigs.length})</span>
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Lưu trữ nhiều cấu hình lương nhân sự khác nhau để tiện so sánh, theo dõi tổng chi và xuất dữ liệu.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          <button
            type="button"
            id="btn-save-current"
            onClick={onSaveCurrent}
            className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium transition shadow-xs hover:shadow-md cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Thêm cấu hình đang xem</span>
          </button>

          {savedConfigs.length > 0 ? (
            <button
              type="button"
              id="btn-export-csv"
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 px-4 py-2 rounded-xl font-medium transition cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Xuất Excel/CSV</span>
            </button>
          ) : null}

          <button
            type="button"
            id="btn-mock-data"
            onClick={onRestoreMockData}
            className="flex items-center gap-1.5 bg-slate-100 text-slate-700 hover:bg-slate-200 px-3 py-2 rounded-xl font-medium transition cursor-pointer"
            title="Khôi phục hoặc nạp dữ liệu mẫu nhân sự đa dạng"
          >
            <RefreshCw className="w-4 h-4" />
            <span>{savedConfigs.length === 0 ? "Nạp dữ liệu mẫu" : "Làm mới mẫu"}</span>
          </button>

          {savedConfigs.length > 0 && (
            <button
              type="button"
              id="btn-clear-all"
              onClick={() => {
                if (confirm("Bạn có chắc chắn muốn xóa toàn bộ danh sách bảng lương?")) {
                  onClearAll();
                }
              }}
              className="flex items-center gap-1.5 bg-rose-50 text-rose-600 hover:bg-rose-100 border border-rose-200 px-3 py-2 rounded-xl font-medium transition cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Xóa sạch</span>
            </button>
          )}
        </div>
      </div>

      {savedConfigs.length > 0 ? (
        <>
          {/* Statistical Bento Widget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-indigo-50/70 to-indigo-100/30 p-5 rounded-2xl border border-indigo-100 shadow-3xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-indigo-700 tracking-wider uppercase">Tổng thanh toán thực nhận</span>
                <Wallet className="w-4 h-4 text-indigo-600" />
              </div>
              <p className="text-xl font-bold text-indigo-900 font-display">
                {formatVND(stats.totalNet)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Quỹ lương thực lãnh cho {stats.totalCount} nhân viên
              </p>
            </div>

            <div className="bg-gradient-to-br from-emerald-50/70 to-emerald-100/30 p-5 rounded-2xl border border-emerald-150 shadow-3xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-emerald-700 tracking-wider uppercase font-sans">Tổng quỹ lương trước đóng</span>
                <TrendingUp className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-xl font-bold text-emerald-900 font-display">
                {formatVND(stats.totalGross)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Lương cơ bản + Phụ cấp toàn phòng ban
              </p>
            </div>

            <div className="bg-gradient-to-br from-rose-50/50 to-rose-100/20 p-5 rounded-2xl border border-rose-100 shadow-3xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-rose-700 tracking-wider uppercase font-sans">Tổng bảo hiểm trích nộp</span>
                <ShieldCheck className="w-4 h-4 text-rose-600" />
              </div>
              <p className="text-xl font-bold text-rose-900 font-display">
                {formatVND(stats.totalInsurance)}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Khoản trích 10.5% nộp về BHXH Việt Nam
              </p>
            </div>

            <div className="bg-gradient-to-br from-sky-50/50 to-sky-100/20 p-5 rounded-2xl border border-sky-100 shadow-3xs">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-sky-700 tracking-wider uppercase font-sans">Hệ số trung bình</span>
                <Briefcase className="w-4 h-4 text-sky-600" />
              </div>
              <p className="text-xl font-bold text-sky-900 font-display">
                {stats.avgCoefficient}
              </p>
              <p className="text-[11px] text-slate-500 mt-1">
                Chỉ số hệ số lương trung bình toàn nhân viên
              </p>
            </div>
          </div>

          {/* Table Display of Saved Calculations */}
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/80 border-b border-slate-200 text-slate-500 font-bold text-[10px] tracking-wider uppercase">
                    <th className="py-3.5 px-4 text-center w-12">STT</th>
                    <th className="py-3.5 px-4 min-w-[150px]">Nhân viên / Ngạch bậc</th>
                    <th className="py-3.5 px-4 hidden md:table-cell">Mã số / Bộ phận</th>
                    <th className="py-3.5 px-3 text-right">Hệ số</th>
                    <th className="py-3.5 px-3 text-right hidden sm:table-cell">Lương cơ bản</th>
                    <th className="py-3.5 px-3 text-right hidden lg:table-cell">Ưu đãi / Thâm niên</th>
                    <th className="py-3.5 px-3 text-right hidden md:table-cell">BHXH (10.5%)</th>
                    <th className="py-3.5 px-4 text-right font-bold text-indigo-900">Thự̣c nhận</th>
                    <th className="py-3.5 px-4 text-center w-28 no-print">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {savedConfigs.map((cfg, index) => {
                    const res = calculateSalary(cfg);
                    let isCurrentSelected = 
                      cfg.coefficient === currentConfig.coefficient &&
                      cfg.preferentialRate === currentConfig.preferentialRate &&
                      cfg.seniorityRate === currentConfig.seniorityRate &&
                      cfg.baseSalaryRate === currentConfig.baseSalaryRate &&
                      cfg.name === currentConfig.name &&
                      cfg.useActualWorkDays === currentConfig.useActualWorkDays &&
                      cfg.actualWorkDays === currentConfig.actualWorkDays;

                    const finalNet = cfg.useActualWorkDays ? res.finalNetSalary : res.netSalary;
                    const finalBase = cfg.useActualWorkDays ? res.adjustedBaseSalary : res.baseSalary;
                    const finalPref = cfg.useActualWorkDays ? res.adjustedPreferential : res.preferentialAllowance;
                    const finalSeniority = cfg.useActualWorkDays ? res.adjustedSeniority : res.seniorityAllowance;
                    const finalIns = cfg.useActualWorkDays ? res.adjustedInsurance : res.insuranceDeduction;

                    return (
                      <tr 
                        key={cfg.id || index} 
                        id={`payroll-row-${index}`}
                        className={`hover:bg-slate-50/80 transition duration-150 ${isCurrentSelected ? "bg-indigo-50/40" : ""}`}
                      >
                        <td className="py-4 px-4 text-center font-mono text-slate-400">
                          {index + 1}
                        </td>
                        <td className="py-4 px-4">
                          <div className="font-semibold text-slate-800 flex items-center gap-1.5">
                            <span>{cfg.name}</span>
                            {isCurrentSelected && (
                              <span fill="currentColor" className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[9px] font-medium bg-indigo-100 text-indigo-700" title="Đang được mở trên công cụ">
                                <CheckCircle2 className="w-2.5 h-2.5 mr-0.5" /> Đang xem
                              </span>
                            )}
                          </div>
                          {cfg.useActualWorkDays && (
                            <div className="text-[10px] text-amber-600 font-medium mt-0.5">
                              Hưởng {cfg.actualWorkDays}/{cfg.standardWorkDays} ngày công
                            </div>
                          )}
                        </td>
                        <td className="py-4 px-4 hidden md:table-cell text-slate-500">
                          <div className="font-mono">{cfg.employeeId || "—"}</div>
                          <div className="text-[10px] text-slate-400">{cfg.department || "Nhân viên"}</div>
                        </td>
                        <td className="py-4 px-3 text-right font-mono text-slate-700 font-medium">
                          {cfg.coefficient.toFixed(2)}
                        </td>
                        <td className="py-4 px-3 text-right font-mono text-slate-600 hidden sm:table-cell">
                          {formatVND(finalBase, false)}
                        </td>
                        <td className="py-4 px-3 text-right hidden lg:table-cell">
                          <div className="text-slate-600 font-mono">
                            {cfg.preferentialRate}% ({formatVND(finalPref, false)})
                          </div>
                          <div className="text-slate-400 font-mono text-[10px]">
                            TN: {cfg.seniorityRate}% ({formatVND(finalSeniority, false)})
                          </div>
                        </td>
                        <td className="py-4 px-3 text-right text-rose-500 font-mono hidden md:table-cell">
                          -{formatVND(finalIns, false)}
                        </td>
                        <td className="py-4 px-4 text-right font-bold text-slate-950 font-mono text-xs">
                          {formatVND(finalNet)}
                        </td>
                        <td className="py-4 px-4 text-center no-print">
                          <div className="inline-flex rounded-lg border border-slate-200 bg-white overflow-hidden shadow-3xs">
                            <button
                              type="button"
                              id={`btn-load-${index}`}
                              onClick={() => onSelectConfig(cfg)}
                              className="px-2.5 py-1.5 text-xs font-medium text-indigo-600 hover:bg-slate-50 border-r border-slate-105 select-none cursor-pointer"
                              title="Tải cấu hình chi tiết lên công cụ để kiểm tra / sửa đổi"
                            >
                              Khảo sát
                            </button>
                            <button
                              type="button"
                              id={`btn-delete-${index}`}
                              onClick={() => onDeleteConfig(cfg.id || "")}
                              className="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-rose-50 cursor-pointer"
                              title="Xóa nhân viên này"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4 text-slate-400">
            <Users className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-semibold text-slate-800 mb-1">
            Chưa có danh sách bảng lương nào được lưu trữ
          </h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto mb-5 leading-normal">
            Lưu nhanh thông số của nhân sự hiện tại, hoặc tải dữ liệu mẫu để kích hoạt tiện ích so sánh & quản lý quỹ lương nâng cao.
          </p>
          <div className="flex justify-center gap-3 text-xs">
            <button
              type="button"
              id="btn-add-initial-current"
              onClick={onSaveCurrent}
              className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl font-medium transition cursor-pointer"
            >
              Lưu cấu hình đang xem
            </button>
            <button
              type="button"
              id="btn-add-mock-immediate"
              onClick={onRestoreMockData}
              className="flex items-center gap-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-4 py-2 rounded-xl font-medium transition cursor-pointer"
            >
              Tải dữ liệu mẫu nhân viên
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
