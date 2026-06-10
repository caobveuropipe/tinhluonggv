/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { PresetRank, SalaryConfig } from "../types";
import { CIVIL_SERVANT_PRESETS } from "../utils";
import { Award, Briefcase, GraduationCap, HeartPulse, ChevronRight } from "lucide-react";

interface PresetSelectorProps {
  onSelectPreset: (preset: Partial<SalaryConfig>) => void;
  activePresetName?: string;
}

export default function PresetSelector({ onSelectPreset, activePresetName }: PresetSelectorProps) {
  // Group presets by category
  const categories = React.useMemo(() => {
    const map: Record<string, PresetRank[]> = {};
    CIVIL_SERVANT_PRESETS.forEach((preset) => {
      if (!map[preset.category]) {
        map[preset.category] = [];
      }
      map[preset.category].push(preset);
    });
    return map;
  }, []);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Mặc định":
        return <Award className="w-4 h-4 text-amber-500" />;
      case "Công chức hành chính":
        return <Briefcase className="w-4 h-4 text-blue-500" />;
      case "Giáo dục phổ thông":
        return <GraduationCap className="w-4 h-4 text-emerald-500" />;
      case "Y tế công cộng":
        return <HeartPulse className="w-4 h-4 text-rose-500" />;
      default:
        return <Briefcase className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6" id="preset-selector-container">
      <div className="mb-5">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <span className="w-1.5 h-5 bg-indigo-500 rounded-full"></span>
          <span>Chọn mẫu nhanh cơ cấu lương công chức</span>
        </h3>
        <p className="text-xs text-slate-500 mt-1">
          Ứng dụng thiết lập nhanh hệ số và các tỷ lệ phụ cấp theo từng ngạch bậc phổ biến tại Việt Nam.
        </p>
      </div>

      <div className="space-y-5">
        {Object.entries(categories).map(([category, items]) => {
          const presetItems = items as PresetRank[];
          return (
            <div key={category} className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                {getCategoryIcon(category)}
                <span>{category}</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {presetItems.map((item) => {
                  const isActive = activePresetName === item.name;
                  return (
                    <button
                      key={item.name}
                      id={`preset-btn-${item.name.replace(/\s+/g, '-').toLowerCase()}`}
                      type="button"
                      onClick={() =>
                        onSelectPreset({
                          coefficient: item.coefficient,
                          preferentialRate: item.preferentialRate,
                          seniorityRate: item.seniorityRate,
                        })
                      }
                      className={`group text-left p-3 rounded-xl border text-xs transition duration-200 flex flex-col justify-between h-full hover:shadow-xs ${
                        isActive
                          ? "bg-indigo-50/75 border-indigo-200 ring-2 ring-indigo-500/10 text-indigo-950"
                          : "bg-slate-50/50 border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-700"
                      }`}
                    >
                      <div>
                        <div className="font-semibold flex items-center justify-between gap-1 mb-1">
                          <span className={isActive ? "text-indigo-900" : "text-slate-800"}>
                            {item.name}
                          </span>
                          <ChevronRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? "text-indigo-600" : "text-slate-400"}`} />
                        </div>
                        <p className="text-[11px] text-slate-400 leading-normal line-clamp-2 mb-2">
                          {item.description}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-2 mt-auto pt-2 border-t border-slate-100/60 text-[10px] text-slate-500">
                        <span>Hệ số: <strong className={isActive ? "text-indigo-700" : "text-slate-700"}>{item.coefficient}</strong></span>
                        <span>•</span>
                        <span>Ưu đãi: <strong className={isActive ? "text-indigo-700" : "text-slate-700"}>{item.preferentialRate}%</strong></span>
                        {item.seniorityRate > 0 && (
                          <>
                            <span>•</span>
                            <span>Thâm niên: <strong className={isActive ? "text-indigo-700" : "text-slate-700"}>{item.seniorityRate}%</strong></span>
                          </>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
