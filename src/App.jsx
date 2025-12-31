import React, { useState } from "react";

const App = () => {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(10);
  const [includeNumbers, setIncludeNumbers] = useState(true);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [copied, setCopied] = useState(false);
  const [strength, setStrength] = useState("");
  const generatePassword = () => {
    let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (includeNumbers) {
      characters += "0123456789";
    }

    if (includeSymbols) {
      characters += "!@#$%^&*()_+-=[]{}|;:,.<>?";
    }

    let newPassword = "";

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      newPassword += characters[randomIndex];
    }

    setPassword(newPassword);
    setStrength(checkStrength(newPassword));
  };
  const copyToClipboard = () => {
    if (!password) return;

    navigator.clipboard.writeText(password);
    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 1500);
  };

  const checkStrength = (password) => {
    let score = 0;

    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (includeNumbers) score++;
    if (includeSymbols) score++;

    if (score <= 2) return "Weak";
    if (score === 3) return "Medium";
    return "Strong";
  };
  return (
    <div className="min-h-screen bg-black text-amber-100 flex items-center justify-center ">
      <div className="w-96 p-6 border border-gray-700 rounded-xl">
        {/* heading */}

        <h1 className="text-2xl font-bold text-center mb-4">
          Random Password Genrtaor
        </h1>
        {/* you pass word genrate in this box */}
        <div className="bg-gray-900 p-3 rounded mb-4 text-center relative">
          {password || "Your password will apper here "}

          {password && (
            <button
              onClick={copyToClipboard}
              className="absolute right-2 top-2 text-xs font-bold bg-amber-200  text-black px-2 py-1 rounded"
            >
              copy
            </button>
          )}
        </div>

        {copied && (
          <p className="text-green-400 text-sm text-center mb-2">
            Password copied to clipboard
          </p>
        )}

        {/* paswaord strength */}
        {password && (
          <p
            className={`text-sm text-center mb-2 ${
              strength === "Weak"
                ? "text-red-400"
                : strength === "Medium"
                ? "text-yellow-400"
                : "text-green-400"
            }`}
          >
            Password Strength
            <span className="font-bold">{strength}</span>
          </p>
        )}

        {/* to manage paswaord length/ slder */}
        <div className="mb-4">
          <label className="block mb-2">
            Password length:<span className="font-bold">{length}</span>
          </label>
          <input
            type="range"
            min="6"
            max="20"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            className="w-full"
          />
        </div>

        {/* include box num and of symbol */}

        <div className="flex flex-col gap-2 mb-4">
          <label className="flex itmes-center gap-2">
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={() => setIncludeNumbers(!includeNumbers)}
            />
            Include Number
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={() => setIncludeSymbols(!includeSymbols)}
            />
            include Symbols
          </label>
        </div>

        {/* Button window */}
        <button
          onClick={generatePassword}
          className="w-full bg-amber-50 text-black py-2 rounded font-semibold hover:bg-amber-100 transition"
        >
          Generate Password
        </button>
      </div>
    </div>
  );
};

export default App;
