import { Sector } from "../data/sectors";

interface SectorCardProps {
  sector: Sector;
}

export default function SectorCard({ sector }: SectorCardProps) {
  return (
    <div
      className={`${sector.color} rounded-lg p-6 hover:shadow-lg transition-shadow duration-300 cursor-pointer group`}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="text-3xl mb-4">{sector.icon}</div>
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
            {sector.title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {sector.description}
          </p>
        </div>
        {sector.id === "accountancy" && (
          <div className="ml-4">
            <svg
              className="w-6 h-6 text-gray-400"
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
          </div>
        )}
      </div>
    </div>
  );
}
