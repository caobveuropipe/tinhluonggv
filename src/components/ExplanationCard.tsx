/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { HelpCircle, Calendar, BookOpen, Percent, Award, ShieldAlert } from "lucide-react";
import { formatVND } from "../utils";

interface ExplanationCardProps {
  baseSalaryRate: number;
  coefficient: number;
  preferentialRate: number;
  seniorityRate: number;
  insuranceRate: number;
}

export default function ExplanationCard({
  baseSalaryRate,
  coefficient,
  preferentialRate,
  seniorityRate,
  insuranceRate,
}: ExplanationCardProps) {
  const [activeTab, setActiveTab] = React.useState<string>("co_so");

  const explanationItems = [
    {
      id: "co_so",
      label: "Lương Cơ Sở",
      icon: <Calendar className="w-4 h-4" />,
      title: `Lương cơ sở (${formatVND(baseSalaryRate)})`,
      content: (
        <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
          <p>
            <strong>Mức lương cơ sở</strong> là mức quy chuẩn làm căn cứ để tính lương trong các cơ quan, đơn vị của Đảng, Nhà nước, lực lượng vũ trang và tổ chức chính trị - xã hội.
          </p>
          <p>
            Chính phủ quy định áp dụng mức <strong>2.340.000 VNĐ / tháng</strong> từ ngày <strong>01/07/2024</strong> (theo Nghị định 73/2024/NĐ-CP), tăng 30% so với mức cũ 1.800.000 VNĐ.
          </p>
          <p className="bg-slate-50 p-2.5 rounded-lg border border-slate-150 font-mono text-[11px] text-slate-500">
            Giá trị hiện tại bạn đang thiết lập: <span className="text-indigo-600 font-bold">{formatVND(baseSalaryRate)}</span>
          </p>
        </div>
      ),
    },
    {
      id: "he_so",
      label: "Hệ Số Lương",
      icon: <Award className="w-4 h-4" />,
      title: `Hệ số lương (Hiện tại: ${coefficient})`,
      content: (
        <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
          <p>
            <strong>Hệ số lương</strong> thể hiện trình độ đào tạo, ngạch bậc công chức và mức độ thâm niên chung. Hệ số tăng dần qua các bậc nâng lương định kỳ chuẩn (thường là 2 hoặc 3 năm một lần).
          </p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Công chức loại A1 (Đại học): Hệ số bắt đầu từ 2.34 đến 4.98.</li>
            <li>Công chức loại A2 (Thạc sĩ, Chuyên viên chính): Hệ số từ 4.40 đến 6.78.</li>
            <li>Công chức loại A3 (Tiến sĩ, Cao cấp): Hệ số từ 6.20 đến 8.00.</li>
          </ul>
          <p>
            Khi tăng hệ số này, <strong>Lương cơ bản</strong> của bạn sẽ tăng tỷ lệ thuận: {formatVND(baseSalaryRate)} × {coefficient} = <span className="text-indigo-600 font-semibold">{formatVND(baseSalaryRate * coefficient)}</span>.
          </p>
        </div>
      ),
    },
    {
      id: "uu_dai",
      label: "Phụ Cấp Ưu Đãi",
      icon: <Percent className="w-4 h-4" />,
      title: `Phụ cấp ưu đãi ngành (${preferentialRate}%)`,
      content: (
        <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
          <p>
            Là khoản phụ cấp đặc thù dành cho các ngành nghề có điều kiện lao động đặc biệt, rủi ro cao hoặc ngành trọng điểm quốc gia như:
          </p>
          <ul className="list-disc pl-4 space-y-1">
            <li><strong>Nhà giáo (Giáo dục)</strong>: Phụ cấp đứng lớp thường dao động từ 30% đến 50% tùy cấp học và địa bàn (vùng sâu vùng xa có thể hưởng 70%).</li>
            <li><strong>Y tế</strong>: Thường dao động từ 40% đến 70% (một số vị trí hồi sức cấp cứu, dự phòng đặc thù có thể lên 100%).</li>
          </ul>
          <p>
            Cách tính: Lương cơ bản × {preferentialRate}% = <span className="text-indigo-600 font-semibold">{formatVND(baseSalaryRate * coefficient * (preferentialRate / 100))}</span>.
          </p>
        </div>
      ),
    },
    {
      id: "tham_nien",
      label: "Phụ Cấp Thâm Niên",
      icon: <BookOpen className="w-4 h-4" />,
      title: `Phụ cấp thâm niên nghề (${seniorityRate}%)`,
      content: (
        <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
          <p>
            Áp dụng cho những ngành nghề thâm niên đặc thù được nhà nước bảo đảm (Quân đội, Công an, Cơ yếu, Giáo dục, Hải quan, Kiểm toán, v.v.).
          </p>
          <p>
            <strong>Cách thức tính:</strong> Sau đủ 5 năm (60 tháng) công tác, người lao động được hưởng phụ cấp thâm niên bằng <strong>5%</strong> mức lương hiện hưởng; sau đó mỗi năm công tác thêm được cộng thêm <strong>1%</strong>.
          </p>
          <p>
            Cách tính: Lương cơ bản × {seniorityRate}% = <span className="text-indigo-600 font-semibold">{formatVND(baseSalaryRate * coefficient * (seniorityRate / 100))}</span>.
          </p>
        </div>
      ),
    },
    {
      id: "bao_hiem",
      label: "Khấu trừ BHXH",
      icon: <ShieldAlert className="w-4 h-4" />,
      title: `Bảo hiểm bắt buộc (${insuranceRate}%)`,
      content: (
        <div className="space-y-2 text-xs text-slate-600 leading-relaxed">
          <p>
            Là khoản trích từ thu nhập của người lao động đóng vào hệ thống an sinh xã hội nhà nước. Tỷ lệ đóng {insuranceRate}% trích từ lương cá nhân bao gồm:
          </p>
          <ul className="list-disc pl-4 space-y-1">
            <li><strong>8.0%</strong> Bảo hiểm xã hội (Hưu trí & tử tuất)</li>
            <li><strong>1.5%</strong> Bảo hiểm y tế (Khám chữa bệnh)</li>
            <li><strong>1.0%</strong> Bảo hiểm thất nghiệp (Bảo trợ thôi việc)</li>
          </ul>
          <p>
            <strong>Cơ sở tính bảo hiểm</strong> gồm Lương cơ bản và Phụ cấp thâm niên (nếu có), không đóng BHXH trên phụ cấp ưu đãi nghề đứng lớp.
          </p>
          <p>
            Công thức: (Lương cơ bản + Phụ cấp thâm niên) × {insuranceRate}% = <span className="text-indigo-600 font-semibold">{formatVND((baseSalaryRate * coefficient + baseSalaryRate * coefficient * (seniorityRate / 100)) * (insuranceRate / 100))}</span>.
          </p>
        </div>
      ),
    },
  ];

  const currentTabInfo = explanationItems.find((item) => item.id === activeTab) || explanationItems[0];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6" id="explanation-container">
      <div className="flex items-center gap-2 mb-4">
        <span className="w-1.5 h-5 bg-indigo-500 rounded-full"></span>
        <h4 className="text-base font-bold text-slate-900 font-display">
          Kiến thức và giải thích thuật ngữ liên quan
        </h4>
      </div>

      <div className="flex flex-wrap gap-1.5 mb-4 border-b border-slate-100 pb-3">
        {explanationItems.map((item) => (
          <button
            key={item.id}
            id={`explanation-tab-${item.id}`}
            type="button"
            onClick={() => setActiveTab(item.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
              activeTab === item.id
                ? "bg-white text-indigo-600 shadow-xs border border-indigo-100"
                : "text-slate-500 hover:text-slate-800 hover:bg-slate-100/50"
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <div className="bg-white p-4 rounded-xl border border-slate-100/80 shadow-xs animate-fade-in">
        <h5 className="font-semibold text-xs text-slate-900 mb-2 font-display flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
          {currentTabInfo.title}
        </h5>
        {currentTabInfo.content}
      </div>
    </div>
  );
}
