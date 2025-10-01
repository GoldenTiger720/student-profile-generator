"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';

const testimonials = [
  {
    name: "Daniel",
    avatar: "/assets/avatar/daniel-testimonial.svg",
    quote: "RemoteStart made it easy to apply for a great job at a reputable company that meets my criteria! Highly satisfied.",
    company: "Hired at Google"
  },
  {
    name: "Melissa",
    avatar: "/assets/avatar/melissa-testimonial.svg",
    quote: "The platform is user-friendly and the job listings are high quality. Found my dream remote job!",
    company: "Hired at Microsoft"
  },
  {
    name: "Sedric",
    avatar: "/assets/avatar/sedric-testimonial.svg",
    quote: "RemoteStart made it easy to apply for a great job at a reputable company that meets my criteria! Highly satisfied.",
    company: "Hired at Yelp"
  },
  {
    name: "Shannon",
    avatar: "/assets/avatar/shannon-testimonial.svg",
    quote: "Amazing experience! The AI matching feature helped me find the perfect remote position.",
    company: "Hired at Amazon"
  }
];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(2); // Start with Sedric (index 2)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const getAvatarSize = (index: number) => {
    const distance = Math.abs(index - currentIndex);
    if (distance === 0) {
      return "w-20 h-20 sm:w-28 sm:h-28"; // Center (largest)
    } else if (distance === 1) {
      return "w-16 h-16 sm:w-20 sm:h-20"; // Adjacent
    } else {
      return "w-12 h-12 sm:w-16 sm:h-16"; // Far
    }
  };

  const getAvatarBorder = (index: number) => {
    if (index === currentIndex) {
      return "border-4 border-orange-500";
    } else if (Math.abs(index - currentIndex) === 1) {
      return "border-4 border-teal-600 dark:border-teal-500";
    } else {
      return "border-4 border-transparent";
    }
  };

  const getOpacity = (index: number) => {
    const distance = Math.abs(index - currentIndex);
    if (distance === 0) return "opacity-100";
    if (distance === 1) return "opacity-80";
    return "opacity-50";
  };

  return (
    <>
      {/* Avatar Carousel */}
      <div className="flex items-center justify-center gap-4 sm:gap-6 mb-6">
        {testimonials.map((testimonial, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`relative ${getAvatarSize(index)} ${getOpacity(index)} rounded-full overflow-hidden ${getAvatarBorder(index)} transition-all duration-500 transform hover:scale-110`}
          >
            <Image
              src={testimonial.avatar}
              alt={testimonial.name}
              fill
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Navigation Dots */}
      <div className="flex items-center justify-center gap-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? 'bg-teal-600 dark:bg-teal-500 scale-125'
                : 'bg-gray-300 dark:bg-gray-600'
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>
    </>
  );
}
