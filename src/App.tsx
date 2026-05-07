/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';

const Timer = ({ defaultTitle }: { defaultTitle: string }) => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [title, setTitle] = useState(defaultTitle);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-lg border border-gray-100 w-full max-w-sm mx-auto">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="text-xl font-semibold mb-4 text-center text-[#251e39] border-b border-[#000000] hover:border-gray-500 focus:border-blue-500 outline-none w-full"
      />
      <div className="text-6xl font-mono font-bold mb-6 text-gray-900 tracking-wider">
        {formatTime(seconds)}
      </div>
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setIsRunning(true)}
          disabled={isRunning}
          className="px-6 py-2 bg-emerald-600 text-white font-medium rounded-full hover:bg-emerald-700 transition-all disabled:opacity-50"
        >
          開始
        </button>
        <button
          onClick={() => setIsRunning(false)}
          className="px-6 py-2 bg-amber-500 text-white font-medium rounded-full hover:bg-amber-600 transition-all"
        >
          暫停
        </button>
        <button
          onClick={() => {
            setIsRunning(false);
            setSeconds(0);
          }}
          className="px-6 py-2 bg-gray-100 text-gray-700 font-medium rounded-full hover:bg-gray-200 transition-all"
        >
          重設
        </button>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold mb-10 text-gray-900">職能發展學院-AI 賦能</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Timer defaultTitle="3年5班" />
        <Timer defaultTitle="3年6班" />
      </div>
    </div>
  );
}

