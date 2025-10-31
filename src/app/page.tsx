/* eslint-disable @next/next/no-img-element */
"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import React, { useState, useEffect, useRef, Suspense } from "react";
import LandingPageFeatureCard from "@/components/LandingPageFeatureCard/LandingPageFeatureCard";
import { event, LINKEDIN_PARTNER_ID } from "@/lib/pixel";
import Script from "next/script";
import BuilderCountsSection from "@/components/creator-page/BuilderCountsSection";
import FreelancersSection from "@/components/creator-page/FreelancersSection";
import BuilderSection from "@/components/creator-page/BuilderSection";
import TemplatesCarouselSection from "@/components/creator-page/TemplatesCarouselSection";
import WeAreTogetherSection from "@/components/creator-page/WeAreTogetherSection";
import CreatorTestimonialsSection from "@/components/creator-page/CreatorTestimonialsSection";


// Feature data from your main landing page
const featuresData = {
  marketing: [
    { id: "crm", title: "CRM", link: "/", isActive: true },
    { id: "post-publisher", title: "Post Publisher", link: "/", isActive: true },
    { id: "social-listening", title: "Social Listening", link: "/", isActive: false },
    { id: "ai-calling", title: "AI Calling", link: "/", isActive: false },
  ],
  tools: [
    { id: "professional-mail", title: "Professional Mail", link: "/", isActive: true },
    { id: "task-manager", title: "Task Manager", link: "/", isActive: true },
    { id: "invoice", title: "Invoice", link: "/dashboard/invoices", isActive: true },
    { id: "note", title: "Note", link: "/dashboard/notes", isActive: true },
    { id: "internal-message", title: "Internal Message", link: "/", isActive: true },
    { id: "website-builder", title: "Website Builder", link: "/", isActive: false },
    { id: "online-meeting", title: "Online Meeting", link: "/", isActive: false },
    { id: "e-sign", title: "E-Sign", link: "/", isActive: false },
    { id: "image-editor", title: "Image Editor", link: "/", isActive: false },
  ],
  advertising: [
    { id: "google-ads", title: "Google Ads", link: "/", isActive: true },
    { id: "sms", title: "SMS", link: "/", isActive: true },
    { id: "mass-mailing", title: "Mass Mailing", link: "/", isActive: true },
    { id: "meta", title: "Meta", link: "/", isActive: false },
    { id: "twitter", title: "Twitter", link: "/", isActive: false },
    { id: "tiktok", title: "Tiktok", link: "/", isActive: false },
    { id: "linkedin", title: "LinkedIn", link: "/", isActive: false },
    { id: "spotify", title: "Spotify", link: "/", isActive: false },
  ],
};

// Floating icon component with animation
const FloatingIcon = ({ 
  src, 
  alt, 
  className, 
  delay = 0 
}: { 
  src: string; 
  alt: string; 
  className: string; 
  delay?: number;
}) => {
  return (
    <div
      className={`absolute ${className} animate-float`}
      style={{
        animationDelay: `${delay}s`,
      }}
    >
      <div className="bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 border border-gray-100">
        <Image src={src} width={32} height={32} alt={alt} />
      </div>
    </div>
  );
};

// Step card component with animation
const StepCard = ({
  icon,
  title,
  description,
  iconBgColor,
  index,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  iconBgColor: string;
  index: number;
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), index * 200);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [index]);

  return (
    <div
      ref={cardRef}
      className={`flex flex-col items-center text-center transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      <div className={`${iconBgColor} w-16 h-16 rounded-full flex items-center justify-center mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed max-w-sm">{description}</p>
    </div>
  );
};

// Arrow component
const Arrow = ({ className }: { className: string }) => (
  <div className={`hidden lg:block ${className}`}>
    <svg width="120" height="80" viewBox="0 0 120 80" fill="none" className="animate-draw-arrow">
      <path
        d="M10 40 Q 60 10, 110 40"
        stroke="#9333ea"
        strokeWidth="2"
        fill="none"
        strokeDasharray="200"
        strokeDashoffset="200"
        className="animate-draw"
      />
      <path d="M110 40 L100 35 M110 40 L100 45" stroke="#9333ea" strokeWidth="2" fill="none" />
    </svg>
  </div>
);

function CreatorPage() {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const toggleDropdown = (dropdown: string) => {
    setOpenDropdown(openDropdown === dropdown ? null : dropdown);
  };

  // Show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="min-h-screen font-[family-name:var(--font-geist-sans)]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 border-gray-200">
        <div className="max-w-[1400px] mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo - Positioned more to the left */}
            <Link href="/" className="flex items-center mr-auto">
              <Image
                src="/icons/djombi-icon.png"
                width={140}
                height={40}
                alt="Djombi"
                className="h-8 w-auto"
              />
            </Link>

            {/* Navigation Links - Centered */}
            <div className="hidden md:flex items-center space-x-8 mx-auto">
              <Link
                href="/"
                className="text-gray-700 hover:text-emerald-500 transition-colors font-medium"
              >
                
              </Link>

              {/* Tools Dropdown */}
              {/* <div className="relative group">
                <button
                  onMouseEnter={() => setOpenDropdown("tools")}
                  className="flex items-center space-x-1 text-gray-700 hover:text-emerald-500 transition-colors font-medium"
                >
                  <span>Tools</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      openDropdown === "tools" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openDropdown === "tools" && (
                  <div
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50"
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {featuresData.tools.map((feature) => (
                      <Link
                        key={feature.id}
                        href={feature.link}
                        className={`block px-4 py-2 hover:bg-emerald-50 transition-colors ${
                          !feature.isActive ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                      >
                        <span className="text-gray-700 hover:text-emerald-600">{feature.title}</span>
                        {!feature.isActive && (
                          <span className="ml-2 text-xs text-gray-400">(Coming Soon)</span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div> */}

              {/* Marketing Dropdown */}
              {/* <div className="relative group">
                <button
                  onMouseEnter={() => setOpenDropdown("marketing")}
                  className="flex items-center space-x-1 text-gray-700 hover:text-emerald-500 transition-colors font-medium"
                >
                  <span>Marketing</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      openDropdown === "marketing" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openDropdown === "marketing" && (
                  <div
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50"
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {featuresData.marketing.map((feature) => (
                      <Link
                        key={feature.id}
                        href={feature.link}
                        className={`block px-4 py-2 hover:bg-emerald-50 transition-colors ${
                          !feature.isActive ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                      >
                        <span className="text-gray-700 hover:text-emerald-600">{feature.title}</span>
                        {!feature.isActive && (
                          <span className="ml-2 text-xs text-gray-400">(Coming Soon)</span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div> */}

              {/* Advertising Dropdown */}
              {/* <div className="relative group">
                <button
                  onMouseEnter={() => setOpenDropdown("advertising")}
                  className="flex items-center space-x-1 text-gray-700 hover:text-emerald-500 transition-colors font-medium"
                >
                  <span>Advertising</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      openDropdown === "advertising" ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openDropdown === "advertising" && (
                  <div
                    className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50"
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    {featuresData.advertising.map((feature) => (
                      <Link
                        key={feature.id}
                        href={feature.link}
                        className={`block px-4 py-2 hover:bg-emerald-50 transition-colors ${
                          !feature.isActive ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                      >
                        <span className="text-gray-700 hover:text-emerald-600">{feature.title}</span>
                        {!feature.isActive && (
                          <span className="ml-2 text-xs text-gray-400">(Coming Soon)</span>
                        )}
                      </Link>
                    ))}
                  </div>
                )}
              </div> */}
            </div>

            {/* CTA Button - Positioned more to the right */}
            {/* <Link href="/dashboard/awaitinglist" className="ml-auto">
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-6 py-2 rounded-full font-medium transition-all duration-300 hover:shadow-lg">
                Claim an early access
              </Button>
            </Link> */}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[900px] flex items-center justify-center overflow-hidden pt-20">
        {/* Background Image - Faded */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/assets/tunnel.png"
            fill
            className="object-cover opacity-10"
            alt="Background"
            priority
          />
        </div>

        {/* Gradient Glass-morphism Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-50/70 via-blue-50/60 to-pink-50/70 "></div>

        {/* Floating Icons - Better positioned */}
        <FloatingIcon
          src="/icons/task-manager.png"
          alt="Task Manager"
          className="top-32 left-[8%] lg:left-[12%]"
          delay={0}
        />
        <FloatingIcon
          src="/icons/online-meeting.png"
          alt="Online Meeting"
          className="top-36 right-[8%] lg:right-[15%]"
          delay={0.5}
        />
        <FloatingIcon
          src="/icons/note.png"
          alt="Note"
          className="top-[45%] left-[5%] lg:left-[8%]"
          delay={1}
        />
        <FloatingIcon
          src="/icons/invoice.png"
          alt="Invoice"
          className="bottom-[25%] left-[12%] lg:left-[18%]"
          delay={1.5}
        />
        <FloatingIcon
          src="/icons/image-editor.png"
          alt="Image Editor"
          className="top-[45%] right-[5%] lg:right-[10%]"
          delay={2}
        />
        <FloatingIcon
          src="/icons/e-sign.png"
          alt="E-Sign"
          className="bottom-[25%] right-[12%] lg:right-[18%]"
          delay={2.5}
        />

        {/* Main Content */}
        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-gray-900">Your ideas. </span>
            <span className="relative inline-block">
              <span className="relative z-10 text-purple-600 px-4">
                Your workflows.
              </span>
              <span className="absolute inset-0 bg-purple-200/60 rounded-2xl transform -rotate-1"></span>
            </span>
          </h1>

          {/* Sub Heading */}
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-8">
            Our super app.
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Collaborate, learn, and grow with builders from 50+ countries. Here
            is a playground for creators, makers, and thinkers who love to build
          </p>

          {/* CTA Button */}
          <Link href="/dashboard/awaitinglist">
            <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-12 py-6 text-lg rounded-full font-medium transition-all duration-300 hover:shadow-2xl hover:scale-105 transform">
              Become a creator
            </Button>
          </Link>
        </div>
      </section>

      {/* How to Sell Templates Section */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How can I sell Djombi templates?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Educate users about the simplicity of using templates. Apply to join today by sharing your best work with us!
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8 items-start relative">
            {/* Step 1 */}
            <StepCard
              icon={
                <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" />
                </svg>
              }
              title="Sign up"
              description="We're always looking for new Template Creators. Apply to the program by sharing your design portfolio."
              iconBgColor="bg-blue-100"
              index={0}
            />

            {/* Arrow 1 */}
            {/* <Arrow className="absolute top-20 left-[30%] transform translate-x-1/2" /> */}

            {/* Step 2 */}
            <StepCard
              icon={
                <svg className="w-8 h-8 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a2 2 0 00-2 2v8a2 2 0 002 2h6a2 2 0 002-2V6.414A2 2 0 0016.414 5L14 2.586A2 2 0 0012.586 2H9z" />
                  <path d="M3 8a2 2 0 012-2v10h8a2 2 0 01-2 2H5a2 2 0 01-2-2V8z" />
                </svg>
              }
              title="Create in Djombi"
              description="Design beautiful unique templates in your own cultural style and language then publish them to the Djombi marketplace."
              iconBgColor="bg-green-100"
              index={1}
            />

            {/* Arrow 2 */}
            {/* <Arrow className="absolute top-20 left-[63%] transform translate-x-1/2" /> */}

            {/* Step 3 */}
            <StepCard
              icon={
                <svg className="w-8 h-8 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
              }
              title="Start Earning"
              description="Receive royalties every time someone uses your template in their Djombi design."
              iconBgColor="bg-purple-100"
              index={2}
            />
          </div>
        </div>
      </section>

      {/* Every Builder Counts Section */}
      <BuilderCountsSection />

      {/* From Freelancers Section */}
      <FreelancersSection />

      {/* Builder Section */}
      <BuilderSection />

      {/* Templates Section */}
      <TemplatesCarouselSection />

      {/* We are in it */}
      <WeAreTogetherSection />

      {/* Testimonial Section */}
      <CreatorTestimonialsSection />

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform ${
          showScrollTop ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-10 scale-90 pointer-events-none"
        }`}
        aria-label="Scroll to top"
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
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>

      {/* Add custom animations */}
      <style jsx global>{`
        @keyframes float {
          0%,
          100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes draw {
          to {
            stroke-dashoffset: 0;
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-draw {
          animation: draw 2s ease-in-out forwards;
        }

        .animate-draw-arrow:hover .animate-draw {
          animation: draw 1s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

// Loading fallback displayed during Suspense
function LoadingFallback() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-gray-500 animate-pulse">Loading...</div>
    </div>
  );
}

// Main component with Suspense boundary
export default function Home() {
  return (
    <Suspense fallback={<LoadingFallback />}>
      <CreatorPage />
    </Suspense>
  );
}