import AppLayout from "@/components/layout/AppLayout";
import { caseStories } from "@/lib/mockData";
import { Eye, ThumbsUp, Star, BookOpen } from "lucide-react";
import { getGradeBadge } from "@/lib/utils";

export default function CasesPage() {
  const featured = caseStories.filter((c) => c.featured);
  const regular = caseStories.filter((c) => !c.featured);

  return (
    <AppLayout title="الحالات والقصص" subtitle="تعلّم من تجارب المعلمين الحقيقية في الفصول الدراسية">
      {/* Featured */}
      {featured.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
            <Star size={14} className="text-amber-500" />
            قصص مميزة
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {featured.map((story) => (
              <CaseCard key={story.id} story={story} featured />
            ))}
          </div>
        </div>
      )}

      {/* All stories */}
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3 flex items-center gap-2">
        <BookOpen size={14} />
        جميع الحالات
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {regular.map((story) => (
          <CaseCard key={story.id} story={story} />
        ))}
      </div>
    </AppLayout>
  );
}

function CaseCard({ story, featured }: { story: (typeof caseStories)[0]; featured?: boolean }) {
  return (
    <div
      className={`bg-white rounded-xl border card-shadow hover:card-shadow-md transition-all cursor-pointer ${
        featured ? "border-amber-200" : "border-gray-100"
      }`}
    >
      {featured && (
        <div className="bg-amber-50 border-b border-amber-100 px-5 py-2 rounded-t-xl flex items-center gap-2">
          <Star size={13} className="text-amber-500 fill-amber-500" />
          <span className="text-xs font-medium text-amber-700">قصة مميزة</span>
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start gap-3 mb-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
            style={{ backgroundColor: ["#006241","#1d4e89","#7c3aed","#dc2626"][Math.floor(Math.random() * 4)] }}
          >
            {story.authorAvatar}
          </div>
          <div>
            <p className="font-medium text-gray-800 text-sm">{story.author}</p>
            <p className="text-xs text-gray-400">{story.authorSchool} • {story.date}</p>
          </div>
        </div>

        <h3 className="font-semibold text-gray-800 leading-snug mb-2">{story.title}</h3>
        <p className="text-sm text-gray-500 leading-relaxed line-clamp-3 mb-4">{story.summary}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          <span className={`text-xs px-2 py-0.5 rounded-full border ${getGradeBadge(story.grade)}`}>
            {story.grade}
          </span>
          <span className="text-xs px-2 py-0.5 rounded-full border bg-gray-50 text-gray-600 border-gray-200">
            {story.subject}
          </span>
          {story.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-primary-50 text-primary-600 border border-primary-100">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs text-gray-400 pt-3 border-t border-gray-50">
          <span className="flex items-center gap-1"><Eye size={12} />{story.views.toLocaleString("ar-SA")}</span>
          <span className="flex items-center gap-1"><ThumbsUp size={12} />{story.likes}</span>
          <button className="mr-auto text-xs bg-primary-50 text-primary-600 font-medium px-3 py-1 rounded-full hover:bg-primary-100 transition-colors border border-primary-100">
            اقرأ القصة
          </button>
        </div>
      </div>
    </div>
  );
}
