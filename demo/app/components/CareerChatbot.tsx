"use client";

import { useState } from "react";

export default function CareerChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [userName, setUserName] = useState("");

  const chatSteps = [
    {
      message:
        "Hi! I'm Sara, your career guidance assistant. I'll help you explore jobs, skills, and pathways to build your future.",
      isBot: true,
    },
    {
      message: "In Bahrain, there are many career sectors such as",
      isBot: true,
      sectors: [
        { name: "💼 Financial Services", icon: "💼" },
        { name: "👥 Accountancy", icon: "👥" },
        { name: "🏪 Retail", icon: "🏪" },
        { name: "🏗️ Construction & Real Estate", icon: "🏗️" },
        { name: "🏥 Healthcare", icon: "🏥" },
        { name: "🏨 Hospitality & Tourism", icon: "🏨" },
        { name: "🏭 Manufacturing", icon: "🏭" },
        { name: "➕ More", icon: "➕" },
      ],
    },
    {
      message:
        "Great choice! Let's look at what jobs you can start with in accountancy.",
      isBot: true,
    },
    {
      message:
        "Entry-level jobs in accountancy include roles like Tax Associate, Audit Associate, Internal Auditor, Accountant, and Financial Analyst.",
      isBot: true,
    },
    {
      message:
        "Would you like to know how you can start your journey to become an accountant?",
      isBot: true,
      options: ["Yes, please.", "No."],
    },
  ];

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (option: string) => {
    if (option === "Yes, please.") {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSectorClick = (sector: string) => {
    if (sector.includes("Accountancy")) {
      setCurrentStep(2);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="bg-red-500 hover:bg-red-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg transition-colors relative"
        >
          <div className="text-2xl">💬</div>
          <div className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
            1
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-lg shadow-2xl w-80 h-96 flex flex-col">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-t-lg flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                <div className="text-2xl">👩‍💼</div>
              </div>
              <div>
                <h3 className="font-semibold">Chat with Sara</h3>
                <p className="text-xs opacity-90">
                  your career guidance assistant.
                </p>
              </div>
            </div>
            <button
              onClick={toggleChat}
              className="text-white hover:text-gray-200"
            >
              ✕
            </button>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3">
            {chatSteps.slice(0, currentStep + 1).map((step, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-start space-x-2">
                  <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="text-sm">👩‍💼</div>
                  </div>
                  <div className="bg-gray-100 rounded-lg p-3 max-w-64 text-sm">
                    {step.message}
                  </div>
                </div>

                {/* Sectors Grid */}
                {step.sectors && (
                  <div className="ml-10 grid grid-cols-2 gap-2 mt-2">
                    {step.sectors.map((sector, sectorIndex) => (
                      <button
                        key={sectorIndex}
                        onClick={() => handleSectorClick(sector.name)}
                        className="text-left p-2 rounded-lg border border-gray-200 hover:bg-purple-50 text-xs transition-colors"
                      >
                        <div className="flex items-center space-x-1">
                          <span>{sector.icon}</span>
                          <span className="text-xs">
                            {sector.name.replace(/.*\s/, "")}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* Options */}
                {step.options && (
                  <div className="ml-10 space-y-1">
                    {step.options.map((option, optionIndex) => (
                      <button
                        key={optionIndex}
                        onClick={() => handleOptionClick(option)}
                        className="block w-full text-left p-2 rounded-lg border border-gray-200 hover:bg-purple-50 text-xs transition-colors"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Ask me anything..."
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-purple-500"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
              <button className="bg-purple-500 hover:bg-purple-600 text-white p-2 rounded-lg transition-colors">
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
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </div>
            <div className="text-center mt-2">
              <span className="text-xs text-gray-500">0/200</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
