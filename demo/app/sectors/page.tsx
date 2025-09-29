import Header from "../components/Header";
import Footer from "../components/Footer";
import CareerChatbot from "../components/ImprovedCareerChatbot";
import SectorCard from "../components/SectorCard";
import { sectors } from "../data/sectors";

export default function KeySectors() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#1e3a5f] to-[#2d5aa0] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Key Sectors</h1>
            <p className="text-xl text-blue-100">
              Explore the diverse career opportunities across Bahrain&apos;s key
              economic sectors
            </p>
          </div>
        </div>
      </section>

      {/* Sectors Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Strategic Sectors Shaping Bahrain&apos;s Future
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover career opportunities in Bahrain&apos;s most dynamic and
              growing sectors, each offering unique pathways for professional
              development and growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {sectors.map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}
          </div>

          {/* Sector Details */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg p-8">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">💼</div>
                <h3 className="text-2xl font-bold text-gray-900">
                  Financial Services
                </h3>
              </div>
              <p className="text-gray-600 mb-4">
                The Financial Services sector in Bahrain is a cornerstone of the
                economy, offering diverse opportunities from banking to fintech
                innovation.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Investment Banking</li>
                <li>• Islamic Finance</li>
                <li>• Insurance Services</li>
                <li>• Fintech Innovation</li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-8">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">🏥</div>
                <h3 className="text-2xl font-bold text-gray-900">Healthcare</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Healthcare sector offers rewarding career paths with
                opportunities to make a meaningful impact on community health
                and wellbeing.
              </p>
              <ul className="text-gray-600 space-y-2">
                <li>• Medical Practice</li>
                <li>• Healthcare Technology</li>
                <li>• Medical Research</li>
                <li>• Healthcare Administration</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <CareerChatbot />
    </div>
  );
}
