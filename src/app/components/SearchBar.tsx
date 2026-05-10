"use client";

import { useState, useEffect, useRef } from "react";
import type { Location } from "@/core/entities/Location";
import { useLocationSearch } from "@/app/hooks/useWeather";

interface SearchBarProps {
  onSelect: (location: Location) => void;
  isNight: boolean;
}

export default function SearchBar({ onSelect, isNight }: SearchBarProps) {
  const [input, setInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(input), 300);
    return () => clearTimeout(timer);
  }, [input]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { data: locations } = useLocationSearch(debouncedQuery);

  const showDropdown = isOpen && !!locations && locations.length > 0;

  function handleSelect(loc: Location) {
    setInput(`${loc.name}, ${loc.country}`);
    setIsOpen(false);
    onSelect(loc);
  }

  function handleGeolocation() {
    if (!("geolocation" in navigator)) return;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onSelect({
          id: 0,
          name: "Your Location",
          country: "",
          countryCode: "",
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });
        setInput("Your Location");
        setIsOpen(false);
      },
      (err) => {
        console.error("Geolocation error:", err.message);
      }
    );
  }

  const inputClasses = isNight
    ? "w-full rounded-lg border border-gray-600 bg-gray-800/80 px-4 py-2 text-gray-100 shadow-sm placeholder-gray-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400"
    : "w-full rounded-lg border border-gray-300 px-4 py-2 text-gray-800 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500";

  const dropdownClasses = isNight
    ? "absolute z-10 mt-1 w-full rounded-lg border border-gray-600 bg-gray-800 shadow-lg"
    : "absolute z-10 mt-1 w-full rounded-lg border border-gray-200 bg-white shadow-lg";

  const itemClasses = isNight
    ? "w-full px-4 py-2 text-left text-gray-200 hover:bg-gray-700"
    : "w-full px-4 py-2 text-left text-gray-700 hover:bg-blue-50";

  return (
    <div ref={wrapperRef} className="relative w-full max-w-md">
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setIsOpen(true);
          }}
          placeholder="Search for a city..."
          className={inputClasses}
        />
        <button
          onClick={handleGeolocation}
          title="Use my location"
          className="rounded-lg bg-blue-500 px-3 py-2 text-white shadow-sm transition-colors hover:bg-blue-600"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      </div>
      {showDropdown && (
        <ul className={dropdownClasses}>
          {locations.map((loc) => (
            <li key={loc.id}>
              <button
                onClick={() => handleSelect(loc)}
                className={itemClasses}
              >
                {loc.name}
                {loc.admin1 ? `, ${loc.admin1}` : ""}, {loc.country}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
