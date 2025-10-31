"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";

export default function BuilderCountsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section ref={sectionRef} className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left side - Images */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
            }`}
          >
            {/* Stats Badge */}
            <div className="absolute -top-8 left-8 z-20 bg-white rounded-2xl shadow-xl p-4 backdrop-blur-lg border border-gray-100">
              <div className="flex items-center gap-3">
                <div>
                  <p className="text-2xl font-bold text-gray-900">30,000+</p>
                  <p className="text-sm text-gray-600">We're in this together</p>
                  <div className="flex -space-x-2 mt-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white"></div>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 border-white"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Screenshot */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl backdrop-blur-md bg-white/80 border border-gray-200">
              <Image
                src="/images/tasktemplate.png"
                width={600}
                height={400}
                alt="Djombi Task Manager Interface"
                className="w-full h-auto"
              />
            </div>

            {/* Mobile Screenshot - Overlapping */}
            {/* <div
              className={`absolute -bottom-8 -right-8 lg:-right-12 w-64 lg:w-80 rounded-3xl overflow-hidden shadow-2xl backdrop-blur-md bg-white/90 border-4 border-white transition-all duration-1000 delay-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
            >
              <Image
                src="/icons/formtemplate1.png"
                width={200}
                height={100}
                alt="Djombi Mobile Interface"
                className=""
              />
            </div> */}
          </div>

          {/* Right side - Content */}
          <div
            className={`transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
            }`}
          >
            <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Every builder counts. Every idea shapes Djombi.
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Every design, every concept, and every new idea contributes to the growing library that
              empowers thousands to create effortlessly. Here, your creativity doesn't just belong to
              you — it becomes part of something bigger, shaping how people express themselves every day.
            </p>
            <Link href="/dashboard/awaitinglist">
              <Button className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-6 text-lg rounded-full font-medium transition-all duration-300 hover:shadow-xl">
                Find out more
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}