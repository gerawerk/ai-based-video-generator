'use client';

import Image from 'next/image';
import React, { useState } from 'react';
import { CheckCircle } from 'lucide-react'; // Optional: or any check icon

const SelectStyle = ({ onUserSelect }) => {
  const styleOptions = [
    { name: 'Realstic', image: '/real.png' },
    { name: 'Cartoon', image: '/cartoon.png' },
    { name: 'Comic', image: '/comic.png' },
    { name: 'WaterColor', image: '/watercolor.png' },
    { name: 'GTA', image: '/gta.png' },
  ];

  const [SelectedOption, Setselectedoption] = useState();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <div className="mt-7">
      <h2 className="font-bold text-2xl text-primary">Style</h2>
      <p className="text-gray-500">Select your video style</p>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-5 mt-3">
        {styleOptions.map((item, index) => {
          const isHovered = hoveredIndex === index;
          const isDimmed = hoveredIndex !== null && hoveredIndex !== index;
          const isSelected = SelectedOption === item.name;

          return (
            <div
              key={index}
              className={`
                relative 
                transition-all 
                cursor-pointer 
                rounded-lg
                overflow-hidden
                ${isHovered ? 'scale-105 z-10' : 'scale-100'}
                ${isDimmed ? 'opacity-40' : 'opacity-100'}
                ${isSelected ? 'ring-4 ring-blue-500' : ''}
              `}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => {
                onUserSelect('imageStyle', item.name);
                Setselectedoption(item.name);
              }}
            >
              <Image
                src={item.image}
                width={100}
                height={100}
                className="h-48 object-cover w-full"
                alt={item.name}
              />
              {/* Label */}
              <h2 className="absolute p-1 bg-black bg-opacity-60 bottom-0 w-full text-white text-center rounded-b-lg">
                {item.name}
              </h2>

              {/* Checkmark */}
              {isSelected && (
                <div className="absolute top-2 right-2 text-blue-500 bg-white rounded-full p-1 shadow">
                  <CheckCircle className="w-5 h-5" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SelectStyle;
