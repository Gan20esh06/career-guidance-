"use client";

import { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SectorCard from "./components/SectorCard";
import TestimonialCard from "./components/TestimonialCard";
import ImprovedCareerChatbot from "./components/ImprovedCareerChatbot";
import { sectors, stats, testimonials } from "./data/sectors";

export default function Home() {
  const [showSectors, setShowSectors] = useState(false);
  const [currentTestimonialIndex, setCurrentTestimonialIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonialIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1e3a5f] to-[#2d5aa0] text-white relative overflow-hidden">
        <div className="container mx-auto px-4 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              We help you
              <br />
              upskill towards
              <br />
              your <span className="text-yellow-400">future.</span>
            </h1>
            <button
              onClick={() => setShowSectors(!showSectors)}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-semibold transition-colors inline-flex items-center space-x-2"
            >
              <span>Explore Key Sectors</span>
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

          {/* Right Content - Career Guidance Card */}
          <div className="bg-white text-gray-900 rounded-xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold mb-4 text-[#1e3a5f]">
              Discover your career fit
            </h2>
            <p className="text-gray-600 mb-6">
              Explore the sectors and roles in Bahrain that match your passion,
              interests, and strengths.
            </p>
            <button className="bg-[#1e3a5f] hover:bg-[#2d5aa0] text-white px-6 py-3 rounded-full font-semibold transition-colors inline-flex items-center space-x-2">
              <span>GET STARTED</span>
              <svg
                className="w-4 h-4"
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

          {/* Person Image Placeholder */}
          <div className="absolute right-0 bottom-0 opacity-20">
            <div className="w-64 h-64 bg-white bg-opacity-10 rounded-full"></div>
          </div>
        </div>

        {/* Dynamic Sectors Grid */}
        {showSectors && (
          <div className="bg-white bg-opacity-95 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {sectors.map((sector) => (
                  <SectorCard key={sector.id} sector={sector} />
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* About Skills Bahrain Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left - Professional Team Image */}
            <div className="relative">
              <div className="bg-gradient-to-br from-amber-100 to-orange-200 rounded-lg overflow-hidden">
                <img
                  src="/api/placeholder/600/400"
                  alt="Professional team working together in modern office"
                  className="w-full h-96 object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = "none";
                    target.nextElementSibling?.classList.remove("hidden");
                  }}
                />
                {/* Fallback content */}
                <div
                  className="absolute inset-0 w-full h-96 items-center justify-center"
                  style={{ display: "none" }}
                >
                  <div className="text-center">
                    <div className="text-6xl mb-4">👨‍💼</div>
                    <p className="text-gray-600 font-medium">
                      Professional Workspace
                    </p>
                  </div>
                </div>
              </div>
              {/* Overlay card */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
                <h4 className="font-semibold text-gray-900 mb-1">
                  Skills Development Center
                </h4>
                <p className="text-sm text-gray-600">
                  Empowering Bahrain&apos;s workforce through innovation
                </p>
              </div>
            </div>

            {/* Right - Content */}
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                  About
                  <br />
                  Skills Bahrain
                </h2>
                <div className="bg-[#1e3a5f] h-1 w-24 mb-6"></div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-xl font-semibold mb-3 text-[#1e3a5f]">
                  KEY SECTORS
                </h3>
                <p className="text-gray-600 text-sm">
                  Skills Bahrain&apos;s reports follow evidence-based
                  sector-specific market intelligence to identify current and
                  future labor market challenges and opportunities.
                </p>
              </div>

              <p className="text-gray-600 leading-relaxed">
                Skills Bahrain is an initiative under the Labor Fund
                &ldquo;Tamkeen,&rdquo; dedicated to unlocking the full potential
                of Bahrain&apos;s human capital. We harness the power of data
                analytics and inclusive stakeholders&apos; interaction to enable
                strategic decisions that can make Bahraini talent a key driver
                of growth for the economy.
              </p>

              <div className="bg-white p-6 rounded-lg shadow-sm">
                <p className="text-gray-600 text-sm">
                  Our mission focuses on driving and coordinating the
                  development of local skills to address the evolving needs of
                  labor market. We work closely with employers, education and
                  training providers, and government stakeholders to provide
                  actionable insights, sector-specific data, and practical tools
                  that can inform and guide initiatives aimed at closing skills
                  gaps across various economic sectors.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-cyan-100 rounded-lg p-8">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stats.surveyResponses}
              </div>
              <div className="text-gray-600 text-sm font-medium">
                SURVEY
                <br />
                RESPONSES
              </div>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stats.workshopsHeld}
              </div>
              <div className="text-gray-600 text-sm font-medium">
                WORKSHOPS
                <br />
                HELD
              </div>
            </div>
            <div className="bg-orange-100 rounded-lg p-8">
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stats.industryProviders}
              </div>
              <div className="text-gray-600 text-sm font-medium">
                INDUSTRY,
                <br />
                ACADEMIA & TRAINING
                <br />
                PROVIDERS
              </div>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="bg-gradient-to-r from-cyan-100 to-green-100 rounded-lg p-8 inline-block">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                READY TO ACHIEVE
                <br />
                REAL RESULTS?
              </h3>
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-colors inline-flex items-center space-x-2">
                <span>Get Started</span>
                <svg
                  className="w-4 h-4"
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
          </div>
        </div>
      </section>

      {/* Strategic Sectors Section */}
      <section className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Strategic Sectors
              <br />
              Shaping Bahrain&apos;s Future
              <br />
              Workforce Needs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {sectors.slice(0, 4).map((sector) => (
              <div
                key={sector.id}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {sector.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {sector.description}
                </p>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Learn More →
                </button>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-blue-100 to-teal-100 rounded-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Hospitality and Tourism
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                The Hospitality and Tourism sector in Bahrain holds significant
                importance as a priority sector contributing to the
                country&apos;s economy.
              </p>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium mb-4">
                Learn More →
              </button>
              <div className="text-4xl">🏨</div>
            </div>

            <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-3">Energy</h3>
              <p className="text-gray-600 text-sm mb-4">
                Worldwide, the Energy sector is amid transformative change,
                diversifying from traditional fossil fuels to alternative
                sources.
              </p>
              <button className="text-blue-600 hover:text-blue-800 text-sm font-medium mb-4">
                Learn More →
              </button>
              <div className="text-4xl">⚡</div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Success is a team play, right?
              <br />
              Let&apos;s work together!
            </h3>
            <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-full font-semibold transition-colors">
              GET STARTED →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {sectors.slice(4, 8).map((sector) => (
              <div
                key={sector.id}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {sector.title}
                </h3>
                <p className="text-gray-600 text-sm mb-4">
                  {sector.description}
                </p>
                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Training Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                From founding
                <br />
                to filing and beyond,
                <br />
                we&apos;re with you
              </h2>
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg h-64 flex items-center justify-center">
                <div className="text-6xl">👥</div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                <h3 className="text-xl font-semibold mb-3 text-[#1e3a5f]">
                  WHY CHOOSE US
                </h3>
                <p className="text-gray-600 text-sm">
                  Skills Bahrain&apos;s reports follow evidence-based
                  sector-specific market intelligence to identify current and
                  future labor market challenges and opportunities.
                </p>
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
                Meet your goals
                <br />
                with guided learning
                <br />
                and multi-vendor
                <br />
                training
              </h3>

              <p className="text-gray-600">
                Whether your timeline is moment-of-need or in the near or
                distant future, Skill Bahrain.
              </p>

              <button className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-6 py-3 rounded-full font-semibold transition-colors">
                Learn More →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Data Intelligence Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 to-red-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Equipping you with
                <br />
                data and labor market
                <br />
                intelligence to help you
                <br />
                build a promising
                <br />
                future
              </h2>

              <p className="text-gray-600">
                Whether your timeline is moment-of-need or in the near or
                distant future, Cisco U.
              </p>

              <button className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-6 py-3 rounded-full font-semibold transition-colors">
                Learn More →
              </button>
            </div>

            <div className="bg-gradient-to-br from-yellow-100 to-orange-200 rounded-lg h-96 flex items-center justify-center">
              <div className="text-6xl">👩‍💼</div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              User
              <br />
              Reviews
            </h2>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 inline-block">
              <h3 className="text-xl font-semibold mb-3 text-[#1e3a5f]">
                TESTIMONIALS
              </h3>
              <p className="text-gray-600 text-sm">
                We&apos;ve helped hundreds of partners,
                <br />
                to achieve their goals and stellar feedback, is
                <br />
                our reward!
              </p>
            </div>
          </div>

          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials
                .slice(currentTestimonialIndex, currentTestimonialIndex + 3)
                .map((testimonial) => (
                  <TestimonialCard
                    key={testimonial.id}
                    text={testimonial.text}
                    author={testimonial.author}
                    position={testimonial.position}
                    avatar={testimonial.avatar}
                  />
                ))}
            </div>

            {/* Testimonial Navigation */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonialIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentTestimonialIndex
                      ? "bg-blue-600"
                      : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <ImprovedCareerChatbot />
    </div>
  );
}
