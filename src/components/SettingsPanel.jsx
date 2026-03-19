import React from 'react';

function SettingsPanel({
  length,
  setLength,
  includeUppercase,
  setIncludeUppercase,
  includeLowercase,
  setIncludeLowercase,
  includeNumbers,
  setIncludeNumbers,
  includeSymbols,
  setIncludeSymbols,
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-col">
        <label htmlFor="password-length" className="text-white mb-2">
          Password Length: <span className="text-blue-400 font-medium">{length}</span>
        </label>
        <input
          type="range"
          id="password-length"
          min="6"
          max="30"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer range-sm accent-blue-500"
        />
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="include-uppercase"
          checked={includeUppercase}
          onChange={(e) => setIncludeUppercase(e.target.checked)}
          className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 accent-blue-500"
        />
        <label htmlFor="include-uppercase" className="ml-2 text-white cursor-pointer">
          Include Uppercase Letters
        </label>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="include-lowercase"
          checked={includeLowercase}
          onChange={(e) => setIncludeLowercase(e.target.checked)}
          className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 accent-blue-500"
        />
        <label htmlFor="include-lowercase" className="ml-2 text-white cursor-pointer">
          Include Lowercase Letters
        </label>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="include-numbers"
          checked={includeNumbers}
          onChange={(e) => setIncludeNumbers(e.target.checked)}
          className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 accent-blue-500"
        />
        <label htmlFor="include-numbers" className="ml-2 text-white cursor-pointer">
          Include Numbers
        </label>
      </div>

      <div className="flex items-center">
        <input
          type="checkbox"
          id="include-symbols"
          checked={includeSymbols}
          onChange={(e) => setIncludeSymbols(e.target.checked)}
          className="w-4 h-4 text-blue-600 bg-gray-700 border-gray-600 rounded focus:ring-blue-500 accent-blue-500"
        />
        <label htmlFor="include-symbols" className="ml-2 text-white cursor-pointer">
          Include Symbols
        </label>
      </div>
    </div>
  );
}

export default SettingsPanel;
