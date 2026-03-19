import React, { useState, useEffect, useCallback } from 'react';
import PasswordDisplay from './PasswordDisplay';
import SettingsPanel from './SettingsPanel';

function PasswordGenerator() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [includeUppercase, setIncludeUppercase] = useState(true);
  const [includeLowercase, setIncludeLowercase] = useState(true);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);

  const generatePassword = useCallback(() => {
    let charset = '';
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (includeLowercase) charset += lowercaseChars;
    if (includeUppercase) charset += uppercaseChars;
    if (includeNumbers) charset += numberChars;
    if (includeSymbols) charset += symbolChars;

    if (charset.length === 0) {
      setPassword('Please select at least one character type.');
      return;
    }

    let generatedPassword = '';
    // Ensure at least one character from each selected category is included if possible
    if (includeUppercase) generatedPassword += uppercaseChars[Math.floor(Math.random() * uppercaseChars.length)];
    if (includeLowercase) generatedPassword += lowercaseChars[Math.floor(Math.random() * lowercaseChars.length)];
    if (includeNumbers) generatedPassword += numberChars[Math.floor(Math.random() * numberChars.length)];
    if (includeSymbols) generatedPassword += symbolChars[Math.floor(Math.random() * symbolChars.length)];

    // Fill the remaining length with random characters from the combined charset
    for (let i = generatedPassword.length; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charset.length);
      generatedPassword += charset[randomIndex];
    }
    
    // Shuffle the password to ensure randomness of character positions
    generatedPassword = generatedPassword.split('').sort(() => Math.random() - 0.5).join('');

    setPassword(generatedPassword.slice(0, length)); // Trim to exact length after potential over-generation for category inclusion
  }, [length, includeUppercase, includeLowercase, includeNumbers, includeSymbols]);

  // Generate password on initial render and when dependencies (settings) change
  useEffect(() => {
    generatePassword();
  }, [generatePassword]);

  return (
    <div className="bg-gray-800 p-8 rounded-lg shadow-xl w-full max-w-md">
      <h1 className="text-3xl font-bold text-white mb-6 text-center">Password Generator</h1>

      <PasswordDisplay password={password} />

      <SettingsPanel
        length={length}
        setLength={setLength}
        includeUppercase={includeUppercase}
        setIncludeUppercase={setIncludeUppercase}
        includeLowercase={includeLowercase}
        setIncludeLowercase={setIncludeLowercase}
        includeNumbers={includeNumbers}
        setIncludeNumbers={setIncludeNumbers}
        includeSymbols={includeSymbols}
        setIncludeSymbols={setIncludeSymbols}
      />

      <button
        onClick={generatePassword}
        className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-md transition-colors duration-200 text-lg"
      >
        Generate Password
      </button>
    </div>
  );
}

export default PasswordGenerator;
