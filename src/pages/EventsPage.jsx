import React, { useState, useEffect } from 'react';
import { Calendar, MapPin, Clock, CalendarDays, Images, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function EventsPage({ t, lang }) {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activePhotoMap, setActivePhotoMap] = useState({});
  const [lightbox, setLightbox] = useState({ open: false, images: [], index: 0, title: '' });

  useEffect(() => {
    fetch('/api/events')
      .then((r) => r.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const parseLocalDate = (dateStr) => {
    if (!dateStr) return { day: '06', month: 'Oct', year: '2026' };
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const local = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
      return {
        day: String(local.getDate()).padStart(2, '0'),
        month: local.toLocaleString(lang === 'uz' ? 'uz-UZ' : 'en-US', { month: 'short' }),
        year: String(local.getFullYear())
      };
    }
    return { day: '06', month: 'Oct', year: '2026' };
  };

  const openLightbox = (images, index, title) => {
    setLightbox({ open: true, images, index, title });
  };

  const closeLightbox = () => {
    setLightbox({ open: false, images: [], index: 0, title: '' });
  };

  const prevPhoto = () => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index - 1 + prev.images.length) % prev.images.length
    }));
  };

  const nextPhoto = () => {
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index + 1) % prev.images.length
    }));
  };

  return (
    <div className="py-12 sm:py-16 space-y-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-[#1b6b37] text-xs font-bold uppercase tracking-wider mb-3 border border-emerald-200">
            <Calendar className="w-3.5 h-3.5" />
            <span>{t.events.tag}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            {t.events.heading}
          </h1>
          <p className="mt-4 text-slate-600 text-base sm:text-lg">
            {t.events.subheading}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {loading ? (
          <div className="text-center py-12 text-slate-400">
            {lang === 'uz' ? "Yuklanmoqda..." : "Loading events..."}
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border-2 border-emerald-500/25 text-slate-500">
            {lang === 'uz' ? "Hozircha yangi tadbirlar e'lon qilinmagan." : "No upcoming events scheduled at this moment."}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {events.map((evt) => {
              const { day, month, year } = parseLocalDate(evt.date);
              const evtImages = evt.images && evt.images.length > 0 ? evt.images : evt.image ? [evt.image] : [];
              const hasGallery = evtImages.length > 0;
              const activeIdx = activePhotoMap[evt.id] || 0;
              const titleText = lang === 'uz' && evt.titleUz ? evt.titleUz : evt.title;
              const descText = lang === 'uz' && evt.descriptionUz ? evt.descriptionUz : evt.description;

              return (
                <div
                  key={evt.id}
                  className={`bg-white rounded-3xl p-6 sm:p-7 border-2 border-emerald-500/25 shadow-xs hover:border-[#1b6b37] hover:shadow-md transition duration-200 flex flex-col justify-between ${
                    hasGallery ? 'md:col-span-2 lg:col-span-3' : ''
                  }`}
                >
                  {hasGallery ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                      {/* Left: Photo Gallery */}
                      <div className="lg:col-span-5 space-y-3">
                        <div
                          onClick={() => openLightbox(evtImages, activeIdx, titleText)}
                          className="relative aspect-video w-full rounded-2xl overflow-hidden bg-slate-900 border-2 border-emerald-500/25 cursor-pointer group"
                        >
                          <img
                            src={evtImages[activeIdx]}
                            alt={`${titleText} - ${activeIdx + 1}`}
                            className="w-full h-full object-cover group-hover:scale-102 transition duration-300"
                          />
                          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-slate-950/80 text-white text-[11px] font-bold flex items-center gap-1.5 backdrop-blur-xs">
                            <Images className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{activeIdx + 1} / {evtImages.length}</span>
                          </div>
                        </div>

                        {evtImages.length > 1 && (
                          <div className="grid grid-cols-5 gap-2">
                            {evtImages.map((imgSrc, idx) => (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => setActivePhotoMap((prev) => ({ ...prev, [evt.id]: idx }))}
                                className={`aspect-video rounded-lg overflow-hidden border-2 transition ${
                                  activeIdx === idx
                                    ? 'border-[#1b6b37] ring-2 ring-[#1b6b37]/25'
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

                      {/* Right: Event Details */}
                      <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-4">
                        <div>
                          <div className="flex items-start justify-between gap-4 mb-4">
                            <div className="flex items-center gap-3">
                              <div className="flex flex-col items-center justify-center w-14 h-16 rounded-2xl bg-emerald-50 text-[#1b6b37] border border-emerald-200 flex-shrink-0">
                                <span className="text-xl font-black leading-none">{day}</span>
                                <span className="text-[11px] font-bold uppercase tracking-wider mt-0.5">{month}</span>
                              </div>
                              <div>
                                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#1b6b37] border border-emerald-200 text-[11px] font-bold inline-block mb-1">
                                  {evt.type}
                                </span>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 font-medium">
                                  <span className="flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5 text-[#1b6b37]" />
                                    {evt.time || 'Online'}
                                  </span>
                                  <span className="flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5 text-[#1b6b37]" />
                                    {evt.location}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <h2 className="font-black text-xl sm:text-2xl text-slate-900 mb-3 leading-snug">
                            {titleText}
                          </h2>

                          <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                            {descText}
                          </div>
                        </div>

                        <div className="pt-4 border-t border-emerald-100 flex items-center justify-between text-xs">
                          <span className="text-slate-400 font-mono">{evt.date}</span>
                          <a
                            href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(evt.title)}&dates=${evt.date.replace(/-/g, '')}T090000Z/${evt.date.replace(/-/g, '')}T130000Z&details=${encodeURIComponent(evt.description)}&location=${encodeURIComponent(evt.location)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-[#1b6b37] hover:underline"
                          >
                            <CalendarDays className="w-3.5 h-3.5" />
                            <span>{lang === 'uz' ? "Kalendarga qo'shish" : "Add to Calendar"}</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div>
                        {/* Date pill + Tag */}
                        <div className="flex items-start justify-between gap-4 mb-4">
                          <div className="flex flex-col items-center justify-center w-14 h-16 rounded-2xl bg-emerald-50 text-[#1b6b37] border border-emerald-200 flex-shrink-0">
                            <span className="text-xl font-black leading-none">{day}</span>
                            <span className="text-[11px] font-bold uppercase tracking-wider mt-0.5">{month}</span>
                          </div>

                          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-[#1b6b37] border border-emerald-200 text-[11px] font-bold">
                            {evt.type}
                          </span>
                        </div>

                        <h2 className="font-bold text-lg text-slate-900 mb-3 leading-snug">
                          {titleText}
                        </h2>

                        <div className="space-y-2 text-xs text-slate-500 mb-4 font-medium">
                          <div className="flex items-center gap-2">
                            <Clock className="w-3.5 h-3.5 text-[#1b6b37]" />
                            <span>{evt.time || '14:00 - 18:00 (UZT)'}</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#1b6b37] flex-shrink-0 mt-0.5" />
                            <span>{evt.location}</span>
                          </div>
                        </div>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 whitespace-pre-line">
                          {descText}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-emerald-100 flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-mono">{year}</span>
                        <a
                          href={`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(evt.title)}&dates=${evt.date.replace(/-/g, '')}T090000Z/${evt.date.replace(/-/g, '')}T130000Z&details=${encodeURIComponent(evt.description)}&location=${encodeURIComponent(evt.location)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[#1b6b37] hover:underline"
                        >
                          <CalendarDays className="w-3.5 h-3.5" />
                          <span>{lang === 'uz' ? "Kalendarga qo'shish" : "Add to Calendar"}</span>
                        </a>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Modal for full-size photos */}
      {lightbox.open && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-5xl w-full space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <span className="text-sm font-bold truncate pr-4">
                {lightbox.title} ({lightbox.index + 1} / {lightbox.images.length})
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black rounded-2xl overflow-hidden border border-white/15">
              <img
                src={lightbox.images[lightbox.index]}
                alt={`${lightbox.title} - ${lightbox.index + 1}`}
                className="w-full max-h-[75vh] object-contain mx-auto"
              />
              {lightbox.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prevPhoto}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-900/80 hover:bg-[#1b6b37] text-white transition"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={nextPhoto}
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
