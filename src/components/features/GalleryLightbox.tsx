import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  caption: string;
}

export const GalleryLightbox: React.FC = () => {
  const galleryItems: GalleryItem[] = [
    {
      id: 'farmhouse-main',
      title: '1BHK Farmhouse Exterior',
      category: 'Property Unit',
      image: '/posters/farmhouse.jpeg',
      caption: '1BHK Luxury Farmhouse with 121 sq.yards plot starting at ₹21 Lakhs.'
    },
    {
      id: 'weekend-house',
      title: 'Weekend House Offer',
      category: 'Special Offer',
      image: '/posters/weekend-houses.jpeg',
      caption: 'Limited discount offer - Weekend Farmhouse Land at ₹21 Lakhs (Was ₹24 Lakhs).'
    },
    {
      id: 'layout-plan',
      title: 'Green Orchid Layout Plan',
      category: 'Master Plan',
      image: '/posters/layout.png',
      caption: '72 HMDA Approved Units spread across 5.5 Acres with 30ft Blacktop Roads.'
    },
    {
      id: 'clubhouse-pool',
      title: 'Clubhouse & Swimming Pool',
      category: 'Amenities',
      image: '/posters/clubhouse.jpeg',
      caption: 'Resort-style Swimming Pool, Club House, and Cricket Nets.'
    },
    {
      id: 'plot-demarcation',
      title: 'Individual Plot Demarcation',
      category: 'Plots',
      image: '/posters/plot.jpeg',
      caption: 'Clear boundary demarcations with pre-planted organic fruit trees.'
    },
    {
      id: 'rtc-bus',
      title: 'TSRTC City Bus Connectivity',
      category: 'Location',
      image: '/posters/bus.jpeg',
      caption: 'Direct TSRTC City Bus Stop right at the gated entrance of Green Orchid.'
    }
  ];

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handlePrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  const handleNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % galleryItems.length);
    }
  };

  return (
    <section id="gallery" className="py-20 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-4 py-1.5 rounded-full border border-emerald-800">
            PROPERTY VISUALS &amp; LAYOUT
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white mt-4 mb-4">
            Photo Gallery
          </h2>
          <p className="text-base text-slate-400">
            Click any image to view in high resolution with complete layout and amenity details.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, idx) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -6 }}
              className="group relative bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 cursor-pointer shadow-xl"
              onClick={() => setSelectedIndex(idx)}
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-950">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              <div className="absolute top-4 left-4">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-slate-900/90 text-emerald-400 border border-emerald-500/40 backdrop-blur-md">
                  {item.category}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white leading-snug">{item.title}</h3>
                  <p className="text-xs text-slate-300 line-clamp-1 mt-0.5">{item.caption}</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-emerald-500/90 text-slate-950 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-xl">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 p-3 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition-colors z-20"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev / Next Controls */}
            <button
              onClick={handlePrev}
              className="absolute left-4 sm:left-8 p-3 rounded-full bg-slate-900/80 text-white hover:bg-emerald-600 transition-colors border border-slate-700 z-20"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <button
              onClick={handleNext}
              className="absolute right-4 sm:right-8 p-3 rounded-full bg-slate-900/80 text-white hover:bg-emerald-600 transition-colors border border-slate-700 z-20"
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Lightbox Content Container */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 shadow-2xl relative"
            >
              <div className="max-h-[70vh] bg-black flex items-center justify-center overflow-hidden">
                <img
                  src={galleryItems[selectedIndex].image}
                  alt={galleryItems[selectedIndex].title}
                  className="max-h-[70vh] w-auto object-contain"
                />
              </div>

              <div className="p-6 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    {galleryItems[selectedIndex].category}
                  </span>
                  <h3 className="text-xl font-black text-white mt-0.5">
                    {galleryItems[selectedIndex].title}
                  </h3>
                  <p className="text-sm text-slate-300 mt-1">
                    {galleryItems[selectedIndex].caption}
                  </p>
                </div>
                <span className="text-xs font-semibold text-slate-400 bg-slate-800 px-3 py-1.5 rounded-full shrink-0">
                  {selectedIndex + 1} of {galleryItems.length}
                </span>
              </div>
            </motion.div>

          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
