/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import React from "react";
import { 
  Plus, 
  Minus,
  Sparkles,
  Info
} from "lucide-react";

/**
 * Format currency to Vietnamese Dong (VND) with dot separators
 */
function formatVND(value: number, includeSymbol = false): string {
  const rounded = Math.round(value);
  const formatted = rounded.toLocaleString("vi-VN");
  return includeSymbol ? `${formatted} đ` : formatted;
}

export default function App() {
  // 5 State Variables for interactive calculation with exact required defaults
  const [baseSalaryRate, setBaseSalaryRate] = React.useState<number>(2340000); // Mặc định: 2.340.000đ
  const [coefficient, setCoefficient] = React.useState<number>(2.41);         // Mặc định: 2.41
  const [preferentialRate, setPreferentialRate] = React.useState<number>(35);  // Mặc định: 35%
  const [seniorityRate, setSeniorityRate] = React.useState<number>(16);        // Mặc định: 16%
  const [insuranceRate, setInsuranceRate] = React.useState<number>(10.5);     // Mặc định: 10.5%

  // Handlers to modify rates with clean safety checks
  const handleBaseSalaryChange = (val: string) => {
    const num = parseInt(val.replace(/\./g, "").replace(/,/g, ""));
    setBaseSalaryRate(isNaN(num) ? 0 : num);
  };

  const handleCoefficientChange = (val: string) => {
    const cleaned = val.replace(/,/g, ".");
    const num = parseFloat(cleaned);
    setCoefficient(isNaN(num) ? 0 : num);
  };

  const handlePercentChange = (val: string, setter: (v: number) => void) => {
    const cleaned = val.replace(/,/g, ".");
    const num = parseFloat(cleaned);
    setter(isNaN(num) ? 0 : num);
  };

  // Math Calculations exactly as specified in the reference photo
  // 1. Lương cơ bản = Lương cơ sở × Hệ số lương
  const baseSalary = Math.round(baseSalaryRate * coefficient);

  // 2. Phụ cấp ưu đãi nghề = Lương cơ bản × % phụ cấp ưu đãi
  const preferentialAllowance = Math.round(baseSalary * (preferentialRate / 100));

  // 3. Phụ cấp thâm niên = Lương cơ bản × % thâm niên
  const seniorityAllowance = Math.round(baseSalary * (seniorityRate / 100));

  // 4. Bảo hiểm xã hội = (Lương cơ bản + Phụ cấp thâm niên) × % bảo hiểm
  const insuranceDeduction = Math.round((baseSalary + seniorityAllowance) * (insuranceRate / 100));

  // TỔNG LƯƠNG THỰC NHẬN = (1) + (2) + (3) - (4)
  const netSalary = baseSalary + preferentialAllowance + seniorityAllowance - insuranceDeduction;

  // Preset resetting
  const handleResetToDefault = () => {
    setBaseSalaryRate(2340000);
    setCoefficient(2.41);
    setPreferentialRate(35);
    setSeniorityRate(16);
    setInsuranceRate(10.5);
  };

  const triggerPrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-2 sm:p-4 md:p-6 flex flex-col justify-between" id="salary-app-root">
      
      {/* 1. PRINT DESIGN HELPER STYLE BLOCK */}
      <style>{`
        @media print {
          body {
            background-color: white !important;
            color: black !important;
          }
          .no-print {
            display: none !important;
          }
          .print-full-view {
            width: 100% !important;
            max-width: 100% !important;
            padding: 0 !important;
            box-shadow: none !important;
            border: none !important;
          }
        }
      `}</style>

      <div className="w-full max-w-4xl mx-auto space-y-3.5 print-full-view">
        
        {/* ULTRA-COMPACT APP HEADER */}
        <header className="flex flex-row items-center justify-between gap-2 pb-1.5 border-b border-slate-200 no-print" id="app-header">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-black text-sm shadow-xs">
              ₫
            </div>
            <div>
              <h1 className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900">
                Lương Công Chức SmartPay
              </h1>
              <p className="text-[10px] text-slate-500 font-medium hidden xs:block">Lương cơ sở mới 2.340.000đ • Dễ dàng sửa trên mọi thiết bị</p>
            </div>
          </div>
          
          <div className="flex items-center gap-1.5 no-print">
            <button 
              id="btn-action-reset"
              onClick={handleResetToDefault}
              className="px-2.5 py-1 bg-white hover:bg-slate-50 border border-slate-200 text-[10px] font-bold text-slate-750 rounded-lg shadow-2xs cursor-pointer transition"
            >
              Reset
            </button>
            <button 
              id="btn-action-print"
              onClick={triggerPrint}
              className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold rounded-lg shadow-2xs cursor-pointer transition"
            >
              In/PDF
            </button>
          </div>
        </header>

        {/* RAPID TICK CONTROL BUTTONS FOR EXCELLENT PHONE NAVIGATION (no-print) - MOVED TO TOP */}
        <div className="grid grid-cols-2 xs:grid-cols-4 gap-2 no-print" id="bento-stepper-grid">
          
          {/* Box 1. Hệ số lương */}
          <div className="bg-white border border-slate-200 rounded-xl p-2.5 flex flex-col justify-between">
            <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Hệ số lương</span>
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setCoefficient(Math.max(1, parseFloat((coefficient - 0.1).toFixed(2))))}
                className="w-5 h-5 bg-slate-100 active:bg-slate-200 text-slate-700 font-bold rounded flex items-center justify-center text-xs"
              >
                -
              </button>
              <span className="text-xs font-black font-mono text-slate-800">{coefficient.toFixed(2)}</span>
              <button 
                onClick={() => setCoefficient(parseFloat((coefficient + 0.1).toFixed(2)))}
                className="w-5 h-5 bg-slate-100 active:bg-slate-200 text-slate-700 font-bold rounded flex items-center justify-center text-xs"
              >
                +
              </button>
            </div>
          </div>

          {/* Box 2. Phụ cấp ưu đãi - Stepper now moves by 1 instead of 5 */}
          <div className="bg-white border border-slate-200 rounded-xl p-2.5 flex flex-col justify-between">
            <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Cấp ưu đãi</span>
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setPreferentialRate(Math.max(0, preferentialRate - 1))}
                className="w-5 h-5 bg-slate-100 active:bg-slate-200 text-slate-700 font-bold rounded flex items-center justify-center text-xs"
              >
                -
              </button>
              <span className="text-xs font-black font-mono text-slate-800">{preferentialRate}%</span>
              <button 
                onClick={() => setPreferentialRate(preferentialRate + 1)}
                className="w-5 h-5 bg-slate-100 active:bg-slate-200 text-slate-700 font-bold rounded flex items-center justify-center text-xs"
              >
                +
              </button>
            </div>
          </div>

          {/* Box 3. Thâm niên */}
          <div className="bg-white border border-slate-200 rounded-xl p-2.5 flex flex-col justify-between">
            <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Thâm niên</span>
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setSeniorityRate(Math.max(0, seniorityRate - 1))}
                className="w-5 h-5 bg-slate-100 active:bg-slate-200 text-slate-700 font-bold rounded flex items-center justify-center text-xs"
              >
                -
              </button>
              <span className="text-xs font-black font-mono text-slate-800">{seniorityRate}%</span>
              <button 
                onClick={() => setSeniorityRate(seniorityRate + 1)}
                className="w-5 h-5 bg-slate-100 active:bg-slate-200 text-slate-700 font-bold rounded flex items-center justify-center text-xs"
              >
                +
              </button>
            </div>
          </div>

          {/* Box 4. Bảo hiểm */}
          <div className="bg-white border border-slate-200 rounded-xl p-2.5 flex flex-col justify-between">
            <span className="text-[9.5px] font-bold text-rose-500 uppercase tracking-wider block mb-1">Trừ bảo hiểm</span>
            <div className="flex items-center justify-between">
              <button 
                onClick={() => setInsuranceRate(Math.max(0, parseFloat((insuranceRate - 0.5).toFixed(1))))}
                className="w-5 h-5 bg-rose-50/50 active:bg-rose-100 text-rose-700 font-bold rounded flex items-center justify-center text-xs"
              >
                -
              </button>
              <span className="text-xs font-black font-mono text-slate-800">{insuranceRate}%</span>
              <button 
                onClick={() => setInsuranceRate(parseFloat((insuranceRate + 0.5).toFixed(1)))}
                className="w-5 h-5 bg-rose-50/50 active:bg-rose-100 text-rose-700 font-bold rounded flex items-center justify-center text-xs"
              >
                +
              </button>
            </div>
          </div>

        </div>

        {/* DETAILED INTERACTIVE BENTO SHEET (Bảng tính kiêm bảng điều khiển) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden" id="bento-interactive-sheet">
          
          {/* Header inside table card */}
          <div className="bg-slate-50/75 px-4 py-2.5 border-b border-slate-200 flex items-center justify-between text-[11px]">
            <span className="font-bold text-slate-800 tracking-wide uppercase flex items-center gap-1.5">
              <span className="w-1.5 h-3.5 bg-indigo-500 rounded-full"></span>
              BẢNG HOẠCH ĐỊNH SỐ LIỆU ĐỊNH MỨC
            </span>
            <span className="text-slate-500 font-medium">Bấm vào số màu xanh để sửa trực tiếp</span>
          </div>

          <div className="overflow-x-auto print-full-view">
            <table className="w-full text-left border-collapse table-fixed min-w-[340px] xs:min-w-[480px] sm:min-w-[640px]">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-400 font-extrabold text-[9px] tracking-widest uppercase">
                  <th className="py-2.5 px-3 w-[33%] sm:w-[25%] font-extrabold">Thành phần</th>
                  <th className="py-2.5 px-3 w-[35%] sm:w-[45%] font-extrabold">Công thức số</th>
                  <th className="py-2.5 px-3 w-[32%] sm:w-[30%] text-right font-extrabold">Thành tiền (VND)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 text-xs font-sans text-slate-800">
                
                {/* 1. LƯƠNG CƠ BẢN ROW */}
                <tr className="hover:bg-slate-50/20 transition">
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900 block text-[11.5px] xs:text-xs">1. Lương cơ bản</span>
                    <span className="text-[9px] text-slate-450 hidden sm:block">Lương cơ sở × Hệ số lương</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1 flex-wrap">
                      {/* Base Salary Input */}
                      <input
                        type="text"
                        value={baseSalaryRate.toLocaleString("vi-VN")}
                        onChange={(e) => handleBaseSalaryChange(e.target.value)}
                        className="w-[74px] xs:w-[86px] px-1 py-0.5 bg-indigo-50 border border-indigo-150 hover:bg-indigo-100/50 focus:border-indigo-500 focus:bg-white rounded text-slate-900 font-extrabold font-mono text-center outline-none transition text-[11px]"
                        title="Sửa Lương cơ sở"
                      />
                      <span className="text-slate-400 font-bold text-[10px]">×</span>
                      {/* Coefficient Input */}
                      <input
                        type="text"
                        value={coefficient === 0 ? "" : coefficient}
                        onChange={(e) => handleCoefficientChange(e.target.value)}
                        className="w-[36px] xs:w-[44px] px-1 py-0.5 bg-indigo-50 border border-indigo-150 hover:bg-indigo-100/50 focus:border-indigo-500 focus:bg-white rounded text-slate-900 font-extrabold font-mono text-center outline-none transition text-[11px]"
                        title="Sửa Hệ số lương"
                      />
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-black font-mono text-slate-900 text-[12.5px] xs:text-xs">
                    {formatVND(baseSalary, false)}
                  </td>
                </tr>

                {/* 2. PHỤ CẤP ƯU ĐÃI NGHỀ ROW */}
                <tr className="hover:bg-slate-50/20 transition">
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900 block text-[11.5px] xs:text-xs">2. Phụ cấp ưu đãi</span>
                    <span className="text-[9px] text-slate-450 hidden sm:block">Lương cơ bản × Tỷ lệ phụ cấp</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="font-mono text-slate-500 text-[11px]">{formatVND(baseSalary, false)}</span>
                      <span className="text-slate-400 font-bold text-[10px]">×</span>
                      <div className="relative inline-block">
                        <input
                          type="text"
                          value={preferentialRate}
                          onChange={(e) => handlePercentChange(e.target.value, setPreferentialRate)}
                          className="w-[40px] xs:w-[48px] pr-3 px-1 py-0.5 bg-indigo-50 border border-indigo-150 hover:bg-indigo-100/50 focus:border-indigo-500 focus:bg-white rounded text-slate-900 font-extrabold font-mono text-center outline-none transition text-[11px]"
                          title="Sửa % phụ cấp ưu đãi"
                        />
                        <span className="absolute right-0.5 top-1/2 -translate-y-1/2 text-[9px] font-bold text-slate-450">%</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-black font-mono text-slate-900 text-[12.5px] xs:text-xs">
                    {formatVND(preferentialAllowance, false)}
                  </td>
                </tr>

                {/* 3. PHỤ CẤP THÂM NIÊN ROW */}
                <tr className="hover:bg-slate-50/20 transition">
                  <td className="py-3 px-3">
                    <span className="font-bold text-slate-900 block text-[11.5px] xs:text-xs">3. Phụ cấp thâm niên</span>
                    <span className="text-[9px] text-slate-450 hidden sm:block">Lương cơ bản × Tỷ lệ thâm niên</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-1 flex-wrap">
                      <span className="font-mono text-slate-500 text-[11px]">{formatVND(baseSalary, false)}</span>
                      <span className="text-slate-400 font-bold text-[10px]">×</span>
                      <div className="relative inline-block">
                        <input
                          type="text"
                          value={seniorityRate}
                          onChange={(e) => handlePercentChange(e.target.value, setSeniorityRate)}
                          className="w-[40px] xs:w-[48px] pr-3 px-1 py-0.5 bg-indigo-50 border border-indigo-150 hover:bg-indigo-100/50 focus:border-indigo-500 focus:bg-white rounded text-slate-900 font-extrabold font-mono text-center outline-none transition text-[11px]"
                          title="Sửa % thâm niên"
                        />
                        <span className="absolute right-0.5 top-1/2 -translate-y-1/2 text-[9px] font-bold text-slate-450">%</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-black font-mono text-slate-900 text-[12.5px] xs:text-xs">
                    {formatVND(seniorityAllowance, false)}
                  </td>
                </tr>

                {/* 4. BẢO HIỂM XÃ HỘI ROW */}
                <tr className="hover:bg-slate-50/20 transition">
                  <td className="py-3 px-3">
                    <span className="font-bold text-rose-700 block text-[11.5px] xs:text-xs">4. Bảo hiểm khấu trừ</span>
                    <span className="text-[9px] text-slate-405 hidden sm:block">(Lương CB + Thâm niên) × % Đóng</span>
                  </td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-0.5 flex-wrap">
                      <span className="font-mono text-slate-500 text-[10.5px]">({formatVND(baseSalary, false)}+{formatVND(seniorityAllowance, false)})</span>
                      <span className="text-slate-400 font-bold text-[10px]">×</span>
                      <div className="relative inline-block">
                        <input
                          type="text"
                          value={insuranceRate}
                          onChange={(e) => handlePercentChange(e.target.value, setInsuranceRate)}
                          className="w-[44px] xs:w-[50px] pr-3 px-1 py-0.5 bg-indigo-50 border border-indigo-150 hover:bg-indigo-100/50 focus:border-indigo-500 focus:bg-white rounded text-slate-900 font-extrabold font-mono text-center outline-none transition text-[11px]"
                          title="Sửa % đóng bảo hiểm"
                        />
                        <span className="absolute right-0.5 top-1/2 -translate-y-1/2 text-[9px] font-bold text-slate-450">%</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-right font-black font-mono text-rose-500 text-[12.5px] xs:text-xs">
                    {formatVND(insuranceDeduction, false)}
                  </td>
                </tr>

              </tbody>
            </table>
          </div>

        </div>

        {/* HERO METRIC DISPLAY CARD - MOVED TO THE BOTTOM FOR THE PERFECT READOUT */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-4 sm:p-5 shadow-md relative overflow-hidden flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2.5" id="hero-net-salary-card">
          <div className="absolute -right-12 -top-12 w-28 h-28 bg-indigo-500/10 rounded-full blur-xl pointer-events-none"></div>
          
          <div className="space-y-0.5">
            <span className="text-[9.5px] font-extrabold text-indigo-200 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-400" />
              Tổng Lương Thực Nhận (Net)
            </span>
            <p className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-white">
              {formatVND(netSalary, true)}
            </p>
          </div>

          <div className="text-left xs:text-right font-mono text-[10px] text-slate-350 bg-slate-800/60 border border-slate-700 px-2.5 py-1.5 rounded-lg">
            <span className="font-bold text-indigo-300 block mb-0.5">(1) + (2) + (3) - (4)</span>
            <span>{formatVND(baseSalary, false)} + {formatVND(preferentialAllowance, false)} + {formatVND(seniorityAllowance, false)} - {formatVND(insuranceDeduction, false)}</span>
          </div>
        </div>

        {/* ULTRA COMPACT IN-DEPTH INFO ACCORDION NOTES (no-print) */}
        <section className="bg-white border border-slate-200 rounded-xl p-3.5 text-[11px] leading-relaxed no-print flex items-start gap-2.5" id="comfort-tips">
          <span className="text-[13px] leading-none text-indigo-600">💡</span>
          <p className="text-slate-500">
            Sử dụng các nút bấm <strong className="text-slate-800 font-bold">+</strong> và <strong className="text-slate-800 font-bold">-</strong> ở trên cùng để tăng giảm tức thời các giá trị theo từng <strong className="text-indigo-600 font-bold">1 đơn vị</strong> (hoặc 0.1 hệ số) mà không lo bị bàn phím điện thoại che khuất. Toàn bộ cơ chế tính toán được cập nhật tự động.
          </p>
        </section>

      </div>

      {/* MINIMAL FOOTER FOR MOBILE HIGGINS */}
      <footer className="w-full text-center text-[9px] text-slate-400 font-mono tracking-widest mt-6 py-2 border-t border-slate-200/60 no-print uppercase">
        SMARTPAY SALARY ENGINE • THỜI GIAN THỰC • KHÔNG SCROLL • ĐƠN GIẢN HÓA
      </footer>

    </div>
  );
}
