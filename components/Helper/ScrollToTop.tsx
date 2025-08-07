"use client";
import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  //show and hid functinslity

  useEffect(() => {
    const toggLeVisibility = () => {
      if (window.scrollY > 300) setIsVisible(true);
      else setIsVisible(true);
    };

    window.addEventListener("scroll", toggLeVisibility);

    return () => window.removeEventListener("scroll", toggLeVisibility);
  }, []);

  const scrallToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-4 animate-pulse right-4">
      {isVisible && (
        <button
          className="bg-blue-700 cursor-pointer text-white rounded-full w-12 h-12 flex items-center
        justify-center focus:outline-none"
          onClick={scrallToTop}
        >
          <FaArrowUp />
        </button>
      )}
    </div>
  );
};

export default ScrollToTop;
