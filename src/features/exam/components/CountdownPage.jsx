import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const CountdownPage = () => {
  const [count, setCount] = useState(3);
  const navigate = useNavigate();

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 3000);
      return () => clearTimeout(timer);
    } else {
      navigate("/question");
    }
  }, [count, navigate]);

  // progress bar di atas maju
  const getProgressBar = () => {
    switch (count) {
      case 3:
        return 33;
      case 2:
        return 66;
      case 1:
        return 100;
      default:
        return 100;
    }
  };

  // progress lingkaran mundur
  const getCircleProgress = () => {
    switch (count) {
      case 3:
        return 100;
      case 2:
        return 50;
      case 1:
        return 0;
      default:
        return 0;
    }
  };

  const getCountdownText = () => {
    switch (count) {
      case 3:
        return "Fokus...";
      case 2:
        return "Bersiap...";
      case 1:
        return "Mulai...";
      default:
        return "";
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen font-jakarta bg-cover bg-center bg-[url('/Bg.png')]">
      <div className="w-11/12 max-w-4xl bg-white/30 backdrop-blur-[56px] rounded-3xl shadow-xl p-10 text-center">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-gray-100 rounded-full px-5 py-1 flex items-center gap-2 text-gray-700 text-base font-medium">
            <span className="inline-block w-3 h-3 rounded-full bg-[#151E3F]"></span>
            Bagian 1 dari 15
          </div>
        </div>

        <div className="w-full h-1.5 bg-gray-200 rounded-full mb-12">
          <div
            className="h-1.5 bg-[#0087C6] rounded-full transition-all duration-700 ease-in-out"
            style={{ width: `${getProgressBar()}%` }}
          ></div>
        </div>

        <div className="flex justify-center">
          <div className="relative w-56 h-56 flex items-center justify-center">
            <svg
              className="absolute top-0 left-0 transform -rotate-90"
              width="100%"
              height="100%"
              viewBox="0 0 120 120"
            >
              <circle
                cx="60"
                cy="60"
                r="54"
                stroke="#E5E7EB"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="60"
                cy="60"
                r="54"
                stroke="#0076BE"
                strokeWidth="8"
                fill="none"
                strokeDasharray="339.292"
                strokeDashoffset={(339.292 * (100 - getCircleProgress())) / 100}
                strokeLinecap="round"
                className="transition-all duration-700 ease-in-out"
              />
            </svg>
            <div className="text-center">
              <p className="text-6xl font-semibold text-[#0A0D14]">{count}</p>
              <p className="text-gray-700 mt-1 text-lg">{getCountdownText()}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountdownPage;
