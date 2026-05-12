'use client';

import { useState } from 'react';
import { Edit2, Check } from 'lucide-react';

interface Flyer {
  title: string;
  tagline: string;
  description: string;
  cta: string;
  imageUrl: string;
}

interface FlyerCardProps {
  flyer: Flyer;
}

export default function FlyerCard({ flyer: initialFlyer }: FlyerCardProps) {
  const [flyer, setFlyer] = useState(initialFlyer);
  const [isEditing, setIsEditing] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFlyer(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="group relative w-full max-w-sm mx-auto overflow-hidden rounded-2xl shadow-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-3xl">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0 transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: "url(" + flyer.imageUrl + ")" }}
      />
      
      {/* Dark/Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 z-10" />

      {/* Edit Toggle Button */}
      <button 
        onClick={() => setIsEditing(!isEditing)}
        className="absolute top-4 right-4 z-30 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-md rounded-full text-white transition-colors"
        aria-label={isEditing ? "Save" : "Edit"}
      >
        {isEditing ? <Check size={20} /> : <Edit2 size={20} />}
      </button>

      {/* Content */}
      <div className="relative z-20 h-full min-h-[500px] flex flex-col justify-end p-8 text-white">
        {isEditing ? (
          <div className="space-y-4 animate-in fade-in zoom-in duration-200">
            <div>
              <label className="text-xs uppercase tracking-wider text-white/70 mb-1 block">Title</label>
              <input 
                name="title"
                value={flyer.title}
                onChange={handleChange}
                className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-2xl font-bold font-sans text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-white/70 mb-1 block">Tagline</label>
              <input 
                name="tagline"
                value={flyer.tagline}
                onChange={handleChange}
                className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-lg text-white/90 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-white/70 mb-1 block">Description</label>
              <textarea 
                name="description"
                value={flyer.description}
                onChange={handleChange}
                rows={3}
                className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-sm text-white/80 placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-white/70 mb-1 block">Call to Action</label>
              <input 
                name="cta"
                value={flyer.cta}
                onChange={handleChange}
                className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-base font-semibold text-center text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-4xl font-extrabold tracking-tight leading-none drop-shadow-md">
              {flyer.title}
            </h2>
            <p className="text-xl font-medium text-white/90 drop-shadow-sm">
              {flyer.tagline}
            </p>
            <div className="w-12 h-1 bg-white/50 rounded-full my-4" />
            <p className="text-sm text-white/80 leading-relaxed mb-8 drop-shadow-sm line-clamp-3">
              {flyer.description}
            </p>
            <button className="w-full py-4 mt-4 bg-white text-black font-bold uppercase tracking-widest rounded-lg hover:bg-gray-100 transition-colors shadow-lg">
              {flyer.cta}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
