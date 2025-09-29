interface TestimonialProps {
  text: string;
  author: string;
  position: string;
  avatar: string;
}

export default function TestimonialCard({
  text,
  author,
  position,
  avatar,
}: TestimonialProps) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-300">
      <p className="text-gray-700 mb-4 text-sm leading-relaxed">
        &ldquo;{text}&rdquo;
      </p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg">
          {avatar}
        </div>
        <div>
          <div className="font-semibold text-gray-900 text-sm">{author}</div>
          <div className="text-gray-500 text-xs">{position}</div>
        </div>
      </div>
    </div>
  );
}
