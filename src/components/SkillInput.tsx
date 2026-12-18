import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

interface SkillInputProps {
  id: string;
  label: string;
  placeholder: string;
  skills: string[];
  suggestions: string[];
  onChange: (skills: string[]) => void;
}

export const SkillInput: React.FC<SkillInputProps> = ({
  id,
  label,
  placeholder,
  skills,
  suggestions,
  onChange,
}) => {
  const [inputValue, setInputValue] = useState('');

  const addSkillsFromText = (raw: string) => {
    const parts = raw
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    if (parts.length === 0) return;

    const existingLower = new Set(skills.map((s) => s.toLowerCase()));
    const additions: string[] = [];

    for (const part of parts) {
      if (!existingLower.has(part.toLowerCase())) {
        existingLower.add(part.toLowerCase());
        additions.push(part);
      }
    }

    if (additions.length > 0) {
      onChange([...skills, ...additions]);
    }
    setInputValue('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addSkillsFromText(inputValue);
    }
  };

  const handleRemove = (skillToRemove: string) => {
    onChange(skills.filter((s) => s !== skillToRemove));
  };

  const remainingSuggestions = suggestions.filter(
    (s) => !skills.some((existing) => existing.toLowerCase() === s.toLowerCase())
  );

  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>

      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => addSkillsFromText(inputValue)}
          placeholder={placeholder}
          className="flex-1 min-w-0 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 transition-colors"
        />
        <button
          type="button"
          onClick={() => addSkillsFromText(inputValue)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add
        </button>
      </div>

      {skills.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-0.5" aria-label={`Added ${label}`}>
          {skills.map((skill) => (
            <button
              key={skill}
              type="button"
              onClick={() => handleRemove(skill)}
              title={`Remove ${skill}`}
              className="inline-flex items-center gap-1.5 rounded-md border border-blue-200 bg-blue-50/80 px-2.5 py-1 text-sm font-medium text-blue-800 hover:border-red-300 hover:bg-red-50 hover:text-red-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors cursor-pointer"
            >
              <span>{skill}</span>
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ))}
        </div>
      )}

      {remainingSuggestions.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          <span className="text-xs text-slate-500 mr-1">Quick add:</span>
          {remainingSuggestions.slice(0, 5).map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => addSkillsFromText(suggestion)}
              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-medium text-slate-600 hover:border-blue-300 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 transition-colors cursor-pointer"
            >
              <Plus className="h-3 w-3" aria-hidden="true" />
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
