import React, { useState } from "react";

interface SearchBarProps {
  onSearch: (query: string) => void;
  onFocus?: () => void;
  placeholder?: string;
}

export function SearchBar({
  onSearch,
  onFocus,
  placeholder = "Search for products...",
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} className="relative group">
      <div
        className={`
        relative flex items-center transition-all duration-300
        ${isFocused ? "scale-[1.02]" : "scale-100"}
      `}
      >
        <div className="absolute left-4 text-cyan-400">
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>

        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => {
            setIsFocused(true);
            onFocus?.();
          }}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className={`
            w-full pl-12 pr-4 py-3 bg-black/40 backdrop-blur-sm
            border rounded-xl
            text-white placeholder:text-zinc-500
            focus:outline-none transition-all duration-300
            ${
              isFocused
                ? "border-cyan-400 shadow-lg shadow-cyan-500/30"
                : "border-cyan-500/30 hover:border-cyan-500/50"
            }
          `}
        />

        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              onSearch("");
            }}
            className="absolute right-4 text-zinc-400 hover:text-white transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>

      {isFocused && (
        <div className="absolute inset-0 bg-cyan-500/20 rounded-xl blur-xl -z-10 animate-pulse" />
      )}
    </form>
  );
}
