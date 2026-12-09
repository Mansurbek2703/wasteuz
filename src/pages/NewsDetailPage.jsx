import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Share2, Images, ChevronLeft, ChevronRight, X, ExternalLink } from 'lucide-react';

export default function NewsDetailPage({ news, lang }) {
  const { slug } = useParams();
  const article = news.find((n) => n.slug === slug || n.id === slug);
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!article) {
    return (
      <div className="py-24 text-center max-w-xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-slate-800 mb-3">
          {lang === 'uz' ? "Maqola topilmadi" : "Article Not Found"}
        </h2>
        <p className="text-slate-500 mb-6">
          {lang === 'uz' ? "Ushbu e'lon mavjud emas yoki o'chirilgan bo'lishi mumkin." : "This announcement does not exist or has been removed."}
        </p>
        <Link to="/news" className="px-5 py-2.5 rounded-xl bg-[#1b6b37] hover:bg-[#14532b] text-white font-bold text-sm">
          {lang === 'uz' ? "Yangiliklar ro'yxatiga qaytish" : "Back to News"}
        </Link>
      </div>
    );
  }

  const articleImages = article.images && article.images.length > 0
    ? article.images
    : article.image
      ? [article.image]
      : [];
  const isLogoOnly = articleImages.length === 1 && articleImages[0] === '/logo.jpg';
  const titleText = lang === 'uz' && article.titleUz ? article.titleUz : article.title;
  const summaryText = lang === 'uz' && article.summaryUz ? article.summaryUz : article.summary;
  const contentText = lang === 'uz' && article.contentUz ? article.contentUz : article.content;

  return (
    <div className="py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-8">
        <Link
          to="/news"
          className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-[#1b6b37] transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{lang === 'uz' ? "Barcha yangiliklar" : "All News"}</span>
        </Link>

        {/* Header */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs border border-emerald-200">
              {article.category}
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <Calendar className="w-3.5 h-3.5 text-[#1b6b37]" />
              {article.date}
            </span>
            <span className="text-xs text-slate-400">•</span>
            <span className="flex items-center gap-1 text-xs text-slate-500">
              <User className="w-3.5 h-3.5 text-[#1b6b37]" />
              {article.author}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 leading-tight">
            {titleText}
          </h1>
        </div>

        {/* Image / Photo Gallery */}
        {articleImages.length > 0 && (
          isLogoOnly ? (
            <div className="h-72 sm:h-96 w-full rounded-3xl overflow-hidden bg-white border-2 border-emerald-500/25 flex items-center justify-center p-6 shadow-xs">
              <img
                src="/logo.jpg"
                alt={titleText}
                className="h-4/5 w-auto object-contain"
              />
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              <div className="relative w-full aspect-video max-h-[540px] rounded-3xl overflow-hidden bg-slate-950 border-2 border-emerald-500/25 shadow-sm group">
                <img
                  src={articleImages[activeIdx]}
                  alt={`${titleText} - ${activeIdx + 1}`}
                  onClick={() => setLightboxOpen(true)}
                  className="w-full h-full object-contain sm:object-cover cursor-pointer transition duration-300"
                />

                {articleImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIdx((prev) => (prev - 1 + articleImages.length) % articleImages.length);
                      }}
                      className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-slate-900/75 hover:bg-[#1b6b37] text-white transition shadow-lg"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIdx((prev) => (prev + 1) % articleImages.length);
                      }}
                      className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2 sm:p-3 rounded-full bg-slate-900/75 hover:bg-[#1b6b37] text-white transition shadow-lg"
                      aria-label="Next photo"
                    >
                      <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-slate-950/80 hover:bg-slate-900 text-white text-xs font-bold flex items-center gap-1.5 backdrop-blur-xs transition"
                >
                  <Images className="w-4 h-4 text-emerald-400" />
                  <span>{activeIdx + 1} / {articleImages.length}</span>
                </button>
              </div>

              {articleImages.length > 1 && (
                <div className={`grid gap-2.5 sm:gap-3 ${articleImages.length <= 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-4 sm:grid-cols-7'}`}>
                  {articleImages.map((imgSrc, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`aspect-video rounded-xl overflow-hidden border-2 transition ${
                        activeIdx === idx
                          ? 'border-[#1b6b37] ring-2 ring-[#1b6b37]/30 scale-[1.03]'
                          : 'border-slate-200 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${titleText} thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )
        )}

        {/* Summary box */}
        <div className="p-6 rounded-2xl bg-emerald-50/60 border-2 border-emerald-200 text-slate-800 text-base sm:text-lg font-medium leading-relaxed">
          {summaryText}
        </div>

        {/* Full Content */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-slate-200/80 text-slate-700 text-base sm:text-lg leading-relaxed whitespace-pre-line">
          {contentText}
        </div>

        {/* Source URL button if available */}
        {article.sourceUrl && (
          <div>
            <a
              href={article.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-[#1b6b37] font-bold text-sm border border-emerald-200 transition"
            >
              <span>{lang === 'uz' ? "Asl manbada o'qish" : "Read original source"}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        )}

        {/* Footer info */}
        <div className="pt-8 border-t border-emerald-100 flex items-center justify-between text-xs text-slate-500">
          <span>Erasmus+ Project 101322962 (WASTE-UZ)</span>
          <button
            onClick={() => {
              if (navigator.share) {
                navigator.share({ title: titleText, url: window.location.href });
              } else {
                navigator.clipboard.writeText(window.location.href);
                alert(lang === 'uz' ? "Havola nusxalandi!" : "Link copied!");
              }
            }}
            className="inline-flex items-center gap-1.5 font-bold text-[#1b6b37] hover:underline"
          >
            <Share2 className="w-4 h-4" />
            <span>{lang === 'uz' ? "Ulashish" : "Share"}</span>
          </button>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && articleImages.length > 0 && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-5xl w-full space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <span className="text-sm font-bold truncate pr-4">
                {titleText} ({activeIdx + 1} / {articleImages.length})
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black rounded-2xl overflow-hidden border border-white/15">
              <img
                src={articleImages[activeIdx]}
                alt={`${titleText} - ${activeIdx + 1}`}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
              {articleImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveIdx((prev) => (prev - 1 + articleImages.length) % articleImages.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-[#1b6b37] text-white transition"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx((prev) => (prev + 1) % articleImages.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-[#1b6b37] text-white transition"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
