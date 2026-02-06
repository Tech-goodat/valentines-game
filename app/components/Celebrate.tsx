import React from "react";

interface CelebrateProps {
  onNext: () => void;
}

const Celebrate: React.FC<CelebrateProps> = ({ onNext }) => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-3">Yaaay 💖🎉</h1>
      <p>You just made someone smile.</p>

      <button
        onClick={onNext}
        className="mt-6 bg-pink-500 text-white px-6 py-2 rounded-full"
      >
        Continue
      </button>
    </div>
  );
};

export default Celebrate;
