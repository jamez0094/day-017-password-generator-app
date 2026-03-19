import React, { useRef } from 'react';

function PasswordDisplay({ password }) {
  const passwordRef = useRef(null);

  const copyToClipboard = async () => {
    if (passwordRef.current && password) {
      try {
        await navigator.clipboard.writeText(password);
        alert('Password copied to clipboard!');
      } catch (err) {
        console.error('Failed to copy text: ', err);
        // Fallback for older browsers or non-secure contexts
        if (document.execCommand && passwordRef.current.select) {
          passwordRef.current.select();
          document.execCommand('copy');
          alert('Password copied to clipboard! (Fallback)');
        } else {
          alert('Could not copy password. Please copy manually.');
        }
      }
    } else if (!password) {
      alert('Nothing to copy!');
    }
  };

  return (
    <div className="flex bg-gray-700 rounded-md overflow-hidden mb-4">
      <input
        type="text"
        ref={passwordRef}
        value={password}
        readOnly
        className="flex-grow p-3 text-white bg-transparent outline-none text-lg"
        placeholder="Generated password will appear here"
      />
      <button
        onClick={copyToClipboard}
        className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-5 transition-colors duration-200"
      >
        Copy
      </button>
    </div>
  );
}

export default PasswordDisplay;
