"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="bg-[#1e3a5f] text-white sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center space-x-3 hover:opacity-90 transition-opacity"
        >
          <div className="text-2xl font-bold">
            <span className="text-white">مهارات البحرين</span>
            <div className="text-sm font-normal">Skills Bahrain</div>
          </div>
        </Link>

        {/* Desktop Navigation Menu */}
        <div className="hidden lg:flex items-center space-x-8">
          <Link
            href="/about"
            className="hover:text-blue-300 transition-colors font-medium"
          >
            About Us
          </Link>
          <div className="relative">
            <button
              className="hover:text-blue-300 transition-colors flex items-center space-x-1 font-medium"
              onMouseEnter={() => setIsDropdownOpen(true)}
              onMouseLeave={() => setIsDropdownOpen(false)}
            >
              <span>Key Sectors</span>
              <svg
                className="w-4 h-4 transform transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <div
                className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl py-2 z-50"
                onMouseEnter={() => setIsDropdownOpen(true)}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <Link
                  href="/sectors"
                  className="block px-4 py-2 text-gray-800 hover:bg-blue-50 transition-colors"
                >
                  All Sectors
                </Link>
                <Link
                  href="/sectors#financial"
                  className="block px-4 py-2 text-gray-800 hover:bg-blue-50 transition-colors"
                >
                  Financial Services
                </Link>
                <Link
                  href="/sectors#healthcare"
                  className="block px-4 py-2 text-gray-800 hover:bg-blue-50 transition-colors"
                >
                  Healthcare
                </Link>
                <Link
                  href="/sectors#hospitality"
                  className="block px-4 py-2 text-gray-800 hover:bg-blue-50 transition-colors"
                >
                  Hospitality & Tourism
                </Link>
                <Link
                  href="/sectors#manufacturing"
                  className="block px-4 py-2 text-gray-800 hover:bg-blue-50 transition-colors"
                >
                  Manufacturing
                </Link>
              </div>
            )}
          </div>
          <Link
            href="/esp"
            className="hover:text-blue-300 transition-colors font-medium"
          >
            ESP
          </Link>
          <Link
            href="/contact"
            className="hover:text-blue-300 transition-colors font-medium"
          >
            Contact Us
          </Link>
          <Link
            href="/ar"
            className="hover:text-blue-300 transition-colors font-medium"
          >
            عربي
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="lg:hidden">
          <button
            className="text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-[#2d5aa0] border-t border-blue-400">
          <div className="container mx-auto px-4 py-4 space-y-3">
            <Link
              href="/about"
              className="block py-2 hover:text-blue-200 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              About Us
            </Link>
            <Link
              href="/sectors"
              className="block py-2 hover:text-blue-200 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Key Sectors
            </Link>
            <Link
              href="/esp"
              className="block py-2 hover:text-blue-200 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              ESP
            </Link>
            <Link
              href="/contact"
              className="block py-2 hover:text-blue-200 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>
            <Link
              href="/ar"
              className="block py-2 hover:text-blue-200 transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              عربي
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
