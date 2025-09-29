import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1e3a5f] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="text-xl font-bold">
                <span className="text-white">مهارات البحرين</span>
                <div className="text-sm font-normal">Skills Bahrain</div>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Skills Bahrain is an initiative under the Labor Fund
              &ldquo;Tamkeen,&rdquo; dedicated to unlocking the full potential
              of Bahrain&apos;s human capital. We harness the power of data
              analytics and inclusive stakeholders&apos; interaction to enable
              strategic decisions that can make Bahraini talent a key driver of
              growth for the economy. Our mission focuses on driving and
              coordinating the development of local skills to address the
              evolving needs of labor market. We work closely withemployers,
              education and training providers, andgovernment stakeholders to
              provide actionable insights, sector-specific data, and practical
              tools that can inform and guide initiatives aimed at closing
              skills gaps across various economic sectors.
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">Connect with</span>
              <div className="flex space-x-3">
                <a
                  href="#"
                  className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors"
                >
                  <span className="text-lg">f</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors"
                >
                  <span className="text-lg">X</span>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center hover:bg-opacity-30 transition-colors"
                >
                  <span className="text-lg">📱</span>
                </a>
              </div>
            </div>
          </div>

          {/* Sitemap */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Sitemap</h3>
            <ul className="space-y-2 text-gray-300">
              <li>
                <Link
                  href="/about"
                  className="hover:text-white transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/sectors"
                  className="hover:text-white transition-colors"
                >
                  Key Sector
                </Link>
              </li>
              <li>
                <Link
                  href="/esp"
                  className="hover:text-white transition-colors"
                >
                  ESP
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-white transition-colors"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">LOCATION</h3>
              <p className="text-gray-300 text-sm">
                Bahrain Chamber of Commerce
                <br />
                and Industry Building,
                <br />
                Tamkeen, 5th floor
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">INQUIRY</h3>
              <p className="text-gray-300 text-sm mb-1">
                hello@skillsbahrain.com
              </p>
              <p className="text-gray-300 text-sm">+968 8800 3333</p>
            </div>
          </div>
        </div>

        {/* Contact Form Section */}
        <div className="mt-12 bg-white bg-opacity-10 rounded-lg p-8">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Contact Now.</h2>
            <p className="text-gray-300">Want to grow fast? Let&apos;s talk</p>
          </div>

          <form className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <input
                type="text"
                placeholder="Name*"
                className="w-full px-4 py-3 bg-transparent border border-gray-400 rounded text-white placeholder-gray-400 focus:border-white focus:outline-none"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="E-mail*"
                className="w-full px-4 py-3 bg-transparent border border-gray-400 rounded text-white placeholder-gray-400 focus:border-white focus:outline-none"
              />
            </div>
            <div>
              <input
                type="tel"
                placeholder="Phone*"
                className="w-full px-4 py-3 bg-transparent border border-gray-400 rounded text-white placeholder-gray-400 focus:border-white focus:outline-none"
              />
            </div>
            <div>
              <input
                type="text"
                placeholder="Company*"
                className="w-full px-4 py-3 bg-transparent border border-gray-400 rounded text-white placeholder-gray-400 focus:border-white focus:outline-none"
              />
            </div>
            <div className="md:col-span-2">
              <textarea
                placeholder="Your Message"
                rows={4}
                className="w-full px-4 py-3 bg-transparent border border-gray-400 rounded text-white placeholder-gray-400 focus:border-white focus:outline-none resize-none"
              ></textarea>
            </div>
          </form>

          <div className="text-center">
            <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-semibold transition-colors">
              Submit →
            </button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-600 text-center text-gray-400 text-sm">
          Copyright © 2025 Skills Bahrain. All rights reserved.
          <Link href="/privacy" className="hover:text-white ml-4">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white ml-4">
            Terms of Use
          </Link>
          <Link href="/cookies" className="hover:text-white ml-4">
            Cookies
          </Link>
        </div>
      </div>
    </footer>
  );
}
