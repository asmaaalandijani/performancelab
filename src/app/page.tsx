"use client";
import AppLayout from "@/components/layout/AppLayout";
import StatCard from "@/components/ui/StatCard";
import { teachers, moeStats, forumPosts, schoolStats } from "@/lib/mockData";
import { useRole } from "@/contexts/RoleContext";
import {
  Users, BookOpen, Library, Clock, TrendingUp, Star,
  Award, MessageSquare, User, CheckCircle,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const { role } = useRole();

  const subtitles: Record<string, string> = {
    teacher: "مرحبًا، سارة — ملفك المهني وأدواتك في مكان واحد",
    school:  "مدرسة الأميرة نورة — متابعة أداء المعلمين",
    moe:     "الإحصائيات الوطنية — الفصل الأول 1446هـ",
  };

  return (
    <AppLayout title="لوحة التحكم" subtitle={subtitles[role]}>
      {role === "teacher" && <TeacherView />}
      {role === "school"  && <SchoolView />}
      {role === "moe"     && <MoEView />}
    </AppLayout>
  );
}

/* ─── Teacher ─────────────────────────────────────────── */
function TeacherView() {
  const me = teachers[0];
  return (
    <div className="space-y-5">
      <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5 flex items-center gap-5">
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold flex-shrink-0" style={{ backgroundColor: me.avatarColor }}>
          {me.avatarInitials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-lg font-bold text-gray-900">{me.name}</p>
          <p className="text-sm text-gray-500">{me.school} • {me.subject} • {me.grade}</p>
          <div className="flex items-center gap-3 mt-2">
            <div className="w-28 bg-gray-100 rounded-full h-2">
              <div className="h-2 rounded-full bg-primary-500" style={{ width: `${me.performanceScore}%` }} />
            </div>
            <span className="text-sm font-bold text-primary-600">{me.performanceScore}% أداء</span>
          </div>
        </div>
        <Link href="/teachers/t1" className="bg-primary-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-primary-600 transition-colors flex-shrink-0">
          عرض ملفي
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="الحصص المسجلة"      value={me.totalSessions}    icon={Award}        />
        <StatCard title="ساعات التدريب الذكي" value={me.aiCoachHours}     icon={MessageSquare} />
        <StatCard title="نقاط القوة"          value={me.strengths.length} icon={Star}          />
        <StatCard title="سنوات الخبرة"        value={me.experience}       icon={TrendingUp}    />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {[
          { label: "المدرب الذكي",    href: "/communities/coach",   icon: MessageSquare },
          { label: "مكتبة الممارسات", href: "/library",             icon: Library       },
          { label: "المنتدى",         href: "/communities/forum",   icon: BookOpen      },
          { label: "المختصون",        href: "/communities/experts", icon: User          },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="bg-white rounded-xl border border-gray-100 card-shadow p-4 flex items-center gap-3 hover:border-primary-200 hover:shadow-sm transition-all"
          >
            <item.icon size={20} className="text-primary-500 flex-shrink-0" />
            <span className="font-semibold text-gray-700">{item.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ─── School ──────────────────────────────────────────── */
function SchoolView() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard title="معلمو المدرسة"          value={schoolStats.totalTeachers}          icon={Users}       />
        <StatCard title="نشطون"                  value={schoolStats.activeTeachers}         icon={CheckCircle} />
        <StatCard title="متوسط الأداء"           value={`${schoolStats.avgPerformance}%`}   icon={TrendingUp}  />
        <StatCard title="ساعات الذكاء الاصطناعي" value={schoolStats.totalAIHours} unit="ساعة" icon={Clock}    />
      </div>

      <div className="bg-white rounded-xl border border-gray-100 card-shadow">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">معلمو مدرسة الأميرة نورة</h2>
          <Link href="/teachers" className="text-sm text-primary-600 font-medium hover:underline">عرض الكل</Link>
        </div>
        <div className="divide-y divide-gray-50">
          {teachers.slice(0, 5).map((t) => (
            <Link key={t.id} href={`/teachers/${t.id}`} className="flex items-center gap-4 px-6 py-3.5 hover:bg-gray-50 transition-colors">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ backgroundColor: t.avatarColor }}>
                {t.avatarInitials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-800 truncate">{t.name}</p>
                <p className="text-xs text-gray-400 truncate">{t.subject} • {t.grade}</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-gray-100 rounded-full h-1.5">
                  <div className="h-1.5 rounded-full bg-primary-500" style={{ width: `${t.performanceScore}%` }} />
                </div>
                <span className="text-sm font-bold text-gray-700 w-8">{t.performanceScore}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <Link href="/admin/school" className="flex items-center justify-between bg-white rounded-xl border border-gray-100 card-shadow p-5 hover:border-primary-200 transition-all">
        <div className="flex items-center gap-3">
          <Award size={20} className="text-primary-500" />
          <div>
            <p className="font-semibold text-gray-800">لوحة تحكم المدرسة</p>
            <p className="text-xs text-gray-500">تقارير الأداء ومواضيع الذكاء الاصطناعي</p>
          </div>
        </div>
        <span className="text-primary-600 font-medium text-sm">عرض ←</span>
      </Link>
    </div>
  );
}

/* ─── MoE ─────────────────────────────────────────────── */
function MoEView() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="إجمالي المعلمين"     value={moeStats.totalTeachers.toLocaleString("ar-SA")} change="12% نموًا"      icon={Users}     />
        <StatCard title="ساعات النقاش الذكي"  value={moeStats.totalHours.toLocaleString("ar-SA")}    unit="ساعة" change="38% هذا الشهر" icon={Clock} />
        <StatCard title="متوسط الأداء"        value={`${moeStats.avgPerformance}%`}                  change="تحسن 5 نقاط"   icon={TrendingUp} />
        <StatCard title="ممارسات في المكتبة"  value={moeStats.topPractices.toLocaleString("ar-SA")}  change="234 جديدة"     icon={Library}    />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 card-shadow">
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <h2 className="font-semibold text-gray-800">أبرز المعلمين أداءً</h2>
            <Link href="/teachers" className="text-sm text-primary-600 font-medium hover:underline">عرض الكل</Link>
          </div>
          <div className="divide-y divide-gray-50">
            {[...teachers].sort((a, b) => b.performanceScore - a.performanceScore).slice(0, 5).map((t, i) => (
              <Link key={t.id} href={`/teachers/${t.id}`} className="flex items-center gap-4 px-6 py-3.5 hover:bg-gray-50 transition-colors">
                <span className="w-6 text-sm font-bold text-gray-400 text-center">{i + 1}</span>
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ backgroundColor: t.avatarColor }}>
                  {t.avatarInitials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{t.name}</p>
                  <p className="text-xs text-gray-400 truncate">{t.subject} • {t.grade}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-100 rounded-full h-1.5">
                    <div className="h-1.5 rounded-full bg-primary-500" style={{ width: `${t.performanceScore}%` }} />
                  </div>
                  <span className="text-sm font-bold text-gray-700 w-8">{t.performanceScore}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
            <h2 className="font-semibold text-gray-800 mb-3">روابط سريعة</h2>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: "المدرب الذكي",    href: "/communities/coach",   icon: MessageSquare },
                { label: "المنتدى",         href: "/communities/forum",   icon: BookOpen      },
                { label: "مكتبة الممارسات", href: "/library",             icon: Library       },
                { label: "المختصون",        href: "/communities/experts", icon: Star          },
                { label: "لوحة المدرسة",    href: "/admin/school",        icon: Award         },
                { label: "لوحة الوزارة",    href: "/admin/moe",           icon: TrendingUp    },
              ].map((item) => (
                <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-gray-100 hover:border-primary-200 hover:bg-gray-50 transition-all">
                  <item.icon size={20} className="text-primary-500" />
                  <span className="text-xs font-medium text-gray-600 text-center leading-tight">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 card-shadow p-5">
            <h2 className="font-semibold text-gray-800 mb-3">أحدث نقاشات المنتدى</h2>
            <div className="space-y-3">
              {forumPosts.slice(0, 3).map((post) => (
                <Link key={post.id} href="/communities/forum" className="block group">
                  <p className="text-sm text-gray-700 group-hover:text-primary-600 transition-colors line-clamp-2 leading-snug">{post.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-400">{post.author}</span>
                    <span className="text-gray-300">·</span>
                    <span className="text-xs text-gray-400">{post.replies} رد</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-l from-primary-600 to-primary-500 rounded-xl p-6 text-white flex items-center justify-between overflow-hidden relative">
        <div className="absolute left-0 top-0 w-48 h-full opacity-10">
          <div className="w-36 h-36 rounded-full bg-white absolute -left-8 -top-8" />
        </div>
        <div className="relative z-10">
          <p className="text-xl font-bold">ارفع مستوى أدائك مع المدرب الذكي</p>
          <p className="text-primary-100 text-sm mt-1">أكثر من {moeStats.activeCoaches} مدرب ذكي متاح</p>
        </div>
        <Link href="/communities/coach" className="relative z-10 bg-white text-primary-600 font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-primary-50 transition-colors flex-shrink-0">
          ابدأ الآن
        </Link>
      </div>
    </div>
  );
}
