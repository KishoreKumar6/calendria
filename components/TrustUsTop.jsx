import React from "react";
import people from "../public/asset2/people.png";
import sketch from "../public/asset2/sketch.png";
import liveChat from "../public/asset2/liveChat.svg";
import mapbox from "../public/asset2/mapbox.png";
import metaMask from "../public/asset2/metaMask.png";
import satoshi from "@/public/fonts/Satoshi";
import Image from "next/image";

const TrustUsTop = () => {
  const images = [
    { image: liveChat },
    { image: mapbox },
    { image: metaMask },
    { image: people },
    { image: sketch },
    { image: liveChat },
    { image: mapbox },
    { image: metaMask },
    { image: people },
    { image: sketch },
    { image: liveChat },
    { image: mapbox },
    { image: metaMask },
    { image: people },
    { image: sketch },
  ];
  return (
    <div className="lg:mt-40 mt-10">
      <div
        className={`flex gap-4 items-center text-center justify-center ${satoshi.className}`}
      >
        <p className=" text-lg">Trusted By 20,000+ Clients</p>
        <div className="flex justify-center">
          <svg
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
          <svg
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
          <svg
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
          <svg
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
      </div>{" "}
      <div>
        <h2 className="text-4xl lg:text-5xl text-center mt-5 font-bold ">
          They <span className="bg-orange-100">Trust</span> Us.
        </h2>
        <div className="bg-linear-to-t from-gray-50 to-white overflow-hidden">
          <div className="relative overflow-hidden max-w-[1918px] mx-auto mt-10">
            <div className="flex py-4 animate-slide gap-5 w-max mx-auto">
              {images.map((item, i) => (
                <div className="" key={i}>
                  <Image
                    src={item.image}
                    className=" bg-white px-9 rounded-full shadow-lg py-6"
                    width={180}
                    height={100}
                    alt=""
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* <div className="grid grid-cols-4 bg-linear-to-t from-gray-50 to-white lg:hidden animate-slide-mobile gap-5">
          <Image src={people} className="w-100 border mt-7" />
          <Image src={sketch} className="w-100 border mt-7" />
          <Image src={liveChat} className="w-100 mt-7" />
          <Image src={metaMask} className="w-100 mt-7" />
        </div> */}
      </div>
    </div>
  );
};

export default TrustUsTop;
