import React, { useEffect, useState } from "react";
import XIcon from "@mui/icons-material/X";
import FormatQuoteIcon from "@mui/icons-material/FormatQuote";
import "../App.css";

const quotes = [
  {
    text: "I have not failed. I've just found 10,000 ways that won't work.",
    author: "Thomas Edison",
  },
  {
    text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill",
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt",
  },
  {
    text: "The best way to predict the future is to invent it.",
    author: "Alan Kay",
  },
  {
    text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson",
  },
  {
    text: "Opportunities don't happen. You create them.",
    author: "Chris Grosser",
  },
];

const AnalogClock = ({ time }) => {
  const size = 100;
  const center = size / 2;
  const radius = size / 2 - 4;
  const hour = time.getHours() % 12;
  const minute = time.getMinutes();
  const second = time.getSeconds();

  // Calculate angles
  const hourAngle = (360 / 12) * hour + (360 / 12) * (minute / 60);
  const minuteAngle = (360 / 60) * minute;
  const secondAngle = (360 / 60) * second;

  // Helper to get hand coordinates
  const getHandCoords = (angle, length) => {
    const rad = ((angle - 90) * Math.PI) / 180;
    return {
      x: center + length * Math.cos(rad),
      y: center + length * Math.sin(rad),
    };
  };

  const hourHand = getHandCoords(hourAngle, radius * 0.5);
  const minuteHand = getHandCoords(minuteAngle, radius * 0.75);
  const secondHand = getHandCoords(secondAngle, radius * 0.85);

  return (
    <svg
      width={size}
      height={size}
      className="block mx-auto"
      viewBox={`0 0 ${size} ${size}`}
    >
      {/* Clock face */}
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="#fff"
        stroke="#333"
        strokeWidth="3"
      />
      {/* Hour marks */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 360) / 12 - 90;
        const rad = (angle * Math.PI) / 180;
        const x1 = center + (radius - 6) * Math.cos(rad);
        const y1 = center + (radius - 6) * Math.sin(rad);
        const x2 = center + radius * Math.cos(rad);
        const y2 = center + radius * Math.sin(rad);
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#333"
            strokeWidth="2"
          />
        );
      })}
      {/* Hour hand */}
      <line
        x1={center}
        y1={center}
        x2={hourHand.x}
        y2={hourHand.y}
        stroke="#333"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Minute hand */}
      <line
        x1={center}
        y1={center}
        x2={minuteHand.x}
        y2={minuteHand.y}
        stroke="#666"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Second hand */}
      <line
        x1={center}
        y1={center}
        x2={secondHand.x}
        y2={secondHand.y}
        stroke="#e11d48"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Center dot */}
      <circle
        cx={center}
        cy={center}
        r={3}
        fill="#e11d48"
        stroke="#fff"
        strokeWidth="1"
      />
    </svg>
  );
};

const MotivationalBanner = () => {
  const [time, setTime] = useState(new Date());
  const [isAnimating, setIsAnimating] = useState(true);
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(() => {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    return dayOfYear % quotes.length;
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // If animating, update quote daily
  useEffect(() => {
    if (!isAnimating) return;
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - start) / (1000 * 60 * 60 * 24));
    setCurrentQuoteIndex(dayOfYear % quotes.length);
  }, [time, isAnimating]);

  const handleQuoteClick = () => {
    const quote = quotes[currentQuoteIndex];
    const textToCopy = `"${quote.text}" — ${quote.author}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
    setIsAnimating(true);
    setTimeout(() => setCopied(false), 1200);
  };

  const handleNextQuote = () => {
    setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
    setIsAnimating(true);
  };

  const quote = quotes[currentQuoteIndex];

  return (
    <div className="w-full flex flex-col items-center">
      <div className="max-w-7xl w-full mx-auto bg-gradient-to-r from-indigo-100 via-white to-pink-100 border border-gray-200 shadow-2xl text-gray-900 text-center py-4 px-3 rounded-md mt-0 flex flex-col items-center relative">
        <FormatQuoteIcon
          className="absolute left-4 top-4 text-indigo-400 text-2xl opacity-30"
          fontSize="medium"
        />
        <h1
          className={`text-lg md:text-xl font-serif font-semibold mb-1 ${
            isAnimating ? "animate-float-ltr" : ""
          }`}
          style={{ animationDuration: "16s", cursor: "pointer" }}
          onClick={handleQuoteClick}
          title="Click to copy, show next quote, and resume animation"
        >
          {quote.text}
          {copied && (
            <span className="ml-2 text-green-600 text-xs font-bold">
              Copied!
            </span>
          )}
        </h1>
        <p
          className={`text-base md:text-lg italic font-sans mb-1 ${
            isAnimating ? "animate-float-rtl" : ""
          }`}
          style={{ animationDuration: "16s", cursor: "pointer" }}
          onClick={handleQuoteClick}
          title="Click to copy, show next quote, and resume animation"
        >
          — {quote.author}
        </p>
        <button
          onClick={handleNextQuote}
          className="mb-2 px-4 py-1 rounded-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold shadow-md transition-colors text-sm"
          style={{ outline: "none", border: "none" }}
          title="Show next quote"
        >
          Next Quote
        </button>
        <hr className="w-2/3 border-t border-gray-200 my-2" />
        <div className="flex flex-row items-center justify-center gap-220 w-full py-2 px-1 bg-gradient-to-r from-pink-400 via-indigo-400 to-blue-400 rounded-lg shadow-md">
          <div className="flex-cl">
            <span className="text-xs uppercase tracking-widest opacity-90 text-white font-bold drop-shadow">
              Current Time
            </span>
            <AnalogClock time={time} />
          </div>
          <div className="flex flex-col items-center">
            <a
              href="https://x.com/crema_felicity"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-col items-center gap-2 text-black hover:text-yellow-600 text-lg transition-colors drop-shadow"
              aria-label="View on X (Twitter)"
            >
              <XIcon className="w-24 h-24 text-black" />
              <span className="sr-only">X (Twitter)</span>
            </a>
            <span className="text-md opacity-80 mt-1 text-white">
              Quote is posted daily at 06:00 am
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MotivationalBanner;
