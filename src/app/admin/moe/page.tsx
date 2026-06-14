"use client";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import { moeStats } from "@/lib/mockData";
import { Users, School, Clock, TrendingUp, Globe, BookOpen } from "lucide-react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

export default function MoEDashboardPage() {
  return (
    <AppLayout
      title="لوحة تحكم وزارة التعليم"
      subtitle="الإحصائيات الوطنية • الفصل الدراسي الأول 1446هـ"
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-6">
        <StatCard title="المدارس المشاركة"    value={moeStats.totalSchools.toLocaleString("ar-SA")}   icon={School}    change="87% من المدارس"   />
        <StatCard title="المعلمون المسجلون"  value={moeStats.totalTeachers.toLocaleString("ar-SA")}  icon={Users}     change="نموًا 12%"         />
        <StatCard title="ساعات النقاش"       value={moeStats.totalHours.toLocaleString("ar-SA")} unit="ساعة" icon={Clock} change="38% هذا الشهر" />
        <StatCard title="متوسط الأداء"       value={`${moeStats.avgPerformance}%`}                  icon={TrendingUp} change="تحسن 5 نقاط"      />
        <StatCard title="الممارسات المنشورة" value={moeStats.topPractices.toLocaleString("ar-SA")}  icon={BookOpen}  change="234 جديدة"          />
        <StatCard title="المدربون النشطون"   value={moeStats.activeCoaches}                          icon={Globe}     change="78% متاحون"         />
      </div>

      {/* Growth chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4">النمو الشهري (المستخدمون والساعات)</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={moeStats.monthlyGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9ca3af" }} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#006241"
                strokeWidth={2.5}
                dot={{ r: 4 }}
                name="المستخدمون"
              />
              <Line
                type="monotone"
                dataKey="hours"
                stroke="#1d4e89"
                strokeWidth={2.5}
                dot={{ r: 4 }}
                strokeDasharray="5 5"
                name="الساعات"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Regional hours chart */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4">ساعات النقاش حسب المنطقة</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={moeStats.regionBreakdown} layout="vertical" barSize={16}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#9ca3af" }} />
              <YAxis dataKey="region" type="category" tick={{ fontSize: 11, fill: "#6b7280" }} width={90} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                formatter={(val) => [`${Number(val).toLocaleString("ar-SA")} ساعة`, ""]}
              />
              <Bar dataKey="hours" fill="#006241" radius={[0, 6, 6, 0]} name="الساعات" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Regional table */}
      <div className="bg-white rounded-xl border border-gray-100 card-shadow">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">تفاصيل الأداء حسب المنطقة</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-right">
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">المنطقة</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">المدارس</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">المعلمون</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">ساعات النقاش</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">ساعة/معلم</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">نسبة المشاركة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {moeStats.regionBreakdown.map((region) => {
                const hoursPerTeacher = (region.hours / region.teachers).toFixed(1);
                const participation = Math.round((region.hours / moeStats.totalHours) * 100);
                return (
                  <tr key={region.region} className="hover:bg-gray-50 transition-colors">
                    <td className="px-5 py-3.5">
                      <span className="font-medium text-gray-800">{region.region}</span>
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">
                      {region.schools.toLocaleString("ar-SA")}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">
                      {region.teachers.toLocaleString("ar-SA")}
                    </td>
                    <td className="px-5 py-3.5 text-sm font-semibold text-gray-800">
                      {region.hours.toLocaleString("ar-SA")}
                    </td>
                    <td className="px-5 py-3.5 text-sm text-gray-600">{hoursPerTeacher}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-20 bg-gray-100 rounded-full h-1.5">
                          <div
                            className="h-1.5 rounded-full bg-primary-500"
                            style={{ width: `${participation * 3}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-600 font-medium">{participation}%</span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
            <tfoot>
              <tr className="bg-primary-50 font-semibold">
                <td className="px-5 py-3 text-sm text-primary-700">الإجمالي</td>
                <td className="px-5 py-3 text-sm text-primary-700">{moeStats.totalSchools.toLocaleString("ar-SA")}</td>
                <td className="px-5 py-3 text-sm text-primary-700">{moeStats.totalTeachers.toLocaleString("ar-SA")}</td>
                <td className="px-5 py-3 text-sm text-primary-700">{moeStats.totalHours.toLocaleString("ar-SA")}</td>
                <td className="px-5 py-3 text-sm text-primary-700">
                  {(moeStats.totalHours / moeStats.totalTeachers).toFixed(1)}
                </td>
                <td className="px-5 py-3 text-sm text-primary-700">100%</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
