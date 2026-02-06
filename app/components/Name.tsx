"use client";
import React, { useState } from "react";

interface NameProps {
  onNext: () => void;
}

const Name: React.FC<NameProps> = ({ onNext }) => {
  const [name, setName] = useState<string>("");

  const handleSubmit = () => {
    console.log("Name submitted:", name); // placeholder for backend
    onNext();
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-xl text-center w-[320px]">
      <p className="mb-4">Want to tell us your name? 😊</p>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="First name (optional)"
        className="border p-2 rounded w-full"
      />

      <button
        onClick={handleSubmit}
        className="mt-4 bg-pink-500 text-white px-6 py-2 rounded-full"
      >
        Submit
      </button>
    </div>
  );
};

export default Name;
