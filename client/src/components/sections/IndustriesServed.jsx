import React, { useState } from 'react';
import { useLeadModal } from '../../context/LeadModalContext';
import {
  Home,
  Building,
  GraduationCap,
  Hospital,
  Factory,
  Warehouse,
  ShoppingBag,
  Landmark,
  Hotel,
  Briefcase,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';

export const IndustriesServed = () => {
  const [selectedIndustry, setSelectedIndustry] = useState(0);
  const { openInspectionWithService } = useLeadModal();

  const industries = [
    {
      icon: Home,
      name: 'Luxury Homes & Villas',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      description: 'Discreet 4K perimeter security, smart video door phones, and family mobile access control.',
      features: ['360° Pan-Tilt Wireless Cameras', 'Infrared Color Night Vision', 'Glass Break & Gate Magnetic Sensors', 'Child & Elder Care Monitoring'],
    },
    {
      icon: Building,
      name: 'Apartments & Societies',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      description: 'Main gate boom barriers, intercom phone networks connecting guard rooms to flats, and multi-channel CCTV.',
      features: ['Automatic Boom Barriers with RFID', 'Flat-to-Guard Digital Intercom', 'Clubhouse & Lift CCTV Monitoring', 'Visitor Management Tablet Integration'],
    },
    {
      icon: GraduationCap,
      name: 'Schools & Universities',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80',
      description: 'Campus-wide HD surveillance, bus GPS integration, and automated principal office video walls.',
      features: ['Playground & Corridor Coverage', 'Principal Central Monitoring Desk', 'Public Address (PA) Speaker Link', 'Emergency Panic Alarm Hooters'],
    },
    {
      icon: Hospital,
      name: 'Hospitals & Clinics',
      image: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?auto=format&fit=crop&w=800&q=80',
      description: 'ICU monitoring, medicine store biometric access control, and national code compliant fire alarm panels.',
      features: ['ICU & Operation Theater HD Cameras', 'Pharmacy Restricted Biometric Entry', 'Addressable Optical Smoke Detectors', '24/7 Redundant Recording'],
    },
    {
      icon: Factory,
      name: 'Factories & Manufacturing',
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      description: 'Heavy duty explosion-proof PTZ cameras, optical fiber cabling backbones, and worker attendance biometrics.',
      features: ['Long Distance Fiber Optic CCTV Network', 'Dust & Heat Resistant IP67 Enclosures', 'High Throughput Biometric Gate Locks', 'Thermal Overheat Alert Sensors'],
    },
    {
      icon: Warehouse,
      name: 'Logistics & Warehouses',
      image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=800&q=80',
      description: 'Loading dock 4K ANPR number plate cameras, perimeter intruder beam sensors, and remote central monitoring.',
      features: ['ANPR Vehicle License Plate Readers', 'Loading Dock High-Zoom Bullet Cameras', 'Perimeter Intruder Infra-Red Beams', 'Offsite Encrypted Cloud Storage'],
    },
    {
      icon: ShoppingBag,
      name: 'Retail Stores & Malls',
      image: 'https://images.unsplash.com/photo-1534723480140-5e8e8fa2bc55?auto=format&fit=crop&w=800&q=80',
      description: 'Cash register audio cameras, aisle heat-mapping, and anti-theft burglar siren alerts.',
      features: ['Cash Counter High Resolution Audio Cameras', 'Store Aisle Heat Mapping Analytics', 'Shutter Break Alarm Sirens', 'Footfall Counting Cameras'],
    },
    {
      icon: Landmark,
      name: 'Banks & Financial Hubs',
      image: 'https://images.unsplash.com/photo-1541354329998-f4d9a9f9297f?auto=format&fit=crop&w=800&q=80',
      description: 'Strong room ultra-high security biometrics, vault vibration sensors, and silent police alert buttons.',
      features: ['Vault Vibration & Seismic Sensors', 'Dual Biometric Multi-Person Verification', 'Direct Police Station Auto Dialer', 'Tamper-Proof Embedded Storage'],
    },
    {
      icon: Hotel,
      name: 'Hotels & Restaurants',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
      description: 'High-speed Wi-Fi 6 guest networks, lobby dome cameras, and electronic RFID door lock keycards.',
      features: ['Lobby & Corridor Dome Surveillance', 'Hotel Guest RFID Electronic Locks', 'Enterprise Mesh Wi-Fi 6 Coverage', 'Valet Parking Barrier Systems'],
    },
    {
      icon: Briefcase,
      name: 'Corporate Offices & IT Parks',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      description: 'Touchless face recognition attendance, turnstile flap barriers, and server room environmental monitors.',
      features: ['0.2s Touchless Face Attendance', 'Turnstile Flap Barrier Access Control', 'Server Room Temperature Sensors', 'HRMS Cloud Sync API Integration'],
    },
  ];

  const current = industries[selectedIndustry];

  return (
    <section className="py-20 bg-slate-50 text-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-red font-heading">
            Tailored Industry Solutions
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-slate-900 mt-2">
            Specialized Security Systems For Every Sector
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-3">
            Every property has unique security challenges. Explore how we engineer customized solutions across key industries in Delhi NCR.
          </p>
        </div>

        {/* Industry Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-10">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            const isSelected = selectedIndustry === i;
            return (
              <button
                key={i}
                onClick={() => setSelectedIndustry(i)}
                className={`p-3.5 rounded-xl border text-left transition-all flex flex-col items-center sm:items-start gap-2 shadow-xs ${
                  isSelected
                    ? 'bg-brand-red text-white border-brand-red shadow-md shadow-brand-red/20 scale-105'
                    : 'bg-white border-slate-200 text-slate-700 hover:text-brand-red hover:bg-slate-100'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-xs font-bold font-heading line-clamp-1">{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Breakdown Card */}
        <div className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 px-3.5 py-1.5 rounded-full text-xs font-bold text-brand-red">
              <ShieldCheck className="w-4 h-4" />
              <span>Architectural Blueprint</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold font-heading text-slate-900">
              {current.name}
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed">{current.description}</p>

            <div className="space-y-2.5 pt-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 block font-heading">
                Key Security Modules Included:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {current.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs font-semibold text-slate-800 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <span className="w-2 h-2 rounded-full bg-brand-red flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={() => openInspectionWithService(`Industry: ${current.name}`)}
                className="bg-brand-red hover:bg-brand-redHover text-white px-6 py-3 rounded-xl font-bold font-heading text-sm shadow-md shadow-brand-red/20 transition-all flex items-center gap-2"
              >
                <span>Request {current.name} Security Consultation</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden aspect-video shadow-lg border border-slate-200">
              <img
                src={current.image}
                alt={`${current.name} security camera and access control solution`}
                width="800"
                height="450"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
