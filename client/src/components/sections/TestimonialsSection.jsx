import React, { useEffect, useState } from 'react';
import { testimonialsData } from '../../data/testimonialsData';
import { BUSINESS_INFO } from '../../data/seoConfig';
import { Star, CheckCircle, MapPin, Quote, ExternalLink } from 'lucide-react';

const getInitials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'G';

export const TestimonialsSection = () => {
  const [googleState, setGoogleState] = useState({
    loaded: false,
    isLive: false,
    rating: null,
    totalReviews: null,
    profileUrl: BUSINESS_INFO.googleProfileUrl,
    reviews: [],
  });

  useEffect(() => {
    let active = true;
    const apiBase = import.meta.env.VITE_API_URL?.trim() || '/api';

    fetch(`${apiBase}/google-reviews`, { headers: { Accept: 'application/json' } })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.configured && Array.isArray(data.reviews) && data.reviews.length > 0) {
          setGoogleState({
            loaded: true,
            isLive: true,
            rating: data.rating,
            totalReviews: data.totalReviews,
            profileUrl: data.googleProfileUrl || BUSINESS_INFO.googleProfileUrl,
            reviews: data.reviews.slice(0, 4),
          });
        } else if (data.googleProfileUrl) {
          setGoogleState((prev) => ({
            ...prev,
            loaded: true,
            profileUrl: data.googleProfileUrl,
          }));
        }
      })
      .catch(() => {
        // Keep clean fallback cards with direct Google Business Profile link
      });

    return () => {
      active = false;
    };
  }, []);

  const cards = googleState.isLive ? googleState.reviews : testimonialsData;
  const profileUrl = googleState.profileUrl || BUSINESS_INFO.googleProfileUrl;

  return (
    <section className="py-20 bg-white text-slate-900 relative" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3.5 py-1.5 rounded-full text-xs font-bold text-amber-800 mb-3 font-heading transition-colors"
          >
            <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
            {googleState.isLive && googleState.rating ? (
              <span>
                Google {googleState.rating} ★ ({googleState.totalReviews} Reviews)
              </span>
            ) : (
              <span>View Our Google Business Reviews</span>
            )}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900">
            What Our Clients Say About {BUSINESS_INFO.name}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            {googleState.isLive
              ? 'Live customer reviews synced directly from our Google Business Profile.'
              : 'Read feedback from homeowners, offices, societies, and commercial clients across Delhi NCR — or inspect all live reviews directly on Google.'}
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 border border-slate-200 p-6 rounded-2xl flex flex-col justify-between hover:border-brand-red/50 hover:bg-white transition-all shadow-xs hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex text-amber-500 text-sm" aria-label={`${item.rating} out of 5 stars`}>
                    {'★'.repeat(item.rating)}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <CheckCircle className="w-3 h-3" />
                    <span>{googleState.isLive ? 'Google' : 'Verified'}</span>
                  </div>
                </div>

                <Quote className="w-8 h-8 text-brand-red/20" />

                <p className="text-xs text-slate-700 leading-relaxed italic line-clamp-6">
                  "{item.review}"
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-200 flex items-center gap-3">
                {item.avatar ? (
                  <img
                    src={item.avatar}
                    alt={`${item.name}${item.role ? ` - ${item.role}` : ''}`}
                    width="40"
                    height="40"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover object-top border border-slate-200 shadow-xs flex-shrink-0"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-slate-900 text-white text-xs font-extrabold flex items-center justify-center flex-shrink-0">
                    {getInitials(item.name)}
                  </div>
                )}

                <div className="min-w-0">
                  <h3 className="font-heading font-bold text-xs text-slate-900 truncate">
                    {item.name}
                  </h3>
                  {googleState.isLive ? (
                    <a
                      href={item.profileUrl || profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-slate-500 hover:text-brand-red inline-flex items-center gap-1"
                    >
                      <span>{item.relativeTime || 'Google Review'}</span>
                    </a>
                  ) : (
                    <>
                      <p className="text-[10px] text-slate-500 line-clamp-1">{item.role}</p>
                      <span className="text-[10px] text-brand-red font-medium flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3" />
                        {item.location}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Direct Google Business Profile Actions */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-3 rounded-xl font-bold font-heading text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm transition-all"
          >
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>See All Reviews on Google</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 hover:border-brand-red px-5 py-3 rounded-xl font-bold font-heading text-xs sm:text-sm inline-flex items-center gap-2 transition-all"
          >
            <span>Leave Us a Google Review</span>
            <ExternalLink className="w-3.5 h-3.5 text-brand-red" />
          </a>
        </div>
      </div>
    </section>
  );
};
