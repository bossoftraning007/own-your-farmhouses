import React from 'react';
import { motion } from 'framer-motion';
import { propertiesData } from '../../data/properties';
import { PropertyCard } from './PropertyCard';

interface PropertiesProps {
  onOpenBookVisit: () => void;
  onOpenEmi: () => void;
}

export const Properties: React.FC<PropertiesProps> = ({ onOpenBookVisit, onOpenEmi }) => {
  return (
    <section id="properties" className="py-24 bg-navy-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-gold-400 bg-navy-900 px-4 py-1.5 rounded-full border border-gold-500/30">
            FEATURED SPECIAL OFFER
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-4 tracking-wider">
            1BHK Luxury Farmhouse Package
          </h2>
          <p className="text-base text-slate-300 font-normal leading-[1.7]">
            Get 121 sq.yards HMDA approved plot with ready 1BHK Farmhouse construction at ₹21 Lakhs with 2 years FREE maintenance!
          </p>
        </div>

        {/* Centered Spotlight Single Card */}
        <div className="max-w-2xl mx-auto">
          {propertiesData.map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <PropertyCard
                property={property}
                onOpenBookVisit={onOpenBookVisit}
                onOpenEmi={onOpenEmi}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
