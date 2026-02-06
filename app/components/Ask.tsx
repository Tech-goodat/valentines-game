import React from "react";
import SliderYes from "./SliderYes";


interface AskProps {
  onYes: () => void;
}

const Ask: React.FC<AskProps> = ({ onYes }) => {
  return (
    <div className=" p-8 rounded-2xl text-center">
      <h1 className="text-2xl text-gray-700 font-semibold mb-6">
        Someone has a Question for you 💌
      </h1>

      <SliderYes onComplete={onYes} />
     
    </div>
  );
};

export default Ask;
