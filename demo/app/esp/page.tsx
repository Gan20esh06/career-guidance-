import Header from "../components/Header";
import Footer from "../components/Footer";
import CareerChatbot from "../components/ImprovedCareerChatbot";

export default function ESP() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* ESP Hero Section */}
      <section className="bg-gradient-to-r from-[#1e3a5f] to-[#2d5aa0] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Employment Support Program (ESP)
            </h1>
            <p className="text-xl text-blue-100">
              Comprehensive employment support services for job seekers and
              career development
            </p>
          </div>
        </div>
      </section>

      {/* ESP Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Program Overview */}
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Program Overview
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                The Employment Support Program (ESP) is designed to bridge the
                gap between job seekers and employers by providing comprehensive
                career services, skills development, and employment
                opportunities across various sectors in Bahrain.
              </p>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
              <div className="bg-blue-50 rounded-lg p-6">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Career Counseling
                </h3>
                <p className="text-gray-600">
                  One-on-one career guidance sessions to help identify your
                  strengths, interests, and career pathways.
                </p>
              </div>

              <div className="bg-green-50 rounded-lg p-6">
                <div className="text-4xl mb-4">📚</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Skills Training
                </h3>
                <p className="text-gray-600">
                  Professional development courses and certifications to enhance
                  your employability in high-demand sectors.
                </p>
              </div>

              <div className="bg-purple-50 rounded-lg p-6">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Job Placement
                </h3>
                <p className="text-gray-600">
                  Direct connections with employers and assistance in finding
                  suitable employment opportunities.
                </p>
              </div>

              <div className="bg-orange-50 rounded-lg p-6">
                <div className="text-4xl mb-4">📝</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Resume Building
                </h3>
                <p className="text-gray-600">
                  Professional resume writing services and interview preparation
                  to help you stand out to employers.
                </p>
              </div>

              <div className="bg-red-50 rounded-lg p-6">
                <div className="text-4xl mb-4">🌐</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Networking
                </h3>
                <p className="text-gray-600">
                  Access to professional networks and industry events to build
                  valuable connections.
                </p>
              </div>

              <div className="bg-teal-50 rounded-lg p-6">
                <div className="text-4xl mb-4">🎓</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Mentorship
                </h3>
                <p className="text-gray-600">
                  Pairing with industry professionals who provide ongoing
                  support and career advice.
                </p>
              </div>
            </div>

            {/* Eligibility & Process */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Eligibility Criteria
                </h3>
                <ul className="space-y-3 text-gray-600">
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Bahraini nationals seeking employment
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Recent graduates looking for career guidance
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Professionals seeking career transitions
                  </li>
                  <li className="flex items-start">
                    <span className="text-green-500 mr-2">✓</span>
                    Individuals requiring skills development
                  </li>
                </ul>
                <button className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                  Check Eligibility
                </button>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Application Process
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                      1
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Submit Application
                      </h4>
                      <p className="text-gray-600 text-sm">
                        Complete online application with required documents
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                      2
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Assessment
                      </h4>
                      <p className="text-gray-600 text-sm">
                        Skills and career assessment evaluation
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                      3
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        Program Match
                      </h4>
                      <p className="text-gray-600 text-sm">
                        Matched with suitable training or employment
                        opportunities
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">
                      4
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Follow-up</h4>
                      <p className="text-gray-600 text-sm">
                        Ongoing support and progress monitoring
                      </p>
                    </div>
                  </div>
                </div>
                <button className="mt-6 bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                  Apply Now →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <CareerChatbot />
    </div>
  );
}
