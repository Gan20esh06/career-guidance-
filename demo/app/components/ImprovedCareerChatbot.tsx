"use client";

import { useState, useEffect, useCallback } from "react";

interface ChatMessage {
  id: number;
  message: string;
  isBot: boolean;
  sectors?: Array<{ name: string; icon: string }>;
  options?: string[];
  jobs?: string[];
  timestamp?: Date;
}

const careerQuestions = [
  {
    id: 1,
    message:
      "Hi! I'm Sara, your career guidance assistant. I'll help you explore jobs, skills, and pathways to build your future in Bahrain. What's your name?",
    isBot: true,
    timestamp: new Date(),
  },
  {
    id: 2,
    message:
      "Nice to meet you! In Bahrain, we have many exciting career sectors. Which one interests you most?",
    isBot: true,
    sectors: [
      { name: "💼 Financial Services", icon: "💼" },
      { name: "👥 Accountancy", icon: "👥" },
      { name: "🏪 Retail", icon: "🏪" },
      { name: "🏗️ Construction & Real Estate", icon: "🏗️" },
      { name: "🏥 Healthcare", icon: "🏥" },
      { name: "🏨 Hospitality & Tourism", icon: "🏨" },
      { name: "🏭 Manufacturing", icon: "🏭" },
      { name: "⚡ Energy", icon: "⚡" },
      { name: "🚛 Transport & Logistics", icon: "🚛" },
      { name: "💳 Fintech", icon: "💳" },
    ],
    timestamp: new Date(),
  },
];

export default function ImprovedCareerChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [userInput, setUserInput] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [selectedSector, setSelectedSector] = useState("");
  const [typing, setTyping] = useState(false);

  const careerQuestions = [
    {
      id: 1,
      message:
        "Hi! I'm Sara, your career guidance assistant. I'll help you explore jobs, skills, and pathways to build your future in Bahrain. What's your name?",
      isBot: true,
      timestamp: new Date(),
    },
    {
      id: 2,
      message:
        "Nice to meet you! In Bahrain, we have many exciting career sectors. Which one interests you most?",
      isBot: true,
      sectors: [
        { name: "💼 Financial Services", icon: "💼" },
        { name: "👥 Accountancy", icon: "👥" },
        { name: "🏪 Retail", icon: "🏪" },
        { name: "🏗️ Construction & Real Estate", icon: "🏗️" },
        { name: "🏥 Healthcare", icon: "🏥" },
        { name: "🏨 Hospitality & Tourism", icon: "🏨" },
        { name: "🏭 Manufacturing", icon: "🏭" },
        { name: "⚡ Energy", icon: "⚡" },
        { name: "🚛 Transport & Logistics", icon: "🚛" },
        { name: "💳 Fintech", icon: "💳" },
      ],
      timestamp: new Date(),
    },
  ];

  const sectorJobs = {
    "Financial Services": {
      entry: [
        "Bank Teller",
        "Customer Service Rep",
        "Junior Analyst",
        "Insurance Sales Agent",
      ],
      mid: [
        "Financial Advisor",
        "Loan Officer",
        "Investment Associate",
        "Risk Analyst",
      ],
      senior: [
        "Portfolio Manager",
        "Branch Manager",
        "Investment Director",
        "Chief Risk Officer",
      ],
    },
    Accountancy: {
      entry: [
        "Junior Accountant",
        "Accounts Payable Clerk",
        "Tax Associate",
        "Bookkeeper",
      ],
      mid: [
        "Senior Accountant",
        "Financial Analyst",
        "Internal Auditor",
        "Tax Specialist",
      ],
      senior: ["Finance Manager", "Controller", "CFO", "Partner"],
    },
    Healthcare: {
      entry: [
        "Medical Assistant",
        "Pharmacy Technician",
        "Medical Receptionist",
        "Health Aide",
      ],
      mid: [
        "Registered Nurse",
        "Medical Technologist",
        "Physical Therapist",
        "Pharmacist",
      ],
      senior: [
        "Physician",
        "Department Head",
        "Hospital Administrator",
        "Medical Director",
      ],
    },
    "Hospitality & Tourism": {
      entry: [
        "Hotel Receptionist",
        "Tour Guide",
        "Restaurant Server",
        "Event Assistant",
      ],
      mid: [
        "Hotel Manager",
        "Event Coordinator",
        "Restaurant Manager",
        "Travel Agent",
      ],
      senior: [
        "General Manager",
        "Tourism Director",
        "Executive Chef",
        "Hotel Owner",
      ],
    },
  };

  const startConversation = useCallback(() => {
    setChatHistory([careerQuestions[0]]);
  }, [careerQuestions]);

  useEffect(() => {
    if (isOpen && chatHistory.length === 0) {
      startConversation();
    }
  }, [isOpen, chatHistory.length, startConversation]);

  const addMessage = (
    message: string,
    isBot: boolean,
    additionalData?: Partial<ChatMessage>
  ) => {
    const newMessage: ChatMessage = {
      id: Date.now(),
      message,
      isBot,
      timestamp: new Date(),
      ...additionalData,
    };
    setChatHistory((prev) => [...prev, newMessage]);
  };

  const simulateTyping = () => {
    setTyping(true);
    setTimeout(() => setTyping(false), 1000);
  };

  const handleUserInput = (input: string) => {
    addMessage(input, false);
    setUserInput("");

    simulateTyping();

    setTimeout(() => {
      if (chatHistory.length === 1) {
        // After user provides name
        addMessage(
          `Great to meet you, ${input}! ${careerQuestions[1].message}`,
          true,
          {
            sectors: careerQuestions[1].sectors,
          }
        );
      } else if (selectedSector) {
        // Handle follow-up questions
        handleCareerAdvice(input);
      }
    }, 1500);
  };

  const handleSectorClick = (sector: string) => {
    const sectorName = sector
      .replace(/.*\s/, "")
      .replace(/[^\w\s&]/g, "")
      .trim();
    setSelectedSector(sectorName);
    addMessage(sector, false);

    simulateTyping();

    setTimeout(() => {
      const jobs = sectorJobs[sectorName as keyof typeof sectorJobs];
      if (jobs) {
        addMessage(
          `Excellent choice! ${sectorName} offers great opportunities. Here are some career paths:`,
          true,
          { jobs: [...jobs.entry, ...jobs.mid] }
        );

        setTimeout(() => {
          addMessage("What's your current experience level?", true, {
            options: [
              "Fresh Graduate",
              "2-5 Years Experience",
              "5+ Years Experience",
            ],
          });
        }, 2000);
      } else {
        addMessage(
          `${sectorName} is a great choice! Let me help you explore career opportunities in this field. What specific role interests you most?`,
          true
        );
      }
    }, 1500);
  };

  const handleCareerAdvice = (input: string) => {
    if (input.includes("Fresh Graduate") || input.includes("entry")) {
      const jobs = sectorJobs[selectedSector as keyof typeof sectorJobs];
      if (jobs) {
        addMessage(
          `Perfect! As a fresh graduate in ${selectedSector}, here are ideal starting positions:`,
          true,
          { jobs: jobs.entry }
        );
      }
    } else if (input.includes("Experience")) {
      addMessage(
        "Based on your experience, I recommend focusing on skill development and networking. Would you like specific training recommendations?",
        true,
        {
          options: [
            "Yes, show me training options",
            "Tell me about salary expectations",
            "How to improve my CV?",
          ],
        }
      );
    } else {
      addMessage(
        "That's great! Would you like me to help you with job search strategies, skill development, or networking opportunities?",
        true,
        {
          options: [
            "Job Search Tips",
            "Skill Development",
            "Networking Events",
            "Salary Negotiation",
          ],
        }
      );
    }
  };

  const handleOptionClick = (option: string) => {
    addMessage(option, false);

    simulateTyping();

    setTimeout(() => {
      switch (option) {
        case "Yes, show me training options":
          addMessage(
            "Here are some recommended training programs for your career path: 1) Professional Certification Courses 2) Leadership Development Programs 3) Industry-Specific Workshops. Would you like details about any specific program?",
            true
          );
          break;
        case "Job Search Tips":
          addMessage(
            "Here are key job search tips: 1) Customize your CV for each role 2) Use LinkedIn effectively 3) Network with industry professionals 4) Practice interview skills 5) Follow up after applications. Need help with any of these?",
            true
          );
          break;
        case "Skill Development":
          addMessage(
            "Focus on developing both technical and soft skills. For technical skills, consider online courses and certifications. For soft skills, practice communication, leadership, and problem-solving. Which area would you like to prioritize?",
            true
          );
          break;
        default:
          addMessage(
            "I'm here to help with any career questions you have! Feel free to ask me anything about jobs, skills, or career development in Bahrain.",
            true
          );
      }
    }, 1500);
  };

  const resetChat = () => {
    setChatHistory([]);
    setSelectedSector("");
    setTimeout(() => startConversation(), 500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg transition-all duration-300 transform hover:scale-110 relative"
        >
          <div className="text-2xl">🤖</div>
          <div className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
            !
          </div>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white rounded-2xl shadow-2xl w-96 h-[500px] flex flex-col border border-gray-200">
          {/* Chat Header */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center relative">
                <div className="text-2xl">👩‍💼</div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h3 className="font-semibold">Sara</h3>
                <p className="text-xs opacity-90">
                  Career Guidance Assistant • Online
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={resetChat}
                className="text-white hover:text-gray-200 p-1 rounded"
                title="Reset Chat"
              >
                🔄
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:text-gray-200 p-1 rounded"
              >
                ✕
              </button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
            {chatHistory.map((chat) => (
              <div key={chat.id} className="space-y-3">
                <div
                  className={`flex items-start space-x-2 ${
                    chat.isBot ? "" : "justify-end"
                  }`}
                >
                  {chat.isBot && (
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <div className="text-sm">👩‍💼</div>
                    </div>
                  )}
                  <div
                    className={`max-w-72 p-3 rounded-2xl ${
                      chat.isBot
                        ? "bg-white text-gray-800 shadow-sm border border-gray-100"
                        : "bg-gradient-to-r from-blue-500 to-purple-500 text-white ml-8"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{chat.message}</p>
                    {chat.timestamp && (
                      <p className="text-xs mt-2 opacity-70">
                        {chat.timestamp.toLocaleTimeString([], {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    )}
                  </div>
                </div>

                {/* Sectors Grid */}
                {chat.sectors && (
                  <div className="ml-10 grid grid-cols-2 gap-2">
                    {chat.sectors.map((sector, sectorIndex) => (
                      <button
                        key={sectorIndex}
                        onClick={() => handleSectorClick(sector.name)}
                        className="text-left p-3 rounded-lg border-2 border-purple-200 hover:border-purple-400 hover:bg-purple-50 text-sm transition-all duration-200 transform hover:scale-105"
                      >
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{sector.icon}</span>
                          <span className="font-medium">
                            {sector.name.replace(/.*\s/, "")}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {/* Job Options */}
                {chat.jobs && (
                  <div className="ml-10 space-y-2">
                    <p className="text-sm font-medium text-gray-600 mb-2">
                      Available Positions:
                    </p>
                    {chat.jobs.map((job, jobIndex) => (
                      <div
                        key={jobIndex}
                        className="bg-blue-50 p-2 rounded-lg text-sm border-l-4 border-blue-400"
                      >
                        • {job}
                      </div>
                    ))}
                  </div>
                )}

                {/* Options */}
                {chat.options && (
                  <div className="ml-10 space-y-2">
                    {chat.options.map((option, optionIndex) => (
                      <button
                        key={optionIndex}
                        onClick={() => handleOptionClick(option)}
                        className="block w-full text-left p-3 rounded-lg border-2 border-green-200 hover:border-green-400 hover:bg-green-50 text-sm transition-all duration-200"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing Indicator */}
            {typing && (
              <div className="flex items-start space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                  <div className="text-sm">👩‍💼</div>
                </div>
                <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Chat Input */}
          <div className="p-4 border-t border-gray-200 bg-white rounded-b-2xl">
            <div className="flex items-center space-x-2">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full text-sm focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && userInput.trim()) {
                    handleUserInput(userInput.trim());
                  }
                }}
              />
              <button
                onClick={() => {
                  if (userInput.trim()) {
                    handleUserInput(userInput.trim());
                  }
                }}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-2 rounded-full transition-all duration-200 transform hover:scale-110"
              >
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
              <span className="text-xs text-gray-500">
                {userInput.length}/200
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
