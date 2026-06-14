"use client";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import { schoolStats, aiConversations } from "@/lib/mockData";
import {
  Users,
  Clock,
  TrendingUp,
  MessageSquare,
  Brain,
  BarChart2,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#006241", "#339e7f", "#66bba3", "#99d7c7", "#cceee8"];

export default function SchoolAdminPage() {
  return (
    <AppLayout
      title="لوحة تحكم المدرسة"
      subtitle="مدرسة الأميرة نورة • الفصل الدراسي الأول 1446هـ"
    >
      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatCard title="إجمالي المعلمين"              value={schoolStats.totalTeachers}    icon={Users}        change={`${schoolStats.activeTeachers} نشط`} />
        <StatCard title="متوسط الأداء"                value={`${schoolStats.avgPerformance}%`} icon={TrendingUp}  change="3 نقاط تحسنًا" />
        <StatCard title="ساعات الذكاء الاصطناعي"      value={schoolStats.totalAIHours} unit="ساعة" icon={Clock} change="هذا الفصل" />
        <StatCard title="موضوع نُوقش مع الذكاء الاصطناعي" value={schoolStats.aiTopics.length} icon={MessageSquare} change="هذا الأسبوع" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Weekly activity chart */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <BarChart2 size={16} className="text-primary-500" />
            النشاط الأسبوعي (جلسات الذكاء الاصطناعي)
          </h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={schoolStats.weeklyActivity} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#9ca3af" }} />
              <YAxis tick={{ fontSize: 12, fill: "#9ca3af" }} />
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                formatter={(val) => [`${val} جلسة`, "الجلسات"]}
              />
              <Bar dataKey="sessions" fill="#006241" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Subjects pie */}
        <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
          <h2 className="font-semibold text-gray-800 mb-4">توزيع المعلمين حسب المادة</h2>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie
                data={schoolStats.topSubjects}
                dataKey="count"
                nameKey="subject"
                cx="50%"
                cy="50%"
                innerRadius={45}
                outerRadius={70}
                paddingAngle={3}
              >
                {schoolStats.topSubjects.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ fontSize: 12, borderRadius: 8, border: "1px solid #e5e7eb" }}
                formatter={(val, name) => [`${val} معلم`, name]}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-1.5">
            {schoolStats.topSubjects.map((item, i) => (
              <div key={item.subject} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                  <span className="text-gray-600">{item.subject}</span>
                </div>
                <span className="font-medium text-gray-700">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* AI Topics table */}
      <div className="bg-white rounded-xl border border-gray-100 card-shadow">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2">
            <Brain size={16} className="text-primary-500" />
            المواضيع التي ناقشها المعلمون مع الذكاء الاصطناعي
          </h2>
          <span className="text-xs text-gray-400">{aiConversations.length} محادثة هذا الأسبوع</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-right">
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">المعلم</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">الموضوع</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">الفئة</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">المدة</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">مستوى التفاعل</th>
                <th className="px-5 py-3 text-xs font-semibold text-gray-500">التاريخ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {aiConversations.map((conv) => (
                <tr key={conv.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="text-sm font-medium text-gray-800">{conv.teacherName}</p>
                    <p className="text-xs text-gray-400">{conv.teacherSchool}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="text-sm text-gray-700 max-w-xs">{conv.topic}</p>
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{conv.summary}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="text-xs bg-primary-50 text-primary-600 border border-primary-100 px-2 py-0.5 rounded-full">
                      {conv.category}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-600">{conv.duration}</td>
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-2">
                      <div className="w-16 bg-gray-100 rounded-full h-1.5">
                        <div
                          className={`h-1.5 rounded-full ${conv.sentimentScore >= 80 ? "bg-green-400" : conv.sentimentScore >= 65 ? "bg-amber-400" : "bg-red-400"}`}
                          style={{ width: `${conv.sentimentScore}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-600">{conv.sentimentScore}%</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-500">{conv.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppLayout>
  );
}
