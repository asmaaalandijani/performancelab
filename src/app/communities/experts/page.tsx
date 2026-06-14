import AppLayout from "@/components/layout/AppLayout";
import { experts } from "@/lib/mockData";
import { CheckCircle, Star, Calendar, Award } from "lucide-react";

export default function ExpertsPage() {
  const available = experts.filter((e) => e.available);
  const unavailable = experts.filter((e) => !e.available);

  return (
    <AppLayout title="المختصون والمدربون" subtitle="تواصل مع خبراء التربية واحجز جلسة استشارية">
      {/* Available */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <h2 className="font-semibold text-gray-700">متاح الآن ({available.length})</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {available.map((expert) => <ExpertCard key={expert.id} expert={expert} />)}
        </div>
      </div>

      {/* Unavailable */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
          <h2 className="font-semibold text-gray-700">غير متاح حاليًا ({unavailable.length})</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {unavailable.map((expert) => <ExpertCard key={expert.id} expert={expert} />)}
        </div>
      </div>
    </AppLayout>
  );
}

function ExpertCard({ expert }: { expert: (typeof experts)[0] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 card-shadow hover:card-shadow-md transition-all p-5">
      <div className="flex items-start gap-4">
        <div className="relative flex-shrink-0">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-bold"
            style={{ backgroundColor: expert.avatarColor }}
          >
            {expert.avatarInitials}
          </div>
          <span
            className={`absolute bottom-0 left-0 w-3.5 h-3.5 rounded-full border-2 border-white ${
              expert.available ? "bg-green-400" : "bg-gray-300"
            }`}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800">{expert.name}</h3>
          <p className="text-sm text-primary-600 font-medium mt-0.5">{expert.specialization}</p>
          <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
            <span className="flex items-center gap-1 text-amber-600 font-medium">
              <Star size={11} className="fill-amber-400" />
              {expert.rating}
            </span>
            <span>({expert.reviewCount} تقييم)</span>
            <span className="text-gray-300">·</span>
            <span>{expert.sessionCount} جلسة</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-gray-500 leading-relaxed mt-3 mb-3">{expert.bio}</p>

      <div className="mb-4">
        <p className="text-xs font-medium text-gray-500 mb-1.5">الشهادات والتخصصات</p>
        <div className="flex flex-wrap gap-1.5">
          {expert.certifications.map((cert) => (
            <span key={cert} className="flex items-center gap-1 text-xs bg-gray-50 border border-gray-100 rounded-full px-2.5 py-0.5 text-gray-600">
              <Award size={10} className="text-primary-400" />
              {cert}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-gray-50">
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <CheckCircle size={12} className="text-primary-500" />
          {expert.experience} سنوات خبرة
        </div>
        <button
          disabled={!expert.available}
          className={`flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${
            expert.available
              ? "bg-primary-500 text-white hover:bg-primary-600"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          <Calendar size={14} />
          {expert.available ? "احجز جلسة" : "غير متاح"}
        </button>
      </div>
    </div>
  );
}
