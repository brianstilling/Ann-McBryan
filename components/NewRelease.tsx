/// <reference types="vite/client" />
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Headphones, ExternalLink, Maximize2, X, Music } from 'lucide-react';

const JULIAN_STREAM_URL = 'https://release.landr.com/059442430524';

const bundledImages = import.meta.glob('../src/assets/images/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export const NewRelease: React.FC = () => {
  const imageCandidates = useMemo(() => {
    const matchedBundled = Object.entries(bundledImages)
      .filter(([path]) => path.toLowerCase().includes('julian'))
      .map(([, url]) => url);

    return [
      ...matchedBundled,
      '/julian-cover.png',
      '/julian-cover.jpg',
      '/Ann___McBryan_-_JULIAN_3418afb6.png',
      '/assets/aistudio/Ann___McBryan_-_JULIAN_3418afb6.png',
    ];
  }, []);

  const [candidateIndex, setCandidateIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const imageError = candidateIndex >= imageCandidates.length;
  const currentCoverSrc = !imageError ? imageCandidates[candidateIndex] : '';

  const handleImageError = () => {
    setCandidateIndex((prev) => prev + 1);
  };

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  return (
    <section
      id="new-release"
      className="py-14 md:py-20 bg-[#DBD5CA] relative overflow-hidden border-b border-[#260B01]/10 scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="bg-[#260B01] text-[#DBD5CA] rounded-[2rem] p-6 sm:p-10 lg:p-14 shadow-[0_35px_80px_-25px_rgba(38,11,1,0.35)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Single Cover Artwork */}
            <div className="lg:col-span-5">
              <button
                type="button"
                onClick={() => !imageError && setIsLightboxOpen(true)}
                aria-label="View Julian single cover artwork in full screen"
                className="group relative block w-full aspect-square rounded-2xl overflow-hidden bg-[#1A0700] shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                {!imageError ? (
                  <>
                    <img
                      src={currentCoverSrc}
                      alt="Ann & McBryan — Julian single cover art"
                      referrerPolicy="no-referrer"
                      onError={handleImageError}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 right-3 p-2.5 rounded-full bg-[#260B01]/80 text-[#DBD5CA] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 backdrop-blur-sm">
                      <Maximize2 className="w-4 h-4" />
                    </span>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#3A1708] via-[#260B01] to-[#1A0700]">
                    <Music className="w-10 h-10 text-[#CBB89C] mb-4" />
                    <span className="font-serif text-3xl text-white font-bold">Julian</span>
                    <span className="font-vintage text-xs tracking-[0.3em] uppercase text-[#CBB89C] mt-2">
                      Ann &amp; McBryan
                    </span>
                  </div>
                )}
              </button>
            </div>

            {/* Release News & Streaming CTA */}
            <div className="lg:col-span-7 flex flex-col items-start text-left">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#CBB89C] font-vintage text-[11px] tracking-[0.3em] uppercase font-bold mb-4">
                <span>New Single Release</span>
                <span aria-hidden="true">·</span>
                <span>Out Now</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif text-white font-bold tracking-tight leading-[1.05] text-balance mb-3">
                Julian
              </h2>

              <p className="font-serif italic text-xl sm:text-2xl text-[#CBB89C] mb-6">
                by Ann &amp; McBryan
              </p>

              <p className="text-[#DBD5CA]/85 font-serif text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                Our brand-new song <strong className="text-white font-semibold">Julian</strong> is officially out. Listen to the single across your favourite streaming platforms and bring a piece of our latest musical chapter along with you.
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-serif text-[#DBD5CA]/60 mb-8 pb-6 border-b border-white/10 w-full max-w-xl">
                <span>Single</span>
                <span aria-hidden="true">·</span>
                <span>Ann &amp; McBryan</span>
                <span aria-hidden="true">·</span>
                <span>Streaming Worldwide</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={JULIAN_STREAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 bg-[#CBB89C] hover:bg-[#D4AF37] text-[#260B01] rounded-full font-vintage font-bold tracking-[0.25em] text-[11px] uppercase transition-colors duration-200 inline-flex items-center gap-3 shadow-lg whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Headphones className="w-4 h-4" />
                  <span>Listen to Julian</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                {!imageError && (
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    className="px-6 py-4 border border-white/20 hover:border-[#CBB89C] text-[#DBD5CA] hover:text-white rounded-full font-vintage font-bold tracking-[0.2em] text-[10px] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    View Artwork
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Artwork Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && !imageError && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-[110] bg-[#140500]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Julian cover artwork"
          >
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close artwork view"
              className="fixed top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <X className="w-5 h-5" />
            </button>

            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full flex flex-col items-center gap-5"
            >
              <img
                src={currentCoverSrc}
                alt="Ann & McBryan — Julian single cover art"
                referrerPolicy="no-referrer"
                className="w-full aspect-square object-cover rounded-2xl shadow-2xl border border-white/10"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 w-full px-1">
                <div className="text-left">
                  <p className="font-serif text-xl text-white font-bold">Julian</p>
                  <p className="font-serif italic text-sm text-[#CBB89C]">Ann &amp; McBryan · Single Artwork</p>
                </div>
                <a
                  href={JULIAN_STREAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-[#CBB89C] hover:bg-[#D4AF37] text-[#260B01] rounded-full font-vintage font-bold tracking-[0.2em] text-[10px] uppercase transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Listen Now</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
