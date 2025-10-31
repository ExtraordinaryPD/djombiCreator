"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

// Testimonial data
const testimonials = [
  {
    id: 1,
    name: "Daniel Odedara",
    avatar: "/images/Daniel.jpg",
    testimonial:
      "What I really love about being a Djombi Creator is that it doesn't matter how old or young you are. You can resonate with people all over the world.",
  },
  {
    id: 2,
    name: "Casper Walter",
    avatar: "/images/Walter.jpg",
    testimonial:
      "What I really love about being a Djombi Creator is that it doesn't matter how old or young you are. You can resonate with people all over the world.",
  },
  {
    id: 3,
    name: "Clay Raynes",
    avatar: "/images/Raynes.jpg",
    testimonial:
      "What I really love about being a Djombi Creator is that it doesn't matter how old or young you are. You can resonate with people all over the world.",
  },
  {
    id: 4,
    name: "Sarah Johnson",
    avatar: "/images/Sarah.jpg",
    testimonial:
      "Djombi has transformed the way I work. Creating templates is now effortless, and I love seeing my designs used by thousands of people worldwide.",
  },
  {
    id: 5,
    name: "Michael Chen",
    avatar: "/images/Michael.jpg",
    testimonial:
      "The Creator Program opened up new opportunities for me. I earn passive income doing what I love, and the community support is incredible.",
  },
  {
    id: 6,
    name: "Emma Davis",
    avatar: "/images/Emma.jpg",
    testimonial:
      "Being part of Djombi means contributing to something bigger. Every template I create helps someone streamline their workflow and be more productive.",
  },
];

export default function CreatorTestimonialsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const sectionRef = useRef<HTMLElement>(null);

  // Determine items per view based on screen size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Intersection observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const totalSlides = Math.ceil(testimonials.length / itemsPerView);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Creators Say
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Design faster, smarter, and with consistency. Djombi helps you create professional, on-brand
            templates in seconds. No repetitive setup, no wasted effort.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Testimonial Cards */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
              }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div
                  key={slideIndex}
                  className="w-full flex-shrink-0"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
                    {testimonials
                      .slice(
                        slideIndex * itemsPerView,
                        slideIndex * itemsPerView + itemsPerView
                      )
                      .map((testimonial, index) => (
                        <div
                          key={testimonial.id}
                          className={`transition-all duration-700 ${
                            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                          }`}
                          style={{ transitionDelay: `${index * 150}ms` }}
                        >
                          {/* Testimonial Card */}
                          <div className="bg-white rounded-3xl p-8  transition-all duration-300 hover:scale-105 border border-gray-100 h-full flex flex-col">
                            {/* Avatar */}
                            <div className="mb-6">
                              <div className="relative w-20 h-20 rounded-full overflow-hidden border-4 border-gray-100 shadow-lg">
                                <Image
                                  src={testimonial.avatar}
                                  fill
                                  alt={testimonial.name}
                                  className="object-cover"
                                />
                              </div>
                            </div>

                            {/* Name */}
                            <h3 className="text-xl font-bold text-gray-900 mb-4">
                              {testimonial.name}
                            </h3>

                            {/* Testimonial Text */}
                            <p className="text-gray-600 leading-relaxed flex-grow">
                              {testimonial.testimonial}
                            </p>

                            {/* Quote Icon */}
                            <div className="mt-6 text-blue-500 opacity-20">
                              <svg
                                className="w-8 h-8"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                              </svg>
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Arrows - Desktop */}
          {totalSlides > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 bg-white hover:bg-gray-50 text-gray-800 p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 z-10"
                aria-label="Previous testimonials"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <button
                onClick={nextSlide}
                className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 bg-white hover:bg-gray-50 text-gray-800 p-4 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 z-10"
                aria-label="Next testimonials"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Dots Navigation */}
        {totalSlides > 1 && (
          <div className="flex justify-center mt-8 gap-3">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  currentIndex === index
                    ? "w-8 h-3 bg-blue-600"
                    : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}

        {/* Mobile Navigation Buttons */}
        {totalSlides > 1 && (
          <div className="flex lg:hidden justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="bg-white hover:bg-gray-50 text-gray-800 px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              aria-label="Previous"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={nextSlide}
              className="bg-white hover:bg-gray-50 text-gray-800 px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              aria-label="Next"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}