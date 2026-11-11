"use client";

import { useState } from "react";
import Image from "next/image";
import { Eye, MapPin, X } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  location: string;
  event: string;
  src: string;
  aspect: string;
}

export default function IndustryGallery() {
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "Global Web3 Summit & Founder Networking",
      location: "Dubai, UAE",
      event: "Token2049 & Ecosystem Days",
      src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80",
      aspect: "col-span-1 md:col-span-2 row-span-2",
    },
    {
      id: 2,
      title: "Blockchain Leadership & Keynote Stage",
      location: "International Stage",
      event: "Crypto Growth Forum",
      src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
      aspect: "col-span-1",
    },
    {
      id: 3,
      title: "Decentralized Builders & Exchange Roundtable",
      location: "Singapore & Dubai Hubs",
      event: "Web3 Protocol Partners",
      src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80",
      aspect: "col-span-1",
    },
    {
      id: 4,
      title: "Smart Contract Developers & AI Engineers",
      location: "Bangalore & Delhi Hubs",
      event: "India Web3 Tech Meet",
      src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
      aspect: "col-span-1 md:col-span-2",
    },
  ];

  return (
    <section className="py-24 bg-[#080808] border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF7900]/10 border border-[#FF7900]/25 text-[#FF7900] text-xs font-semibold tracking-wider uppercase mb-4">
            Global Footprint
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
            Our Industry <span className="orange-gradient-text">Presence</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400">
            Connecting with the people building the future of Web3.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[240px]">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className={`group relative rounded-2xl overflow-hidden glass-card cursor-pointer border border-white/10 hover:border-[#FF7900]/50 transition-all duration-300 ${item.aspect}`}
            >
              <Image
                src={item.src}
                alt={`${item.title} - ${item.event}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105 opacity-85 group-hover:opacity-100"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300" />

              {/* Badges and text */}
              <div className="absolute bottom-0 left-0 right-0 p-5 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-medium text-[#FF7900]">
                    <MapPin className="w-3 h-3" />
                    {item.location}
                  </span>
                  <span className="text-xs text-gray-300 bg-white/10 backdrop-blur-md px-2 py-0.5 rounded-full">
                    {item.event}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#FF7900] transition-colors line-clamp-1">
                  {item.title}
                </h3>
              </div>

              {/* Hover Eye Indicator */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <Eye className="w-4 h-4 text-[#FF7900]" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {activeImage && (
          <div
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveImage(null)}
          >
            <div
              className="relative max-w-4xl w-full bg-[#121212] border border-white/15 rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 hover:bg-black text-white hover:text-[#FF7900] transition-colors"
                aria-label="Close image preview"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="relative h-[320px] sm:h-[480px] w-full">
                <Image
                  src={activeImage.src}
                  alt={activeImage.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 bg-[#0E0E0E]">
                <div className="flex items-center gap-2 mb-2 text-[#FF7900] text-xs font-semibold uppercase">
                  <span>{activeImage.location}</span>
                  <span>•</span>
                  <span>{activeImage.event}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1">
                  {activeImage.title}
                </h3>
                <p className="text-sm text-gray-400">
                  Actively participating and collaborating across international Web3 summits and developer ecosystems.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

