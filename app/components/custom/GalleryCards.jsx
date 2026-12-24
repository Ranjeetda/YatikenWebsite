"use client";

import Image from "next/image";
import { useState } from "react";

const GalleryCards = ({ cards }) => {
  const [isHovered, setIsHovered] = useState(null);

  return (
    <div className="flex w-full gap-6 overflow-y-auto max-h-[600px] scrollbar-hide">
      {/* First Column - 4 Cards */}
      <div className="flex flex-col w-1/2 space-y-6">
        {cards.slice(0, 4).map((card, index) => (
          <div
            key={index}
            className="relative w-full aspect-[3/4] min-h-[250px] rounded-md overflow-hidden"
            onMouseEnter={() => setIsHovered(index)}
            onMouseLeave={() => setIsHovered(null)}
          >
            <Image
              src={card.img}
              alt={`Event ${index + 1}`}
              fill
              className={`object-cover transition-transform duration-300 ${
                isHovered === index ? 'scale-110' : 'scale-100'
              }`}
            />
            <div className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${
              isHovered === index ? 'opacity-0' : 'opacity-100'
            }`} />
          </div>
        ))}
      </div>

      {/* Second Column - 3 Cards */}
      <div className="flex flex-col w-1/2 space-y-6 mt-36">
        {cards.slice(4).map((card, index) => (
          <div
            key={index + 4}
            className="relative w-full aspect-[3/4] min-h-[250px] rounded-md overflow-hidden"
            onMouseEnter={() => setIsHovered(index + 4)}
            onMouseLeave={() => setIsHovered(null)}
          >
            <Image
              src={card.img}
              alt={`Event ${index + 5}`}
              fill
              className={`object-cover transition-transform duration-300 ${
                isHovered === index + 4 ? 'scale-110' : 'scale-100'
              }`}
            />
            <div className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${
              isHovered === index + 4 ? 'opacity-0' : 'opacity-100'
            }`} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryCards;

