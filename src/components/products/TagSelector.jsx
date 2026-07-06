import React, { useState, useRef, useEffect } from 'react';
import { X, Search, Plus } from 'lucide-react';

export default function TagSelector({ label, placeholder = 'Search tags...', suggestedTags = [], selectedTags = [], onChange }) {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredSuggestions = suggestedTags.filter(
    (tag) =>
      tag.toLowerCase().includes(query.toLowerCase()) &&
      !selectedTags.some((selected) => selected.toLowerCase() === tag.toLowerCase())
  );

  const handleSelectTag = (tag) => {
    onChange([...selectedTags, tag]);
    setQuery('');
  };

  const handleRemoveTag = (tagToRemove) => {
    onChange(selectedTags.filter((tag) => tag !== tagToRemove));
  };

  const handleCreateTag = () => {
    const trimmed = query.trim();
    if (trimmed && !selectedTags.some((selected) => selected.toLowerCase() === trimmed.toLowerCase())) {
      onChange([...selectedTags, trimmed]);
      setQuery('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredSuggestions.length > 0 && query !== '') {
        handleSelectTag(filteredSuggestions[0]);
      } else {
        handleCreateTag();
      }
    }
  };

  return (
    <div className="space-y-1.5" ref={containerRef}>
      {label && (
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">
          {label}
        </label>
      )}

      {/* Selected tags chips display */}
      <div className="flex flex-wrap items-center gap-1.5 min-h-[38px] p-1.5 rounded-lg border border-gray-300 bg-white">
        {selectedTags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-0.5 text-xs font-medium text-blue-700 border border-blue-100"
          >
            {tag}
            <button
              type="button"
              onClick={() => handleRemoveTag(tag)}
              className="text-blue-500 hover:text-blue-700 focus:outline-none"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}

        {/* Input box inside layout */}
        <div className="flex-1 relative min-w-[120px]">
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder={selectedTags.length === 0 ? placeholder : ''}
            className="w-full border-0 p-0 text-sm focus:ring-0 placeholder-gray-400 focus:outline-none h-6"
          />

          {/* Autocomplete Dropdown */}
          {isOpen && (query !== '' || filteredSuggestions.length > 0) && (
            <div className="absolute z-10 left-0 right-0 mt-2 max-h-48 overflow-y-auto rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none text-sm">
              {filteredSuggestions.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleSelectTag(tag)}
                  className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-gray-900"
                >
                  {tag}
                </button>
              ))}

              {query.trim() !== '' && !suggestedTags.some(s => s.toLowerCase() === query.trim().toLowerCase()) && (
                <button
                  type="button"
                  onClick={handleCreateTag}
                  className="flex items-center gap-1.5 w-full text-left px-4 py-2 hover:bg-blue-50 text-blue-600 font-medium border-t border-gray-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add "{query}"
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
