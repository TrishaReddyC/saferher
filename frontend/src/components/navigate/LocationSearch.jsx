/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from "react";
import { Search, MapPin, X, Loader2 } from "lucide-react";
/* eslint-enable no-unused-vars */

// Cache for search results
const suggestionCache = new Map();

export default function LocationSearch({
  label = "",
  placeholder = "Search location...",
  value = "",
  onChange,
  onSelect,
  icon: Icon = MapPin, // eslint-disable-line no-unused-vars
  iconColor = "text-purple-500",
}) {
  const [query, setQuery] = useState(value);
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const debounceRef = useRef(null);

  useEffect(() => {
    setQuery(value);
  }, [value]);

  const fetchSuggestions = async (searchQuery) => {
    if (searchQuery.length < 2) {
      setSuggestions([]);
      return;
    }

    // Check cache first
    if (suggestionCache.has(searchQuery)) {
      setSuggestions(suggestionCache.get(searchQuery));
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          searchQuery
        )}&limit=5&countrycodes=in&addressdetails=1`
      );

      if (!response.ok) throw new Error("Network error");

      const data = await response.json();

      // Cache results
      suggestionCache.set(searchQuery, data);
      if (suggestionCache.size > 50) {
        const firstKey = suggestionCache.keys().next().value;
        suggestionCache.delete(firstKey);
      }

      setSuggestions(data);
    } catch (error) {
      console.error("Error fetching suggestions:", error);
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const newValue = e.target.value;
    setQuery(newValue);
    onChange?.(newValue);
    setSelectedIndex(-1);

    // Debounce search
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchSuggestions(newValue);
    }, 300);
  };

  const handleSelect = (place) => {
    const locationData = {
      name: place.display_name,
      lat: parseFloat(place.lat),
      lng: parseFloat(place.lon),
      shortName: place.display_name.split(",")[0],
    };
    setQuery(place.display_name);
    onChange?.(place.display_name);
    onSelect?.(locationData);
    setShowSuggestions(false);
    setSuggestions([]);
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions || suggestions.length === 0) return;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, suggestions.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, -1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSelect(suggestions[selectedIndex]);
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        break;
    }
  };

  const clearInput = () => {
    setQuery("");
    onChange?.("");
    onSelect?.(null);
    setSuggestions([]);
    inputRef.current?.focus();
  };

  return (
    <div className="relative">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        <Icon
          className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 ${iconColor}`}
        />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          className="w-full pl-10 pr-10 py-3 bg-white border border-gray-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 outline-none transition-all text-gray-900 placeholder:text-gray-400"
        />
        {isLoading ? (
          <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 animate-spin" />
        ) : query ? (
          <button
            onClick={clearInput}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        )}
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-50 max-h-60 overflow-y-auto">
          {suggestions.map((place, index) => (
            <button
              key={index}
              onClick={() => handleSelect(place)}
              className={`w-full px-4 py-3 text-left hover:bg-purple-50 transition-colors flex items-start gap-3 border-b border-gray-100 last:border-0 ${
                index === selectedIndex ? "bg-purple-50" : ""
              }`}
            >
              <MapPin className="w-4 h-4 text-purple-500 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="font-medium text-gray-900 truncate">
                  {place.display_name.split(",")[0]}
                </p>
                <p className="text-sm text-gray-500 truncate">
                  {place.display_name}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
