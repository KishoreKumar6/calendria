import React, { useEffect, useState } from "react";
import Header from "./Header";

const ScrollableHeader = () => {
  const SCROLL_THRESHOLD = 60;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > SCROLL_THRESHOLD);
    }
    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div>
      <div
        className={`absolute w-full transition-colors duration-200 ${
          scrolled ? "bg-white shadow-md " : "bg-transparent"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto lg:block hidden">
          <div className="relative w-full">
            <Header
              buttonClassnames={
                scrolled
                  ? "bg-[#3843FF] text-white hover:bg-blue-800"
                  : "bg-white text-blue-600 hover:bg-gray-200"
              }
              textColorHome={
                scrolled
                  ? "text-black hover:bg-gray-100"
                  : "text-white  hover:bg-white"
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScrollableHeader;
