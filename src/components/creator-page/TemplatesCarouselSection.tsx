"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

// Template data
const templates = [
  {
    id: "notes",
    title: "Notes",
    image: "/images/notetemplate.png",
    bgColor: "bg-blue-500",
  },
  {
    id: "crm",
    title: "CRM",
    image: "/images/crmtemplate.png",
    bgColor: "bg-orange-500",
  },
  {
    id: "forms",
    title: "Forms",
    image: "/images/formtemplate1.png",
    bgColor: "bg-purple-500",
  },
  {
    id: "image-editor",
    title: "Image Editor",
    image: "/images/imagetemplate.png",
    bgColor: "bg-amber-500",
  },
  {
    id: "task-manager",
    title: "Task Manager",
    image: "/images/tasktemplate.png",
    bgColor: "bg-pink-500",
  },
  {
    id: "website",
    title: "Website",
    image: "/images/websitetemplate.png",
    bgColor: "bg-indigo-500",
  },
];

export default function TemplatesCarouselSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [isPaused, setIsPaused] = useState(false);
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

  const totalSlides = Math.ceil(templates.length / itemsPerView);

  // Auto-slide functionality
  useEffect(() => {
    if (!isPaused && isVisible) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % totalSlides);
      }, 4000); // Auto-slide every 4 seconds

      return () => clearInterval(interval);
    }
  }, [isPaused, totalSlides, isVisible]);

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
    <section ref={sectionRef} className="py-20 lg:py-32 overflow-hidden bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div
          className={`text-center mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Djombi Templates
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Design faster, smarter, and with consistency. Djombi helps you create professional, on-brand
            templates in seconds. No repetitive setup, no wasted effort.
          </p>
        </div>

        {/* Carousel Container */}
        <div 
          className="relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Template Cards */}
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
                    {templates
                      .slice(
                        slideIndex * itemsPerView,
                        slideIndex * itemsPerView + itemsPerView
                      )
                      .map((template, index) => (
                        <div
                          key={template.id}
                          className={`transition-all duration-700 ${
                            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                          }`}
                          style={{ transitionDelay: `${index * 150}ms` }}
                        >
                          {/* Template Card */}
                          <div className="group relative rounded-2xl overflow-hidden bg-white border border-gray-200 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer">
                            {/* Colored Header */}
                            <div className={`${template.bgColor} h-3 w-full`}></div>

                            {/* Template Preview */}
                            <div className="p-6">
                              <div className="relative h-64 bg-gray-50 rounded-xl overflow-hidden mb-4">
                                <Image
                                  src={template.image}
                                  width={500}
                                  height={256}
                                  alt={`${template.title} Template`}
                                  className="object-cover w-full h-full"
                                />
                              </div>

                              {/* Template Title */}
                              <h3 className="text-xl font-bold text-gray-900">{template.title}</h3>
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
                aria-label="Previous templates"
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
                aria-label="Next templates"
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
          <div className="flex justify-center mt-12 gap-3">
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

        {/* Auto-play indicator */}
        {/* <div className="flex justify-center mt-6">
          <p className="text-sm text-gray-500">
            {isPaused ? "Paused" : "Auto-playing"} • Hover to pause
          </p>
        </div> */}
      </div>
    </section>
  );
}