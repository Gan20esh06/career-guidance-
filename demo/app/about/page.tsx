import Header from "../components/Header";
import Footer from "../components/Footer";
import CareerChatbot from "../components/ImprovedCareerChatbot";

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* About Hero Section */}
      <section className="bg-gradient-to-r from-[#1e3a5f] to-[#2d5aa0] text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              About Skills Bahrain
            </h1>
            <p className="text-xl text-blue-100">
              Unlocking the full potential of Bahrain&apos;s human capital
              through data-driven workforce development
            </p>
          </div>
        </div>
      </section>

      {/* Main About Content */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Image placeholder */}
            <div className="bg-gradient-to-br from-blue-100 to-indigo-200 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🏢</div>
                <p className="text-gray-600">Skills Bahrain Office</p>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-900">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                Skills Bahrain is an initiative under the Labor Fund
                &ldquo;Tamkeen,&rdquo; dedicated to unlocking the full potential
                of Bahrain&apos;s human capital. We harness the power of data
                analytics and inclusive stakeholders&apos; interaction to enable
                strategic decisions that can make Bahraini talent a key driver
                of growth for the economy.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our mission focuses on driving and coordinating the development
                of local skills to address the evolving needs of labor market.
                We work closely with employers, education and training
                providers, and government stakeholders to provide actionable
                insights, sector-specific data, and practical tools.
              </p>
            </div>
          </div>

          {/* Vision & Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-blue-50 rounded-lg p-8 text-center">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600">
                To be the leading platform for workforce intelligence in
                Bahrain, driving strategic talent development initiatives.
              </p>
            </div>
            <div className="bg-green-50 rounded-lg p-8 text-center">
              <div className="text-4xl mb-4">💡</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Innovation
              </h3>
              <p className="text-gray-600">
                Leveraging cutting-edge technology and data analytics to provide
                actionable workforce insights.
              </p>
            </div>
            <div className="bg-purple-50 rounded-lg p-8 text-center">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Collaboration
              </h3>
              <p className="text-gray-600">
                Building strong partnerships with employers, educational
                institutions, and government entities.
              </p>
            </div>
          </div>

          {/* Team Section */}
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-12">
              Meet Our Team
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((member) => (
                <div key={member} className="bg-white rounded-lg shadow-md p-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <div className="text-2xl">👨‍💼</div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    Team Member {member}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    Director of Workforce Development
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <CareerChatbot />
    </div>
  );
}
