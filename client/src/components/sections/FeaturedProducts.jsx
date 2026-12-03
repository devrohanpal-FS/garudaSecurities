import React, { useState } from 'react';
import { productsData } from '../../data/productsData';
import { useLeadModal } from '../../context/LeadModalContext';
import { Eye } from 'lucide-react';

export const FeaturedProducts = ({ hideSectionHeading = false }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const { setActiveProductModal, openInspectionWithService } = useLeadModal();

  const categories = ['All', 'CCTV Camera', 'NVR & DVR', 'Video Door Phone', 'Biometric', 'Access Control'];

  const filteredProducts =
    activeCategory === 'All' ? productsData : productsData.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-20 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          {!hideSectionHeading && (
            <>
              <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
                Enterprise Security Hardware Catalog
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-2">
                Featured Security Products &amp; Gear
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mt-3">
                We exclusively supply 100% genuine products with manufacturer warranty from Hikvision, CP Plus, Dahua, Honeywell, and Godrej.
              </p>
            </>
          )}

          {/* Category Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold font-heading transition-all ${
                  activeCategory === cat
                    ? 'bg-brand-red text-white shadow-md shadow-brand-red/20'
                    : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Grid - Light Theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-white border border-slate-200 hover:border-slate-300 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Product Image Header */}
                <div className="relative h-56 overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={`${product.name} - ${product.brand}`}
                    width="600"
                    height="400"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1 rounded-md border border-slate-200 text-[11px] font-bold text-slate-800 uppercase tracking-wider font-heading shadow-xs">
                    {product.brand}
                  </div>

                  {product.resolution && (
                    <div className="absolute top-3 right-3 bg-emerald-100 text-emerald-800 border border-emerald-300 text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow-xs">
                      {product.resolution}
                    </div>
                  )}
                </div>

                {/* Product Card Info */}
                <div className="p-6 space-y-4">
                  <h3 className="text-lg font-bold font-heading text-slate-900 group-hover:text-brand-red transition-colors line-clamp-1">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {product.description}
                  </p>

                  {/* Specifications Preview */}
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5 text-xs text-slate-700">
                    {product.specs.slice(0, 3).map((spec, sIdx) => (
                      <div key={sIdx} className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">{spec.key}:</span>
                        <span className="font-semibold text-slate-900">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Action */}
              <div className="p-6 pt-0 flex items-center gap-3">
                <button
                  onClick={() => setActiveProductModal(product)}
                  className="flex-1 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 py-2.5 rounded-xl text-xs font-bold font-heading transition-all flex items-center justify-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5 text-brand-red" />
                  <span>Full Datasheet</span>
                </button>

                <button
                  onClick={() => openInspectionWithService(`Product Quote: ${product.name}`)}
                  className="bg-brand-red hover:bg-brand-redHover text-white px-4 py-2.5 rounded-xl text-xs font-bold font-heading transition-all shadow-md flex items-center justify-center gap-1"
                >
                  <span>Get Quote</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
