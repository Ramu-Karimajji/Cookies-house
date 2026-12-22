import { useState } from 'react';
import { Cookie } from 'lucide-react';

export function CookieHouseLogo({ className = 'h-9 w-9' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Warm golden roof line */}
      <path
        d="M8 22L24 9L40 22"
        stroke="#F2B93B"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* House base */}
      <path
        d="M12 20V38C12 39.1046 12.8954 40 14 40H34C35.1046 40 36 39.1046 36 38V20"
        stroke="#FBF3E4"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Cookie emblem inside house */}
      <circle
        cx="24"
        cy="28"
        r="7.5"
        fill="#F2B93B"
        fillOpacity="0.18"
        stroke="#F2B93B"
        strokeWidth="2.1"
      />
      <circle cx="21.5" cy="25.8" r="1.2" fill="#F2B93B" />
      <circle cx="26.5" cy="26.8" r="1.15" fill="#F2B93B" />
      <circle cx="23.4" cy="30.8" r="1.25" fill="#F2B93B" />
      {/* Tiny golden heart above cookie */}
      <path
        d="M24 16.6C23.5 15.8 22.3 15.8 22 16.8C21.8 17.5 22.4 18.2 24 19.2C25.6 18.2 26.2 17.5 26 16.8C25.7 15.8 24.5 15.8 24 16.6Z"
        fill="#F2B93B"
      />
    </svg>
  );
}

export function HeartDivider({ className = '' }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#DAA544]/60" />
      <svg
        viewBox="0 0 24 24"
        className="h-4 w-4 text-[#F2B93B] shrink-0"
        fill="currentColor"
      >
        <path d="M12 20.4c-.3 0-.6-.1-.8-.3C7.2 16.8 4 13.7 4 9.7 4 6.9 6.2 4.8 8.9 4.8c1.5 0 2.5.7 3.1 1.6.6-.9 1.6-1.6 3.1-1.6 2.7 0 4.9 2.1 4.9 4.9 0 4-3.2 7.1-7.2 10.4-.2.2-.5.3-.8.3Z" />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#DAA544]/60" />
    </div>
  );
}

export function MiniHeartIcon({ className = 'h-3.5 w-3.5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 20.4c-.3 0-.6-.1-.8-.3C7.2 16.8 4 13.7 4 9.7 4 6.9 6.2 4.8 8.9 4.8c1.5 0 2.5.7 3.1 1.6.6-.9 1.6-1.6 3.1-1.6 2.7 0 4.9 2.1 4.9 4.9 0 4-3.2 7.1-7.2 10.4-.2.2-.5.3-.8.3Z" />
    </svg>
  );
}

export function BakeryImage({
  src,
  alt,
  className = '',
  positionClass = 'object-center',
  fallbackTitle,
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#3A2116] via-[#2B1810] to-[#1A0F0A] text-[#F2B93B]/80 p-6 text-center ${className}`}
      >
        <Cookie className="h-10 w-10 mb-2 opacity-80" strokeWidth={1.5} />
        <span className="font-display text-2xl text-[#FBF3E4]">
          {fallbackTitle ?? 'The Cookie House'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-full object-cover ${positionClass} ${className}`}
    />
  );
}
