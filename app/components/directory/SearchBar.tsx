'use client';

import { useState, useEffect, useRef } from 'react';

interface Agency {
  id: string;
  name: string;
  slug: string;
  city: string;
  state: string;
  description: string;
  specialties: string[];
  isKalkiPartner?: boolean;
  rating?: number;
  reviews?: number;
}

interface SearchBarProps {
  value: string;
  onChange: (val: string) => void;
  agencies: Agency[];
}

export function SearchBar({ value, onChange, agencies }: SearchBarProps) {
  const [suggestions, setSuggestions] = useState<Agency[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (value.length >= 2) {
      const filtered = agencies.filter((a) =>
        a.name.toLowerCase().includes(value.toLowerCase()) ||
        a.city.toLowerCase().includes(value.toLowerCase()) ||
        a.state.toLowerCase().includes(value.toLowerCase()) ||
        a.specialties.some(s => s.toLowerCase().includes(value.toLowerCase()))
      ).slice(0, 8);
      setSuggestions(filtered);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [value, agencies]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative max-w-2xl mx-auto" ref={wrapperRef}>
      <input
        type="text"
        placeholder="Search agencies by name, city, or specialty..."
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setShowSuggestions(e.target.value.length >= 2);
        }}
        className="w-full px-6 py-4 text-lg border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
      />
      <svg
        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>

      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50 max-h-96 overflow-y-auto">
          {suggestions.map((agency) => (
            <div
              key={agency.id}
              className="px-4 py-3 hover:bg-blue-50 cursor-pointer border-b border-gray-100 last:border-0"
              onClick={() => {
                onChange(agency.name);
                setShowSuggestions(false);
              }}
            >
              <div className="font-semibold text-gray-800">{agency.name}</div>
              <div className="text-sm text-gray-500">{agency.city}, {agency.state}</div>
              <div className="text-xs text-gray-400">{agency.specialties.join(', ')}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
export default SearchBar;
