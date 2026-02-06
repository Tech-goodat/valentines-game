"use client";

import React, { useState } from "react";
import Image from "next/image";
import Ask from "./components/Ask";
import { useRouter } from "next/navigation";
import Confetti from "react-confetti";
import { useWindowSize } from "react-use";

const Home: React.FC = () => {
  const [showRibbons, setShowRibbons] = useState(false);
  const { width, height } = useWindowSize();
  const router = useRouter();

  const handleYesComplete = () => {
    // Step 1: Show full-page ribbons
    setShowRibbons(true);

    // Step 2: Navigate to /message after 2 seconds
    setTimeout(() => {
      router.push("/message");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Full-page ribbons */}
      {showRibbons && (
        <Confetti
          width={width}
          height={height}
          numberOfPieces={400}
          recycle={false}
        />
      )}

      {/* Top image */}
      <div className="items-center flex w-full justify-center mb-6">
        <Image
          src="/asking.png"
          alt="Valentine's Day"
          width={400}
          height={200}
        />
      </div>

      {/* Slider / Ask component */}
      <div className="flex items-center justify-center w-full">
        <Ask onYes={handleYesComplete} />
      </div>
    </div>
  );
};

export default Home;
