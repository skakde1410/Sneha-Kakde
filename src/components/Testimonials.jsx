import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../data/portfolioData';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const total = testimonials.length;

  // Auto-advance carousel every 6 seconds unless paused on hover
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused, total]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % total);
  };

  // Helper to determine visible items: 2 cards on desktop, 1 on mobile
  const currentItem = testimonials[currentIndex];
  const nextItem = testimonials[(currentIndex + 1) % total];

  return (
    <section 
      id="testimonials" 
      className="py-16 sm:py-24 px-4 sm:px-8 bg-gradient-to-b from-[#FAFAFC] via-white to-[#FAFAFC] relative overflow-hidden scroll-mt-20 border-t border-gray-100"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-10 left-1/4 w-80 h-80 bg-pink-100/40 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-pink-50 border border-pink-200/80 text-brand-pink text-xs font-extrabold tracking-wider uppercase">
              <span className="w-2 h-2 rounded-full bg-brand-pink animate-pulse" />
              <span>Testimonials & Kind Words</span>
            </div>
            
            <h2 className="text-3xl sm:text-5xl font-extrabold text-brand-dark tracking-tight leading-tight">
              What people say about <br className="hidden sm:inline" />
              <span className="text-brand-pink">collaborating with me</span>
            </h2>

            <p className="text-sm sm:text-base text-gray-600 max-w-xl font-medium">
              Reflections from mentors, project partners, and clients across branding, hybrid product design, and visual storytelling.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-3 self-start sm:self-end">
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-neutral-900 text-neutral-800 hover:text-white border border-gray-200 shadow-sm hover:shadow-md flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white hover:bg-neutral-900 text-neutral-800 hover:text-white border border-gray-200 shadow-sm hover:shadow-md flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonials Display (2 Columns on Desktop, 1 on Mobile) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {[currentItem, nextItem].map((item, idx) => (
            <motion.div
              key={`${item.id}-${idx}-${currentIndex}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut", delay: idx * 0.08 }}
              className={`relative bg-white rounded-2xl sm:rounded-3xl p-7 sm:p-9 border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group ${
                idx === 1 ? 'hidden md:flex' : 'flex'
              }`}
            >
              {/* Decorative Subtle Washi-Tape Accent on Top-Right */}
              <div 
                className="absolute -top-3 right-8 w-20 h-6 rounded-xs transform rotate-2 pointer-events-none shadow-xs border border-white/40"
                style={{ backgroundColor: 'rgba(243, 183, 201, 0.75)' }}
              />

              {/* Top Row: Quotation Icon & Stars */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-pink-50 border border-pink-100 flex items-center justify-center text-brand-pink">
                    <Quote className="w-6 h-6 fill-brand-pink/20" />
                  </div>

                  <div className="flex items-center gap-1.5">
                    {[...Array(item.rating || 5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Quote Text */}
                <p className="text-base sm:text-lg text-gray-800 leading-relaxed font-normal mb-8">
                  "{item.quote}"
                </p>
              </div>

              {/* Author & Project Meta */}
              <div className="pt-6 border-t border-gray-100 flex items-center justify-between gap-4 mt-auto">
                <div className="flex items-center gap-3.5">
                  {/* Initials Avatar Badge */}
                  <div 
                    className="w-11 h-11 rounded-full flex items-center justify-center font-archivo font-extrabold text-sm text-white shadow-xs flex-shrink-0"
                    style={{ backgroundColor: item.tagColor || '#E6004C' }}
                  >
                    {item.initials}
                  </div>

                  {/* Name and Designation */}
                  <div>
                    <h3 className="text-sm sm:text-base font-extrabold text-brand-dark tracking-tight leading-snug">
                      {item.author}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 font-semibold leading-tight">
                      {item.role}
                    </p>
                    {item.subRole && (
                      <p className="text-[11px] sm:text-xs text-gray-400 font-normal mt-0.5 leading-snug">
                        {item.subRole}
                      </p>
                    )}
                  </div>
                </div>

                {/* Project Tag Pill */}
                <span 
                  className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full bg-gray-50 text-gray-700 border border-gray-200/80 whitespace-nowrap"
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.tagColor }} />
                  {item.projectCategory}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center items-center gap-2 pt-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === i 
                  ? 'w-8 bg-brand-pink shadow-xs' 
                  : 'w-2.5 bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
