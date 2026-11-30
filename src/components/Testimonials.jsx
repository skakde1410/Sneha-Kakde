import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../data/portfolioData';
import { Quote, Star } from 'lucide-react';

export default function Testimonials() {
  if (!testimonials || testimonials.length === 0) return null;
  const item = testimonials[0];

  return (
    <section 
      id="testimonials" 
      className="py-16 sm:py-24 px-4 sm:px-8 bg-gradient-to-b from-[#FAFAFC] via-white to-[#FAFAFC] relative overflow-hidden scroll-mt-20 border-t border-gray-100"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-10 left-1/3 w-80 h-80 bg-pink-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-50 border border-pink-200/80 text-brand-pink text-xs font-extrabold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-brand-pink animate-pulse" />
            <span>Testimonial & Endorsement</span>
          </div>
          
          <h2 className="text-3xl sm:text-5xl font-extrabold text-brand-dark tracking-tight leading-tight">
            Kind words from <span className="text-brand-pink">our client</span>
          </h2>

          <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto font-medium">
            Feedback on bringing the brand vision, digital platforms, and visual identity to life.
          </p>
        </div>

        {/* Featured Single Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative bg-white rounded-3xl sm:rounded-[32px] p-8 sm:p-12 border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
        >
          {/* Decorative Subtle Washi-Tape Accent on Top-Right */}
          <div 
            className="absolute -top-3.5 right-10 sm:right-16 w-24 h-7 rounded-xs transform rotate-2 pointer-events-none shadow-xs border border-white/50"
            style={{ backgroundColor: 'rgba(243, 183, 201, 0.85)' }}
          />

          {/* Top Row: Quotation Icon & Stars */}
          <div>
            <div className="flex items-center justify-between mb-6 sm:mb-8">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-pink-50 border border-pink-100 flex items-center justify-center text-brand-pink">
                <Quote className="w-6 h-6 sm:w-7 sm:h-7 fill-brand-pink/20" />
              </div>

              <div className="flex items-center gap-1.5">
                {[...Array(item.rating || 5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>

            {/* Quote Text */}
            <p className="text-base sm:text-xl lg:text-2xl text-gray-800 leading-relaxed sm:leading-relaxed font-normal mb-8 sm:mb-10">
              "{item.quote}"
            </p>
          </div>

          {/* Author & Project Meta */}
          <div className="pt-6 sm:pt-8 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {/* Author Photo or Initials Avatar */}
              {item.avatar ? (
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden ring-2 ring-brand-pink/30 shadow-md flex-shrink-0 bg-gray-100">
                  <img
                    src={item.avatar}
                    alt={item.author}
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div 
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center font-archivo font-extrabold text-base sm:text-lg text-white shadow-xs flex-shrink-0"
                  style={{ backgroundColor: item.tagColor || '#E6004C' }}
                >
                  {item.initials}
                </div>
              )}

              {/* Name and Designation */}
              <div className="space-y-0.5">
                <h3 className="text-base sm:text-lg font-extrabold text-brand-dark tracking-tight leading-snug">
                  {item.author}
                </h3>
                <p className="text-xs sm:text-sm text-gray-700 font-semibold leading-tight">
                  {item.role}
                </p>
                {item.subRole && (
                  <p className="text-[11px] sm:text-xs text-gray-500 font-normal leading-snug">
                    {item.subRole}
                  </p>
                )}
              </div>
            </div>

            {/* Project Tag Pill */}
            <span 
              className="inline-flex self-start sm:self-center items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-full bg-gray-50 text-gray-700 border border-gray-200/80 whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.tagColor }} />
              {item.projectCategory}
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
