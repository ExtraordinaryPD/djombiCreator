"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";

export default function BuilderSection() {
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
        <section ref={sectionRef} className="py-20 lg:py-32 bg-gradient-to-b overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                    {/* Left side - Content */}

                <div
                            className={`relative transition-all duration-1000 delay-200 ${
                              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
                            }`}
                          >
                            {/* Main Note Interface */}
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl backdrop-blur-md bg-gradient-to-br from-blue-50 to-purple-50 p-8 border border-gray-200">
                              <Image
                                src="/images/crmtemplate.png"
                                width={700}
                                height={500}
                                alt="Djombi Note Interface"
                                className="w-full h-auto rounded-xl"
                              />
                              {/* Glass morphism overlay */}
                              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent backdrop-blur-[1px] pointer-events-none"></div>
                            </div>
                
                            {/* Overlapping Menu/Panel - Top Right */}
                            <div
                              className={`absolute -top-6 -right-6 lg:-right-8 w-56 lg:w-64 transition-all duration-1000 delay-500 ${
                                isVisible ? "opacity-100 translate-y-0 translate-x-0" : "opacity-0 -translate-y-8 translate-x-8"
                              }`}
                            >
                              <div className="relative bg-white rounded-2xl shadow-2xl p-4 border border-gray-200 backdrop-blur-lg">
                                <Image
                                  src="/images/formtemplate1.png"
                                  width={300}
                                  height={250}
                                  alt="Note Menu Options"
                                  className="w-full h-auto rounded-lg"
                                />
                                {/* Inner glass effect */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent backdrop-blur-[0.5px] rounded-2xl pointer-events-none"></div>
                              </div>
                            </div>
                          </div>

                    {/* Right side - Note Interface Image */}
                    <div
                        className={`transition-all duration-1000 ${
                        isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
                        }`}
                    >
                        <h2 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                        Home of doers, dreamers, and builders
                        </h2>
                        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                            Behind every great template is a community that believes in creativity without limits. 
                            Join a network of designers, thinkers, and innovators who share, learn, and grow together. 
                            Through mentorship, creator workshops, and design challenges, Djombi empowers every member to keep building — and never stop creating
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