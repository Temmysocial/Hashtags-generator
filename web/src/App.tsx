import React, { useState } from 'react';

export default function App() {
  const [input, setInput] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);

  function generateHashtags(text: string) {
    // Simple logic: split by spaces, filter words, add #, unique
    const words = text.split(/\s+/)
      .map(w => w.replace(/[^a-zA-Z0-9]/g, '').toLowerCase())
      .filter(Boolean);
    const uniqueWords = Array.from(new Set(words));
    setHashtags(uniqueWords.map(w => `#${w}`));
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <h1 className="text-3xl font-bold mb-6">Hashtags Generator</h1>
      <textarea
        className="w-full max-w-lg p-3 border rounded mb-4"
        placeholder="Paste your post or relevant words here..."
        value={input}
        onChange={e => setInput(e.target.value)}
        rows={4}
      />
      <button
        className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 mb-4"
        onClick={() => generateHashtags(input)}
      >
        Generate Hashtags
      </button>
      <div className="w-full max-w-lg">
        {hashtags.length > 0 && (
          <div className="bg-white rounded shadow p-4">
            <h2 className="font-semibold mb-2">Generated Hashtags:</h2>
            <div className="flex flex-wrap gap-2">
              {hashtags.map(tag => (
                <span
                  key={tag}
                  className="bg-blue-100 text-blue-800 px-2 py-1 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
