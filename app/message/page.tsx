"use client";

import React, { useEffect, useState } from "react";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";
import Image from "next/image";

interface MessageProps {
  onNext: () => void;
}

const Message: React.FC<MessageProps> = ({ onNext }) => {
  const { width, height } = useWindowSize();
  const [showRibbons, setShowRibbons] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowRibbons(false); // stop ribbons after 3 seconds
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white w-full text-gray-700 relative overflow-hidden">
      {/* Ribbons */}
      {showRibbons && (
        <Confetti width={width} height={height} numberOfPieces={400} recycle={false} />
      )}

      {/* Message Card */}
      <Image
        src="/accepted.png"
        alt="Valentine's Day"
        width={400}
        height={200}
        className="mb-6"
      />    
      <div className=" w-full gap-2 flex-col items-center flex justify-center">

        <p className="text-sm w-70 p-2 rounded-full items-center justify-center flex  bg-red-700 text-white">
          This was just a fun Valentines game 💝
          </p>
          <p className="text-sm w-70 p-2 rounded-full items-center justify-center flex  bg-red-700 text-white">
          And if no one has asked you out yet 
          </p>
          <p className="text-sm w-70 p-2 rounded-full items-center justify-center flex  bg-red-700 text-white">
          have a beautiful Valentines Day.
        </p>

        <button
          onClick={onNext}
          className="mt-6 w-70 bg-pink-500 text-white px-6 py-2 rounded-md"
        >
          Continue
        </button>
      </div>
    </div>
  );
};

export default Message;
