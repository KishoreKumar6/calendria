"use client";
import React from "react";
import Image from "next/image";
import people from "../public/asset2/people.png";
import sketch from "../public/asset2/sketch.png";
import liveChat from "../public/asset2/liveChat.png";
import mapbox from "../public/asset2/mapbox.png";
import metaMask from "../public/asset2/metaMask.png";
import satoshi from "@/public/fonts/Satoshi";

const TrustUsTop = () => {
  const images = [
    liveChat,
    mapbox,
    metaMask,
    people,
    sketch,
    liveChat,
    mapbox,
  ];

  return (
    <div className="lg:mt-40 mt-10 overflow-hidden">
      {/* Header */}
      <div
        className={`flex gap-4 items-center text-center justify-center ${satoshi.className}`}
      >
        <p className="text-lg">Trusted By 20,000+ Clients</p>
        <div className="flex justify-center">
          {[...Array(4)].map((_, i) => (
            <svg
              key={i}
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
            >
              <path
                fill="#007BFF"
                d="m7.325 18.923l1.24-5.313l-4.123-3.572l5.431-.47L12 4.557l2.127 5.01l5.43.47l-4.123 3.572l1.241 5.313L12 16.102z"
              />
            </svg>
          ))}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
          >
            <path
              fill="#808080"
              d="m8.85 16.825l3.15-1.9l3.15 1.925l-.825-3.6l2.775-2.4l-3.65-.325l-1.45-3.4l-1.45 3.375l-3.65.325l2.775 2.425zm3.15-.723l-3.63 2.192q-.16.079-.297.064q-.136-.016-.265-.094q-.13-.08-.196-.226t-.012-.319l.966-4.11l-3.195-2.77q-.135-.11-.178-.263t.019-.293t.165-.23q.104-.087.28-.118l4.216-.368l1.644-3.892q.068-.165.196-.238T12 5.364t.288.073t.195.238l1.644 3.892l4.215.368q.177.03.281.119q.104.088.166.229q.061.14.018.293t-.178.263l-3.195 2.77l.966 4.11q.056.171-.011.318t-.197.226q-.128.08-.265.095q-.136.015-.296-.064zm0-3.852"
            />
          </svg>
        </div>
      </div>

      {/* Title */}
      <p className="text-4xl lg:text-5xl text-center mt-5 font-bold">
        They <span className="bg-orange-100">Trust</span> Us.
      </p>

      {/* Logo Slider */}
      <div className="relative mt-10 bg-gradient-to-t from-gray-50 to-white overflow-hidden">
        <div className="flex animate-slide gap-10 w-max">
          {images.concat(images).map((img, i) => (
            <div key={i} className="flex-shrink-0">
              <Image
                src={img}
                alt={`logo-${i}`}
                className="w-auto h-16 lg:h-20 object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Grid */}
      <div className="grid grid-cols-4 bg-gradient-to-t from-gray-50 to-white lg:hidden mt-5 gap-3">
        <Image src={people} alt="people" className="w-100 mt-7" />
        <Image src={sketch} alt="sketch" className="w-100 mt-7" />
        <Image src={liveChat} alt="liveChat" className="w-100 mt-7" />
        <Image src={metaMask} alt="metaMask" className="w-100 mt-7" />
      </div>
    </div>
  );
};

export default TrustUsTop;
